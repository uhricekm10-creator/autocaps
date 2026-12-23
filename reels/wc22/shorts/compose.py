import sys, json, math, subprocess, numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
sys.path.insert(0, '.'); from plan import *
FR = '../frames/f_%05d.jpg'; W, H = 1080, 1920; FPS = 30; PY = 400; PS = 1080
L = json.load(open('audio/lines.json')); DUR = max(v['t1'] for v in L.values()) + 2.2
FD = '/usr/share/fonts/opentype/inter/'
def F(n, s): return ImageFont.truetype(FD + n, s)
BI = lambda s: F('Inter-BlackItalic.otf', s); EB = lambda s: F('Inter-ExtraBoldItalic.otf', s)
WORDS = [w for v in L.values() for w in v['words']]
# chunk captions: break at punctuation or every 3 words
CH = []; cur = []
for w in WORDS:
    cur.append(w)
    if len(cur) == 3 or w[0][-1] in '.!?,' or len(' '.join(x[0] for x in cur)) > 16: CH.append(cur); cur = []
if cur: CH.append(cur)
def ease(x): x = max(0, min(1, x)); return 1 - (1 - x) ** 3
def src_frame(st):
    i = max(0, min(6776, int(round(st * FPS)))); return Image.open(FR % i).convert('RGB')
def shot_at(t):
    for s in SHOTS:
        if s[0] <= t < s[1]: return s
    return None
def text_c(d, xy, txt, font, fill, stroke=0, sc='#000', anchor='mm'):
    d.text(xy, txt, font=font, fill=fill, stroke_width=stroke, stroke_fill=sc, anchor=anchor)
def pill(img, cx, cy, txt, font, bg, fg, pad=(26, 12), skew=-0.18):
    tmp = ImageDraw.Draw(img); bb = tmp.textbbox((0, 0), txt, font=font, anchor='lt'); tw, th = bb[2] - bb[0], bb[3] - bb[1]
    lw, lh = tw + pad[0] * 2 + 40, th + pad[1] * 2 + 10
    lay = Image.new('RGBA', (lw, lh), (0, 0, 0, 0)); ld = ImageDraw.Draw(lay)
    ld.rectangle([20, 0, lw - 20, lh], fill=bg); ld.text((lw / 2, lh / 2), txt, font=font, fill=fg, anchor='mm')
    lay = lay.transform(lay.size, Image.AFFINE, (1, skew, -skew * lh / 2, 0, 1, 0), Image.BICUBIC)
    img.alpha_composite(lay, (int(cx - lw / 2), int(cy - lh / 2)))
def header(img, t):
    sec = [h for h in HEAD if h[0] <= t][-1]; k = (t - sec[0]); a = ease(k / 0.25)
    d = ImageDraw.Draw(img)
    pill(img, W / 2, 150, 'ARGENTINA vs FRANCE', EB(34), (226, 35, 46, 255), (255, 255, 255, 255))
    lay = Image.new('RGBA', (W, 230), (0, 0, 0, 0)); ld = ImageDraw.Draw(lay)
    if sec[1] == 'hook':
        fz = 110
        while ld.textlength(sec[2], font=BI(fz)) > W - 60: fz -= 4
        text_c(ld, (W / 2, 70), sec[2], BI(fz), '#ffd23f', 10, '#0b1440')
        text_c(ld, (W / 2, 170), sec[3], BI(54), '#ffffff', 8, '#0b1440')
    else:
        text_c(ld, (50, 112), sec[2], BI(190), '#ffd23f', 12, '#0b1440', 'lm')
        nx = 50 + ld.textlength(sec[2], font=BI(190)) + 40; parts = sec[3].split(' · '); fs = 64
        while ld.textlength(parts[0], font=BI(fs)) > W - nx - 40: fs -= 2
        text_c(ld, (nx, 85), parts[0], BI(fs), '#ffffff', 8, '#0b1440', 'lm')
        text_c(ld, (nx, 155), parts[1], EB(46), '#9cc8ff', 6, '#0b1440', 'lm')
    s = 1.0 + 0.35 * (1 - a)
    if s != 1.0: lay = lay.resize((int(W * s), int(230 * s)), Image.BICUBIC); lay = lay.crop(((lay.width - W) // 2, (lay.height - 230) // 2, (lay.width - W) // 2 + W, (lay.height - 230) // 2 + 230))
    if a < 1: lay.putalpha(lay.getchannel('A').point(lambda v: int(v * min(1, a * 1.6))))
    img.alpha_composite(lay, (0, 185))
def captions(img, t):
    c = next((c for c in CH if c[0][1] - 0.05 <= t <= c[-1][2] + 0.25), None)
    if not c: return
    d = ImageDraw.Draw(img); f = BI(86); txt = [w[0] for w in c]
    sp = d.textlength(' ', font=f); ws = [d.textlength(w, font=f) for w in txt]; tot = sum(ws) + sp * (len(ws) - 1)
    sc = 1 + 0.18 * (1 - ease((t - c[0][1]) / 0.12)); f2 = BI(int(86 * sc)); x = W / 2 - tot * sc / 2; y = 1585
    for w, wd in zip(c, ws):
        on = w[1] - 0.03 <= t; big = any(ch.isdigit() for ch in w[0]) or w[0].isupper() and len(w[0]) > 2
        col = '#ffd23f' if (on and (big or t <= w[2] + 0.05)) else '#ffffff'
        d.text((x, y), w[0], font=f2, fill=col, stroke_width=10, stroke_fill='#000000', anchor='lm'); x += (wd + sp) * sc
def panel(img, t, fr, s):
    zz = s[4]
    for h in HITS:
        if 0 <= t - h < 0.45: zz *= 1 + 0.12 * (1 - ease((t - h) / 0.45))
    cw = min(1920, PS / zz)
    if cw > 1080:
        cx = max(cw / 2, min(1920 - cw / 2, s[3])); ph = int(PS * 1080 / cw)
        p = fr.crop((int(cx - cw / 2), 0, int(cx + cw / 2), 1080)).resize((PS, ph), Image.BICUBIC); y0 = PY + (PS - ph) // 2
    else:
        cx = max(cw / 2, min(1920 - cw / 2, s[3])); cy = max(cw / 2, min(540, 985 - cw / 2)); ph = PS; y0 = PY
        p = fr.crop((int(cx - cw / 2), int(cy - cw / 2), int(cx + cw / 2), int(cy + cw / 2))).resize((PS, PS), Image.BICUBIC)
    img.paste(p, (0, y0))
    d = ImageDraw.Draw(img); d.rectangle([0, y0 - 6, W, y0], fill='#ffd23f'); d.rectangle([0, y0 + ph, W, y0 + ph + 6], fill='#ffd23f')
def bg(fr):
    b = fr.resize((64, 36), Image.BILINEAR).resize((3413, 1920), Image.BILINEAR).crop((1166, 0, 1166 + W, H))
    return Image.blend(b, Image.new('RGB', (W, H), (8, 12, 30)), 0.55)
THUMB = Image.open('../thumb.jpg').convert('RGB')
def endcard(t):
    k = t - END; fr = src_frame(SHOTS[-1][2] + (SHOTS[-1][1] - SHOTS[-1][0]))
    img = bg(fr).convert('RGBA'); d = ImageDraw.Draw(img)
    pill(img, W / 2, 150, 'ARGENTINA vs FRANCE', EB(34), (226, 35, 46, 255), (255, 255, 255, 255))
    a = ease(k / 0.35)
    text_c(d, (W / 2, 330), 'HOW DOES', BI(96), '#ffffff', 10, '#0b1440'); text_c(d, (W / 2, 440), 'IT END?', BI(130), '#ffd23f', 12, '#0b1440')
    tw = int(960 * (0.7 + 0.3 * a)); th = int(tw * 9 / 16); tb = THUMB.resize((tw, th), Image.BICUBIC)
    card = Image.new('RGBA', (tw + 24, th + 24), (255, 255, 255, 255)); card.paste(tb, (12, 12))
    card = card.rotate(-3 + 3 * (1 - a), Image.BICUBIC, expand=True)
    sh = Image.new('RGBA', card.size, (0, 0, 0, 0)); sh.putalpha(card.getchannel('A').point(lambda v: int(v * 0.55))); sh = sh.filter(ImageFilter.GaussianBlur(20))
    cx, cy = W / 2, 870; img.alpha_composite(sh, (int(cx - card.width / 2 + 10), int(cy - card.height / 2 + 24))); img.alpha_composite(card, (int(cx - card.width / 2), int(cy - card.height / 2)))
    pill(img, W / 2, 1230, '▶  FULL VIDEO ON THE CHANNEL', BI(52), (226, 35, 46, 255), (255, 255, 255, 255), pad=(30, 18))
    bob = 14 * math.sin(k * 7); 
    ax, ay = W / 2, 1360 + bob; d.polygon([(ax - 60, ay), (ax + 60, ay), (ax, ay + 70)], fill='#ffd23f', outline='#0b1440', width=5)
    if k < 0.3: img = Image.blend(img, Image.new('RGBA', (W, H), (255, 255, 255, 255)), 0.7 * (1 - k / 0.3))
    captions(img, t); return img
def frame(t):
    if t >= END: return endcard(t)
    s = shot_at(t); st = s[2] + (t - s[0]); fr = src_frame(st)
    img = bg(fr).convert('RGBA'); panel(img, t, fr, s); header(img, t); captions(img, t)
    for h in HITS[:3]:
        if 0 <= t - h < 0.18: img = Image.blend(img, Image.new('RGBA', (W, H), (255, 255, 255, 255)), 0.55 * (1 - (t - h) / 0.18))
    if t - s[0] < 0.1 and s[0] > 0:  # quick flash on cut
        img = Image.blend(img, Image.new('RGBA', (W, H), (255, 255, 255, 255)), 0.25 * (1 - (t - s[0]) / 0.1))
    return img
if __name__ == '__main__':
    if sys.argv[1] == 'still':
        for x in sys.argv[2].split(','): frame(float(x)).convert('RGB').save(f'st_{x}.jpg', quality=88)
    else:
        n = int(DUR * FPS); w, nw = int(sys.argv[2]), int(sys.argv[3])
        import os; os.makedirs('frames', exist_ok=True)
        for i in range(w, n, nw): frame(i / FPS).convert('RGB').save(f'frames/f_{i:05d}.jpg', quality=92)

import json, numpy as np, soundfile as sf
from scipy.signal import lfilter, butter, sosfilt, resample_poly
from math import gcd
sr = 48000; R = np.random.default_rng(11)
EV = json.load(open('audio/events.json')); LN = json.load(open('audio/lines.json'))
LT = {k: v['t0'] for k, v in LN.items()} if isinstance(LN, dict) else {l['id']: l['t0'] for l in LN}
LE = {k: v['t1'] for k, v in LN.items()} if isinstance(LN, dict) else {l['id']: l['t1'] for l in LN}
DUR = EV['dur']; N = int(sr * DUR)
vo, vsr = sf.read('audio/vo.wav')
if vo.ndim > 1: vo = vo.mean(1)
g = gcd(sr, vsr); vo = resample_poly(vo, sr // g, vsr // g)
fx = np.zeros(N); crowdbus = np.zeros(N); mus = np.zeros(N)
def lowp(x, f, o=4): return sosfilt(butter(o, f, fs=sr, output='sos'), x)
def bp(x, f1, f2): return sosfilt(butter(2, [f1, f2], btype='band', fs=sr, output='sos'), x)
def put(buf, t, x, gn=1.0):
    i = int(t * sr)
    if i < 0: x = x[-i:]; i = 0
    n = min(len(x), N - i)
    if n > 0: buf[i:i + n] += x[:n] * gn
def env(n, a, d): t = np.arange(n) / sr; return np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / d)
def fade(n, a, b): i = np.arange(n); return np.minimum(1, i / max(1, a * sr)) * np.minimum(1, (n - i) / max(1, b * sr))
def hz(m): return 440 * 2 ** ((m - 69) / 12)
# ---------- sfx ----------
def kick(): n = int(0.2 * sr); t = np.arange(n) / sr; return (np.sin(2 * np.pi * (150 - 90 * t) * t) * env(n, 0.003, 0.05) + np.sin(2 * np.pi * 420 * t) * env(n, 0.002, 0.012) * 0.25) * 0.85
def head(): n = int(0.2 * sr); t = np.arange(n) / sr; return np.sin(2 * np.pi * (200 - 80 * t) * t) * env(n, 0.002, 0.04) * 0.7
def thud(): n = int(0.35 * sr); t = np.arange(n) / sr; return np.sin(2 * np.pi * (70 - 40 * t) * t) * env(n, 0.004, 0.09) * 0.9
def net(): n = int(0.45 * sr); t = np.arange(n) / sr; return np.sin(2 * np.pi * (95 - 40 * t) * t) * env(n, 0.004, 0.08) * 0.7 + lowp(R.standard_normal(n), 700) * env(n, 0.005, 0.06) * 0.25
def save(): n = int(0.18 * sr); t = np.arange(n) / sr; return np.sin(2 * np.pi * (170 - 60 * t) * t) * env(n, 0.003, 0.035) * 0.7
def clang(): n = int(0.6 * sr); t = np.arange(n) / sr; return (np.sin(2 * np.pi * 1180 * t) + 0.6 * np.sin(2 * np.pi * 1730 * t) + 0.3 * np.sin(2 * np.pi * 2610 * t)) * np.exp(-t / 0.12) * np.minimum(1, t / 0.001) * 0.28
def whistle(): n = int(0.55 * sr); t = np.arange(n) / sr; f = 2600 * (1 + 0.04 * np.sin(2 * np.pi * 28 * t)); return np.sin(np.cumsum(2 * np.pi * f / sr)) * fade(n, 0.01, 0.08) * 0.13
def pop(f=900): n = int(0.12 * sr); t = np.arange(n) / sr; return np.sin(2 * np.pi * f * t * (1 + 2 * t)) * env(n, 0.002, 0.03) * 0.35
def stamp(): a = thud() * 0.7; a[:len(pop(400))] += pop(400) * 0.5; return a
def whoosh():
    n = int(0.35 * sr); t = np.arange(n) / sr; f = np.linspace(400, 1100, n); ph = np.cumsum(2 * np.pi * f / sr)
    return (np.sin(ph) + 0.3 * np.sin(2 * ph)) * np.sin(np.pi * t / t[-1]) ** 3 * 0.08
def boom(): n = int(1.8 * sr); t = np.arange(n) / sr; return (np.sin(2 * np.pi * (55 - 15 * t) * t) * env(n, 0.005, 0.5) + lowp(R.standard_normal(n), 200) * env(n, 0.005, 0.25) * 0.4) * 0.9
def rumble(): n = int(2.6 * sr); t = np.arange(n) / sr; return lowp(R.standard_normal(n), 90) * fade(n, 0.3, 1.2) * 1.6
def click(): return pop(1400) * 0.8
# ---------- crowd (voice-like, soft) ----------
def voices(d, nv=60, lo=150, hi=330, seed=0):
    rr = np.random.default_rng(seed); n = int(d * sr); t = np.arange(n) / sr; out = np.zeros(n)
    for v in range(nv):
        f0 = rr.uniform(lo, hi); vib = 1 + 0.02 * np.sin(2 * np.pi * rr.uniform(4, 7) * t + rr.uniform(0, 6))
        ph = np.cumsum(2 * np.pi * f0 * vib / sr); w = sum(np.sin(k * ph) / k for k in range(1, 7))
        am = 0.6 + 0.4 * np.sin(2 * np.pi * rr.uniform(0.1, 0.6) * t + rr.uniform(0, 6)); out += w * am * rr.uniform(0.5, 1)
    out = bp(out, 250, 2400) * 0.6 + bp(out, 600, 1100) * 0.7; out = lowp(out, 2800)
    return out / np.abs(out).max()
BED = voices(12.0, 50, 120, 260, 1); BED = lowp(BED, 1500) * 0.5
def bed(t0, t1, lvl):
    i = int(t0 * sr); n = int((t1 - t0) * sr); reps = n // len(BED) + 2; x = np.tile(BED, reps)[:n]
    put(crowdbus, t0, x * fade(n, 0.6, 0.8) * lvl)
CH_S = [voices(3.5, 70, 170, 360, s) for s in (2, 3, 4)]
def cheer(t, d, lvl):
    x = CH_S[int(t * 7) % 3]; n = min(len(x), int(d * sr)); y = x[:n] * fade(n, 0.08, min(1.2, d * 0.5))
    tt = np.arange(n) / sr; y = y * (1 + 0.25 * np.exp(-tt / 0.6)); put(crowdbus, t, y * lvl)
def ooh(t, lvl): x = lowp(CH_S[1], 1100)[:int(1.4 * sr)]; n = len(x); put(crowdbus, t, x * fade(n, 0.15, 0.8) * lvl * 1.2)
# 3D scenes (animated plays) get a crowd bed
for a, b in EV['plays']: bed(max(0, a - 0.2), b + 0.2, 0.2)
# events
for ty, t in EV['sfx']:
    rp = ty.startswith('r') and ty not in ('roar', 'rumble'); k = ty[1:] if rp else ty; gm = 0.55 if rp else 1.0
    if k == 'kick': put(fx, t, kick(), 0.9 * gm)
    elif k == 'soft': put(fx, t, kick(), 0.5 * gm)
    elif k == 'head': put(fx, t, head(), 0.9 * gm)
    elif k == 'net': put(fx, t, net(), 0.8 * gm)
    elif k == 'save': put(fx, t, save(), 0.9 * gm)
    elif k == 'clang': put(fx, t, clang(), 0.8 * gm)
    elif k == 'whistle': put(fx, t, whistle(), 0.8)
    elif k == 'cheer': cheer(t, 3.2 if not rp else 1.5, 0.75 * gm)
    elif k == 'roar': cheer(t, 3.5, 0.95)
    elif k == 'groan' or k == 'ooh': ooh(t, 0.55 * gm)
    elif k == 'stamp': put(fx, t, stamp(), 0.65)
    elif k == 'whoosh': put(fx, t - 0.1, whoosh(), 0.7)
    elif k == 'boom': put(fx, t, boom(), 0.6)
    elif k == 'stinger': put(fx, t, boom(), 0.45); put(fx, t - 0.15, whoosh(), 0.8)
    elif k == 'rumble': put(fx, t, rumble(), 0.7)
    elif k == 'click': put(fx, t, click(), 0.8)
    elif k == 'pop': put(fx, t, pop(900), 0.55)
    elif k == 'sing': bed(t, t + 4.5, 0.5)
for t in EV['cuts'][1:]: put(fx, t - 0.08, whoosh(), 0.25)
# ---------- music: original orchestral underscore (D minor → D major) ----------
def strings(ms, d, att=0.6, rel=0.9, bright=1600):
    n = int(d * sr); t = np.arange(n) / sr; x = np.zeros(n)
    for m in ms:
        for det in (-0.07, 0.0, 0.07):
            f = hz(m + det); ph = 2 * np.pi * f * t * (1 + 0.002 * np.sin(2 * np.pi * 5.2 * t)) + R.uniform(0, 6); x += sum(np.sin(k * ph) / k for k in range(1, 7))
    x = lowp(x, bright, 2); return x * np.minimum(1, t / att) * np.minimum(1, np.maximum(0, d - t) / rel) / len(ms) * 0.16
def brass(ms, d, att=0.06):
    n = int(d * sr); t = np.arange(n) / sr; x = np.zeros(n)
    for m in ms: f = hz(m); ph = 2 * np.pi * f * t; x += sum(np.sin(k * ph) / k ** 1.2 for k in range(1, 9))
    x = lowp(x, 2000, 2); return x * np.minimum(1, t / att) * np.exp(-t / 2.5) * np.minimum(1, np.maximum(0, d - t) / 0.5) / len(ms) * 0.3
def timp(m=38, d=1.4): n = int(d * sr); t = np.arange(n) / sr; f = hz(m); return (np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 1.5 * t) * np.exp(-t / 0.3)) * np.exp(-t / 0.5) * np.minimum(1, t / 0.004) * 0.55
def pizz(m, d=0.4): n = int(d * sr); t = np.arange(n) / sr; f = hz(m); return (np.sin(2 * np.pi * f * t) + 0.4 * np.sin(4 * np.pi * f * t)) * np.exp(-t / 0.15) * np.minimum(1, t / 0.004) * 0.45
def glock(m): n = int(1.2 * sr); t = np.arange(n) / sr; f = hz(m); return (np.sin(2 * np.pi * f * t) + 0.3 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t / 0.1)) * np.exp(-t / 0.5) * np.minimum(1, t / 0.001) * 0.16
MIN = [[38, 50, 53, 57], [34, 50, 53, 58], [36, 48, 52, 55], [33, 49, 52, 57]]  # Dm Bb C A
MAJ = [[38, 50, 54, 57], [43, 50, 55, 59], [35, 50, 54, 59], [45, 49, 52, 57]]  # D G Bm A
BAR = 2.4
def chords(t0, t1, prog, lvl, bright=1400):
    t = t0; i = 0
    while t < t1 - 0.2:
        d = min(BAR, t1 - t); ch = prog[i % 4]; put(mus, t, strings(ch[1:], d + 0.5, 0.5, 0.7, bright), lvl); put(mus, t, strings([ch[0]], d + 0.5, 0.4, 0.7, 600), lvl * 0.9); i += 1; t += BAR
def ostinato(t0, t1, prog, lvl, rise=True):  # pulsing low strings that build
    step = BAR / 8; t = t0; j = 0
    while t < t1 - 0.05:
        ch = prog[int((t - t0) // BAR) % 4]; a = lvl * (0.5 + 0.5 * min(1, (t - t0) / max(1, t1 - t0)) if rise else 1)
        put(mus, t, pizz(ch[0] + 12 + (7 if j % 4 == 2 else 0), 0.3), a * 0.7)
        if j % 4 == 0: put(mus, t, timp(ch[0], 0.8), a * 0.35)
        j += 1; t = t0 + j * step
def triumph(t0, t1, lvl):
    chords(t0, t1, MAJ, lvl, 2200); put(mus, t0, timp(38, 2.0), lvl * 1.0); put(mus, t0, brass([50, 57, 62, 66], min(4.0, t1 - t0)), lvl * 0.9)
    for i, m in enumerate([74, 78, 81, 86]): put(mus, t0 + 0.1 + i * 0.09, glock(m), lvl * 0.6)
    t = t0 + BAR * 2
    while t < t1 - 1.5: put(mus, t, brass([50, 57, 62], min(BAR * 2, t1 - t)), lvl * 0.5); t += BAR * 2
def dark(t0, t1, lvl): chords(t0, t1, MIN, lvl, 1000)
def stinger(t): put(mus, t, timp(38, 2.0), 1.0); put(mus, t, brass([38, 45, 50, 53], 2.2, 0.03), 0.9)
# hook
dark(0, LT['h3'], 0.7); ostinato(LT['h1'] - 0.5, LT['h3'], MIN, 0.7)
triumph(LT['h3'] - 0.1, LT['c1'] - 0.2, 0.8)
PARTS = ['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'o0']
# calm underscore per part (major), with darker / building sections for the big stories
SEG = []
for i, pk in enumerate(PARTS[:-1]):
    stinger(LT[pk] - 0.15); SEG.append([LT[pk] + 0.9, LT[PARTS[i + 1]] - 0.2, 'maj'])
def carve(a, b, mode):  # replace the [a,b] slice of the base plan with another mode
    out = []
    for s0, s1, m in SEG:
        if s1 <= a or s0 >= b: out.append([s0, s1, m]); continue
        if s0 < a: out.append([s0, a, m])
        out.append([max(a, s0), min(b, s1), mode])
        if s1 > b: out.append([b, s1, m])
    SEG[:] = out
carve(LT['c4'] + 0.9, LT['y86'] - 0.2, 'quiet')        # Heysel
carve(LT['y99'] - 0.2, LT['y99c'] - 0.2, 'build')      # Camp Nou 1999
carve(LT['y05'] - 0.2, LT['y05c'] + 6.0, 'build')      # Istanbul 2005
carve(LT['y08'] - 0.2, LT['y08c'] - 0.2, 'build')      # Moscow shoot-out
carve(LT['y26b'] - 0.2, LT['y26c'] - 0.1, 'build')     # Budapest shoot-out
for s0, s1, m in SEG:
    if s1 - s0 < 0.6: continue
    if m == 'maj': chords(s0, s1, MAJ, 0.36, 1500)
    elif m == 'quiet': chords(s0, s1, MIN, 0.22, 800)
    else: dark(s0, s1, 0.5); ostinato(s0, s1, MIN, 0.7)
for k in ('y99c', 'y26c'): stinger(LT[k] - 0.05)
put(mus, LT['y05c'] + 6.0, timp(38, 2.0), 0.8)
triumph(LT['o0'] - 0.1, DUR, 0.75)
# ---------- mix ----------
def follow(x, tc): a = np.exp(-1 / (tc * sr)); return lfilter([1 - a], [1, -a], x)
vo_r = np.zeros(N); L = min(len(vo), N); vo_r[:L] = vo[:L]; vo_n = vo_r / np.abs(vo_r).max()
venv = follow(np.abs(vo_n), 0.08); venv = np.minimum(1, venv / (venv.max() * 0.25 + 1e-9))
mus = lowp(mus, 8000, 2); mus_n = mus / np.abs(mus).max() * (1 - 0.6 * venv)
crowdbus = lowp(crowdbus, 3000, 2); cr_n = crowdbus / max(1e-6, np.abs(crowdbus).max()) * (1 - 0.45 * venv)
fx_n = fx / max(1e-6, np.abs(fx).max())
mix = vo_n * 1.0 + fx_n * 0.38 + cr_n * 0.22 + mus_n * 0.09
fo = int(1.5 * sr); mix[-fo:] *= np.linspace(1, 0, fo)
mix /= np.abs(mix).max() / 0.9
sf.write('audio/mix.wav', np.stack([mix, mix], 1).astype(np.float32), sr)
print('ok', len(mix) / sr)

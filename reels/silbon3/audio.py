import json, sys, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, resample_poly, fftconvolve
part = sys.argv[1]
sr = 48000
T = json.load(open(f'audio/times_{part}.json')); L = json.load(open(f'audio/lines_{part}.json'))
DUR = T['DUR']; N = int(sr * DUR); R = np.random.default_rng(7 if part == 'p1' else 8)
vo, vsr = sf.read(f'audio/vo_{part}.wav'); vo = resample_poly(vo, 2, 1)
def lp(x, f, o=4): return sosfilt(butter(o, f, fs=sr, output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=sr, output='sos'), x)
def bp(x, a, b, o=2): return sosfilt(butter(o, [a, b], 'band', fs=sr, output='sos'), x)
def env(n, a, d): t = np.arange(n) / sr; return np.minimum(1, t / a) * np.exp(-t / d)
def tt(d): return np.arange(int(d * sr)) / sr
def put(b, t, x, g=1.0):
    i = int(t * sr)
    if i < 0: x = x[-i:]; i = 0
    n = min(len(x), N - i)
    if n > 0: b[i:i + n] += x[:n] * g
def W(a, b): return int(a * sr), int(b * sr)
IR = (R.standard_normal(int(2.6 * sr)) * np.exp(-np.arange(int(2.6 * sr)) / sr / 0.7)); IR = lp(IR, 5000); IR /= np.sqrt((IR ** 2).sum())
def verb(x, wet=0.35): return x * (1 - wet) + fftconvolve(x, IR)[:len(x)] * wet * 2.2
LT = lambda k: L[k]['t0']; LE = lambda k: L[k]['t1']
def WD(k, pre):
    for w, a, b in L[k]['words']:
        if ''.join(ch for ch in w.lower() if ch.isalnum()).startswith(pre): return a
    raise KeyError(k + pre)
# ---------- instruments ----------
def whistle(dur_note=0.3, notes=(523.25, 587.33, 659.25, 698.46, 783.99, 880.0, 987.77), glide=0.06, amp=0.3):
    n = int(len(notes) * dur_note * sr) + int(0.3 * sr); t = np.arange(n) / sr
    f = np.zeros(n)
    for i, fr in enumerate(notes):
        a = int(i * dur_note * sr); f[a:] = fr
    # portamento
    k = int(glide * sr); f = np.convolve(f, np.ones(k) / k, mode='same'); f[:k] = notes[0]
    f *= 1 + 0.012 * np.sin(2 * np.pi * 5.6 * t)
    ph = 2 * np.pi * np.cumsum(f) / sr
    e = np.zeros(n)
    for i in range(len(notes)):
        a = int(i * dur_note * sr); m = int(dur_note * sr * 1.05); seg = np.minimum(1, np.arange(m) / (0.03 * sr)) * np.minimum(1, (m - np.arange(m)) / (0.05 * sr)); e[a:a + m] = np.maximum(e[a:a + m], seg[:len(e[a:a + m])])
    e = np.convolve(e, np.ones(400) / 400, mode='same')
    tone = np.sin(ph) + 0.08 * np.sin(2 * ph)
    breath = bp(R.standard_normal(n), 1500, 4500) * 0.06
    return (tone + breath) * e * amp
def far(x, g=0.25): return verb(lp(x, 1800), 0.7) * g
def drone(d, base=55.0, g=0.08):
    t = tt(d); x = np.zeros(len(t))
    for m, a in [(1, 1), (1.5, 0.35), (2.0, 0.25), (1.007, 0.8)]:
        x += a * np.sin(2 * np.pi * base * m * t + m)
    x *= 0.6 + 0.4 * np.sin(2 * np.pi * 0.07 * t) ** 2
    wind = lp(R.standard_normal(len(t)), 420) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.11 * t + 1)) * 2.2
    return (x * 0.5 + wind) * g
def crickets(d, g=0.03):
    t = tt(d); x = np.zeros(len(t))
    for c in range(5):
        f = 4100 + c * 270 + R.uniform(-60, 60); rate = R.uniform(1.8, 3.2); off = R.uniform(0, 1)
        gate = (np.sin(2 * np.pi * rate * t + off * 6) > 0.55).astype(float); gate = np.convolve(gate, np.ones(240) / 240, mode='same')
        x += np.sin(2 * np.pi * f * t) * (0.5 + 0.5 * np.sin(2 * np.pi * 32 * t)) * gate * R.uniform(0.5, 1)
    return x * g
def boom(d=2.5, g=0.7):
    t = tt(d); return (np.sin(2 * np.pi * (48 - 14 * t / d) * t) * np.exp(-t / 0.9) + lp(R.standard_normal(len(t)), 220) * np.exp(-t / 0.35) * 0.8) * g
def swell(d=2.0, g=0.12, f0=110):
    t = tt(d); x = np.zeros(len(t))
    for det in [-3, 0, 4, 7.1]:
        fr = f0 * 2 ** (det / 1200 * 10)
        x += 2 * ((t * fr) % 1) - 1
    x = lp(x, 900) * (t / d) ** 2.2
    return x * g
def whoosh(d=0.45, g=0.14, f0=600, f1=3000):
    n = int(d * sr); t = np.arange(n) / sr; x = R.standard_normal(n); y = np.zeros(n)
    for i, (a, b) in enumerate([(f0, f0 * 2), (f0 * 2, f1)]): y += bp(x, a, b) * (np.sin(np.pi * t / d) ** 2) * (1 if i else 0.6)
    return y * g
def thunk(g=0.5):
    n = int(0.35 * sr); t = np.arange(n) / sr; return (np.sin(2 * np.pi * (160 - 80 * t) * t) * env(n, 0.001, 0.06) + bp(R.standard_normal(n), 1500, 5000) * env(n, 0.0005, 0.012) * 0.6) * g
def click(g=0.25):
    n = int(0.05 * sr); return bp(R.standard_normal(n), 2000, 7000) * env(n, 0.0003, 0.005) * g
def clack(g=0.35):
    n = int(0.25 * sr); t = np.arange(n) / sr; return (np.sin(2 * np.pi * 1850 * t) * 0.6 + np.sin(2 * np.pi * 2720 * t) * 0.4 + np.sin(2 * np.pi * 640 * t) * 0.5) * env(n, 0.0004, 0.035) * g
def thud(g=0.8):
    n = int(0.7 * sr); t = np.arange(n) / sr; return (np.sin(2 * np.pi * (70 - 30 * t) * t) * env(n, 0.002, 0.14) + lp(R.standard_normal(n), 400) * env(n, 0.001, 0.06) * 0.8 ) * g
def heart(g=0.5):
    n = int(0.6 * sr); t = np.arange(n) / sr; b = lambda: np.sin(2 * np.pi * 52 * t) * env(n, 0.004, 0.07)
    x = b(); y = np.zeros(n); k = int(0.22 * sr); y[k:] = x[:n - k] * 0.7; return (x + y) * g
def bark(g=0.45):
    d = 0.17; n = int(d * sr); t = np.arange(n) / sr; f = 520 - 260 * (t / d) ** 0.6
    saw = 2 * ((np.cumsum(f) / sr) % 1) - 1; x = bp(saw, 500, 2600) * 1.4 + bp(R.standard_normal(n), 900, 3000) * 0.35
    return x * env(n, 0.006, 0.07) * g
def creak(d=1.1, g=0.08):
    t = tt(d); f = 260 + 120 * np.sin(2 * np.pi * 0.7 * t) + 30 * R.standard_normal(len(t)).cumsum() / sr * 50
    ph = 2 * np.pi * np.cumsum(f) / sr; jit = (np.sin(2 * np.pi * 38 * t) > 0.2).astype(float)
    return bp(np.sign(np.sin(ph)) * jit, 300, 2500) * np.sin(np.pi * t / d) * g
def birds(d, g=0.05):
    x = np.zeros(int(d * sr)); t0 = 0.2
    while t0 < d - 0.3:
        n = int(0.12 * sr); t = np.arange(n) / sr; f0 = R.uniform(3200, 4800); ch = np.sin(2 * np.pi * (f0 + 1800 * np.sin(np.pi * t / 0.12)) * t) * np.sin(np.pi * t / 0.12) ** 2
        i = int(t0 * sr); x[i:i + n] += ch[:len(x[i:i + n])] * R.uniform(0.4, 1); t0 += R.uniform(0.15, 0.6)
    return x * g
def musicbox(notes, step=0.36, g=0.1):
    d = len(notes) * step + 1.5; x = np.zeros(int(d * sr))
    for i, m in enumerate(notes):
        if m is None: continue
        f = 440 * 2 ** ((m - 69) / 12); n = int(1.4 * sr); t = np.arange(n) / sr
        tone = (np.sin(2 * np.pi * f * t) + 0.3 * np.sin(2 * np.pi * 2 * f * t) + 0.12 * np.sin(2 * np.pi * 4.2 * f * t)) * env(n, 0.002, 0.45)
        a = int(i * step * sr); x[a:a + n] += tone[:len(x[a:a + n])]
    return verb(x, 0.3) * g
def rustle(d, g=0.06):
    n = int(d * sr); x = bp(R.standard_normal(n), 1200, 5000) * (0.4 + 0.6 * np.abs(np.sin(np.arange(n) / sr * 23))) * np.sin(np.linspace(0, np.pi, n)) ** 1.5; return x * g
def breath(d=1.4, g=0.12):
    n = int(d * sr); x = bp(R.standard_normal(n), 300, 2200) * np.sin(np.linspace(0, np.pi, n)) ** 2; return verb(x, 0.2) * g
def whip(g=0.35):
    n = int(0.25 * sr); x = hp(R.standard_normal(n), 1500) * env(n, 0.001, 0.025); return verb(x, 0.3) * g
def dcreak(d=1.6, g=0.12):
    t = tt(d); f = 140 + 90 * np.sin(t * 5.1) + 40 * np.sin(t * 13); ph = np.cumsum(f) / sr * 2 * np.pi; x = np.sign(np.sin(ph)) * (0.5 + 0.5 * np.sin(t * 31) ** 2); return verb(bp(x, 200, 2500) * np.sin(np.linspace(0, np.pi, len(t))), 0.35) * g
def zap(d=0.18, g=0.12):
    n = int(d * sr); x = R.standard_normal(n); x = np.repeat(x[::40], 40)[:n]; return hp(x, 800) * env(n, 0.001, d / 3) * g
def whimper(g=0.08):
    t = tt(0.5); f = np.linspace(1100, 600, len(t)); ph = np.cumsum(f) / sr * 2 * np.pi; return verb(np.sin(ph) * (0.6 + 0.4 * np.sin(t * 40)) * np.sin(np.linspace(0, np.pi, len(t))), 0.3) * g
def roomtone(d, g=0.01): return lp(R.standard_normal(int(d * sr)), 300) * g
def fire(d, g=0.05):
    n = int(d * sr); x = lp(R.standard_normal(n), 900) * 0.6
    cr = np.zeros(n)
    for _ in range(int(d * 9)):
        i = R.integers(0, n - 2000); cr[i:i + 600] += bp(R.standard_normal(600), 1500, 6000) * env(600, 0.0002, 0.004) * R.uniform(0.3, 1.2)
    return (x + cr) * g
fx = np.zeros(N); amb = np.zeros(N); mus = np.zeros(N)
if part == 'p1':
    # bedroom: soft music box + room tone, dart
    put(amb, 0, roomtone(T['sleepT'] + 0.6))
    put(mus, 0.0, musicbox([69, 72, 76, 74, 72, 71, 69, None, 68, 71, 74, 72, 71, 69, 68, None, 69, 72, 76, 74, 72], 0.4, 0.09))
    put(fx, T['throwT'] - 0.05, whoosh(0.32, 0.18, 900, 4000)); put(fx, T['hitT'], thunk(0.55))
    put(fx, T['hitT'] + 0.25, whoosh(0.7, 0.08, 300, 1500))
    put(fx, T['venT'] - 0.05, boom(1.6, 0.35)); put(mus, T['venT'] - 0.9, swell(1.0, 0.05))
    put(fx, T['sleepT'] + 0.45, click(0.35))
    # title sting
    put(mus, T['titleT'] - 1.1, swell(1.15, 0.08, 98)); put(fx, T['titleT'], boom(2.4, 0.55))
    # llanos: wind drone + crickets
    a0 = T['wakeT']; put(amb, a0, drone(T['DUR'] - a0, 55, 0.07)); cr = crickets(T['porchT'] - a0, 0.025)
    tg = np.arange(len(cr)) / sr + a0; gk = np.interp(tg, [a0, T['heardT'], T['heardT'] + 0.3, LT('b4') + 1.2, LE('b4') + 0.8, 999], [1, 1, 0, 0, 1, 1]); cr *= gk
    put(amb, a0, cr)
    # the whistle, FAR away (quiet, filtered, reverb)
    put(fx, T['whistleT'], far(whistle(0.33), 0.13))
    put(mus, T['heardT'], swell(2.4, 0.04, 82))
    # porch: lamp creak, chair creak, grab hit
    put(amb, T['porchT'], creak(1.2, 0.03)); put(fx, T['grabT'], thud(0.25)); put(mus, T['grabT'], swell(1.0, 0.03, 110))
    put(amb, T['porchT'], fire(T['faceT'] - T['porchT'], 0.012))
    # "he is right behind you": silence -> heartbeat -> reveal
    nb = int((T['revealT'] - T['faceT'] - 0.2) / 0.58)
    for i in range(nb): put(fx, T['faceT'] + 0.1 + i * 0.58, heart(0.4 + 0.5 * i / max(1, nb)))
    put(fx, WD('c4', 'breath') - 0.3, breath(1.6, 0.16))
    # grass moves with no wind
    put(fx, WD('b2', 'grass') - 0.2, rustle(2.6, 0.05)); i0, i1 = W(WD('b2', 'and'), LE('b2') + 0.5); amb[i0:i1] *= 0.4
    put(mus, T['revealT'] - 1.6, swell(1.6, 0.11, 73))
    put(fx, T['revealT'], boom(3.0, 0.9)); put(fx, T['revealT'], whoosh(0.5, 0.2, 200, 1200))
    put(fx, T['revealT'] + 0.6, whistle(0.18, (987.77, 880.0, 783.99), amp=0.05))
    put(fx, T['endT'], boom(2.2, 0.4))
    # duck ambience during silence before reveal
    i0, i1 = W(T['faceT'], T['revealT']); amb[i0:i1] *= 0.25
elif part == 's':
    def step(g=0.15, f=600): n = int(0.09 * sr); return lp(R.standard_normal(n), f) * env(n, 0.002, 0.025) * g
    def bones(n=6, g=0.22):
        out = np.zeros(int((n * 0.07 + 0.4) * sr))
        for k in range(n): put2(out, k * 0.06 + R.uniform(0, 0.03), clack(g * R.uniform(0.5, 1.0)))
        return out
    def put2(b, t, x):
        i0 = int(t * sr); m = min(len(x), len(b) - i0)
        if m > 0: b[i0:i0 + m] += x[:m]
    def engine(d, g=0.06):
        tq = tt(d); x = np.sin(2 * np.pi * 42 * tq) * 0.6 + lp(R.standard_normal(len(tq)), 160) * 2; return x * np.exp(-tq / (d * 0.5)) * g
    def mixs(*xs):
        o = np.zeros(max(len(x) for x in xs))
        for x in xs: o[:len(x)] += x
        return o
    def slam(g=0.6): return mixs(thud(g), clack(g * 0.4))
    def shutter(g=0.35): return mixs(clack(g), thud(g * 0.5))
    WH = lambda dn=0.3, nt=(523.25, 587.33, 659.25, 698.46, 783.99, 880.0, 987.77): whistle(dn, nt)
    ND = (987.77, 880.0, 783.99, 698.46, 659.25, 587.33, 523.25)
    # night ambience: crickets + wind drone, quiet room tone inside, dawn birds
    nightSegs = [(0, T['mornT']), (T['bedT'], T['sunT'])]
    for a, b in nightSegs: put(amb, a, crickets(b - a, 0.022)); put(amb, a, drone(b - a, 49, 0.05))
    put(amb, T['mornT'], birds(T['bedT'] - T['mornT'], 0.03)); put(amb, T['sunT'], birds(T['endT'] - T['sunT'], 0.035))
    put(mus, 0, swell(T['streetT'] + 0.2, 0.05, 55)); put(fx, T['streetT'], boom(2.2, 0.35))
    put(fx, T['seeT'] - 0.1, far(WH(0.18), 0.1)); put(fx, T['goneT'] - 0.15, zap(0.4, 0.05)); put(fx, T['titleT'], boom(2.5, 0.7))
    put(fx, T['busT'], engine(2.4, 0.08)); put(fx, T['busT'] + 0.1, whoosh(1.0, 0.05, 200, 1200))
    k = T['doorsT']
    while k < T['postT']: put(fx, k, step(0.1, 500)); k += 0.36
    wt = T['winT'] + 0.2; put(fx, wt, shutter(0.3)); put(fx, wt + 0.18, shutter(0.22))
    put(fx, T['dozT'], heart(0.25)); put(fx, T['nobodyT'] + 2.0, slam(0.55))
    k = T['nobodyT']
    while k < T['grabT']: put(fx, k, step(0.07, 450)); k += 0.31
    put(fx, T['grabW'], whip(0.18)); put(fx, T['grabW'], thud(0.3))
    put(fx, T['ruleA'] + 0.2, WH(0.26) * 0.16); put(fx, T['ruleA'] + 0.35, whoosh(0.3, 0.06))
    put(fx, T['ruleB'] + 0.2, far(WH(0.3), 0.05)); put(fx, T['nextT'], boom(2.4, 0.95)); put(fx, T['nextT'], zap(0.3, 0.1)); put(mus, T['ruleB'], swell(T['nextT'] - T['ruleB'], 0.07, 62))
    put(fx, T['laughT'], breath(0.8, 0.04)); k = T['outT'] + 0.2
    while k < T['mornT'] - 0.4: put(fx, k, step(0.06, 450)); k += 0.4
    put(fx, T['outT'] + 1.7, zap(0.35, 0.05)); put(fx, T['outT'] + 1.5, far(WH(0.22, ND), 0.08))
    put(fx, T['mornT'], whoosh(0.5, 0.07)); put(fx, T['hatT'] + 0.2, heart(0.2)); put(fx, T['hereT'] - 0.05, thunk(0.3))
    put(mus, T['bedT'], musicbox([69, None, 72, 71, None, 67, 69], 0.5, 0.045))
    put(fx, T['heardT'], far(WH(0.32, ND), 0.07)); put(fx, T['farT'], boom(2.0, 0.6)); put(fx, T['farT'], whip(0.15))
    k = T['winS'] + 0.1
    while k < T['bonesT']: put(fx, k, step(0.12, 380)); k += 0.42
    put(fx, T['bonesT'], bones(9, 0.24)); put(fx, T['bonesT'] + 0.5, bones(5, 0.18)); put(mus, T['winS'], swell(T['eyesT'] + 0.5 - T['winS'], 0.07, 58))
    put(fx, T['shutT'], thud(0.45)); k = T['shutT'] + 0.2
    while k < T['dogT']: put(fx, k, heart(0.28)); k += 0.75
    put(fx, T['stopT'] + 0.05, step(0.22, 380)); put(fx, T['stopT'] + 0.45, step(0.18, 380))
    for c in ['c1', 'c2', 'c3']: put(fx, T[c], clack(0.4)); put(fx, T[c] + 0.04, clack(0.25))
    put(fx, T['lateT'] + 0.4, clack(0.32)); put(mus, T['faceT'], swell(T['dogT'] - T['faceT'], 0.09, 52))
    for i0 in range(7): put(fx, T['barkT'] - 0.25 + i0 * 0.32, bark(0.42 if i0 % 3 != 2 else 0.3))
    put(fx, T['stopC'] + 0.7, far(WH(0.3, ND), 0.08)); put(fx, T['sunT'], whoosh(0.6, 0.05, 300, 2000)); put(fx, T['openT'], breath(1.2, 0.08))
    put(fx, T['newT'], heart(0.3)); put(fx, T['meT'], boom(2.8, 1.0)); put(fx, T['meT'], zap(0.4, 0.12))
    put(fx, T['endT'] - 0.3, far(WH(0.3), 0.1)); put(fx, T['end2'], boom(2.0, 0.4))
# whooshes on cuts (soft)
cuts = {'s': ['busT', 'doorsT', 'postT', 'grabT', 'pedroT', 'mornT', 'bedT', 'door1', 'dogT', 'sunT', 'postT2'], 'm': ['sleepT', 'wakeT', 'droneT', 'kidsT', 'emptyT', 'waterT', 'runT', 'doorT', 'bedT'], 'p1': ['sleepT', 'wakeT', 'porchT', 'closeT', 'faceT'], 'p2': ['runT', 'fireT', 'doorT', 'countT', 'whisperT', 'barkT', 'wakeT']}[part]
for c in cuts: put(fx, T[c] - 0.22, whoosh(0.4, 0.06, 400, 2500))
# VO + ducking
v = np.zeros(N); n = min(len(vo), N); v[:n] = vo[:n]
if part == 's':
    # narrator chain: warmth (low shelf), de-harsh, gentle compression, small dark room; whispered lines get breath noise
    def comp(x, th=0.08, ratio=3.0, att=0.004, rel=0.12):
        e = np.abs(x); out = np.zeros_like(e); a1 = np.exp(-1 / (att * sr)); r1 = np.exp(-1 / (rel * sr)); g = 0.0
        # vectorised envelope via smoothing (approx. peak follower)
        e = np.maximum.reduce([e, np.roll(e, 1), np.roll(e, 2)]); env_ = np.convolve(e, np.ones(int(0.01 * sr)) / int(0.01 * sr), mode='same')
        over = np.maximum(env_ / th, 1); gain = over ** (1 / ratio - 1); gain = np.convolve(gain, np.ones(int(0.03 * sr)) / int(0.03 * sr), mode='same'); return x * gain
    v = v + lp(v, 180, 2) * 0.55 - bp(v, 3500, 6500) * 0.18
    for k, ln in L.items():
        if ln.get('fx') == 'whisper':
            a0, b0 = W(ln['t0'], ln['t1'] + 0.1); seg_ = v[a0:b0].copy(); e = np.convolve(np.abs(seg_), np.ones(960) / 960, mode='same')
            br_ = bp(R.standard_normal(len(seg_)), 1800, 7000) * e * 2.2; v[a0:b0] = hp(seg_, 350) * 0.55 + br_
    v = comp(v); v = v / max(1e-6, np.abs(v).max()) * 0.9
    IRs = R.standard_normal(int(0.9 * sr)) * np.exp(-np.arange(int(0.9 * sr)) / sr / 0.22); IRs = lp(IRs, 3500); IRs /= np.sqrt((IRs ** 2).sum())
    v = v * 0.88 + fftconvolve(v, IRs)[:len(v)] * 0.16
envv = np.convolve(np.abs(v), np.ones(4800) / 4800, mode='same'); duck = 1 - 0.55 * np.clip(envv / 0.03, 0, 1)
bed = (amb + mus) * duck
mix = v * 1.0 + bed + fx * (1 - 0.25 * np.clip(envv / 0.03, 0, 1))
mix = hp(mix, 30)
st = np.stack([mix, mix], 1)
# subtle stereo widening of ambience
st[:, 0] += lp(amb, 3000) * 0.0; st /= max(1.0, np.abs(st).max() / 0.95)
sf.write(f'audio/mix_{part}.wav', st, sr)
print(part, 'ok', DUR, np.abs(st).max())

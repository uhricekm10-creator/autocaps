// ===== motion: run cycle driven by distance, kicks, slides, headers, keeper dives =====
// side-view angles: 0 = forward, 90 = down, 180 = back, -90 = up
function legRun(p, k) { const th = 90 - (16 + 34 * k) * Math.sin(p); const fl = 10 + (30 + 75 * k) * Math.pow(Math.max(0, Math.cos(p + 0.45)), 1.4); return [th, th + fl]; }
function runCyc(ph, k = 1) { // k: 0 = walk, 1 = sprint
  const s = Math.sin(ph), a = legRun(ph, k), b = legRun(ph + Math.PI, k), sw = 18 + 36 * k, bend = 40 + 60 * k;
  return { tor: -86 + 11 * k + 2.5 * k * Math.sin(2 * ph), arch: 2, head: 6 + 4 * k, fx: 0.7,
    lL1: a[0], lL2: a[1], lR1: b[0], lR2: b[1],
    aL1: 90 + sw * s, aL2: 90 + sw * s - bend, aR1: 90 - sw * s, aR2: 90 - sw * s - bend };
}
const runBob = (ph, k = 1) => k * (0.07 * Math.abs(Math.sin(ph)) - 0.035);
const IDLE = { tor: -88, head: 2, fx: 0.5, lL1: 96, lL2: 92, lR1: 84, lR2: 88, aL1: 100, aL2: 92, aR1: 80, aR2: 86 };
const READY = { tor: -80, head: 6, fx: 0.6, lL1: 104, lL2: 84, lR1: 74, lR2: 96, aL1: 110, aL2: 70, aR1: 70, aR2: 40 };
const HANDS_HEAD = { tor: -92, head: -14, fx: 0.4, lL1: 98, lL2: 92, lR1: 82, lR2: 88, aL1: -150, aL2: 30, aR1: -40, aR2: 160 };
const HANDS_HIPS = { tor: -94, head: 18, fx: 0.4, lL1: 98, lL2: 92, lR1: 82, lR2: 88, aL1: 150, aL2: 40, aR1: 130, aR2: 30 };
const PLANE = { tor: -80, head: -8, fx: 0.7, aL1: 175, aL2: 185, aR1: 5, aR2: -5 };
function keyT(keys, t) { // [[time, pose], ...] eased
  if (t <= keys[0][0]) return Object.assign({}, POSE0, keys[0][1]);
  for (let i = 0; i < keys.length - 1; i++) { const [ta, pa] = keys[i], [tb, pb] = keys[i + 1]; if (t <= tb) return mixPose(pa, pb, ease((t - ta) / (tb - ta))); }
  return Object.assign({}, POSE0, keys[keys.length - 1][1]);
}
const swapLR = p => { const o = Object.assign({}, p); [o.lL1, o.lR1] = [p.lR1, p.lL1]; [o.lL2, o.lR2] = [p.lR2, p.lL2]; [o.aL1, o.aR1] = [p.aR1, p.aL1]; [o.aL2, o.aR2] = [p.aR2, p.aL2]; return o; };
// right-foot strike; dt = time relative to contact
const K_PLANT = { tor: -80, head: 14, fx: 0.7, lL1: 78, lL2: 96, lR1: 148, lR2: 205, aL1: -15, aL2: -30, aR1: 150, aR2: 120 };
const K_HIT = { tor: -94, head: 16, fx: 0.7, lL1: 94, lL2: 96, lR1: 66, lR2: 62, aL1: 20, aL2: 0, aR1: 140, aR2: 120 };
const K_FOLLOW = { tor: -104, head: 6, fx: 0.7, lL1: 98, lL2: 92, lR1: 8, lR2: -6, aL1: 40, aL2: 20, aR1: 165, aR2: 150 };
const K_LAND = { tor: -82, head: 4, fx: 0.7, lL1: 120, lL2: 135, lR1: 70, lR2: 92, aL1: 120, aL2: 60, aR1: 70, aR2: 20 };
function kickPose(dt, runPose, opt = {}) {
  const pw = opt.power ?? 1, run = runPose || IDLE;
  const hit = mixPose(K_PLANT, K_HIT, 1), fol = mixPose(K_HIT, K_FOLLOW, pw);
  let p = keyT([[-0.32, run], [-0.12, K_PLANT], [0, hit], [0.13, fol], [0.42, K_LAND], [0.7, opt.after || IDLE]], dt);
  return opt.left ? swapLR(p) : p;
}
// a poke while sliding (feet first)
const SLIDE = { tor: -150, arch: -4, head: 40, fx: 0.7, lL1: 4, lL2: -2, lR1: 70, lR2: 150, aL1: 150, aL2: 120, aR1: -40, aR2: -70 };
// header: crouch, take-off, cocked in the air, snap through
const H_CROUCH = { tor: -70, head: -10, fx: 0.7, lL1: 50, lL2: 125, lR1: 62, lR2: 140, aL1: 150, aL2: 120, aR1: 160, aR2: 130 };
const H_COCK = { tor: -104, arch: -8, head: -28, fx: 0.7, lL1: 112, lL2: 165, lR1: 82, lR2: 150, aL1: -40, aL2: -70, aR1: -20, aR2: -55 };
const H_SNAP = { tor: -66, arch: 4, head: 26, fx: 0.7, lL1: 120, lL2: 160, lR1: 95, lR2: 145, aL1: 140, aL2: 110, aR1: 160, aR2: 130 };
const H_LAND = { tor: -78, head: 6, fx: 0.7, lL1: 60, lL2: 120, lR1: 75, lR2: 130, aL1: 120, aL2: 60, aR1: 140, aR2: 80 };
function headerPose(dt, runPose) { return keyT([[-0.5, runPose || IDLE], [-0.33, H_CROUCH], [-0.12, H_COCK], [0.02, H_SNAP], [0.3, H_LAND], [0.6, IDLE]], dt); }
const headerHy = dt => dt < -0.3 ? -0.12 * seg(dt, -0.5, -0.33) : dt < 0.3 ? 0.75 * Math.sin(seg(dt, -0.3, 0.3) * Math.PI) : -0.12 * (1 - seg(dt, 0.3, 0.6));
// ---------- position tracks ----------
function trk(keys, t) { // [[time, x, z], ...]: constant speed per leg; d = distance covered so far
  let d = 0;
  if (t <= keys[0][0]) return { x: keys[0][1], z: keys[0][2], d: 0, v: 0, vx: 0, vz: 0 };
  for (let i = 0; i < keys.length - 1; i++) { const a = keys[i], b = keys[i + 1], L = Math.hypot(b[1] - a[1], b[2] - a[2]), T = Math.max(1e-3, b[0] - a[0]);
    if (t <= b[0]) { const u = (t - a[0]) / T; return { x: lerp(a[1], b[1], u), z: lerp(a[2], b[2], u), d: d + L * u, v: L / T, vx: (b[1] - a[1]) / T, vz: (b[2] - a[2]) / T }; }
    d += L; }
  const e = keys[keys.length - 1]; return { x: e[1], z: e[2], d, v: 0, vx: 0, vz: 0 };
}
function locoPose(st, t, seed = 0) { // pick walk/jog/sprint from speed; stride length grows with speed
  const k = clamp((st.v - 1.2) / 6.5), stride = lerp(1.3, 3.4, k);
  const ph = st.d / stride * Math.PI * 2 + seed;
  if (st.v < 0.35) return { pose: mixPose(IDLE, IDLE, 0), hy: 0.008 * Math.sin(t * 3 + seed), ph };
  return { pose: runCyc(ph, k), hy: runBob(ph, k), ph, k };
}
function faceDir(c, from, to, dflt = 1) { const a = P(c, [from[0], 1, from[1]]), b = P(c, [to[0], 1, to[1]]); if (!a || !b || Math.abs(b[0] - a[0]) < 0.5) return dflt; return b[0] > a[0] ? 1 : -1; }
// actor: { keys, look, scl, face: [x,z] | fn(t, st) -> [x,z], act: fn(t, st, loco) -> {pose, hy, look} }
function actor(c, t, A, ex) {
  const st = trk(A.keys, t), lo = locoPose(st, t, A.seed || 0);
  let pose = lo.pose, hy = lo.hy, lk = {};
  if (A.act) { const r = A.act(t, st, lo); if (r) { if (r.pose) pose = r.pose; if (r.hy != null) hy = r.hy; if (r.look) lk = r.look; } }
  let fp = typeof A.face === 'function' ? A.face(t, st) : A.face;
  if (!fp && st.v > 0.3) fp = [st.x + st.vx, st.z + st.vz];
  const dir = fp ? faceDir(c, [st.x, st.z], fp, A.dir0 || 1) : (A.dir0 || 1);
  ex.push(fig(c, [st.x, hy, st.z], pose, Object.assign({}, A.look, { dir }, lk), A.scl || 1.05));
  return st;
}
// ---------- goalkeeper (seen from the front) ----------
const GK_SET = { tor: -84, head: 4, fx: 0, lL1: 118, lL2: 96, lR1: 62, lR2: 84, aL1: 150, aL2: 115, aR1: 30, aR2: 65 };
const GK_LOAD = { tor: -82, head: 0, fx: 0, lL1: 125, lL2: 80, lR1: 55, lR2: 100, aL1: 160, aL2: 120, aR1: 20, aR2: 60 };
function gkDiveKeys(hi) { // dive to screen-right; hi 0 = along the grass, 1 = top corner
  const a = -12 - 32 * hi;
  return [[0, GK_LOAD],
    [0.22, { tor: -60 + 10 * hi, head: -6, fx: 0, lL1: 125, lL2: 125, lR1: 55, lR2: 115, aL1: a - 35, aL2: a - 25, aR1: a - 20, aR2: a - 10 }],
    [0.55, { tor: a + 8, head: -10, fx: 0, lL1: 178 + a * 0.2, lL2: 184, lR1: 166 + a * 0.2, lR2: 176, aL1: a - 8, aL2: a - 4, aR1: a + 6, aR2: a + 8 }],
    [1, { tor: -4, head: -18, fx: 0, lL1: 176, lL2: 182, lR1: 164, lR2: 172, aL1: -12, aL2: -6, aR1: 0, aR2: 4 }]];
}
// K: { x, z, look, scl, diveT, dur, tz, ty, set: [[t, z]...] (shuffle), react: dt before contact for 'beaten' }
function keeper(c, t, K, ex) {
  const scl = K.scl || 1.05, dur = K.dur || 0.55;
  let z = K.z; if (K.set) z = trk(K.set.map(([tt, zz]) => [tt, K.x, zz]), t).z;
  if (K.diveT == null || t < K.diveT) {
    const st = K.set ? trk(K.set.map(([tt, zz]) => [tt, K.x, zz]), t) : { v: 0 };
    const step = st.v > 0.2 ? Math.sin(t * 22) : 0;
    const pose = mixPose(GK_SET, { lL1: 112 + 10 * step, lR1: 68 + 10 * step }, 0.6);
    ex.push(fig(c, [K.x, -0.12 + 0.03 * Math.abs(step), z], Object.assign({}, GK_SET, pose), Object.assign({}, K.look, { front: true, dir: 1, expr: 'focus' }), scl));
    return [K.x, z];
  }
  const u = seg(t, K.diveT, K.diveT + dur), z0 = z, tz = K.tz, reach = K.reach ?? 0.62;
  const zz = lerp(z0, lerp(z0, tz, reach), eOut(u)); const xx = K.x + (K.fwd || 0) * eOut(u);
  const sd = faceDir(c, [K.x, z0], [K.x, tz], 1);
  const hi = clamp((K.ty - 0.3) / 1.9);
  const lieY = -0.74 * scl + 0.24;
  const air = Math.sin(clamp(u / 0.8) * Math.PI) * (0.15 + 0.75 * hi);
  const land = seg(t, K.diveT + dur * 0.75, K.diveT + dur * 1.15);
  const y = lerp(-0.12 + air, lieY, land * land);
  let pose = keyT(gkDiveKeys(hi), u);
  const after = seg(t, K.diveT + dur + 0.25, K.diveT + dur + 0.6);
  if (after > 0) pose = mixPose(pose, { tor: -4, head: -30, fx: 0, lL1: 176, lL2: 182, lR1: 164, lR2: 172, aL1: 70, aL2: 20, aR1: 30, aR2: -10 }, after);
  ex.push(fig(c, [xx, y, zz], pose, Object.assign({}, K.look, { front: true, dir: 1, flip: sd, expr: t > K.diveT + dur * 0.6 ? 'shock' : 'strain' }), scl, 0.3));
  return [xx, zz];
}
// ---------- ball path: pieces {t0, t1, a, b, h (arc), cz (side curl), cy (dip)} ----------
function ballPos(pieces, t) {
  if (t <= pieces[0].t0) return pieces[0].a.slice();
  for (let i = 0; i < pieces.length; i++) { const p = pieces[i];
    if (t <= p.t1) { if (t < p.t0) return pieces[i - 1].b.slice();
      const u = (t - p.t0) / (p.t1 - p.t0), e = p.ease ? p.ease(u) : u;
      return [lerp(p.a[0], p.b[0], e), lerp(p.a[1], p.b[1], e) + (p.h || 0) * 4 * e * (1 - e), lerp(p.a[2], p.b[2], e) + (p.cz || 0) * Math.sin(e * Math.PI)]; } }
  return pieces[pieces.length - 1].b.slice();
}
// ball rests in the back of the net after crossing the line at `line` (x,y,z) moving along sg
function netPieces(t0, line, sg, back = 1.5) {
  const b1 = [line[0] + sg * back, Math.max(0.3, line[1] * 0.85), line[2]];
  return [{ t0, t1: t0 + 0.16, a: line, b: b1, ease: eOut }, { t0: t0 + 0.16, t1: t0 + 0.16 + 0.12 + 0.12 * line[1], a: b1, b: [b1[0] - sg * 0.2, 0.17, b1[2]], ease: u => u * u }];
}
const dribble = (st, ahead = 0.7) => { const v = Math.hypot(st.vx, st.vz) || 1; return [st.x + st.vx / v * ahead, 0.17, st.z + st.vz / v * ahead]; };

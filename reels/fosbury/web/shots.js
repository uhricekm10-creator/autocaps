// ===== helpers for jumps =====
const buf = document.createElement('canvas'); buf.width = W; buf.height = H; const bctx = buf.getContext('2d');
function blurAll(px, dim = 0) {
  bctx.filter = `blur(${px}px)`; bctx.clearRect(0, 0, W, H); bctx.drawImage(cv, 0, 0); bctx.filter = 'none';
  ctx.drawImage(buf, 0, 0); if (dim) { ctx.fillStyle = `rgba(8,14,40,${dim})`; ctx.fillRect(0, 0, W, H); }
}
function world(c, t, opt = {}) { sky(c, opt.warm); stadium(c, t, opt); field(c); }

// Fosbury flop: tau = seconds relative to take-off. Returns {p, pose, look}
const FLIGHT = 0.9;
const FLOP_KEYS = [
  [0.0, { tor: -95, arch: 0, head: 0, fx: 0.6, lR1: 95, lR2: 92, lL1: 175, lL2: 100, aL1: -110, aL2: -100, aR1: -80, aR2: -90 }],
  [0.16, { tor: -112, arch: 4, head: -4, fx: 0.6, lR1: 100, lR2: 105, lL1: 165, lL2: 95, aL1: -60, aL2: -40, aR1: -40, aR2: -20 }],
  [0.3, { tor: -150, arch: 14, head: -12, fx: 0.6, lR1: 80, lR2: 125, lL1: 95, lL2: 135, aL1: 60, aL2: 70, aR1: 50, aR2: 60 }],
  [0.5, { tor: -185, arch: 36, head: -28, fx: 0.6, lR1: 40, lR2: 118, lL1: 28, lL2: 104, aL1: 40, aL2: 30, aR1: 50, aR2: 40 }],
  [0.74, { tor: -212, arch: 16, head: -12, fx: 0.6, lR1: -38, lR2: -40, lL1: -28, lL2: -30, aL1: 120, aL2: 140, aR1: 130, aR2: 150 }],
  [1.0, { tor: -180, arch: 0, head: 0, fx: 0.6, lR1: -70, lR2: -10, lL1: -55, lL2: 5, aL1: -160, aL2: -170, aR1: -150, aR2: -160 }],
];
function flop(tau, x0 = 0.45, look = {}) {
  if (tau < 0) {
    const z = -1.0 + 6.2 * tau, x = x0 + 0.9 * tau * tau, ph = tau * 15;
    const k = seg(tau, -0.22, -0.04);
    let pose = runPose(ph, -84);
    if (tau > -0.22) pose = mixPose(pose, FLOP_KEYS[0][1], ease(seg(tau, -0.22, 0)));
    const fl = Math.cos(Math.PI * k);
    return { p: [x, 0.76 + Math.abs(Math.sin(ph)) * 0.08, z], pose, look: Object.assign({ expr: 'focus', flip: Math.sign(fl || 1) * Math.max(0.18, Math.abs(fl)) }, look) };
  }
  if (tau <= FLIGHT) {
    const u = tau / FLIGHT;
    return { p: [x0, 1.0 + 4 * 1.22 * u * (1 - u) - (u < 0.1 ? (0.1 - u) * 2.4 : 0), -0.9 + 2.6 * u], pose: keyPose(FLOP_KEYS, u), look: Object.assign({ expr: u < 0.6 ? 'focus' : 'strain', flip: -1 }, look) };
  }
  const b = Math.max(0, Math.sin((tau - FLIGHT) * 14)) * 0.12 * Math.exp(-(tau - FLIGHT) * 5);
  return { p: [x0, 1.0 + b, 1.7], pose: FLOP_KEYS[4][1], look: Object.assign({ expr: 'smile', flip: -1 }, look) };
}
const STR_KEYS = [
  [0.0, { tor: -80, fx: 0.6, lR1: -20, lR2: -12, lL1: 100, lL2: 95, aL1: -60, aL2: -70, aR1: -50, aR2: -60 }],
  [0.45, { tor: 0, arch: -8, head: 8, fx: 0.6, lR1: 75, lR2: 95, lL1: 165, lL2: 120, aL1: 80, aL2: 100, aR1: 65, aR2: 95 }],
  [1.0, { tor: 25, arch: -4, head: 10, fx: 0.6, lR1: 120, lR2: 150, lL1: 180, lL2: 200, aL1: 100, aL2: 120, aR1: 70, aR2: 80 }],
];
function straddle(tau, x0 = 0.4) {
  if (tau < 0) { const ph = tau * 15, z = -1.0 + 6.4 * tau; let pose = runPose(ph, -80); if (tau > -0.18) pose = mixPose(pose, STR_KEYS[0][1], ease(seg(tau, -0.18, 0))); return { p: [x0, 0.76 + Math.abs(Math.sin(ph)) * 0.08, z], pose, look: Object.assign({}, RIV, { expr: 'serious' }) }; }
  const u = Math.min(1, tau / 0.85);
  return { p: [x0, 1.0 + 4 * 1.25 * u * (1 - u), -0.9 + 2.6 * u], pose: keyPose(STR_KEYS, u), look: Object.assign({}, RIV, { expr: u < 0.7 ? 'serious' : 'shock' }) };
}
// ===== crew around the pit (fills the scene) =====
function faceDir(c, p, v) { const a = P(c, p), b = P(c, [p[0] + v[0], p[1], p[2] + v[2]]); return a && b ? Math.sign(b[0] - a[0]) || 1 : 1; }
const OFFICIAL = { top: '#1d2f6b', shorts: '#8d8d8d', text: '', stripe: null, hair: 'none', hat: 'sun', hatCol: '#efe3b8', band: '#1d2f6b', blazer: true, shoe: '#2a2a2a', sock: false, expr: 'serious' };
const SIT = { tor: -92, fx: 0.6, lL1: -4, lL2: 88, lR1: 4, lR2: 92, aL1: 70, aL2: 20, aR1: 60, aR2: 10 };
function box3(c, x0, x1, y0, y1, z0, z1, top, side, front) {
  const V = (x, y, z) => [x, y, z];
  const fs = [[[0, 0, -1], [V(x0, y0, z0), V(x1, y0, z0), V(x1, y1, z0), V(x0, y1, z0)], front], [[0, 0, 1], [V(x0, y0, z1), V(x1, y0, z1), V(x1, y1, z1), V(x0, y1, z1)], front],
    [[-1, 0, 0], [V(x0, y0, z0), V(x0, y0, z1), V(x0, y1, z1), V(x0, y1, z0)], side], [[1, 0, 0], [V(x1, y0, z0), V(x1, y0, z1), V(x1, y1, z1), V(x1, y1, z0)], side]];
  for (const [n, p, col] of fs) { const ctr = [(x0 + x1) / 2 + n[0] * (x1 - x0) / 2, 0, (z0 + z1) / 2 + n[2] * (z1 - z0) / 2]; if ((ctr[0] - c.x) * n[0] + (ctr[2] - c.z) * n[2] < 0) poly3(c, p, col, INK, 2.5); }
  if (c.y > y1) poly3(c, [V(x0, y1, z0), V(x1, y1, z0), V(x1, y1, z1), V(x0, y1, z1)], top, INK, 2.5);
}
function crew(c, t, opt = {}) {
  const items = [];
  const flagUp = opt.flagUp || 0;
  // judge beside the near standard
  { const p = [3.4, 0.76, 1.0];
    const pose = { tor: -90, fx: 0.5, lL1: 96, lL2: 92, lR1: 84, lR2: 88, aL1: 100, aL2: 92, aR1: lerp(75, -95, eOut(flagUp)), aR2: lerp(85, -92, eOut(flagUp)) };
    items.push({ p, draw: () => manAt(c, p, pose, Object.assign({}, OFFICIAL, { dir: faceDir(c, p, [-1, 0, 0]), flag: '#ffffff', time: t, expr: flagUp > 0.5 ? 'smile' : 'serious' }), 0.95) }); }
  // judges' table with two seated officials
  { const p = [-5.0, 0.5, -2.4];
    items.push({ p, draw: () => {
      for (const dx of [-0.45, 0.45]) { const q = [p[0] + dx, 0.47, p[2] - 0.35]; manAt(c, q, Object.assign({}, SIT, { aR1: 20, aR2: -30 + Math.sin(t * 2 + dx) * 8 }), Object.assign({}, OFFICIAL, { dir: faceDir(c, q, [1, 0, 0]), hat: dx < 0 ? 'sun' : 'none', hair: dx < 0 ? 'none' : 'flat', hairCol: '#999', glasses: dx > 0, groundY: 0.0 }), 0.9); }
      box3(c, p[0] - 0.95, p[0] + 0.95, 0, 0.74, p[2] - 0.05, p[2] + 0.55, '#f4f1ea', '#d9d3c4', '#e9e4d8');
      const sp = P(c, [p[0], 0.9, p[2] + 0.25]); if (sp) { const s = c.f / sp[2]; ctx.fillStyle = '#fff'; ctx.strokeStyle = INK; ctx.lineWidth = Math.max(1, s * 0.02); ctx.fillRect(sp[0] - s * 0.15, sp[1] - s * 0.08, s * 0.3, s * 0.12); ctx.strokeRect(sp[0] - s * 0.15, sp[1] - s * 0.08, s * 0.3, s * 0.12); }
    } }); }
  // photographer kneeling
  { const p = [-3.5, 0.5, -0.7];
    const fl = opt.camFlash ? Math.max(0, 1 - Math.abs(t - opt.camFlash) * 8) : 0;
    const pose = { tor: -82, fx: 0.6, lR1: 5, lR2: 90, lL1: 100, lL2: 175, aL1: -20, aL2: -60, aR1: -10, aR2: -70 };
    items.push({ p, draw: () => manAt(c, p, pose, { top: '#6b4a2f', shorts: '#3a3a3a', text: '', stripe: null, hair: 'none', hat: 'cap', hatCol: '#2a2a2a', camera: true, camFlash: fl, dir: faceDir(c, p, [1, 0, 0.3]), expr: 'focus', shoe: '#222', sock: false }, 0.95) }); }
  // bench with resting athletes
  { const p = [-6.3, 0.45, 1.6];
    items.push({ p, draw: () => {
      box3(c, p[0] - 1.1, p[0] + 1.1, 0.36, 0.44, p[2] - 0.2, p[2] + 0.25, '#b9874f', '#8a6136', '#9c6f40');
      line3(c, [p[0] - 0.9, 0, p[2]], [p[0] - 0.9, 0.36, p[2]], INK, 0.06); line3(c, [p[0] + 0.9, 0, p[2]], [p[0] + 0.9, 0.36, p[2]], INK, 0.06);
      const kit = [['#2fa36b', '#ffffff', 'tuft', '#3a2a1a'], ['#f6c445', '#1d2f6b', 'flat', '#1b1b1b']];
      [-0.45, 0.45].forEach((dx, i) => { const q = [p[0] + dx, 0.47, p[2]]; manAt(c, q, Object.assign({}, SIT, { head: Math.sin(t * 1.3 + i) * 6 }), { top: kit[i][0], shorts: kit[i][1], text: '', stripe: null, hair: kit[i][2], hairCol: kit[i][3], dir: faceDir(c, q, [1, 0, 0]), expr: opt.benchExpr || 'serious', groundY: 0 }, 0.95); });
    } }); }
  return items;
}
// dust puffs behind running feet
function puffs(c, posFn, tau, rate, from = -9) {
  for (let k = 0; k < 4; k++) {
    const tk = Math.floor(tau * rate) / rate - k / rate; if (tk < from || tk > 0) continue;
    const age = tau - tk; if (age > 0.3) continue;
    const pz = posFn(tk); const q = P(c, [pz[0], 0.02, pz[1]]); if (!q) continue;
    const s = c.f / q[2], a = 1 - age / 0.3;
    ctx.fillStyle = `rgba(235,205,170,${0.32 * a})`;
    for (let j = 0; j < 3; j++) { ctx.beginPath(); ctx.ellipse(q[0] + (j - 1) * s * 0.12 * (1 + age * 3), q[1] - s * 0.05 * age * 4, s * (0.08 + age * 0.35), s * (0.04 + age * 0.15), 0, 0, 7); ctx.fill(); }
  }
}
// draw the pit + athletes + crew with depth sorting
function pit(c, t, ath, opt = {}) {
  const barY = opt.barY || 2.0;
  const farX = c.x > 0 ? -2.25 : 2.25, nearX = -farX;
  const items = [];
  items.push({ isMat: true, d: depth(c, [0, 0.4, 2.0]), draw: () => mat(c, -2.7, 2.7, 0.35, 3.7, 0.72, opt.squash || 0) });
  items.push({ d: depth(c, [farX, 1, 0]) + 0.02, draw: () => standard(c, farX) });
  items.push({ d: depth(c, [nearX, 1, 0]) - 0.02, draw: () => standard(c, nearX) });
  const barD = depth(c, [0.45, barY, 0]);
  items.push({ d: barD, draw: () => bar(c, barY, -2.2, 2.2, opt.glow || 0, opt.wob || 0) });
  const list = (Array.isArray(ath) ? ath : [ath]).filter(Boolean);
  for (const a of list) { const behind = depth(c, a.p) > depth(c, [a.p[0], barY, 0]); items.push({ d: behind ? barD + 0.01 : barD - 0.01, onMat: a.p[2] > 0.3, draw: () => { if (a.pre) a.pre(); manAt(c, a.p, a.pose, a.look, a.scl || 1); } }); }
  if (opt.crew !== false) for (const e of crew(c, t, opt)) items.push({ d: depth(c, e.p), draw: e.draw });
  // athletes landing on the mat must be drawn after it
  items.sort((a, b) => b.d - a.d);
  const out = items.filter(i => !i.onMat);
  const mi = out.findIndex(i => i.isMat);
  out.splice(mi + 1, 0, ...items.filter(i => i.onMat));
  for (const it of out) it.draw();
}
const ghost = (fn) => { ctx.save(); ctx.globalAlpha = 0.22; fn(); ctx.restore(); };

// ===== shots =====
const T = { s2: 3.15, s2b: 5.42, s3: 7.28, s4: 10.4, s5: 11.78, s5b: 17.12, s6: 18.85, s6b: 19.82, s7: 23.15, s8: 27.45, end: 31.0 };

function shot1(t) { // sprint at the bar (seen from behind), then turn to face us = back to the bar
  const TO = 1.85;
  const path = tau => [0.5 + 0.55 * tau * tau, -1.0 + 6.0 * tau];
  let rx, rz, p, pose, look = { front: true, expr: 'focus' };
  if (t < TO) { const q = path(t - TO); rx = q[0]; rz = q[1]; } else { rx = 0.5; rz = -1.0; }
  // tracking camera behind the runner, it slows down and lets him pull away to the bar
  const follow = rz - 3.6, stop = lerp(-5.4, -4.3, ease(seg(t, 1.9, 2.9))), k = ease(seg(t, 0.8, 1.9));
  const cz = lerp(follow, stop, k), cx = lerp(rx + 0.9, 0.9, k);
  const bob = t < TO ? Math.sin(t * 30) * 0.03 : 0;
  const tilt = ease(seg(t, 2.75, 3.15));
  const c = lookCam(cx, 1.25 + bob, cz, lerp(rx, 0.5, k) - 0.1, 1.55 + tilt * 1.2, cz + 8, 1150);
  world(c, t);
  if (t < TO) {
    const ph = t * 15.5;
    p = [rx, 0.76 + Math.abs(Math.sin(ph)) * 0.1, rz]; pose = runFront(ph); look.back = true;
  } else {
    const kk = seg(t, TO, TO + 0.32), fl = Math.cos(Math.PI * kk);
    look.flip = Math.sign(fl || 1) * Math.max(0.2, Math.abs(fl)); look.back = kk < 0.5;
    look.expr = t > 2.35 ? 'smile' : 'focus';
    const crouch = ease(seg(t, 2.3, 2.7)) * (1 - ease(seg(t, 2.78, 2.9)));
    const lift = eIn(seg(t, 2.78, 3.15));
    p = [0.5, 0.76 - crouch * 0.16 + lift * 1.5, -1.0 + lift * 0.6];
    pose = { tor: -90 - lift * 10, fx: 0, head: -lift * 12, lL1: 100 + crouch * 25, lL2: 92 - crouch * 35, lR1: 80 - crouch * 25, lR2: 88 + crouch * 35,
      aL1: 115 - lift * 150 + crouch * 20, aL2: 100 - lift * 150, aR1: 65 + lift * 150 - crouch * 20, aR2: 80 + lift * 150 };
  }
  const ath = { p, pose, look, pre: () => puffs(c, path, Math.min(0, t - TO), 15.5 / Math.PI, -3) };
  pit(c, t, ath);
  speedLines(t < 1.6 ? 0.45 : 0, W / 2, H * 0.5, 3);
  tag(540, 330, 'WAIT… WHAT?', seg(t, 2.25, 2.5), '#ffffff', INK, 66, -5);
}
function shot2a(t) { // establishing Mexico City 1968, crane move over the stadium
  const u = ease(seg(t, T.s2, T.s2b));
  const c = lookCam(lerp(-16, -7, u), lerp(12, 5, u), lerp(-24, -12, u), lerp(4, 1, u), 0.5, lerp(14, 2, u), 980);
  world(c, t);
  const warm = { p: [0.3, 0.76 + Math.abs(Math.sin(t * 6)) * 0.12, -7.5], pose: { tor: -90, fx: 0.3, lL1: 100, lL2: 92, lR1: 80, lR2: 88, aL1: 160 + Math.sin(t * 6) * 20, aL2: 150, aR1: 20 - Math.sin(t * 6) * 20, aR2: 30 }, look: Object.assign({}, RIV, { front: true, expr: 'serious' }) };
  pit(c, t, warm);
  vignette(0.3);
  bigText(540, 380, 'MEXICO CITY', seg(t, 3.2, 3.45), 112, '#ffffff', -4);
  bigText(540, 620, '1968', seg(t, 4.3, 4.55), 230, '#ffd23f', -4);
}
function shot2b(t) { // rival straddles face-down
  const tau = t - 6.2;
  const c = lookCam(6.2 - seg(t, T.s2b, T.s3) * 0.6, 1.35, -4.2, 0, 1.45, 0.4, 1150);
  world(c, t);
  const a = straddle(tau);
  pit(c, t, a, { wob: tau > 0.25 && tau < 0.9 ? Math.sin(tau * 30) * 0.03 * (0.9 - tau) : 0 });
  tag(300, 330, 'THE “NORMAL” WAY', seg(t, 5.5, 5.75), '#ffffff', INK, 56, -4);
  if (tau > 0.25 && tau < 0.9) { const q = P(c, a.p); if (q) tag(q[0] + 10, q[1] - 250, 'FACE DOWN', seg(t, 6.45, 6.65), '#e23b2e', '#fff', 52, 4); }
}
function shot3(t) { // Fosbury goes over backwards, slow-mo
  let tau;
  if (t < 7.95) tau = (t - 7.95);
  else if (t < 9.9) tau = (t - 7.95) * (FLIGHT / 1.95);
  else tau = FLIGHT + (t - 9.9);
  const pushIn = ease(seg(t, T.s3, 10.4));
  const c = lookCam(5.4 - pushIn * 1.2, 1.3, -3.6 + pushIn * 0.8, 0, 1.5 + pushIn * 0.2, 0.3, 1150);
  world(c, t);
  const cur = flop(tau);
  if (tau > 0 && tau < FLIGHT) for (let k = 3; k >= 1; k--) { const g = flop(Math.max(0, tau - k * 0.07)); ghost(() => { const q = P(c, g.p); if (q) drawMan(q[0], q[1], c.f / q[2] * MPX, g.pose, g.look); }); }
  pit(c, t, cur, { squash: tau > FLIGHT ? Math.max(0, 1 - (tau - FLIGHT) * 5) : 0, camFlash: 8.9, benchExpr: 'shock' });
  if (t > 7.95 && t < 9.9) { ctx.fillStyle = 'rgba(255,255,255,0.0)'; tag(880, 300, 'SLOW-MO', 1, '#141414', '#ffd23f', 40, 0); }
  const q = P(c, cur.p);
  if (q) tag(540, 420, 'BACKWARDS?!', seg(t, 8.55, 8.8), '#ffd23f', INK, 82, -5);
}
const FANS = [
  { x: 210, y: 1640, s: 1.05, top: '#e94f37', hat: 'sun', glasses: true, ph: 0 },
  { x: 540, y: 1700, s: 1.15, top: '#2f7bd6', hat: 'none', hair: 'flat', hairCol: '#3b2a1a', ph: 1.3 },
  { x: 880, y: 1640, s: 1.05, top: '#f6c445', hat: 'cap', hatCol: '#2fa36b', ph: 2.2 },
  { x: 360, y: 1180, s: 0.72, top: '#ef8fb5', hat: 'sun', hatCol: '#f2f2f2', band: '#2a9fd8', ph: 0.6 },
  { x: 720, y: 1180, s: 0.72, top: '#7b4fc9', hat: 'none', hair: 'tuft', hairCol: '#222', glasses: true, ph: 1.9 },
  { x: 90, y: 1170, s: 0.68, top: '#35b6c9', hat: 'cap', hatCol: '#e94f37', ph: 2.8 },
  { x: 990, y: 1170, s: 0.68, top: '#f08a24', hat: 'sun', ph: 3.3 },
];
function shot4(t) { // crowd laughs
  const c = lookCam(8, 2.5, -10, -35, 6, 38, 900);
  world(c, t); blurAll(9, 0.05);
  const z = 1 + seg(t, T.s4, T.s5) * 0.06;
  ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(z, z); ctx.translate(-W / 2, -H / 2);
  for (const f of [...FANS].sort((a, b) => a.s - b.s)) {
    const b = Math.abs(Math.sin(t * 13 + f.ph)) * 14;
    const point = f.ph < 1.5;
    const pose = { tor: -90 + Math.sin(t * 13 + f.ph) * 4, head: Math.sin(t * 13 + f.ph) * 5, fx: -0.25, lL1: 98, lL2: 92, lR1: 82, lR2: 88,
      aL1: point ? 190 : 120, aL2: point ? 185 : 60 + Math.sin(t * 20 + f.ph) * 15, aR1: 60, aR2: 120 + Math.sin(t * 20 + f.ph) * 15 };
    drawMan(f.x, f.y - b, f.s * 1.6, pose, { front: true, top: f.top, shorts: '#2b2b2b', text: '', stripe: null, hair: f.hair || 'none', hairCol: f.hairCol, hat: f.hat, hatCol: f.hatCol, band: f.band, glasses: f.glasses, expr: 'laugh', shoe: '#333', sock: false });
  }
  ctx.restore();
  // "HA HA" pops
  const pops = [[180, 560, 10.5, -10], [820, 470, 10.75, 8], [520, 300, 11.05, -4], [900, 820, 11.3, 6]];
  for (const [x, y, t0, r] of pops) bigText(x, y, 'HA!', seg(t, t0, t0 + 0.15), 120, '#ffffff', r);
}
// ---- diagram helpers ----
function diagBG(t, dim = 0.62) {
  const c = lookCam(10, 1.4, 1.5, 0, 2.0, 1.5, 900);
  world(c, t); blurAll(12, dim);
  ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 2;
  for (let x = 0; x < W; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
  for (let y = 0; y < H; y += 60) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
}
function barEnd(x, y, r = 24, glow = 0) {
  ctx.save(); if (glow) { ctx.shadowColor = '#ffe14d'; ctx.shadowBlur = 50 * glow; }
  // the bar receding into depth (striped rod)
  const ex = x - r * 11, ey = y - r * 2.2, ang = Math.atan2(ey - y, ex - x), len = Math.hypot(ex - x, ey - y);
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  ctx.fillStyle = INK; ctx.beginPath(); ctx.moveTo(0, -r - 4); ctx.lineTo(len, -r * 0.45 - 3); ctx.lineTo(len, r * 0.45 + 3); ctx.lineTo(0, r + 4); ctx.closePath(); ctx.fill();
  for (let i = 0; i < 6; i++) { const u0 = i / 6, u1 = (i + 1) / 6, w0 = lerp(r, r * 0.45, u0), w1 = lerp(r, r * 0.45, u1);
    ctx.fillStyle = i % 2 ? '#fff' : '#e23b2e'; ctx.beginPath(); ctx.moveTo(u0 * len, -w0); ctx.lineTo(u1 * len, -w1); ctx.lineTo(u1 * len, w1); ctx.lineTo(u0 * len, w0); ctx.closePath(); ctx.fill(); }
  ctx.restore();
  ctx.fillStyle = '#fff'; ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#e23b2e'; ctx.lineWidth = r * 0.3; ctx.beginPath(); ctx.arc(x, y, r * 0.55, 0, 7); ctx.stroke();
  ctx.restore();
  // standard (pole) behind
}
const ARCH = { tor: -200, arch: 38, head: -30, fx: 0.6, lR1: 55, lR2: 112, lL1: 45, lL2: 104, aL1: 70, aL2: 95, aR1: 80, aR2: 100 };
function comDot(x, y, k, pulse) {
  if (k <= 0) return; const s = eBack(k) * (1 + 0.12 * Math.sin(pulse * 10));
  ctx.save(); ctx.shadowColor = '#ff3b30'; ctx.shadowBlur = 40;
  ctx.fillStyle = '#ff3b30'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(x, y, 22 * s, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore();
}
function shot5(t) { // centre of mass under the bar
  diagBG(t);
  const z = lerp(0.86, 1.0, eOut(seg(t, T.s5, 12.9)));
  ctx.save(); ctx.translate(540, 980); ctx.scale(z, z); ctx.translate(-540, -980);
  const sc = 2.3, hx = 400, hy = 900, bx = hx + 50 * sc, by = hy + 68 * sc, dy0 = by + 58 * sc;
  // pole + ground line
  ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.setLineDash([18, 14]); ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(60, by); ctx.lineTo(1020, by); ctx.stroke(); ctx.setLineDash([]);
  // dashed COM path
  const path = u => [lerp(bx - 420, bx + 420, u), dy0 + Math.pow((u - 0.5) * 2, 2) * 260];
  const pk = seg(t, 15.6, 16.9);
  if (t > 14.4) {
    ctx.strokeStyle = 'rgba(255,90,80,0.9)'; ctx.lineWidth = 7; ctx.setLineDash([4, 18]); ctx.lineCap = 'round';
    ctx.beginPath(); for (let i = 0; i <= 40; i++) { const p = path(i / 40); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.stroke(); ctx.setLineDash([]);
  }
  // rainbow arch glow
  const ak = seg(t, 13.0, 13.9);
  if (ak > 0) {
    ctx.save(); ctx.shadowColor = '#ffd23f'; ctx.shadowBlur = 30; ctx.strokeStyle = 'rgba(255,210,63,0.95)'; ctx.lineWidth = 16; ctx.lineCap = 'round';
    ctx.beginPath(); const n = 30;
    for (let i = 0; i <= n * ak; i++) { const a = Math.PI * (1 - i / n); const p = [bx + 10 + Math.cos(a) * 380, by - 60 - Math.sin(a) * 300]; i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }
    ctx.stroke(); ctx.restore();
  }
  // the body
  drawMan(hx, hy, sc, ARCH, Object.assign({}, FOS, { flip: -1, expr: 'strain' }));
  barEnd(bx, by, 26, seg(t, 15.9, 16.3) * (1 - seg(t, 16.6, 17.1)) + 0.25);
  // COM dot: appears at 14.6, travels along path 15.6..16.9
  const u = lerp(0.25, 0.62, ease(pk));
  const dp = t < 15.6 ? path(0.5) : path(u);
  const dk = seg(t, 14.55, 14.8);
  comDot(t < 15.6 ? dp[0] : dp[0], dp[1], dk, t);
  ctx.restore();
  tag(540, 300, 'BUT LOOK…', seg(t, 11.85, 12.1), '#ffffff', INK, 66, -4);
  tag(300, 1640, 'CENTER OF MASS', seg(t, 14.6, 14.85), '#ff3b30', '#fff', 54, -3);
  arrow(300, 1580, bx - 40, dy0 + 30, seg(t, 14.7, 15.1), '#ff3b30', 12, 0.15);
  tag(150, 1060, 'BAR', seg(t, 12.2, 12.4), '#ffffff', INK, 48, -3);
  tag(800, 520, 'BODY: OVER', seg(t, 13.3, 13.5), '#ffd23f', INK, 52, 4);
  tag(780, 1640, 'DOT: UNDER!', seg(t, 16.2, 16.4), '#2fd06b', INK, 56, 3);
  flash(t, T.s5, 0.15);
}
function shot5b(t) { // less lifting, more height: two cards side by side
  diagBG(t, 0.72);
  const card = (x, col, k) => { const s = eBack(k); ctx.save(); ctx.translate(x + 245, 790); ctx.scale(s, s); ctx.fillStyle = 'rgba(12,18,44,0.88)'; ctx.strokeStyle = col; ctx.lineWidth = 8; rrect(-245, -410, 490, 820, 34); ctx.fill(); ctx.stroke(); ctx.restore(); };
  card(30, '#ff6b5e', seg(t, T.s5b, T.s5b + 0.25)); card(560, '#2fd06b', seg(t, T.s5b + 0.08, T.s5b + 0.33));
  if (t < T.s5b + 0.25) return;
  const gy = 1110;
  for (const x0 of [60, 590]) { ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x0, gy); ctx.lineTo(x0 + 430, gy); ctx.stroke(); }
  tag(275, 440, 'OLD WAY', 1, '#ffffff', INK, 52, -3);
  tag(805, 440, 'THE FLOP', 1, '#ffd23f', INK, 52, 3);
  // left: straddle, centre of mass ABOVE the bar
  const lb = [300, 840], sc = 1.1;
  ctx.strokeStyle = 'rgba(255,255,255,0.3)'; ctx.setLineDash([12, 12]); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(60, lb[1]); ctx.lineTo(490, lb[1]); ctx.stroke(); ctx.setLineDash([]);
  drawMan(lb[0] - 20, lb[1] - 88, sc, STR_KEYS[1][1], Object.assign({}, RIV, { expr: 'strain' }));
  barEnd(lb[0], lb[1], 20);
  comDot(lb[0] - 10, lb[1] - 95, 1, t);
  arrow(lb[0] - 10, gy - 10, lb[0] - 10, lb[1] - 140, seg(t, 17.2, 17.55), '#ff3b30', 14);
  tag(275, 1160, 'MORE LIFT', seg(t, 17.25, 17.45), '#ff3b30', '#fff', 42, -3);
  // right: flop, centre of mass BELOW the bar, then the bar rises
  const up = eOut(seg(t, 17.85, 18.3)) * 110;
  const rb = [820, 840 - up];
  ctx.strokeStyle = 'rgba(255,255,255,0.3)'; ctx.setLineDash([12, 12]); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(590, rb[1]); ctx.lineTo(1020, rb[1]); ctx.stroke(); ctx.setLineDash([]);
  drawMan(rb[0] - 50 * sc, rb[1] - 68 * sc, sc, ARCH, Object.assign({}, FOS, { flip: -1, expr: 'strain' }));
  barEnd(rb[0], rb[1], 20, up > 1 ? 0.7 : 0);
  comDot(rb[0], rb[1] + 58 * sc, 1, t);
  arrow(rb[0], gy - 10, rb[0], rb[1] + 58 * sc + 40, seg(t, 17.3, 17.6), '#2fd06b', 14);
  tag(805, 1160, 'LESS LIFT', seg(t, 17.3, 17.5), '#2fd06b', INK, 42, 3);
  if (up > 1) arrow(985, 760, 985, 560 - up * 0.3, seg(t, 17.85, 18.2), '#ffd23f', 12);
  tag(805, 1010, 'HIGHER BAR!', seg(t, 17.95, 18.15), '#ffd23f', INK, 44, -3);
}
function shot6a(t) { // scoreboard
  const c = lookCam(0, 1.5, -6, 0, 6, 40, 900);
  world(c, t); blurAll(10, 0.35);
  const k = eBack(seg(t, T.s6, T.s6 + 0.3));
  ctx.save(); ctx.translate(540, 760); ctx.scale(k, k); ctx.rotate(-2 * D2R);
  ctx.fillStyle = '#0d0f12'; ctx.strokeStyle = INK; ctx.lineWidth = 12; rrect(-460, -330, 920, 660, 36); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#555'; ctx.lineWidth = 6; rrect(-440, -310, 880, 620, 26); ctx.stroke();
  ctx.save(); ctx.shadowColor = '#ffbf1f'; ctx.shadowBlur = 25; ctx.fillStyle = '#ffcf3a'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '800 58px "JetBrains Mono"'; ctx.fillText('HIGH JUMP · FINAL', 0, -230);
  ctx.font = '800 86px "JetBrains Mono"'; ctx.fillText('FOSBURY  USA', 0, -110);
  ctx.font = '800 64px "JetBrains Mono"'; ctx.fillText('ATTEMPT', -120, 40);
  ctx.fillStyle = '#ff5a4a'; ctx.fillText('✕ ✕', 180, 40);
  const pk = seg(t, 19.05, 19.3);
  ctx.fillStyle = '#ffcf3a'; ctx.font = `800 ${150 + 40 * Math.sin(pk * Math.PI)}px "JetBrains Mono"`; ctx.fillText('3', 0, 190);
  ctx.restore();
  // bulb grid
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; for (let y = -300; y < 300; y += 9) ctx.fillRect(-440, y, 880, 3);
  ctx.restore();
  flash(t, T.s6, 0.12);
}
function shot6b(t) { // the record jump + gold
  const tau = t - 19.95;
  const land = tau > FLIGHT;
  const up = seg(t, 20.95, 21.35);
  const zoom = ease(seg(t, 21.0, 21.8));
  const c = t < 20.95 ? lookCam(5.6, 1.3, -3.8, 0, 1.5, 0.3, 1150) : lookCam(1.2 - zoom * 0.3, 1.5, 8.2 - zoom * 1.5, 0.45, 1.75, 1.8, 1150, H * 0.62);
  world(c, t, { cheer: t > 20.9 });
  let a;
  if (t < 20.95) a = flop(tau);
  else {
    const st = { tor: -90, fx: 0, lL1: 100, lL2: 94, lR1: 80, lR2: 86, aL1: -120, aL2: -105, aR1: -60, aR2: -75 };
    a = { p: [0.45, lerp(1.0, 0.72 + 0.76, ease(up)), 1.8], pose: mixPose(FLOP_KEYS[4][1], st, ease(up)), look: { expr: up > 0.5 ? 'joy' : 'smile', front: up > 0.5, flip: up > 0.5 ? 1 : -1, groundY: 0.72, medal: t > 21.45 } };
  }
  pit(c, t, a, { barY: 2.0, squash: land && tau < 1.15 ? 1 - (tau - FLIGHT) * 4 : 0, glow: tau > 0.2 && tau < 0.7 ? 0.7 : 0, flagUp: seg(t, 21.0, 21.35), camFlash: 20.4, benchExpr: t > 20.9 ? 'joy' : 'shock' });
  if (t < 21.0) { const q = P(c, [-1.6, 2.0, 0]); if (q) tag(q[0], q[1] - 70, '2.24 m', seg(t, 20.05, 20.3), '#ffd23f', INK, 72, -4); }
  if (t > 21.45) {
    confetti(t, 21.45);
    const k = seg(t, 21.45, 21.75), spin = Math.cos((t - 21.45) * 5) * 0.25 + 0.75;
    ctx.save(); ctx.translate(540, 470); ctx.scale(eBack(k) * spin, eBack(k));
    ctx.strokeStyle = '#1f6fd1'; ctx.lineWidth = 26; ctx.beginPath(); ctx.moveTo(-90, -300); ctx.lineTo(0, -120); ctx.lineTo(90, -300); ctx.stroke();
    const g = ctx.createRadialGradient(-40, -40, 10, 0, 0, 170); g.addColorStop(0, '#fff7c2'); g.addColorStop(0.45, '#f5c63a'); g.addColorStop(1, '#a87806');
    ctx.fillStyle = g; ctx.strokeStyle = INK; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(0, 0, 150, 0, 7); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(120,80,0,0.6)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, 0, 118, 0, 7); ctx.stroke();
    ctx.fillStyle = '#7a5400'; ctx.font = 'italic 900 96px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('1', 0, 6);
    ctx.restore();
    bigText(540, 700, 'GOLD', seg(t, 21.5, 21.7), 130, '#ffd23f', -4);
    tag(540, 860, 'OLYMPIC RECORD', seg(t, 22.0, 22.2), '#e23b2e', '#fff', 60, 3);
  }
  flash(t, T.s6b, 0.1); flash(t, 20.95, 0.1);
}
const KITS = [['#2fa36b', '#ffffff'], ['#f6c445', '#1d2f6b'], ['#e94f37', '#ffffff'], ['#7b4fc9', '#f2f2f2'], ['#35b6c9', '#1d1d1d']];
function shot7(t) { // 1972: everyone copies
  const u = seg(t, T.s7, T.s8);
  const c = lookCam(5.6 - u * 0.8, 1.6, -4.4, -6, 1.3, 1.5, 1050, H * 0.6);
  world(c, t);
  const st = [0, -6.5, -13, -19.5];
  const order = st.map((x, i) => ({ x, i, d: depth(c, [x, 1, 0]) })).sort((a, b) => b.d - a.d);
  for (const s of order) {
    const loop = ((t - 23.6 - s.i * 0.09) % 1.9 + 1.9) % 1.9 - 0.55;
    const j = flop(loop, 0.45, { top: KITS[s.i][0], shorts: KITS[s.i][1], text: '', stripe: null, hair: s.i % 2 ? 'flat' : 'tuft', hairCol: s.i % 2 ? '#1b1b1b' : '#5a3a1a', expr: 'focus' });
    const c2 = Object.assign({}, c, { x: c.x - s.x });
    pit(c2, t, j, { crew: s.i === 0 });
  }
  vignette(0.3);
  bigText(540, 250, '1972', seg(t, 23.2, 23.45), 190, '#ffd23f', -4);
  const gk = seg(t, 24.55, 25.7), n = Math.floor(gk * 28.99);
  if (t > 24.4) {
    const k = eBack(seg(t, 24.4, 24.65));
    ctx.save(); ctx.translate(540, 520); ctx.scale(k, k);
    ctx.fillStyle = 'rgba(10,16,40,0.85)'; ctx.strokeStyle = INK; ctx.lineWidth = 8; rrect(-450, -140, 900, 280, 30); ctx.fill(); ctx.stroke();
    for (let i = 0; i < 40; i++) {
      const cx = -396 + (i % 10) * 88, cy = -78 + Math.floor(i / 10) * 52;
      const on = i < n, pop = on && i === n - 1 ? 1.25 : 1;
      ctx.fillStyle = on ? '#2fd06b' : '#5b6378'; ctx.strokeStyle = INK; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(cx, cy, 21 * pop, 0, 7); ctx.fill(); ctx.stroke();
      if (on) { ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(cx - 6, cy - 3, 2.6, 0, 7); ctx.arc(cx + 6, cy - 3, 2.6, 0, 7); ctx.fill(); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(cx, cy + 2, 7, 0.2, Math.PI - 0.2); ctx.stroke(); }
    }
    ctx.restore();
    bigText(540, 760, `${n} OF 40`, seg(t, 24.55, 24.75), 100, '#2fd06b', -3);
  }
  flash(t, T.s7, 0.1);
}
function shot8(t) { // looking stupid just means you're early
  const c = lookCam(-3, 1.6, -8, 2, 3, 30, 900);
  world(c, t, { warm: 1 }); blurAll(10, 0.1);
  const g = ctx.createLinearGradient(0, H * 0.5, 0, H); g.addColorStop(0, 'rgba(255,140,60,0)'); g.addColorStop(1, 'rgba(60,20,40,0.45)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const k = ease(seg(t, T.s8, T.s8 + 0.6));
  const shrug = Math.sin(Math.PI * seg(t, 27.9, 28.9));
  const wink = t > 29.75;
  const pose = { tor: -90, head: shrug * 6, fx: 0, lL1: 98, lL2: 92, lR1: 82, lR2: 88,
    aL1: 110 + shrug * 50, aL2: 100 - shrug * 200, aR1: 70 - shrug * 50, aR2: 80 - shrug * 160 };
  drawMan(540, lerp(1640, 1520, k) + Math.sin(t * 2) * 6, 2.9, pose, Object.assign({}, FOS, { front: true, medal: true, expr: wink ? 'wink' : 'smile' }));
  tag(540, 330, 'EARLY.', seg(t, 29.85, 30.05), '#ffd23f', INK, 96, -5);
  if (t > 27.55 && t < 29.0) tag(540, 330, 'STUPID?', seg(t, 28.2, 28.4) * (1 - seg(t, 28.85, 29.0)), '#ffffff', INK, 80, 4);
  flash(t, T.s8, 0.12);
}

function renderAt(t) {
  ctx.save();
  if (t < T.s2) shot1(t);
  else if (t < T.s2b) shot2a(t);
  else if (t < T.s3) shot2b(t);
  else if (t < T.s4) shot3(t);
  else if (t < T.s5) shot4(t);
  else if (t < T.s5b) shot5(t);
  else if (t < T.s6) shot5b(t);
  else if (t < T.s6b) shot6a(t);
  else if (t < T.s7) shot6b(t);
  else if (t < T.s8) shot7(t);
  else shot8(t);
  ctx.restore();
  vignette(0.28);
  for (const c of [T.s2, T.s2b, T.s3, T.s4, T.s5b]) flash(t, c, 0.08);
  captions(t);
}
window.renderAt = renderAt;

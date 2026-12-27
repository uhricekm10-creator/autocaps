// ===== EL SILBÓN · blocky 3D remake ("In this town...") =====
const LT = id => LINES[id].t0, LE = id => LINES[id].t1;
function WD(id, pre, n = 0) { const ws = LINES[id].words.filter(w => w[0].toLowerCase().replace(/[^a-z0-9]/g, '').startsWith(pre)); if (!ws.length) throw new Error('WD ' + id + ' ' + pre); return ws[Math.min(n, ws.length - 1)][1]; }
const M = (() => { const o = {}; o.streetT = LT('a2') - 0.08; o.seeT = WD('a2', 'see'); o.goneT = WD('a2', 'gone'); o.titleT = WD('a2', 'morning') - 0.2; o.busT = LT('b1') - 0.2; o.doorsT = LT('b2') - 0.1; o.winT = WD('b2', 'window');
  o.postT = LT('b3') - 0.15; o.dozT = WD('b3', 'dozens'); o.nobodyT = LT('b5') - 0.1; o.grabT = LT('b4') - 0.15; o.grabW = WD('b4', 'grabbed'); o.talkT = LT('c1') - 0.1; o.goodT = WD('c1', 'good'); o.ruleA = LT('c2') - 0.1; o.ruleB = WD('c2', 'when', 1) - 0.15; o.nextT = WD('c2', 'right');
  o.pedroT = LT('d1') - 0.25; o.laughT = WD('d1', 'laughed'); o.outT = LT('d3') - 0.1; o.mornT = LT('d4') - 0.25; o.hatT = LT('d5') - 0.1; o.ignT = LT('d6') - 0.15; o.hereT = WD('d6', 'here');
  o.bedT = LT('e1') - 0.3; o.heardT = WD('e1', 'heard'); o.farT = LT('e2') - 0.1; o.winS = LT('e3') - 0.15; o.bonesT = WD('e4', 'bones'); o.eyesT = LT('e5') - 0.1; o.shutT = WD('e5', 'shut');
  o.door1 = LT('f1') - 0.15; o.stopT = WD('f1', 'stopped'); o.doorOut = WD('f1', 'and') - 0.1; o.countT = LT('f2') - 0.12; o.c1 = WD('f2', 'one'); o.c2 = WD('f2', 'two'); o.c3 = WD('f2', 'three'); o.faceT = LT('f3') - 0.12; o.lateT = WD('f3', 'late');
  o.dogT = LT('g1') - 0.1; o.barkT = WD('g1', 'barking'); o.stopC = WD('g1', 'stopped'); o.sunT = LT('g2') - 0.2; o.openT = WD('g2', 'opened'); o.stillT = WD('g2', 'still'); o.postT2 = LT('g3') - 0.15; o.newT = WD('g3', 'new'); o.meT = LT('g4') - 0.06; o.endT = LE('g4') + 0.65; o.end2 = o.endT + 3.6; o.DUR = o.endT + 6.6; return o; })();
const DUR = M.DUR;
const CUTS = [M.streetT, M.busT, M.doorsT, M.postT, M.nobodyT, M.grabT, M.talkT, M.ruleA, M.ruleB, M.pedroT, M.mornT, M.hatT, M.ignT, M.bedT, M.winS, M.door1, M.doorOut, M.countT, M.faceT, M.dogT, M.sunT, M.postT2, M.endT];
const CAP_IDS = Object.keys(LINES);
// ---------- cast ----------
const HEROL = Object.assign({}, HERO_LOOK);
const OLDL = { shirt: '#6a5a48', sleeve: 'long', pants: '#4a3a2a', shoes: '#5a3a22', skin: '#c99a6a', hair: '#d8d8d8', hairStyle: 'flat', beard: '#efefef', mustache: '#efefef', poncho: '#c9b48a', face: 'old', h: 0.95 };
const PEDRO = { shirt: '#3c9a5a', top: 'buttons', pants: '#2a3048', shoes: '#3a2416', skin: '#d2a06e', hair: '#2a1c14', hat: { type: 'straw', col: '#d9b86a' }, mustache: '#2a1c14', face: 'laugh' };
// procedural townsfolk: every one different (outfit, hair, hat, accessories)
function genFolk(seed, base = {}) { const R = rng(seed * 7919 + 13), pick = a => a[Math.floor(R() * a.length)];
  const skins = ['#f0c8a0', '#e8b98a', '#d2a06e', '#c99a6a', '#a87850', '#8a5a3a', '#f4d4b4'], hairs = ['#141414', '#2a1c14', '#5a3a22', '#b88a3a', '#8a3a1a', '#d8d8d8'];
  const shirts = ['#c04a3a', '#3aa0a0', '#8a4ab0', '#e0b040', '#4a7ac0', '#f2ede0', '#5aa05a', '#d06a8a', '#2f3a5a', '#e07a2a'], pantsC = ['#2a2a3a', '#3a3020', '#24324f', '#5a4a3a', '#6a6a6a', '#2f4a2f', '#e8e0c8'];
  const L = { skin: pick(skins), hair: pick(hairs), hairStyle: pick(['flat', 'side', 'long', 'bun', 'spiky', 'afro', 'flat']), shirt: pick(shirts), pants: pick(pantsC), shoes: pick(['#2a2a2a', '#5a3a22', '#e8e8ec', '#8a2a2a']), sleeve: pick(['short', 'long', 'short', 'none']),
    top: pick([null, 'stripes', 'plaid', 'buttons', 'overalls', 'dress', null]), top2: pick(['rgba(255,255,255,0.7)', 'rgba(20,20,30,0.45)', '#3a5a8a']), face: 'worried' };
  const acc = R(); if (acc < 0.3) L.hat = { type: pick(['cap', 'beanie', 'straw', 'bandana']), col: pick(['#c04a3a', '#2f3a5a', '#d9b86a', '#3a6a4a', '#e8e0c8']) }; else if (acc < 0.45) L.glasses = true; else if (acc < 0.6) L.scarf = pick(['#c04a3a', '#e0b040', '#3aa0a0']);
  if (L.hairStyle === 'long' && R() < 0.6) L.skirt = pick(['#8a4ab0', '#c04a3a', '#3a5a8a', '#e0b040']); if (R() < 0.25) L.mustache = L.hair; return Object.assign(L, base); }
const FOLK = [genFolk(1, { face: 'worried' }), genFolk(2, { face: 'worried' }), genFolk(3, { face: 'worried', h: 0.92 })];
function heroB(c, x, z, yaw, pose = {}, look = {}) { const L = Object.assign({}, HEROL, look); const r = blox(c, x, z, yaw, L, pose); blob3(c, x, z, 0.5); return r; }
function oldB(c, x, z, yaw, pose = {}, lanternOn = 1) { const r = blox(c, x, z, yaw, OLDL, pose, { hold: (hL, hR) => { const p = add3(hL, [0, -0.25, 0]); blk(c, p[0] - 0.13, p[1] - 0.18, p[2] - 0.13, p[0] + 0.13, p[1] + 0.18, p[2] + 0.13, { side: '#ffd890', top: '#2a2a2a' }, { emis: 0.45 * lanternOn }); emit3(c, CURT, { seed: 33, at: add3(p, [0, 0.2, 0]), rate: 7 * lanternOn, life: [0.8, 1.6], speed: [0.15, 0.35], dir: [0, 1, 0], spread: 0.5, acc: [0, 0.15, 0], drag: 0.8, wobble: 0.05, wfreq: 3, size: 0.014, alpha: [[0, 0], [0.1, 1], [1, 0]], col: '255,170,80', add: 1, kind: 'spark', streak: 0.05 }); blk(c, p[0] - 0.02, p[1] + 0.18, p[2] - 0.02, p[0] + 0.02, hL[1], p[2] + 0.02, '#222'); emis3b(c, p, 0.8, '255,180,90', 0.4 * lanternOn); } }); blob3(c, x, z, 0.45); return r; }
// glowing whistle notes (3D sprites)
function wnotes3(c, t, p0, dir, a = 1, n = 6, sc = 1, spread = 1) { for (let i = 0; i < n; i++) { const k = ((t * 0.35 + i / n) % 1), p = add3(p0, [dir[0] * k * 4 + Math.sin(t * 2 + i * 2) * 0.4 * spread, dir[1] * k * 4 + Math.sin(t * 3 + i) * 0.25 + i * 0.15, dir[2] * k * 4 + Math.cos(t * 1.7 + i) * 0.4 * spread]);
    const d = depth(c, p); if (d < 0.4) continue; const al = a * Math.sin(k * Math.PI); dlAdd(d - 0.5, () => { const q = P(c, p); if (!q) return; const s = c.f * 0.22 * sc / q[2]; ctx.save(); ctx.translate(q[0], q[1]); ctx.rotate(Math.sin(t * 2 + i) * 0.3); ctx.globalAlpha = al; ctx.shadowColor = 'rgba(170,210,255,0.95)'; ctx.shadowBlur = s * 0.8; ctx.fillStyle = '#e6f2ff';
      ctx.beginPath(); ctx.ellipse(0, s * 0.7, s * 0.36, s * 0.26, -0.4, 0, 7); ctx.fill(); ctx.fillRect(s * 0.26, -s * 0.6, s * 0.1, s * 1.3); ctx.beginPath(); ctx.moveTo(s * 0.36, -s * 0.6); ctx.quadraticCurveTo(s * 0.85, -s * 0.3, s * 0.7, s * 0.1); ctx.lineTo(s * 0.36, -s * 0.25); ctx.fill(); ctx.restore(); }); } }
// ---------- interior (hero's room inside HERO_H) ----------
const RM = { x0: -11.3, x1: -5.75, z0: 34.3, z1: 45.7, y1: 3.4, wz0: 40.6, wz1: 42.2, wy0: 1.1, wy1: 2.6, dz0: 36.4, dz1: 37.6, dy: 2.3 };
const BED = { x0: -11.25, x1: -9.75, z0: 37.9, z1: 40.5 };
let SIL = null; // {z, walk, x} silbón outside (for window shadow)
function silOcc(y, z) { if (!SIL) return false; const zs = SIL.z; if (y < 1.0) { const sw = SIL.walk != null ? Math.sin(SIL.walk) * 0.42 : 0; for (const ph of [1, -1]) { const zl = zs + Math.sin(ph * sw) * (1.95 - y) * 0.9; if (Math.abs(z - zl) < 0.07) return true; } return false; }
  if (y < 3.0) return Math.abs(z - zs) < 0.3 || (SIL.sack && y > 0.9 && y < 1.8 && Math.abs(z - zs + 0.1) < 0.26); if (y < 3.35) return Math.abs(z - zs) < 0.14; if (y < 3.45) return Math.abs(z - zs) < 0.5; return false; }
function room3(c, t, o = {}) { const k0 = ENV.key; ENV.key = ENV.key.map(v => v * 0.18); const day = ENV.mode !== 'night';
  const wall = day ? '#e8dcc4' : '#cfc6b4', W0 = (pts, n, col) => { const d = 1e5; dlAdd(d + Math.random() * 1e-3, () => poly3(c, pts, fogged(shadeRGB(col, n, pts.reduce((s, p) => [s[0] + p[0] / pts.length, s[1] + p[1] / pts.length, s[2] + p[2] / pts.length], [0, 0, 0])), 2), 'rgba(0,0,0,0.25)', 1.2)); };
  const { x0, x1, z0, z1, y1, wz0, wz1, wy0, wy1 } = RM;
  // walls: front (window wall) in 4 strips around the window
  const fw = (za, zb, ya, yb) => W0([[x1, ya, za], [x1, ya, zb], [x1, yb, zb], [x1, yb, za]], [-1, 0, 0], wall);
  fw(z0, wz0, 0, y1); fw(wz1, z1, 0, y1); fw(wz0, wz1, 0, wy0); fw(wz0, wz1, wy1, y1);
  W0([[x0, 0, z0], [x0, 0, z1], [x0, y1, z1], [x0, y1, z0]], [1, 0, 0], wall); W0([[x0, 0, z0], [x1, 0, z0], [x1, y1, z0], [x0, y1, z0]], [0, 0, 1], wall); W0([[x0, 0, z1], [x1, 0, z1], [x1, y1, z1], [x0, y1, z1]], [0, 0, -1], wall);
  W0([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [0, -1, 0], '#6a5038');
  // floor planks
  for (let z = z0; z < z1; z += 0.6) dlAdd(1e5 + 0.5, () => { const col = Math.floor(z / 0.6) % 2 ? '#7a5636' : '#704f31'; poly3(c, [[x0, 0, z], [x1, 0, z], [x1, 0, z + 0.6], [x0, 0, z + 0.6]], fogged(shadeRGB(col, [0, 1, 0], [-8, 0, z]), 2), 'rgba(0,0,0,0.28)', 1.2); });
  // light through the window on the floor (moon / sunrise), cut by whatever stands outside
  const L = ENV.dir, lc = day ? '255,190,120' : '160,190,255', la = day ? 0.38 : 0.22; dlAdd(1e5 - 1, () => { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const N = 18;
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const ya = lerp(wy0, wy1, i / N), yb = lerp(wy0, wy1, (i + 1) / N), za = lerp(wz0, wz1, j / N), zb = lerp(wz0, wz1, (j + 1) / N);
      if (SIL) { const lam = (SIL.x - x1) / L[0]; if (silOcc((ya + yb) / 2 + L[1] * lam, (za + zb) / 2 + L[2] * lam)) continue; }
      if (Math.abs((za + zb) / 2 - (wz0 + wz1) / 2) < 0.04 || Math.abs((ya + yb) / 2 - (wy0 + wy1) / 2) < 0.04) continue; // window cross bars
      const pr = (y, z) => { const lam = y / L[1]; return [x1 - L[0] * lam, 0.01, z - L[2] * lam]; }; poly3(c, [pr(ya, za), pr(ya, zb), pr(yb, zb), pr(yb, za)], `rgba(${lc},${la})`, null); } ctx.restore(); });
  // volumetric beams (Beam with scrolling texture) from window to floor, broken where something stands outside, + dust motes floating in the light
  { const pr = (y, z) => { const lam = y / L[1]; return [x1 - L[0] * lam, 0.02, z - L[2] * lam]; }; let bi = 0;
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const y = lerp(wy0, wy1, (i + 0.5) / 4), z = lerp(wz0, wz1, (j + 0.5) / 4); bi++; if (SIL) { const lam = (SIL.x - x1) / L[0]; if (silOcc(y + L[1] * lam, z + L[2] * lam)) continue; }
      beam3(c, [x1, y, z], pr(y, z), 0.22, 0.42, lc, (day ? 0.11 : 0.085) * (0.8 + 0.2 * Math.sin(t * 0.9 + bi * 1.7)), { t, speed: 0.12 + 0.04 * (bi % 3), rep: 2.2, segs: 8, tail: true, bias: -0.02 }); }
    emit3(c, t, { seed: 808, at: [0, 0, 0], shape: R => { const y = lerp(wy0, wy1, R(2)), z = lerp(wz0, wz1, R(3)), s = R(4) * 0.92, lam = y / L[1] * s; return [x1 - L[0] * lam - 0.05, y - L[1] * lam, z - L[2] * lam]; }, rate: 30, life: [3, 5], speed: [0.01, 0.04], spread: 3, wobble: 0.07, wfreq: 0.5, size: 0.012, alpha: [[0, 0], [0.3, day ? 0.75 : 0.5], [0.7, day ? 0.75 : 0.5], [1, 0]], col: lc, add: 1, kind: 'spark' });
    if (o.candle !== false && !day) emit3(c, t, { seed: 77, at: [-6.5, 1.02, 43.85], rate: 5, life: [0.5, 1.0], speed: [0.12, 0.25], dir: [0, 1, 0], spread: 0.25, drag: 0.5, wobble: 0.015, wfreq: 5, size: [[0, 0.011], [1, 0.004]], alpha: [[0, 0], [0.1, 1], [1, 0]], col: '255,190,110', add: 1, kind: 'spark' }); }
  // window frame + cross bars
  const fr = '#4a3424'; blk(c, x1 - 0.12, wy0 - 0.1, wz0 - 0.12, x1 + 0.02, wy0, wz1 + 0.12, fr); blk(c, x1 - 0.12, wy1, wz0 - 0.12, x1 + 0.02, wy1 + 0.1, wz1 + 0.12, fr);
  blk(c, x1 - 0.12, wy0, wz0 - 0.12, x1 + 0.02, wy1, wz0, fr); blk(c, x1 - 0.12, wy0, wz1, x1 + 0.02, wy1, wz1 + 0.12, fr); blk(c, x1 - 0.06, wy0, (wz0 + wz1) / 2 - 0.03, x1, wy1, (wz0 + wz1) / 2 + 0.03, fr); blk(c, x1 - 0.06, (wy0 + wy1) / 2 - 0.03, wz0, x1, (wy0 + wy1) / 2 + 0.03, wz1, fr);
  blk(c, x1 - 0.32, wy0 - 0.16, wz0 - 0.2, x1, wy0 - 0.08, wz1 + 0.2, '#5a4030'); // sill
  // inward-open shutters against the wall
  for (const [za, zb] of [[wz0 - 0.82, wz0 - 0.14], [wz1 + 0.14, wz1 + 0.82]]) obox(c, [x1 - 0.04, (wy0 + wy1) / 2, (za + zb) / 2], [0, 0, -(zb - za) / 2], [0, (wy1 - wy0) / 2, 0], [-0.03, 0, 0], '#3f6f8c', { decal: () => { ctx.fillStyle = 'rgba(0,0,0,0.3)'; for (let y = 6; y < 100; y += 10) ctx.fillRect(4, y, 92, 3); } });
  // door: planks, light gap under it, feet shadows
  const { dz0, dz1, dy } = RM; obox(c, [x1 - 0.04, dy / 2 + 0.03, (dz0 + dz1) / 2], [0, 0, -(dz1 - dz0) / 2], [0, dy / 2, 0], [-0.04, 0, 0], '#6b4a2e', { decal: () => { ctx.fillStyle = 'rgba(0,0,0,0.3)'; for (let i = 1; i < 4; i++) ctx.fillRect(i * 25 - 1, 0, 2, 100); ctx.fillStyle = '#d9b35a'; ctx.fillRect(12, 50, 6, 6); ctx.fillStyle = '#2a1c12'; ctx.fillRect(0, 20, 100, 4); ctx.fillRect(0, 76, 100, 4); }, bias: 0.1, shake: o.doorShake });
  blk(c, x1 - 0.1, 0, dz0 - 0.12, x1 + 0.01, dy + 0.12, dz0, fr); blk(c, x1 - 0.1, 0, dz1, x1 + 0.01, dy + 0.12, dz1 + 0.12, fr); blk(c, x1 - 0.1, dy + 0.03, dz0, x1 + 0.01, dy + 0.15, dz1, fr);
  if (!day) { const gap = o.gap ?? 0.9; dlAdd(1e5 - 1.2, () => { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const a = P(c, [x1, 0.02, dz0]), b = P(c, [x1, 0.02, dz1]); if (!a || !b) { ctx.restore(); return; }
    const segs = 24; for (let i = 0; i < segs; i++) { const zz = lerp(dz0, dz1, (i + 0.5) / segs); let lit = gap; if (o.feet) for (const fz of o.feet) if (Math.abs(zz - fz) < 0.12) lit *= 0.05;
      const p0 = P(c, [x1 - 0.01, 0.04, lerp(dz0, dz1, i / segs)]), p1 = P(c, [x1 - 0.01, 0.04, lerp(dz0, dz1, (i + 1) / segs)]), p2 = P(c, [x1 - 0.9, 0.0, lerp(dz0 - 0.35, dz1 + 0.35, (i + 1) / segs)]), p3 = P(c, [x1 - 0.9, 0.0, lerp(dz0 - 0.35, dz1 + 0.35, i / segs)]); if (!p0 || !p1 || !p2 || !p3) continue;
      const g = ctx.createLinearGradient((p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2, (p2[0] + p3[0]) / 2, (p2[1] + p3[1]) / 2); g.addColorStop(0, `rgba(255,180,100,${0.5 * lit})`); g.addColorStop(1, 'rgba(255,180,100,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.lineTo(p3[0], p3[1]); ctx.fill();
      ctx.fillStyle = `rgba(255,200,120,${0.95 * lit})`; ctx.fillRect(Math.min(p0[0], p1[0]), Math.min(p0[1], p1[1]) - 2, Math.abs(p1[0] - p0[0]) + 1, Math.max(3, c.f * 0.03 / p0[2])); } ctx.restore(); }); }
  // bed
  blk(c, BED.x0, 0, BED.z0, BED.x1, 0.42, BED.z1, { side: '#5a3a22', top: '#5a3a22' }); blk(c, BED.x0, 0.42, BED.z0 + 0.05, BED.x1, 0.62, BED.z1 - 0.05, { side: '#e8e4da', top: '#f0ece2' });
  blk(c, BED.x0, 0, BED.z1 - 0.1, BED.x1, 0.95, BED.z1, '#4a3020'); blk(c, BED.x0 + 0.15, 0.62, BED.z1 - 0.62, BED.x1 - 0.15, 0.8, BED.z1 - 0.14, { side: '#dfe6ee', top: '#eef2f6' });
  if (o.blanket !== false) blk(c, BED.x0 - 0.02, 0.6, BED.z0 + 0.05, BED.x1 + 0.04, o.sitUp ? 0.82 : 0.86, BED.z1 - 0.72, { side: '#7a2f3a', top: '#8c3a44' }, { decal: null });
  if (o.hero) { const hp = [(BED.x0 + BED.x1) / 2, 0.92, BED.z1 - 0.42], wn = norm3([0.15, 0.8, -0.58]), zz = [0, 0, 1], vn = norm3(add3(zz, mul3(wn, -(zz[2] * wn[2])))), v = mul3(vn, 0.21), wv = mul3(wn, 0.21), u = mul3(cross3(vn, wn), 0.21);
    obox(c, hp, u, v, wv, HEROL.skin, { decal: () => faceDecal(o.face || "closed", HEROL), bias: -0.05 }); obox(c, add3(hp, [-0.02, 0.0, 0.17]), mul3(u, 1.05), [0, 0, 0.05], mul3(wv, 1.02), HEROL.hair, { bias: -0.04 });
    if (o.sweat) emis3b(c, add3(hp, [0.15, 0.12, -0.05]), 0.05, '200,230,255', 0.5 * o.sweat); }
  // table + candle, chair, cross on the back wall, small poster
  blk(c, -6.9, 0, 43.4, -6.1, 0.75, 44.4, '#5a3a22'); blk(c, -6.55, 0.75, 43.8, -6.45, 0.92, 43.9, '#f4efe2'); if (o.candle !== false && !day) { blk(c, -6.53, 0.92, 43.83, -6.47, 0.99, 43.87, '#ffd27a', { emis: 1 }); emis3b(c, [-6.5, 1.0, 43.85], 0.6, '255,190,100', 0.6 * (0.9 + 0.1 * Math.sin(t * 23))); }
  blk(c, -8.4, 0, 44.4, -7.6, 0.5, 45.2, '#4a3020'); blk(c, -8.4, 0.5, 45.05, -7.6, 1.3, 45.2, '#4a3020');
  blk(c, x0, 1.7, 39.07, x0 + 0.04, 2.3, 39.23, '#3a2416'); blk(c, x0, 1.92, 38.9, x0 + 0.04, 2.04, 39.4, '#3a2416');
  ENV.key = k0; }
// ---------- shots ----------
let CUR = null, lastCam = null, COUNTDUST = null;
const night = () => { setEnv('night'); LAMPOFF = () => 1; WINOPEN = () => 0; DOOROPEN = () => 0; PORCH_HAT = false; NEWPOSTER = 0; PEDROPOST = 0; SIL = null; PEDRO_H.dark = false; };
const dawn = (k = 0.25) => { setEnv('dawn', k); LAMPOFF = () => 0; WINOPEN = () => 0; DOOROPEN = () => 0; PORCH_HAT = false; NEWPOSTER = 0; PEDROPOST = 1; SIL = null; PEDRO_H.dark = true; };
function shoot(c, t, opt = {}) { lastCam = c; setLights(c, opt.lights || []); town3(c, t, opt); }
function sOpen(t) { night(); const u = seg(t, 0, M.streetT); const c = C3([0.5, lerp(17, 9, ease(u)), lerp(-22, -9, ease(u))], [0, lerp(2, 3.5, u), 70], 1050); shoot(c, t, { people: c => {} }); }
function sStreet(t) { night(); const k = t - M.streetT, gone = t > M.goneT + 0.25; LAMPOFF = i => { const [x, z] = LAMPS[i]; if (z < 42 || z > 58) return 1; const f = t > M.goneT - 0.2 && t < M.goneT + 0.25 ? (Math.sin(t * 90) > 0 ? 1 : 0.1) : gone ? 0 : 1; return f; };
  const c = C3([0.4, 1.5, lerp(26, 34, ease(k / 3.6))], [0, 2.2, 50], lerp(1700, 2000, ease(k / 3.6))); shoot(c, t, { fogA: 0.3, lights: [{ p: [0.2, 6, 54], col: [0.5, 0.6, 0.9], r: 9, i: 1.4 }], people: c => { if (!gone) { silbonBlox(c, 0.2, 50, Math.PI, t, { glow: 2.2 }); blob3(c, 0.2, 50, 0.6); } wnotes3(c, t, [0, 3.5, 47], [0, 0.3, -1], 0.6, 5, 1.5); } }); }
function sBus(t) { night(); const k = t - M.busT; const bz = 7 + k * k * 1.6 + k * 1.0; const c = C3([2.3, 1.7, -2.4 + k * 0.15], [3.7, 1.75, 20], 1050);
  shoot(c, t, { people: c => { bus3(c, bz, 1); heroB(c, 4.5, 2.4, -0.2, { head: 0.45 * Math.sin(k * 0.9) }); } }); }
function sDoors(t) { night(); const k = t - M.doorsT, z = 10 + k * 1.9, ph = k * 8.5; WINOPEN = (h, i) => { if (h.side < 0) return 0; const zz = winZ(h, i); if (zz < z + 2 || zz > z + 18) return 0; const tt = M.winT + 0.2 + (zz - z) * 0.03; return t < tt ? 1 : 1 - ease(seg(t, tt, tt + 0.12)); };
  const look = lerp(0.62, 0.8, ease(seg(t, M.winT - 0.4, M.winT + 0.2))); const c = C3([-1.4, 1.65 + Math.abs(Math.sin(ph)) * 0.04, z], [-1.4 + 8 * Math.sin(look), 1.9, z + 8 * Math.cos(look)], 950);
  shoot(c, t, { people: c => { for (const h of HOUSES) { if (h.side < 0) continue; for (let i = 0; i < h.win.length; i++) { const zz = winZ(h, i); if (zz < z + 2 || zz > z + 18) continue; const tt = M.winT + 0.2 + (zz - z) * 0.03 + 0.1;
    emit3(c, t, { seed: 3000 + Math.round(zz * 10), at: [HX0 - 0.1, 1.7, zz], shape: 'box', ext: [0.05, 0.6, 0.45], bursts: [[tt, 8]], life: [0.7, 1.2], speed: [0.3, 0.8], dir: [-1, 0.1, 0], spread: 0.8, drag: 2.8, size: [[0, 0.06], [1, 0.26]], alpha: [[0, 0], [0.1, 0.28], [1, 0]], col: '110,110,128', kind: 'smoke', rot: [-1, 1] }); } } } }); }
function sPosters(t) { night(); const k = t - M.postT, back = ease(seg(t, M.dozT - 0.3, M.dozT + 1.0)); PEDROPOST = 0; const zc = lerp(20.5, 23.5, k / 3.3);
  const c = C3([lerp(-1.4, 2.6, back), lerp(2.4, 2.5, back), zc - lerp(0.2, 2.2, back)], [-5.6, lerp(2.0, 2.1, back), zc + lerp(0.3, 0.6, back)], lerp(1000, 850, back)); shoot(c, t, { lights: [{ p: [-3.5, 2.6, 23], col: [0.6, 0.45, 0.3], r: 7, i: 0.8 }] }); }
const DOORF = HOUSES.find(h => h.side > 0 && !h.dead && h.z0 > 44 && h.z0 < 64);
const DORF_X = () => DOORF.side * (HX0 + 0.05);
function sNobody(t) { night(); const k = t - M.nobodyT, slam = M.nobodyT + 2.0; DOOROPEN = h => h === DOORF ? (t < slam ? 1 : 1 - ease(seg(t, slam, slam + 0.14))) : 0; const dz = doorZ(DOORF);
  const c = C3([-1.6, 1.75, dz - 9.5 + k * 0.3], [1.6, 1.3, dz + 1], 1150);
  shoot(c, t, { people: c => { const hz = dz - 4 + k * 0.35; heroB(c, -0.6, hz, 0.15, { walk: k * 3.2, wr: 3.2, swing: 0.3, head: Math.sin(k * 1.1) * 0.7 }, { face: 'worried' });
    const u = clamp(k / 2.0), fx = lerp(3.0, 5.4, seg(u, 0.75, 1)), fz = lerp(dz - 3, dz, ease(seg(u, 0, 0.75))); if (t < slam - 0.05) { blox(c, fx, fz, lerp(0.25, Math.PI / 2, ease(seg(u, 0.68, 0.82))), FOLK[0], { walk: k * 9, wr: 9, head: -0.5, lean: 0.12 }); blob3(c, fx, fz, 0.45); } emit3(c, t, { seed: 2121, at: [DORF_X(), 1.1, dz], shape: 'box', ext: [0.05, 1.0, 0.5], bursts: [[slam + 0.1, 14]], life: [0.9, 1.6], speed: [0.4, 1.3], dir: [-1, 0.15, 0], spread: 0.9, drag: 2.6, acc: [0, 0.1, 0], size: [[0, 0.2], [1, 0.55]], alpha: [[0, 0], [0.08, 0.3], [1, 0]], col: '100,100,120', kind: 'smoke', rot: [-1, 1] });
    const z2 = dz + 6 - k * 2.2; blox(c, -3.4, z2, Math.PI, FOLK[1], { walk: k * 9, head: -0.7, lean: 0.15 }); blob3(c, -3.4, z2, 0.45); } }); }
const OLDP = [-4.55, 33.15], HEROP = [-3.95, 31.7];
function sGrab(t) { night(); const k = t - M.grabT, g = ease(seg(t, M.grabW - 0.2, M.grabW + 0.15)); const hz = lerp(29.6, HEROP[1], ease(seg(k, 0, 0.9)));
  const c = C3([lerp(-0.6, -0.8, k / 2), 1.6, lerp(30.4, 30.8, k / 2)], [-4.3, 1.35, 32.4], 1150); shoot(c, t, { lights: [{ p: [OLDP[0] + 0.3, 1.0, OLDP[1] - 0.2], col: [1, 0.65, 0.35], r: 4, i: 0.7 }], people: c => {
    heroB(c, HEROP[0], hz, 0.25 * (1 - g), { walk: k * 8, walkW: 1 - ease(seg(k, 0.65, 1.0)), swing: 0.5, head: g * -0.9, armL: [0.35, -0.1], armLW: g }, { face: g > 0.5 ? 'scared' : 'calm' });
    { const ox = lerp(-5.6, OLDP[0], ease(seg(k, 0, 0.8))); oldB(c, ox, OLDP[1], Math.PI + 0.35, { armR: [1.35, 0.15], armRW: g, armL: [0.5, -0.05], lookAt: [HEROP[0], 0, hz], lookW: 0.4 + 0.6 * g }); } } }); }
function sTalk(t) { night(); const k = t - M.talkT, nod = t > M.goodT ? Math.sin(seg(t, M.goodT, M.goodT + 0.5) * Math.PI) * 0.15 : 0; const tk = Math.sin(t * 14) * (t < LE('c1') ? 0.02 : 0);
  const c = C3([HEROP[0] + 0.05, 1.6, HEROP[1] + 0.05 + k * 0.08], [OLDP[0] - 0.05, 1.5 + tk - nod * 0.3, OLDP[1]], lerp(850, 950, k / 2.9)); shoot(c, t, { fogA: 0.3, lights: [{ p: [OLDP[0] + 0.35, 1.0, OLDP[1] - 0.35], col: [1, 0.65, 0.35], r: 4, i: 0.8 }], people: c => {
    oldB(c, OLDP[0], OLDP[1], Math.PI + 0.25, { armR: [1.1, 0.25], armL: [0.6, -0.05], lean: nod }); } }); }
function sRuleA(t) { night(); const k = t - M.ruleA; const c = C3([0.3, 1.2, 46 + k * 0.4], [0, 2.4, 70], 1350); shoot(c, t, { fogA: 0.3, lights: [{ p: [0.3, 6, 74], col: [0.5, 0.6, 0.9], r: 9, i: 1.4 }], people: c => { silbonBlox(c, 0.3, 70, Math.PI, t, { glow: 2.2 }); blob3(c, 0.3, 70, 0.6); wnotes3(c, t, [0.2, 1.4, 48.5], [0.3, 0.2, 0.2], 1, 7, 0.9, 1.2); } }); }
function sRuleB(t) { night(); const k = t - M.ruleB, app = t > M.nextT - 0.05, tilt = ease(seg(t, M.nextT + 0.1, M.nextT + 1.0));
  const c = C3([0.6, lerp(1.6, 1.3, tilt), lerp(46.3, 45.6, tilt)], [0.3, lerp(1.6, 3.0, tilt), 52], lerp(1450, 1050, tilt)); shoot(c, t, { people: c => { heroB(c, -0.3, 51, Math.PI - 0.15, { lookAt: [1.25, 0, 52.6], lookW: trackW(t, M.nextT + 0.2, 1e9, 0.35) }, { face: t > M.nextT + 0.35 ? 'scared' : 'calm' }); wnotes3(c, t, [0, 4, 110], [0, 0.3, 1], 0.35, 4, 1.4);
    if (app) { silbonBlox(c, 1.25, 52.6, Math.PI - 0.5, t, { glow: 1.2, head: 0.35 }); blob3(c, 1.25, 52.6, 0.6); }
    emit3(c, t, { seed: 1313, at: [1.25, 1.4, 52.6], shape: 'sphere', r: 0.7, bursts: [[M.nextT - 0.06, 28]], life: [1.2, 2.0], speed: [0.6, 1.7], dir: [0, 1, 0], spread: Math.PI, drag: 2.4, acc: [0, 0.25, 0], size: [[0, 0.25], [1, 0.95]], alpha: [[0, 0], [0.06, 0.55], [1, 0]], col: '8,8,14', kind: 'smoke', rot: [-0.6, 0.6] });
    emit3(c, t, { seed: 1414, at: [1.25, 2.2, 52.6], shape: 'sphere', r: 0.4, bursts: [[M.nextT - 0.06, 22]], life: [0.5, 0.9], speed: [2, 4], dir: [0, 1, 0], spread: Math.PI, drag: 3, size: 0.012, alpha: [[0, 1], [1, 0]], col: '170,205,255', add: 1, kind: 'spark', streak: 0.06 }); } }); }
const PEDP = [4.3, 39.6];
function sPedro(t) { night(); const k = t - M.pedroT, wave = Math.sin(t * 9) * 0.3; const c = C3([-3.2 + k * 0.1, 1.62, 37.2], [PEDP[0], 1.75, PEDP[1] + 0.3], 1900);
  shoot(c, t, { people: c => { blox(c, PEDP[0], PEDP[1], -Math.PI / 2 + 0.2, Object.assign({}, PEDRO, { face: t < LE('d2') + 0.2 ? 'laugh' : 'smile' }), { armR: [2.6 + wave, 0.3], armL: [0.1, -0.1], lean: -0.05 + Math.sin(t * 12) * 0.03 * (t < M.laughT + 0.9 ? 1 : 0) }, { y: 0.3 }); } }); }
function sOut(t) { night(); const k = t - M.outT; const path = u => u < 0.25 ? [lerp(PEDP[0], 2.0, u / 0.25), lerp(PEDP[1], 40.6, u / 0.25)] : [lerp(2.0, 0.6, (u - 0.25) / 0.75), lerp(40.6, 64, (u - 0.25) / 0.75)];
  const u = clamp(k / 2.6), [x, z] = path(u), y = 0.3 * ease(seg(x, 3.2, 3.6)); const ya = lerp(-Math.PI / 2 - 0.4, 0.1, ease(seg(u, 0.17, 0.33))); LAMPOFF = i => { const [lx, lz] = LAMPS[i]; if (lz < 50 || lz > 70) return 1; return t > M.outT + 1.6 ? (Math.sin(t * 70) > 0.3 ? 0.15 : 0.6) * (1 - seg(t, M.outT + 1.7, M.outT + 2.0)) : 1; };
  const c = C3([-4.3, 1.62, 37.6], [lerp(PEDP[0], 0.8, ease(u)), 1.6, lerp(PEDP[1] + 0.4, 58, ease(u))], 1300); shoot(c, t, { people: c => { blox(c, x, z, ya, Object.assign({}, PEDRO, { face: 'smile' }), { walk: k * 7.5, wr: 7.5, swing: 0.45, lookAt: [0.6, 0, 64], lookW: 0.7 }, { y }); blob3(c, x, z, 0.45, 0.3); } }); }
function sMorning(t) { dawn(0.2); DOOROPEN = h => h === PEDRO_H ? 1 : 0; PORCH_HAT = true; const k = t - M.mornT; const c = C3([-3.2 + k * 0.15, 1.8, 33.0 + k * 0.2], [5.2, 1.7, 41], 1250); shoot(c, t, { fogA: 0.7 }); }
function sHat(t) { dawn(0.25); DOOROPEN = h => h === PEDRO_H ? 1 : 0; PORCH_HAT = true; const k = t - M.hatT; const hp = [HX0 - 0.9, 0.35, doorZ(PEDRO_H) - 0.9];
  const c = C3([hp[0] - 3.6 + k * 0.3, 1.45 - k * 0.08, hp[2] - 1.6 + k * 0.12], [hp[0] + 0.3, 0.8, hp[2] + 0.4], 1000); shoot(c, t, { fogA: 0.5 }); }
function sIgnore(t) { dawn(0.3); const k = t - M.ignT, pin = ease(seg(t, M.hereT - 0.4, M.hereT)); PEDROPOST = pin;
  const c = C3([-1.6, 1.75, 20.0 + k * 0.15], [-5.4, 1.9, 25.2], 1050); shoot(c, t, { fogA: 0.6, people: c => { const px = -4.7, pz = 24.9 + 0.35; const fz2 = lerp(29.5, pz, ease(seg(k, 0, 1.2))); blox(c, px, fz2, lerp(Math.PI, 1.5 * Math.PI, ease(seg(k, 1.0, 1.4))), FOLK[2], { walk: k * 8, walkW: 1 - ease(seg(k, 0.95, 1.3)), armR: [2.3, 0.1], armRW: trackW(k, 1.2, 2.45, 0.3, 0.3), head: 0 }); blob3(c, px, fz2, 0.45);
    blox(c, -2.2, 12 + k * 1.5, 0, FOLK[1], { walk: k * 8, lean: 0.15, head: 0.2 }); blob3(c, -2.2, 12 + k * 1.5, 0.45); } }); }
// interior: render street through the window first, then the room
function inside(c, t, ro = {}, people) { const pp = people; people = c => { if (pp) pp(c); if (COUNTDUST && CUR === sCount) emit3(c, t, { seed: 4545, at: [-5.85, 0.05, 37.0], shape: 'box', ext: [0.03, 0.03, 0.4], bursts: COUNTDUST.map(s => [s + 0.05, 10]), life: [1.4, 2.2], speed: [0.15, 0.45], dir: [-1, 0.25, 0], spread: 0.6, drag: 1.2, wobble: 0.04, size: [[0, 0.015], [1, 0.04]], alpha: [[0, 0], [0.1, 0.8], [1, 0]], col: '225,220,205', kind: 'soft' }); }; lastCam = c; setLights(c, [{ p: [-6.5, 1.0, 43.85], col: [1, 0.62, 0.3], r: 6, i: ENV.mode === 'night' ? 1.4 : 0 }]); town3(c, t, { skip: 'hero', fog: false, people }); room3(c, t, ro); dlFlush(); }
function sBed(t) { night(); const k = t - M.bedT, wide = ease(seg(t, M.farT, M.farT + 0.6)); const c = C3([lerp(-6.6, -10.3, wide), lerp(2.5, 2.05, wide), lerp(43.5, 38.7, wide)], [-10.5, lerp(0.75, 0.92, wide), lerp(40.0, 40.1, wide)], lerp(1000, 1500, wide));
  inside(c, t, { hero: true, face: t > M.farT ? 'scared' : 'closed' }, c => { if (t > M.heardT) wnotes3(c, t, [-1, 2.2, 60], [0.0, 0.2, -1], 0.4, 4, 1); }); }
const SILP = (t) => { const u = clamp((t - M.winS) / 2.6); return [-4.45, lerp(49, 41.4, u), u < 1 ? (t - M.winS) * 6.2 : null]; };
function povBed(t, yaw, f = 900, up = 0) { return C3([-10.3, 1.12 + up, 39.9], [-5.7, 1.45 + up * 0.5, 39.9 + Math.tan(yaw) * 4.6], f); }
// he walks past, stops (bones rattle), turns to the window and bends down to look in
function silWin(c, t) { const [sx0, sz, wk] = SILP(t), turn = ease(seg(t, M.bonesT + 0.55, M.bonesT + 1.0)), bend = ease(seg(t, M.bonesT + 0.85, M.eyesT + 0.1)), sx = lerp(sx0, -3.8, turn), rattle = t > M.bonesT && t < M.bonesT + 1.2 ? Math.sin(t * 60) * 0.06 : 0;
  SIL = bend < 0.2 ? { x: sx, z: sz, walk: wk, sack: true } : null; const sxAt = tt => { const [a0, b0] = SILP(tt); return [lerp(a0, -3.8, ease(seg(tt, M.bonesT + 0.55, M.bonesT + 1.0))), b0]; }; silbonBlox(c, sx, sz, lerp(Math.PI, -Math.PI / 2, turn), t, { walk: (t - M.winS) * 6.2, wr: 6.2, walkW: 1 - ease(seg(t, M.winS + 2.25, M.winS + 2.65)), trail: sxAt, sackHand: true, lean: lerp(0.12, 1.2, bend), armR: [0.15 + rattle, 0.12], glow: 1.3 + 1.5 * bend }); }
function sWindow(t) { night(); const k = t - M.winS; const c = povBed(t, lerp(0.36, 0.3, ease(k / 4)), lerp(1050, 1200, ease(k / 4.4))); inside(c, t, {}, c => silWin(c, t)); }
function sEyes(t) { night(); const c = povBed(t, 0.3, lerp(1200, 1300, ease(seg(t, M.eyesT, M.shutT)))); inside(c, t, {}, c => silWin(c, t)); }
function sDoor1(t) { night(); const k = t - M.door1, fe = seg(t, M.stopT - 0.1, M.stopT + 0.3); const c = povBed(t, -0.6 + k * 0.02, 1150); inside(c, t, { feet: fe > 0 ? [36.75, 37.25].map(z => lerp(39, z, fe)) : null, gap: 0.9 }, c => {}); }
function sDoorOut(t) { night(); const k = t - M.doorOut, lift = Math.sin(k * 3.2); const c = C3([-0.6, 1.0, 40.8 - k * 0.15], [-4.8, 2.5, 37.2], 1050);
  shoot(c, t, { people: c => { silbonBlox(c, -4.75, 37.1, -Math.PI / 2, t, { sackHand: false, armL: [1.3 + lift * 0.4, -0.1], armR: [0.9, 0.1], lean: 0.25, hold: true }); blob3(c, -4.75, 37.1, 0.7);
    const S = 2.1 * 0.7; blk(c, -4.25, 0, 36.2, -3.75, 0.7, 36.8, { side: '#5a4630', top: '#3a2a1c' }); for (let i = 0; i < 4; i++) blk(c, -4.15 + i * 0.08, 0.6, 36.4 + i * 0.04, -4.1 + i * 0.08, 0.95, 36.45 + i * 0.04, '#ece4cc'); } }); }
function sCount(t) { night(); const k = t - M.countT; const c = C3([-7.4 - k * 0.06, 1.25, 38.6 - k * 0.05], [-5.75, 1.15, 37.0], 1150 + k * 60); const hit = [M.c1, M.c2, M.c3].reduce((a, s) => a + spike(t, s, 0.12), 0); COUNTDUST = [M.c1, M.c2, M.c3];
  inside(c, t, { feet: [36.75, 37.25], gap: 0.9 + 0.1 * Math.sin(t * 20) }, c => {}); if (hit > 0.05) { snap(); ctx.save(); ctx.translate(Math.sin(t * 90) * 6 * hit, 0); ctx.drawImage(FXC, 0, 0); ctx.restore(); } }
function sFace(t) { night(); const k = t - M.faceT, late = spike(t, M.lateT, 0.4); const c = C3([-10.3, 1.85 - k * 0.04, 38.7 + k * 0.05], [-10.5, 0.95, 40.1], 1200 + k * 150);
  inside(c, t, { hero: true, face: 'closed', sweat: 1, feet: [36.75, 37.25] }, c => {}); }
function sDog(t) { night(); const k = t - M.dogT, turn = ease(seg(t, M.stopC, M.stopC + 0.6)), go = clamp(t - M.stopC - 0.5); const sz = 37.1 + go * go * 1.2 + go * 1.4;
  const c = C3([1.8, 0.65, 30.6], [-4.4, 2.3, 38.2 + go * 3], 1050); shoot(c, t, { lights: [{ p: [-2.6, 4.5, 39], col: [0.45, 0.55, 0.9], r: 6, i: 1.3 }], people: c => { dogBlox(c, 0.4, 34.0, -0.95, t, { bark: t > M.barkT - 0.25 && t < M.stopC + 1.6 }); blob3(c, 0.4, 34, 0.5);
    const sx2 = lerp(-4.75, -3.2, ease(seg(go, 0, 0.7))); silbonBlox(c, sx2, sz, lerp(lerp(-Math.PI / 2, 0.6, turn), 0.2, ease(seg(go, 0, 0.5))), t, { walk: go * 6, walkW: ease(seg(go, 0, 0.3)), head: lerp(0, 0.9, turn) * (1 - ease(seg(go, 0, 0.4))) }); blob3(c, sx2, sz, 0.7); if (go > 0.2) wnotes3(c, t, [-4.5, 3.5, sz], [0, 0.3, 1], 0.6, 5, 1.2); } }); }
function sSun(t) { dawn(0.55); const k = t - M.sunT, up = ease(seg(t, M.stillT - 0.4, M.stillT + 0.6)) * 0.45; const c = povBed(t, lerp(0.15, 0.32, ease(k / 3.5)), 950, up); inside(c, t, { candle: false }, c => {}); }
function sPoster(t) { dawn(0.6); const k = t - M.postT2, me = ease(seg(t, M.meT, M.meT + 0.2)); NEWPOSTER = 1; const np = newPosterPos(), arrive = ease(seg(t, M.postT2, M.newT + 0.15));
  const c = C3([lerp(-3.0, -3.6, arrive) + me * 1.6, lerp(2.1, np[1], arrive), lerp(19.0, np[2] - 0.4, arrive)], [lerp(-5.6, np[0], arrive), lerp(2.2, np[1], arrive), lerp(21.5, np[2], arrive)], lerp(1100, 1700, arrive) * (1 + me * 0.6)); shoot(c, t, { fogA: 0.4 }); }
function sEnd(t) { night(); const k = t - M.endT; const c = C3([0, 26 - k * 0.6, -40 + k * 1.2], [0, 4, 80], 1050); shoot(c, t); ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.fillRect(0, 0, W, H); }
const SHOTS = [[0, sOpen], [M.streetT, sStreet], [M.busT, sBus], [M.doorsT, sDoors], [M.postT, sPosters], [M.nobodyT, sNobody], [M.grabT, sGrab], [M.talkT, sTalk], [M.ruleA, sRuleA], [M.ruleB, sRuleB], [M.pedroT, sPedro], [M.outT, sOut], [M.mornT, sMorning], [M.hatT, sHat], [M.ignT, sIgnore],
  [M.bedT, sBed], [M.winS, sWindow], [M.eyesT, sEyes], [M.door1, sDoor1], [M.doorOut, sDoorOut], [M.countT, sCount], [M.faceT, sFace], [M.dogT, sDog], [M.sunT, sSun], [M.postT2, sPoster], [M.endT, sEnd]];
function scene(t) { let f = SHOTS[0][1]; for (const [t0, fn] of SHOTS) if (t >= t0) f = fn; CUR = f; CURT = t; dlReset(); f(t); }
// ---------- post ----------
// eye adaptation: each shot has a scene brightness; after a cut the 'eye' is still adapted to the previous one and settles over ~1 s
const SHOTLUM = f => [sMorning, sHat, sIgnore, sPoster].includes(f) ? 3.2 : f === sSun ? 2.6 : [sBed, sWindow, sEyes, sDoor1, sCount, sFace].includes(f) ? 0.75 : f === sEnd ? 0.6 : 1;
function exposure(t) { let i = 0; for (let k = 0; k < SHOTS.length; k++) if (t >= SHOTS[k][0]) i = k; const cur = SHOTLUM(SHOTS[i][1]); let prev = cur, t0 = SHOTS[i][0];
  if (i > 0) { const pl = SHOTLUM(SHOTS[i - 1][1]), pt = SHOTS[i - 1][0], pa = i > 1 ? SHOTLUM(SHOTS[i - 2][1]) : pl; prev = pl + (pa - pl) * Math.exp(-(t0 - pt) / 0.9); }
  let ad = cur + (prev - cur) * Math.exp(-(t - t0) / 0.9); if (CUR === sSun) { const o = seg(t, M.sunT + 0.3, M.openT + 0.5); ad = lerp(0.75, ad, ease(o)) ; }
  return clamp(Math.pow(cur / ad, 0.6), 0.45, 2.1); }
function post(t) { const nightS = ENV.mode === 'night'; const E = exposure(t); bloom((nightS ? 0.5 : 0.35) * Math.max(1, E), (nightS ? 0.55 : 0.68) / Math.max(1, Math.sqrt(E))); grade(nightS ? 0.25 : 0.85, 0.2); snap(); ctx.save(); ctx.globalCompositeOperation = 'copy'; ctx.filter = (nightS ? 'contrast(1.12) saturate(1.2)' : 'contrast(1.08) saturate(1.15)') + ` brightness(${E.toFixed(3)})`; ctx.drawImage(FXC, 0, 0); ctx.restore();
  for (const c of CUTS) { const d = t - c; if (d >= 0 && d < 0.2) zoomBlur((1 - d / 0.2) * 0.05); }
  for (const [s, a] of [[M.seeT, 8], [M.nextT, 12], [M.meT, 14], [M.farT, 6], [M.stopT, 5]]) { const d = t - s; if (d >= 0 && d < 0.5) chroma(a * Math.exp(-d * 7)); }
  for (const s of [M.nextT, M.meT]) { const d = t - s; if (d >= 0 && d < 0.3) glitch(t, 1 - d / 0.3); }
  if (CUR === sCount || CUR === sFace || CUR === sDoor1) pulseZoom(1 + 0.01 * beat(t, 1.9));
  if (CUR === sEyes) { const o = 1 - ease(seg(t, M.shutT - 0.1, M.shutT + 0.25)); eyelids(o); if (o < 0.06) { ctx.fillStyle = `rgba(2,2,3,${0.9 - 0.05 * beat(t, 2)})`; ctx.fillRect(0, 0, W, H); } if (o < 0.5) { const v = ctx.createRadialGradient(540, 960, 200, 540, 960, 1100); v.addColorStop(0, `rgba(60,0,0,${0.25 + 0.15 * beat(t, 2)})`); v.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H); } }
  if (CUR === sSun) { const o = ease(seg(t, M.sunT + 0.3, M.openT + 0.5)) * 0.85 + 0.15 * ease(seg(t, M.openT + 0.3, M.openT + 1.1)); eyelids(o); if (o < 0.06) { ctx.fillStyle = '#020203'; ctx.fillRect(0, 0, W, H); } }
  if (CUR === sBed && t < M.bedT + 0.4) { ctx.fillStyle = `rgba(0,0,0,${1 - (t - M.bedT) / 0.4})`; ctx.fillRect(0, 0, W, H); }
  if (CUR === sMorning && t < M.mornT + 0.35) { ctx.fillStyle = `rgba(255,255,255,${0.6 * (1 - (t - M.mornT) / 0.35)})`; ctx.fillRect(0, 0, W, H); } }
// ---------- overlay: title, rule cards, counting numbers, end cards ----------
function card(t, t0, t1, top, sub, y = 330, col = '#9fd6ff') { if (t < t0 || t > t1) return; const a = ease(seg(t, t0, t0 + 0.15)) * (1 - ease(seg(t, t1 - 0.15, t1))), s = eBack(seg(t, t0, t0 + 0.25));
  ctx.save(); ctx.globalAlpha = a; ctx.translate(540, y); ctx.scale(0.8 + 0.2 * s, 0.8 + 0.2 * s); ctx.fillStyle = 'rgba(6,8,14,0.85)'; ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(-380, -80, 760, 160, 26); ctx.fill(); ctx.stroke();
  T(top, 0, -22, 54, col, { f: 'Anton', w: 400, track: 2 }); T(sub, 0, 40, 44, '#f2ede0', { f: 'Anton', w: 400, track: 3 }); ctx.restore(); }
function overlay(t) { if (t > M.titleT - 0.1 && t < M.busT + 0.9) bossTag(t, M.titleT - 0.1, 'EL SILBÓN', 'THE WHISTLER · VENEZUELA', 330);
  card(t, M.ruleA + 0.35, M.ruleB - 0.02, 'WHISTLE SOUNDS CLOSE', '= HE IS FAR'); card(t, M.ruleB + 0.3, M.pedroT - 0.02, 'WHISTLE SOUNDS FAR', '= HE IS RIGHT HERE', 330, '#ff6a6a');
  if (CUR === sCount) for (const [s, n] of [[M.c1, '1'], [M.c2, '2'], [M.c3, '3']]) { const d = t - s; if (d < 0 || d > 1.4) continue; const a = (1 - seg(d, 0.6, 1.4)) * ease(seg(d, 0, 0.08)); T(n, 540 + (n - 2) * 230, 760 - d * 30, 260 + 40 * spike(t, s, 0.15), '#e8eef8', { f: 'Anton', w: 400, a: a * 0.85, glow: 'rgba(160,200,255,0.7)', gb: 40 }); }
  if (t >= M.endT) { const k = t - M.endT, a1 = ease(seg(k, 0, 0.4)) * (1 - ease(seg(t, M.end2 - 0.3, M.end2))), a2 = ease(seg(t, M.end2, M.end2 + 0.4));
    ctx.save(); ctx.globalAlpha = a1; T('EL SILBÓN', 540, 700, 120, '#e8eef8', { f: 'Anton', w: 400, glow: 'rgba(160,200,255,0.6)' }); T('A LEGEND FROM THE PLAINS', 540, 830, 50, '#f2ede0', { f: 'Anton', w: 400, track: 3 }); T('OF VENEZUELA & COLOMBIA', 540, 895, 50, '#f2ede0', { f: 'Anton', w: 400, track: 3 });
    T('IF HIS WHISTLE SOUNDS FAR...', 540, 1030, 56, '#9fd6ff', { f: 'Anton', w: 400, track: 2 }); T('HE IS CLOSE.', 540, 1100, 66, '#ff5a5a', { f: 'Anton', w: 400, track: 2 }); ctx.restore();
    ctx.save(); ctx.globalAlpha = a2; T('WOULD YOU', 540, 760, 120, '#f2ede0', { f: 'Anton', w: 400 }); T('HAVE LOOKED?', 540, 890, 120, '#ff5a5a', { f: 'Anton', w: 400, glow: 'rgba(255,60,60,0.5)' }); T('COMMENT 👇', 540, 1040, 60, '#9fd6ff', { f: 'Anton', w: 400, track: 4 }); ctx.restore(); } }

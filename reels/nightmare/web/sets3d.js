// ===== 3D sets: bedroom, llanos, porch, farmhouse interior =====
const TEX = {};
TEX.wall = offCanvas(512, 512, (w, h) => { ctx.fillStyle = '#8a8fb0'; ctx.fillRect(0, 0, w, h); ctx.fillStyle = 'rgba(255,255,255,0.12)'; for (let x = 0; x < w; x += 64) ctx.fillRect(x, 0, 28, h); ctx.fillStyle = 'rgba(0,0,0,0.06)'; const R = rng(4); for (let i = 0; i < 300; i++) ctx.fillRect(R() * w, R() * h, 3, 3); });
TEX.wood = offCanvas(512, 512, (w, h) => { ctx.fillStyle = '#7a5638'; ctx.fillRect(0, 0, w, h); const R = rng(8); for (let i = 0; i < 8; i++) { ctx.fillStyle = `rgba(${R() < 0.5 ? '0,0,0' : '255,220,180'},${0.05 + R() * 0.07})`; ctx.fillRect(i * 64, 0, 64, h); ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillRect(i * 64, 0, 3, h); for (let j = 0; j < 3; j++) ctx.fillRect(i * 64, R() * h, 64, 2); } ctx.strokeStyle = 'rgba(0,0,0,0.12)'; for (let i = 0; i < 60; i++) { const x = R() * w; ctx.beginPath(); ctx.moveTo(x, R() * h); ctx.lineTo(x + (R() - 0.5) * 6, R() * h); ctx.stroke(); } });
TEX.plank = offCanvas(512, 512, (w, h) => { ctx.fillStyle = '#6b4c30'; ctx.fillRect(0, 0, w, h); const R = rng(12); for (let i = 0; i < 8; i++) { ctx.fillStyle = `rgba(0,0,0,${0.05 + R() * 0.12})`; ctx.fillRect(0, i * 64, w, 64); ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.fillRect(0, i * 64, w, 4); } });
TEX.adobe = offCanvas(512, 512, (w, h) => { ctx.fillStyle = '#a58a68'; ctx.fillRect(0, 0, w, h); const R = rng(9); for (let i = 0; i < 500; i++) { ctx.fillStyle = `rgba(${R() < 0.5 ? '60,40,20' : '255,240,210'},${0.04 + R() * 0.06})`; ctx.beginPath(); ctx.arc(R() * w, R() * h, 2 + R() * 14, 0, 7); ctx.fill(); } ctx.strokeStyle = 'rgba(60,40,20,0.25)'; ctx.lineWidth = 2; for (let i = 0; i < 6; i++) { ctx.beginPath(); let x = R() * w, y = R() * h; ctx.moveTo(x, y); for (let k = 0; k < 5; k++) { x += (R() - 0.5) * 60; y += R() * 40; ctx.lineTo(x, y); } ctx.stroke(); } });
// textured plane with a solid base (so near-plane gaps never show)
function texPlane(c, q, img, base, nx = 8, ny = 8, alpha = 1, tint) { poly3(c, q, base); imgQuad(c, img, q, nx, ny, alpha); if (tint) poly3(c, q, tint); }
const MAPQ = { x0: -2.0, x1: 0.4, y0: 1.35, y1: 2.55, z: 5.18 };
function mapUV(lon, lat) { return [(lon + 180) / 360, (90 - lat) / 180]; }
function mapW(u, v) { return [lerp(MAPQ.x0, MAPQ.x1, u), lerp(MAPQ.y1, MAPQ.y0, v), MAPQ.z]; }
// the world map on the wall: base texture + a high-res patch around (pu,pv)
function wallMap(c, ven, patch) { const tex = offCanvas(1400, 700, (w, h) => drawWorld({ x: 0, y: 0, w, h }, { ven }));
  const q = [mapW(0, 0), mapW(1, 0), mapW(1, 1), mapW(0, 1)];
  // frame shadow + frame
  poly3(c, [[MAPQ.x0 - 0.05, MAPQ.y1 + 0.05, 5.19], [MAPQ.x1 + 0.08, MAPQ.y1 + 0.05, 5.19], [MAPQ.x1 + 0.08, MAPQ.y0 - 0.08, 5.19], [MAPQ.x0 - 0.05, MAPQ.y0 - 0.08, 5.19]], 'rgba(0,0,0,0.35)');
  imgQuad(c, tex, q, 12, 6);
  if (patch) { const [pu, pv, hw, hh] = patch, u0 = clamp(pu - hw, 0, 1), u1 = clamp(pu + hw, 0, 1), v0 = clamp(pv - hh, 0, 1), v1 = clamp(pv + hh, 0, 1);
    const S = 1400 / (u1 - u0); const pt = offCanvas(1400, Math.round(1400 * (v1 - v0) / (u1 - u0) * 0.5), (w, h) => { ctx.translate(-u0 * S, -v0 * S * 0.5); drawWorld({ x: 0, y: 0, w: S, h: S * 0.5 }, { ven }); });
    imgQuad(c, pt, [mapW(u0, v0), mapW(u1, v0), mapW(u1, v1), mapW(u0, v1)], 4, 4); }
}
// ---------- bedroom ----------
function bedroom3(c, t, opt = {}) {
  const lamp = opt.lamp ?? 1, day = opt.day || 0, dim = 1 - 0.5 * (1 - lamp) * (1 - day);
  const R0 = { x0: -2.6, x1: 2.6, y1: 2.8, z0: -3, z1: 5.2 };
  const tint = `rgba(${day ? '255,220,170' : '20,26,60'},${day ? 0.12 : 0.45 + 0.35 * (1 - lamp)})`;
  texPlane(c, [[R0.x0, R0.y1, R0.z1], [R0.x1, R0.y1, R0.z1], [R0.x1, 0, R0.z1], [R0.x0, 0, R0.z1]], TEX.wall, '#555a78', 10, 6, 1, tint);
  texPlane(c, [[R0.x0, R0.y1, R0.z0], [R0.x0, R0.y1, R0.z1], [R0.x0, 0, R0.z1], [R0.x0, 0, R0.z0]], TEX.wall, '#4a4e6a', 12, 6, 1, tint.replace(/[\d.]+\)$/, m => (parseFloat(m) + 0.12) + ')'));
  texPlane(c, [[R0.x1, R0.y1, R0.z1], [R0.x1, R0.y1, R0.z0], [R0.x1, 0, R0.z0], [R0.x1, 0, R0.z1]], TEX.wall, '#4a4e6a', 12, 6, 1, tint.replace(/[\d.]+\)$/, m => (parseFloat(m) + 0.12) + ')'));
  poly3(c, [[R0.x0, R0.y1, R0.z0], [R0.x1, R0.y1, R0.z0], [R0.x1, R0.y1, R0.z1], [R0.x0, R0.y1, R0.z1]], day ? '#9a8f80' : '#1a1e30');
  texPlane(c, [[R0.x0, 0, R0.z1], [R0.x1, 0, R0.z1], [R0.x1, 0, R0.z0], [R0.x0, 0, R0.z0]], TEX.wood, '#3a2818', 8, 12, 1, `rgba(10,8,20,${day ? 0.1 : 0.4 + 0.3 * (1 - lamp)})`);
  // skirting
  poly3(c, [[R0.x0, 0.12, 5.19], [R0.x1, 0.12, 5.19], [R0.x1, 0, 5.19], [R0.x0, 0, 5.19]], '#1c140e');
  // window with sky (+ optional thing in it)
  const win = offCanvas(400, 460, (w, h) => { if (!day) { const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#050a1c'); g.addColorStop(1, '#16223d'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h); const R = rng(8); for (let i = 0; i < 40; i++) { ctx.fillStyle = `rgba(220,230,255,${0.3 + 0.6 * R()})`; ctx.fillRect(R() * w, R() * h * 0.8, 2, 2); } moon(270, 120, 44, 0.8); }
    else { const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#9cc4e8'); g.addColorStop(1, '#f6dcae'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h); ctx.fillStyle = '#6f8a5a'; ctx.fillRect(0, h * 0.82, w, h); ctx.fillStyle = '#5a7448'; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.ellipse(i * 80 + 20, h * 0.82, 60, 34, 0, Math.PI, 0); ctx.fill(); } }
    if (opt.window) opt.window(w, h); });
  const WQ = [[1.0, 2.5, 5.18], [2.2, 2.5, 5.18], [2.2, 1.1, 5.18], [1.0, 1.1, 5.18]];
  imgQuad(c, win, WQ, 4, 4);
  // window frame
  for (const [a, b] of [[[1.0, 2.5], [2.2, 2.5]], [[1.0, 1.1], [2.2, 1.1]], [[1.0, 1.1], [1.0, 2.5]], [[2.2, 1.1], [2.2, 2.5]], [[1.6, 1.1], [1.6, 2.5]], [[1.0, 1.8], [2.2, 1.8]]]) line3(c, [a[0], a[1], 5.17], [b[0], b[1], 5.17], '#2a2018', 0.06);
  // curtain
  poly3(c, [[0.82, 2.65, 5.1], [1.12, 2.65, 5.1], [1.05, 1.9, 5.1], [1.12, 0.95, 5.1], [0.8, 0.95, 5.1], [0.9, 1.8, 5.1]], day ? '#8a4a4a' : '#2a1620');
  wallMap(c, opt.ven || 0, opt.patch);
  bedroomDetails(c, t, day);
  // furniture (depth sorted)
  box3(c, -2.6, 0, 1.9, -0.9, 0.42, 5.15, { side: '#3a2618', top: '#3a2618' });
  box3(c, -2.6, 0, 5.05, -0.9, 1.15, 5.18, { side: '#4a301c', top: '#5a3a22' }, { bias: 0.2 });
  box3(c, -2.55, 0.42, 1.95, -0.95, 0.6, 5.05, { side: '#d8d6e0', top: '#e8e6f0' });
  box3(c, -2.4, 0.6, 4.5, -1.1, 0.78, 4.98, { side: '#d4d2dc', top: '#f2f0f8' }, { bias: -0.1 });
  if (opt.blanket !== false) box3(c, -2.58, 0.6, 1.95, -0.92, opt.blanketH || 0.74, opt.blanketZ || 4.35, { side: day ? '#4a6aa0' : '#24345a', top: day ? '#5b7fb8' : '#2d3d63' }, { bias: -0.35 });
  box3(c, -0.75, 0, 4.65, -0.2, 0.62, 5.15, { side: '#2e1f15', top: '#3c2a1d' });
  spr3(c, [-0.48, 0.62, 4.9], (sx, sy, k) => { const m = k / 100; ctx.fillStyle = '#20160f'; ctx.fillRect(sx - 4 * m, sy - 28 * m, 8 * m, 28 * m); ctx.fillStyle = lamp > 0.5 ? '#f0d9a8' : '#8a7a5a'; ctx.beginPath(); ctx.moveTo(sx - 12 * m, sy - 46 * m); ctx.lineTo(sx + 12 * m, sy - 46 * m); ctx.lineTo(sx + 17 * m, sy - 26 * m); ctx.lineTo(sx - 17 * m, sy - 26 * m); ctx.closePath(); ctx.fill(); }, -0.3);
  if (opt.people) opt.people();
  dlFlush();
  if (lamp > 0) glow3(c, [-0.48, 1.0, 4.9], 4.5, '255,180,100', 0.42 * lamp);
  if (day) { const q = P(c, [1.6, 1.8, 5.1]); if (q) { const g = ctx.createRadialGradient(q[0], q[1], 0, q[0], q[1], 1100); g.addColorStop(0, `rgba(255,230,180,${0.35 * day})`); g.addColorStop(1, 'rgba(255,230,180,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); } }
  return dim;
}
// dart in world: tip at p, tail toward 'from' direction (screen-space rotation from projection)
function dart3(c, p, back, wob = 0, k = 1) { const a = P(c, p), b = P(c, [p[0] + back[0], p[1] + back[1], p[2] + back[2]]); if (!a || !b) return; const rot = Math.atan2(a[1] - b[1], a[0] - b[0]), len = Math.hypot(a[0] - b[0], a[1] - b[1]); dart(a[0], a[1], Math.max(0.05, len / 150) * k, rot, wob); }
// ---------- llanos at night ----------
function llanos3(c, t, opt = {}) { FOG = { col: [16, 26, 44], near: 5, far: 90, max: 0.9 };
  nightSky3(c, t, { moon: opt.moon || [-0.5, 0.36, 0.8] });
  clouds3(c, t); bats(c, t);
  if (typeof groves3 === 'function') groves3(c, t, { hx: opt.hx ?? 22, hz: opt.hz ?? 95 }); else treeRing(c, 6, 150, 20);
  if (opt.details !== false) llanosDetails(c, t, opt);
  if (typeof foliage3 === 'function') { const clr = opt.clear || (opt.details !== false ? (x, z) => onPath(x, z, 1.3) : null), hx = opt.hx ?? 22, hz = opt.hz ?? 95;
    foliage3(c, t, { cell: 1.5, rad: 70, wind: opt.wind ?? 1, bend: opt.bend, minD: (opt.rad || 28) * 0.55, clear: (x, z) => (clr && clr(x, z)) || Math.hypot(x - hx, z - hz) < 9 }); }
  if (typeof PFX !== 'undefined') { particles(c, t, { seed: 91, rate: 6, life: [3, 6], pos: R => [c.x + (R() - 0.5) * 16, 0.3 + R() * 1.4, c.z + 3 + R() * 18], vel: R => [(R() - 0.5) * 0.3, (R() - 0.5) * 0.15, (R() - 0.5) * 0.3], turb: 0.35, size: [0.012, 0.02], col: '200,255,140', alpha: 0.9, add: true, glow: 7, shape: 'dot', flick: true, fade: [0.25, 0.35] });
    PFX.seeds(c, t, [c.x, 0, c.z + 6], { seed: 92, rate: 18 * (opt.wind ?? 1) }); }
  house3(c, opt.hx ?? 22, opt.hz ?? 95, t, { lit: opt.lit ?? 1 });
  fogBanks(c, t, { a: 0.22 });
  grass3(c, t, { n: opt.n || 6500, rad: opt.rad || 28, wind: opt.wind ?? 1, h: opt.gh || 0.8, cx: opt.gcx, cz: opt.gcz, bend: opt.bend, clear: opt.clear || (opt.details !== false ? (x, z) => onPath(x, z) : null) });
  if (opt.people) opt.people();
  dlFlush();
}
// ---------- porch (front of the farmhouse, close) ----------
function porch3(c, t, opt = {}) { FOG = { col: [12, 16, 26], near: 8, far: 60, max: 0.8 };
  nightSky3(c, t, { haze: 0.2 });
  const zf = 10, x0 = -4, x1 = 4, hh = 2.7;
  // ground + grass beyond
  grass3(c, t, { n: 900, rad: 18, cx: 0, cz: 2, clear: (x, z) => z > 7.6 });
  // front wall (adobe) with window and door
  if (!opt.noWall) dlAdd(depth(c, [0, 1.3, zf]) + 3, () => texPlane(c, [[x0, hh, zf], [x1, hh, zf], [x1, 0, zf], [x0, 0, zf]], TEX.adobe, '#5a4834', 10, 6, 1, 'rgba(30,20,10,0.35)'));
  const fl = 0.85 + 0.15 * Math.sin(t * 9) * Math.sin(t * 3.7);
  if (!opt.noWall) face(c, [[0.6, 1.0, zf - 0.02], [2.2, 1.0, zf - 0.02], [2.2, 2.1, zf - 0.02], [0.6, 2.1, zf - 0.02]], `rgb(255,${Math.round(170 + 30 * fl)},90)`, { raw: true, bias: 2.5, stroke: '#120c07', lw: 6 });
  if (!opt.noWall) for (const [a, b] of [[[1.4, 1.0], [1.4, 2.1]], [[0.6, 1.55], [2.2, 1.55]]]) { const A = [a[0], a[1], zf - 0.03], B = [b[0], b[1], zf - 0.03]; spr3(c, [1.4, 1.5, zf - 0.03], () => line3(c, A, B, '#120c07', 0.05), 2.4); }
  if (!opt.noWall) face(c, [[-2.8, 0.25, zf - 0.02], [-1.7, 0.25, zf - 0.02], [-1.7, 2.25, zf - 0.02], [-2.8, 2.25, zf - 0.02]], '#24190f', { bias: 2.5, stroke: '#0c0805', lw: 4 });
  // porch floor + roof + posts
  dlAdd(depth(c, [0, 0.25, 8.8]) + 4, () => texPlane(c, [[x0 - 0.5, 0.25, zf], [x1 + 0.5, 0.25, zf], [x1 + 0.5, 0.25, 7.6], [x0 - 0.5, 0.25, 7.6]], TEX.plank, '#3a2a1a', 10, 4, 1, 'rgba(20,10,5,0.3)'));
  box3(c, x0 - 0.5, 0, 7.5, x1 + 0.5, 0.25, 7.6, '#2a1e12', { bias: 3 });
  face(c, [[x0 - 0.6, hh + 0.1, 7.3], [x1 + 0.6, hh + 0.1, 7.3], [x1 + 0.6, hh + 0.4, zf], [x0 - 0.6, hh + 0.4, zf]], '#1c140c', { bias: 2 });
  for (const px of [-3.9, 3.75]) box3(c, px, 0.25, 7.6, px + 0.18, hh + 0.1, 7.78, '#24190f');
  porchDetails(c, t);
  // hanging lamp
  const sw = Math.sin(t * 1.5) * 0.06, lp = [0.0 + sw * 0.6, 2.05, 8.9];
  spr3(c, lp, (sx, sy, k) => { const m = k / 100; ctx.strokeStyle = '#111'; ctx.lineWidth = Math.max(1, 1.2 * m); ctx.beginPath(); ctx.moveTo(sx - sw * 40 * m, sy - 60 * m); ctx.lineTo(sx, sy - 18 * m); ctx.stroke(); ctx.fillStyle = '#ffcf7a'; ctx.beginPath(); ctx.ellipse(sx, sy, 9 * m, 13 * m, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#2b2b2b'; ctx.fillRect(sx - 11 * m, sy + 11 * m, 22 * m, 5 * m); ctx.fillRect(sx - 8 * m, sy - 18 * m, 16 * m, 4 * m); }, -0.5);
  if (opt.people) opt.people();
  dlFlush();
  glow3(c, lp, 5, '255,180,90', 0.38);
  const wq = P(c, [1.4, 1.5, zf - 0.1]); if (wq) glow3(c, [1.4, 1.2, zf - 0.3], 3.5, '255,170,80', 0.25 * fl);
}
// rocking chair sprite (side-ish), seat at world point
function chair3(c, x, z, rock) { spr3(c, [x, 0.25, z], (sx, sy, k) => { const m = k / 100; ctx.save(); ctx.translate(sx, sy); ctx.rotate(rock); ctx.strokeStyle = '#1a120b'; ctx.lineWidth = 5 * m; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-34 * m, 0); ctx.quadraticCurveTo(0, 12 * m, 40 * m, -3 * m); ctx.moveTo(-26 * m, 3 * m); ctx.lineTo(-24 * m, -100 * m); ctx.moveTo(26 * m, 3 * m); ctx.lineTo(26 * m, -44 * m); ctx.moveTo(-26 * m, -44 * m); ctx.lineTo(34 * m, -44 * m); ctx.moveTo(-25 * m, -70 * m); ctx.lineTo(-25 * m, -70 * m); ctx.stroke(); ctx.restore(); }, 0.3); }
// ---------- farmhouse interior ----------
const IR = { x0: -3, x1: 3, y1: 2.6, z0: -2, z1: 6 };
const flick = t => 0.85 + 0.1 * Math.sin(t * 11) * Math.sin(t * 4.3) + 0.05 * Math.sin(t * 23);
function interior3(c, t, opt = {}) { FOG = { col: [8, 6, 5], near: 3, far: 14, max: 0.6 };
  const f = flick(t) * (opt.fire ?? 1);
  const tint = a => `rgba(20,10,4,${a})`;
  texPlane(c, [[IR.x0, IR.y1, IR.z1], [IR.x1, IR.y1, IR.z1], [IR.x1, 0, IR.z1], [IR.x0, 0, IR.z1]], TEX.adobe, '#4a3a2a', 10, 6, 1, tint(0.45));
  texPlane(c, [[IR.x0, IR.y1, IR.z0], [IR.x0, IR.y1, IR.z1], [IR.x0, 0, IR.z1], [IR.x0, 0, IR.z0]], TEX.adobe, '#4a3a2a', 12, 6, 1, tint(0.35));
  texPlane(c, [[IR.x1, IR.y1, IR.z1], [IR.x1, IR.y1, IR.z0], [IR.x1, 0, IR.z0], [IR.x1, 0, IR.z1]], TEX.adobe, '#4a3a2a', 12, 6, 1, tint(0.5));
  poly3(c, [[IR.x0, IR.y1, IR.z0], [IR.x1, IR.y1, IR.z0], [IR.x1, IR.y1, IR.z1], [IR.x0, IR.y1, IR.z1]], '#120c08');
  for (let z = IR.z0; z < IR.z1; z += 1.2) line3(c, [IR.x0, IR.y1 - 0.05, z], [IR.x1, IR.y1 - 0.05, z], '#0a0604', 0.12);
  texPlane(c, [[IR.x0, 0, IR.z1], [IR.x1, 0, IR.z1], [IR.x1, 0, IR.z0], [IR.x0, 0, IR.z0]], TEX.plank, '#2a1d12', 8, 12, 1, tint(0.5));
  // shadow play panel on the right wall
  if (opt.panel) imgQuad(c, opt.panel, [[2.98, 2.5, 4.3], [2.98, 2.5, 1.2], [2.98, 0.3, 1.2], [2.98, 0.3, 4.3]], 10, 5);
  // door in the back wall
  const D = { x0: 0.9, x1: 2.0, y1: 2.15, z: 5.98 };
  const aj = opt.ajar || 0, dw = D.x1 - D.x0;
  if (aj > 0) { poly3(c, [[D.x0, D.y1, D.z + 0.01], [D.x1, D.y1, D.z + 0.01], [D.x1, 0, D.z + 0.01], [D.x0, 0, D.z + 0.01]], '#03050a'); poly3(c, [[D.x0 + 0.02, D.y1 - 0.05, D.z + 0.008], [D.x0 + 0.02 + dw * aj * 0.35, D.y1 - 0.05, D.z + 0.008], [D.x0 + 0.02 + dw * aj * 0.35, 0, D.z + 0.008], [D.x0 + 0.02, 0, D.z + 0.008]], '#16223a');
    poly3(c, [[D.x0, 0.001, D.z - 0.01], [D.x0 + dw * aj, 0.001, D.z - 0.01], [D.x0 + dw * aj * 1.6, 0.001, D.z - 1.6 * aj], [D.x0 - 0.1, 0.001, D.z - 1.6 * aj]], 'rgba(120,150,200,0.18)');
    const ex = D.x1, ez = D.z - Math.sin(aj * 1.4) * dw, ex0 = D.x1 - Math.cos(aj * 1.4) * dw; texPlane(c, [[ex0, D.y1, ez], [ex, D.y1, D.z], [ex, 0, D.z], [ex0, 0, ez]], TEX.wood, '#3a2a1a', 4, 6, 1, tint(0.45)); }
  else texPlane(c, [[D.x0, D.y1, D.z], [D.x1, D.y1, D.z], [D.x1, 0, D.z], [D.x0, 0, D.z]], TEX.wood, '#3a2a1a', 4, 6, 1, tint(0.35));
  for (const [a, b] of [[[D.x0, 0], [D.x0, D.y1]], [[D.x1, 0], [D.x1, D.y1]], [[D.x0, D.y1], [D.x1, D.y1]]]) line3(c, [a[0], a[1], 5.97], [b[0], b[1], 5.97], '#120c07', 0.07);
  if (!(opt.ajar > 0)) line3(c, [D.x0 - 0.1, 1.15, 5.95], [D.x1 + 0.1, 1.15, 5.95], '#5a4026', 0.1);
  else { const a2 = opt.ajar * 1.4, ex0 = D.x1 - Math.cos(a2) * (D.x1 - D.x0), ez0 = D.z - Math.sin(a2) * (D.x1 - D.x0); line3(c, [ex0 + 0.02, 1.15, ez0 + 0.02], [D.x1, 1.15, D.z - 0.03], '#5a4026', 0.08); }
  if (!(opt.ajar > 0)) line3(c, [D.x0 + 0.12, 1.0, 5.96], [D.x0 + 0.12, 1.0, 5.96], '#9a8a5a', 0.05);
  // the gap under the door: moonlight, maybe two feet
  const gap = [[D.x0 + 0.03, 0.07, 5.97], [D.x1 - 0.03, 0.07, 5.97], [D.x1 - 0.03, 0, 5.97], [D.x0 + 0.03, 0, 5.97]]; poly3(c, gap, opt.gap || '#6f86a6');
  if (opt.feet) for (const fx of [1.15, 1.55]) poly3(c, [[fx, 0.071, 5.965], [fx + 0.2, 0.071, 5.965], [fx + 0.16, 0, 5.965], [fx, 0, 5.965]], `rgba(0,0,0,${opt.feet})`);
  // fireplace on the left back
  box3(c, -3, 0, 3.6, -2.2, 1.3, 5.4, { side: '#3d3229', top: '#4a3d31', right: '#2e251d' });
  box3(c, -3, 1.3, 3.8, -2.5, 2.6, 5.2, { side: '#352b22' });
  const fp = [-2.18, 0.05, 4.5];
  spr3(c, fp, (sx, sy, k) => { const m = k / 100; ctx.fillStyle = '#0d0907'; ctx.beginPath(); ctx.ellipse(sx, sy - 40 * m, 30 * m, 44 * m, 0, Math.PI, 0); ctx.rect(sx - 30 * m, sy - 40 * m, 60 * m, 40 * m); ctx.fill();
    for (let i = 0; i < 6; i++) { const x = sx + (i - 2.5) * 8 * m, h = (34 + 22 * Math.sin(t * 7 + i * 1.7)) * f * m; ctx.fillStyle = i % 2 ? '#ff8a2a' : '#ffc14a'; ctx.beginPath(); ctx.moveTo(x - 7 * m, sy); ctx.quadraticCurveTo(x - 5 * m, sy - h * 0.6, x + Math.sin(t * 9 + i) * 3 * m, sy - h); ctx.quadraticCurveTo(x + 5 * m, sy - h * 0.6, x + 7 * m, sy); ctx.fill(); }
    ctx.fillStyle = '#2a1a10'; ctx.fillRect(sx - 26 * m, sy - 5 * m, 52 * m, 5 * m); }, -0.9);
  interiorDetails(c, t, opt);
  if (opt.people) opt.people();
  dlFlush();
  glow3(c, [-2.0, 0.6, 4.5], 7 * f, '255,140,50', 0.5 * f);
  const v = ctx.createRadialGradient(W / 2, H / 2, 400, W / 2, H / 2, 1300); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.55)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
}
// ================= DETAILS =================
// llanos: fence line toward the farmhouse, dirt path, fireflies, low clouds, skull on a post
function pathGround(c, pts, w, col) { // flat strip on the ground
  const L = [], Rr = []; for (let i = 0; i < pts.length; i++) { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1, nx = -dz / l * w / 2, nz = dx / l * w / 2; L.push([pts[i][0] + nx, 0.005, pts[i][1] + nz]); Rr.push([pts[i][0] - nx, 0.005, pts[i][1] - nz]); }
  for (let i = 0; i < pts.length - 1; i++) { const q = [L[i], L[i + 1], Rr[i + 1], Rr[i]], d = depth(c, [(L[i][0] + Rr[i + 1][0]) / 2, 0, (L[i][2] + Rr[i + 1][2]) / 2]); poly3(c, q, fogC(col, d, 1)); } }
function fence3(c, x0, z0, x1, z1, gap = 3, opt = {}) { const n = Math.round(Math.hypot(x1 - x0, z1 - z0) / gap), R = rng(opt.seed || 31); let prev = null;
  for (let i = 0; i <= n; i++) { const u = i / n, x = lerp(x0, x1, u), z = lerp(z0, z1, u), h = 1.15 + (R() - 0.5) * 0.15, tilt = (R() - 0.5) * 0.08; const top = [x + tilt, h, z];
    box3(c, x - 0.06, 0, z - 0.06, x + 0.06, h, z + 0.06, { side: '#3a2c1e', top: '#4a3a28' });
    if (prev) { const a = prev, b = top, d = depth(c, [(a[0] + b[0]) / 2, 0.8, (a[2] + b[2]) / 2]); for (const yy of [0.55, 0.95]) dlAdd(d + 0.01, () => line3(c, [a[0], yy, a[2]], [b[0], yy, b[2]], fogC('#6a6458', d), 0.012)); }
    prev = top; } }
function fireflies(c, t, cx, cz, n = 36, seed = 41) { const R = rng(seed); for (let i = 0; i < n; i++) { const x = cx + (R() - 0.5) * 22, z = cz + R() * 24, y = 0.4 + R() * 1.4, ph = R() * 7, sp = 0.4 + R() * 0.6;
  const p = [x + Math.sin(t * sp + ph) * 0.6, y + Math.sin(t * 1.3 * sp + ph * 2) * 0.25, z + Math.cos(t * sp * 0.8 + ph) * 0.6], bl = Math.max(0, Math.sin(t * 2.2 + ph * 3));
  if (bl < 0.05) continue; spr3(c, p, (sx, sy, k) => { const r = Math.max(2, 0.05 * k); const g = ctx.createRadialGradient(sx, sy, 0, sx, sy, r * 4); g.addColorStop(0, `rgba(230,255,150,${0.9 * bl})`); g.addColorStop(0.3, `rgba(190,255,120,${0.35 * bl})`); g.addColorStop(1, 'rgba(190,255,120,0)'); ctx.fillStyle = g; ctx.fillRect(sx - r * 4, sy - r * 4, r * 8, r * 8); }, -0.2); } }
function clouds3(c, t) { const R = rng(19); for (let i = 0; i < 14; i++) { const az = -1.4 + R() * 2.8 + t * 0.004, el = 0.1 + R() * 0.32, dir = [Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)], p = P(c, [c.x + dir[0] * 3000, c.y + dir[1] * 3000, c.z + dir[2] * 3000]); if (!p) continue;
  const s = 260 + R() * 260; ctx.fillStyle = `rgba(30,40,62,${0.55 + 0.3 * R()})`; for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.ellipse(p[0] + (k - 2) * s * 0.42, p[1] + Math.sin(k * 2.1) * s * 0.05, s * 0.4, s * 0.09, 0, 0, 7); ctx.fill(); }
  ctx.strokeStyle = 'rgba(190,205,235,0.25)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(p[0], p[1] - s * 0.05, s * 0.9, s * 0.07, 0, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); } }
function skull3(c, p, s = 1) { spr3(c, p, (sx, sy, k) => { const m = k / 100 * s; ctx.fillStyle = '#d9d1bd'; ctx.strokeStyle = '#1a140e'; ctx.lineWidth = Math.max(1, 1.2 * m);
  ctx.beginPath(); ctx.moveTo(sx - 8 * m, sy - 6 * m); ctx.quadraticCurveTo(sx - 26 * m, sy - 20 * m, sx - 30 * m, sy - 6 * m); ctx.quadraticCurveTo(sx - 22 * m, sy - 10 * m, sx - 8 * m, sy - 2 * m); ctx.moveTo(sx + 8 * m, sy - 6 * m); ctx.quadraticCurveTo(sx + 26 * m, sy - 20 * m, sx + 30 * m, sy - 6 * m); ctx.quadraticCurveTo(sx + 22 * m, sy - 10 * m, sx + 8 * m, sy - 2 * m); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(sx - 10 * m, sy - 8 * m); ctx.lineTo(sx + 10 * m, sy - 8 * m); ctx.lineTo(sx + 5 * m, sy + 14 * m); ctx.lineTo(sx - 5 * m, sy + 14 * m); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#1a140e'; ctx.beginPath(); ctx.arc(sx - 4 * m, sy - 2 * m, 2.4 * m, 0, 7); ctx.arc(sx + 4 * m, sy - 2 * m, 2.4 * m, 0, 7); ctx.fill(); }); }
function termite3(c, x, z, h = 0.9) { spr3(c, [x, 0, z], (sx, sy, k) => { const m = k * h; ctx.fillStyle = fogC('#4a3a2a', depth(c, [x, 0, z])); ctx.beginPath(); ctx.moveTo(sx - 0.45 * m, sy); ctx.quadraticCurveTo(sx - 0.35 * m, sy - 0.7 * m, sx - 0.08 * m, sy - m); ctx.quadraticCurveTo(sx + 0.1 * m, sy - 1.05 * m, sx + 0.12 * m, sy - 0.8 * m); ctx.quadraticCurveTo(sx + 0.4 * m, sy - 0.5 * m, sx + 0.5 * m, sy); ctx.closePath(); ctx.fill(); }); }
function bats(c, t) { for (let i = 0; i < 3; i++) { const u = ((t * 0.07 + i * 0.33) % 1), az = lerp(-1.0, 0.6, u), el = 0.3 + 0.08 * Math.sin(u * 9 + i), p = P(c, [c.x + Math.sin(az) * 500, c.y + el * 500, c.z + Math.cos(az) * 500]); if (!p) continue; const f = Math.sin(t * 22 + i) * 6; ctx.strokeStyle = '#05070c'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(p[0] - 12, p[1] - f); ctx.quadraticCurveTo(p[0] - 5, p[1] - 2, p[0], p[1]); ctx.quadraticCurveTo(p[0] + 5, p[1] - 2, p[0] + 12, p[1] - f); ctx.stroke(); } }
const PATH = [[-1.2, -12], [-0.6, -4], [0.2, 6], [1.8, 20], [3.4, 36], [5.2, 50], [5.9, 58]];
function pathX(z) { for (let i = 0; i < PATH.length - 1; i++) { const a = PATH[i], b = PATH[i + 1]; if (z >= a[1] && z <= b[1]) return lerp(a[0], b[0], (z - a[1]) / (b[1] - a[1])); } return 99; }
const onPath = (x, z, w = 0.7) => Math.abs(x - pathX(z)) < w;
function llanosDetails(c, t, opt = {}) {
  pathGround(c, PATH, 2.0, '#2e2c20'); pathGround(c, PATH, 1.4, '#514a3a'); pathGround(c, PATH, 0.45, '#5e5644');
  for (const o of [-0.32, 0.32]) pathGround(c, PATH.map(p => [p[0] + o, p[1]]), 0.14, '#433e30');
  { const R = rng(91); for (let i = 0; i < 80; i++) { const z = c.z - 2 + R() * 26, x = pathX(z) + (R() - 0.5) * 1.3, s = 0.03 + R() * 0.05; if (depth(c, [x, 0, z]) < 1.2) continue; spr3(c, [x, 0.01, z], (sx, sy, k) => { ctx.fillStyle = fogC('#736b5a', depth(c, [x, 0, z])); ctx.beginPath(); ctx.ellipse(sx, sy, s * k, s * k * 0.45, 0, 0, 7); ctx.fill(); }, 0.5); } }
  fence3(c, -3.2, -4, -0.6, 58, 3.2);
  skull3(c, [-3.2 + 2.6 * (3 / 19.4), 1.32, -4 + 62 * (3 / 19.4)], 1.1);
  for (const [x, z, h] of [[6, 14, 0.9], [-9, 22, 1.3], [12, 35, 1.1], [-14, 48, 1.6], [3.5, 9, 0.6]]) termite3(c, x, z, h);
  fireflies(c, t, c.x, c.z + 2);
}
// porch details: gourds, skull over the door, clay pots, broom, saddle on the rail
function curve3(c, a, b, sag, col, wM, n = 12) { let last = null; for (let i = 0; i <= n; i++) { const u = i / n, p = [lerp(a[0], b[0], u), lerp(a[1], b[1], u) - sag * Math.sin(u * Math.PI), lerp(a[2], b[2], u)]; if (last) line3(c, last, p, col, wM); last = p; } }
function porchDetails(c, t) {
  const sw = Math.sin(t * 0.9) * 0.04;
  for (const [x, y, r] of [[-3.2, 2.3, 0.13], [-3.5, 2.15, 0.1], [2.7, 2.35, 0.12]]) spr3(c, [x, y, 8.0], (sx, sy, k) => { const m = r * k; ctx.strokeStyle = '#111'; ctx.lineWidth = Math.max(1, 0.01 * k); ctx.beginPath(); ctx.moveTo(sx, sy - 2.6 * m); ctx.lineTo(sx, sy - m); ctx.stroke(); ctx.fillStyle = '#b08a4a'; ctx.beginPath(); ctx.ellipse(sx, sy, m * 0.9, m, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(sx, sy - m * 0.9, m * 0.45, m * 0.5, 0, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.beginPath(); ctx.ellipse(sx + m * 0.3, sy + m * 0.1, m * 0.5, m * 0.8, 0, 0, 7); ctx.fill(); }, -0.3);
  skull3(c, [-2.25, 2.48, 9.97], 1.5);
  for (const [x, z, r, col] of [[2.75, 9.6, 0.22, '#8a4a2a'], [3.2, 9.5, 0.17, '#7a4024'], [-3.4, 9.6, 0.2, '#8a4a2a']]) spr3(c, [x, 0.25, z], (sx, sy, k) => { const m = r * k; ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(sx - m * 0.5, sy); ctx.quadraticCurveTo(sx - m * 1.1, sy - m * 0.9, sx - m * 0.4, sy - m * 1.5); ctx.lineTo(sx + m * 0.4, sy - m * 1.5); ctx.quadraticCurveTo(sx + m * 1.1, sy - m * 0.9, sx + m * 0.5, sy); ctx.closePath(); ctx.fill(); ctx.fillStyle = 'rgba(255,200,150,0.15)'; ctx.fillRect(sx - m * 0.6, sy - m * 1.2, m * 0.2, m * 0.6); ctx.fillStyle = '#3a1c10'; ctx.fillRect(sx - m * 0.45, sy - m * 1.6, m * 0.9, m * 0.15); });
  spr3(c, [3.45, 0.25, 9.85], (sx, sy, k) => { const m = k / 100; ctx.strokeStyle = '#6a4a2a'; ctx.lineWidth = Math.max(1, 3 * m); ctx.beginPath(); ctx.moveTo(sx, sy - 150 * m); ctx.lineTo(sx + 10 * m, sy - 30 * m); ctx.stroke(); ctx.fillStyle = '#b8964a'; ctx.beginPath(); ctx.moveTo(sx + 4 * m, sy - 34 * m); ctx.lineTo(sx + 22 * m, sy); ctx.lineTo(sx - 4 * m, sy); ctx.closePath(); ctx.fill(); });
  // rail along the porch front with a saddle
  for (const z of [7.62]) { box3(c, -3.9, 0.95, z - 0.04, -2.2, 1.02, z + 0.04, '#2a1e12'); box3(c, 2.0, 0.95, z - 0.04, 3.75, 1.02, z + 0.04, '#2a1e12'); for (const x of [-3.2, -2.5, 2.6, 3.2]) box3(c, x - 0.03, 0.25, z - 0.03, x + 0.03, 0.95, z + 0.03, '#2a1e12'); }
  spr3(c, [2.9, 1.02, 7.6], (sx, sy, k) => { const m = k / 100; ctx.fillStyle = '#5a3218'; ctx.beginPath(); ctx.moveTo(sx - 30 * m, sy); ctx.quadraticCurveTo(sx - 26 * m, sy - 22 * m, sx - 6 * m, sy - 18 * m); ctx.quadraticCurveTo(sx + 10 * m, sy - 12 * m, sx + 22 * m, sy - 26 * m); ctx.quadraticCurveTo(sx + 30 * m, sy - 10 * m, sx + 30 * m, sy); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#3a1e0c'; ctx.fillRect(sx - 30 * m, sy, 60 * m, 30 * m); }, -0.1);
}
// interior details: shelf with pots + candles, cross, chili strings, firewood, chair
function interiorDetails(c, t, opt = {}) {
  const z = 5.97; box3(c, -1.9, 1.55, 5.75, -0.2, 1.6, 5.98, '#2a1d12');
  for (const [x, h, col] of [[-1.75, 0.2, '#8a4a2a'], [-1.5, 0.28, '#6a5a3a'], [-1.2, 0.16, '#a06030'], [-0.6, 0.22, '#7a4024']]) spr3(c, [x, 1.6, 5.86], (sx, sy, k) => { const m = h * k; ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(sx - m * 0.3, sy); ctx.quadraticCurveTo(sx - m * 0.6, sy - m * 0.5, sx - m * 0.25, sy - m); ctx.lineTo(sx + m * 0.25, sy - m); ctx.quadraticCurveTo(sx + m * 0.6, sy - m * 0.5, sx + m * 0.3, sy); ctx.closePath(); ctx.fill(); }, -0.1);
  for (const x of [-0.95, -0.35]) { spr3(c, [x, 1.6, 5.86], (sx, sy, k) => { const m = k / 100; ctx.fillStyle = '#e8dcc0'; ctx.fillRect(sx - 2.5 * m, sy - 16 * m, 5 * m, 16 * m); const f = 0.8 + 0.2 * Math.sin(t * 13 + x * 9); ctx.fillStyle = '#ffd27a'; ctx.beginPath(); ctx.ellipse(sx, sy - 20 * m, 2.4 * m * f, 5 * m * f, 0, 0, 7); ctx.fill(); }, -0.12); }
  // cross on the back wall
  line3(c, [-1.05, 1.95, z], [-1.05, 2.4, z], '#2a1a0e', 0.04); line3(c, [-1.22, 2.25, z], [-0.88, 2.25, z], '#2a1a0e', 0.04);
  // chili strings on the chimney
  for (const zz of [3.95, 5.05]) spr3(c, [-2.48, 2.2, zz], (sx, sy, k) => { const m = k / 100; ctx.strokeStyle = '#3a2a14'; ctx.lineWidth = Math.max(1, m); ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx, sy + 60 * m); ctx.stroke(); for (let i = 0; i < 7; i++) { ctx.fillStyle = i % 3 ? '#b8201a' : '#d83a20'; ctx.beginPath(); ctx.ellipse(sx + (i % 2 ? 3 : -3) * m, sy + (6 + i * 8) * m, 2.5 * m, 6 * m, i % 2 ? 0.4 : -0.4, 0, 7); ctx.fill(); } }, -0.2);
  // firewood stack
  for (let i = 0; i < 9; i++) { const r = i < 4 ? 0 : i < 7 ? 1 : 2, x = -2.15 + (i - [0, 4, 7][r]) * 0.16 + r * 0.08; spr3(c, [x, 0.07 + r * 0.13, 3.35], (sx, sy, k) => { const m = 0.075 * k; ctx.fillStyle = '#6a4a2a'; ctx.strokeStyle = '#2a1a0e'; ctx.lineWidth = Math.max(1, m * 0.15); ctx.beginPath(); ctx.arc(sx, sy, m, 0, 7); ctx.fill(); ctx.stroke(); ctx.strokeStyle = 'rgba(40,20,10,0.5)'; ctx.beginPath(); ctx.arc(sx, sy, m * 0.5, 0, 7); ctx.stroke(); }); }
  // hanging herbs, gourds and garlic from the ceiling beams
  const HR = rng(61); for (let i = 0; i < 14; i++) { const x = -2.6 + HR() * 5.2, z = 0.4 + HR() * 5.2, len = 0.25 + HR() * 0.35, kind = Math.floor(HR() * 3);
    if (depth(c, [x, 2.6 - len, z]) < 2.6) continue;
    spr3(c, [x, 2.6 - len, z], (sx, sy, k) => { const m = k / 100, top = P(c, [x, 2.6, z]); if (!top) return; ctx.strokeStyle = '#1a120a'; ctx.lineWidth = Math.max(1, m); ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.lineTo(sx, sy); ctx.stroke();
      if (kind === 0) { ctx.fillStyle = '#5a6a3a'; for (let j = 0; j < 6; j++) { ctx.beginPath(); ctx.ellipse(sx + (j - 2.5) * 2.4 * m, sy + 8 * m, 2 * m, 9 * m, (j - 2.5) * 0.18, 0, 7); ctx.fill(); } }
      else if (kind === 1) { ctx.fillStyle = '#b08a4a'; ctx.beginPath(); ctx.ellipse(sx, sy + 10 * m, 9 * m, 11 * m, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(sx, sy + 1 * m, 4 * m, 5 * m, 0, 0, 7); ctx.fill(); }
      else { ctx.fillStyle = '#e8dcc0'; for (let j = 0; j < 4; j++) { ctx.beginPath(); ctx.arc(sx + (j % 2 ? 4 : -4) * m, sy + (4 + j * 7) * m, 4.5 * m, 0, 7); ctx.fill(); } } }, -0.4); }
  // woven mat on the floor + clay water bowl near the door
  poly3(c, [[-1.2, 0.004, 4.6], [1.9, 0.004, 4.6], [1.9, 0.004, 5.8], [-1.2, 0.004, 5.8]], '#6a3a1e'); for (let i = 0; i < 6; i++) { const zz = 4.7 + i * 0.18; poly3(c, [[-1.1, 0.006, zz], [1.8, 0.006, zz], [1.8, 0.006, zz + 0.07], [-1.1, 0.006, zz + 0.07]], i % 2 ? '#c8902e' : '#2e5a6a'); }
  poly3(c, [[-2.4, 0.004, 1.2], [0.2, 0.004, 1.2], [0.2, 0.004, 4.2], [-2.4, 0.004, 4.2]], '#5a2e1a'); for (let i = 0; i < 5; i++) { const xx = -2.3 + i * 0.5; poly3(c, [[xx, 0.006, 1.3], [xx + 0.18, 0.006, 1.3], [xx + 0.18, 0.006, 4.1], [xx, 0.006, 4.1]], i % 2 ? '#a8702a' : '#7a3a20'); }
  spr3(c, [0.35, 0, 5.2], (sx, sy, k) => { const m = k / 100; ctx.fillStyle = '#8a4a2a'; ctx.beginPath(); ctx.ellipse(sx, sy - 4 * m, 14 * m, 6 * m, 0, 0, Math.PI); ctx.lineTo(sx - 14 * m, sy - 4 * m); ctx.fill(); ctx.fillStyle = '#3a5a7a'; ctx.beginPath(); ctx.ellipse(sx, sy - 4 * m, 12 * m, 4 * m, 0, 0, 7); ctx.fill(); });
  // a wooden chair against the left wall
  box3(c, -2.9, 0.42, 1.6, -2.45, 0.47, 2.05, '#3a2818'); for (const [x, zz] of [[-2.88, 1.62], [-2.48, 1.62], [-2.88, 2.02], [-2.48, 2.02]]) box3(c, x, 0, zz, x + 0.04, 0.42, zz + 0.04, '#2a1d12'); box3(c, -2.92, 0.47, 1.6, -2.88, 1.0, 2.05, '#3a2818');
  // hanging lantern from the beam
  if (!opt.noLantern) spr3(c, [0.4, 2.15, 3.0], (sx, sy, k) => { const m = k / 100; ctx.strokeStyle = '#111'; ctx.lineWidth = Math.max(1, m); ctx.beginPath(); ctx.moveTo(sx, sy - 40 * m); ctx.lineTo(sx, sy - 10 * m); ctx.stroke(); ctx.fillStyle = '#3a3020'; ctx.fillRect(sx - 7 * m, sy - 10 * m, 14 * m, 22 * m); ctx.fillStyle = '#ffbf6a'; ctx.fillRect(sx - 5 * m, sy - 7 * m, 10 * m, 16 * m); }, -0.3);
}
// bedroom details: rug, bookshelf, posters, clock, plant, slippers, clothes
const POSTER = offCanvas(300, 420, (w, h) => { ctx.fillStyle = '#20263a'; ctx.fillRect(0, 0, w, h); ctx.fillStyle = '#c94a3a'; ctx.beginPath(); ctx.arc(150, 170, 90, 0, 7); ctx.fill(); ctx.fillStyle = '#f2e6c8'; ctx.font = '900 46px Anton'; ctx.textAlign = 'center'; ctx.fillText('EXPLORE', 150, 330); ctx.font = '700 22px Inter'; ctx.fillText('THE WORLD', 150, 370); ctx.strokeStyle = '#f2e6c8'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(60, 220); ctx.lineTo(240, 220); ctx.stroke(); });
const POSTER2 = offCanvas(300, 420, (w, h) => { ctx.fillStyle = '#e7dcc2'; ctx.fillRect(0, 0, w, h); ctx.fillStyle = '#2a3a5a'; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(30 + i * 50, 300); ctx.lineTo(55 + i * 50, 140 + (i % 2) * 40); ctx.lineTo(80 + i * 50, 300); ctx.fill(); } ctx.fillStyle = '#2a3a5a'; ctx.font = '900 40px Anton'; ctx.textAlign = 'center'; ctx.fillText('PEAKS', 150, 370); });
function bedroomDetails(c, t, day) {
  poly3(c, [[-0.6, 0.004, 1.4], [1.6, 0.004, 1.4], [1.6, 0.004, 3.8], [-0.6, 0.004, 3.8]], day ? '#8a3a3a' : '#3a1a22'); poly3(c, [[-0.45, 0.006, 1.55], [1.45, 0.006, 1.55], [1.45, 0.006, 3.65], [-0.45, 0.006, 3.65]], day ? '#b89a5a' : '#4a3a26'); poly3(c, [[-0.3, 0.008, 1.7], [1.3, 0.008, 1.7], [1.3, 0.008, 3.5], [-0.3, 0.008, 3.5]], day ? '#8a3a3a' : '#3a1a22');
  // bookshelf on the right wall
  box3(c, 2.25, 0, 2.2, 2.6, 1.9, 3.6, { side: '#4a301c', left: '#3a2414', top: '#5a3a22' });
  const R = rng(51); for (let s = 0; s < 4; s++) { let z = 2.28; while (z < 3.5) { const bw = 0.04 + R() * 0.05, bh = 0.22 + R() * 0.12, col = ['#a8402e', '#2e5a8a', '#c8a040', '#3a7a4a', '#7a3a7a', '#e0d8c0'][Math.floor(R() * 6)]; const z0 = z, y0 = 0.1 + s * 0.45; face(c, [[2.24, y0, z0], [2.24, y0, z0 + bw], [2.24, y0 + bh, z0 + bw], [2.24, y0 + bh, z0]], col, { bias: -0.05 }); z += bw + 0.005; } }
  // posters on the left wall above the bed
  imgQuad(c, POSTER, [[-2.59, 2.35, 2.3], [-2.59, 2.35, 2.9], [-2.59, 1.5, 2.9], [-2.59, 1.5, 2.3]], 3, 4);
  imgQuad(c, POSTER2, [[-2.59, 2.35, 3.15], [-2.59, 2.35, 3.75], [-2.59, 1.5, 3.75], [-2.59, 1.5, 3.15]], 3, 4);
  // clock on the back wall between map and window
  spr3(c, [0.72, 2.35, 5.17], (sx, sy, k) => { const m = k / 100; ctx.fillStyle = '#f2ead6'; ctx.strokeStyle = '#2a1a0e'; ctx.lineWidth = Math.max(1, 1.6 * m); ctx.beginPath(); ctx.arc(sx, sy, 11 * m, 0, 7); ctx.fill(); ctx.stroke(); const a = (day ? 7.2 : 0.4) / 12 * Math.PI * 2, b = ((t * 0.2) % 1) * Math.PI * 2; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + Math.sin(a) * 6 * m, sy - Math.cos(a) * 6 * m); ctx.moveTo(sx, sy); ctx.lineTo(sx + Math.sin(b) * 9 * m, sy - Math.cos(b) * 9 * m); ctx.stroke(); }, 0.05);
  // plant in the corner
  spr3(c, [2.3, 0, 4.85], (sx, sy, k) => { const m = k / 100; ctx.fillStyle = '#8a4a2a'; ctx.beginPath(); ctx.moveTo(sx - 14 * m, sy - 26 * m); ctx.lineTo(sx + 14 * m, sy - 26 * m); ctx.lineTo(sx + 10 * m, sy); ctx.lineTo(sx - 10 * m, sy); ctx.closePath(); ctx.fill(); ctx.strokeStyle = day ? '#4a7a3a' : '#1e3a24'; ctx.lineWidth = Math.max(2, 5 * m); ctx.lineCap = 'round'; for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * 0.32; ctx.beginPath(); ctx.moveTo(sx, sy - 26 * m); ctx.quadraticCurveTo(sx + Math.cos(a) * 30 * m, sy - 26 * m + Math.sin(a) * 50 * m, sx + Math.cos(a) * 46 * m, sy - 30 * m + Math.sin(a) * 64 * m); ctx.stroke(); } });
  // slippers + clothes on a chair
  for (const dz of [0, 0.14]) spr3(c, [-0.7, 0.01, 2.2 + dz], (sx, sy, k) => { const m = k / 100; ctx.fillStyle = '#c94a3a'; ctx.beginPath(); ctx.ellipse(sx, sy, 6 * m, 2.5 * m, 0, 0, 7); ctx.fill(); });
  box3(c, 1.5, 0.42, 4.35, 1.95, 0.47, 4.8, '#4a301c'); for (const [x, zz] of [[1.5, 4.35], [1.91, 4.35], [1.5, 4.76], [1.91, 4.76]]) box3(c, x, 0, zz, x + 0.04, 0.42, zz + 0.04, '#3a2414'); box3(c, 1.5, 0.47, 4.76, 1.95, 0.95, 4.8, '#4a301c');
  spr3(c, [1.72, 0.47, 4.55], (sx, sy, k) => { const m = k / 100; ctx.fillStyle = day ? '#3a6a9a' : '#1e2e4a'; ctx.beginPath(); ctx.moveTo(sx - 22 * m, sy); ctx.quadraticCurveTo(sx - 10 * m, sy - 10 * m, sx + 6 * m, sy - 6 * m); ctx.lineTo(sx + 20 * m, sy + 18 * m); ctx.lineTo(sx + 12 * m, sy + 20 * m); ctx.lineTo(sx, sy + 2 * m); ctx.closePath(); ctx.fill(); }, -0.1);
}

// ---------- furniture ----------
function chairW(c, x, z, back, opt = {}) { const w = opt.w || 0.46, sh = opt.h || 0.45, x0 = x - w / 2, x1 = x + w / 2, z0 = z - w / 2, z1 = z + w / 2, col = opt.col || '#4a3220', dk = '#24170d';
  for (const [lx, lz] of [[x0, z0], [x1 - 0.05, z0], [x0, z1 - 0.05], [x1 - 0.05, z1 - 0.05]]) box3(c, lx, 0, lz, lx + 0.05, sh, lz + 0.05, dk);
  box3(c, x0 - 0.02, sh, z0 - 0.02, x1 + 0.02, sh + 0.05, z1 + 0.02, { top: '#6a4a2c', side: col });
  const bh = opt.bh || 1.0; let posts;
  if (back === 'z+') posts = [[x0, z1 - 0.05], [x1 - 0.05, z1 - 0.05]]; else if (back === 'z-') posts = [[x0, z0], [x1 - 0.05, z0]]; else if (back === 'x+') posts = [[x1 - 0.05, z0], [x1 - 0.05, z1 - 0.05]]; else posts = [[x0, z0], [x0, z1 - 0.05]];
  for (const [px, pz] of posts) box3(c, px, sh, pz, px + 0.05, bh, pz + 0.05, dk);
  const [a, b] = posts; for (const yy of [bh - 0.12, bh - 0.3]) box3(c, Math.min(a[0], b[0]), yy, Math.min(a[1], b[1]), Math.max(a[0], b[0]) + 0.05, yy + 0.08, Math.max(a[1], b[1]) + 0.05, { top: '#6a4a2c', side: col }); }
function table3(c, x, z, w, d, h, t, opt = {}) { const x0 = x - w / 2, x1 = x + w / 2, z0 = z - d / 2, z1 = z + d / 2, dk = '#24170d';
  for (const [lx, lz] of [[x0 + 0.04, z0 + 0.04], [x1 - 0.1, z0 + 0.04], [x0 + 0.04, z1 - 0.1], [x1 - 0.1, z1 - 0.1]]) box3(c, lx, 0, lz, lx + 0.06, h - 0.05, lz + 0.06, dk);
  box3(c, x0, h - 0.06, z0, x1, h, z1, { top: '#5e4128', side: '#3a2716' });
  const items = opt.items || [];
  for (const it of items) { const p = [x + it[1], h, z + it[2]];
    spr3(c, p, (sx, sy, k) => { const m = k / 100;
      if (it[0] === 'candle') { ctx.fillStyle = '#e8dcc0'; ctx.fillRect(sx - 3 * m, sy - 18 * m, 6 * m, 18 * m); const f = 0.8 + 0.2 * Math.sin(t * 13 + p[0] * 9); const g = ctx.createRadialGradient(sx, sy - 24 * m, 0, sx, sy - 24 * m, 60 * m); g.addColorStop(0, 'rgba(255,190,90,0.35)'); g.addColorStop(1, 'rgba(255,190,90,0)'); ctx.fillStyle = g; ctx.fillRect(sx - 60 * m, sy - 84 * m, 120 * m, 120 * m); ctx.fillStyle = '#ffd27a'; ctx.beginPath(); ctx.ellipse(sx, sy - 24 * m, 2.8 * m * f, 6 * m * f, 0, 0, 7); ctx.fill(); }
      else if (it[0] === 'cup') { ctx.fillStyle = '#8a4a2a'; ctx.strokeStyle = '#2a140a'; ctx.lineWidth = Math.max(1, m); ctx.beginPath(); ctx.moveTo(sx - 6 * m, sy - 12 * m); ctx.lineTo(sx + 6 * m, sy - 12 * m); ctx.lineTo(sx + 5 * m, sy); ctx.lineTo(sx - 5 * m, sy); ctx.closePath(); ctx.fill(); ctx.stroke(); }
      else if (it[0] === 'plate') { ctx.fillStyle = '#c8b898'; ctx.beginPath(); ctx.ellipse(sx, sy - 2 * m, 13 * m, 4 * m, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#d8b060'; ctx.beginPath(); ctx.ellipse(sx - 3 * m, sy - 4 * m, 6 * m, 2.5 * m, 0, 0, 7); ctx.ellipse(sx + 4 * m, sy - 4.5 * m, 6 * m, 2.5 * m, 0, 0, 7); ctx.fill(); }
      else if (it[0] === 'bottle') { ctx.fillStyle = '#2a4a30'; ctx.fillRect(sx - 4 * m, sy - 20 * m, 8 * m, 20 * m); ctx.fillRect(sx - 1.6 * m, sy - 28 * m, 3.2 * m, 9 * m); }
      else if (it[0] === 'rosary') { ctx.strokeStyle = '#a8906a'; ctx.lineWidth = Math.max(1, 1.2 * m); ctx.beginPath(); ctx.ellipse(sx, sy - 1 * m, 9 * m, 3 * m, 0, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(sx + 8 * m, sy); ctx.lineTo(sx + 14 * m, sy + 1 * m); ctx.stroke(); }
    }, -0.02); } }

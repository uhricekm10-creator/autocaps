// ===== NIGHTMARE 3D kit: depth-sorted world, textured quads, 3D grass, fog =====
// world units = metres, y up. Characters are chibi billboards placed in the world.
const MPX_M = 1.95 / 370, SMPX = 3.3 / 1240, DMPX = 0.6 / 120;
let FOG = { col: [14, 22, 40], near: 6, far: 60, max: 0.85 };
function fogK(d) { return clamp((d - FOG.near) / (FOG.far - FOG.near)) * FOG.max; }
function hex(c) { if (Array.isArray(c)) return c; if (c.length === 4) c = '#' + c[1] + c[1] + c[2] + c[2] + c[3] + c[3]; return [1, 3, 5].map(i => parseInt(c.substr(i, 2), 16)); }
function fogC(c, d, lit = 1) { const a = hex(c), k = fogK(d); return `rgb(${a.map((v, i) => Math.round(lerp(v * lit, FOG.col[i], k))).join(',')})`; }
// off-screen canvases for textures
function offCanvas(w, h, draw) { const cv2 = document.createElement('canvas'); cv2.width = w; cv2.height = h; const sv = ctx; ctx = cv2.getContext('2d'); try { draw(w, h); } finally { ctx = sv; } return cv2; }
// draw image onto a 3D quad (corners TL, TR, BR, BL) by triangle subdivision
function imgQuad(c, img, q, nx = 10, ny = 6, alpha = 1, iw, ih) {
  iw = iw || img.width; ih = ih || img.height;
  const pt = (u, v) => { const a = [lerp(q[0][0], q[1][0], u), lerp(q[0][1], q[1][1], u), lerp(q[0][2], q[1][2], u)], b = [lerp(q[3][0], q[2][0], u), lerp(q[3][1], q[2][1], u), lerp(q[3][2], q[2][2], u)]; return [lerp(a[0], b[0], v), lerp(a[1], b[1], v), lerp(a[2], b[2], v)]; };
  const G = []; for (let j = 0; j <= ny; j++) { const row = []; for (let i = 0; i <= nx; i++) row.push(P(c, pt(i / nx, j / ny))); G.push(row); }
  ctx.save(); ctx.globalAlpha *= alpha;
  const tri = (p0, p1, p2, s0, s1, s2) => { if (!p0 || !p1 || !p2) return;
    const cx = (p0[0] + p1[0] + p2[0]) / 3, cy = (p0[1] + p1[1] + p2[1]) / 3, gx = e => [e[0] + (e[0] - cx) * 0.02 + Math.sign(e[0] - cx) * 0.6, e[1] + (e[1] - cy) * 0.02 + Math.sign(e[1] - cy) * 0.6];
    const a = gx(p0), b = gx(p1), d = gx(p2);
    ctx.save(); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(d[0], d[1]); ctx.closePath(); ctx.clip();
    const [u0, v0] = s0, [u1, v1] = s1, [u2, v2] = s2, det = (u1 - u0) * (v2 - v0) - (u2 - u0) * (v1 - v0); if (Math.abs(det) < 1e-6) { ctx.restore(); return; }
    const A = ((p1[0] - p0[0]) * (v2 - v0) - (p2[0] - p0[0]) * (v1 - v0)) / det, B = ((p2[0] - p0[0]) * (u1 - u0) - (p1[0] - p0[0]) * (u2 - u0)) / det,
      C2 = ((p1[1] - p0[1]) * (v2 - v0) - (p2[1] - p0[1]) * (v1 - v0)) / det, D = ((p2[1] - p0[1]) * (u1 - u0) - (p1[1] - p0[1]) * (u2 - u0)) / det;
    ctx.transform(A, C2, B, D, p0[0] - A * u0 - B * v0, p0[1] - C2 * u0 - D * v0); ctx.drawImage(img, 0, 0, iw, ih); ctx.restore(); };
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const u0 = i / nx * iw, u1 = (i + 1) / nx * iw, v0 = j / ny * ih, v1 = (j + 1) / ny * ih;
    tri(G[j][i], G[j][i + 1], G[j + 1][i + 1], [u0, v0], [u1, v0], [u1, v1]); tri(G[j][i], G[j + 1][i + 1], G[j + 1][i], [u0, v0], [u1, v1], [u0, v1]); }
  ctx.restore();
}
// ---- the draw list ----
let DL = [];
function dlReset() { DL = []; }
function dlAdd(d, fn) { DL.push({ d, fn }); }
function dlFlush() { DL.sort((a, b) => b.d - a.d); for (const it of DL) it.fn(); DL = []; }
// a flat polygon in the list (depth = centroid)
function face(c, pts, col, opt = {}) { const m = pts.reduce((s, p) => [s[0] + p[0] / pts.length, s[1] + p[1] / pts.length, s[2] + p[2] / pts.length], [0, 0, 0]); const d = depth(c, m) + (opt.bias || 0); if (d < -2) return;
  dlAdd(d, () => poly3(c, pts, opt.raw ? col : fogC(col, d, opt.lit ?? 1), opt.stroke, opt.lw)); }
// axis box with per-face colours {top, front(-z), back(+z), left(-x), right(+x)}; only faces turned to the camera
function box3(c, x0, y0, z0, x1, y1, z1, col, opt = {}) { const cs = typeof col === 'string' ? { top: col, side: col } : col, sh = opt.shade ?? 1;
  const F = [];
  if (c.y > y1) F.push([[[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], cs.top || cs.side, 1.0]);
  if (c.y < y0) F.push([[[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], cs.bot || cs.side, 0.5]);
  if (c.z < z0) F.push([[[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], cs.front || cs.side, 0.85]);
  if (c.z > z1) F.push([[[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], cs.back || cs.side, 0.7]);
  if (c.x < x0) F.push([[[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]], cs.left || cs.side, 0.75 * sh]);
  if (c.x > x1) F.push([[[x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0]], cs.right || cs.side, 0.75 * sh]);
  const mid = [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], d = depth(c, mid) + (opt.bias || 0); if (d < -3) return;
  dlAdd(d, () => { for (const [p, cc, l] of F) poly3(c, p, fogC(cc, d, l * (opt.lit ?? 1)), opt.stroke || 'rgba(0,0,0,0.35)', 1.5); if (opt.after) opt.after(); });
}
// billboard character helpers (x,z ground position)
function man3(c, x, z, pose, look = {}, opt = {}) { const hip = [x, 0.72 * (opt.k || 1) + (opt.y || 0), z], d = depth(c, hip); if (d < NEAR) return;
  dlAdd(d + (opt.bias || 0), () => { const q = P(c, hip); if (!q) return; const s = c.f / q[2] * MPX_M * (opt.k || 1);
    if (opt.shadow !== false) { const g = P(c, [x, (opt.y || 0) + 0.01, z]); if (g) { ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.ellipse(g[0], g[1], 60 * s, 13 * s, 0, 0, 7); ctx.fill(); } }
    ctx.save(); if (opt.fogA !== false) { const k = fogK(d); if (k > 0.05) ctx.filter = `brightness(${1 - k * 0.8})`; } if (opt.alpha != null) ctx.globalAlpha = opt.alpha;
    drawMan(q[0], q[1], s, pose, look);
    if (opt.hat) llaneroHat(q[0] + (opt.hatDx || 0) * s, q[1] - (opt.hatUp || 194) * s, 0.77 * s, opt.hatRot || 0);
    ctx.restore(); if (opt.after) opt.after(q, s); }); }
function silbon3(c, x, z, t, opt = {}) { const ft = [x, opt.y || 0, z], d = depth(c, [x, 1.6, z]); if (d < NEAR) return;
  dlAdd(d + (opt.bias || 0), () => { const q = P(c, ft); if (!q) return; const s = c.f / depth(c, ft) * SMPX * (opt.k || 1);
    ctx.save(); if (opt.alpha != null) ctx.globalAlpha *= opt.alpha; if (opt.sil) ctx.filter = 'brightness(0)'; else { const k = fogK(d); if (k > 0.05) ctx.filter = `brightness(${1 - k * 0.85})`; }
    silbon(q[0], q[1], s, t, opt); ctx.restore(); }); }
function dog3(c, x, z, mode, t, dir = 1, opt = {}) { const ft = [x, opt.y || 0, z], d = depth(c, [x, 0.3 + (opt.y || 0), z]); if (d < NEAR) return;
  dlAdd(d + (opt.bias || 0), () => { const q = P(c, ft); if (!q) return; const s = c.f / depth(c, ft) * DMPX; ctx.save(); const k = fogK(d); if (k > 0.05) ctx.filter = `brightness(${1 - k * 0.8})`; dog(q[0], q[1], s, mode, t, dir); ctx.restore(); }); }
// sprite in world: fn(x, y, scalePerMetre)
function spr3(c, p, fn, bias = 0) { const d = depth(c, p); if (d < NEAR) return; dlAdd(d + bias, () => { const q = P(c, p); if (q) fn(q[0], q[1], c.f / q[2]); }); }
// ---- night sky & ground for outdoor scenes ----
function horizonY(c) { const p = P(c, [c.x + 5000 * c.sy, c.y, c.z + 5000 * c.cy]); return p ? p[1] : H / 2; }
function nightSky3(c, t, opt = {}) { const hy = horizonY(c);
  const g = ctx.createLinearGradient(0, hy - 1700, 0, hy); g.addColorStop(0, opt.top || '#03050c'); g.addColorStop(0.65, opt.mid || '#0b1630'); g.addColorStop(1, opt.bot || '#2a3a52'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // stars on a sphere
  const R = rng(5); for (let i = 0; i < 420; i++) { const az = R() * Math.PI * 2, el = 0.04 + R() * 1.3, dir = [Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)], p = P(c, [c.x + dir[0] * 4000, c.y + dir[1] * 4000, c.z + dir[2] * 4000]); if (!p || p[0] < 0 || p[0] > W || p[1] < 0 || p[1] > hy) continue;
    const tw = 0.55 + 0.45 * Math.sin(t * (1 + R() * 2) + i), r = 0.8 + R() * 2.2; ctx.fillStyle = `rgba(220,230,255,${tw * (0.3 + 0.7 * R()) * (opt.starA ?? 1)})`; ctx.fillRect(p[0], p[1], r, r); }
  // moon
  const md = opt.moon || [-0.55, 0.42, 0.72]; const mp = P(c, [c.x + md[0] * 4000, c.y + md[1] * 4000, c.z + md[2] * 4000]); if (mp) moon(mp[0], mp[1], opt.moonR || 66, 1);
  // ground below horizon
  const gg = ctx.createLinearGradient(0, hy, 0, H); gg.addColorStop(0, opt.gFar || '#1a2a2c'); gg.addColorStop(1, opt.gNear || '#07100d'); ctx.fillStyle = gg; ctx.fillRect(0, hy, W, H - hy);
  // haze at the horizon
  const hz = ctx.createLinearGradient(0, hy - 160, 0, hy + 80); hz.addColorStop(0, 'rgba(60,80,110,0)'); hz.addColorStop(0.7, `rgba(70,90,120,${opt.haze ?? 0.35})`); hz.addColorStop(1, 'rgba(40,55,75,0)'); ctx.fillStyle = hz; ctx.fillRect(0, hy - 160, W, 240);
  return hy; }
// distant treeline / palms ring (billboards far away)
function treeRing(c, seed = 6, r = 140, cz = 0) { const R = rng(seed); for (let i = 0; i < 70; i++) { const a = R() * Math.PI * 2, rr = r * (0.8 + R() * 0.5), x = Math.sin(a) * rr, z = cz + Math.cos(a) * rr, palm = R() < 0.35, s = 0.7 + R() * 0.9;
  spr3(c, [x, 0, z], (sx, sy, k) => { const m = k * s; ctx.fillStyle = '#0a1312'; ctx.strokeStyle = '#0a1312';
    if (!palm) { ctx.beginPath(); ctx.ellipse(sx, sy - 3.2 * m, 3.4 * m, 2.4 * m, 0, 0, 7); ctx.ellipse(sx + 2.2 * m, sy - 2.4 * m, 2.4 * m, 1.8 * m, 0, 0, 7); ctx.ellipse(sx - 2 * m, sy - 2.2 * m, 2.2 * m, 1.6 * m, 0, 0, 7); ctx.fill(); ctx.fillRect(sx - 0.2 * m, sy - 1.6 * m, 0.4 * m, 1.6 * m); }
    else { ctx.lineWidth = Math.max(1, 0.35 * m); ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(sx + 0.5 * m, sy - 5 * m, sx + 0.2 * m, sy - 10 * m); ctx.stroke(); ctx.lineWidth = Math.max(1, 0.28 * m); for (let k2 = 0; k2 < 8; k2++) { const an = -Math.PI + k2 * Math.PI / 7; ctx.beginPath(); ctx.moveTo(sx + 0.2 * m, sy - 10 * m); ctx.quadraticCurveTo(sx + Math.cos(an) * 2.4 * m, sy - 11.2 * m + Math.sin(an) * 0.8 * m, sx + Math.cos(an) * 4.4 * m, sy - 9.2 * m - Math.sin(an) * 0.6 * m); ctx.stroke(); } } }); } }
// 3D tall grass: blades in a grid around the camera
function grass3(c, t, opt = {}) { const R = rng(opt.seed || 17), n = opt.n || 2600, rad = opt.rad || 34, wind = opt.wind ?? 1, hgt = opt.h || 0.75, cx = opt.cx ?? c.x, cz = opt.cz ?? c.z;
  for (let i = 0; i < n; i++) { const x = cx + (R() - 0.5) * 2 * rad, z = cz + (R() - 0.25) * 1.6 * rad, h = hgt * (0.5 + 0.7 * R()), lean = (R() - 0.5) * 0.25, ph = R() * 7, sh = R(), nb = 2 + Math.floor(R() * 3), seed = R();
    if (opt.clear && opt.clear(x, z)) continue;
    const d = depth(c, [x, h / 2, z]); if (d < (opt.minD ?? 1.7) || d > rad * 1.6) continue;
    const b = P(c, [x, 0, z]); if (!b || b[0] < -80 || b[0] > W + 80 || b[1] < -50) continue;
    dlAdd(d, () => { const k = fogK(d), moon = opt.moonlit ?? 1, lw = Math.max(1, c.f * 0.028 / d);
      const col = (mul, add) => `rgb(${[40, 66, 54].map((v, j) => Math.round(lerp(v * (0.55 + 0.45 * sh) * mul + add[j], FOG.col[j], k))).join(',')})`;
      ctx.lineCap = 'round';
      for (let j = 0; j < nb; j++) { const ang = (j - (nb - 1) / 2) * 0.35 + lean, hh = h * (1 - 0.18 * ((j + Math.floor(seed * 5)) % 3)), sw = wind * Math.sin(t * 1.5 + x * 0.35 + z * 0.2 + ph + j * 0.6) * 0.14 * hh + (opt.bend ? opt.bend(x, z, j) * hh : 0);
        const tp = P(c, [x + Math.sin(ang) * hh * 0.45 + sw, hh, z + sw * 0.3]), m = P(c, [x + Math.sin(ang) * hh * 0.12 + sw * 0.3, hh * 0.5, z]); if (!tp || !m) continue;
        ctx.strokeStyle = col(0.65, [0, 0, 0]); ctx.lineWidth = lw * 1.35; ctx.beginPath(); ctx.moveTo(b[0], b[1]); ctx.lineTo(m[0], m[1]); ctx.stroke();
        ctx.strokeStyle = col(1.05 + 0.55 * moon, [22 * sh, 26 * sh, 6]); ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(m[0], m[1]); ctx.quadraticCurveTo((m[0] + tp[0]) / 2 + (tp[0] - b[0]) * 0.12, (m[1] + tp[1]) / 2, tp[0], tp[1]); ctx.stroke();
        if (seed > 0.8 && j === 0) { ctx.fillStyle = col(1.7, [50, 40, 12]); ctx.beginPath(); ctx.ellipse(tp[0], tp[1], lw * 0.9, lw * 2.8, 0.2, 0, 7); ctx.fill(); } } }); } }
// fog banks as soft billboards
function fogBanks(c, t, opt = {}) { const R = rng(opt.seed || 3); for (let i = 0; i < (opt.n || 14); i++) { const x = (R() - 0.5) * 120 + Math.sin(t * 0.05 + i) * 4, z = 8 + R() * 90, w = 14 + R() * 20, a = (opt.a ?? 0.25) * (0.5 + 0.5 * R());
  spr3(c, [x, 0.4, z], (sx, sy, k) => { const rw = w * k; const g = ctx.createRadialGradient(sx, sy, 0, sx, sy, rw); g.addColorStop(0, `rgba(150,170,200,${a})`); g.addColorStop(1, 'rgba(150,170,200,0)'); ctx.save(); ctx.translate(sx, sy); ctx.scale(1, 0.18); ctx.fillStyle = g; ctx.fillRect(-rw, -rw, rw * 2, rw * 2); ctx.restore(); }); } }
// glow at a world point (added immediately, on top)
function glow3(c, p, r, col, a) { const q = P(c, p); if (!q) return; const rr = c.f * r / q[2]; const g = ctx.createRadialGradient(q[0], q[1], 0, q[0], q[1], rr); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(q[0] - rr, q[1] - rr, rr * 2, rr * 2); }
// 3D farmhouse (hato): walls, roof, porch, lit window. origin = front-left corner at (x,z), faces -z
function house3(c, x, z, t, opt = {}) { const w = 7, dpt = 5, hh = 2.6, lit = opt.lit ?? 1;
  const wall = { side: '#4a3a28', front: '#5a4630', top: '#3a2e20' };
  box3(c, x, 0, z, x + w, hh, z + dpt, wall, { stroke: 'rgba(0,0,0,0.5)' });
  // roof (two slopes)
  const rx0 = x - 0.6, rx1 = x + w + 0.6, rz0 = z - 1.6, rz1 = z + dpt + 0.4, ry = hh + 0.05, rt = hh + 1.6, mz = (z + z + dpt) / 2;
  face(c, [[rx0, ry, rz0], [rx1, ry, rz0], [rx1, rt, mz], [rx0, rt, mz]], '#2e2418', { lit: 0.9, stroke: 'rgba(0,0,0,0.6)', lw: 2, bias: -0.3 });
  face(c, [[rx0, rt, mz], [rx1, rt, mz], [rx1, ry, rz1], [rx0, ry, rz1]], '#241c12', { lit: 0.8, bias: 0.2 });
  face(c, [[rx0, ry, rz0], [rx0, rt, mz], [rx0, ry, rz1]], '#3a2c1c', { lit: 0.7 });
  face(c, [[rx1, ry, rz0], [rx1, rt, mz], [rx1, ry, rz1]], '#3a2c1c', { lit: 0.7 });
  // porch posts + floor
  box3(c, x - 0.4, 0, z - 1.6, x + w + 0.4, 0.25, z, { side: '#3a2c1e', top: '#4b3a28' }, { bias: 0.4 });
  for (const px of [x - 0.2, x + w / 2, x + w + 0.05]) box3(c, px, 0.25, z - 1.5, px + 0.15, hh + 0.05, z - 1.35, '#24190f', { bias: -0.5 });
  // window (lit) and door on the front face
  const wx0 = x + 1.2, wx1 = x + 2.6, wy0 = 1.0, wy1 = 2.0, fl = 0.85 + 0.15 * Math.sin(t * 9) * Math.sin(t * 3.7);
  face(c, [[wx0, wy0, z - 0.01], [wx1, wy0, z - 0.01], [wx1, wy1, z - 0.01], [wx0, wy1, z - 0.01]], lit ? `rgb(255,${Math.round(170 + 30 * fl)},90)` : '#15181c', { raw: true, bias: -0.05, stroke: '#120c07', lw: 3 });
  face(c, [[x + 4.4, 0.25, z - 0.01], [x + 5.4, 0.25, z - 0.01], [x + 5.4, 2.2, z - 0.01], [x + 4.4, 2.2, z - 0.01]], '#2a1e12', { bias: -0.05, stroke: '#120c07', lw: 3 });
  if (lit) spr3(c, [x + 1.9, 1.5, z - 0.2], (sx, sy, k) => { const r = 6 * k; const g = ctx.createRadialGradient(sx, sy, 0, sx, sy, r); g.addColorStop(0, `rgba(255,170,70,${0.45 * fl * lit})`); g.addColorStop(1, 'rgba(255,170,70,0)'); ctx.fillStyle = g; ctx.fillRect(sx - r, sy - r, 2 * r, 2 * r); }, -1);
}
// 3D whistle notes: a rising line of notes coming from a world point
function notes3(c, t, t0, p0, dir, scale = 1, a = 1, n = 7, gap = 0.32) { for (let i = 0; i < n; i++) { const k = t - t0 - i * gap; if (k < 0) continue; const al = a * clamp(k / 0.15) * clamp(1 - (k - 1.6) / 0.8); if (al <= 0) continue;
  const p = [p0[0] + dir[0] * i + Math.sin(k * 3 + i) * 0.2, p0[1] + dir[1] * i + k * 0.5, p0[2] + dir[2] * i]; const q = P(c, p); if (!q) continue; const s = c.f / q[2] * 0.012 * scale;
  ctx.save(); ctx.translate(q[0], q[1]); ctx.scale(s, s); ctx.globalAlpha = al; ctx.fillStyle = '#dfe9ff'; ctx.shadowColor = 'rgba(160,200,255,0.9)'; ctx.shadowBlur = 20; ctx.beginPath(); ctx.ellipse(0, 0, 16, 12, -0.4, 0, 7); ctx.fill(); ctx.fillRect(12, -64, 5, 64); ctx.beginPath(); ctx.moveTo(17, -64); ctx.quadraticCurveTo(40, -44, 30, -20); ctx.lineTo(28, -26); ctx.quadraticCurveTo(32, -44, 17, -52); ctx.fill(); ctx.restore(); } }
// camera helpers
function camLerp(a, b, u) { return a.map((v, i) => lerp(v, b[i], u)); }
function C3(pos, tgt, f = 1150, shake = 0, t = 0) { const s = shake ? [Math.sin(t * 53) * shake, Math.cos(t * 47) * shake, 0] : [0, 0, 0]; return lookCam(pos[0] + s[0], pos[1] + s[1], pos[2], tgt[0], tgt[1], tgt[2], f); }
const P3 = (c, p) => P(c, p);

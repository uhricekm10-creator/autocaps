// ===== NIGHTMARE #2 · Gifu mountain lake: terrain displacement, procedural textures, alpha-cut cedars,
// instanced grass, soft shadows, SSS flowers, planar reflection, animated water normals, volumetric fog, emissive + bloom =====
let REFL = false;            // true while rendering the mirrored (reflection) pass
const sstep = (a, b, x) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const mix3 = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
const rgb = (a, m = 1) => `rgb(${Math.round(clamp(a[0] * m, 0, 1) * 255)},${Math.round(clamp(a[1] * m, 0, 1) * 255)},${Math.round(clamp(a[2] * m, 0, 1) * 255)})`;
const rgbs = a => `${Math.round(clamp(a[0]) * 255)},${Math.round(clamp(a[1]) * 255)},${Math.round(clamp(a[2]) * 255)}`;
function hash2(i, j) { let h = Math.imul(i, 374761393) + Math.imul(j, 668265263) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
function vn(x, z) { const i = Math.floor(x), j = Math.floor(z), fx = x - i, fz = z - j, u = fx * fx * (3 - 2 * fx), v = fz * fz * (3 - 2 * fz);
  return lerp(lerp(hash2(i, j), hash2(i + 1, j), u), lerp(hash2(i, j + 1), hash2(i + 1, j + 1), u), v); }
function fbm(x, z, o = 5) { let s = 0, a = 0.5, f = 1, n = 0; for (let k = 0; k < o; k++) { s += a * vn(x * f + k * 17.3, z * f - k * 9.1); n += a; a *= 0.5; f *= 2.03; } return s / n; }
function ridged(x, z, o = 6) { let s = 0, a = 0.5, f = 1, n = 0, w = 1; for (let k = 0; k < o; k++) { let r = 1 - Math.abs(vn(x * f + k * 31.7, z * f + k * 7.7) * 2 - 1); r *= r; r *= w; w = clamp(r * 1.7); s += a * r; n += a; a *= 0.5; f *= 2.1; } return s / n; }
// ---------- world layout ----------
const LK = { cx: 10, cz: 115.5, rx: 175, rz: 90 };
const ROAD = { z0: 13.2, z1: 18.6, x0: -34 };
function lakeQ(x, z) { const dx = (x - LK.cx) / LK.rx, dz = (z - LK.cz) / LK.rz, th = Math.atan2(dz, dx); return Math.hypot(dx, dz) / (1 + 0.07 * Math.sin(3 * th + 1) + 0.045 * Math.sin(5 * th + 2) + 0.03 * Math.sin(9 * th)); }
const cliffX = z => -66 - Math.max(0, z - 40) * 0.1;
function cliffH(x, z) { if (z > 118 || z < -90) return 0; const e = Math.pow(sstep(cliffX(z) + 3, cliffX(z) - 75, x), 0.8) * sstep(118, 100, z) * sstep(-90, -60, z); if (e <= 0) return 0;
  const rr = ridged(x * 0.011 + 4.2, z * 0.011 - 1.3, 5); return e * (70 + 190 * Math.pow(rr, 1.5) + 20 * fbm(x * 0.05, z * 0.05, 3) + 30 * sstep(-70, -140, x)); }
function Hraw(x, z) {
  const q = lakeQ(x, z); let h;
  if (q < 1) h = -9 * sstep(1, 0.75, q) - 0.4 * (1 - q) * 6;
  else { const flat = 0.35 + 1.4 * fbm(x * 0.02, z * 0.02, 3) * sstep(1, 1.12, q);
    const r = ridged(x * 0.0042 + 3.1, z * 0.0042 + 7.3, 4);
    h = flat + sstep(1.12, 1.9, q) * (18 + 70 * fbm(x * 0.009, z * 0.009, 4)) + sstep(1.6, 3.4, q) * 560 * Math.pow(r, 1.6);
    // valley floor for the road + village
    const V = sstep(-68, -56, x) * sstep(-125, -70, z) * sstep(26, 20, z) * sstep(330, 280, x);
    h = lerp(h, flat * 0.6, V);
    // forested foothills behind the village, then a rocky snow-capped massif further back
    const sx = sstep(-260, -160, x) * sstep(420, 330, x); if (sx > 0) { const f1 = sstep(-80, -190, z) * (25 + 55 * fbm(x * 0.012, z * 0.012, 4)), rr = ridged(x * 0.0055 + 1.7, z * 0.0055 + 2.9, 5), f2 = sstep(-230, -430, z) * (60 + 420 * Math.pow(rr, 1.15) + 25 * fbm(x * 0.03, z * 0.03, 3)); h = Math.max(h, sx * Math.max(f1, f2)); } }
  const ch = cliffH(x, z); return ch > 0 ? Math.max(h, ch) : h;
}
// height cache on a 2 m grid (bilinear) for shadows / placement
const HC = new Map();
function Hg(x, z) { const gx = Math.floor(x / 2), gz = Math.floor(z / 2), fx = x / 2 - gx, fz = z / 2 - gz;
  const g = (i, j) => { const k = i * 100003 + j; let v = HC.get(k); if (v === undefined) { v = Hraw(i * 2, j * 2); HC.set(k, v); } return v; };
  return lerp(lerp(g(gx, gz), g(gx + 1, gz), fx), lerp(g(gx, gz + 1), g(gx + 1, gz + 1), fx), fz); }
const Hf = (x, z) => Math.max(0, Hg(x, z));   // ground height (water surface = 0)
// ---------- time of day ----------
let ENV = null;
function setTOD(u, opt = {}) {
  const az = lerp(-0.5, -0.8, clamp(u / 0.6)) , el = u < 0.6 ? lerp(0.13, 0.055, u / 0.6) : lerp(0.055, -0.09, clamp((u - 0.6) / 0.5));
  const dir = [Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)];
  const day = sstep(-0.06, 0.05, el), gold = clamp(u / 0.7);
  const sunCol = mix3([1.6, 1.05, 0.6], [1.6, 0.68, 0.32], gold).map(v => v * day);
  const night = sstep(0.55, 1.15, u);
  const amb = mix3(mix3([0.48, 0.5, 0.6], [0.5, 0.44, 0.54], gold), [0.3, 0.34, 0.52], night);
  const fogCol = mix3(mix3([0.94, 0.74, 0.55], [0.7, 0.48, 0.5], gold), [0.12, 0.16, 0.28], night);
  ENV = { u, az, el, dir, day, sunCol, amb, fogCol, night, emis: sstep(0.25, 0.9, u) * (opt.emis ?? 1),
    skyTop: mix3(mix3([0.28, 0.45, 0.74], [0.18, 0.24, 0.5], gold), [0.04, 0.06, 0.14], night),
    skyMid: mix3(mix3([0.88, 0.64, 0.5], [0.62, 0.4, 0.5], gold), [0.1, 0.14, 0.28], night),
    skyHor: mix3(mix3([1.0, 0.74, 0.42], [1.0, 0.52, 0.28], gold), [0.26, 0.22, 0.36], night), stars: sstep(0.8, 1.3, u) };
  FOG = { col: ENV.fogCol.map(v => Math.round(v * 255)), near: 60, far: 1600, max: 0.6 };
  return ENV;
}
// soft shadow: horizon march toward the sun, penumbra from the angular margin
const VISC = new Map();
function sunVis(x, z, y0) { if (ENV.el < -0.05) return 0; const key = Math.round(x * 2) * 7919 + Math.round(z * 2) * 104729 + Math.round(ENV.az * 2000) * 31 + Math.round(ENV.el * 2000);
  let v = VISC.get(key); if (v !== undefined) return v;
  const h0 = y0 ?? Hf(x, z) + 0.5, dx = Math.sin(ENV.az), dz = Math.cos(ENV.az); let mx = -1;
  for (let s = 2; s < 700; s *= 1.12) { const hh = Hg(x + dx * s, z + dz * s); const a = (hh - h0) / s; if (a > mx) mx = a; }
  v = sstep(Math.atan(mx) - 0.035, Math.atan(mx) + 0.035, ENV.el); VISC.set(key, v); return v; }
// ---------- procedural textures (albedo by slope / height / noise) ----------
let ALB_RK = 0;
function albedo(x, y, z, ny) { const n1 = fbm(x * 0.045, z * 0.045, 3), n2 = vn(x * 0.35, z * 0.35), slope = 1 - ny;
  const big = y > 8, nL = fbm(x * 0.008 + 5, z * 0.008, 3), nB = big ? nL : n2;
  const strat = big ? 0.5 + 0.5 * Math.sin(y * 0.11 + nL * 6 + fbm(x * 0.02, z * 0.02, 2) * 3) : 0.5;
  const rock = [0.6, 0.55, 0.52].map((v, i) => v * (0.74 + 0.3 * nL + 0.18 * strat) - (i === 2 ? 0.01 : 0));
  const moss = [0.2 + 0.06 * n2, 0.32 + 0.1 * n2, 0.13], n3 = fbm(x * 0.18, z * 0.18, 2), meadow = [0.3 + 0.1 * n2 + 0.08 * n3, 0.36 + 0.08 * n1 + 0.08 * n3, 0.15 + 0.04 * n2], snow = [0.94, 0.95, 1.0];
  const rk = sstep(0.3, 0.55, slope + (nB - 0.5) * 0.12); let a = mix3(big ? [0.19 + 0.04 * nL, 0.3 + 0.06 * nL, 0.14] : moss, rock, rk);
  a = mix3(meadow, a, sstep(1.5, 7, y)); const sw = sstep(190 + 50 * nL, 215 + 50 * nL, y) * sstep(0.95, 0.6, slope); a = mix3(a, snow, sw); ALB_RK = rk * sstep(1.5, 7, y) * (1 - sw); ALB_SW = sw; return a; }
let ALB_SW = 0;
// ---------- terrain mesh ----------
const MESH = (() => { const F = [], V = new Map();
  const vert = (x, z) => { const k = Math.round(x * 4) + ',' + Math.round(z * 4); let v = V.get(k); if (!v) { const y = Hraw(x, z), e = y > 8 ? 7 : 1.5, nx = Hraw(x - e, z) - Hraw(x + e, z), nz = Hraw(x, z - e) - Hraw(x, z + e), l = Math.hypot(nx, 2 * e, nz); v = { p: [x, y, z], n: [nx / l, 2 * e / l, nz / l] }; v.alb = albedo(x, y, z, v.n[1]); v.rk = ALB_RK; v.fs = y + 16 * fbm(x * 0.02 + 9, z * 0.02, 3) + 0.12 * x - 0.05 * z; V.set(k, v); } return v; };
  const fine = (x, z) => x >= -60 && x < 156 && z >= -48 && z < 60;
  for (let x = -720; x < 720; x += 12) for (let z = -264; z < 900; z += 12) { if (fine(x + 6, z + 6)) continue; F.push([vert(x, z), vert(x + 12, z), vert(x + 12, z + 12), vert(x, z + 12)]); }
  const bv = (x, z) => { const onX = x === -60 || x === 156, onZ = z === -48 || z === 60; if (!onX && !onZ) return vert(x, z); const k = Math.round(x * 4) + ',' + Math.round(z * 4); if (V.has(k)) return V.get(k);
    let y; if (onZ) { const x0 = Math.floor((x + 720) / 12) * 12 - 720, u = (x - x0) / 12; y = lerp(vert(x0, z).p[1], vert(x0 + 12, z).p[1], u); } else { const z0 = Math.floor((z + 264) / 12) * 12 - 264, u = (z - z0) / 12; y = lerp(vert(x, z0).p[1], vert(x, z0 + 12).p[1], u); }
    const v0 = vert(x, z); v0.p = [x, y, z]; return v0; };
  for (let x = -60; x < 156; x += 4) for (let z = -48; z < 60; z += 4) F.push([bv(x, z), bv(x + 4, z), bv(x + 4, z + 4), bv(x, z + 4)]);
  return { F, V }; })();
let LITKEY = null;
// lit ground colour at (x,z), bilinear over the fine 4 m grid (matches the terrain shading)
function groundLit(x, z) { const gx = Math.floor(x / 4) * 4, gz = Math.floor(z / 4) * 4, u = (x - gx) / 4, w = (z - gz) / 4, g = (a, b) => { const v = MESH.V.get(Math.round(a * 4) + ',' + Math.round(b * 4)); return v && v.lit ? v.lit : [0.2, 0.3, 0.12]; };
  const a = g(gx, gz), b = g(gx + 4, gz), c = g(gx, gz + 4), d = g(gx + 4, gz + 4); return [0, 1, 2].map(i => lerp(lerp(a[i], b[i], u), lerp(c[i], d[i], u), w)); }
const rgbK = (c, k, tint = [1, 1, 1]) => 'rgb(' + c.map((v, i) => Math.round(clamp(v * k * tint[i]) * 255)).join(',') + ')';
function relight() { const key = ENV.az.toFixed(3) + ENV.el.toFixed(3) + ENV.u.toFixed(2); if (key === LITKEY) return; LITKEY = key;
  for (const v of MESH.V.values()) { const ndl = Math.max(0, v.n[0] * ENV.dir[0] + v.n[1] * ENV.dir[1] + v.n[2] * ENV.dir[2]), vis = v.p[1] < -0.5 ? 0 : sunVis(v.p[0], v.p[2], v.p[1] + 0.3);
    const sky = 0.75 + 0.45 * v.n[1]; v.vis = vis; v.lit = [0, 1, 2].map(i => v.alb[i] * (ENV.sunCol[i] * ndl * vis * 1.35 + ENV.amb[i] * sky * 1.25)); } }
function aerial(col, d, y = 0) { const k = clamp((d - FOG.near) / (FOG.far - FOG.near)) * FOG.max * (0.55 + 0.45 * Math.exp(-Math.max(0, y) / 160)); return mix3(col, ENV.fogCol, k); }
function clipY0(pts) { const out = []; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length], ai = a[1] >= 0, bi = b[1] >= 0; if (ai) out.push(a); if (ai !== bi) { const u = a[1] / (a[1] - b[1]); out.push([lerp(a[0], b[0], u), 0, lerp(a[2], b[2], u)]); } } return out; }
function terrain3(c) { relight();
  for (const f of MESH.F) { let mxY = -99, mnY = 99; for (const v of f) { mxY = Math.max(mxY, v.p[1]); mnY = Math.min(mnY, v.p[1]); } if (mxY < 0.02) continue;
    const m = [(f[0].p[0] + f[2].p[0]) / 2, (f[0].p[1] + f[2].p[1]) / 2, (f[0].p[2] + f[2].p[2]) / 2], d = depth(c, m); if (d < -30) continue;
    let on = false, x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, nq = 0; for (const v of f) { const q = P(c, v.p); if (!q) continue; nq++; x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); } on = nq < 4 || (x1 > -50 && x0 < W + 50 && y1 > -50 && y0 < H + 50); if (!on && d > 40) continue;
    const pts = mnY < 0 ? clipY0(f.map(v => v.p)) : f.map(v => v.p); if (pts.length < 3) continue;
    const col = aerial([0, 1, 2].map(i => (f[0].lit[i] + f[1].lit[i] + f[2].lit[i] + f[3].lit[i]) / 4), d, m[1]), s = rgb(col);
    const ground = mxY < 3.5; dlAdd(ground ? 1e5 + d : d + 4, () => { const a = P(c, f[0].p), b = P(c, f[2].p);
      if (a && b && !ground && d < 2400 && Math.hypot(a[0] - b[0], a[1] - b[1]) > 5) { const g = ctx.createLinearGradient(a[0], a[1], b[0], b[1]); g.addColorStop(0, rgb(aerial(f[0].lit, d, f[0].p[1]))); g.addColorStop(1, rgb(aerial(f[2].lit, d, f[2].p[1]))); poly3(c, pts, g, s, 1.2); }
      else poly3(c, pts, s, s, 1.2);
      const rk = (f[0].rk + f[1].rk + f[2].rk + f[3].rk) / 4;  }); } }
// ---------- instanced 3D boulders / rock outcrops (low-poly, flat-shaded, mossy tops) ----------
const ROCKM = [1, 2, 3, 4, 5, 6].map(seed => { const R = rng(seed * 71 + 3), t = (1 + Math.sqrt(5)) / 2;
  let V = [[-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0], [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t], [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1]].map(v => { const l = Math.hypot(...v); return v.map(a => a / l); });
  let F = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]];
  // one subdivision for chunkier facets
  const mid = new Map(), mp = (a, b) => { const k = Math.min(a, b) + '_' + Math.max(a, b); if (mid.has(k)) return mid.get(k); const v = V[a].map((x, i) => (x + V[b][i]) / 2), l = Math.hypot(...v); V.push(v.map(x => x / l)); mid.set(k, V.length - 1); return V.length - 1; };
  const F2 = []; for (const [a, b, c] of F) { const ab = mp(a, b), bc = mp(b, c), ca = mp(c, a); F2.push([a, ab, ca], [b, bc, ab], [c, ca, bc], [ab, bc, ca]); } F = F2;
  const cut = R() * 0.3; V = V.map(v => { const r = 0.75 + 0.45 * R(); let y = v[1] * r; if (y > 0.55 - cut) y = 0.55 - cut + (y - 0.55 + cut) * 0.25; return [v[0] * r * (0.9 + 0.3 * R()), y, v[2] * r]; });
  return { V, F }; });
// height of the drawn mesh (bilinear over the 4 m / 12 m grid) so props sit on the visible surface
function meshLit(x, z) { const fineR = x >= -60 && x < 156 && z >= -48 && z < 60, g = fineR ? 4 : 12, ox = fineR ? 0 : -720, oz = fineR ? 0 : -264;
  const gx = Math.floor((x - ox) / g) * g + ox, gz = Math.floor((z - oz) / g) * g + oz, u = (x - gx) / g, w = (z - gz) / g, gv = (a, b) => { const v = MESH.V.get(Math.round(a * 4) + ',' + Math.round(b * 4)); return v && v.lit ? v.lit : null; };
  const A = gv(gx, gz), B = gv(gx + g, gz), C = gv(gx, gz + g), D = gv(gx + g, gz + g), fb = A || B || C || D || [0.3, 0.28, 0.27]; return [0, 1, 2].map(i => lerp(lerp((A || fb)[i], (B || fb)[i], u), lerp((C || fb)[i], (D || fb)[i], u), w)); }
function meshH(x, z) { const fineR = x >= -60 && x < 156 && z >= -48 && z < 60, g = fineR ? 4 : 12, ox = fineR ? 0 : -720, oz = fineR ? 0 : -264;
  const gx = Math.floor((x - ox) / g) * g + ox, gz = Math.floor((z - oz) / g) * g + oz, u = (x - gx) / g, w = (z - gz) / g; const h = (a, b) => Hraw(a, b);
  return lerp(lerp(h(gx, gz), h(gx + g, gz), u), lerp(h(gx, gz + g), h(gx + g, gz + g), u), w); }
let ROCKS_ = null; const getRocks = () => ROCKS_ || (ROCKS_ = (() => { const out = [], R = rng(404);
  for (let gx = -300; gx < 460; gx += 7) for (let gz = -320; gz < 300; gz += 7) { const x = gx + R() * 7, z = gz + R() * 7, y = Hraw(x, z); if (y < 0.3) continue;
    if (x > -60 && x < 330 && z > -70 && z < 26) continue; const e2 = 6, nx = Hraw(x - e2, z) - Hraw(x + e2, z), nz = Hraw(x, z - e2) - Hraw(x, z + e2), ny = 2 * e2 / Math.hypot(nx, 2 * e2, nz); albedo(x, y, z, ny); if (ALB_SW > 0.3) continue;
    const rk = ALB_RK, cl = vn(x * 0.025 + 3, z * 0.025 - 7); let sz = 0; if (rk > 0.45 && cl > 0.42 && R() < 0.5) sz = 7 + 20 * R() ** 1.5; else if (rk > 0.15 && rk < 0.6 && cl > 0.55 && R() < 0.3) sz = 1.2 + 3 * R(); if (!sz) continue;
    const my = meshH(x, z), mn = Math.min(meshH(x + sz * 0.6, z), meshH(x - sz * 0.6, z), meshH(x, z + sz * 0.6), meshH(x, z - sz * 0.6)); if (my - mn > sz * 0.9) continue;
    out.push({ x, y: my - sz * 0.3, z, s: [sz * (0.8 + 0.6 * R()), sz * (0.55 + 0.4 * R()), sz * (0.8 + 0.6 * R())], r: R() * 6.28, m: Math.floor(R() * 6), ny }); }
  // lakeshore + village edge stones
  for (let i = 0; i < SHORE.length; i += 2) { const p = SHORE[i]; if (p[0] > -5 && p[0] < 1.5 && p[2] < 32) continue; if (R() < 0.5) continue; const x = p[0] + (R() - 0.5) * 3, z = p[2] + (R() - 0.5) * 3, sz = 0.5 + 1.6 * R() ** 2; out.push({ x, y: Math.max(-0.2, Hraw(x, z)) - sz * 0.3, z, s: [sz * 1.2, sz * 0.7, sz], r: R() * 6.28, m: Math.floor(R() * 6), ny: 1, shore: 1 }); }
  // keep only the faces that stick out of the drawn terrain (painter's algorithm has no z-buffer)
  for (const o of out) { const M = ROCKM[o.m], cr = Math.cos(o.r), sr = Math.sin(o.r); o.keep = M.F.map(f => { let cx = 0, cy = 0, cz = 0; for (const i of f) { const v = M.V[i], x = v[0] * o.s[0], z = v[2] * o.s[2]; cx += o.x + x * cr - z * sr; cy += o.y + v[1] * o.s[1]; cz += o.z + x * sr + z * cr; } cx /= 3; cy /= 3; cz /= 3; return o.shore ? cy > -0.3 : cy > meshH(cx, cz) - 0.15; }); }
  return out; })());
function rocks3(c) { const sd = ENV.dir;
  for (const o of getRocks()) { const mx = Math.max(o.s[0], o.s[1], o.s[2]), d = depth(c, [o.x, o.y + o.s[1] * 0.3, o.z]); if (d < 0.8 || d > 1600) continue; if (c.f * mx / d < 2.5) continue; const q = P(c, [o.x, o.y, o.z]); if (!q || q[0] < -c.f * mx / d * 2 || q[0] > W + c.f * mx / d * 2 || q[1] < -300) continue;
    if (REFL && !o.shore && d > 400) continue;
    dlAdd(d, () => { const M = ROCKM[o.m], cr = Math.cos(o.r), sr = Math.sin(o.r), vis = sunVis(o.x, o.z, o.y + o.s[1]), ml = meshLit(o.x, o.z);
      const WV = M.V.map(v => { const x = v[0] * o.s[0], z = v[2] * o.s[2]; return [o.x + x * cr - z * sr, o.y + v[1] * o.s[1], o.z + x * sr + z * cr]; });
      const fl = []; for (let fi = 0; fi < M.F.length; fi++) { if (!o.keep[fi]) continue; const f = M.F[fi]; const a = WV[f[0]], b = WV[f[1]], e = WV[f[2]], u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], w = [e[0] - a[0], e[1] - a[1], e[2] - a[2]]; let n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]; const nl = Math.hypot(...n); n = n.map(v => v / nl);
        const cx = (a[0] + b[0] + e[0]) / 3, cy = (a[1] + b[1] + e[1]) / 3, cz = (a[2] + b[2] + e[2]) / 3; if ((cx - o.x) * n[0] + (cy - o.y) * n[1] + (cz - o.z) * n[2] < 0) n = n.map(v => -v); if (cy < -0.05 && !o.shore) continue; if (!REFL && (c.x - cx) * n[0] + (c.y - cy) * n[1] + (c.z - cz) * n[2] < 0) continue;
        const ndl = Math.max(0, n[0] * sd[0] + n[1] * sd[1] + n[2] * sd[2]), hs = hash2(o.m * 13 + f[0], f[1]), kk = 0.8 + 0.22 * n[1] + 0.35 * ndl * vis * ENV.day + 0.08 * (hs - 0.5);
        const lit = (o.shore ? [0.5, 0.47, 0.45].map((v, i) => v * (ENV.sunCol[i] * ndl * vis * 1.2 + ENV.amb[i] * (0.8 + 0.4 * n[1]) * 1.2)) : ml.map(v => v * kk)); fl.push([depth(c, [cx, cy, cz]), [a, b, e], rgb(aerial(lit, d, cy))]); }
      fl.sort((p, q2) => q2[0] - p[0]); for (const [, pts, col] of fl) poly3(c, pts, col, col, 0.8);
      // contact shadow
      if (false) { const g = P(c, [o.x, Hf(o.x, o.z) + 0.02, o.z]); if (g) { const rr = c.f * mx * 0.9 / d; ctx.save(); ctx.globalAlpha = 0.25; ctx.fillStyle = '#000'; ctx.beginPath(); ctx.ellipse(g[0], g[1], rr, rr * 0.25, 0, 0, 7); ctx.fill(); ctx.restore(); } } }); } }
function rockDetail(c, f, d, rk, mnY) { const step = d < 400 ? 7 : 14, fs = f.map(v => v.fs), lo = Math.min(...fs), hi = Math.max(...fs), vis = (f[0].vis + f[2].vis) / 2;
  const k = clamp((rk - 0.45) / 0.3) * (1 - clamp((d - 500) / 900)), lw = Math.max(0.8, Math.min(3, c.f * 0.35 / d)), fogk = 1 - clamp((d - FOG.near) / (FOG.far - FOG.near)) * FOG.max;
  ctx.save(); ctx.lineCap = 'round';
  for (let L = Math.ceil(lo / step) * step; L < hi; L += step) { if (hash2(L * 0.37, 3.1) < 0.45) continue; const seg = []; for (let i = 0; i < 4; i++) { const A = f[i], B = f[(i + 1) % 4], fa = A.fs, fb = B.fs; if ((fa - L) * (fb - L) < 0) { const u = (L - fa) / (fb - fa); const p = [lerp(A.p[0], B.p[0], u), lerp(A.p[1], B.p[1], u), lerp(A.p[2], B.p[2], u)]; if (p[1] >= 0) seg.push(p); } }
    if (seg.length !== 2) continue; const q0 = P(c, seg[0]), q1 = P(c, seg[1]); if (!q0 || !q1) continue; const wv = 1 + 0.6 * hash2(L, 7);
    ctx.globalAlpha = 0.5 * k * fogk; ctx.strokeStyle = 'rgb(28,22,26)'; ctx.lineWidth = lw * wv * 1.6; ctx.beginPath(); ctx.moveTo(q0[0], q0[1]); ctx.lineTo(q1[0], q1[1]); ctx.stroke();
    ctx.globalAlpha = (0.12 + 0.25 * vis * ENV.day) * k * fogk; ctx.strokeStyle = 'rgb(255,226,196)'; ctx.lineWidth = lw * 0.7; ctx.beginPath(); ctx.moveTo(q0[0], q0[1] - lw * 1.3); ctx.lineTo(q1[0], q1[1] - lw * 1.3); ctx.stroke(); }
  // vertical cracks
  const ix = Math.round(f[0].p[0]), iz = Math.round(f[0].p[2]); if (d < 700 && hash2(ix, iz) < 0.3) { const u = hash2(iz, ix), top = [lerp(f[3].p[0], f[2].p[0], u), lerp(f[3].p[1], f[2].p[1], u), lerp(f[3].p[2], f[2].p[2], u)], bot = [lerp(f[0].p[0], f[1].p[0], u), lerp(f[0].p[1], f[1].p[1], u), lerp(f[0].p[2], f[1].p[2], u)];
    const hiP = top[1] > bot[1] ? top : bot, loP = top[1] > bot[1] ? bot : top, mid = [lerp(loP[0], hiP[0], 0.5) + (hash2(ix + 1, iz) - 0.5) * 3, lerp(loP[1], hiP[1], 0.5), lerp(loP[2], hiP[2], 0.5)], qa = P(c, hiP), qm = P(c, mid), qb = P(c, loP);
    if (qa && qm && qb && loP[1] >= 0) { ctx.globalAlpha = 0.3 * k * fogk; ctx.strokeStyle = 'rgb(24,18,22)'; ctx.lineWidth = lw * 1.1; ctx.beginPath(); ctx.moveTo(qa[0], qa[1]); ctx.lineTo(qm[0], qm[1]); ctx.lineTo(qb[0], qb[1]); ctx.stroke(); } }
  ctx.restore(); }
// distant ranges (beyond the mesh) with snowy peaks, at fixed radius around the lake
function ranges3(c) { for (const [R0, hgt, seed, base] of [[2600, 520, 3, [0.5, 0.52, 0.66]], [1700, 380, 9, [0.36, 0.4, 0.48]]]) { const pts = [];
  for (let i = 0; i <= 160; i++) { const a = -Math.PI + i / 160 * Math.PI * 2, n = ridged(Math.cos(a) * 3 + seed, Math.sin(a) * 3 - seed, 5); pts.push([LK.cx + Math.sin(a) * R0, hgt * (0.25 + n * n * 1.1), LK.cz + Math.cos(a) * R0]); }
  for (let i = 0; i < 160; i++) { const a = pts[i], b = pts[i + 1], d = depth(c, a); if (d < 50) continue; const lit = mix3(base, ENV.fogCol, 0.55), col = mix3(lit, [0.98, 0.9, 0.9], 0);
    dlAdd(3e5 + R0, () => { poly3(c, [a, b, [b[0], -5, b[2]], [a[0], -5, a[2]]], rgb(aerial(col, 900, 0))); const sn = a[1] > hgt * 0.75 && b[1] > hgt * 0.7; if (sn) { const k = 0.16; poly3(c, [a, b, [b[0], b[1] * (1 - k), b[2]], [a[0], a[1] * (1 - k), a[2]]], rgb(mix3([0.98, 0.86, 0.82], ENV.fogCol, 0.25 + 0.6 * ENV.night))); } }); } } }
// ---------- sky ----------
function sunScreen(c) { return P(c, [c.x + ENV.dir[0] * 9000, c.y + ENV.dir[1] * 9000, c.z + ENV.dir[2] * 9000]); }
function sky3(c, t) { const hy = horizonY(c), g = ctx.createLinearGradient(0, hy - 1900, 0, hy + 30);
  g.addColorStop(0, rgb(ENV.skyTop)); g.addColorStop(0.6, rgb(ENV.skyMid)); g.addColorStop(1, rgb(ENV.skyHor)); ctx.fillStyle = g; ctx.fillRect(-50, -50, W + 100, H + 100);
  if (ENV.stars > 0) { const R = rng(5); for (let i = 0; i < 300; i++) { const az = R() * 6.283, el = 0.05 + R() * 1.2, p = P(c, [c.x + Math.sin(az) * Math.cos(el) * 4000, c.y + Math.sin(el) * 4000, c.z + Math.cos(az) * Math.cos(el) * 4000]); if (!p) continue; ctx.fillStyle = `rgba(230,235,255,${ENV.stars * (0.3 + 0.6 * R()) * (0.6 + 0.4 * Math.sin(t * 2 + i))})`; ctx.fillRect(p[0], p[1], 1.5 + R() * 2, 1.5 + R() * 2); } }
  const s = sunScreen(c);
  if (s && ENV.el > -0.08) { const k = sstep(-0.08, 0.02, ENV.el); const gg = ctx.createRadialGradient(s[0], s[1], 0, s[0], s[1], 800); gg.addColorStop(0, `rgba(255,236,190,${0.95 * k})`); gg.addColorStop(0.06, `rgba(255,200,130,${0.6 * k})`); gg.addColorStop(0.3, `rgba(255,160,100,${0.25 * k})`); gg.addColorStop(1, 'rgba(255,140,90,0)'); ctx.fillStyle = gg; ctx.fillRect(-50, -50, W + 100, H + 100);
    if (ENV.el > -0.02) { ctx.fillStyle = `rgba(255,${Math.round(lerp(240, 200, ENV.u))},${Math.round(lerp(200, 140, ENV.u))},${k})`; ctx.beginPath(); ctx.arc(s[0], s[1], 34 * c.f / 1150, 0, 7); ctx.fill(); } }
  // stratus clouds lit from below by the low sun
  const R = rng(12); for (let i = 0; i < 16; i++) { const az = -1.6 + R() * 3.4, el = 0.06 + R() * 0.32, w = 900 + R() * 1600, dir = [Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)], p = P(c, [c.x + dir[0] * 4000, c.y + dir[1] * 4000, c.z + dir[2] * 4000]); if (!p) continue;
    const near = Math.max(0, dir[0] * ENV.dir[0] + dir[1] * ENV.dir[1] + dir[2] * ENV.dir[2]), rw = w * c.f / 4000 * 1.6, lit = mix3(mix3([0.55, 0.5, 0.62], [1.0, 0.62, 0.45], ENV.day * (0.4 + 0.6 * near ** 3)), [0.1, 0.12, 0.2], ENV.night);
    ctx.save(); ctx.translate(p[0], p[1]); ctx.scale(1, 0.09 + R() * 0.06); const cg = ctx.createRadialGradient(0, rw * 0.15, 0, 0, 0, rw); cg.addColorStop(0, `rgba(${rgbs(lit)},${0.55 + 0.3 * R()})`); cg.addColorStop(1, `rgba(${rgbs(lit)},0)`); ctx.fillStyle = cg; ctx.fillRect(-rw, -rw, rw * 2, rw * 2); ctx.restore(); }
  return hy; }
// ---------- alpha-cut cedars (sugi): every branch gets its needles ----------
function bakeCedar(seed) { const R = rng(seed * 97 + 5), w = 150, h = 380; return offCanvas(w, h, () => {
  ctx.strokeStyle = '#3a2a1c'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(w / 2, h); ctx.lineTo(w / 2, h * 0.04); ctx.stroke(); ctx.lineCap = 'round';
  for (let i = 0; i < 30; i++) { const u = i / 29, y = lerp(h * 0.05, h * 0.86, u), r = (0.08 + 0.9 * u) * w * 0.46 * (0.82 + 0.36 * R());
    for (const sd of [-1, 1]) { if (R() < 0.12) continue; const ang = (sd < 0 ? Math.PI : 0) + sd * (0.25 + 0.2 * R()), ex = w / 2 + Math.cos(ang) * r, ey = y + Math.sin(0.25 + 0.2 * R()) * r * 0.55;
      ctx.strokeStyle = '#2b2016'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(w / 2, y); ctx.lineTo(ex, ey); ctx.stroke();
      const nn = Math.round(6 + r * 0.6); for (let k = 0; k < nn; k++) { const f = 0.2 + 0.8 * k / nn, px = lerp(w / 2, ex, f), py = lerp(y, ey, f), side = (px - w / 2) / (w / 2), litk = clamp(0.5 - side * 0.5 + (1 - u) * 0.2 + (R() - 0.5) * 0.3);
        const col = mix3([0.04, 0.1, 0.07], [0.2, 0.3, 0.12], litk); ctx.strokeStyle = rgb(col); ctx.lineWidth = 2.2;
        for (let j = 0; j < 4; j++) { const a = ang + (R() - 0.5) * 2.4 + 1.2, l = 4 + R() * 6; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + Math.cos(a) * l, py + Math.sin(a) * l + 2); ctx.stroke(); } } } } }); }
const CEDAR = [1, 2, 3, 4].map(bakeCedar);
// ---------- momiji (Japanese maple): red/orange autumn canopy, alpha-cut leaf clusters ----------
function bakeMaple(seed) { const R = rng(seed * 53 + 11), w = 300, h = 300; return offCanvas(w, h, () => { ctx.lineCap = 'round';
  ctx.strokeStyle = '#3a2618'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(w / 2, h); ctx.quadraticCurveTo(w / 2 - 10, h * 0.7, w / 2 + 4, h * 0.5); ctx.stroke();
  for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * 0.42 + (R() - 0.5) * 0.2, l = 60 + R() * 50; ctx.lineWidth = 6 - i % 3; ctx.beginPath(); ctx.moveTo(w / 2 + 2, h * 0.55); ctx.lineTo(w / 2 + Math.cos(a) * l, h * 0.55 + Math.sin(a) * l * 0.8); ctx.stroke(); }
  const pal = ['#c41a12', '#e0301a', '#f05a1e', '#a81414', '#f48a24', '#d42a16'];
  for (let k = 0; k < 900; k++) { const a = R() * 6.283, rr = Math.sqrt(R()), cx = w / 2 + Math.cos(a) * rr * w * 0.44, cy = h * 0.36 + Math.sin(a) * rr * h * 0.26; const up = clamp(1 - (cy - h * 0.1) / (h * 0.5));
    ctx.fillStyle = pal[Math.floor(R() * pal.length)]; ctx.globalAlpha = 1; ctx.save(); ctx.translate(cx, cy); ctx.rotate(R() * 6.283); const s = 4 + R() * 3; ctx.beginPath(); for (let p = 0; p < 5; p++) { const pa = p / 5 * 6.283; ctx.lineTo(Math.cos(pa) * s, Math.sin(pa) * s); ctx.lineTo(Math.cos(pa + 0.63) * s * 0.4, Math.sin(pa + 0.63) * s * 0.4); } ctx.fill();
    if (up < 0.4) { ctx.fillStyle = 'rgba(40,0,10,0.25)'; ctx.fill(); } ctx.restore(); } }); }
const MAPLE = [1, 2, 3].map(bakeMaple);
const MAPLES = [[-22, 9.6, 1.0], [-2, 8.6, 0.85], [22, 9.2, 1.1], [40, 9.6, 0.9], [58, 9.0, 1.0], [-10.5, 21.6, 0.9], [11, 22.0, 1.0], [-31, 21.4, 1.15], [30, 21.8, 0.85]];
function maples3(c) { for (let i = 0; i < MAPLES.length; i++) { const [x, z, sc] = MAPLES[i], y = Hf(x, z), hgt = 6.5 * sc, d = depth(c, [x, y + hgt / 2, z]); if (d < 1.2 || d > 900) continue;
  dlAdd(d, () => { const q = P(c, [x, y, z]); if (!q) return; const hp = c.f * hgt / q[2], wp = hp; if (q[0] < -wp || q[0] > W + wp) return; const img = MAPLE[i % 3], vis = sunVis(x, z, y + 4);
    ctx.save(); ctx.translate(q[0], q[1]); if (i % 2) ctx.scale(-1, 1); ctx.drawImage(img, -wp / 2, -hp, wp, hp); const dark = clamp(1 - (vis * ENV.day * 0.8 + 0.3)) - ENV.night * 0.1; if (dark > 0.04) { ctx.globalAlpha = Math.min(0.8, dark * 0.8 + ENV.night * 0.3); ctx.drawImage(silhouette(img, qcol(ENV.amb.map(v => v * 0.4))), -wp / 2, -hp, wp, hp); }
    const fk = clamp((q[2] - FOG.near) / (FOG.far - FOG.near)) * FOG.max; if (fk > 0.03) { ctx.globalAlpha = fk * 0.8; ctx.drawImage(silhouette(img, qcol(ENV.fogCol)), -wp / 2, -hp, wp, hp); }
    if (vis > 0.3 && ENV.day > 0.2) { ctx.globalAlpha = 0.35 * vis * ENV.day; ctx.globalCompositeOperation = 'lighter'; ctx.drawImage(silhouette(img, 'rgb(150,60,10)'), -wp / 2, -hp, wp, hp); } ctx.restore(); }); } }
const SILC = new Map();
function silhouette(img, col) { let m = SILC.get(img); if (!m) { m = new Map(); SILC.set(img, m); } let s = m.get(col); if (!s) { s = offCanvas(img.width, img.height, (w, h) => { ctx.drawImage(img, 0, 0); ctx.globalCompositeOperation = 'source-atop'; ctx.fillStyle = col; ctx.fillRect(0, 0, w, h); }); m.set(col, s); } return s; }
const qcol = a => rgb(a.map(v => Math.round(v * 24) / 24));
const TREES = (() => { const out = []; for (let gx = -700; gx < 700; gx += 8) for (let gz = -250; gz < 900; gz += 8) { const x = gx + hash2(gx, gz) * 9, z = gz + hash2(gz, gx + 3) * 9, y = Hraw(x, z);
  if (y < 2.5 || y > 190 + 50 * vn(x * 0.02, z * 0.02)) continue; if (lakeQ(x, z) < 1.06) continue; if (x > -60 && x < 330 && z > -44 && z < 30) continue; const e = 3, sl = Math.hypot(Hraw(x + e, z) - Hraw(x - e, z), Hraw(x, z + e) - Hraw(x, z - e)) / (2 * e); if (sl > ((x < -60 && z < 120) || z < -60 ? 4.5 : 1.3)) continue;
  if (fbm(x * 0.012, z * 0.012, 3) < (z < -60 || x < -60 ? 0.22 : 0.36) + 0.15 * sl) continue; { const e2 = 7, nx = Hraw(x - e2, z) - Hraw(x + e2, z), nz = Hraw(x, z - e2) - Hraw(x, z + e2), ny = 2 * e2 / Math.hypot(nx, 2 * e2, nz); albedo(x, y, z, ny); if (ALB_RK > 0.35 || ALB_SW > 0.2) continue; } out.push({ x, y, z, s: 0.75 + hash2(gz * 3, gx) * 0.6, v: Math.floor(hash2(gx + 7, gz) * 4) }); } return out; })();
function cedars3(c, opt = {}) { const flip = (ENV.dir[0] * c.cy - ENV.dir[2] * c.sy) > 0; const shade = ENV.amb.map(v => v * 0.55);
  for (const tr of TREES) { const hgt = 24 * tr.s, d = depth(c, [tr.x, tr.y + hgt / 2, tr.z]); if (d < 6 || d > 2400) continue; const q = P(c, [tr.x, tr.y - 1, tr.z]); if (!q) continue; const hp = c.f * hgt / d; if (q[0] < -hp || q[0] > W + hp || q[1] < -10 || q[1] - hp > H + 10) continue; if (hp < 1.5) continue;
    dlAdd(d, () => { const img = CEDAR[tr.v], wp = hp * img.width / img.height, vis = sunVis(tr.x, tr.z, tr.y + 8); ctx.save(); ctx.translate(q[0], q[1]); if (flip) ctx.scale(-1, 1);
      ctx.drawImage(img, -wp / 2, -hp, wp, hp); const dark = clamp(1 - (vis * ENV.day * 0.75 + 0.25)); if (dark > 0.04) { ctx.globalAlpha = dark * 0.85; ctx.drawImage(silhouette(img, qcol(shade)), -wp / 2, -hp, wp, hp); }
      const fk = clamp((d - FOG.near) / (FOG.far - FOG.near)) * FOG.max * (0.55 + 0.45 * Math.exp(-tr.y / 160)); if (fk > 0.03) { ctx.globalAlpha = fk * 0.85; ctx.drawImage(silhouette(img, qcol(ENV.fogCol)), -wp / 2, -hp, wp, hp); }
      if (vis > 0.3 && ENV.day > 0.2 && hp > 40) { ctx.globalAlpha = 0.22 * vis * ENV.day; ctx.globalCompositeOperation = 'lighter'; ctx.drawImage(silhouette(img, 'rgb(120,60,20)'), -wp / 2 - wp * 0.04, -hp, wp, hp); }
      ctx.restore(); }); } }
// ---------- instanced near vegetation (a few baked tufts copied thousands of times) + SSS ----------
function bakeTuft(seed, kind) { const R = rng(seed * 131 + kind.length * 7), w = 160, h = kind === 'susuki' ? 260 : 140; const base = offCanvas(w, h, () => { ctx.lineCap = 'round';
    const n = kind === 'susuki' ? 16 : 22; for (let i = 0; i < n; i++) { const a = (R() - 0.5) * 1.3, len = h * (0.45 + 0.5 * R()) * (kind === 'susuki' ? 0.75 : 1), x0 = w / 2 + (R() - 0.5) * 22, tx = x0 + Math.sin(a) * len * 0.7, ty = h - Math.cos(a) * len * 0.95;
      const g = ctx.createLinearGradient(0, h, 0, ty); g.addColorStop(0, '#2c3418'); g.addColorStop(1, kind === 'susuki' ? '#9c9a5a' : '#8a9440'); ctx.strokeStyle = g; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(x0, h); ctx.quadraticCurveTo(x0 + Math.sin(a) * len * 0.2, h - len * 0.6, tx, ty); ctx.stroke(); }
    if (kind === 'susuki') for (let i = 0; i < 6; i++) { const x0 = w / 2 + (R() - 0.5) * 40, top = h * (0.02 + R() * 0.12), lean = (R() - 0.3) * 40; ctx.strokeStyle = '#6a6238'; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(w / 2 + (R() - 0.5) * 10, h); ctx.quadraticCurveTo(x0, h * 0.5, x0 + lean, top + 30); ctx.stroke();
      for (let k = 0; k < 26; k++) { const u = k / 26, px = x0 + lean + lean * 0.3 * u, py = top + 30 + u * 70; ctx.strokeStyle = `rgba(226,214,180,${0.75})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + (k % 2 ? 1 : -1) * (6 + R() * 7) + lean * 0.15, py - 10 - R() * 6); ctx.stroke(); } }
    if (kind === 'lily') for (let i = 0; i < 3; i++) { const x0 = w / 2 + (R() - 0.5) * 70, top = h * (0.12 + R() * 0.25); ctx.strokeStyle = '#3c5a24'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x0, h); ctx.lineTo(x0 + (R() - 0.5) * 8, top); ctx.stroke();
      for (let p = 0; p < 7; p++) { const a = -Math.PI / 2 + (p - 3) * 0.48, l = 20 + R() * 6; ctx.strokeStyle = '#c4141c'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x0, top); ctx.quadraticCurveTo(x0 + Math.cos(a) * l * 0.8, top + Math.sin(a) * l * 0.5 - 6, x0 + Math.cos(a) * l, top + Math.sin(a) * l * 0.3 + 6); ctx.stroke();
        ctx.strokeStyle = '#e8384a'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x0, top); ctx.quadraticCurveTo(x0 + Math.cos(a) * l * 1.2, top + Math.sin(a) * l * 1.1 - 14, x0 + Math.cos(a) * l * 1.35, top + Math.sin(a) * l * 1.0 - 4); ctx.stroke(); } } });
    if (kind === 'cosmos') { const pal = [['#f27fb0', '#c94c86'], ['#fbf3f6', '#d8c2cc'], ['#d63c8c', '#9e1f62'], ['#f6a6c8', '#d06f9c']];
      for (let i = 0; i < 6; i++) { const x0 = w / 2 + (R() - 0.5) * 60, top = h * (0.08 + R() * 0.3), lean = (R() - 0.5) * 26; ctx.strokeStyle = '#3f5c26'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(w / 2 + (R() - 0.5) * 16, h); ctx.quadraticCurveTo(x0, h * 0.6, x0 + lean, top); ctx.stroke();
        const [pc, pe] = pal[Math.floor(R() * pal.length)], fx = x0 + lean, fy = top, pr = 9 + R() * 3; ctx.save(); ctx.translate(fx, fy); ctx.scale(1, 0.72 + R() * 0.25);
        for (let p = 0; p < 8; p++) { ctx.rotate(Math.PI / 4); ctx.fillStyle = pc; ctx.strokeStyle = pe; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(pr * 0.6, 0, pr * 0.62, pr * 0.3, 0, 0, 7); ctx.fill(); ctx.stroke(); }
        ctx.fillStyle = '#f2c230'; ctx.beginPath(); ctx.arc(0, 0, pr * 0.3, 0, 7); ctx.fill(); ctx.restore(); } }
  // translucency map: light transmitted through thin plumes / petals (SSS) — bright, saturated, blurred
  const sss = offCanvas(w, h, (ww, hh) => { ctx.filter = 'blur(1.5px)'; ctx.drawImage(base, 0, 0); ctx.filter = 'none'; ctx.globalCompositeOperation = 'source-atop'; ctx.fillStyle = kind === 'cosmos' ? 'rgb(255,120,180)' : kind === 'lily' ? 'rgb(255,70,40)' : kind === 'susuki' ? 'rgb(255,200,120)' : 'rgb(190,200,60)'; ctx.fillRect(0, 0, ww, hh); });
  return { base, sss, w, h, mh: kind === 'susuki' ? 1.5 : kind === 'lily' ? 0.55 : kind === 'cosmos' ? 0.85 : 0.6 }; }
const TUFT = { grass: [1, 2, 3, 4].map(i => bakeTuft(i, 'grass')), susuki: [1, 2, 3].map(i => bakeTuft(i, 'susuki')), lily: [1, 2, 3].map(i => bakeTuft(i, 'lily')), cosmos: [1, 2, 3, 4].map(i => bakeTuft(i, 'cosmos')) };
// areas kept free of vegetation (pier, props) — filled by the story file
const CLEAR_R = []; const isClear = (x, z) => CLEAR_R.some(r => x > r[0] && x < r[1] && z > r[2] && z < r[3]);
function flora3(c, t, opt = {}) { const rad = opt.rad || 30, cell = 0.8, cx = Math.round(c.x / cell), cz = Math.round(c.z / cell), n = Math.ceil(rad / cell), wind = opt.wind ?? 1;
  const vdx = Math.sin(Math.atan2(c.sy, c.cy)), vdz = Math.cos(Math.atan2(c.sy, c.cy));
  for (let gx = -n; gx <= n; gx++) for (let gz = -n; gz <= n; gz++) { const ix = cx + gx, iz = cz + gz, x = (ix + hash2(ix, iz)) * cell, z = (iz + hash2(iz, ix + 1)) * cell;
    if ((x - c.x) * vdx + (z - c.z) * vdz < 0.5) continue; const dd = Math.hypot(x - c.x, z - c.z); if (dd > rad) continue;
    const y = Hg(x, z); if (y < 0.08 || y > 4) continue; if (z > ROAD.z0 - 0.6 && z < ROAD.z1 + 0.5 && x > ROAD.x0) continue; if ((opt.clear && opt.clear(x, z)) || isClear(x, z)) continue;
    const bank = z > ROAD.z1 && lakeQ(x, z) > 1, nz = vn(x * 0.25, z * 0.25), r = hash2(ix * 3, iz * 5);
    const cos = vn(x * 0.12 + 40, z * 0.12), kind = bank && nz > 0.62 && r < 0.6 ? 'lily' : !bank && cos > 0.6 && r < 0.75 ? 'cosmos' : bank && cos > 0.68 && r < 0.4 ? 'cosmos' : (bank && r < 0.35) || (nz < 0.3 && r < 0.3) ? 'susuki' : 'grass'; if (kind === 'grass' && r > 0.9) continue;
    const S = TUFT[kind][Math.floor(hash2(ix + 9, iz) * TUFT[kind].length)], s = (0.75 + 0.5 * hash2(iz, ix * 7)), hgt = S.mh * s, p = [x, y, z], d = depth(c, [x, y + hgt / 2, z]); if (d < (opt.minD ?? 0.7)) continue;
    dlAdd(d, () => { const q = P(c, p); if (!q) return; const hp = c.f * hgt / q[2], wp = hp * S.w / S.h; if (q[0] < -wp || q[0] > W + wp || q[1] < 0 || q[1] - hp > H) return;
      const vis = sunVis(x, z), sw = wind * (Math.sin(t * 1.6 + x * 0.5 + z * 0.3) * 0.12 + Math.sin(t * 3.1 + x) * 0.03);
      ctx.save(); ctx.translate(q[0], q[1]); ctx.transform(r > 0.5 ? 1 : -1, 0, sw, 1, 0, 0); ctx.drawImage(S.base, -wp / 2, -hp, wp, hp);
      const lightK = clamp(vis * ENV.day * 0.8 + 0.2 - ENV.night * 0.2), dark = 1 - lightK; if (dark > 0.05) { ctx.globalAlpha = dark * 0.45; ctx.drawImage(silhouette(S.base, qcol(ENV.amb.map(v => v * 0.45))), -wp / 2, -hp, wp, hp); }
      // SSS: transmission when looking toward the sun through the plant
      const vx = x - c.x, vy = y + hgt - c.y, vz = z - c.z, vl = Math.hypot(vx, vy, vz), back = Math.max(0, (vx * ENV.dir[0] + vy * ENV.dir[1] + vz * ENV.dir[2]) / vl), tr = back ** 3 * vis * ENV.day;
      if (tr > 0.03) { ctx.globalAlpha = Math.min(1, tr * 1.3); ctx.globalCompositeOperation = 'lighter'; ctx.drawImage(S.sss, -wp / 2, -hp, wp, hp); }
      ctx.restore(); }); } }
// ---------- lake: planar reflection + animated normals + fresnel + sun glitter ----------
const SHORE = (() => { const pts = []; for (let i = 0; i < 220; i++) { const th = i / 220 * Math.PI * 2; let lo = 0.3, hi = 3; for (let k = 0; k < 30; k++) { const m = (lo + hi) / 2, x = LK.cx + Math.cos(th) * LK.rx * m, z = LK.cz + Math.sin(th) * LK.rz * m; if (Hraw(x, z) < 0) lo = m; else hi = m; } const m = hi + 0.02; pts.push([LK.cx + Math.cos(th) * LK.rx * m, 0, LK.cz + Math.sin(th) * LK.rz * m]); } return pts; })();
const RB = document.createElement('canvas'); RB.width = W; RB.height = H; const WB = document.createElement('canvas'); WB.width = W; WB.height = H;
function mirrorCam(c) { return Object.assign({}, c, { y: -c.y, sp: -c.sp }); }
function waveN(x, z, t, amp) { let nx = 0, nz = 0; for (const [kx, kz, sp, a] of [[0.9, 0.35, 1.3, 1], [-0.4, 1.1, 1.7, 0.7], [1.7, -0.9, 2.3, 0.4], [0.3, 2.6, 3.1, 0.25]]) { const ph = kx * x + kz * z - sp * t; nx += a * kx * Math.cos(ph); nz += a * kz * Math.cos(ph); } return [nx * amp, nz * amp]; }
function renderWater(c, t, world, opt = {}) { const amp = opt.amp ?? 0.03;
  // 1) planar reflection: the whole world seen from the mirrored camera, flipped about the principal point
  const sv = ctx; ctx = RB.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H); ctx.setTransform(1, 0, 0, -1, 0, 2 * c.oy); REFL = true; const mc = mirrorCam(c); try { world(mc); } finally { REFL = false; } ctx.setTransform(1, 0, 0, 1, 0, 0); ctx = sv;
  // 2) animated normals: displace reflection rows/segments by the wave normal at the water point under each pixel
  const wc = WB.getContext('2d'); wc.setTransform(1, 0, 0, 1, 0, 0); wc.clearRect(0, 0, W, H); const hy = horizonY(c);
  wc.fillStyle = rgb(mix3([0.05, 0.12, 0.16], ENV.skyMid, 0.25)); wc.fillRect(0, hy, W, H - hy);
  const step = 3, segs = 6;
  for (let y = Math.floor(hy); y < H; y += step) { const dy = (y - c.oy) / c.f, vy = -(dy * c.cp + c.sp), vz0 = c.cp - dy * c.sp; if (vy >= -0.0005) { wc.drawImage(RB, 0, y, W, step, 0, y, W, step); continue; }
    const tt = c.y / -vy, dist = tt * Math.hypot(vz0, 0); for (let s = 0; s < segs; s++) { const sx = s * W / segs, dx = (sx + W / segs / 2 - c.ox) / c.f, wx = c.x + (dx * c.cy + vz0 * c.sy) * tt, wz = c.z + (-dx * c.sy + vz0 * c.cy) * tt;
      const [nx, nz] = waveN(wx, wz, t, amp), ox = nx * c.f * 0.6 / Math.max(6, dist), oy = nz * c.f * 0.45 / Math.max(6, dist); wc.drawImage(RB, sx, clamp(y + oy, 0, H - step), W / segs + 1, step, sx + ox, y, W / segs + 1, step); } }
  // 3) fresnel: grazing angles reflect everything, steep angles show the dark water body
  const fr = wc.createLinearGradient(0, hy, 0, H); fr.addColorStop(0, 'rgba(8,22,30,0.0)'); fr.addColorStop(0.15, 'rgba(8,22,30,0.12)'); fr.addColorStop(1, `rgba(8,22,30,${opt.deep ?? 0.45})`); wc.fillStyle = fr; wc.fillRect(0, hy, W, H - hy);
  // 4) sun glitter on the wave facets
  const ms = P(c, [c.x + ENV.dir[0] * 9000, c.y - ENV.dir[1] * 9000, c.z + ENV.dir[2] * 9000]);
  if (ms && ENV.day > 0.05) { const R = rng(Math.floor(t * 12) * 3 + 1); wc.save(); wc.globalCompositeOperation = 'lighter'; const n = Math.round(260 * Math.min(1, amp / 0.02 + 0.15));
    for (let i = 0; i < n; i++) { const yy = ms[1] + Math.pow(R(), 1.6) * (H - ms[1]), spread = 30 + (yy - ms[1]) * 0.45, xx = ms[0] + (R() - 0.5) * 2 * spread * (0.4 + R()), k = (1 - Math.abs(xx - ms[0]) / spread / 1.4) * ENV.day; if (k <= 0 || yy < hy) continue; wc.fillStyle = `rgba(255,${Math.round(200 + 40 * R())},150,${0.7 * k * R()})`; wc.beginPath(); wc.ellipse(xx, yy, 2 + R() * 7 * (yy - hy) / 600, 1 + R() * 1.6, 0, 0, 7); wc.fill(); }
    const gl = wc.createLinearGradient(ms[0] - 120, 0, ms[0] + 120, 0); gl.addColorStop(0, 'rgba(255,170,90,0)'); gl.addColorStop(0.5, `rgba(255,180,100,${0.32 * ENV.day})`); gl.addColorStop(1, 'rgba(255,170,90,0)'); wc.fillStyle = gl; wc.fillRect(ms[0] - 120, Math.max(hy, ms[1]), 240, H); wc.restore(); }
  // ripple rings (events)
  if (opt.rings) for (const [x, z, t0] of opt.rings) { const k = t - t0; if (k < 0 || k > 3) continue; for (let j = 0; j < 3; j++) { const r = (k - j * 0.35) * 1.6; if (r <= 0) continue; wc.strokeStyle = `rgba(255,230,200,${0.35 * (1 - k / 3)})`; wc.lineWidth = 2; wc.beginPath(); for (let a = 0; a <= 40; a++) { const q = P(c, [x + Math.cos(a / 40 * 6.283) * r, 0, z + Math.sin(a / 40 * 6.283) * r]); if (q) a ? wc.lineTo(q[0], q[1]) : wc.moveTo(q[0], q[1]); } wc.stroke(); } }
}
function lake3(c) { dlAdd(2e5, () => { const vs = SHORE.map(p => toCam(c, p)); const cl = clipNear(vs); if (cl.length < 3) return; ctx.save(); ctx.beginPath(); cl.forEach((v, i) => { const q = prj(c, v); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }); ctx.closePath(); ctx.clip(); ctx.drawImage(WB, 0, 0); ctx.restore(); }); }
// ---------- volumetric fog: lit mist slabs over the lake (Henyey-Greenstein in-scattering) ----------
function hg(ct, g) { return (1 - g * g) / Math.pow(1 + g * g - 2 * g * ct, 1.5) / 4 / Math.PI * 4; }
function mist3(c, t, opt = {}) { const dens = opt.dens ?? 1; if (dens <= 0) return; const R = rng(opt.seed || 21);
  for (let i = 0; i < (opt.n || 150); i++) { const x = LK.cx + (R() - 0.5) * LK.rx * 1.9 + t * (0.6 + R() * 0.8), z = (opt.z0 ?? 20) + R() * (opt.z1 ?? 180), y = (opt.y0 ?? 0.3) + R() * (opt.hy ?? 3.5), w = 18 + R() * 30;
    if (opt.lakeOnly !== false && lakeQ(x, z) > 1.08) continue; const nd = fbm(x * 0.012 + t * 0.03, z * 0.02, 3); if (nd < 0.38) continue;
    const d = depth(c, [x, y, z]); if (d < 12) continue; const a0 = (nd - 0.38) * 1.2 * dens * (opt.a ?? 0.22);
    dlAdd(d - 0.5, () => { const q = P(c, [x, y, z]); if (!q) return; const rw = c.f * w / q[2]; if (q[0] < -rw || q[0] > W + rw) return; const vx = x - c.x, vy = y - c.y, vz = z - c.z, vl = Math.hypot(vx, vy, vz), ct = (vx * ENV.dir[0] + vy * ENV.dir[1] + vz * ENV.dir[2]) / vl;
      const ph = hg(ct, 0.55), col = mix3(mix3(ENV.amb.map(v => v * 1.5), ENV.fogCol, 0.6), ENV.sunCol.map(v => v * 0.9), clamp(ph * 0.35) * ENV.day * sunVis(x, z, y + 2)), a = clamp(a0 * (0.5 + 0.5 * clamp(ph * 0.3)));
      ctx.save(); ctx.translate(q[0], q[1]); ctx.scale(1, 0.16); const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rw); g.addColorStop(0, `rgba(${rgbs(col)},${a})`); g.addColorStop(1, `rgba(${rgbs(col)},0)`); ctx.fillStyle = g; ctx.fillRect(-rw, -rw, rw * 2, rw * 2); ctx.restore(); }); } }
// ---------- post: god rays (screen-space radial scattering) + bloom on emissive / bright pixels ----------
const PB = document.createElement('canvas'); PB.width = 270; PB.height = 480; const PB2 = document.createElement('canvas'); PB2.width = 270; PB2.height = 480;
function godRays(c, a = 0.5) { const s = sunScreen(c); if (!s || ENV.el < -0.04 || a <= 0) return; const sx = s[0] / 4, sy = s[1] / 4; if (sx < -200 || sx > 470 || sy < -300 || sy > 600) return;
  const p = PB.getContext('2d'), p2 = PB2.getContext('2d'); p.setTransform(1, 0, 0, 1, 0, 0); p.globalCompositeOperation = 'copy'; p.filter = 'brightness(0.62) contrast(6) saturate(1.4)'; p.drawImage(cv, 0, 0, 270, 480); p.filter = 'none'; p.globalCompositeOperation = 'source-over';
  p2.setTransform(1, 0, 0, 1, 0, 0); p2.clearRect(0, 0, 270, 480); p2.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 14; i++) { const k = 1 + i * 0.045; p2.globalAlpha = 0.16 * (1 - i / 14); p2.setTransform(k, 0, 0, k, sx * (1 - k), sy * (1 - k)); p2.drawImage(PB, 0, 0); }
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = a * sstep(-0.04, 0.03, ENV.el); ctx.filter = 'blur(6px)'; ctx.drawImage(PB2, 0, 0, W, H); ctx.restore(); }
function bloom(a = 0.55, thr = 0.62) { const p = PB.getContext('2d'); p.setTransform(1, 0, 0, 1, 0, 0); p.globalCompositeOperation = 'copy'; p.filter = `brightness(${thr}) contrast(5)`; p.drawImage(cv, 0, 0, 270, 480); p.filter = 'blur(5px)'; p.drawImage(PB, 0, 0); p.filter = 'none';
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = a; ctx.filter = 'blur(10px)'; ctx.drawImage(PB, 0, 0, W, H); ctx.globalAlpha = a * 0.6; ctx.filter = 'blur(34px)'; ctx.drawImage(PB, 0, 0, W, H); ctx.restore(); }
// emissive point (window, lamp, vending machine) — drawn in the list, bright core + halo (bloom picks it up)
function emis3(c, p, r, col, a, bias = -0.2) { if (a <= 0.01) return; const d = depth(c, p); if (d < 0.3) return; dlAdd(d + bias, () => { const q = P(c, p); if (!q) return; const rr = c.f * r / q[2]; const g = ctx.createRadialGradient(q[0], q[1], 0, q[0], q[1], rr); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(0.25, `rgba(${col},${a * 0.45})`); g.addColorStop(1, `rgba(${col},0)`); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g; ctx.fillRect(q[0] - rr, q[1] - rr, rr * 2, rr * 2); ctx.restore(); }); }
// ---------- village: road, guardrail, poles, minka houses, vending machine, torii, lantern ----------
function litc(col, x, z, k = 1) { const a = hex(col).map(v => v / 255), vis = sunVis(x, z); return '#' + a.map((v, i) => Math.round(clamp(v * (ENV.sunCol[i] * 0.55 * vis * k + ENV.amb[i] * 0.95)) * 255).toString(16).padStart(2, '0')).join(''); }
function road3(c) { const zc = (ROAD.z0 + ROAD.z1) / 2; for (let x = ROAD.x0; x < 330; x += 2) { const d = depth(c, [x + 1, 0, zc]); if (d < -6 || d > 420) continue;
    const pn = vn(x * 0.13, 3.7), tone = 0.86 + 0.22 * pn, col = litc('#8c8078', x, zc, tone), col2 = litc('#72685f', x, zc, tone), sh = litc('#9a8c72', x, zc), near = d < 3;
    dlAdd(1e5 - 2 + d * 1e-4, () => {
      for (const [za, zb] of [[ROAD.z0 - 0.55, ROAD.z0], [ROAD.z1, ROAD.z1 + 0.5]]) poly3(c, [[x, 0.04, za], [x + 2.03, 0.04, za], [x + 2.03, 0.04, zb], [x, 0.04, zb]], sh, sh, 0.6);
      poly3(c, [[x, 0.06, ROAD.z0], [x + 2.03, 0.06, ROAD.z0], [x + 2.03, 0.06, ROAD.z1], [x, 0.06, ROAD.z1]], col, col, 0.6);
      // wheel tracks (darker, polished)
      for (const zt of [ROAD.z0 + 1.1, ROAD.z0 + 1.9, ROAD.z1 - 1.9, ROAD.z1 - 1.1]) poly3(c, [[x, 0.065, zt - 0.28], [x + 2.03, 0.065, zt - 0.28], [x + 2.03, 0.065, zt + 0.28], [x, 0.065, zt + 0.28]], col2, col2, 0.3);
      if (d < 22) { for (let i = 0; i < 40; i++) { const sx = x + hash2(i, Math.round(x) * 3) * 2, sz = lerp(ROAD.z0, ROAD.z1, hash2(Math.round(x) + i * 7, 5)), q = P(c, [sx, 0.07, sz]); if (!q) continue; const rr = Math.max(0.8, c.f * 0.025 / q[2]); ctx.fillStyle = i % 2 ? 'rgba(255,240,225,0.13)' : 'rgba(10,8,12,0.18)'; ctx.fillRect(q[0], q[1], rr * 1.6, rr * 0.7); } }
      if (hash2(Math.round(x), 7) > 0.8) { const pz = lerp(ROAD.z0 + 0.6, ROAD.z1 - 1.6, hash2(Math.round(x), 3)), pc = litc('#2f2e31', x, zc); poly3(c, [[x + 0.2, 0.068, pz], [x + 1.6, 0.068, pz + 0.1], [x + 1.4, 0.068, pz + 0.9], [x + 0.3, 0.068, pz + 0.8]], pc, pc, 0.3); }
      if (!near && d < 60 && hash2(Math.round(x), 11) > 0.6) { const cz = lerp(ROAD.z0 + 0.5, ROAD.z1 - 0.5, hash2(Math.round(x), 13)); line3(c, [x + 0.1, 0.07, cz], [x + 0.9, 0.07, cz + 0.25], 'rgba(15,14,16,0.55)', 0.025); line3(c, [x + 0.9, 0.07, cz + 0.25], [x + 1.7, 0.07, cz - 0.1], 'rgba(15,14,16,0.55)', 0.02); }
      if (!near) { const lw = litc('#e4e0d2', x, zc); line3(c, [x, 0.07, ROAD.z1 - 0.3], [x + 2, 0.07, ROAD.z1 - 0.3], lw, 0.14); line3(c, [x, 0.07, ROAD.z0 + 0.3], [x + 2, 0.07, ROAD.z0 + 0.3], lw, 0.14);
        if (Math.round(x) % 6 === 0) line3(c, [x, 0.072, zc], [x + 3, 0.072, zc], lw, 0.13); } }); } }
// dense ground-level grass blades near the camera (texture for the meadow)
function grassField(c, t, opt = {}) { const rad = opt.rad || 22, cell = 0.32, cx = Math.round(c.x / cell), cz = Math.round(c.z / cell), n = Math.ceil(rad / cell), wind = opt.wind ?? 1;
  const vdx = Math.sin(Math.atan2(c.sy, c.cy)), vdz = Math.cos(Math.atan2(c.sy, c.cy));
  for (let gx = -n; gx <= n; gx++) for (let gz = -n; gz <= n; gz++) { const ix = cx + gx, iz = cz + gz, x = (ix + hash2(ix * 7, iz)) * cell, z = (iz + hash2(iz * 3, ix)) * cell;
    if ((x - c.x) * vdx + (z - c.z) * vdz < 0.6) continue; const dd = Math.hypot(x - c.x, z - c.z); if (dd > rad) continue;
    const y = Hg(x, z); if (y < 0.06 || y > 4) continue; if (z > ROAD.z0 - 0.6 && z < ROAD.z1 + 0.55 && x > ROAD.x0) continue; if ((opt.clear && opt.clear(x, z)) || isClear(x, z)) continue;
    const d = depth(c, [x, y, z]); if (d < (opt.minD ?? 1.6)) continue; const r = hash2(ix, iz * 9), nz = fbm(x * 0.18, z * 0.18, 2), hb = 0.12 + 0.14 * r + 0.08 * nz;
    const lk = 0.7 + 0.5 * nz + 0.25 * r, gl = groundLit(x, z), ca = rgbK(gl, 1.0 + 0.35 * lk, [0.92, 1.08, 0.78]), cb = rgbK(gl, 1.3 + 0.4 * r, [1.15, 1.08, 0.72]), cd = rgbK(gl, 0.68, [0.9, 1, 0.9]);
    dlAdd(1e5 - 3 + d * 1e-4, () => { const q = P(c, [x, y, z]); if (!q || q[1] < 0 || q[1] > H + 10) return; const hp = c.f * hb / q[2]; if (hp < 1.2) return; const sw = wind * Math.sin(t * 1.8 + x * 0.7 + z * 0.4) * 0.25 * hp;
      ctx.lineCap = 'round'; ctx.lineWidth = Math.max(1.2, hp * 0.15);
      for (let b = 0; b < 7; b++) { const ox = (hash2(ix + b, iz - b) - 0.5) * hp * 1.4, lean = (hash2(ix - b, iz + b) - 0.5) * hp * 0.7 + sw; ctx.strokeStyle = b % 3 === 2 ? cb : b === 0 ? cd : ca; ctx.beginPath(); ctx.moveTo(q[0] + ox, q[1]); ctx.quadraticCurveTo(q[0] + ox + lean * 0.3, q[1] - hp * 0.6, q[0] + ox + lean, q[1] - hp * (0.8 + 0.3 * hash2(b, ix))); ctx.stroke(); } }); } }
function rail3(c) { const z = ROAD.z1 + 0.7; for (let x = ROAD.x0 + 2; x < 300; x += 2.5) { const d = depth(c, [x, 0.5, z]); if (d < 0.5 || d > 300) continue; box3(c, x, 0, z - 0.05, x + 0.1, 0.75, z + 0.05, litc('#d8d8d2', x, z)); }
  for (let x = ROAD.x0 + 2; x < 300; x += 5) { const a = [x, 0.62, z - 0.07], b = [x + 5, 0.62, z - 0.07], d = depth(c, [x + 2.5, 0.6, z]); if (d < 0.3 || d > 300) continue; dlAdd(d - 0.05, () => { line3(c, a, b, litc('#e6e6e0', x, z), 0.2); line3(c, [x, 0.55, z - 0.08], [x + 5, 0.55, z - 0.08], 'rgba(0,0,0,0.25)', 0.04); }); } }
const POLES = [-26, 34, 64, 94, 124, 154, 184, 214];
function poles3(c, t) { const z = 12.3; for (const x of POLES) { box3(c, x - 0.14, 0, z - 0.14, x + 0.14, 9, z + 0.14, litc('#6a645c', x, z)); box3(c, x - 1.1, 8.3, z - 0.06, x + 1.1, 8.45, z + 0.06, '#3a3632'); emis3(c, [x + 0.9, 6.2, z - 0.3], 1.6, '255,170,80', 0.9 * ENV.emis); }
  for (let i = 0; i < POLES.length - 1; i++) for (const dx of [-0.9, 0, 0.9]) { const a = [POLES[i] + dx, 8.45, 12.3], b = [POLES[i + 1] + dx, 8.45, 12.3], d = depth(c, [(a[0] + b[0]) / 2, 8, 12.3]); if (d < 0.5) continue; dlAdd(d - 0.1, () => curve3(c, a, b, 0.9, 'rgba(25,22,22,0.85)', 0.025, 14)); } }
function minka3(c, x, z, w, dp, t, opt = {}) { const hh = opt.h || 3.1, wall = litc('#e8dfcc', x + w / 2, z), wood = litc('#5a3e28', x + w / 2, z), e = ENV.emis * (opt.lit ?? 1), front = opt.face || -1;
  box3(c, x, 0, z, x + w, hh, z + dp, { side: wall, front: wall, back: wall, top: wall }, { stroke: 'rgba(40,30,20,0.4)' });
  box3(c, x - 0.05, 0, z - 0.05, x + w + 0.05, 0.9, z + dp + 0.05, wood, { stroke: 'rgba(0,0,0,0.3)', bias: -0.05 });
  // hip roof of dark kawara tiles
  const ov = 0.8, ry = hh, rt = hh + 1.9, rx0 = x - ov, rx1 = x + w + ov, rz0 = z - ov, rz1 = z + dp + ov, k0 = [x + w * 0.3, rt, z + dp / 2], k1 = [x + w * 0.7, rt, z + dp / 2], tile = litc('#3c4250', x + w / 2, z, 1.2), tile2 = litc('#2c303a', x + w / 2, z);
  face(c, [[rx0, ry, rz0], [rx1, ry, rz0], k1, k0], tile, { raw: true, stroke: 'rgba(0,0,0,0.4)', lw: 2, bias: -0.4 }); face(c, [[rx0, ry, rz1], [rx1, ry, rz1], k1, k0], tile2, { raw: true, bias: -0.3 });
  face(c, [[rx0, ry, rz0], k0, [rx0, ry, rz1]], tile2, { raw: true, bias: -0.35 }); face(c, [[rx1, ry, rz0], k1, [rx1, ry, rz1]], tile2, { raw: true, bias: -0.35 });
  const zf = front < 0 ? z - 0.02 : z + dp + 0.02, d = depth(c, [x + w / 2, 1.6, zf]);
  dlAdd(d - 0.3, () => { for (let i = 0; i < 9; i++) { const u = i / 8; line3(c, [lerp(rx0, k0[0], 0) + u * (rx1 - rx0), ry + 0.02, rz0], [lerp(k0[0], k1[0], u), rt, k0[2]], 'rgba(0,0,0,0.22)', 0.04); }
    for (const [wx0, wx1] of opt.wins || [[x + 0.8, x + 2.6], [x + w - 2.6, x + w - 0.8]]) { const glow = e * (0.85 + 0.15 * Math.sin(t * 3 + wx0)); const g = glow > 0.02 ? `rgb(${Math.round(lerp(60, 255, glow))},${Math.round(lerp(55, 205, glow))},${Math.round(lerp(50, 120, glow))})` : '#3a3530';
      poly3(c, [[wx0, 1.15, zf], [wx1, 1.15, zf], [wx1, 2.35, zf], [wx0, 2.35, zf]], g, '#2a1c12', 3); for (let k = 1; k < 4; k++) line3(c, [lerp(wx0, wx1, k / 4), 1.15, zf], [lerp(wx0, wx1, k / 4), 2.35, zf], 'rgba(40,26,14,0.8)', 0.03); line3(c, [wx0, 1.75, zf], [wx1, 1.75, zf], 'rgba(40,26,14,0.8)', 0.03); }
    if (opt.door) { const [dx0, dx1] = opt.door; poly3(c, [[dx0, 0, zf], [dx1, 0, zf], [dx1, 2.1, zf], [dx0, 2.1, zf]], e > 0.05 ? `rgb(${Math.round(lerp(70, 250, e))},${Math.round(lerp(55, 190, e))},${Math.round(lerp(45, 110, e))})` : '#4a3a2a', '#24160c', 4); for (let k = 1; k < 3; k++) line3(c, [lerp(dx0, dx1, k / 3), 0, zf], [lerp(dx0, dx1, k / 3), 2.1, zf], '#2a1a0e', 0.04); } });
  for (const [wx0, wx1] of opt.wins || [[x + 0.8, x + 2.6], [x + w - 2.6, x + w - 0.8]]) emis3(c, [(wx0 + wx1) / 2, 1.75, zf + front * 0.25], 2.4, '255,190,110', 0.55 * e);
}
const HOUSES = [[10, -2, 9, 6, { door: [14, 15.6] }], [26, -6, 8, 6, {}], [44, -1, 10, 6.5, { door: [49, 50.6] }], [62, -5, 8, 6, {}], [80, -1.5, 9, 6, { door: [84, 85.6] }], [100, -4, 9, 6, {}], [120, -1, 10, 6, { door: [125, 126.6] }], [-14, -3, 8, 6, {}], [150, -2, 9, 6, {}], [175, -3, 9, 6, {}]];
function village3(c, t) { for (const [x, z, w, d, o] of HOUSES) { if (depth(c, [x + w / 2, 2, z + d / 2]) < -10) continue; minka3(c, x, z, w, d, t, Object.assign({ face: 1 }, o)); } }
function vending3(c, x, z) { const e = Math.max(0.55, ENV.emis);
  box3(c, x, 0, z, x + 1.0, 1.85, z + 0.75, { side: litc('#c8ccd2', x, z), top: '#9aa0a8', back: '#d0d4da' }, { after: () => { const f = z + 0.76;
    poly3(c, [[x + 0.08, 0.95, f], [x + 0.92, 0.95, f], [x + 0.92, 1.75, f], [x + 0.08, 1.75, f]], `rgba(${Math.round(200 + 55 * e)},${Math.round(230 + 25 * e)},255,1)`, '#666', 2);
    const R = rng(4); for (let r = 0; r < 3; r++) for (let k = 0; k < 6; k++) { const xx = x + 0.13 + k * 0.13, yy = 1.05 + r * 0.24; poly3(c, [[xx, yy, f + 0.01], [xx + 0.07, yy, f + 0.01], [xx + 0.07, yy + 0.16, f + 0.01], [xx, yy + 0.16, f + 0.01]], ['#d23c2c', '#2c6ed2', '#e8b830', '#3a9a4a', '#ececec'][Math.floor(R() * 5)]); }
    poly3(c, [[x + 0.08, 0.2, f], [x + 0.92, 0.2, f], [x + 0.92, 0.45, f], [x + 0.08, 0.45, f]], '#222830'); } });
  emis3(c, [x + 0.5, 1.35, z + 1.2], 3.2, '200,230,255', 0.5 * e, -0.6); }
function torii3(c, x, z) { const r = litc('#c4301c', x, z), k = litc('#1c1a1a', x, z); box3(c, x - 1.3, 0, z - 0.14, x - 1.05, 3.3, z + 0.14, r); box3(c, x + 1.05, 0, z - 0.14, x + 1.3, 3.3, z + 0.14, r); box3(c, x - 1.6, 2.65, z - 0.12, x + 1.6, 2.85, z + 0.12, r); box3(c, x - 1.9, 3.25, z - 0.18, x + 1.9, 3.55, z + 0.18, k, { bias: -0.05 }); }
function lantern3(c, x, z, lit) { const s = litc('#8a8478', x, z); box3(c, x - 0.25, 0, z - 0.25, x + 0.25, 0.25, z + 0.25, s); box3(c, x - 0.1, 0.25, z - 0.1, x + 0.1, 0.9, z + 0.1, s); box3(c, x - 0.3, 0.9, z - 0.3, x + 0.3, 1.25, z + 0.3, s, { after: () => { if (lit > 0.05) { const q = P(c, [x, 1.07, z - 0.31]); if (q) { ctx.fillStyle = `rgba(255,190,100,${lit})`; const r = c.f * 0.12 / q[2]; ctx.fillRect(q[0] - r, q[1] - r * 0.8, r * 2, r * 1.6); } } } }); box3(c, x - 0.42, 1.25, z - 0.42, x + 0.42, 1.4, z + 0.42, s); emis3(c, [x, 1.07, z - 0.4], 1.2, '255,180,90', 0.7 * lit); }
// standard world for the lake valley
function world3(c, t, opt = {}) { const hy = sky3(c, t); if (opt.skyOnly) { if (opt.people) opt.people(c); dlFlush(); return hy; } ranges3(c); terrain3(c); rocks3(c); cedars3(c); if (!REFL) lake3(c);
  road3(c); rail3(c); poles3(c, t); village3(c, t); vending3(c, 6, 10.6); maples3(c); torii3(c, -20, 23.5); lantern3(c, -16.5, 21.5, ENV.emis);
  if (opt.flora !== false) flora3(c, t, { rad: REFL ? 16 : (opt.frad || 26), wind: opt.wind ?? 1, minD: opt.minD, clear: opt.clear });
  if (opt.flora !== false && !REFL) grassField(c, t, { rad: Math.min(22, opt.frad || 22), wind: opt.wind ?? 1, clear: opt.clear });
  if (opt.mist !== false) mist3(c, t, { dens: opt.mist ?? 1 });
  if (opt.people) opt.people(c);
  dlFlush(); return hy; }
// lighting filter for billboard characters (sun warmth + cliff shadow + dusk)
function charFilter(x, z, d) { const vis = sunVis(x, z, Hf(x, z) + 1.2), b = clamp(0.62 + 0.5 * vis * ENV.day + 0.12 * (1 - ENV.night) - 0.18 * ENV.night, 0.5, 1.12), sep = clamp(0.35 * vis * ENV.day * (1 - ENV.u * 0.3)); const fk = clamp((d - FOG.near) / (FOG.far - FOG.near)) * FOG.max;
  return `brightness(${(b * (1 - fk * 0.7)).toFixed(3)}) sepia(${sep.toFixed(2)}) saturate(${(1 + sep * 0.6).toFixed(2)})`; }

// ===== detailed scenery: Prague (Vršovice training ground) and Belgrade (Red Star stadium, 1976) =====
const shade = (hex, k) => { const v = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)); return `rgb(${v.map(x => Math.max(0, Math.min(255, Math.round(x * k)))).join(',')})`; };

// ---------------- PRAGUE ----------------
// facade on a plane x = X (facing -x), from z0..z1, base y0, height h; windows grid
function facadeX(c, X, z0, z1, y0, h, col, opt = {}) {
  poly3(c, [[X, y0, z0], [X, y0, z1], [X, y0 + h, z1], [X, y0 + h, z0]], col, opt.ink === false ? null : INK, opt.lw ?? 1.2);
  const fl = opt.floors ?? Math.max(1, Math.round(h / 3.4)), nw = opt.cols ?? Math.max(1, Math.round(Math.abs(z1 - z0) / 3));
  const q0 = P(c, [X, y0, (z0 + z1) / 2]); if (!q0) return; const px = c.f / q0[2];
  if (px * 1.2 < 1.4) return; // windows too small to see
  const wc = opt.win || '#3b4a63', fr = opt.frame || '#f4efe2';
  for (let f = (opt.shop ? 1 : 0); f < fl; f++) for (let i = 0; i < nw; i++) {
    const zz0 = lerp(z0, z1, (i + 0.28) / nw), zz1 = lerp(z0, z1, (i + 0.72) / nw), yy0 = y0 + (f + 0.25) * h / fl, yy1 = y0 + (f + 0.78) * h / fl;
    if (px * 1.2 > 4) poly3(c, [[X - 0.02, yy0 - 0.15, zz0 - 0.15], [X - 0.02, yy0 - 0.15, zz1 + 0.15], [X - 0.02, yy1 + 0.15, zz1 + 0.15], [X - 0.02, yy1 + 0.15, zz0 - 0.15]], fr);
    poly3(c, [[X - 0.04, yy0, zz0], [X - 0.04, yy0, zz1], [X - 0.04, yy1, zz1], [X - 0.04, yy1, zz0]], ((i * 7 + f * 3) % 5 === 0) ? '#e9d9a0' : wc);
    if (px * 1.2 > 7) line3(c, [X - 0.05, (yy0 + yy1) / 2, zz0], [X - 0.05, (yy0 + yy1) / 2, zz1], fr, 0.12, 1);
  }
  if (opt.shop) for (let i = 0; i < nw; i += 2) { const zz0 = lerp(z0, z1, (i + 0.15) / nw), zz1 = lerp(z0, z1, (i + 0.85) / nw); poly3(c, [[X - 0.04, y0, zz0], [X - 0.04, y0, zz1], [X - 0.04, y0 + h / fl * 0.8, zz1], [X - 0.04, y0 + h / fl * 0.8, zz0]], i % 4 ? '#5a3d2a' : '#2f5a7a', INK, 1); }
  if (opt.cornice) line3(c, [X - 0.1, y0 + h - 0.3, z0], [X - 0.1, y0 + h - 0.3, z1], shade(col, 0.8), 0.5, 1.5);
}
// facade on plane z = Z (facing -z or +z)
function facadeZ(c, Z, x0, x1, y0, h, col, opt = {}) {
  const sgn = opt.face || -1, dz = sgn * 0.04;
  poly3(c, [[x0, y0, Z], [x1, y0, Z], [x1, y0 + h, Z], [x0, y0 + h, Z]], col, INK, 1.2);
  const fl = opt.floors ?? Math.max(1, Math.round(h / 3.4)), nw = Math.max(1, Math.round(Math.abs(x1 - x0) / 3));
  const q0 = P(c, [(x0 + x1) / 2, y0, Z]); if (!q0) return; const px = c.f / q0[2]; if (px < 1.2) return;
  for (let f = (opt.shop ? 1 : 0); f < fl; f++) for (let i = 0; i < nw; i++) {
    const a = lerp(x0, x1, (i + 0.28) / nw), b = lerp(x0, x1, (i + 0.72) / nw), yy0 = y0 + (f + 0.25) * h / fl, yy1 = y0 + (f + 0.78) * h / fl;
    if (px > 4) poly3(c, [[a - 0.15, yy0 - 0.15, Z + dz * 0.5], [b + 0.15, yy0 - 0.15, Z + dz * 0.5], [b + 0.15, yy1 + 0.15, Z + dz * 0.5], [a - 0.15, yy1 + 0.15, Z + dz * 0.5]], '#f4efe2');
    poly3(c, [[a, yy0, Z + dz], [b, yy0, Z + dz], [b, yy1, Z + dz], [a, yy1, Z + dz]], ((i * 5 + f * 3) % 6 === 0) ? '#e9d9a0' : '#3b4a63');
  }
  if (opt.shop) for (let i = 0; i < nw; i += 2) { const a = lerp(x0, x1, (i + 0.15) / nw), b = lerp(x0, x1, (i + 0.85) / nw); poly3(c, [[a, y0, Z + dz], [b, y0, Z + dz], [b, y0 + h / fl * 0.8, Z + dz], [a, y0 + h / fl * 0.8, Z + dz]], i % 4 ? '#5a3d2a' : '#2f5a7a', INK, 1); }
}
// pitched tile roof over a block (ridge along z for X-facing rows)
function roofX(c, X, z0, z1, y, depth, col = '#b5482f') {
  const r = y + depth * 0.45;
  poly3(c, [[X, y, z0], [X, y, z1], [X + depth / 2, r, z1], [X + depth / 2, r, z0]], col, INK, 1.2);
  const q = P(c, [X, y, (z0 + z1) / 2]); if (q && c.f / q[2] > 2.5) for (let k = 1; k < 4; k++) { const yy = lerp(y, r, k / 4), xx = lerp(X, X + depth / 2, k / 4); line3(c, [xx, yy, z0], [xx, yy, z1], shade(col, 0.75), 0.15, 1); }
  // dormers + chimneys
  const n = Math.max(1, Math.floor(Math.abs(z1 - z0) / 7));
  for (let i = 0; i < n; i++) { const zc = lerp(z0, z1, (i + 0.5) / n);
    poly3(c, [[X + 1.2, y + 0.5, zc - 0.9], [X + 1.2, y + 0.5, zc + 0.9], [X + 1.2, y + 2.0, zc + 0.9], [X + 1.2, y + 2.0, zc - 0.9]], '#efe6d2', INK, 1);
    poly3(c, [[X + 1.15, y + 0.8, zc - 0.5], [X + 1.15, y + 0.8, zc + 0.5], [X + 1.15, y + 1.7, zc + 0.5], [X + 1.15, y + 1.7, zc - 0.5]], '#3b4a63');
    poly3(c, [[X + 1.2, y + 2.0, zc - 1.1], [X + 1.2, y + 2.0, zc + 1.1], [X + 1.6, y + 2.8, zc]], col, INK, 1);
    const ch = zc + 2.4; poly3(c, [[X + depth * 0.35, r - 0.6, ch - 0.4], [X + depth * 0.35, r - 0.6, ch + 0.4], [X + depth * 0.35, r + 1.3, ch + 0.4], [X + depth * 0.35, r + 1.3, ch - 0.4]], '#8a4a36', INK, 1); }
}
function roofZ(c, Z, x0, x1, y, depth, face, col = '#b5482f') {
  const r = y + depth * 0.45, zz = Z - face * depth / 2;
  poly3(c, [[x0, y, Z], [x1, y, Z], [x1, r, zz], [x0, r, zz]], col, INK, 1.2);
  for (let k = 1; k < 4; k++) line3(c, [x0, lerp(y, r, k / 4), lerp(Z, zz, k / 4)], [x1, lerp(y, r, k / 4), lerp(Z, zz, k / 4)], shade(col, 0.75), 0.15, 1);
  const n = Math.max(1, Math.floor(Math.abs(x1 - x0) / 8)); for (let i = 0; i < n; i++) { const xc = lerp(x0, x1, (i + 0.5) / n) + 2; poly3(c, [[xc - 0.4, r - 0.6, zz + face * 0.6], [xc + 0.4, r - 0.6, zz + face * 0.6], [xc + 0.4, r + 1.3, zz + face * 0.6], [xc - 0.4, r + 1.3, zz + face * 0.6]], '#8a4a36', INK, 1); }
}
const TEN_COLS = ['#e8c98a', '#efe1c4', '#d9a7a0', '#c9d6b2', '#e6b97a', '#d8d2c2', '#f0d7a8', '#b9c7d3'];
// Vršovice tenement blocks: a street row behind the +x end and along the +z side
const TENEMENTS = (() => { const R = rng(55), a = [];
  let z = -140; while (z < 140) { const w = 12 + R() * 10, h = 11 + Math.floor(R() * 2) * 3.4; a.push({ k: 'x', X: 125 + R() * 3, z0: z, z1: z + w, h, col: TEN_COLS[a.length % TEN_COLS.length], shop: R() < 0.6 }); z += w; }
  let x = -60; while (x < 80) { const w = 11 + R() * 9, h = 15 + Math.floor(R() * 3) * 3.4; a.push({ k: 'z', Z: 62 + R() * 2, x0: x, x1: x + w, h, col: TEN_COLS[(a.length + 3) % TEN_COLS.length], shop: R() < 0.5 }); x += w; }
  x = -60; while (x < 80) { const w = 11 + R() * 9, h = 15 + Math.floor(R() * 3) * 3.4; a.push({ k: 'zs', Z: -62 - R() * 2, x0: x, x1: x + w, h, col: TEN_COLS[(a.length + 5) % TEN_COLS.length], shop: R() < 0.5 }); x += w; }
  return a; })();
// complete tenement block in a local frame: m(u, y, v) -> world; u along facade 0..L, v depth 0..D (v<0 = street side)
function block(c, m, L, D, h, col, o = {}) {
  const F = (pts, fill, st, lw) => poly3(c, pts.map(p => m(p[0], p[1], p[2])), fill, st, lw);
  const Ln = (a, b, col2, w, lw) => line3(c, m(a[0], a[1], a[2]), m(b[0], b[1], b[2]), col2, w, lw);
  const r = h + D * 0.45, rc = o.roof || '#b5482f', sc = shade(col, 0.8), dk = shade(col, 0.72), lt = shade(col, 1.08);
  const q = P(c, m(L / 2, h / 2, 0)); if (!q) return; const px = c.f / q[2];
  const fl = Math.max(2, Math.round(h / 3.4)), fh = h / fl, nw = Math.max(1, Math.round(L / 3.1)), R = rng(o.seed || 1);
  const win = (u0, u1, y0, y1, v, lit) => {
    if (px > 4) F([[u0 - 0.18, y0 - 0.18, v + 0.02], [u1 + 0.18, y0 - 0.18, v + 0.02], [u1 + 0.18, y1 + 0.18, v + 0.02], [u0 - 0.18, y1 + 0.18, v + 0.02]], '#f4efe2');
    F([[u0, y0, v], [u1, y0, v], [u1, y1, v], [u0, y1, v]], lit ? '#e9d9a0' : (R() < 0.25 ? '#6f8fb0' : '#3b4a63'));
    if (px > 6) { const ym = lerp(y0, y1, 0.66), um = (u0 + u1) / 2; Ln([um, y0, v - 0.01], [um, y1, v - 0.01], '#f4efe2', 0.1, 1); Ln([u0, ym, v - 0.01], [u1, ym, v - 0.01], '#f4efe2', 0.1, 1); }
    if (px > 3) F([[u0 - 0.3, y0 - 0.32, v - 0.12], [u1 + 0.3, y0 - 0.32, v - 0.12], [u1 + 0.3, y0 - 0.12, v - 0.12], [u0 - 0.3, y0 - 0.12, v - 0.12]], lt, px > 8 ? INK : null, 0.6);
    if (o.ped && px > 5) F([[u0 - 0.3, y1 + 0.3, v - 0.1], [u1 + 0.3, y1 + 0.3, v - 0.1], [(u0 + u1) / 2, y1 + 0.95, v - 0.1]], lt, INK, 0.6);
    else if (px > 5) F([[u0 - 0.25, y1 + 0.25, v - 0.1], [u1 + 0.25, y1 + 0.25, v - 0.1], [u1 + 0.25, y1 + 0.5, v - 0.1], [u0 - 0.25, y1 + 0.5, v - 0.1]], lt);
  };
  // gable / fire walls on the ends the camera can see
  for (const [uu, vis] of [[0, o.cu < 0], [L, o.cu > L]]) if (vis) {
    F([[uu, 0, 0], [uu, 0, D], [uu, h, D], [uu, r, D / 2], [uu, h, 0]], sc, INK, 1.2);
    F([[uu, 0, -0.01], [uu, 0, D], [uu, 0.9, D], [uu, 0.9, -0.01]], shade(col, 0.6));
    if (px > 1.5) for (let f = 1; f < fl; f++) for (const k of [0.3, 0.7]) { const a = D * k - 0.55, b = D * k + 0.55, y0 = f * fh + fh * 0.3, y1 = f * fh + fh * 0.75;
      poly3(c, [m(uu, y0, a), m(uu, y0, b), m(uu, y1, b), m(uu, y1, a)], '#3b4a63'); }
    if (px > 2) { const y0 = h * 0.35, a = D * 0.12; poly3(c, [m(uu, y0, a), m(uu, y0, a + 1.6), m(uu, y0 + 2.2, a + 1.6), m(uu, y0 + 2.2, a)], shade(col, 0.88)); }
    line3(c, m(uu, h - 0.2, -0.5), m(uu, r + 0.25, D / 2), rc, 0.45, 2); line3(c, m(uu, r + 0.25, D / 2), m(uu, h - 0.2, D + 0.5), rc, 0.45, 2);
  }
  // street facade
  F([[0, 0, 0], [L, 0, 0], [L, h, 0], [0, h, 0]], col, INK, 1.2);
  F([[0, 0, -0.03], [L, 0, -0.03], [L, 0.9, -0.03], [0, 0.9, -0.03]], dk);
  for (const uu of [0.35, L - 0.35]) F([[uu - 0.35, 0.9, -0.05], [uu + 0.35, 0.9, -0.05], [uu + 0.35, h - 0.5, -0.05], [uu - 0.35, h - 0.5, -0.05]], shade(col, 0.9));
  if (px > 1.3) {
    for (let f = 1; f < fl; f++) for (let i = 0; i < nw; i++) win(lerp(0.7, L - 0.7, (i + 0.25) / nw), lerp(0.7, L - 0.7, (i + 0.75) / nw), f * fh + fh * 0.22, f * fh + fh * 0.78, -0.06, ((i * 7 + f * 3 + (o.seed | 0)) % 9) === 0);
    const door = Math.floor(nw / 2);
    for (let i = 0; i < nw; i++) { const a = lerp(0.7, L - 0.7, (i + 0.15) / nw), b = lerp(0.7, L - 0.7, (i + 0.85) / nw);
      if (i === door) { F([[a + 0.3, 0, -0.06], [b - 0.3, 0, -0.06], [b - 0.3, fh * 0.82, -0.06], [a + 0.3, fh * 0.82, -0.06]], '#5a3d2a', INK, 1); if (px > 5) F([[a + 0.1, fh * 0.82, -0.1], [b - 0.1, fh * 0.82, -0.1], [(a + b) / 2, fh * 0.98, -0.1]], lt, INK, 0.6); }
      else if (o.shop) { F([[a, 0.5, -0.06], [b, 0.5, -0.06], [b, fh * 0.74, -0.06], [a, fh * 0.74, -0.06]], '#2f4a5e', INK, 1);
        if (px > 3) for (let k = 0; k < 4; k++) F([[lerp(a, b, k / 4), fh * 0.76, -0.1], [lerp(a, b, (k + 1) / 4), fh * 0.76, -0.1], [lerp(a, b, (k + 1) / 4), fh * 0.92, -0.6], [lerp(a, b, k / 4), fh * 0.92, -0.6]], k % 2 ? '#f4efe2' : (o.awn || '#c23b2e')); }
      else win(a + 0.2, b - 0.2, fh * 0.3, fh * 0.75, -0.06, false); }
    if (px > 2) { Ln([0, fh, -0.12], [L, fh, -0.12], dk, 0.25, 1.2); Ln([0, h - 0.4, -0.2], [L, h - 0.4, -0.2], dk, 0.5, 1.5); }
  }
  // roof: front slope with eave overhang, tiles, ridge, gutter
  F([[-0.15, h, -0.5], [L + 0.15, h, -0.5], [L + 0.15, r, D / 2], [-0.15, r, D / 2]], rc, INK, 1.2);
  if (px > 1.5) for (let k = 1; k < 7; k++) Ln([0, lerp(h, r, k / 7), lerp(-0.5, D / 2, k / 7)], [L, lerp(h, r, k / 7), lerp(-0.5, D / 2, k / 7)], shade(rc, 0.78), 0.12, 1);
  if (px > 3) for (let u = 1.2; u < L; u += 1.2) Ln([u, h, -0.5], [u, r, D / 2], shade(rc, 0.88), 0.06, 0.6);
  Ln([-0.15, r, D / 2], [L + 0.15, r, D / 2], shade(rc, 0.6), 0.35, 2);
  Ln([-0.15, h - 0.05, -0.55], [L + 0.15, h - 0.05, -0.55], '#8b8f94', 0.22, 1.5);
  const nd = Math.max(1, Math.floor(L / 6.5)), s = (r - h) / (D / 2 + 0.5);
  for (let i = 0; i < nd; i++) { const uc = lerp(0, L, (i + 0.5) / nd), v = 1.4, yb = h + s * (v + 0.5);
    F([[uc - 0.9, yb, v], [uc + 0.9, yb, v], [uc + 0.9, yb + 1.5, v], [uc - 0.9, yb + 1.5, v]], '#efe6d2', INK, 1);
    F([[uc - 0.5, yb + 0.25, v - 0.02], [uc + 0.5, yb + 0.25, v - 0.02], [uc + 0.5, yb + 1.25, v - 0.02], [uc - 0.5, yb + 1.25, v - 0.02]], '#3b4a63');
    F([[uc - 1.15, yb + 1.5, v - 0.1], [uc + 1.15, yb + 1.5, v - 0.1], [uc, yb + 2.4, v + 0.3]], rc, INK, 1); }
  for (let i = 0; i < Math.max(1, Math.floor(L / 8)); i++) { const uc = lerp(0, L, (i + 0.5) / Math.max(1, Math.floor(L / 8))) + 2.2, v = D * 0.36, yb = h + s * (v + 0.5) - 0.3;
    F([[uc - 0.45, yb, v], [uc + 0.45, yb, v], [uc + 0.45, r + 1.4, v], [uc - 0.45, r + 1.4, v]], '#8a4a36', INK, 1);
    F([[uc - 0.6, r + 1.4, v - 0.1], [uc + 0.6, r + 1.4, v - 0.1], [uc + 0.6, r + 1.75, v - 0.1], [uc - 0.6, r + 1.75, v - 0.1]], '#5d3a2c', INK, 1); }
}
function tenementItems(c) {
  const AW = ['#c23b2e', '#2f7d4a', '#2f5a9a', '#d08a1c'];
  return TENEMENTS.map((b, i) => {
    const o = { shop: b.shop, seed: i + 3, ped: i % 3 === 0, awn: AW[i % 4] };
    if (b.k === 'x') { const L = b.z1 - b.z0; o.cu = c.z - b.z0; return { d: depth(c, [b.X, 8, (b.z0 + b.z1) / 2]), draw: () => block(c, (u, y, v) => [b.X + v, y, b.z0 + u], L, 12, b.h, b.col, o) }; }
    const L = b.x1 - b.x0; o.cu = c.x - b.x0; const sg = b.k === 'z' ? 1 : -1;
    return { d: depth(c, [(b.x0 + b.x1) / 2, 8, b.Z]), draw: () => block(c, (u, y, v) => [b.x0 + u, y, b.Z + sg * v], L, 12, b.h, b.col, o) };
  });
}
// distant landmarks (illustrative placement): Prague Castle + St Vitus, Petřín tower, Vyšehrad basilica, St Wenceslas (Vršovice)
function hill(c, X, z0, z1, h, col) { const pts = [[X, -2, z0]]; for (let i = 0; i <= 16; i++) { const u = i / 16; pts.push([X, h * Math.pow(Math.sin(u * Math.PI), 0.6) * (0.9 + 0.1 * Math.sin(u * 23)), lerp(z0, z1, u)]); } pts.push([X, -2, z1]); poly3(c, pts, col); }
function treeBlobs(c, X, z0, z1, y0, h, col, seed) { const R = rng(seed); for (let i = 0; i < 26; i++) { const z = lerp(z0, z1, R()), y = y0 + R() * h; const q = P(c, [X - 2, y, z]); if (!q) continue; const r = c.f * (3 + R() * 3) / q[2]; ctx.fillStyle = R() < 0.5 ? col : shade(col, 1.15); ctx.beginPath(); ctx.arc(q[0], q[1], r, 0, 7); ctx.fill(); } }
function spire(c, X, z, y0, h, w, col) { poly3(c, [[X, y0, z - w], [X, y0 + h, z], [X, y0, z + w]], col, INK, 1.2); }
function stVitus(c, X, zc, y0, dusk) {
  const stone = dusk ? '#6c5f78' : '#8d8f96', dark = dusk ? '#4e4560' : '#6c6f78', copper = dusk ? '#5f8f86' : '#6fae9a';
  // nave with steep roof + buttress pinnacles
  facadeX(c, X, zc - 22, zc + 26, y0, 22, stone, { floors: 2, cols: 8, win: '#2c3346', frame: dark });
  poly3(c, [[X, y0 + 22, zc - 22], [X, y0 + 22, zc + 26], [X + 6, y0 + 36, zc + 22], [X + 6, y0 + 36, zc - 18]], '#4b5a55', INK, 1.2);
  for (let i = 0; i < 9; i++) spire(c, X - 0.3, zc - 20 + i * 5.6, y0 + 18, 9, 0.7, dark);
  // twin west spires
  for (const dz of [-24, -31]) { facadeX(c, X - 0.4, zc + dz - 2.6, zc + dz + 2.6, y0, 52, stone, { floors: 6, cols: 1, win: '#2c3346', frame: dark }); spire(c, X - 0.5, zc + dz, y0 + 52, 30, 2.6, dark); }
  // great south tower with green copper helmet
  facadeX(c, X - 0.6, zc + 8, zc + 16, y0, 58, stone, { floors: 7, cols: 2, win: '#2c3346', frame: dark });
  const tz = zc + 12, ty = y0 + 58; poly3(c, [[X - 0.7, ty, tz - 5], [X - 0.7, ty + 9, tz - 3.5], [X - 0.7, ty + 14, tz], [X - 0.7, ty + 9, tz + 3.5], [X - 0.7, ty, tz + 5]], copper, INK, 1.2);
  poly3(c, [[X - 0.8, ty + 14, tz - 1.6], [X - 0.8, ty + 20, tz - 1.2], [X - 0.8, ty + 24, tz], [X - 0.8, ty + 20, tz + 1.2], [X - 0.8, ty + 14, tz + 1.6]], copper, INK, 1.2);
  line3(c, [X - 0.9, ty + 24, tz], [X - 0.9, ty + 30, tz], '#e2c05a', 0.5, 1.5);
}
function pragueCastle(c, X, zc, y0, dusk) {
  const wall = dusk ? '#c9a6a2' : '#efe3c9', roof = dusk ? '#7a5d6a' : '#6d8a74';
  facadeX(c, X + 4, zc - 70, zc - 6, y0, 18, wall, { floors: 4, cols: 22, cornice: true });
  poly3(c, [[X + 4, y0 + 18, zc - 70], [X + 4, y0 + 18, zc - 6], [X + 9, y0 + 24, zc - 6], [X + 9, y0 + 24, zc - 70]], roof, INK, 1);
  facadeX(c, X + 3, zc + 30, zc + 62, y0, 16, wall, { floors: 4, cols: 11, cornice: true });
  poly3(c, [[X + 3, y0 + 16, zc + 30], [X + 3, y0 + 16, zc + 62], [X + 8, y0 + 21, zc + 62], [X + 8, y0 + 21, zc + 30]], roof, INK, 1);
  stVitus(c, X + 10, zc + 2, y0, dusk);
}
function petrin(c, X, z, y0, dusk) { // lattice lookout tower
  const col = dusk ? '#5a4f66' : '#7a6a5c', h = 60;
  for (const s of [-1, 1]) line3(c, [X, y0, z + s * 7], [X, y0 + h, z + s * 1.2], col, 0.6, 1.2);
  for (let i = 0; i < 9; i++) { const a = i / 9, b = (i + 1) / 9, wa = lerp(7, 1.2, a), wb = lerp(7, 1.2, b); line3(c, [X, y0 + h * a, z - wa], [X, y0 + h * b, z + wb], col, 0.3, 1); line3(c, [X, y0 + h * a, z + wa], [X, y0 + h * b, z - wb], col, 0.3, 1); line3(c, [X, y0 + h * b, z - wb], [X, y0 + h * b, z + wb], col, 0.35, 1); }
  poly3(c, [[X - 0.2, y0 + h, z - 2], [X - 0.2, y0 + h + 4, z - 1.2], [X - 0.2, y0 + h + 9, z], [X - 0.2, y0 + h + 4, z + 1.2], [X - 0.2, y0 + h, z + 2]], col, INK, 1);
}
function vysehrad(c, X, z, y0, dusk) {
  const st = dusk ? '#5f5470' : '#7d7f86', dk = dusk ? '#463e57' : '#565964';
  facadeX(c, X, z - 16, z + 16, y0, 16, st, { floors: 2, cols: 6, win: '#2c3346', frame: dk });
  poly3(c, [[X, y0 + 16, z - 16], [X, y0 + 16, z + 16], [X + 5, y0 + 26, z + 12], [X + 5, y0 + 26, z - 12]], '#4b5a55', INK, 1);
  for (const dz of [-5, 5]) { facadeX(c, X - 0.3, z + dz - 2.4, z + dz + 2.4, y0, 34, st, { floors: 5, cols: 1, win: '#2c3346', frame: dk }); spire(c, X - 0.4, z + dz, y0 + 34, 24, 2.4, dk); for (let k = 1; k < 5; k++) line3(c, [X - 0.5, y0 + 34 + k * 4.5, z + dz - 2.4 * (1 - k * 4.5 / 24)], [X - 0.5, y0 + 34 + k * 4.5, z + dz + 2.4 * (1 - k * 4.5 / 24)], '#2c3346', 0.25, 1); }
}
function stWenceslas(c, X, z, dusk) { // functionalist church, Vršovice (white, slim tower)
  const w = dusk ? '#e7c9c4' : '#f6f4ee';
  for (let i = 0; i < 4; i++) { const zz = z + 8 + i * 7, h = 22 - i * 3.2; facadeX(c, X + i * 1.5, zz, zz + 7, 0, h, w, { floors: 1, cols: 3, win: '#2c3346' }); }
  facadeX(c, X - 0.5, z - 3, z + 3, 0, 80, w, { floors: 1, cols: 1, win: '#2c3346' });
  poly3(c, [[X - 0.6, 64, z - 1.2], [X - 0.6, 64, z + 1.2], [X - 0.6, 76, z + 1.2], [X - 0.6, 76, z - 1.2]], '#2c3346');
  const q = P(c, [X - 0.7, 70, z]); if (q) { const r = c.f * 2 / q[2]; ctx.fillStyle = '#fff'; ctx.strokeStyle = INK; ctx.lineWidth = Math.max(1, r * 0.15); ctx.beginPath(); ctx.arc(q[0], q[1], r, 0, 7); ctx.fill(); ctx.stroke(); }
  line3(c, [X - 0.7, 80, z], [X - 0.7, 86, z], '#e2c05a', 0.5, 1.5); line3(c, [X - 0.7, 84, z - 1.5], [X - 0.7, 84, z + 1.5], '#e2c05a', 0.5, 1.5);
}
function pragueBackdrop(c, sunset) {
  const dusk = sunset > 0.5;
  hill(c, 520, -260, 260, 55, dusk ? '#8a73a0' : '#a9c0d6');
  treeBlobs(c, 520, -200, 200, 8, 35, dusk ? '#7a6a92' : '#9bb4c9', 3);
  // Hradčany hill + castle
  hill(c, 430, 40, 240, 42, dusk ? '#6e6a7a' : '#7f9e86'); treeBlobs(c, 430, 50, 230, 4, 26, dusk ? '#5f5a6e' : '#6f9078', 5);
  pragueCastle(c, 430, 130, 38, dusk);
  hill(c, 460, 210, 330, 62, dusk ? '#6a6276' : '#7b9a80'); petrin(c, 458, 270, 58, dusk);
  hill(c, 300, -150, -20, 20, dusk ? '#6e6a7a' : '#86a08a'); vysehrad(c, 300, -85, 19, dusk);
  // city roofs between (small houses with windows)
  const R = rng(91), far = []; for (let z = -220; z < 220; z += 10) far.push({ X: 230 + R() * 40, z, h: 10 + R() * 12, col: TEN_COLS[Math.floor(R() * 8)] });
  far.sort((a, b) => b.X - a.X);
  for (const b of far) block(c, (u, y, v) => [b.X + v, y, b.z + u], 10, 10, b.h, dusk ? shade(b.col, 0.72) : b.col, { cu: c.z - b.z, seed: b.z, roof: dusk ? '#7a4a44' : '#b5482f' });
  stWenceslas(c, 165, -35, dusk);
}
// textured ground: tufts / clover / gravel path outside the pitch
const TUFTS = (() => { const R = rng(13), a = []; for (let i = 0; i < 1600; i++) { const x = -70 + R() * 160, z = -60 + R() * 120; if (Math.abs(x) < PL + 1 && Math.abs(z) < PW + 1) continue; a.push([x, z, R()]); } return a; })();
function groundTexture(c, list, dark) {
  ctx.lineCap = 'round';
  for (const [x, z, r] of list) { const q = P(c, [x, 0, z]); if (!q || q[2] > 70) continue; const s = c.f / q[2]; if (s < 3) continue;
    ctx.strokeStyle = r < 0.33 ? shade(dark, 0.8) : r < 0.66 ? shade(dark, 1.18) : 'rgba(255,255,255,0.18)'; ctx.lineWidth = Math.min(4, Math.max(1, s * 0.03));
    const L = Math.min(26, s * (0.12 + r * 0.1)); ctx.beginPath(); ctx.moveTo(q[0] - L * 0.4, q[1]); ctx.lineTo(q[0] - L * 0.2, q[1] - L); ctx.moveTo(q[0], q[1]); ctx.lineTo(q[0] + L * 0.1, q[1] - L * 1.2); ctx.moveTo(q[0] + L * 0.4, q[1]); ctx.lineTo(q[0] + L * 0.5, q[1] - L * 0.9); ctx.stroke();
    if (r > 0.93 && s > 10) { ctx.fillStyle = r > 0.97 ? '#fff6c8' : '#ffffff'; ctx.beginPath(); ctx.arc(q[0], q[1] - L, s * 0.03, 0, 7); ctx.fill(); } }
}
// small covered stand (Ďolíček-like) along +z side
function smallStandItems(c) {
  const z0 = 43, x0 = 8, x1 = 48, rows = 7;
  return [{ d: depth(c, [(x0 + x1) / 2, 2, z0 + 4]), draw: () => {
    poly3(c, [[x0, 0, z0 + 7], [x1, 0, z0 + 7], [x1, 6.5, z0 + 7], [x0, 6.5, z0 + 7]], '#d9d2bf', INK, 1.2);
    for (let k = rows - 1; k >= 0; k--) { const zz = z0 + k * 0.9, yy = 0.6 + k * 0.62; poly3(c, [[x0, yy, zz], [x1, yy, zz], [x1, yy + 0.62, zz], [x0, yy + 0.62, zz]], k % 2 ? '#2e8a4a' : '#ffffff', INK, 0.8); poly3(c, [[x0, yy + 0.62, zz], [x1, yy + 0.62, zz], [x1, yy + 0.62, zz + 0.9], [x0, yy + 0.62, zz + 0.9]], '#a89270', INK, 0.6); }
    for (let x = x0; x <= x1 + 0.1; x += 8) line3(c, [x, 0, z0 + 6.8], [x, 7.6, z0 + 6.8], '#2c3a2e', 0.25, 1.5);
    poly3(c, [[x0 - 1, 7.6, z0 - 1.5], [x1 + 1, 7.6, z0 - 1.5], [x1 + 1, 7.0, z0 + 7.2], [x0 - 1, 7.0, z0 + 7.2]], '#2e7a44', INK, 1.4);
    poly3(c, [[x0 - 1, 7.6, z0 - 1.5], [x1 + 1, 7.6, z0 - 1.5], [x1 + 1, 6.6, z0 - 1.5], [x0 - 1, 6.6, z0 - 1.5]], '#ffffff', INK, 1.2);
    const a = P(c, [x0 + 4, 7.1, z0 - 1.55]), b = P(c, [x1 - 4, 7.1, z0 - 1.55]); if (a && b) { const len = Math.hypot(b[0] - a[0], b[1] - a[1]); if (len > 60) { ctx.save(); ctx.translate((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); ctx.rotate(Math.atan2(b[1] - a[1], b[0] - a[0])); const hh = len * 0.05; ctx.font = `900 ${hh}px Inter`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#2e7a44'; ctx.fillText('BOHEMIANS', 0, hh * 0.05); ctx.restore(); } }
  } }];
}
function trainingF(c, t, opt = {}, extra = []) {
  const sunset = opt.sunset || 0;
  daySky(c, sunset);
  pragueBackdrop(c, sunset);
  const hz = P(c, [c.x + 1000 * c.sy, 0, c.z + 1000 * c.cy]); const hy = hz ? hz[1] : H * 0.5;
  ctx.fillStyle = sunset ? '#4d6a48' : '#5f9a52'; ctx.fillRect(0, hy - 1, W, H);
  streetGround(c, sunset);
  // grass inside the fence
  poly3(c, [[-58, 0.01, -40], [58, 0.01, -40], [58, 0.01, 40], [-58, 0.01, 40]], sunset ? '#3c6a3a' : '#4f9a48');
  const items = [...tenementItems(c), ...smallStandItems(c), ...streetItems(c, t)];
  for (const tr of TREES) items.push({ d: depth(c, [tr.x, 4, tr.z]), draw: () => tree(c, tr) });
  // fence (mesh) on posts
  const fence = [];
  for (const [a, b] of [[[-58, -40], [58, -40]], [[58, -40], [58, 40]], [[58, 40], [-58, 40]], [[-58, 40], [-58, -40]]]) {
    const n = 14; for (let i = 0; i < n; i++) { const p0 = [lerp(a[0], b[0], i / n), lerp(a[1], b[1], i / n)], p1 = [lerp(a[0], b[0], (i + 1) / n), lerp(a[1], b[1], (i + 1) / n)];
      fence.push({ d: depth(c, [(p0[0] + p1[0]) / 2, 1, (p0[1] + p1[1]) / 2]), draw: () => {
        poly3(c, [[p0[0], 0, p0[1]], [p1[0], 0, p1[1]], [p1[0], 2.2, p1[1]], [p0[0], 2.2, p0[1]]], 'rgba(70,90,80,0.25)');
        for (let k = 1; k < 6; k++) { const u = k / 6; line3(c, [lerp(p0[0], p1[0], u), 0, lerp(p0[1], p1[1], u)], [lerp(p0[0], p1[0], u + 1 / 6), 2.2, lerp(p0[1], p1[1], u + 1 / 6)], 'rgba(60,70,65,0.35)', 0.03, 1); }
        line3(c, [p0[0], 0, p0[1]], [p0[0], 2.3, p0[1]], '#4a5a50', 0.1, 1.2); line3(c, [p0[0], 2.2, p0[1]], [p1[0], 2.2, p1[1]], '#4a5a50', 0.07, 1); } }); }
  }
  items.push(...fence);
  // items outside the pitch are drawn before the pitch surface
  const outside = items.filter(i => i.d > 0).sort((a, b) => b.d - a.d);
  for (const it of outside) if (it.d > NEAR) it.draw();
  pitchGround(c, true);
  groundTexture(c, TUFTS, sunset ? '#3c6a3a' : '#4f9a48');
  if (sunset) { ctx.fillStyle = `rgba(255,140,60,${0.12 * sunset})`; ctx.fillRect(0, 0, W, H); }
  const its = [...goal3(c, 1), ...extra];
  its.sort((a, b) => b.d - a.d);
  for (const it of its) if (it.d > NEAR) it.draw();
}

// streets around the ground: grass verge, paved pavements, asphalt with tram rails
function paved(c, x0, z0, x1, z1, col, step, lineCol) {
  poly3(c, [[x0, 0.004, z0], [x1, 0.004, z0], [x1, 0.004, z1], [x0, 0.004, z1]], col);
  for (let x = x0; x <= x1 + 0.01; x += step) line3(c, [x, 0.006, z0], [x, 0.006, z1], lineCol, 0.05, 1);
  for (let z = z0; z <= z1 + 0.01; z += step) line3(c, [x0, 0.006, z], [x1, 0.006, z], lineCol, 0.05, 1);
}
function streetGround(c, sunset) {
  const g = sunset ? '#4d6a48' : '#5f9a52', pav = sunset ? '#8d8790' : '#c9c3b6', asp = sunset ? '#3d3c44' : '#55565c', pl = 'rgba(90,80,70,0.35)';
  poly3(c, [[-75, 0.002, -48], [95, 0.002, -48], [95, 0.002, 48], [-75, 0.002, 48]], g);
  // +x street (behind the goal end)
  paved(c, 95, -140, 99, 140, pav, 2, pl); poly3(c, [[99, 0.004, -140], [115, 0.004, -140], [115, 0.004, 140], [99, 0.004, 140]], asp); paved(c, 115, -140, 125, 140, pav, 2, pl);
  for (const x of [102.5, 103.9, 108.6, 110.0]) line3(c, [x, 0.008, -140], [x, 0.008, 140], '#b8bcc4', 0.09, 1);
  for (let z = -140; z < 140; z += 1.4) for (const x of [103.2, 109.3]) line3(c, [x - 1.0, 0.006, z], [x + 1.0, 0.006, z], 'rgba(30,30,30,0.35)', 0.12, 1);
  for (let z = -140; z < 140; z += 6) line3(c, [106.2, 0.009, z], [106.2, 0.009, z + 3], '#f2efe6', 0.15, 1);
  line3(c, [99, 0.02, -140], [99, 0.02, 140], '#9b968b', 0.25, 1); line3(c, [115, 0.02, -140], [115, 0.02, 140], '#9b968b', 0.25, 1);
  // side streets (±z)
  for (const sg of [-1, 1]) { const a = sg * 48, b = sg * 50, c1 = sg * 58, d = sg * 62;
    paved(c, -75, Math.min(a, b), 95, Math.max(a, b), pav, 2, pl); poly3(c, [[-75, 0.004, b], [95, 0.004, b], [95, 0.004, c1], [-75, 0.004, c1]], asp); paved(c, -75, Math.min(c1, d), 125, Math.max(c1, d), pav, 2, pl);
    for (let x = -75; x < 95; x += 6) line3(c, [x, 0.009, sg * 54], [x + 3, 0.009, sg * 54], '#f2efe6', 0.15, 1); }
}
const CARS = [[97.2, -30, '#e8e2d0'], [97.2, -12, '#3f6fb5'], [97.2, 22, '#c0392b'], [97.2, 41, '#6b8f5a'], [20, 51.2, '#d9a441'], [-10, 51.2, '#8ea3b5'], [35, -51.2, '#c0392b']];
function car(c, x, z, col, alongX) { // boxy 1970s saloon
  const L = 4.0, Wd = 1.6, B = (dx0, dx1, dz0, dz1, y0, y1, cl) => { const p = (dx, dz, y) => alongX ? [x + dx, y, z + dz] : [x + dz, y, z + dx];
    poly3(c, [p(dx0, dz0, y0), p(dx1, dz0, y0), p(dx1, dz0, y1), p(dx0, dz0, y1)], shade(cl, 0.85), INK, 1); poly3(c, [p(dx0, dz0, y0), p(dx0, dz1, y0), p(dx0, dz1, y1), p(dx0, dz0, y1)], cl, INK, 1); poly3(c, [p(dx0, dz0, y1), p(dx1, dz0, y1), p(dx1, dz1, y1), p(dx0, dz1, y1)], shade(cl, 1.1), INK, 1); };
  if (alongX) { B(-L / 2, L / 2, -Wd / 2, Wd / 2, 0.25, 0.9, col); B(-1.1, 1.0, -Wd / 2 + 0.1, Wd / 2 - 0.1, 0.9, 1.4, '#a9c7da'); }
  else { B(-L / 2, L / 2, -Wd / 2, Wd / 2, 0.25, 0.9, col); B(-1.1, 1.0, -Wd / 2 + 0.1, Wd / 2 - 0.1, 0.9, 1.4, '#a9c7da'); }
}
function tram(c, x, z) { // Tatra T3: red lower body, cream band
  const L = 14, Wd = 2.5, h = 3.1;
  const face = (x0, col, y0, y1) => poly3(c, [[x0, y0, z - L / 2], [x0, y0, z + L / 2], [x0, y1, z + L / 2], [x0, y1, z - L / 2]], col, INK, 1.2);
  poly3(c, [[x - Wd / 2, 0.4, z - L / 2], [x + Wd / 2, 0.4, z - L / 2], [x + Wd / 2, h, z - L / 2], [x - Wd / 2, h, z - L / 2]], '#b9302a', INK, 1.2);
  face(x - Wd / 2, '#c8342c', 0.4, h); face(x - Wd / 2 - 0.01, '#efe4c8', 1.3, 1.7);
  for (let i = 0; i < 6; i++) { const z0 = z - L / 2 + 0.8 + i * 2.2; poly3(c, [[x - Wd / 2 - 0.02, 1.8, z0], [x - Wd / 2 - 0.02, 1.8, z0 + 1.8], [x - Wd / 2 - 0.02, 2.75, z0 + 1.8], [x - Wd / 2 - 0.02, 2.75, z0]], '#3b4a63'); }
  poly3(c, [[x - Wd / 2, h, z - L / 2], [x - Wd / 2, h, z + L / 2], [x + Wd / 2, h, z + L / 2], [x + Wd / 2, h, z - L / 2]], '#efe4c8', INK, 1);
  line3(c, [x, h, z - 2], [x, h + 1.6, z], '#333', 0.08, 1); line3(c, [x, h + 1.6, z], [x, h + 1.6, z + 2], '#333', 0.08, 1);
}
function lamp(c, x, z) { line3(c, [x, 0, z], [x, 6, z], '#3c4a44', 0.16, 1.2); line3(c, [x, 6, z], [x - 0.9, 6.3, z], '#3c4a44', 0.12, 1); poly3(c, [[x - 1.3, 6.1, z - 0.25], [x - 0.6, 6.1, z - 0.25], [x - 0.6, 6.1, z + 0.25], [x - 1.3, 6.1, z + 0.25]], '#f1e6b8', INK, 1); }
function streetItems(c, t) {
  const a = [];
  for (const [x, z, col] of CARS) a.push({ d: depth(c, [x, 0.8, z]), draw: () => car(c, x, z, col, x < 96 ? true : false) });
  const tz = -120 + ((t * 6) % 240); a.push({ d: depth(c, [106.2, 1.5, tz]), draw: () => tram(c, 106.2, tz) });
  for (let z = -100; z <= 100; z += 25) a.push({ d: depth(c, [96, 3, z]), draw: () => lamp(c, 96, z) });
  // catenary wire
  a.push({ d: depth(c, [106, 6, 0]) + 2, draw: () => { line3(c, [103.2, 5.8, -140], [103.2, 5.8, 140], 'rgba(40,40,40,0.6)', 0.04, 1); line3(c, [109.3, 5.8, -140], [109.3, 5.8, 140], 'rgba(40,40,40,0.6)', 0.04, 1); } });
  return a;
}
// ---------------- BELGRADE: Red Star stadium ("Marakana") as in 1976 ----------------
// open oval bowl (no roof yet – west-stand roof came in 1977), sunk into the ground, 7-lane running track,
// tallest on the west side and lower towards the east, four corner floodlight pylons.
const OV = { A: 42.2, R: 47, rows: 30, td: 0.85 };
function ovalPt(u, r = OV.R) { // u in [0,1): returns [x,z,nx,nz]
  const A = OV.A, per = 4 * A + 2 * Math.PI * r; let s = ((u % 1) + 1) % 1 * per;
  if (s < 2 * A) return [-A + s, r, 0, 1]; s -= 2 * A;
  if (s < Math.PI * r) { const a = Math.PI / 2 - s / r; return [A + Math.cos(a) * r, Math.sin(a) * r, Math.cos(a), Math.sin(a)]; } s -= Math.PI * r;
  if (s < 2 * A) return [A - s, -r, 0, -1]; s -= 2 * A;
  const a = -Math.PI / 2 - s / r; return [-A + Math.cos(a) * r, Math.sin(a) * r, Math.cos(a), Math.sin(a)];
}
const bowlH = z => lerp(11, 25, clamp((z / OV.R + 1) / 2)); // west (+z) tallest
const BOWL = (() => { const N = 120, segs = [], R = rng(29);
  for (let i = 0; i < N; i++) { const a = ovalPt(i / N), b = ovalPt((i + 1) / N); const s = { a, b, ha: bowlH(a[1]), hb: bowlH(b[1]), people: [], i };
    for (let k = 0; k < OV.rows; k++) for (let j = 0; j < 6; j++) s.people.push({ k, u: (j + 0.3 + R() * 0.4) / 6, ci: R(), ph: R() * 7, flag: R() < 0.025, scarf: R() < 0.12, gap: R() < 0.04 });
    segs.push(s); } return segs; })();
function bowlSeg(c, g, t, opt) {
  const pal = CROWD_PAL[opt.crowd || 'final'], { rows, td } = OV;
  const D = (u, k, y) => { const x = lerp(g.a[0], g.b[0], u), z = lerp(g.a[1], g.b[1], u), nx = lerp(g.a[2], g.b[2], u), nz = lerp(g.a[3], g.b[3], u); return [x + nx * k * td, y, z + nz * k * td]; };
  const hs = u => lerp(g.ha, g.hb, u) / rows, yk = (u, k) => 1.3 + (k + 1) * hs(u);
  const pt = (u, k, dy = 0) => D(u, k, 1.3 + dy);
  // rim (ground level outside – the bowl is dug in)
  poly3(c, [D(0, rows, yk(0, rows - 1)), D(1, rows, yk(1, rows - 1)), D(1, rows + 6, yk(1, rows - 1) + 0.3), D(0, rows + 6, yk(0, rows - 1) + 0.3)], '#1e2b24');
  poly3(c, [D(0, rows, yk(0, rows - 1)), D(1, rows, yk(1, rows - 1)), D(1, rows, yk(1, rows - 1) + 1.1), D(0, rows, yk(0, rows - 1) + 1.1)], '#c9c2b2', INK, 1);
  for (let k = rows - 1; k >= 0; k--) {
    const sh = 0.72 + 0.28 * (k / rows);
    poly3(c, [D(0, k, yk(0, k)), D(1, k, yk(1, k)), D(1, k + 1, yk(1, k)), D(0, k + 1, yk(0, k))], `rgb(${150 * sh | 0},${146 * sh | 0},${140 * sh | 0})`);
    for (const p of g.people) {
      if (p.k !== k || p.gap) continue;
      const col = pal[Math.floor(p.ci * pal.length)];
      const hop = opt.cheer ? Math.max(0, Math.sin(t * 9 + p.ph)) * 0.3 : Math.sin(t * 1.5 + p.ph) * 0.02;
      const pb = P(c, D(p.u, k + 0.55, yk(p.u, k) + 0.45 + hop));
      if (!pb) continue; const s = c.f / pb[2]; if (s < 1.2) continue;
      if (s < 5) { ctx.fillStyle = col; ctx.fillRect(pb[0] - s * 0.22, pb[1] - s * 0.55, s * 0.44, s * 0.7); continue; }
      ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(pb[0], pb[1], s * 0.24, s * 0.3, 0, 0, 7); ctx.fill();
      ctx.fillStyle = '#f3efe6'; ctx.beginPath(); ctx.arc(pb[0], pb[1] - s * 0.45, s * 0.19, 0, 7); ctx.fill();
      if (s > 10) { ctx.strokeStyle = INK; ctx.lineWidth = Math.max(0.8, s * 0.035); ctx.stroke(); }
      if (opt.cheer && s > 6 && p.ph > 3.5) { ctx.strokeStyle = col; ctx.lineWidth = Math.max(1, s * 0.07); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(pb[0] - s * 0.18, pb[1] - s * 0.2); ctx.lineTo(pb[0] - s * 0.34, pb[1] - s * 0.72); ctx.moveTo(pb[0] + s * 0.18, pb[1] - s * 0.2); ctx.lineTo(pb[0] + s * 0.34, pb[1] - s * 0.72); ctx.stroke(); }
      if (p.scarf && opt.scarf && s > 5) { ctx.fillStyle = opt.scarf; ctx.fillRect(pb[0] - s * 0.5, pb[1] - s * 0.95 - hop * s * 0.5, s, s * 0.13); }
      if (p.flag && opt.flags && s > 4) { const fl = opt.flags[Math.floor(p.ph) % opt.flags.length]; ctx.save(); ctx.translate(pb[0] + s * 0.2, pb[1] - s * 1.6); const sc = s * 0.9 / 150; ctx.scale(sc, sc * (1 + 0.08 * Math.sin(t * 6 + p.ph))); flagArt(fl); ctx.restore(); }
    }
    poly3(c, [D(0, k, yk(0, k) - hs(0)), D(1, k, yk(1, k) - hs(1)), D(1, k, yk(1, k)), D(0, k, yk(0, k))], `rgb(${96 * sh | 0},${94 * sh | 0},${92 * sh | 0})`);
    if (g.i % 5 === 0) line3(c, D(0.5, k, yk(0.5, k)), D(0.5, k + 1, yk(0.5, k)), '#d8d2c4', 0.5, 1);
  }
  // front wall + fence above the track
  poly3(c, [pt(0, 0, -1.3), pt(1, 0, -1.3), pt(1, 0), pt(0, 0)], '#d4cdbd', INK, 1.2);
  for (let u = 0; u < 1; u += 0.34) line3(c, pt(u, 0), pt(u, 0, 1.4), '#3a3f4a', 0.06, 1);
  line3(c, pt(0, 0, 1.4), pt(1, 0, 1.4), '#3a3f4a', 0.06, 1);
}
const PYLONS = [[-82, -64], [82, -64], [-82, 64], [82, 64]];
function pylon(c, m) {
  const [x, z] = m, base = bowlH(z) + 1.3, top = 64;
  const dx = -Math.sign(x), dz = -Math.sign(z); const tx = -dz * 0.7, tz = dx * 0.7; // tangent (perp to diagonal)
  const L = (y, s) => [x + tx * s * lerp(3.2, 1.2, (y - base) / (top - base)), y, z + tz * s * lerp(3.2, 1.2, (y - base) / (top - base))];
  const col = '#7c8496';
  line3(c, L(base, -1), L(top, -1), col, 0.45, 1); line3(c, L(base, 1), L(top, 1), col, 0.45, 1);
  for (let i = 0; i < 12; i++) { const y0 = lerp(base, top, i / 12), y1 = lerp(base, top, (i + 1) / 12); line3(c, L(y0, -1), L(y1, 1), col, 0.18, 1); line3(c, L(y0, 1), L(y1, -1), col, 0.18, 1); line3(c, L(y1, -1), L(y1, 1), col, 0.2, 1); }
  // light bank, tilted towards the pitch
  const q = (u, v) => [x + dx * 0.8 + tx * u * 1.2 + dx * v * 0.25, top + v, z + dz * 0.8 + tz * u * 1.2 + dz * v * 0.25];
  poly3(c, [q(-5, -1), q(5, -1), q(5, 6), q(-5, 6)], '#2a2f3e', INK, 2);
  for (let r = 0; r < 4; r++) for (let k = 0; k < 6; k++) { const p = P(c, q(-4 + k * 1.6, 0 + r * 1.5)); if (!p) continue; const s = Math.max(1.5, c.f * 0.55 / p[2]); ctx.fillStyle = '#fffbe6'; ctx.beginPath(); ctx.arc(p[0], p[1], s, 0, 7); ctx.fill(); }
  const cp = P(c, q(0, 2.5)); if (cp) { const r = Math.max(70, c.f * 30 / cp[2]); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const gg = ctx.createRadialGradient(cp[0], cp[1], 0, cp[0], cp[1], r); gg.addColorStop(0, 'rgba(255,250,225,0.8)'); gg.addColorStop(0.2, 'rgba(255,245,210,0.3)'); gg.addColorStop(1, 'rgba(255,240,200,0)'); ctx.fillStyle = gg; ctx.fillRect(cp[0] - r, cp[1] - r, r * 2, r * 2); ctx.restore(); }
}
function trackSurface(c) {
  const N = 96, ri = 36.6, ro = 45.2;
  const ring = (r, y) => { const a = []; for (let i = 0; i < N; i++) { const p = ovalPt(i / N, r); a.push([p[0], y, p[1]]); } return a; };
  // outer apron (concrete) + track (cinder red) + infield grass
  poly3(c, ring(OV.R, 0), '#b9b3a6');
  poly3(c, ring(ro, 0.003), '#9c4632');
  poly3(c, ring(ri, 0.006), '#3d8f44');
  // lane lines
  for (let l = 0; l <= 7; l++) { const r = ri + l * (ro - ri) / 7; for (let i = 0; i < N; i++) { const p0 = ovalPt(i / N, r), p1 = ovalPt((i + 1) / N, r); line3(c, [p0[0], 0.01, p0[1]], [p1[0], 0.01, p1[1]], 'rgba(255,255,255,0.75)', 0.06, 1); } }
  // cinder grain
  const R = rng(3); ctx.fillStyle = 'rgba(60,20,10,0.25)'; for (let i = 0; i < 500; i++) { const p = ovalPt(R(), lerp(ri, ro, R())); const q = P(c, [p[0], 0.01, p[1]]); if (!q) continue; const s = c.f / q[2]; if (s < 4) continue; ctx.fillRect(q[0], q[1], s * 0.08, s * 0.04); }
}
function beyondRim(c, t) { // ground level outside (dug-in bowl) – trees of Dedinje, lamp posts
  const R = rng(61);
  for (let i = 0; i < 80; i++) { const u = i / 80 + R() * 0.006, p = ovalPt(u, OV.R + OV.rows * OV.td + 6 + R() * 18); const y0 = bowlH(p[1]) + 2.4, q = P(c, [p[0], y0 + 3 + R() * 4, p[1]]); if (!q) continue; const r = c.f * (3.5 + R() * 3) / q[2]; ctx.fillStyle = R() < 0.5 ? '#16261f' : '#1c3027'; ctx.beginPath(); ctx.arc(q[0], q[1], r, 0, 7); ctx.arc(q[0] + r * 0.7, q[1] + r * 0.3, r * 0.8, 0, 7); ctx.fill(); }
}
function belgradeF(c, t, opt = {}, extra = []) {
  nightSkyF(c);
  // distant city glow on the horizon
  const hz = P(c, [c.x + 1000 * c.sy, c.y, c.z + 1000 * c.cy]); if (hz) { const g = ctx.createLinearGradient(0, hz[1] - 220, 0, hz[1] + 40); g.addColorStop(0, 'rgba(255,170,90,0)'); g.addColorStop(1, 'rgba(255,170,90,0.22)'); ctx.fillStyle = g; ctx.fillRect(0, hz[1] - 220, W, 260); }
  beyondRim(c, t);
  const pyl = PYLONS.map(m => ({ m, d: depth(c, [m[0], 40, m[1]]) })); for (const p of pyl) if (p.d > 30) pylon(c, p.m);
  const segs = BOWL.map(g => ({ g, d: depth(c, [(g.a[0] + g.b[0]) / 2 + g.a[2] * 12, 12, (g.a[1] + g.b[1]) / 2 + g.a[3] * 12]) })).filter(s => s.d > -25).sort((a, b) => b.d - a.d);
  for (const s of segs) bowlSeg(c, s.g, t, opt);
  for (const p of pyl) if (p.d <= 30 && p.d > NEAR) pylon(c, p.m);
  trackSurface(c);
  pitchGround(c, true);
  grassLight(c);
  const items = [...adBoards(c, Object.assign({ bo: 1.6, boe: 4.5, gap: 10 }, opt)), ...goal3(c, -1), ...goal3(c, 1), ...extra];
  items.sort((a, b) => b.d - a.d);
  for (const it of items) if (it.d > NEAR) it.draw();
}

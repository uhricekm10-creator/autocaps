// ===== procedural foliage: plants are *modelled* by small generators (branching / blade fans / leaf clusters),
// baked once into sprite atlases, then INSTANCED thousands of times in 3D (per-instance scale, flip, tint, wind skew, fog LOD).
const FOL = { protos: {}, cache: {} };
const vnoise = (x, z) => { const s = Math.sin(x * 0.173 + z * 0.091) * 0.5 + Math.sin(x * 0.041 - z * 0.067 + 1.3) * 0.35 + Math.sin(x * 0.29 + z * 0.33 + 4.1) * 0.15; return s * 0.5 + 0.5; };
function hsl(h, s, l) { return `hsl(${h},${s}%,${l}%)`; }
// ---- generators (draw into a w×h canvas, origin = bottom centre) ----
const GEN = {
  // fan of curved blades with two-tone gradient + moonlit rim + seed heads
  clump(R, w, h, o) { const n = o.n || 26; ctx.lineCap = 'round';
    for (let i = 0; i < n; i++) { const a = (R() - 0.5) * 1.3, len = h * (0.45 + 0.55 * R()), bend = (R() - 0.5) * 0.9 + a * 0.6, x0 = w / 2 + (R() - 0.5) * w * 0.18, lw = w * (0.012 + R() * 0.012);
      const tx = x0 + Math.sin(a) * len * 0.6 + bend * len * 0.25, ty = h - Math.cos(a) * len, mx = x0 + Math.sin(a) * len * 0.2, my = h - len * 0.55;
      const g = ctx.createLinearGradient(0, h, 0, ty); const L = o.l + R() * 8; g.addColorStop(0, hsl(o.h, o.s, L * 0.45)); g.addColorStop(0.6, hsl(o.h + 4, o.s, L)); g.addColorStop(1, hsl(o.h + 14, o.s - 6, L + 10));
      ctx.strokeStyle = g; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(x0, h); ctx.quadraticCurveTo(mx, my, tx, ty); ctx.stroke();
      if (R() < (o.seed ?? 0.25)) { ctx.fillStyle = hsl(45, 30, L + 18); for (let j = 0; j < 4; j++) { ctx.beginPath(); ctx.ellipse(tx + (R() - 0.5) * lw * 2, ty + j * lw * 1.4, lw * 0.9, lw * 1.8, a, 0, 7); ctx.fill(); } } } },
  // reeds with feathery plumes
  reed(R, w, h, o) { ctx.lineCap = 'round';
    for (let i = 0; i < (o.n || 9); i++) { const x0 = w / 2 + (R() - 0.5) * w * 0.3, len = h * (0.7 + 0.3 * R()), lean = (R() - 0.5) * w * 0.25, tx = x0 + lean, ty = h - len, L = o.l + R() * 6;
      ctx.strokeStyle = hsl(o.h, o.s, L); ctx.lineWidth = w * 0.014; ctx.beginPath(); ctx.moveTo(x0, h); ctx.quadraticCurveTo(x0 + lean * 0.2, h - len * 0.5, tx, ty); ctx.stroke();
      ctx.strokeStyle = hsl(40, 25, L + 22); ctx.lineWidth = w * 0.008; for (let j = 0; j < 12; j++) { const u = j / 12, px = tx + lean * 0.05 * u, py = ty + u * h * 0.16; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + (j % 2 ? 1 : -1) * w * 0.05, py + h * 0.03); ctx.stroke(); } } },
  // leafy bush: recursive stems + leaf ellipses, darker core, lit top
  bush(R, w, h, o) { const leaf = (x, y, s, a, L) => { ctx.fillStyle = hsl(o.h + (R() - 0.5) * 10, o.s, L); ctx.beginPath(); ctx.ellipse(x, y, s, s * 0.45, a, 0, 7); ctx.fill(); };
    const br = (x, y, a, len, d) => { const x2 = x + Math.sin(a) * len, y2 = y - Math.cos(a) * len; ctx.strokeStyle = hsl(30, 25, 12); ctx.lineWidth = Math.max(1, d * 1.6); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x2, y2); ctx.stroke();
      if (d <= 1) { for (let k = 0; k < 5; k++) leaf(x2 + (R() - 0.5) * len * 0.8, y2 + (R() - 0.5) * len * 0.6, w * (0.05 + R() * 0.04), R() * 3, o.l * (0.6 + 0.6 * (1 - y2 / h)) + R() * 6); return; }
      const n = 2 + (R() < 0.5 ? 1 : 0); for (let k = 0; k < n; k++) br(x2, y2, a + (R() - 0.5) * 1.4, len * (0.62 + R() * 0.2), d - 1); };
    for (let i = 0; i < 4; i++) br(w / 2 + (R() - 0.5) * w * 0.1, h, (R() - 0.5) * 1.4, h * 0.3, 4); },
  // moriche palm: curved trunk with rings + fan crown of fronds (each frond = rib + leaflets)
  palm(R, w, h, o) { const tx = w / 2 + (R() - 0.5) * w * 0.12, ty = h * 0.3, cx = w / 2 + (R() - 0.5) * w * 0.15;
    ctx.strokeStyle = hsl(30, 15, 14); ctx.lineWidth = w * 0.035; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(w / 2, h); ctx.quadraticCurveTo(cx, h * 0.65, tx, ty); ctx.stroke();
    ctx.strokeStyle = hsl(30, 12, 22); ctx.lineWidth = 2; for (let i = 1; i < 14; i++) { const u = i / 14, x = lerp(w / 2, tx, u) + (cx - w / 2) * Math.sin(u * Math.PI) * 0.5, y = lerp(h, ty, u); ctx.beginPath(); ctx.moveTo(x - w * 0.016, y); ctx.lineTo(x + w * 0.016, y); ctx.stroke(); }
    const nf = 13; for (let i = 0; i < nf; i++) { const a = -Math.PI * 0.95 + (i / (nf - 1)) * Math.PI * 0.9 + (R() - 0.5) * 0.15, len = w * (0.3 + R() * 0.12), droop = 0.35 + R() * 0.3, L = o.l + R() * 8;
      const ex = tx + Math.cos(a) * len, ey = ty + Math.sin(a) * len * 0.75 + len * droop * (Math.abs(Math.cos(a))), mx = tx + Math.cos(a) * len * 0.5, my = ty + Math.sin(a) * len * 0.5 - len * 0.12;
      ctx.strokeStyle = hsl(o.h, o.s, L * 0.7); ctx.lineWidth = w * 0.008; ctx.beginPath(); ctx.moveTo(tx, ty); ctx.quadraticCurveTo(mx, my, ex, ey); ctx.stroke();
      ctx.strokeStyle = hsl(o.h + 6, o.s, L); ctx.lineWidth = w * 0.006; for (let j = 2; j < 16; j++) { const u = j / 16, px = (1 - u) * (1 - u) * tx + 2 * u * (1 - u) * mx + u * u * ex, py = (1 - u) * (1 - u) * ty + 2 * u * (1 - u) * my + u * u * ey, ll = w * 0.07 * Math.sin(u * Math.PI);
        for (const sgn of [-1, 1]) { ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + Math.cos(a + sgn * 1.2) * ll, py + Math.sin(a + sgn * 1.2) * ll + ll * 0.6); ctx.stroke(); } } }
    ctx.fillStyle = hsl(25, 40, 22); for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc(tx + (R() - 0.5) * w * 0.05, ty + w * 0.03 + R() * w * 0.03, w * 0.012, 0, 7); ctx.fill(); } },
  // samán / acacia: recursive branching (L-system-like) + umbrella canopy built from many leaf clusters
  tree(R, w, h, o) { const tips = [];
    const br = (x, y, a, len, wd, d) => { const x2 = x + Math.sin(a) * len, y2 = y - Math.cos(a) * len; ctx.strokeStyle = hsl(25, 18, 10 + d); ctx.lineWidth = wd; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo((x + x2) / 2 + (R() - 0.5) * len * 0.2, (y + y2) / 2, x2, y2); ctx.stroke();
      if (d === 0) { tips.push([x2, y2]); return; } const n = d > 3 ? 2 : 2 + (R() < 0.4 ? 1 : 0); for (let k = 0; k < n; k++) { const sp = (k - (n - 1) / 2) * (0.9 + R() * 0.4); br(x2, y2, a * 0.6 + sp * (d > 3 ? 0.8 : 0.6), len * (0.72 + R() * 0.12), wd * 0.66, d - 1); } };
    br(w / 2, h, (R() - 0.5) * 0.1, h * 0.26, w * 0.05, 6);
    const canopy = (L, dy, s) => { for (const [x, y] of tips) for (let k = 0; k < 3; k++) { ctx.fillStyle = hsl(o.h + (R() - 0.5) * 12, o.s, L + R() * 6); ctx.beginPath(); ctx.ellipse(x + (R() - 0.5) * w * 0.06, y + dy + (R() - 0.5) * w * 0.03, w * 0.05 * s * (0.7 + R() * 0.6), w * 0.028 * s * (0.7 + R() * 0.6), 0, 0, 7); ctx.fill(); } };
    canopy(o.l * 0.55, w * 0.012, 1.25); canopy(o.l, 0, 1); canopy(o.l * 1.45, -w * 0.015, 0.6); },
  // little pale flowers among grass
  flowers(R, w, h, o) { GEN.clump(R, w, h, Object.assign({}, o, { n: 14, seed: 0 })); for (let i = 0; i < 7; i++) { const x = w / 2 + (R() - 0.5) * w * 0.6, y = h * (0.25 + R() * 0.4); ctx.strokeStyle = hsl(o.h, o.s, o.l * 0.8); ctx.lineWidth = w * 0.01; ctx.beginPath(); ctx.moveTo(x, h); ctx.lineTo(x, y); ctx.stroke(); ctx.fillStyle = R() < 0.5 ? '#d8d0e8' : '#e8dcb0'; for (let p = 0; p < 5; p++) { const a = p * 1.256; ctx.beginPath(); ctx.ellipse(x + Math.cos(a) * w * 0.018, y + Math.sin(a) * w * 0.018, w * 0.016, w * 0.009, a, 0, 7); ctx.fill(); } ctx.fillStyle = '#c8a040'; ctx.beginPath(); ctx.arc(x, y, w * 0.01, 0, 7); ctx.fill(); } },
};
// species: generator + world size (m) + colour + variants
const SPECIES = {
  clump: { gen: 'clump', w: 0.9, h: 0.85, px: [220, 210], o: { h: 135, s: 22, l: 30 }, v: 6 },
  tall: { gen: 'clump', w: 1.0, h: 1.25, px: [220, 270], o: { h: 128, s: 20, l: 28, n: 34, seed: 0.5 }, v: 4 },
  reed: { gen: 'reed', w: 0.8, h: 1.6, px: [160, 320], o: { h: 110, s: 18, l: 28 }, v: 3 },
  bush: { gen: 'bush', w: 1.6, h: 1.2, px: [300, 230], o: { h: 140, s: 20, l: 22 }, v: 4 },
  flowers: { gen: 'flowers', w: 0.8, h: 0.6, px: [200, 150], o: { h: 130, s: 20, l: 30 }, v: 3 },
  palm: { gen: 'palm', w: 9, h: 14, px: [520, 800], o: { h: 120, s: 18, l: 20 }, v: 4 },
  tree: { gen: 'tree', w: 16, h: 10, px: [800, 500], o: { h: 135, s: 16, l: 18 }, v: 4 },
};
function protoSprite(sp, vi) { const key = sp + vi; if (FOL.protos[key]) return FOL.protos[key]; const S = SPECIES[sp], R = rng(9000 + vi * 131 + sp.length * 17);
  return FOL.protos[key] = offCanvas(S.px[0], S.px[1], (w, h) => GEN[S.gen](R, w, h, S.o)); }
// fog-tinted LOD variant (8 fog steps) baked from the prototype, cached per fog colour
function fogSprite(sp, vi, k) { const st = Math.min(7, Math.round(k * 7)), key = sp + vi + '|' + st + '|' + FOG.col.join(','); if (FOL.cache[key]) return FOL.cache[key];
  const src = protoSprite(sp, vi); return FOL.cache[key] = offCanvas(src.width, src.height, (w, h) => { ctx.drawImage(src, 0, 0); if (st) { ctx.globalCompositeOperation = 'source-atop'; ctx.fillStyle = `rgba(${FOG.col.join(',')},${st / 7})`; ctx.fillRect(0, 0, w, h); } }); }
// one instance: billboard at base p, size s, flip, wind skew
function fol3(c, sp, vi, p, s, opt = {}) { const S = SPECIES[sp], d = depth(c, [p[0], S.h * s * 0.5, p[2]]); if (d < (opt.minD ?? 1.2)) return;
  dlAdd(d + (opt.bias || 0), () => { const q = P(c, p); if (!q) return; const sc = c.f / q[2], wpx = S.w * s * sc, hpx = S.h * s * sc; if (hpx < 1.2 || q[0] + wpx < 0 || q[0] - wpx > W || q[1] - hpx > H || q[1] < -10) return;
    const img = fogSprite(sp, vi, fogK(d)), sk = opt.sway || 0;
    ctx.save(); ctx.globalAlpha = opt.alpha ?? 1; ctx.setTransform((opt.flip ? -1 : 1) * wpx / img.width, 0, sk * hpx / img.height, hpx / img.height, q[0], q[1]); ctx.drawImage(img, -img.width / 2, -img.height); ctx.restore(); }); }
// scatter: jittered grid around the camera with a density field, species mix by noise, LOD distance bands
function foliage3(c, t, opt = {}) { const cell = opt.cell || 1.6, rad = opt.rad || 55, wind = opt.wind ?? 1, cx = Math.round(c.x / cell), cz = Math.round(c.z / cell), n = Math.ceil(rad / cell);
  for (let gx = -n; gx <= n; gx++) for (let gz = -Math.ceil(n * 0.25); gz <= n; gz++) { const ix = cx + gx, iz = cz + gz, R = rng((ix * 73856093) ^ (iz * 19349663) ^ 0x5bd1e995);
    const x = (ix + R()) * cell, z = (iz + R()) * cell, dn = vnoise(x, z), roll = R();
    if (opt.clear && opt.clear(x, z)) continue; if (roll > 0.35 + 0.6 * dn) continue;
    const dd = Math.hypot(x - c.x, z - c.z); if (dd > rad) continue;
    const pick = R(), sp = dn > 0.72 && pick < 0.25 ? 'bush' : dn < 0.3 && pick < 0.35 ? 'reed' : pick < 0.12 ? 'flowers' : dn > 0.55 ? 'tall' : 'clump', vi = Math.floor(R() * SPECIES[sp].v), s = 0.7 + R() * 0.7;
    const sw = wind * Math.sin(t * 1.4 + x * 0.3 + z * 0.17) * 0.12 + (opt.bend ? opt.bend(x, z, 0) * 0.5 : 0);
    fol3(c, sp, vi, [x, 0, z], s, { flip: R() < 0.5, sway: sw, minD: opt.minD ?? 2.2 }); } }
// hero trees: groves of moriche palms + samán trees placed procedurally on the horizon and near the farmhouse
function groves3(c, t, opt = {}) { const R = rng(opt.seed || 404), hx = opt.hx ?? 2.5, hz = opt.hz ?? 60;
  const put = (sp, x, z, s) => fol3(c, sp, Math.floor(R() * SPECIES[sp].v), [x, 0, z], s, { flip: R() < 0.5, sway: Math.sin(t * 0.5 + x) * 0.015, minD: 3 });
  for (let i = 0; i < 9; i++) put('palm', hx - 12 + R() * 24 + (i % 2 ? 9 : -9), hz + 4 + R() * 10, 0.8 + R() * 0.5);   // moriche grove behind the house
  put('tree', hx + 14, hz - 6, 1.1); put('tree', hx - 16, hz + 2, 0.9);
  for (let i = 0; i < 46; i++) { const a = R() * Math.PI * 2, rr = 120 + R() * 70; put(R() < 0.45 ? 'palm' : 'tree', Math.sin(a) * rr, 20 + Math.cos(a) * rr, 0.8 + R() * 0.9); } }

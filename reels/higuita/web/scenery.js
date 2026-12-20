// ===== scenery: Naples 1990 (Italia 90) and old Wembley 1995 (night, floodlights, twin towers) =====
const shade = (hex, k) => { const v = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)); return `rgb(${v.map(x => Math.max(0, Math.min(255, Math.round(x * k)))).join(',')})`; };
function mixC(a, b, u) { const pa = [1, 3, 5].map(i => parseInt(a.slice(i, i + 2), 16)), pb = [1, 3, 5].map(i => parseInt(b.slice(i, i + 2), 16)); return `rgb(${pa.map((v, i) => Math.round(lerp(v, pb[i], u))).join(',')})`; }
CROWD_PAL.it90 = ['#2a9a4a', '#d8202f', '#f5c518', '#fcd116', '#ffffff', '#2f5fb8', '#e8e2d0', '#2a9a4a', '#f5c518', '#d8202f'];
CROWD_PAL.wem = ['#ffffff', '#d8202f', '#1d2f6b', '#ffffff', '#e8e2d0', '#d8202f', '#fcd116', '#ffffff', '#1d2f6b', '#9aa3b5'];

// ---------- generic oval bowl ----------
function ovalP(G, u, r) { // u in [0,1): [x, z, nx, nz]
  const A = G.A, per = 4 * A + 2 * Math.PI * r; let s = ((u % 1) + 1) % 1 * per;
  if (s < 2 * A) return [-A + s, r, 0, 1]; s -= 2 * A;
  if (s < Math.PI * r) { const a = Math.PI / 2 - s / r; return [A + Math.cos(a) * r, Math.sin(a) * r, Math.cos(a), Math.sin(a)]; } s -= Math.PI * r;
  if (s < 2 * A) return [A - s, -r, 0, -1]; s -= 2 * A;
  const a = -Math.PI / 2 - s / r; return [-A + Math.cos(a) * r, Math.sin(a) * r, Math.cos(a), Math.sin(a)];
}
function makeBowl(G, seed) {
  const segs = [], R = rng(seed);
  for (let i = 0; i < G.N; i++) { const a = ovalP(G, i / G.N, G.R), b = ovalP(G, (i + 1) / G.N, G.R); const s = { a, b, people: [], i };
    for (let k = 0; k < G.rows; k++) for (let j = 0; j < 6; j++) s.people.push({ k, u: (j + 0.3 + R() * 0.4) / 6, ci: R(), ph: R() * 7, flag: R() < 0.025, scarf: R() < 0.1, gap: R() < 0.035, cam: R() < 0.012 });
    segs.push(s); }
  return segs;
}
function person(c, pb, col, s, p, t, opt) {
  if (s < 5) { ctx.fillStyle = col; ctx.fillRect(pb[0] - s * 0.22, pb[1] - s * 0.55, s * 0.44, s * 0.7); return; }
  ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(pb[0], pb[1], s * 0.24, s * 0.3, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#f3efe6'; ctx.beginPath(); ctx.arc(pb[0], pb[1] - s * 0.45, s * 0.19, 0, 7); ctx.fill();
  if (s > 10) { ctx.strokeStyle = INK; ctx.lineWidth = Math.max(0.8, s * 0.035); ctx.stroke(); }
  const up = opt.cheer || (opt.hands && p.ph > 2);
  if (up && s > 6 && p.ph > 2.2) { ctx.strokeStyle = col; ctx.lineWidth = Math.max(1, s * 0.07); ctx.lineCap = 'round'; ctx.beginPath();
    if (opt.hands) { ctx.moveTo(pb[0] - s * 0.18, pb[1] - s * 0.2); ctx.lineTo(pb[0] - s * 0.3, pb[1] - s * 0.62); ctx.lineTo(pb[0] - s * 0.12, pb[1] - s * 0.6); ctx.moveTo(pb[0] + s * 0.18, pb[1] - s * 0.2); ctx.lineTo(pb[0] + s * 0.3, pb[1] - s * 0.62); ctx.lineTo(pb[0] + s * 0.12, pb[1] - s * 0.6); }
    else { ctx.moveTo(pb[0] - s * 0.18, pb[1] - s * 0.2); ctx.lineTo(pb[0] - s * 0.34, pb[1] - s * 0.72); ctx.moveTo(pb[0] + s * 0.18, pb[1] - s * 0.2); ctx.lineTo(pb[0] + s * 0.34, pb[1] - s * 0.72); }
    ctx.stroke(); }
  if (p.scarf && opt.scarf && s > 5) { ctx.fillStyle = opt.scarf; ctx.fillRect(pb[0] - s * 0.5, pb[1] - s * 0.95, s, s * 0.13); }
  if (p.flag && opt.flags && s > 4) { const fl = opt.flags[Math.floor(p.ph) % opt.flags.length]; ctx.save(); ctx.translate(pb[0] + s * 0.2, pb[1] - s * 1.6); const sc = s * 0.9 / 150; ctx.scale(sc, sc * (1 + 0.08 * Math.sin(t * 6 + p.ph))); flagArt(fl); ctx.restore(); }
  if (p.cam && opt.flashes) { const ph = (t * 3 + p.ph * 5) % 7; if (ph < 0.12) { const r = Math.max(6, s * 1.2); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(pb[0], pb[1] - s * 0.5, 0, pb[0], pb[1] - s * 0.5, r); g.addColorStop(0, 'rgba(255,255,255,0.95)'); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(pb[0] - r, pb[1] - s * 0.5 - r, 2 * r, 2 * r); ctx.restore(); } }
}
function bowlSegG(c, G, g, t, opt) {
  const pal = CROWD_PAL[opt.crowd || 'wem'], { rows, td } = G;
  const D = (u, k, y) => { const x = lerp(g.a[0], g.b[0], u), z = lerp(g.a[1], g.b[1], u), nx = lerp(g.a[2], g.b[2], u), nz = lerp(g.a[3], g.b[3], u); return [x + nx * k * td, y, z + nz * k * td]; };
  const yk = k => G.y0 + (k + 1) * G.rise;
  const top = yk(rows - 1);
  // back wall / rim
  if (G.roof && c.y > G.roofBack) {
    poly3(c, [D(0, rows + 1, 0), D(1, rows + 1, 0), D(1, rows + 1, G.roofBack + 1.5), D(0, rows + 1, G.roofBack + 1.5)], '#d9d4c8', INK, 1);
    for (const u of [0.25, 0.75]) line3(c, D(u, rows + 1.05, 0), D(u, rows + 1.05, G.roofBack + 1.5), '#b9b3a6', 0.5, 1);
    poly3(c, [D(0, rows + 1.05, 6), D(1, rows + 1.05, 6), D(1, rows + 1.05, 8), D(0, rows + 1.05, 8)], '#3a4152');
  }
  if (G.roof) {
    poly3(c, [D(0, rows, top - 0.2), D(1, rows, top - 0.2), D(1, rows, G.roofBack), D(0, rows, G.roofBack)], '#1a1e2b');
    for (let u = 0.25; u < 1; u += 0.5) line3(c, D(u, rows - 0.1, top), D(u, rows - 0.1, G.roofBack), '#2c3242', 0.25, 1);
  } else {
    poly3(c, [D(0, rows, top), D(1, rows, top), D(1, rows + 5, top + 0.3), D(0, rows + 5, top + 0.3)], opt.day ? '#7f8a72' : '#1e2b24');
    poly3(c, [D(0, rows, top), D(1, rows, top), D(1, rows, top + 1.1), D(0, rows, top + 1.1)], '#c9c2b2', INK, 1);
  }
  for (let k = rows - 1; k >= 0; k--) {
    const sh = (G.roof ? 0.55 + 0.45 * Math.pow(1 - k / rows, 0.6) : 0.72 + 0.28 * (k / rows)) * (opt.day ? 1.1 : 1);
    const seat = G.seat || '#96928c';
    poly3(c, [D(0, k, yk(k)), D(1, k, yk(k)), D(1, k + 1, yk(k)), D(0, k + 1, yk(k))], shade(seat, sh));
    for (const p of g.people) {
      if (p.k !== k || p.gap) continue;
      const col = pal[Math.floor(p.ci * pal.length)];
      const hop = opt.cheer ? Math.max(0, Math.sin(t * 9 + p.ph)) * 0.3 : (opt.stand ? 0.25 : Math.sin(t * 1.5 + p.ph) * 0.02);
      const pb = P(c, D(p.u, k + 0.55, yk(k) + 0.45 + hop)); if (!pb) continue;
      const s = c.f / pb[2]; if (s < 1.2) continue;
      person(c, pb, sh < 0.75 ? shade(col.length === 7 ? col : '#ffffff', 0.55 + sh * 0.45) : col, s, p, t, opt);
    }
    poly3(c, [D(0, k, yk(k) - G.rise), D(1, k, yk(k) - G.rise), D(1, k, yk(k)), D(0, k, yk(k))], shade(G.riser || '#605e5c', sh));
    if (g.i % 6 === 0) line3(c, D(0.5, k, yk(k)), D(0.5, k + 1, yk(k)), '#d8d2c4', 0.45, 1);
  }
  // front wall
  poly3(c, [D(0, 0, 0), D(1, 0, 0), D(1, 0, G.y0), D(0, 0, G.y0)], G.wall || '#d4cdbd', INK, 1.2);
  if (G.wallBand) poly3(c, [D(0, -0.02, G.y0 * 0.45), D(1, -0.02, G.y0 * 0.45), D(1, -0.02, G.y0 * 0.75), D(0, -0.02, G.y0 * 0.75)], G.wallBand);
}
// roof over a bowl segment (drawn after the stands so it covers the upper rows)
function roofSeg(c, G, g, t) {
  const { rows, td } = G;
  const D = (u, k, y) => { const x = lerp(g.a[0], g.b[0], u), z = lerp(g.a[1], g.b[1], u), nx = lerp(g.a[2], g.b[2], u), nz = lerp(g.a[3], g.b[3], u); return [x + nx * k * td, y, z + nz * k * td]; };
  const kf = G.roofFront, yf = G.roofY, yb = G.roofBack + 1.5;
  // underside (dark steel) and top (translucent panels)
  const camAbove = c.y > yf + 2;
  if (camAbove) {
    poly3(c, [D(0, kf, yf + 1.6), D(1, kf, yf + 1.6), D(1, rows + 1, yb), D(0, rows + 1, yb)], '#b8c4cf', INK, 1);
    for (let k = kf + 4; k < rows; k += 5) line3(c, D(0, k, lerp(yf + 1.6, yb, (k - kf) / (rows + 1 - kf))), D(1, k, lerp(yf + 1.6, yb, (k - kf) / (rows + 1 - kf))), '#93a1ae', 0.12, 1);
    line3(c, D(0, kf, yf + 1.6), D(0, rows + 1, yb), '#8695a3', 0.2, 1);
  } else {
    poly3(c, [D(0, kf, yf), D(1, kf, yf), D(1, rows + 1, yb - 1), D(0, rows + 1, yb - 1)], '#242936');
    // girders
    line3(c, D(0, kf, yf), D(0, rows + 1, yb - 1), '#3b4252', 0.35, 1);
    line3(c, D(0.5, kf, yf), D(0.5, rows + 1, yb - 1), '#30364a', 0.18, 1);
    for (let k = kf + 6; k < rows; k += 7) line3(c, D(0, k, lerp(yf, yb - 1, (k - kf) / (rows + 1 - kf))), D(1, k, lerp(yf, yb - 1, (k - kf) / (rows + 1 - kf))), '#3b4252', 0.15, 1);
  }
  // white fascia with the floodlight strip
  poly3(c, [D(0, kf, yf), D(1, kf, yf), D(1, kf, yf + 1.6), D(0, kf, yf + 1.6)], '#e9e7df', INK, 1.2);
  if (!camAbove) poly3(c, [D(0, kf + 0.05, yf - 0.05), D(1, kf + 0.05, yf - 0.05), D(1, kf + 0.05, yf + 0.35), D(0, kf + 0.05, yf + 0.35)], '#2c3140');
  for (const u of [0.2, 0.7]) { const q = P(c, D(u, kf - 0.1, yf + 0.2)); if (!q) continue; const s = c.f / q[2];
    ctx.fillStyle = '#fffbe6'; ctx.beginPath(); ctx.ellipse(q[0], q[1], Math.max(1.6, s * 0.45), Math.max(1.2, s * 0.3), 0, 0, 7); ctx.fill();
    if (g.i % 2 === 0) { const r = Math.max(26, s * 9); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const gg = ctx.createRadialGradient(q[0], q[1], 0, q[0], q[1], r); gg.addColorStop(0, 'rgba(255,250,225,0.5)'); gg.addColorStop(0.25, 'rgba(255,245,210,0.15)'); gg.addColorStop(1, 'rgba(255,240,200,0)'); ctx.fillStyle = gg; ctx.fillRect(q[0] - r, q[1] - r, 2 * r, 2 * r); ctx.restore(); } }
}

// ---------- Naples, 1990 (illustrative: open bowl with running track, daytime) ----------
const NAP = { A: 42.2, R: 47, rows: 30, td: 0.85, rise: 0.62, y0: 1.3, N: 110, seat: '#9a958c', riser: '#68645e' };
const NAP_BOWL = makeBowl(NAP, 29);
function daySky(c) {
  const hz = P(c, [c.x + 1000 * c.sy, c.y, c.z + 1000 * c.cy]); const hy = hz ? hz[1] : H * 0.5;
  const g = ctx.createLinearGradient(0, hy - 1500, 0, hy); g.addColorStop(0, '#3d8fd8'); g.addColorStop(0.6, '#7fc0ee'); g.addColorStop(1, '#d6efff');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const R = rng(9);
  for (let i = 0; i < 10; i++) { const a = R() * 6.28, el = 0.1 + R() * 0.4; const p = P(c, [c.x + Math.cos(a) * 800, c.y + 800 * Math.sin(el), c.z + Math.sin(a) * 800]); if (!p) continue; const s = 50 + R() * 50;
    ctx.fillStyle = 'rgba(255,255,255,0.92)'; ctx.beginPath(); ctx.ellipse(p[0], p[1], s * 1.8, s * 0.55, 0, 0, 7); ctx.ellipse(p[0] - s * 0.7, p[1] - s * 0.25, s * 0.8, s * 0.55, 0, 0, 7); ctx.ellipse(p[0] + s * 0.5, p[1] - s * 0.4, s, s * 0.7, 0, 0, 7); ctx.fill(); }
  return hy;
}
function trackRing(c, G, ri, ro, col, lanes, grain) {
  const N = 96, ring = (r, y) => { const a = []; for (let i = 0; i < N; i++) { const p = ovalP(G, i / N, r); a.push([p[0], y, p[1]]); } return a; };
  poly3(c, ring(G.R, 0), G.apron || '#b9b3a6');
  poly3(c, ring(ro, 0.003), col);
  poly3(c, ring(ri, 0.006), '#3d8f44');
  for (let l = 0; l <= lanes; l++) { const r = ri + l * (ro - ri) / Math.max(1, lanes); if (lanes === 0 && l > 0) break; for (let i = 0; i < N; i++) { const p0 = ovalP(G, i / N, r), p1 = ovalP(G, (i + 1) / N, r); line3(c, [p0[0], 0.01, p0[1]], [p1[0], 0.01, p1[1]], 'rgba(255,255,255,0.75)', 0.06, 1); } }
  const R = rng(3); ctx.fillStyle = grain; for (let i = 0; i < 600; i++) { const p = ovalP(G, R(), lerp(ri, ro, R())); const q = P(c, [p[0], 0.01, p[1]]); if (!q) continue; const s = c.f / q[2]; if (s < 4) continue; ctx.fillRect(q[0], q[1], s * 0.08, s * 0.04); }
}
function naplesF(c, t, opt = {}, extra = []) {
  daySky(c);
  // hills of Fuorigrotta behind the rim (illustrative)
  const R = rng(71);
  for (let i = 0; i < 70; i++) { const p = ovalP(NAP, i / 70 + R() * 0.01, NAP.R + NAP.rows * NAP.td + 8 + R() * 14); const q = P(c, [p[0], 20 + R() * 6, p[1]]); if (!q) continue; const r = c.f * (4 + R() * 3) / q[2]; ctx.fillStyle = R() < 0.5 ? '#5f8f5a' : '#6d9c63'; ctx.beginPath(); ctx.arc(q[0], q[1], r, 0, 7); ctx.arc(q[0] + r * 0.7, q[1] + r * 0.3, r * 0.8, 0, 7); ctx.fill(); }
  const o = Object.assign({ crowd: 'it90', day: true, flags: ['col', 'cmr', 'ita'] }, opt);
  const segs = NAP_BOWL.map(g => ({ g, d: depth(c, [(g.a[0] + g.b[0]) / 2 + g.a[2] * 12, 12, (g.a[1] + g.b[1]) / 2 + g.a[3] * 12]) })).filter(s => s.d > -25).sort((a, b) => b.d - a.d);
  for (const s of segs) bowlSegG(c, NAP, s.g, t, o);
  trackRing(c, NAP, 36.6, 45.2, '#a8553b', 7, 'rgba(60,20,10,0.25)');
  pitchGround(c, true);
  const items = [...adBoards(c, Object.assign({ bo: 1.6, boe: 4.5, gap: 10, boards: ['ITALIA 90', 'NAPOLI', 'WORLD CUP'] }, opt)), ...goal3(c, -1), ...goal3(c, 1), ...extra];
  items.sort((a, b) => b.d - a.d);
  for (const it of items) if (it.d > NEAR) it.draw();
}

// ---------- old Wembley, 1995 ----------
// pitch + greyhound track inside an oval bowl; all-round roof (1963) with a floodlit white fascia; twin towers at the west end.
const WEM = { A: 30, R: 50, rows: 34, td: 0.82, rise: 0.5, y0: 1.5, N: 120, roof: true, roofFront: 3, roofY: 22, roofBack: 26.5, seat: '#8c3a40', riser: '#4a4448', wall: '#e2ddd2', wallBand: '#1d2f6b' };
const WEM_BOWL = makeBowl(WEM, 47);
const TOWERS = [[-128, -15], [-128, 15]];
function tower(c, X, Z, t) {
  const W1 = '#efede4', S1 = '#d3d0c4', S2 = '#bcb8aa', win = '#3a4152';
  const box = (x0, x1, y0, y1, z0, z1, cf, cs) => { // draw the faces the camera sees
    const fx = c.x > x1 ? x1 : c.x < x0 ? x0 : null, fz = c.z > z1 ? z1 : c.z < z0 ? z0 : null;
    if (fz != null) poly3(c, [[x0, y0, fz], [x1, y0, fz], [x1, y1, fz], [x0, y1, fz]], cs, INK, 1.2);
    if (fx != null) poly3(c, [[fx, y0, z0], [fx, y0, z1], [fx, y1, z1], [fx, y1, z0]], cf, INK, 1.2);
    if (c.y > y1) poly3(c, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], shade('#efede4', 0.92), INK, 1);
    return { fx, fz };
  };
  const hw = 4.6;
  const f = box(X - hw, X + hw, 0, 26, Z - hw, Z + hw, W1, S1);
  // tall arched windows on the visible faces
  const arch = (face, a0, a1, y0, y1) => { const pts = []; const n = 10; const mid = (a0 + a1) / 2, r = (a1 - a0) / 2;
    const mk = (a, y) => face.k === 'x' ? [face.v + face.o, y, a] : [a, y, face.v + face.o];
    pts.push(mk(a0, y0)); pts.push(mk(a0, y1)); for (let i = 1; i < n; i++) { const th = Math.PI * i / n; pts.push(mk(mid - Math.cos(th) * r, y1 + Math.sin(th) * r)); } pts.push(mk(a1, y1)); pts.push(mk(a1, y0));
    poly3(c, pts, win, INK, 1); };
  if (f.fx != null) for (const a of [-2.2, 2.2]) arch({ k: 'x', v: f.fx, o: Math.sign(c.x - X) * 0.05 }, Z + a - 1, Z + a + 1, 4, 19);
  if (f.fz != null) for (const a of [-2.2, 2.2]) arch({ k: 'z', v: f.fz, o: Math.sign(c.z - Z) * 0.05 }, X + a - 1, X + a + 1, 4, 19);
  box(X - hw - 0.4, X + hw + 0.4, 25.2, 26.6, Z - hw - 0.4, Z + hw + 0.4, S2, S2);
  const h2 = 3.6; const f2 = box(X - h2, X + h2, 26.6, 33, Z - h2, Z + h2, W1, S1);
  if (f2.fx != null) for (const a of [-1.6, 1.6]) arch({ k: 'x', v: f2.fx, o: Math.sign(c.x - X) * 0.05 }, Z + a - 0.75, Z + a + 0.75, 27.6, 31);
  if (f2.fz != null) for (const a of [-1.6, 1.6]) arch({ k: 'z', v: f2.fz, o: Math.sign(c.z - Z) * 0.05 }, X + a - 0.75, X + a + 0.75, 27.6, 31);
  box(X - h2 - 0.3, X + h2 + 0.3, 33, 34, Z - h2 - 0.3, Z + h2 + 0.3, S2, S2);
  // dome + lantern + flagpole (screen space dome)
  const qc = P(c, [X, 34, Z]), qr = P(c, [X, 34, Z + 3.4]), qt = P(c, [X, 39, Z]);
  if (qc && qt) { const rx = Math.max(4, c.f * 3.4 / qc[2]), ry = qc[1] - qt[1];
    ctx.fillStyle = W1; ctx.strokeStyle = INK; ctx.lineWidth = Math.max(1, rx * 0.05); ctx.beginPath(); ctx.ellipse(qc[0], qc[1], rx, ry, 0, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = S2; ctx.lineWidth = Math.max(1, rx * 0.03); for (const k of [-0.5, 0, 0.5]) { ctx.beginPath(); ctx.ellipse(qc[0], qc[1], rx * Math.abs(k) + 0.01, ry, 0, Math.PI, 0); ctx.stroke(); }
    ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.beginPath(); ctx.ellipse(qc[0] - rx * 0.35, qc[1] - ry * 0.55, rx * 0.18, ry * 0.25, 0, 0, 7); ctx.fill(); }
  box(X - 0.7, X + 0.7, 38.6, 41, Z - 0.7, Z + 0.7, W1, S1);
  line3(c, [X, 41, Z], [X, 50, Z], '#d9d6cc', 0.18, 1.5);
  const fp = P(c, [X, 49.5, Z]); if (fp) { const s = c.f * 4.2 / fp[2] / 150; ctx.save(); ctx.translate(fp[0], fp[1]); ctx.scale(s * (c.z > Z ? -1 : 1) * 1, s * (1 + 0.06 * Math.sin(t * 5 + Z))); ctx.fillStyle = INK; ctx.fillRect(-2, -2, 154, 104); flagArt('gbr'); ctx.restore(); }
  // night uplight on the towers
  const ql = P(c, [X, 18, Z]); if (ql && c.f / ql[2] > 2) { const r = c.f * 16 / ql[2]; ctx.save(); ctx.globalCompositeOperation = 'lighter'; const gg = ctx.createRadialGradient(ql[0], ql[1], 0, ql[0], ql[1], r); gg.addColorStop(0, 'rgba(255,240,200,0.18)'); gg.addColorStop(1, 'rgba(255,240,200,0)'); ctx.fillStyle = gg; ctx.fillRect(ql[0] - r, ql[1] - r, 2 * r, 2 * r); ctx.restore(); }
}
function scoreboard(c, txt) { // electronic board hanging under the east-end roof
  const x = WEM.A + WEM.R + 6, y0 = 15.5, y1 = 20, z0 = -9, z1 = 9;
  poly3(c, [[x, y0, z0], [x, y0, z1], [x, y1, z1], [x, y1, z0]], '#0c0e14', INK, 2);
  line3(c, [x, y1, -6], [x + 2, WEM.roofY + 1, -6], '#3b4252', 0.2, 1); line3(c, [x, y1, 6], [x + 2, WEM.roofY + 1, 6], '#3b4252', 0.2, 1);
  const a = P(c, [x - 0.05, (y0 + y1) / 2, z1]), b = P(c, [x - 0.05, (y0 + y1) / 2, z0]), tt = P(c, [x - 0.05, y1, 0]), bb = P(c, [x - 0.05, y0, 0]);
  if (!a || !b || !tt || !bb) return; const w = Math.hypot(b[0] - a[0], b[1] - a[1]), h = Math.abs(bb[1] - tt[1]); if (w < 20) return;
  ctx.save(); ctx.translate((a[0] + b[0]) / 2, (tt[1] + bb[1]) / 2); ctx.rotate(Math.atan2(b[1] - a[1], b[0] - a[0]) * (a[0] < b[0] ? 1 : 0));
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#ffcf4a'; ctx.font = `800 ${h * 0.32}px "JetBrains Mono", monospace`;
  ctx.fillText(txt[0], 0, -h * 0.2); ctx.fillText(txt[1], 0, h * 0.2); ctx.restore();
}
function wembleyF(c, t, opt = {}, extra = []) {
  nightSkyF(c);
  const hz = P(c, [c.x + 1000 * c.sy, c.y, c.z + 1000 * c.cy]); if (hz) { const g = ctx.createLinearGradient(0, hz[1] - 260, 0, hz[1] + 40); g.addColorStop(0, 'rgba(255,160,80,0)'); g.addColorStop(1, 'rgba(255,160,80,0.25)'); ctx.fillStyle = g; ctx.fillRect(0, hz[1] - 260, W, 300); }
  // London around (aerial shots only): ground, roads, low roofs + lights
  if (c.y > 40) {
    poly3(c, [[-900, -0.2, -900], [900, -0.2, -900], [900, -0.2, 900], [-900, -0.2, 900]], '#161b26');
    poly3(c, [[-180, -0.1, -125], [180, -0.1, -125], [180, -0.1, 125], [-180, -0.1, 125]], '#1f2633');
    for (const z of [-140, 140]) line3(c, [-700, 0, z], [700, 0, z], '#3a3f4a', 6, 1);
    line3(c, [-150, 0, -700], [-150, 0, 700], '#3a3f4a', 6, 1);
    { const R2 = rng(77); for (let i = 0; i < 90; i++) { const x = -600 + R2() * 1200, z = -600 + R2() * 1200; if (Math.abs(x) < 200 && Math.abs(z) < 150) continue; const w = 8 + R2() * 14, h = 4 + R2() * 10; poly3(c, [[x, h, z], [x + w, h, z], [x + w, h, z + w * 0.6], [x, h, z + w * 0.6]], '#2a303c', '#11141b', 1); } }
    // entrance building between the twin towers
    poly3(c, [[-127, 14, -15], [-127, 14, 15], [-112, 14, 15], [-112, 14, -15]], '#d6d2c6', INK, 1);
    poly3(c, [[-112, 0, -15], [-112, 0, 15], [-112, 14, 15], [-112, 14, -15]], '#e8e5dc', INK, 1);
  }
  if (c.y > 40) { const R = rng(5); for (let i = 0; i < 260; i++) { const a = R() * 6.28, d = 140 + R() * 300; const q = P(c, [Math.cos(a) * d, 0, Math.sin(a) * d * 0.8]); if (!q) continue; const s = c.f / q[2]; ctx.fillStyle = R() < 0.5 ? 'rgba(255,210,140,0.8)' : 'rgba(255,240,210,0.6)'; ctx.fillRect(q[0], q[1], Math.max(1.5, s * 1.2), Math.max(1.5, s * 0.8)); } }
  const o = Object.assign({ crowd: 'wem', flags: ['eng', 'col'], flashes: true }, opt);
  const tw = TOWERS.map(p => ({ p, d: depth(c, [p[0], 20, p[1]]) })).sort((a, b) => b.d - a.d);
  for (const x of tw) if (x.d > 0) tower(c, x.p[0], x.p[1], t);
  const segs = WEM_BOWL.map(g => ({ g, d: depth(c, [(g.a[0] + g.b[0]) / 2 + g.a[2] * 14, 12, (g.a[1] + g.b[1]) / 2 + g.a[3] * 14]) })).filter(s => s.d > -30).sort((a, b) => b.d - a.d);
  for (const s of segs) { bowlSegG(c, WEM, s.g, t, o); roofSeg(c, WEM, s.g, t); }
  if (o.score) scoreboard(c, o.score);
  // greyhound track (sand) with the inner rail, then grass and pitch
  trackRing(c, WEM, 42, 48.6, '#c49a62', 0, 'rgba(90,60,30,0.28)');
  { const N = 96; for (let i = 0; i < N; i++) { const p0 = ovalP(WEM, i / N, 48.3), p1 = ovalP(WEM, (i + 1) / N, 48.3); line3(c, [p0[0], 0.8, p0[1]], [p1[0], 0.8, p1[1]], '#e9e7df', 0.08, 1); if (i % 2 === 0) line3(c, [p0[0], 0, p0[1]], [p0[0], 0.8, p0[1]], '#9a978e', 0.05, 1); } }
  pitchGround(c, true);
  grassLight(c);
  const items = [...adBoards(c, Object.assign({ bo: 3, boe: 4.5, gap: 9, boards: ['WEMBLEY', 'ENGLAND v COLOMBIA', '1995'] }, opt)), ...goal3(c, -1), ...goal3(c, 1), ...extra];
  items.sort((a, b) => b.d - a.d);
  for (const it of items) if (it.d > NEAR) it.draw();
}

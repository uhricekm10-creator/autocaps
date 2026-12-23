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
function roofSeg(c, G, g, t, kfo) {
  const { rows, td } = G;
  const D = (u, k, y) => { const x = lerp(g.a[0], g.b[0], u), z = lerp(g.a[1], g.b[1], u), nx = lerp(g.a[2], g.b[2], u), nz = lerp(g.a[3], g.b[3], u); return [x + nx * k * td, y, z + nz * k * td]; };
  const kf = kfo != null ? kfo : G.roofFront, yf = G.roofY, yb = G.roofBack + 1.5;
  // underside (dark steel) and top (translucent panels)
  const camAbove = c.y > yf + 2;
  if (camAbove) {
    // solid roof seen from the air: metal sheeting, translucent inner band lit from below, radial ribs
    const Y = k => lerp(yf + 1.6, yb, (k - kf) / (rows + 1 - kf)), kb = kf + 7;
    poly3(c, [D(0, kf, yf + 1.6), D(1, kf, yf + 1.6), D(1, kb, Y(kb)), D(0, kb, Y(kb))], '#e8e2c8');
    poly3(c, [D(0, kb, Y(kb)), D(1, kb, Y(kb)), D(1, rows + 1.4, yb), D(0, rows + 1.4, yb)], g.i % 2 ? '#8f99a6' : '#97a1ad');
    for (let k = kb + 3; k < rows; k += 4) line3(c, D(0, k, Y(k)), D(1, k, Y(k)), '#7d8794', 0.1, 1);
    for (const u of [0, 0.5]) line3(c, D(u, kf, yf + 1.6), D(u, rows + 1.4, yb), '#6b7480', u ? 0.12 : 0.25, 1);
    line3(c, D(0, kb, Y(kb)), D(1, kb, Y(kb)), '#6b7480', 0.15, 1);
    line3(c, D(0, rows + 1.4, yb), D(1, rows + 1.4, yb), '#e2ddd2', 0.5, 1);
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

// ---------- night-time north-west London around Wembley (aerial shots only, illustrative) ----------
const CITY = (() => {
  const R = rng(4242), B = [], lamps = [], S = 64, RW = 9;
  const inStadium = (x, z) => (Math.abs(x + 4) < 128 && Math.abs(z) < 90) || (x < -100 && x > -170 && Math.abs(z) < 40);
  for (let gx = -20; gx <= 20; gx++) for (let gz = -16; gz <= 16; gz++) {
    const x0 = gx * S + RW / 2, z0 = gz * S + RW / 2, x1 = x0 + S - RW, z1 = z0 + S - RW, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
    if (Math.hypot(cx, cz) > 1250) continue;
    for (const [a, b] of [[x0, z0], [x1, z0]]) if (R() < 0.8 && !inStadium(a, b)) lamps.push([a - RW / 2, b - RW / 2]);
    if (inStadium(cx, cz)) continue;
    if (Math.abs(cz) < 40 && cx < -200 && cx > -700) continue; // Olympic Way boulevard
    const r = R(), far = Math.hypot(cx - 80, cz + 170);
    if (Math.hypot(cx, cz) < 300 && R() < 0.45) { B.push({ k: 'cpark', x0, x1, z0, z1 }); continue; }
    if (r < 0.1) { B.push({ k: 'park', x0, x1, z0, z1, trees: Array.from({ length: 9 }, () => [lerp(x0 + 4, x1 - 4, R()), lerp(z0 + 4, z1 - 4, R()), 3 + R() * 3]) }); continue; }
    if (r < 0.2 && Math.hypot(cx, cz) < 520) { B.push({ k: 'shed', x0: x0 + 3, x1: x1 - 3, z0: z0 + 6, z1: z1 - 6, h: 9 + R() * 4, wall: '#4a4d57', roof: '#5a5f6b' }); continue; }
    if (r < 0.27) { const w = 16 + R() * 10, h = 24 + R() * 40; B.push({ k: 'block', x0: cx - w / 2, x1: cx + w / 2, z0: cz - w / 2, z1: cz + w / 2, h, wall: R() < 0.5 ? '#4b4a58' : '#565262', roof: '#33343f', seed: R() }); continue; }
    // two rows of terraced houses with pitched roofs and gardens between
    const wall = ['#5a4038', '#614a3e', '#55453f', '#6a5244'][Math.floor(R() * 4)], roof = ['#3b3036', '#3a3a44', '#45343a'][Math.floor(R() * 3)];
    B.push({ k: 'yard', x0, x1, z0: z0 + 9, z1: z1 - 9, trees: Array.from({ length: 10 }, () => [lerp(x0 + 3, x1 - 3, R()), lerp(z0 + 12, z1 - 12, R()), 2.2 + R() * 2]) });
    for (const zz of [[z0, z0 + 9], [z1 - 9, z1]]) {
      let x = x0; while (x < x1 - 6) { const w = Math.min(x1 - x, 14 + R() * 12); B.push({ k: 'terr', x0: x, x1: x + w - 0.6, z0: zz[0], z1: zz[1], h: 6.5 + R() * 1.5, wall, roof, seed: R() }); x += w; }
    }
  }
  // stadium surroundings: car parks with bays
  const parks = [];
  return { B, lamps, S, RW, parks };
})();
function cbox(c, b, far) {
  const { x0, x1, z0, z1, h } = b, faces = [];
  if (c.x < x0) faces.push(['x', x0, z1, z0]); if (c.x > x1) faces.push(['x', x1, z0, z1]);
  if (c.z < z0) faces.push(['z', z0, x0, x1]); if (c.z > z1) faces.push(['z', z1, x1, x0]);
  for (const f of faces) {
    const pt = (u, y) => f[0] === 'x' ? [f[1], y, u] : [u, y, f[1]];
    poly3(c, [pt(f[2], 0), pt(f[3], 0), pt(f[3], h), pt(f[2], h)], f[0] === 'x' ? b.wall : shade(b.wall, 0.82), INK, 0.6);
    // windows
    const len = Math.abs(f[3] - f[2]), n = Math.max(1, Math.floor(len / 3.6)), fl = Math.max(1, Math.floor(h / 3.2)), Rw = rng(Math.floor((b.seed || 0.3) * 1e6) + f[1]);
    for (let j = 0; j < fl; j++) for (let i = 0; i < n; i++) {
      const lit = Rw() < (b.k === 'block' ? 0.55 : 0.4); if (far && !lit) continue;
      const u = lerp(f[2], f[3], (i + 0.5) / n), y = 1.3 + j * 3.2, du = Math.sign(f[3] - f[2]) * 0.6, o = 0.08;
      const off = (q) => f[0] === 'x' ? [q[0] + (c.x > f[1] ? o : -o), q[1], q[2]] : [q[0], q[1], q[2] + (c.z > f[1] ? o : -o)];
      if (far) { const q = P(c, off(pt(u, y + 0.7))); if (q) { ctx.fillStyle = 'rgba(255,214,130,0.85)'; ctx.fillRect(q[0] - 1, q[1] - 1, 2, 2); } continue; }
      poly3(c, [off(pt(u - du, y)), off(pt(u + du, y)), off(pt(u + du, y + 1.5)), off(pt(u - du, y + 1.5))], lit ? (Rw() < 0.3 ? '#ffe9b0' : '#ffc96b') : '#1b1e28');
    }
  }
  if (b.k === 'terr') { // pitched roof, ridge along x
    const zm = (z0 + z1) / 2, hr = h + 3.2;
    if (c.z < zm) poly3(c, [[x0, h, z0], [x1, h, z0], [x1, hr, zm], [x0, hr, zm]], shade(b.roof, 1.15), INK, 0.6);
    if (c.z > zm) poly3(c, [[x0, h, z1], [x1, h, z1], [x1, hr, zm], [x0, hr, zm]], b.roof, INK, 0.6);
    if (c.x > x1) poly3(c, [[x1, h, z0], [x1, h, z1], [x1, hr, zm]], b.wall, INK, 0.6); else if (c.x < x0) poly3(c, [[x0, h, z0], [x0, h, z1], [x0, hr, zm]], b.wall, INK, 0.6);
    if (!far) { const q = P(c, [x0 + 1.5, hr + 0.8, zm]); if (q && (b.seed * 10) % 1 < 0.5) { const s = c.f / q[2]; ctx.fillStyle = '#2a2026'; ctx.fillRect(q[0] - s * 0.4, q[1] - s, s * 0.8, s * 1.2); } }
  } else {
    poly3(c, [[x0, h, z0], [x1, h, z0], [x1, h, z1], [x0, h, z1]], b.roof, INK, 0.6);
    if (b.k === 'shed') for (let k = 1; k < 4; k++) line3(c, [lerp(x0, x1, k / 4), h + 0.05, z0], [lerp(x0, x1, k / 4), h + 0.05, z1], '#6c7280', 0.4, 1);
    if (b.k === 'block') { const q = P(c, [(x0 + x1) / 2, h + 0.6, (z0 + z1) / 2]); if (q) { ctx.fillStyle = '#ff4a3a'; ctx.beginPath(); ctx.arc(q[0], q[1], 2.2, 0, 7); ctx.fill(); } }
  }
}
function londonF(c, t) {
  const { B, lamps, S, RW, parks } = CITY;
  // ground + far haze of the city lights on the horizon
  poly3(c, [[-4000, -0.3, -4000], [4000, -0.3, -4000], [4000, -0.3, 4000], [-4000, -0.3, 4000]], '#141821');
  const Rh = rng(91); for (let i = 0; i < 900; i++) { const a = Rh() * 6.28, d = 1250 + Rh() * 2600; const q = P(c, [Math.cos(a) * d, 0, Math.sin(a) * d]); if (!q) continue; ctx.fillStyle = Rh() < 0.6 ? 'rgba(255,200,120,0.75)' : 'rgba(255,240,215,0.55)'; ctx.fillRect(q[0], q[1], 1.6, 1.2); }
  const hz = P(c, [c.x + 3000 * c.sy, 0, c.z + 3000 * c.cy]); if (hz) { const g = ctx.createLinearGradient(0, hz[1] - 90, 0, hz[1] + 60); g.addColorStop(0, 'rgba(255,150,80,0)'); g.addColorStop(0.6, 'rgba(255,170,100,0.28)'); g.addColorStop(1, 'rgba(255,150,80,0)'); ctx.fillStyle = g; ctx.fillRect(0, hz[1] - 90, W, 150); }
  // block pavements and roads
  const lim = 21 * S;
  for (let g = -20; g <= 21; g++) { const v = g * S; line3(c, [-lim, 0, v], [lim, 0, v], '#2b2f39', RW, 1); line3(c, [v, 0, -17 * S], [v, 0, 17 * S], '#2b2f39', RW, 1); }
  for (let g = -20; g <= 21; g += 3) { const v = g * S; line3(c, [-lim, 0.02, v], [lim, 0.02, v], '#4a4e58', 0.4, 1); }
  // Olympic Way – wide boulevard from the twin towers
  poly3(c, [[-130, 0.03, -16], [-760, 0.03, -16], [-760, 0.03, 16], [-130, 0.03, 16]], '#3a3a40');
  for (let x = -140; x > -760; x -= 14) for (const z of [-15, 15]) { const q = P(c, [x, 5, z]); if (q) { const s = Math.max(1.4, c.f / q[2] * 0.9); ctx.fillStyle = '#ffe2a8'; ctx.beginPath(); ctx.arc(q[0], q[1], s, 0, 7); ctx.fill(); } }
  // railway line on an embankment, with a lit train
  line3(c, [-1400, 0.05, 260], [1400, 0.05, -60], '#3d3631', 12, 1); line3(c, [-1400, 0.1, 257], [1400, 0.1, -63], '#6c6f78', 0.6, 1); line3(c, [-1400, 0.1, 263], [1400, 0.1, -57], '#6c6f78', 0.6, 1);
  { const k = ((t * 0.02) % 1) * 2 - 0.4; for (let i = 0; i < 6; i++) { const u = k + i * 0.016, x = lerp(-1400, 1400, u), z = lerp(260, -60, u); cbox(c, { k: 'shed', x0: x - 20, x1: x + 20, z0: z - 2, z1: z + 2, h: 3.6, wall: '#c9cdd6', roof: '#9aa0ab', seed: 0.2 + i * 0.1 }, false); } }
  // car parks around the stadium
  for (const [x0, x1, z0, z1] of parks) { poly3(c, [[x0, 0.04, z0], [x1, 0.04, z0], [x1, 0.04, z1], [x0, 0.04, z1]], '#2e323c', INK, 0.8);
    const n = Math.floor(Math.abs(z1 - z0) / 3); for (let i = 0; i < n; i++) { const z = lerp(z0, z1, i / n); line3(c, [x0 + 2, 0.06, z], [lerp(x0, x1, 0.45), 0.06, z], '#565b66', 0.15, 1); line3(c, [lerp(x0, x1, 0.55), 0.06, z], [x1 - 2, 0.06, z], '#565b66', 0.15, 1);
      const Rc = rng(i * 7 + x0); if (Rc() < 0.75) { const q = P(c, [lerp(x0, x1, Rc() < 0.5 ? 0.25 : 0.75), 0.8, z + 1.5]); if (q) { const s = c.f / q[2]; ctx.fillStyle = ['#8a2b2b', '#2b4a8a', '#c9c9c9', '#3a3a3a', '#7a6a2a'][Math.floor(Rc() * 5)]; ctx.fillRect(q[0] - s * 2, q[1] - s * 0.9, s * 4, s * 1.8); } } } }
  // street lamps
  for (const [x, z] of lamps) { const q = P(c, [x, 6, z]); if (!q) continue; const s = c.f / q[2]; if (s < 0.25) continue; ctx.fillStyle = 'rgba(255,190,110,0.9)'; ctx.beginPath(); ctx.arc(q[0], q[1], Math.max(1.2, s * 0.7), 0, 7); ctx.fill();
    if (s > 0.6) { const r = s * 9; const gg = ctx.createRadialGradient(q[0], q[1], 0, q[0], q[1], r); gg.addColorStop(0, 'rgba(255,180,100,0.22)'); gg.addColorStop(1, 'rgba(255,180,100,0)'); ctx.fillStyle = gg; ctx.fillRect(q[0] - r, q[1] - r, 2 * r, 2 * r); } }
  // buildings, parks: far → near
  // flat ground first: pavements, back gardens
  for (const b of B) { if (b.k !== 'yard') continue; const d = depth(c, [(b.x0 + b.x1) / 2, 0, (b.z0 + b.z1) / 2]); if (d < 1 || d > 900) continue;
    poly3(c, [[b.x0, 0.03, b.z0 - 9], [b.x1, 0.03, b.z0 - 9], [b.x1, 0.03, b.z1 + 9], [b.x0, 0.03, b.z1 + 9]], '#23272f');
    poly3(c, [[b.x0 + 1, 0.04, b.z0], [b.x1 - 1, 0.04, b.z0], [b.x1 - 1, 0.04, b.z1], [b.x0 + 1, 0.04, b.z1]], '#1f2b22', d < 400 ? INK : null, 0.5);
    if (d < 400) for (let x = b.x0 + 8; x < b.x1 - 2; x += 8) line3(c, [x, 0.05, b.z0], [x, 0.05, b.z1], '#2c3a2e', 0.2, 1); }
  const items = B.map(b => ({ b, d: depth(c, [(b.x0 + b.x1) / 2, 3, (b.z0 + b.z1) / 2]) })).filter(o => o.d > 1).sort((a, b) => b.d - a.d);
  for (const { b, d } of items) {
    if (b.k === 'yard') { if (d > 450) continue; for (const [x, z, r] of b.trees) { const q = P(c, [x, r, z]); if (!q) continue; const sz = c.f / q[2] * r; ctx.fillStyle = '#243b2c'; ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(q[0], q[1], sz, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#2f4d38'; ctx.beginPath(); ctx.arc(q[0] - sz * 0.3, q[1] - sz * 0.3, sz * 0.45, 0, 7); ctx.fill(); } continue; }
    if (b.k === 'park') { poly3(c, [[b.x0, 0.05, b.z0], [b.x1, 0.05, b.z0], [b.x1, 0.05, b.z1], [b.x0, 0.05, b.z1]], '#1d2b22', INK, 0.6);
      for (const [x, z, r] of b.trees) { const q = P(c, [x, r, z]); if (!q) continue; const s = c.f / q[2] * r; ctx.fillStyle = '#22382a'; ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(q[0], q[1], s, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#2d4a36'; ctx.beginPath(); ctx.arc(q[0] - s * 0.3, q[1] - s * 0.3, s * 0.5, 0, 7); ctx.fill(); }
      continue; }
    if (b.k === 'cpark') { poly3(c, [[b.x0, 0.04, b.z0], [b.x1, 0.04, b.z0], [b.x1, 0.04, b.z1], [b.x0, 0.04, b.z1]], '#3b404b', INK, 0.8);
      const n = Math.floor((b.z1 - b.z0) / 3); for (let i = 1; i < n; i++) { const z = lerp(b.z0, b.z1, i / n); line3(c, [b.x0 + 2, 0.06, z], [lerp(b.x0, b.x1, 0.45), 0.06, z], '#8a909c', 0.15, 1); line3(c, [lerp(b.x0, b.x1, 0.55), 0.06, z], [b.x1 - 2, 0.06, z], '#8a909c', 0.15, 1);
        const Rc = rng(i * 7 + Math.round(b.x0 * 3 + b.z0)); for (const side of [0.25, 0.75]) if (Rc() < 0.7) { const cx = lerp(b.x0, b.x1, side), cz = z + 1.5; cbox(c, { k: 'shed', x0: cx - 2.2, x1: cx + 2.2, z0: cz - 1, z1: cz + 1, h: 1.4, wall: ['#8a2b2b', '#2b4a8a', '#b9b9b9', '#3a3a3a', '#7a6a2a'][Math.floor(Rc() * 5)], roof: '#1c1f27', seed: 0 }, true); } }
      for (const [x, z] of [[b.x0 + 2, b.z0 + 2], [b.x1 - 2, b.z1 - 2]]) { const q = P(c, [x, 8, z]); if (q) { const sc = c.f / q[2]; const r = sc * 14; const gg = ctx.createRadialGradient(q[0], q[1], 0, q[0], q[1], r); gg.addColorStop(0, 'rgba(255,200,120,0.3)'); gg.addColorStop(1, 'rgba(255,200,120,0)'); ctx.fillStyle = gg; ctx.fillRect(q[0] - r, q[1] - r, 2 * r, 2 * r); ctx.fillStyle = '#ffe2a8'; ctx.beginPath(); ctx.arc(q[0], q[1], Math.max(1.5, sc * 0.8), 0, 7); ctx.fill(); } }
      continue; }
    cbox(c, b, d > 520);
  }
}
function wembleyF(c, t, opt = {}, extra = []) {
  nightSkyF(c);
  const hz = P(c, [c.x + 1000 * c.sy, c.y, c.z + 1000 * c.cy]); if (hz) { const g = ctx.createLinearGradient(0, hz[1] - 260, 0, hz[1] + 40); g.addColorStop(0, 'rgba(255,160,80,0)'); g.addColorStop(1, 'rgba(255,160,80,0.25)'); ctx.fillStyle = g; ctx.fillRect(0, hz[1] - 260, W, 300); }
  if (c.y > 40) londonF(c, t);
  const o = Object.assign({ crowd: 'wem', flags: ['eng', 'col'], flashes: true }, opt);
  const tw = TOWERS.map(p => ({ p, d: depth(c, [p[0], 20, p[1]]) })).sort((a, b) => b.d - a.d);
  for (const x of tw) if (x.d > 0) tower(c, x.p[0], x.p[1], t);
  const ground = () => {
  // greyhound track (sand) with the inner rail, then grass and pitch
  trackRing(c, WEM, 42, 48.6, '#c49a62', 0, 'rgba(90,60,30,0.28)');
  { const N = 96; for (let i = 0; i < N; i++) { const p0 = ovalP(WEM, i / N, 48.3), p1 = ovalP(WEM, (i + 1) / N, 48.3); line3(c, [p0[0], 0.8, p0[1]], [p1[0], 0.8, p1[1]], '#e9e7df', 0.08, 1); if (i % 2 === 0) line3(c, [p0[0], 0, p0[1]], [p0[0], 0.8, p0[1]], '#9a978e', 0.05, 1); } }
  pitchGround(c, true);
  grassLight(c);
  const items = [...adBoards(c, Object.assign({ bo: 3, boe: 4.5, gap: 9, boards: ['WEMBLEY', 'ENGLAND v COLOMBIA', '1995'] }, opt)), ...goal3(c, -1), ...goal3(c, 1), ...extra];
  items.sort((a, b) => b.d - a.d);
  for (const it of items) if (it.d > NEAR) it.draw();
  };
  if (c.y > 40) ground();
  const segs = WEM_BOWL.map(g => ({ g, d: depth(c, [(g.a[0] + g.b[0]) / 2 + g.a[2] * 14, 12, (g.a[1] + g.b[1]) / 2 + g.a[3] * 14]) })).filter(s => s.d > -30).sort((a, b) => b.d - a.d);
  const aerial = c.y > 40;
  for (const s of segs) { bowlSegG(c, WEM, s.g, t, o); if (!aerial) roofSeg(c, WEM, s.g, t); }
  if (aerial) {
    for (const s of segs) { const g = s.g, { rows, td } = WEM; const m = [(g.a[0] + g.b[0]) / 2 + g.a[2] * (rows + 1) * td, (g.a[1] + g.b[1]) / 2 + g.a[3] * (rows + 1) * td];
      if ((c.x - m[0]) * g.a[2] + (c.z - m[1]) * g.a[3] <= 0) continue; // outer wall faces the camera → hide the seats behind it
      const D = (u, k, y) => [lerp(g.a[0], g.b[0], u) + lerp(g.a[2], g.b[2], u) * k * td, y, lerp(g.a[1], g.b[1], u) + lerp(g.a[3], g.b[3], u) * k * td];
      poly3(c, [D(0, rows + 1, 0), D(1, rows + 1, 0), D(1, rows + 1, WEM.roofBack + 1.5), D(0, rows + 1, WEM.roofBack + 1.5)], '#d9d4c8', INK, 1);
      for (const u of [0.25, 0.75]) line3(c, D(u, rows + 1.05, 0), D(u, rows + 1.05, WEM.roofBack + 1.5), '#b9b3a6', 0.5, 1);
      poly3(c, [D(0, rows + 1.05, 6), D(1, rows + 1.05, 6), D(1, rows + 1.05, 8), D(0, rows + 1.05, 8)], '#3a4152');
      if (g.i % 3 === 0) { const q = P(c, D(0.5, rows + 1.1, 3.2)); if (q) { const sc = c.f / q[2]; ctx.fillStyle = 'rgba(255,214,140,0.9)'; ctx.fillRect(q[0] - sc * 1.2, q[1] - sc * 1.6, sc * 2.4, sc * 3.2); } } }
    for (const s of segs) roofSeg(c, WEM, s.g, t, 4);
  }
  if (o.score) scoreboard(c, o.score);
  if (c.y <= 40) ground();
}

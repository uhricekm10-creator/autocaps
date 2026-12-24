// ===== stadia.js – multi-tier stands for Anfield (2019) and the old Camp Nou (illustrative, no logos) =====
// A stand segment g = {a:[x,z,nx,nz], b:[x,z,nx,nz], S: stand def, su0, su1 (position along the stand 0..1)}
// Stand def S = { tiers:[{d0, y0, rows, td, rise, seat, seatFn, fascia:{h, col, band, boxes}}], roof:{df, yf, db, yb, lights}, back, crowd, flags }
function textMask(txt, w, h, font) {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const x = cv.getContext('2d');
  x.fillStyle = '#000'; x.font = font; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, w / 2, h / 2 + 2);
  const d = x.getImageData(0, 0, w, h).data; return (u, v) => { const i = Math.floor(clamp(v, 0, 0.999) * h) * w + Math.floor(clamp(u, 0, 0.999) * w); return d[i * 4 + 3] > 110; };
}
function segsLine(x0, z0, x1, z1, nx, nz, n) { const out = []; for (let i = 0; i < n; i++) { const u0 = i / n, u1 = (i + 1) / n; out.push({ a: [lerp(x0, x1, u0), lerp(z0, z1, u0), nx, nz], b: [lerp(x0, x1, u1), lerp(z0, z1, u1), nx, nz], su0: u0, su1: u1 }); } return out; }
function segsArc(cx, cz, r, a0, a1, n) { const out = []; for (let i = 0; i < n; i++) { const u0 = lerp(a0, a1, i / n), u1 = lerp(a0, a1, (i + 1) / n); out.push({ a: [cx + Math.cos(u0) * r, cz + Math.sin(u0) * r, Math.cos(u0), Math.sin(u0)], b: [cx + Math.cos(u1) * r, cz + Math.sin(u1) * r, Math.cos(u1), Math.sin(u1)], su0: i / n, su1: (i + 1) / n }); } return out; }
function popPeople(segs, seed, per = 6) {
  const R = rng(seed);
  for (const g of segs) { g.people = []; g.S.tiers.forEach((T, ti) => { for (let k = 0; k < T.rows; k++) for (let j = 0; j < per; j++) g.people.push({ ti, k, u: (j + 0.3 + R() * 0.4) / per, ci: R(), ph: R() * 7, flag: R() < (g.S.flagRate || 0), scarf: R() < 0.12, gap: R() < 0.03, cam: R() < 0.012, fc: Math.floor(R() * 4) }); }); }
  return segs;
}
const KOP_FLAGS = [['#c8102e', '#ffffff'], ['#ffffff', '#c8102e'], ['#c8102e', '#f2c230'], ['#141414', '#c8102e']];
function bigFlag(c, base, t, p) { // waving two-colour flag on a pole held above a fan
  const top = [base[0], base[1] + 3.0, base[2]], pa = P(c, base), pt = P(c, top); if (!pa || !pt) return;
  ctx.strokeStyle = '#2a2a2a'; ctx.lineWidth = Math.max(1, (pa[1] - pt[1]) * 0.03); ctx.beginPath(); ctx.moveTo(pa[0], pa[1]); ctx.lineTo(pt[0], pt[1]); ctx.stroke();
  const FS = window.FLAGSET || KOP_FLAGS, L = pa[1] - pt[1], w = L * 0.7, hgt = L * 0.4, cols = FS[p.fc % FS.length], nb = cols.length;
  const sw = Math.sin(t * 3 + p.ph), dir = Math.sin(p.ph * 3) > 0 ? 1 : -1;
  const pts = []; for (let i = 0; i <= 8; i++) { const u = i / 8; pts.push([pt[0] + dir * u * w * (0.85 + 0.15 * sw), pt[1] + Math.sin(u * 4 + t * 5 + p.ph) * hgt * 0.12 * u]); }
  for (let half = 0; half < nb; half++) { ctx.fillStyle = cols[half]; ctx.beginPath(); pts.forEach((q, i) => i ? ctx.lineTo(q[0], q[1] + half * hgt / nb) : ctx.moveTo(q[0], q[1] + half * hgt / nb)); for (let i = 8; i >= 0; i--) ctx.lineTo(pts[i][0], pts[i][1] + (half + 1) * hgt / nb); ctx.closePath(); ctx.fill(); }
  if (nb === 3 && cols[1] === '#ffffff') { const q = pts[4]; ctx.fillStyle = '#f2b430'; ctx.beginPath(); ctx.arc(q[0], q[1] + hgt / 2, Math.max(1, hgt * 0.09), 0, 7); ctx.fill(); }
}
function standSeg(c, g, t, opt) {
  const S = g.S, pal = CROWD_PAL[S.crowd || opt.crowd || 'liv'];
  const D = (u, d, y) => { const x = lerp(g.a[0], g.b[0], u), z = lerp(g.a[1], g.b[1], u), nx = lerp(g.a[2], g.b[2], u), nz = lerp(g.a[3], g.b[3], u); return [x + nx * d, y, z + nz * d]; };
  const last = S.tiers[S.tiers.length - 1], dEnd = last.d0 + last.rows * last.td, yTop = last.y0 + (last.rows - 1) * last.rise;
  // back wall (behind the top row, up to the roof / rim)
  const yBack = S.roof ? S.roof.yb : yTop + 1.4;
  poly3(c, [D(0, dEnd, yTop - 1), D(1, dEnd, yTop - 1), D(1, dEnd, yBack), D(0, dEnd, yBack)], S.back || '#20232e');
  S.tiers.forEach((T, ti) => {
    // underside of an overhanging tier is in shadow – fill the gap behind the lower tier
    if (ti > 0) { const P0 = S.tiers[ti - 1], dB = P0.d0 + P0.rows * P0.td, yB = P0.y0 + (P0.rows - 1) * P0.rise; poly3(c, [D(0, dB, yB - 1), D(1, dB, yB - 1), D(1, dB, T.y0), D(0, dB, T.y0)], '#14161f'); }
    for (let k = T.rows - 1; k >= 0; k--) {
      const d = T.d0 + k * T.td, y = T.y0 + k * T.rise, sh = (T.light ?? 1) * (0.74 + 0.26 * (k / T.rows));
      const ul = Math.round((g.su0 + g.su1) / 2 * 1000) / 1000;
      const seatCol = T.seatFn ? (T.seatFn(ul, k / T.rows, g) || T.seat) : T.seat;
      if (T.seatFn) { for (let q = 0; q < 8; q++) { const u0 = q / 8, u1 = (q + 1) / 8; poly3(c, [D(u0, d, y), D(u1 + 0.002, d, y), D(u1 + 0.002, d + T.td, y), D(u0, d + T.td, y)], shade(T.seatFn((u0 + u1) / 2, k / T.rows, g) || T.seat, sh)); } }
      else poly3(c, [D(0, d, y), D(1, d, y), D(1, d + T.td, y), D(0, d + T.td, y)], shade(seatCol, sh));
      for (const p of g.people) {
        if (p.ti !== ti || p.k !== k || p.gap) continue;
        const ug = lerp(g.su0, g.su1, p.u);
        if (T.seatFn && T.seatFn(ug, k / T.rows, g) && p.ci > 0.08) continue; // lettering stays readable
        const col = pal[Math.floor(p.ci * pal.length)];
        const hop = opt.cheer ? Math.max(0, Math.sin(t * 9 + p.ph)) * 0.3 : (opt.stand ? 0.25 : Math.sin(t * 1.5 + p.ph) * 0.02);
        const pb = P(c, D(p.u, d + T.td * 0.55, y + 0.45 + hop)); if (!pb) continue;
        const s = c.f / pb[2]; if (s < 1.2) continue;
        person(c, pb, sh < 0.8 ? shade(col, 0.6 + sh * 0.4) : col, s * 0.92, p, t, opt);
        if (p.flag && S.flagRate) bigFlag(c, D(p.u, d + T.td * 0.55, y + 1.2), t, p);
      }
      if (T.seatFn) { for (let q = 0; q < 8; q++) { const u0 = q / 8, u1 = (q + 1) / 8, lc = T.seatFn((u0 + u1) / 2, k / T.rows, g); poly3(c, [D(u0, d, y - T.rise), D(u1 + 0.002, d, y - T.rise), D(u1 + 0.002, d, y), D(u0, d, y)], lc ? shade(lc, Math.min(1, sh * 1.05)) : shade(T.riser || '#2a2028', sh)); } }
      else poly3(c, [D(0, d, y - T.rise), D(1, d, y - T.rise), D(1, d, y), D(0, d, y)], shade(T.riser || '#2a2028', sh));
      if (S.aisles && g.i % S.aisles === 0) line3(c, D(0.5, d, y), D(0.5, d + T.td, y), '#d8d2c4', 0.4, 1);
    }
    // fascia at the front of the tier
    const F = T.fascia; if (F) {
      const y1 = T.y0 - T.rise + 0.1, y0 = y1 - F.h, dF = T.d0 - 0.15;
      poly3(c, [D(0, dF, y0), D(1, dF, y0), D(1, dF, y1), D(0, dF, y1)], F.col, INK, 0.6);
      if (F.band) poly3(c, [D(0, dF - 0.02, y0 + F.h * 0.3), D(1, dF - 0.02, y0 + F.h * 0.3), D(1, dF - 0.02, y0 + F.h * 0.62), D(0, dF - 0.02, y0 + F.h * 0.62)], F.band);
      if (F.boxes) { for (let i = 0; i < 2; i++) { const u0 = 0.08 + i * 0.5, u1 = u0 + 0.38; poly3(c, [D(u0, dF - 0.03, y0 + F.h * 0.25), D(u1, dF - 0.03, y0 + F.h * 0.25), D(u1, dF - 0.03, y0 + F.h * 0.8), D(u0, dF - 0.03, y0 + F.h * 0.8)], i % 2 ? '#ffe7a8' : '#fff3cf'); } }
      if (F.text && g.i % F.every === 0) { const a = P(c, D(0.1, dF - 0.05, y0 + F.h / 2)), b = P(c, D(0.9, dF - 0.05, y0 + F.h / 2)), q = P(c, D(0.5, dF - 0.05, y1)); if (a && b && q) { const hh = Math.abs(q[1] - (a[1] + b[1]) / 2) * 1.2; if (hh > 4) { ctx.save(); ctx.translate((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); ctx.rotate(Math.atan2(b[1] - a[1], b[0] - a[0]) + (b[0] < a[0] ? Math.PI : 0)); ctx.fillStyle = F.textCol || '#fff'; ctx.font = `900 ${hh}px Inter`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const w = ctx.measureText(F.text).width, L = Math.hypot(b[0] - a[0], b[1] - a[1]); ctx.scale(Math.min(1, L / w), 1); ctx.fillText(F.text, 0, 0); ctx.restore(); } } }
    }
  });
  // banners hung on the front wall (Kop)
  // front wall
  const T0 = S.tiers[0];
  poly3(c, [D(0, T0.d0 - 0.1, 0), D(1, T0.d0 - 0.1, 0), D(1, T0.d0 - 0.1, T0.y0 - T0.rise), D(0, T0.d0 - 0.1, T0.y0 - T0.rise)], S.wall || '#c8102e', INK, 1);
  if (S.banners && g.i % 3 === 1) { const bn = S.banners[Math.floor(g.i / 3) % S.banners.length]; const y1 = T0.y0 + 0.8, y0 = y1 - 1.5;
    poly3(c, [D(0.05, T0.d0 + 0.1, y0), D(0.95, T0.d0 + 0.1, y0), D(0.95, T0.d0 + 0.1, y1), D(0.05, T0.d0 + 0.1, y1)], bn[0], INK, 0.8);
    const a = P(c, D(0.15, T0.d0, (y0 + y1) / 2)), b = P(c, D(0.85, T0.d0, (y0 + y1) / 2)), q = P(c, D(0.5, T0.d0, y1)); if (a && b && q) { const hh = Math.abs(q[1] - (a[1] + b[1]) / 2) * 1.1; if (hh > 4) { ctx.save(); ctx.translate((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); ctx.rotate(Math.atan2(b[1] - a[1], b[0] - a[0]) + (b[0] < a[0] ? Math.PI : 0)); ctx.fillStyle = bn[1]; ctx.font = `italic 900 ${hh}px Inter`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const w = ctx.measureText(bn[2]).width, L = Math.hypot(b[0] - a[0], b[1] - a[1]); ctx.scale(Math.min(1, L * 0.95 / w), 1); ctx.fillText(bn[2], 0, 0); ctx.restore(); } } }
  // roof
  const Rf = S.roof; if (Rf) {
    poly3(c, [D(0, Rf.df, Rf.yf), D(1, Rf.df, Rf.yf), D(1, Rf.db, Rf.yb), D(0, Rf.db, Rf.yb)], Rf.col || '#171a24');
    for (const u of [0.0]) line3(c, D(u, Rf.df, Rf.yf), D(u, Rf.db, Rf.yb), '#2c3242', 0.35, 1);
    poly3(c, [D(0, Rf.df, Rf.yf - 0.9), D(1, Rf.df, Rf.yf - 0.9), D(1, Rf.df, Rf.yf + 0.4), D(0, Rf.df, Rf.yf + 0.4)], Rf.edge || '#d8dbe2', INK, 0.6);
    if (Rf.lights) { for (const u of [0.25, 0.75]) { const q = P(c, D(u, Rf.df - 0.1, Rf.yf - 1.4)); if (!q) continue; const r = clamp(c.f * 1.6 / q[2], 3, 26); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const gr = ctx.createRadialGradient(q[0], q[1], 0, q[0], q[1], r * 2.4); gr.addColorStop(0, 'rgba(255,255,240,0.95)'); gr.addColorStop(0.25, 'rgba(255,250,220,0.45)'); gr.addColorStop(1, 'rgba(255,250,220,0)'); ctx.fillStyle = gr; ctx.fillRect(q[0] - r * 2.4, q[1] - r * 2.4, r * 4.8, r * 4.8); ctx.restore(); } }
  } else if (S.rim) {
    const yR = yTop + 0.5; poly3(c, [D(0, dEnd, yR), D(1, dEnd, yR), D(1, dEnd, yR + 1.6), D(0, dEnd, yR + 1.6)], '#d9d4c8', INK, 0.8);
    if (S.rimLights && g.i % S.rimLights === 0) { const base = D(0.5, dEnd + 0.3, yR + 1.6), top = D(0.5, dEnd + 0.6, yR + 5.5); line3(c, base, top, '#8a8f99', 0.3, 1); const q = P(c, top); if (q) { const r = clamp(c.f * 2.2 / q[2], 3, 22); ctx.fillStyle = '#e9ecf2'; ctx.fillRect(q[0] - r, q[1] - r * 0.5, r * 2, r); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const gr = ctx.createRadialGradient(q[0], q[1], 0, q[0], q[1], r * 3); gr.addColorStop(0, 'rgba(255,255,240,0.9)'); gr.addColorStop(1, 'rgba(255,255,240,0)'); ctx.fillStyle = gr; ctx.fillRect(q[0] - r * 3, q[1] - r * 3, r * 6, r * 6); ctx.restore(); } }
  }
}
// ---------- Anfield (2019): rectangular, four separate stands, roofs with lights on the roof edges ----------
const ANF_S = (() => {
  const red = '#b3122b', ex = PL + 6, ez = PW + 5;
  const MAIN = { crowd: 'liv', back: '#232733', wall: '#c8102e', aisles: 5,
    tiers: [{ d0: 0, y0: 1.3, rows: 20, td: 0.8, rise: 0.42, seat: red },
      { d0: 13, y0: 11.5, rows: 12, td: 0.85, rise: 0.55, seat: red, fascia: { h: 2.2, col: '#2a2d38', band: '#c8102e', boxes: true } },
      { d0: 20, y0: 20.5, rows: 16, td: 0.85, rise: 0.66, seat: red, fascia: { h: 1.8, col: '#e9e7e2', text: 'MAIN STAND', textCol: '#c8102e', every: 4 } }],
    roof: { df: 10, yf: 33, db: 36, yb: 34.5, lights: true, edge: '#e6e8ee' } };
  const KD = { crowd: 'liv', back: '#232733', wall: '#c8102e', aisles: 5,
    tiers: [{ d0: 0, y0: 1.3, rows: 22, td: 0.8, rise: 0.42, seat: red },
      { d0: 15, y0: 12.5, rows: 16, td: 0.85, rise: 0.58, seat: red, fascia: { h: 2.6, col: '#2a2d38', band: '#c8102e', boxes: true } }],
    roof: { df: 8, yf: 24, db: 30, yb: 25.5, lights: true } };
  const KOP = { crowd: 'liv', back: '#232733', wall: '#c8102e', aisles: 4, flagRate: 0.006,
    banners: [['#c8102e', '#ffffff', 'YNWA'], ['#ffffff', '#c8102e', 'THE KOP'], ['#f2c230', '#c8102e', 'ANFIELD'], ['#141414', '#ffffff', 'NEVER GIVE UP']],
    tiers: [{ d0: 0, y0: 1.5, rows: 46, td: 0.8, rise: 0.47, seat: red }],
    roof: { df: 6, yf: 25, db: 38, yb: 26.5, lights: true } };
  const ROAD = { crowd: 'liv', back: '#232733', wall: '#c8102e', aisles: 5,
    tiers: [{ d0: 0, y0: 1.3, rows: 17, td: 0.8, rise: 0.42, seat: red },
      { d0: 12, y0: 10, rows: 12, td: 0.85, rise: 0.55, seat: red, fascia: { h: 2.0, col: '#2a2d38', band: '#c8102e' } }],
    roof: { df: 7, yf: 19, db: 23, yb: 20.5, lights: true } };
  const CORNER = { crowd: 'liv', back: '#232733', wall: '#c8102e', tiers: [{ d0: 0, y0: 1.3, rows: 16, td: 0.8, rise: 0.42, seat: red }], roof: { df: 4, yf: 13, db: 14, yb: 14.5 } };
  const segs = [];
  const add = (arr, S) => arr.forEach(g => { g.S = S; segs.push(g); });
  add(segsLine(-PL - 2, -ez, PL + 2, -ez, 0, -1, 30), MAIN);
  add(segsLine(-PL - 2, ez, PL + 2, ez, 0, 1, 30), KD);
  add(segsLine(ex, -PW - 1, ex, PW + 1, 1, 0, 20), KOP);
  add(segsLine(-ex, -PW - 1, -ex, PW + 1, -1, 0, 20), ROAD);
  add(segsArc(PL + 2, -PW - 1, 4, -Math.PI / 2, 0, 4), Object.assign({}, KOP, { banners: null, flagRate: 0 }));
  add(segsArc(PL + 2, PW + 1, 4, 0, Math.PI / 2, 4), Object.assign({}, KOP, { banners: null, flagRate: 0 }));
  add(segsArc(-PL - 2, -PW - 1, 4, -Math.PI, -Math.PI / 2, 4), CORNER);
  add(segsArc(-PL - 2, PW + 1, 4, Math.PI / 2, Math.PI, 4), CORNER);
  segs.forEach((g, i) => g.i = i);
  return popPeople(segs, 19);
})();
// ---------- old Camp Nou: huge open three-tier bowl, roof only over the main stand, "MÉS QUE UN CLUB" across the far side ----------
const CAMP_S = (() => {
  const mar = '#8a1538', blu = '#1d3f9a', ax = PL + 14, az = PW + 11;
  const MES = textMask('MÉS QUE UN CLUB', 900, 60, '900 58px Inter'), FCB = textMask('FC BARCELONA', 700, 60, '900 54px Inter');
  const n = 4, pts = [];
  const sup = a => { const ca = Math.cos(a), sa = Math.sin(a); return [ax * Math.sign(ca) * Math.pow(Math.abs(ca), 2 / n), az * Math.sign(sa) * Math.pow(Math.abs(sa), 2 / n)]; };
  const N = 170, segs = [], dense = [];
  for (let i = 0; i <= 4000; i++) dense.push(sup(i / 4000 * Math.PI * 2));
  const cum = [0]; for (let i = 1; i < dense.length; i++) cum.push(cum[i - 1] + Math.hypot(dense[i][0] - dense[i - 1][0], dense[i][1] - dense[i - 1][1]));
  const tot = cum[cum.length - 1], at = L => { let j = 1; while (j < cum.length - 1 && cum[j] < L) j++; const f = (L - cum[j - 1]) / (cum[j] - cum[j - 1]); return [lerp(dense[j - 1][0], dense[j][0], f), lerp(dense[j - 1][1], dense[j][1], f)]; };
  const nrm = L => { const p = at(L), q = at(Math.min(tot, L + 0.05)), tx = q[0] - p[0], tz = q[1] - p[1], l = Math.hypot(tx, tz) || 1; return [tz / l, -tx / l]; };
  for (let i = 0; i < N; i++) { const L0 = i / N * tot, L1 = (i + 1) / N * tot, p0 = at(L0), p1 = at(L1), n0 = nrm(Math.min(L0, tot - 0.06)), n1 = nrm(Math.min(L1, tot - 0.06));
    const m = at((L0 + L1) / 2); segs.push({ a: [p0[0], p0[1], n0[0], n0[1]], b: [p1[0], p1[1], n1[0], n1[1]], ang: Math.atan2(m[1] / az, m[0] / ax) }); }
  // far lateral stand (+z) carries the motto, main stand (-z) the club name + roof
  const inArc = (ang, c, w) => { let d = Math.abs(((ang - c) % (Math.PI * 2) + Math.PI * 3) % (Math.PI * 2) - Math.PI); return d < w; };
  const base = (letters, roof) => ({ crowd: 'bar', back: '#5d5850', wall: '#3a3f4f', rim: !roof, rimLights: 5, aisles: 6,
    tiers: [{ d0: 0, y0: 2.0, rows: 20, td: 0.8, rise: 0.42, seat: mar },
      { d0: 14, y0: 11.5, rows: 14, td: 0.85, rise: 0.55, seat: blu, fascia: { h: 1.8, col: '#e3ded2', band: '#1d3f9a' } },
      { d0: 23, y0: 20, rows: 30, td: 0.8, rise: 0.7, seat: mar, fascia: { h: 2.0, col: '#e3ded2', band: '#8a1538' }, seatFn: letters }],
    roof: roof ? { df: 18, yf: 43, db: 47, yb: 43.5, edge: '#e8e5dd', lights: true } : null });
  const W1 = 0.85;
  const mesFn = (u, v, g) => (g.lu != null && MES((g.lu), 1 - (v - 0.42) / 0.5) && v > 0.42 && v < 0.92) ? '#ffd23f' : null;
  const fcbFn = (u, v, g) => (g.lu != null && FCB((g.lu), 1 - (v - 0.5) / 0.3) && v > 0.5 && v < 0.8) ? '#ffd23f' : null;
  for (const g of segs) {
    if (inArc(g.ang, Math.PI / 2, W1)) { g.S = base(mesFn, false); g._lu = 0.5 + (g.a[0] + g.b[0]) / 2 / (2 * ax * 0.82); }
    else if (inArc(g.ang, -Math.PI / 2, W1) || inArc(g.ang, Math.PI * 1.5, W1)) { g.S = base(fcbFn, true); g._lu = 0.5 + (g.a[0] + g.b[0]) / 2 / (2 * ax * 0.82); }
    else g.S = base(null, false);
  }
  // seatFn reads g.lu across the segment: interpolate it with su
  segs.forEach((g, i) => { g.i = i; g.su0 = 0; g.su1 = 1; g.lu = g._lu ?? null; if (g.lu != null) { g.lu0 = 0.5 + g.a[0] / (2 * ax * 0.82); g.lu1 = 0.5 + g.b[0] / (2 * ax * 0.82); } });
  segs.forEach(g => { if (g.lu != null) { const f = g.S.tiers[2].seatFn; g.S.tiers[2].seatFn = (u, v, gg) => f(u, v, { lu: lerp(gg.lu0, gg.lu1, u) }); } });
  return popPeople(segs, 61, 6);
})();
function drawStands(c, t, SEGS, opt) {
  const segs = SEGS.map(g => ({ g, d: depth(c, [(g.a[0] + g.b[0]) / 2 + g.a[2] * 14, 12, (g.a[1] + g.b[1]) / 2 + g.a[3] * 14]) })).filter(s => s.d > -40).sort((a, b) => b.d - a.d);
  for (const s of segs) standSeg(c, s.g, t, opt);
}
function outerApron(c, ex, ez, col) { poly3(c, [[-ex, 0, -ez], [ex, 0, -ez], [ex, 0, ez], [-ex, 0, ez]], col); }

// Madrid final 2019 (illustrative modern bowl): same rectangular layout, no Liverpool signage
const MAD_S = ANF_S.map(g => Object.assign({}, g, { S: Object.assign({}, g.S, { banners: null, flagRate: 0, crowd: 'mad', tiers: g.S.tiers.map(T => Object.assign({}, T, { seat: '#c0182c', fascia: T.fascia ? Object.assign({}, T.fascia, { text: null, band: '#ffffff' }) : null })) }) }));
// ---------- Camp Nou, 26 May 1999: the same three-tier bowl packed to the rim, no lettering visible, cream fascias, flags on the rim ----------
CROWD_PAL.f99 = ['#d8202f', '#d8202f', '#ffffff', '#c8102e', '#ffffff', '#141414', '#e8e2d0', '#d8202f', '#f2c230', '#9aa0aa', '#d8202f', '#ffffff'];
const CAMP99_S = CAMP_S.map(g => Object.assign({}, g, { S: Object.assign({}, g.S, { crowd: 'f99', flagRate: 0.004, back: '#6a6458', wall: '#2c3550',
  tiers: g.S.tiers.map((T, i) => Object.assign({}, T, { seatFn: null, seat: i === 1 ? '#2a3a6a' : '#6a2a3a', fascia: T.fascia ? Object.assign({}, T.fascia, { col: '#efeae0', band: i === 1 ? '#c8102e' : '#2a3a6a' }) : null })) }) }));
// ---------- Atatürk Olympic Stadium, Istanbul 2005: big oval bowl around an athletics track, crescent roof over the main (west) stand only ----------
CROWD_PAL.ist = ['#c8102e', '#c8102e', '#ffffff', '#c8102e', '#141414', '#c8102e', '#f2c230', '#e8e2d0', '#c8102e', '#ffffff', '#141414', '#d8202f'];
const ATA_S = (() => {
  const ax = PL + 19, az = PW + 15, n = 2.6, N = 150;
  const sup = a => { const ca = Math.cos(a), sa = Math.sin(a); return [ax * Math.sign(ca) * Math.pow(Math.abs(ca), 2 / n), az * Math.sign(sa) * Math.pow(Math.abs(sa), 2 / n)]; };
  const dense = []; for (let i = 0; i <= 4000; i++) dense.push(sup(i / 4000 * Math.PI * 2));
  const cum = [0]; for (let i = 1; i < dense.length; i++) cum.push(cum[i - 1] + Math.hypot(dense[i][0] - dense[i - 1][0], dense[i][1] - dense[i - 1][1]));
  const tot = cum[cum.length - 1], at = Lq => { let j = 1; while (j < cum.length - 1 && cum[j] < Lq) j++; const f = (Lq - cum[j - 1]) / (cum[j] - cum[j - 1]); return [lerp(dense[j - 1][0], dense[j][0], f), lerp(dense[j - 1][1], dense[j][1], f)]; };
  const nrm = Lq => { const p = at(Lq), q = at(Math.min(tot, Lq + 0.05)), tx = q[0] - p[0], tz = q[1] - p[1], l = Math.hypot(tx, tz) || 1; return [tz / l, -tx / l]; };
  const segs = [];
  const st = roof => ({ crowd: 'ist', back: '#4a4d58', wall: '#3a3f4f', rim: !roof, rimLights: 6, aisles: 6, flagRate: 0.006,
    tiers: [{ d0: 0, y0: 1.6, rows: 26, td: 0.8, rise: 0.45, seat: '#c86a2a' },
      { d0: 23, y0: 14.5, rows: 26, td: 0.82, rise: 0.62, seat: '#2a5aa8', fascia: { h: 1.8, col: '#e6e2d8', band: '#c8102e' } }],
    roof: roof ? { df: 6, yf: 40, db: 46, yb: 37, edge: '#f0f0f2', lights: true, col: '#d9dde4' } : null });
  for (let i = 0; i < N; i++) { const L0 = i / N * tot, L1 = (i + 1) / N * tot, p0 = at(L0), p1 = at(L1), n0 = nrm(Math.min(L0, tot - 0.06)), n1 = nrm(Math.min(L1, tot - 0.06)), m = at((L0 + L1) / 2);
    const ang = Math.atan2(m[1] / az, m[0] / ax), main = Math.abs(((ang + Math.PI / 2) % (2 * Math.PI) + 3 * Math.PI) % (2 * Math.PI) - Math.PI) < 0.75;
    segs.push({ a: [p0[0], p0[1], n0[0], n0[1]], b: [p1[0], p1[1], n1[0], n1[1]], su0: 0, su1: 1, S: st(main) }); }
  segs.forEach((g, i) => g.i = i);
  return popPeople(segs, 77, 6);
})();
function trackRing(c) { // red athletics track between the pitch and the stands
  const ax = PL + 17.5, az = PW + 13.5, n = 2.6, pts = (s) => { const o = []; for (let i = 0; i <= 96; i++) { const a = i / 96 * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a); o.push([ax * s * Math.sign(ca) * Math.pow(Math.abs(ca), 2 / n), 0.01, az * s * Math.sign(sa) * Math.pow(Math.abs(sa), 2 / n)]); } return o; };
  poly3(c, pts(1), '#a8503a');
  for (const s of [0.97, 0.94, 0.91, 0.88]) { const p = pts(s); for (let i = 0; i < p.length - 1; i += 1) line3(c, p[i], p[i + 1], 'rgba(255,255,255,0.35)', 0.06, 1); }
  poly3(c, pts(0.85), '#2d5f33');
}
function ataF(c, t, opt = {}, extra = []) {
  opt = Object.assign({ crowd: 'ist', flashes: true, scarf: '#c8102e', boards: ['ISTANBUL', 'FINAL 2005', 'ISTANBUL', 'FINAL 2005'] }, opt);
  nightSkyF(c); drawStands(c, t, ATA_S, opt); ctx.fillStyle = 'rgba(8,10,26,0.16)'; ctx.fillRect(0, 0, W, H);
  trackRing(c); pitchGround(c, true); grassLight(c);
  const items = [...adBoards(c, Object.assign({ bo: 3, boe: 4 }, opt)), ...goal3(c, -1), ...goal3(c, 1), ...extra]; items.sort((a, b) => b.d - a.d); for (const it of items) if (it.d > NEAR) it.draw();
}
const camp17F = (c, t, opt = {}, ex = []) => stadF(c, t, CAMP_S, Object.assign({ crowd: 'bar', flashes: true, scarf: '#a50044', ax: PL + 14, az: PW + 11, apron: '#3a6b3a', boards: ['CAMP NOU', 'ROUND OF 16', 'BARÇA', '2017'] }, opt), ex);
const camp99F = (c, t, opt = {}, ex = []) => stadF(c, t, CAMP99_S, Object.assign({ crowd: 'f99', flashes: true, scarf: '#d8202f', ax: PL + 14, az: PW + 11, apron: '#3a6b3a', boards: ['FINAL 1999', 'BARCELONA', 'FINAL 1999', 'CAMP NOU'] }, opt), ex);

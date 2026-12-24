// ===== Argentina v France, World Cup final 2022 – kits, cast, Lusail Stadium (illustrative, no logos) =====
Object.assign(KITS, {
  arg: { top: '#ffffff', stripes: '#75aadb', shorts: '#16161c', sockCol: '#ffffff', numCol: '#16161c', shoe: '#e9d9a8', collar: '#16161c', sleeveCol: '#ffffff' },
  fra: { top: '#1f2a52', shorts: '#1f2a52', sockCol: '#1f2a52', numCol: '#d4b06a', shoe: '#e8743a', collar: '#d4b06a' },
  gkarg: { top: '#a6e02e', shorts: '#a6e02e', sockCol: '#a6e02e', numCol: '#1d3a1a', shoe: '#ffffff', collar: '#1d3a1a', glove: '#f4f4f4', sleeve: 'long' },
  gkfra: { top: '#f2d22e', shorts: '#f2d22e', sockCol: '#f2d22e', numCol: '#1f2a52', shoe: '#141414', collar: '#1f2a52', glove: '#f4f4f4', sleeve: 'long' },
  ksa: { top: '#1f6b3a', shorts: '#ffffff', sockCol: '#1f6b3a', numCol: '#ffffff', shoe: '#141414', collar: '#ffffff' },
  refo: { top: '#f26b3a', shorts: '#16161c', sockCol: '#16161c', numCol: '#16161c', shoe: '#141414', collar: '#16161c' },
  argpolo: { top: '#1d2440', shorts: '#1d2440', sockCol: '#1d2440', shoe: '#141414', collar: '#75aadb' },
  suitfr: { top: '#1d2440', shorts: '#1d2440', sockCol: '#1d2440', shoe: '#141414', sleeve: 'long', collar: null, shirt: '#ffffff' },
  bisht: { top: '#16161c', shorts: '#16161c', sockCol: '#ffffff', shoe: '#e9d9a8', sleeve: 'long', collar: '#c9a45c', stripes: '#c9a45c' },
});
// Argentina
const MESSI22 = { hair: 'slick', hairCol: '#2a1a10', skin: SK.fair, beard: 'short', beardCol: '#3a2414', num: 10, armband: '#ffd23f' };
const DIMA22 = { hair: 'slick', hairCol: '#2a1a10', skin: SK.fair, stubble: 'rgba(40,25,15,0.45)', num: 11 };
const JULIAN = { hair: 'flat', hairCol: '#5a3a1e', skin: SK.fair, num: 9 };
const MACA = { hair: 'curly', hairCol: '#6a4224', skin: SK.fair, num: 20 };
const LAUTARO = { hair: 'slick', hairCol: '#1a120c', skin: SK.olive, beard: 'short', beardCol: '#1a120c', num: 22 };
const MONTIEL = { hair: 'flat', hairCol: '#1a120c', skin: SK.olive, beard: 'short', beardCol: '#1a120c', num: 4 };
const OTAMENDI = { hair: 'buzz', hairCol: '#2a1a10', skin: SK.olive, beard: 'short', beardCol: '#2a1a10', num: 19 };
const ROMERO = { hair: 'slick', hairCol: '#1a120c', skin: SK.olive, beard: 'thin', beardCol: '#1a120c', num: 13 };
const MOLINA = { hair: 'flat', hairCol: '#1a120c', skin: SK.tan, num: 26 };
const DEPAUL = { hair: 'flat', hairCol: '#1a120c', skin: SK.fair, beard: 'short', beardCol: '#1a120c', num: 7 };
const ENZO = { hair: 'flat', hairCol: '#3a2414', skin: SK.fair, num: 24 };
const DYBALA = { hair: 'slick', hairCol: '#2a1a10', skin: SK.fair, beard: 'thin', beardCol: '#2a1a10', num: 21 };
const PAREDES = { hair: 'buzz', hairCol: '#1a120c', skin: SK.fair, beard: 'short', beardCol: '#1a120c', num: 5 };
const DIBU = { hair: 'buzz', hairCol: '#1a120c', skin: SK.fair, beard: 'short', beardCol: '#1a120c', num: 23 };
const SCALONI = { hair: 'flat', hairCol: '#1a120c', skin: SK.fair, stubble: 'rgba(30,20,10,0.5)' };
// France
const MBAPPE = { hair: 'buzz', hairCol: '#120c08', skin: SK.brown, num: 10 };
const KOLO = { hair: 'buzz', hairCol: '#120c08', skin: SK.deep, num: 12 };
const THURAM = { hair: 'buzz', hairCol: '#120c08', skin: SK.brown, beard: 'thin', beardCol: '#120c08', num: 15 };
const GIROUD = { hair: 'buzz', hairCol: '#3a2414', skin: SK.fair, beard: 'short', beardCol: '#3a2414', num: 9 };
const DEMBELE22 = { hair: 'buzz', hairCol: '#120c08', skin: SK.deep, num: 11 };
const GRIEZ = { hair: 'swept', hairCol: '#6a4a2a', skin: SK.fair, beard: 'thin', beardCol: '#6a4a2a', num: 7 };
const RABIOT = { hair: 'long', hairCol: '#a07a4a', skin: SK.fair, num: 14 };
const VARANE = { hair: 'flat', hairCol: '#1a120c', skin: SK.tan, num: 4 };
const UPA = { hair: 'buzz', hairCol: '#120c08', skin: SK.deep, num: 18 };
const KOUNDE = { hair: 'buzz', hairCol: '#120c08', skin: SK.med, num: 5 };
const THERNANDEZ = { hair: 'flat', hairCol: '#1a120c', skin: SK.fair, num: 22 };
const LLORIS = { hair: 'slick', hairCol: '#1a120c', skin: SK.fair, beard: 'short', beardCol: '#1a120c', num: 1, armband: '#ffd23f' };
const COMAN = { hair: 'buzz', hairCol: '#120c08', skin: SK.brown, num: 20 };
const TCHOUA = { hair: 'buzz', hairCol: '#120c08', skin: SK.deep, num: 8 };
const DESCHAMPS = { hair: 'flat', hairCol: '#d8d8d8', skin: SK.fair, wrinkles: true };
const ARG = (w, e) => LIVP(w, 'arg', e), FRA = (w, e) => LIVP(w, 'fra', e), EMI = (e) => LIVP(DIBU, 'gkarg', e), LLO = (e) => LIVP(LLORIS, 'gkfra', e);
const ARGG = i => genLook('arg', i), FRAG = i => genLook('fra', i, { skin: [SK.brown, SK.deep, SK.fair, SK.med, SK.dark][i % 5] });
// ---------- Lusail Stadium: one huge bowl, two tiers, glowing LED ring between them, a white membrane roof with a central opening ----------
CROWD_PAL.lus = ['#ffffff', '#75aadb', '#ffffff', '#75aadb', '#f4f4f4', '#1f2a52', '#75aadb', '#ffffff', '#e8e2d0', '#75aadb', '#ffffff', '#c8102e', '#1f2a52', '#75aadb', '#ffffff', '#ffd23f'];
const LUS_S = (() => {
  const ax = PL + 8.5, az = PW + 7.5, n = 2.5, N = 150;
  const sup = a => { const ca = Math.cos(a), sa = Math.sin(a); return [ax * Math.sign(ca) * Math.pow(Math.abs(ca), 2 / n), az * Math.sign(sa) * Math.pow(Math.abs(sa), 2 / n)]; };
  const dense = []; for (let i = 0; i <= 4000; i++) dense.push(sup(i / 4000 * Math.PI * 2));
  const cum = [0]; for (let i = 1; i < dense.length; i++) cum.push(cum[i - 1] + Math.hypot(dense[i][0] - dense[i - 1][0], dense[i][1] - dense[i - 1][1]));
  const tot = cum[cum.length - 1], at = Lq => { let j = 1; while (j < cum.length - 1 && cum[j] < Lq) j++; const f = (Lq - cum[j - 1]) / (cum[j] - cum[j - 1]); return [lerp(dense[j - 1][0], dense[j][0], f), lerp(dense[j - 1][1], dense[j][1], f)]; };
  const nrm = Lq => { const p = at(Lq), q = at(Math.min(tot, Lq + 0.05)), tx = q[0] - p[0], tz = q[1] - p[1], l = Math.hypot(tx, tz) || 1; return [tz / l, -tx / l]; };
  const st = { crowd: 'lus', back: '#3a3448', wall: '#2c2a3a', aisles: 7, flagRate: 0.005,
    tiers: [{ d0: 0, y0: 1.4, rows: 24, td: 0.8, rise: 0.48, seat: '#4a3a5a', riser: '#2a2434' },
      { d0: 21, y0: 15.5, rows: 30, td: 0.84, rise: 0.62, seat: '#4a3a5a', riser: '#2a2434', fascia: { h: 1.6, col: '#251a3a', band: '#9b5cff' } }],
    roof: { df: 8, yf: 42, db: 50, yb: 40, edge: '#f4f0e6', lights: true, col: '#e4ddcc' } };
  const segs = [];
  for (let i = 0; i < N; i++) { const L0 = i / N * tot, L1 = (i + 1) / N * tot, p0 = at(L0), p1 = at(L1), n0 = nrm(Math.min(L0, tot - 0.06)), n1 = nrm(Math.min(L1, tot - 0.06));
    segs.push({ a: [p0[0], p0[1], n0[0], n0[1]], b: [p1[0], p1[1], n1[0], n1[1]], su0: 0, su1: 1, S: st }); }
  segs.forEach((g, i) => g.i = i);
  return popPeople(segs, 2022, 6);
})();
window.FLAGSET = [['#75aadb', '#ffffff', '#75aadb'], ['#75aadb', '#ffffff', '#75aadb'], ['#75aadb', '#ffffff', '#75aadb'], ['#ffffff', '#75aadb'], ['#75aadb', '#ffffff', '#75aadb']];
const LUS_BOARDS = [['#c2185b', '#ffffff'], ['#6a1b9a', '#ffffff'], ['#c2185b', '#ffffff'], ['#ffffff', '#6a1b9a']];
function lusF(c, t, opt = {}, extra = []) {
  opt = Object.assign({ crowd: 'lus', flashes: true, scarf: '#75aadb', boards: ['FINAL', 'QATAR 2022', 'LUSAIL', '18.12.2022'], boardCols: LUS_BOARDS }, opt);
  nightSkyF(c); drawStands(c, t, LUS_S, opt); ctx.fillStyle = 'rgba(8,10,26,0.14)'; ctx.fillRect(0, 0, W, H);
  outerApron(c, PL + 8, PW + 7, '#2f6a36'); pitchGround(c, true); grassLight(c);
  const items = [...adBoards(c, Object.assign({ bo: 3, boe: 4 }, opt)), ...goal3(c, -1), ...goal3(c, 1), ...extra]; items.sort((a, b) => b.d - a.d); for (const it of items) if (it.d > NEAR) it.draw();
}
// ---------- the World Cup trophy: gold, hourglass body of two spiralling figures holding up the globe, two malachite bands on the base ----------
function wcTrophy(x, y, s, k = 1, glint = 0) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); const e = eBack(Math.min(1, k)); ctx.scale(s * e, s * e);
  const metal = (x0, x1) => { const g = ctx.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, '#6e4708'); g.addColorStop(0.18, '#c98d1c'); g.addColorStop(0.36, '#ffe9a0'); g.addColorStop(0.46, '#ffd24a'); g.addColorStop(0.7, '#d79a22'); g.addColorStop(1, '#5e3c06'); return g; };
  let sd = 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  // --- base: gold rim, malachite band, gold plaque band, malachite band ---
  const band = (y0, h, w0, w1, green) => { ctx.beginPath(); ctx.moveTo(-w0, y0); ctx.lineTo(w0, y0); ctx.lineTo(w1, y0 - h); ctx.lineTo(-w1, y0 - h); ctx.closePath();
    if (green) { const g = ctx.createLinearGradient(-w0, 0, w0, 0); g.addColorStop(0, '#0b3a22'); g.addColorStop(0.35, '#2f9a5e'); g.addColorStop(0.5, '#1f7a46'); g.addColorStop(1, '#082a18'); ctx.fillStyle = g; } else ctx.fillStyle = metal(-w0, w0);
    ctx.fill(); ctx.strokeStyle = '#3a2404'; ctx.lineWidth = 3; ctx.stroke();
    if (green) { ctx.save(); ctx.clip(); ctx.strokeStyle = 'rgba(160,240,190,0.35)'; ctx.lineWidth = 1.5; for (let i = 0; i < 9; i++) { const xx = -w0 + rnd() * w0 * 2; ctx.beginPath(); ctx.moveTo(xx, y0); ctx.bezierCurveTo(xx + 8, y0 - h * 0.3, xx - 6, y0 - h * 0.7, xx + 10, y0 - h); ctx.stroke(); } ctx.restore(); } };
  band(0, 6, 60, 60, false); band(-6, 16, 60, 58, true); band(-22, 24, 58, 56, false); band(-46, 16, 56, 54, true); band(-62, 6, 54, 50, false);
  ctx.fillStyle = 'rgba(80,50,6,0.55)'; ctx.fillRect(-34, -40, 68, 13); ctx.strokeStyle = 'rgba(255,235,160,0.8)'; ctx.lineWidth = 1.5; ctx.strokeRect(-34, -40, 68, 13);
  // --- globe ---
  const gy = -364, gr = 56, GP = an => [gr * Math.cos(an), gy + gr * Math.sin(an)];
  // --- body silhouette: base -> waist -> flared shoulders, top edge follows the globe's underside ---
  const body = new Path2D(); const A0 = 0.38, [bx, by] = GP(A0);
  body.moveTo(-46, -68); body.bezierCurveTo(-30, -100, -22, -130, -24, -160); body.bezierCurveTo(-27, -205, -60, -245, -64, -290); body.lineTo(-bx, by);
  body.arc(0, gy, gr, Math.PI - A0, A0, true); body.lineTo(64, -290);
  body.bezierCurveTo(60, -245, 27, -205, 24, -160); body.bezierCurveTo(22, -130, 30, -100, 46, -68); body.closePath();
  ctx.fillStyle = metal(-70, 70); ctx.fill(body);
  ctx.save(); ctx.clip(body);
  for (let i = 0; i < 8; i++) { const o = -60 + i * 17; ctx.strokeStyle = i % 2 ? 'rgba(95,58,6,0.5)' : 'rgba(255,238,175,0.5)'; ctx.lineWidth = i % 2 ? 5 : 3;
    ctx.beginPath(); ctx.moveTo(o * 0.45, -68); ctx.bezierCurveTo(o * 0.2 + 26, -150, o - 24, -220, o * 1.15 + 6, -320); ctx.stroke(); }
  for (let i = 0; i < 300; i++) { const xx = -70 + rnd() * 140, yy = -68 - rnd() * 260; ctx.fillStyle = rnd() < 0.5 ? 'rgba(255,246,205,0.45)' : 'rgba(90,55,6,0.4)'; ctx.beginPath(); ctx.ellipse(xx, yy, 1.8, 1.1, 0.6, 0, 7); ctx.fill(); }
  ctx.restore(); ctx.strokeStyle = '#3a2404'; ctx.lineWidth = 4; ctx.stroke(body);
  const gg = ctx.createRadialGradient(-20, gy - 24, 6, 0, gy, gr + 6); gg.addColorStop(0, '#fff6cc'); gg.addColorStop(0.35, '#ffd65a'); gg.addColorStop(0.78, '#c88a18'); gg.addColorStop(1, '#6a4206');
  ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(0, gy, gr, 0, 7); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.arc(0, gy, gr, 0, 7); ctx.clip();
  const land = [[[-44, -18], [-24, -38], [0, -32], [8, -12], [-4, 4], [-24, 12], [-44, 4]], [[16, -46], [40, -34], [50, -10], [36, 8], [22, -4], [12, -26]], [[-14, 20], [6, 16], [14, 32], [2, 46], [-14, 38]]];
  for (const L of land) { ctx.beginPath(); const n = L.length, M = i => [(L[i % n][0] + L[(i + 1) % n][0]) / 2, gy + (L[i % n][1] + L[(i + 1) % n][1]) / 2]; ctx.moveTo(...M(0)); for (let i = 1; i <= n; i++) ctx.quadraticCurveTo(L[i % n][0], gy + L[i % n][1], ...M(i)); ctx.closePath();
    ctx.fillStyle = 'rgba(160,104,12,0.5)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,242,190,0.9)'; ctx.lineWidth = 2; ctx.stroke(); }
  for (let i = 0; i < 160; i++) { const an = rnd() * 7, rr = Math.sqrt(rnd()) * gr; ctx.fillStyle = rnd() < 0.5 ? 'rgba(255,246,205,0.35)' : 'rgba(110,70,8,0.3)'; ctx.fillRect(rr * Math.cos(an), gy + rr * Math.sin(an), 2, 1.2); }
  ctx.restore(); ctx.strokeStyle = '#3a2404'; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(0, gy, gr, 0, 7); ctx.stroke();
  // --- the two outer figures' arms wrap the globe's sides (crescents) ---
  for (const sg of [-1, 1]) { const p = new Path2D(); const [x1, y1] = GP(-1.05), [x2, y2] = GP(A0);
    p.moveTo(sg * 64, -290); p.bezierCurveTo(sg * 76, -330, sg * 72, -385, sg * (x1 + 4), y1 - 6);
    p.arc(0, gy, gr - 2, sg > 0 ? -1.05 : Math.PI + 1.05, sg > 0 ? A0 : Math.PI - A0, sg < 0); p.closePath();
    ctx.fillStyle = metal(sg > 0 ? 20 : -78, sg > 0 ? 78 : -20); ctx.fill(p);
    ctx.save(); ctx.clip(p); ctx.strokeStyle = 'rgba(95,58,6,0.5)'; ctx.lineWidth = 3; for (let j = 0; j < 3; j++) { ctx.beginPath(); ctx.moveTo(sg * (58 + j * 4), -295); ctx.bezierCurveTo(sg * (70 + j * 2), -340, sg * (64 + j * 2), -380, sg * (38 + j * 6), y1 - 4); ctx.stroke(); } ctx.restore();
    ctx.strokeStyle = '#3a2404'; ctx.lineWidth = 3; ctx.stroke(p); }
  // --- the front figure: head below the globe and one arm raised up across it ---
  const arm = new Path2D(); arm.moveTo(-6, -298); arm.bezierCurveTo(-4, -330, -22, -352, -20, -392); arm.lineTo(-10, -394); arm.bezierCurveTo(-10, -356, 10, -332, 14, -300); arm.closePath();
  ctx.fillStyle = metal(-28, 16); ctx.fill(arm); ctx.save(); ctx.clip(arm); ctx.strokeStyle = 'rgba(255,248,210,0.7)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-2, -300); ctx.bezierCurveTo(-2, -330, -16, -352, -16, -390); ctx.stroke(); ctx.restore();
  ctx.strokeStyle = 'rgba(70,44,6,0.75)'; ctx.lineWidth = 2; ctx.stroke(arm);
  ctx.fillStyle = metal(-28, -2); ctx.beginPath(); ctx.ellipse(-15, -400, 10, 9, -0.2, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = metal(14, 38); ctx.beginPath(); ctx.ellipse(26, -312, 9, 11, 0.3, 0, 7); ctx.fill(); ctx.stroke();
  // specular stripe + optional sparkle
  ctx.save(); ctx.clip(body); const sp = ctx.createLinearGradient(-40, 0, -14, 0); sp.addColorStop(0, 'rgba(255,255,255,0)'); sp.addColorStop(0.5, 'rgba(255,255,240,0.55)'); sp.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = sp; ctx.fillRect(-40, -300, 26, 230); ctx.restore();
  ctx.fillStyle = 'rgba(255,255,245,0.6)'; ctx.beginPath(); ctx.ellipse(-22, gy - 30, 12, 6, -0.6, 0, 7); ctx.fill();
  if (glint > 0) { ctx.globalAlpha = clamp(glint); ctx.fillStyle = '#fff'; const sx = -30, sy = gy - 30, r = 26 * glint; ctx.beginPath(); ctx.moveTo(sx, sy - r); ctx.lineTo(sx + r * 0.18, sy - r * 0.18); ctx.lineTo(sx + r, sy); ctx.lineTo(sx + r * 0.18, sy + r * 0.18); ctx.lineTo(sx, sy + r); ctx.lineTo(sx - r * 0.18, sy + r * 0.18); ctx.lineTo(sx - r, sy); ctx.lineTo(sx - r * 0.18, sy - r * 0.18); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1; }
  ctx.restore();
}

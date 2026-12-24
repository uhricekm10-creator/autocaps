// ===== Every European Cup / Champions League winner – timeline anchored to the voice-over =====
const SC = [], SFX = []; function S(t0, fn) { SC.push({ t0, fn }); } const CH = [];
function pmap(t, K) { if (t <= K[0][0]) return K[0][1] + (t - K[0][0]); for (let i = 0; i < K.length - 1; i++) { const a = K[i], b = K[i + 1]; if (t <= b[0]) return lerp(a[1], b[1], (t - a[0]) / (b[0] - a[0])); } const e = K[K.length - 1]; return e[1] + (t - e[0]); }
function vinv(p, K) { if (p <= K[0][1]) return K[0][0] + (p - K[0][1]); for (let i = 0; i < K.length - 1; i++) { const a = K[i], b = K[i + 1]; if (p <= b[1]) return lerp(a[0], b[0], (p - a[1]) / (b[1] - a[1])); } const e = K[K.length - 1]; return e[0] + (p - e[1]); }
const HITS = []; const PLOG = []; function PLAY(fn, t0, t1, K, o = {}) {
  PLOG.push([fn.name, +t0.toFixed(2), +t1.toFixed(2), +pmap(t0, K).toFixed(2), +pmap(t1, K).toFixed(2), +(fn.dur || 0)]);
  S(t0, t => { const pt = pmap(t, K); CAMX = o.cam || null; fn(pt); CAMX = null; if (o.bug) { const b = o.bug(pt); if (b) scoreBug(t, 1, ...b); } if (o.replay) replayBug(t, seg(t, t0, t0 + 0.15)); if (o.over) o.over(t, pt); });
  for (const [ty, pe] of fn.ev || []) { const vt = vinv(pe, K); if (vt >= t0 && vt < t1) { SFX.push([o.replay ? 'r' + ty : ty, vt]); if (ty === 'net' && !o.replay) HITS.push([vt, 1]); } }
}
const fx = (ty, t) => SFX.push([ty, t]);
const IDS = Object.keys(LINES), ST = id => LT(id) - 0.15;
const W_ = (id, w, n = 0) => WD(id, w, n);
// a finished year: panel + visuals. o.vis: [[t, 'ph', key, opts] | [t, 'chibi', opts]], o.sc score reveal time, o.tags [[t, text, bg, fg]]
function YEAR(id, y, o = {}) { const t0 = o.t0 ?? ST(id), tp = o.tp ?? t0, d = FY[y];
  const vis = (o.vis || [[t0, 'chibi', {}]]).map(v => v[0] == null ? [t0, ...v.slice(1)] : v);
  const cols = [CL[d.w][1], CL[d.w][2], GOLD]; S(t0, t => { yearScene(t, tp, d, Object.assign({ sc: 1e9 }, o, { vis })); if (o.sc && o.sc < 1e8) burst(t, o.sc, cols, d.y); }); if (!o.quiet) fx('whoosh', t0); if (o.sc && o.sc < 1e8) { fx('stamp', o.sc); HITS.push([o.sc, 0.6]); } }
const tg = (id, w, txt, bg, fg, n = 0) => [W_(id, w, n) - 0.1, txt, bg, fg];
// a run of titles by one club: cards stamp in on the words
function streakScene(t, t0, bgKey, club, items, foot) { const u = t - t0, [nm, bg, fg] = CL[club];
  photoBG(bgKey, t, 0.7, 24); ribbon(W / 2, 170, nm, seg(u, 0, 0.3), bg === '#ffffff' || bg === '#f4f4f4' ? WHT : bg, bg === '#ffffff' || bg === '#f4f4f4' ? INK : fg, 96, -3);
  { const f0 = items[0][0], ka = seg(u, 0, 0.3) * (1 - seg(t, f0 - 0.15, f0 + 0.1)); if (ka > 0 && f0 - t0 > 0.6) { const s = (0.92 + 0.08 * eOut(seg(u, 0, 0.3))) * (1 - 0.15 * seg(t, f0 - 0.15, f0 + 0.1)); ctx.save(); ctx.globalAlpha = ka; ctx.translate(W / 2, 600); ctx.rotate(-2 * D2R); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillRect(-440 + 14, -300 + 16, 880, 600); ctx.fillStyle = '#f7f4ec'; ctx.fillRect(-440, -300, 880, 600); ctx.save(); ctx.beginPath(); ctx.rect(-420, -280, 840, 560); ctx.clip(); coverDraw(ctx, PHI[bgKey], 0, 0, 840, 560, 1.05 + 0.03 * u, 0.5, 0.35); ctx.restore(); ctx.restore(); } }
  const n = items.length, gap = n > 3 ? 445 : 560, cs = n > 3 ? 0.86 : 1;
  items.forEach(([tin, y], i) => { const k = seg(t, tin, tin + 0.3); if (k <= 0) return; const d = FY[y], x = W / 2 + (i - (n - 1) / 2) * gap, s = 1 + 0.6 * (1 - eOut(k)); ctx.save(); ctx.globalAlpha = clamp(k * 3); ctx.translate(x, 560); ctx.rotate(((i % 2) ? 2 : -2) * D2R); ctx.scale(s * cs, s * cs);
    ctx.fillStyle = 'rgba(0,0,0,0.45)'; rrect(-235 + 12, -210 + 14, 470, 420, 22); ctx.fill(); ctx.fillStyle = '#0d0f14'; ctx.strokeStyle = INK; ctx.lineWidth = 8; rrect(-235, -210, 470, 420, 22); ctx.fill(); ctx.stroke();
    ctx.fillStyle = bg; ctx.fillRect(-227, -202, 454, 14);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.font = 'italic 900 130px Inter'; ctx.strokeStyle = INK; ctx.lineWidth = 16; ctx.strokeText(String(y), 0, -95); ctx.fillStyle = GOLD; ctx.fillText(String(y), 0, -95);
    ctx.font = '800 96px "JetBrains Mono"'; ctx.fillStyle = WHT; ctx.fillText(`${d.ws}–${d.ls}`, 0, 35);
    ctx.fillStyle = '#9aa3b5'; fitFont('v ' + CL[d.l][0], 420, 44, '800'); ctx.textAlign = 'center'; ctx.fillText('v ' + CL[d.l][0], 0, 130);
    ctx.font = '600 28px Inter'; ctx.fillStyle = '#6f7890'; ctx.fillText(d.city, 0, 180); ctx.restore();
    bigEars(x + 175 * cs, 560 - 215 * cs, 0.3 * cs * eBack(seg(t, tin + 0.1, tin + 0.4)), 0.4); });
  if (foot) { const k = seg(t, foot[0], foot[0] + 0.3); if (k > 0) stamp(W / 2, 920, foot[1], k, foot[2] || '#e23b2e', -3, 90); }
}
function STREAK(t0, t1, bgKey, club, items, foot) { S(t0, t => streakScene(t, t0, bgKey, club, items, foot)); fx('whoosh', t0); items.forEach(([tin]) => { fx('stamp', tin + 0.05); HITS.push([tin + 0.05, 0.7]); }); if (foot) { fx('boom', foot[0]); HITS.push([foot[0], 0.8]); } }
const RED = '#e23b2e', WHT = '#ffffff', NAVY = '#1d2440', GOLD = '#ffd23f';

// ================= HOOK: Lisbon 2014, 92:48 =================
{ const ck = W_('h1', 'corner'), hd = W_('h1', 'ramos') + 0.05, t1 = LT('h3') - 0.15;
  PLAY(P_ramos, 0, t1, [[0, -6.5], [LT('h1'), 0.05], [ck, 0.55], [hd, 1.75], [t1, 4.9]], { bug: pt => ['RMA', pt > 2.17 ? 1 : 0, 1, 'ATM', "90+3'"], over: (t, pt) => {
    ribbon(W / 2 + 200, 175, 'LISBON · CHAMPIONS LEAGUE FINAL 2014', seg(t, 0.1, 0.4) * (1 - seg(t, LT('h1') - 0.3, LT('h1') - 0.1)), WHT, INK, 50, -2);
    const kc = seg(t, W_('h0', 'clock') - 0.1, W_('h0', 'clock') + 0.15) * (1 - seg(t, LT('h1') - 0.2, LT('h1'))); if (kc > 0) { const ss = Math.min(48, 40 + Math.floor(clamp((t - W_('h0', 'ninety')) / (W_('h0', 'seconds') - W_('h0', 'ninety'))) * 8)); matchClock(W - 270, 290, kc, '92:' + String(ss).padStart(2, '0'), '#ffcf4a'); }
    const kl = seg(t, W_('h0', 'losing') - 0.1, W_('h0', 'losing') + 0.15) * (1 - seg(t, W_('h0', 'clock') - 0.3, W_('h0', 'clock') - 0.1)); if (kl > 0) tag(W / 2, H - 200, 'REAL MADRID ARE LOSING 1–0', kl, RED, WHT, 56, -3);
    const kw = seg(t, W_('h2', 'four') - 0.1, W_('h2', 'four') + 0.15); if (kw > 0) { dark(t, W_('h2', 'four') - 0.2, W_('h2', 'four'), 0.45); bigText(W / 2, H / 2 - 30, '4–1', kw, 220, GOLD, -4); ribbon(W / 2, H / 2 + 150, 'AFTER EXTRA TIME', seg(t, W_('h2', 'extra') - 0.1, W_('h2', 'extra') + 0.15), WHT, INK, 56, -3); } } });
  fx('boom', W_('h2', 'four')); }
const dark = (t, a, b, al = 0.55) => { const k = seg(t, a, b); if (k > 0) { ctx.fillStyle = `rgba(8,10,22,${al * k})`; ctx.fillRect(0, 0, W, H); } };
function titleUCL(t, t0) { // photo wall + title
  const u = t - t0, keys = ['y60distefano5', 'y72cruyff', 'y99solskjaer', 'y05gerrard', 'y12drogba', 'y14ramos', 'y18bale', 'y02volley', 'y86duckadam', 'y67celticcup', 'y15msn', 'y26vitinha'];
  ctx.fillStyle = '#05060c'; ctx.fillRect(0, 0, W, H);
  keys.forEach((k, i) => { const cx = 240 + (i % 4) * 480, cy = 180 + Math.floor(i / 4) * 360, kk = seg(u, 0.04 * i, 0.04 * i + 0.4); if (kk <= 0) return; ctx.save(); ctx.globalAlpha = 0.55 * kk; ctx.beginPath(); ctx.rect(cx - 236, cy - 176, 472, 352); ctx.clip(); coverDraw(ctx, PHI[k], cx, cy + 10 * Math.sin(t * 0.5 + i), 472, 372, 1.08 + 0.03 * u / 10, 0.5, 0.4); ctx.restore(); });
  const g = ctx.createRadialGradient(W / 2, H / 2, 100, W / 2, H / 2, W * 0.7); g.addColorStop(0, 'rgba(6,8,18,0.55)'); g.addColorStop(1, 'rgba(6,8,18,0.9)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const k1 = seg(t, W_('h3', 'seventy') - 0.1, W_('h3', 'seventy') + 0.2), k2 = seg(t, W_('h3', 'twenty') - 0.1, W_('h3', 'twenty') + 0.2);
  if (k1 > 0) tag(560, 250, '71 FINALS', k1, GOLD, INK, 84, -4); if (k2 > 0) tag(1360, 250, '24 CHAMPIONS', k2, WHT, INK, 84, 3);
  const kt = seg(t, W_('h3', 'this') - 0.1, W_('h3', 'this') + 0.25); if (kt > 0) { ribbon(W / 2, 520, 'EVERY CHAMPIONS LEAGUE WINNER', kt, RED, WHT, 96, -3); pill(W / 2, 660, '1956 – 2026', seg(t, W_('h3', 'european') - 0.1, W_('h3', 'european') + 0.15), NAVY, WHT, 50, false); }
  const kq = seg(t, W_('h3', 'which') - 0.1, W_('h3', 'which') + 0.2); if (kq > 0) ribbon(W / 2, 880, 'WHICH FINAL WAS THE GREATEST?', kq, GOLD, INK, 66, -2);
}
{ const t0 = LT('h3') - 0.15; S(t0, t => titleUCL(t, t0)); fx('stinger', t0); }
function PART(id, n, title, years, key) { const t0 = ST(id); S(t0, t => partCard(t, t0, n, title, years, key)); fx('stinger', t0); }
function TABLE(id, rows, title) { const t0 = ST(id), R = rows.map(([c, n, w, k], i) => [c, n, i ? W_(id, w, k || 0) - 0.1 : Math.min(t0 + 0.3, W_(id, w, k || 0) - 0.1)]); S(t0, t => tableScene(t, t0, R, title)); fx('whoosh', t0); R.forEach(r => { fx('pop', r[2] + 0.15); HITS.push([r[2] + 0.15, 0.25]); fx('click', r[2] + 0.4 + r[1] * 0.04); }); }

// ================= PART 1 =================
PART('c1', 1, 'THE WHITE DYNASTY', '1956 – 1966', 'y60distefano5');
function paperScene(t, t0) {
  const u = t - t0; navyBG(t); const k = seg(u, 0, 0.4); const s = 0.9 + 0.1 * eOut(k);
  ctx.save(); ctx.translate(W / 2 - 160, H / 2 + 10); ctx.rotate(-3 * D2R); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillRect(-470, -390, 960, 800); ctx.fillStyle = '#efe6cf'; ctx.fillRect(-480, -400, 960, 800);
  ctx.fillStyle = INK; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = '900 30px Inter'; ctx.fillText('PARIS · 1955', 0, -350); ctx.fillRect(-440, -325, 880, 6);
  ctx.font = '900 62px Georgia'; ctx.fillText('COUPE DES CLUBS', 0, -250); ctx.fillText('CHAMPIONS EUROPÉENS', 0, -175); ctx.fillRect(-440, -125, 880, 3);
  ctx.font = 'italic 700 34px Georgia'; ctx.fillText('A cup for the champions of Europe', 0, -85);
  const R = rng(4); ctx.fillStyle = 'rgba(20,20,20,0.35)'; for (let col = 0; col < 3; col++) for (let r = 0; r < 14; r++) ctx.fillRect(-440 + col * 300, -30 + r * 30, 270 * (0.6 + 0.4 * R()), 10);
  ctx.restore(); oldCup(1500, 900, 1.7, 0.5 + 0.5 * Math.sin(t * 2));
  pill(1240, 230, '16 CLUBS · 1955/56', seg(t, W_('y55', 'cup') - 0.1, W_('y55', 'cup') + 0.15), GOLD, INK, 40);
}
{ const t0 = ST('y55'); S(t0, t => paperScene(t, t0)); fx('whoosh', t0); }
const OLD = { sepia: 0.9 }, MID = { sepia: 0.45 };
YEAR('y56', 1956, { vis: [[null, 'chibi', OLD]], sc: W_('y56', 'four'), tags: [tg('y56', 'two', "REIMS LEAD 2–0 AFTER 10'", RED, WHT), tg('y56', 'four', 'THE FIRST CHAMPIONS')] });
STREAK(ST('y57'), 0, 'y60dsp', 'RMA', [[ST('y57') + 0.1, 1956], [W_('y57', 'fifty') - 0.05, 1957], [W_('y57', 'fifty', 1) - 0.05, 1958], [W_('y57', 'fifty', 2) - 0.05, 1959]], [WE('y57', 'fifty', 2) + 0.15, '4 IN A ROW']);
YEAR('y60', 1960, { vis: [[null, 'ph', 'y60dsp', { fy0: 0.35 }]], sc: W_('y60', 'seven'), tags: [tg('y60', 'hundred', '127,621 FANS', WHT, INK), tg('y60', 'pusk', 'PUSKÁS · 4 GOALS'), tg('y60', 'di', 'DI STÉFANO · 3 GOALS')] });
{ const t0 = ST('y60b'); S(t0, t => { photoCard(t, t0, ST('y61'), 'y60distefano5', { fy0: 0.5, hgt: 820 }); const k1 = seg(t, W_('y60b', 'five') - 0.1, W_('y60b', 'five') + 0.15), k2 = seg(t, W_('y60b', 'and') - 0.1, W_('y60b', 'and') + 0.15);
  if (k1 > 0) tag(W / 2, 110, '5 FINALS · 5 TROPHIES', k1, GOLD, INK, 66, -3); if (k2 > 0) tag(W / 2, H - 110, 'SCORED IN ALL FIVE', k2, RED, WHT, 60, 2); }); fx('whoosh', t0); }
YEAR('y61', 1961, { vis: [[null, 'ph', 'y61benfica', { fy0: 0.3 }]], sc: W_('y61', 'three'), tags: [] });
YEAR('y62', 1962, { vis: [[null, 'ph', 'y62eusebio', { fy0: 0.35 }]], sc: W_('y62', 'benfica'), tags: [tg('y62', 'hattrick', 'PUSKÁS HAT-TRICK… AND LOST', WHT, INK), tg('y62', 'twenty', 'EUSÉBIO · AGE 20 · 2 GOALS')] });
function curseScene(t, t0) {
  const u = t - t0; clubBG(t, '#e2001a', 0.8); const yrs = [1963, 1965, 1968, 1983, 1988, 1990, 2013, 2014], ke = W_('y62b', 'eight');
  { const k = seg(u, 0, 0.3), s = 0.94 + 0.06 * eOut(k); ctx.save(); ctx.translate(330, 560); ctx.rotate(-2.5 * D2R); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillRect(-230, -300, 480, 640); ctx.fillStyle = '#f7f4ec'; ctx.fillRect(-250, -320, 500, 640);
    ctx.save(); ctx.beginPath(); ctx.rect(-232, -302, 464, 540); ctx.clip(); ctx.filter = 'grayscale(1) contrast(1.1)'; coverDraw(ctx, PHI.y62eusebio, 0, -32, 464, 540, 2.3 + 0.04 * u, 0.62, 0.18); ctx.restore();
    ctx.fillStyle = INK; ctx.font = 'italic 900 40px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('BÉLA GUTTMANN', 0, 280); ctx.restore(); }
  const km = seg(t, W_('y62b', 'leaves') - 0.1, W_('y62b', 'leaves') + 0.15) * (1 - seg(t, W_('y62b', 'legend') - 0.3, W_('y62b', 'legend') - 0.1)); if (km > 0) tag(1150, 470, 'LEAVES AFTER A ROW OVER MONEY', km, WHT, INK, 52, -2);
  const kq = seg(t, W_('y62b', 'legend') - 0.1, W_('y62b', 'legend') + 0.2) * (1 - seg(t, ke - 0.3, ke - 0.1)); if (kq > 0) { ctx.save(); ctx.globalAlpha = kq; ctx.fillStyle = '#f2ecdc'; ctx.font = 'italic 700 50px Georgia'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('“Not in a hundred years', 1150, 560); ctx.fillText('will Benfica be European champions.”', 1150, 630); ctx.font = '500 30px Inter'; ctx.fillStyle = '#c9ced8'; ctx.fillText('— the legend', 1150, 700); ctx.restore(); }
  pill(700, 160, 'BENFICA COACH 1959–1962', seg(u, 0.1, 0.35), WHT, INK, 44);
  ribbon(700, 300, 'THE CURSE?', seg(t, W_('y62b', 'legend') - 0.1, W_('y62b', 'legend') + 0.2), RED, WHT, 90, -3, true);
  yrs.forEach((y, i) => { const k = seg(t, ke - 0.1 + i * 0.1, ke + 0.15 + i * 0.1); if (k <= 0) return; const x = 790 + (i % 4) * 280, yy = 610 + Math.floor(i / 4) * 250; ctx.save(); ctx.globalAlpha = clamp(k * 2); ctx.translate(x, yy); ctx.scale(eBack(k), eBack(k));
    ctx.fillStyle = 'rgba(10,14,30,0.85)'; ctx.strokeStyle = INK; ctx.lineWidth = 6; rrect(-120, -95, 240, 190, 18); ctx.fill(); ctx.stroke(); bigEars(0, 30, 0.33, 0.2);
    ctx.strokeStyle = RED; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-60, -60); ctx.lineTo(60, 40); ctx.moveTo(60, -60); ctx.lineTo(-60, 40); ctx.stroke();
    ctx.fillStyle = WHT; ctx.font = '900 36px Inter'; ctx.textAlign = 'center'; ctx.fillText(String(y), 0, 72); ctx.restore(); });
  if (t > ke + 1.1) tag(1350, 470, '8 EUROPEAN FINALS LOST', seg(t, ke + 1.0, ke + 1.25), GOLD, INK, 48, -3);
}
{ const t0 = ST('y62b'); S(t0, t => curseScene(t, t0)); fx('whoosh', t0); }
YEAR('y63', 1963, { vis: [[null, 'chibi', OLD]], sc: W_('y63', 'milan'), tags: [tg('y63', 'first', 'FIRST ITALIAN CHAMPIONS', WHT, INK)] });
YEAR('y64', 1964, { vis: [[null, 'chibi', OLD]], sc: W_('y64', 'three'), tags: [tg('y64', 'catenaccio', 'CATENACCIO', WHT, INK)] });
YEAR('y65', 1965, { t0: W_('y64', 'sixtyf') - 0.12, vis: [[null, 'chibi', OLD]], sc: W_('y64', 'one', 1), tags: [[W_('y64', 'sixtyf') + 0.2, 'BACK TO BACK', WHT, INK]] });
YEAR('y66', 1966, { vis: [[null, 'chibi', OLD]], sc: W_('y66', 'sixth'), tags: [tg('y66', 'all', 'AN ALL-SPANISH TEAM')] });
TABLE('k1', [['RMA', 6, 'real'], ['BEN', 2, 'benfica'], ['INT', 2, 'inter'], ['MIL', 1, 'milan']], 'AFTER 11 FINALS');

// ================= PART 2 =================
PART('c2', 2, 'TOTAL FOOTBALL', '1967 – 1976', 'y72cruyff');
YEAR('y67', 1967, { vis: [[null, 'ph', 'y67celticcup', { fy0: 0.3 }], [W_('y67', 'every') - 0.15, 'ph', 'y67celtic', { fy0: 0.5 }]], sc: W_('y67', 'beat'), tags: [tg('y67', 'near', 'ALL BORN NEAR GLASGOW', WHT, INK), tg('y67', 'lisbon', 'THE LISBON LIONS', '#1a8a3c', WHT, 1)] });
YEAR('y68', 1968, { vis: [[null, 'ph', 'y68charlton', { fy0: 0.4 }], [W_('y68', 'and') - 0.15, 'ph', 'y68busby', { fy0: 0.4 }]], sc: W_('y68', 'four'), tags: [tg('y68', 'ten', '10 YEARS AFTER MUNICH', WHT, INK), tg('y68', 'four', 'CHARLTON 2 · BEST · KIDD'), tg('y68', 'matt', 'MATT BUSBY', '#d3121f', WHT)] });
YEAR('y69', 1969, { vis: [[null, 'chibi', MID]], sc: W_('y69', 'four'), tags: [tg('y69', 'young', 'PRATI HAT-TRICK')] });
YEAR('y70', 1970, { vis: [[null, 'chibi', MID]], sc: W_('y70', 'feyenoord') + 0.3, tags: [tg('y70', 'first', 'FIRST DUTCH CHAMPIONS')] });
STREAK(ST('y71'), 0, 'y72cruyff', 'AJA', [[W_('y71', 'seventyo') - 0.05, 1971], [W_('y71', 'seventytw') - 0.05, 1972], [W_('y71', 'seventyth') - 0.05, 1973]], [W_('y71', 'three') - 0.05, '3 IN A ROW']);
STREAK(ST('y74'), 0, 'y74beckenbauer', 'BAY', [[W_('y74', 'seventyfo') - 0.05, 1974], [W_('y74', 'seventyf', 1) - 0.05, 1975], [W_('y74', 'seventys') - 0.05, 1976]], [W_('y74', 'another') - 0.05, '3 IN A ROW']);
{ const k0 = W_('y74', 'only') - 0.1; S(k0, t => { streakScene(t, ST('y74'), 'y74beckenbauer', 'BAY', [[W_('y74', 'seventyfo') - 0.05, 1974], [W_('y74', 'seventyf', 1) - 0.05, 1975], [W_('y74', 'seventys') - 0.05, 1976]], [W_('y74', 'another') - 0.05, '3 IN A ROW']); tag(W / 2, 880, 'THE ONLY REPLAYED FINAL · 1–1, THEN 4–0', seg(t, k0, k0 + 0.25) * (1 - seg(t, W_('y74', 'seventyf', 1) - 0.3, W_('y74', 'seventyf', 1) - 0.1)), RED, WHT, 46, 2); }); }
TABLE('k2', [['RMA', 6, 'real'], ['AJA', 3, 'ajax'], ['BAY', 3, 'bayern']], 'AFTER 21 FINALS');

// ================= PART 3 =================
PART('c3', 3, 'ENGLAND RULES EUROPE', '1977 – 1984', 'y77liverpool');
YEAR('y77', 1977, { vis: [[null, 'ph', 'y77liverpool', { fy0: 0.4 }]], sc: W_('y77', 'liverpool'), tags: [tg('y77', 'bob', "BOB PAISLEY'S LIVERPOOL", '#c8102e', WHT)] });
YEAR('y78', 1978, { t0: W_('y77', 'seventye') - 0.12, vis: [[null, 'chibi', {}]], sc: W_('y77', 'seventye') + 0.1, tags: [tg('y77', 'again', 'DALGLISH CHIPS IT')] });
YEAR('y79', 1979, { vis: [[null, 'ph', 'y79forest', { fy0: 0.5 }], [W_('y79', 'brian') - 0.15, 'ph', 'y79clough', { fy0: 0.3 }]], sc: W_('y79', 'european'), tags: [tg('y79', 'second', '1977: SECOND DIVISION', WHT, INK), tg('y79', 'wins', '1978: LEAGUE CHAMPIONS'), tg('y79', 'european', '1979: KINGS OF EUROPE', GOLD, INK)] });
YEAR('y80', 1980, { vis: [[null, 'chibi', {}]], sc: W_('y80', 'again'), tags: [tg('y80', 'again', '2 EUROPEAN CUPS · 1 LEAGUE TITLE')] });
YEAR('y81', 1981, { vis: [[null, 'chibi', { look: { hair: 'curly' } }]], sc: W_('y81', 'third'), tags: [tg('y81', 'third', 'ALAN KENNEDY')] });
YEAR('y82', 1982, { vis: [[null, 'chibi', {}]], sc: W_('y82', 'one', 1), tags: [tg('y82', 'nine', "KEEPER INJURED · 9'", WHT, INK), tg('y82', 'nigel', 'NIGEL SPINK · 1 GAME BEFORE'), tg('y82', 'one', 'CLEAN SHEET', '#7a1e3a', WHT, 1)] });
YEAR('y83', 1983, { vis: [[null, 'chibi', {}]], sc: W_('y83', 'felix'), tags: [tg('y83', 'felix', 'MAGATH · LONG RANGE'), tg('y83', 'platini', 'JUVE HAD PLATINI', WHT, INK)] });
YEAR('y84', 1984, { vis: [[null, 'ph', 'y84grobbelaar', { fy0: 0.35 }]], sc: W_('y84', 'penalties'), tags: [tg('y84', 'in', "AT ROMA'S OWN STADIUM", WHT, INK), tg('y84', 'bruce', 'GROBBELAAR · WOBBLY LEGS'), tg('y84', 'fourth', '2 ROMA MISSES', RED, WHT)] });

// ================= PART 4 =================
PART('c4', 4, 'TRAGEDY AND MIRACLES', '1985 – 1992', 'y86steaua');
{ const t0 = ST('y85'); S(t0, t => { heyselCard(t, t0); const r = [['JUVENTUS – LIVERPOOL', W_('y85', 'before'), '#9aa3b5', 40], ['A WALL COLLAPSED', W_('y85', 'wall'), '#c9ced8', 44], ['39 PEOPLE DIED', W_('y85', 'thirty'), '#f2ecdc', 60], ['JUVENTUS WON 1–0', W_('y85', 'juventus', 1), '#9aa3b5', 40], ['ENGLISH CLUBS BANNED FOR 5 YEARS', W_('y85', 'english'), '#9aa3b5', 40]];
  r.forEach(([s, tin, col, sz], i) => { const k = seg(t, tin - 0.1, tin + 0.5); if (k <= 0) return; ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = col; ctx.font = `${i === 2 ? 800 : 500} ${sz}px Inter`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(s, W / 2, 650 + i * 72); ctx.restore(); }); }); }
{ const kk = W_('y86', 'saves') + 0.05, t1 = W_('y86', 'all') - 0.1;
  YEAR('y86', 1986, { vis: [[null, 'ph', 'y86steaua', { fy0: 0.3 }]], sc: W_('y86', 'nil'), noteT: W_('y86', 'penalties'), tags: [tg('y86', 'penalties', 'PENALTIES', RED, WHT)] });
  PLAY(P_duck, W_('y86', 'and') - 0.15, t1, [[W_('y86', 'and') - 0.15, 1.3 - (kk - W_('y86', 'and') + 0.15)], [kk, 1.3], [t1, 2.2]]);
  const SH = [[0, 0, '', 'MAJEARU'], [1, 0, '', 'ALEXANKO'], [0, 0, '', 'BÖLÖNI'], [1, 0, '', 'PEDRAZA'], [0, 1, '', 'LĂCĂTUȘ'], [1, 0, '', 'P. ALONSO'], [0, 1, '', 'BALINT'], [1, 0, '', 'MARCOS']];
  const tb = t1, te = WE('y86', 'four', 2); SH.forEach((s, i) => s[2] = tb + 0.3 + i * (te - tb - 0.4) / 7);
  S(tb, t => { shootBoard(t, tb, ['STEAUA', 'BARCELONA'], ['#ffffff', '#ff8fb0'], SH, t => photoBG('y86duckadam', t, 0.7, 26)); const k = seg(t, W_('y86', 'four', 1) - 0.1, W_('y86', 'four', 1) + 0.15); if (k > 0) stamp(W / 2, H - 120, 'DUCKADAM: 4 OUT OF 4', k, '#2f9e4a', -4, 64); });
  SH.forEach(s => fx(s[1] ? 'net' : 'save', s[2])); fx('whoosh', tb); }
{ const t0 = ST('y87'), th = W_('y87', 'then') - 0.1, kk = W_('y87', 'backheel') - 0.25, t2 = W_('y87', 'two') - 0.15;
  YEAR('y87', 1987, { vis: [[null, 'ph', 'y87porto', { fy0: 0.3 }]], tags: [tg('y87', 'losing', 'BAYERN LEAD 1–0', RED, WHT)] });
  PLAY(P_madjer, th, t2, [[th, 0.2], [kk, 1.72], [t2, 3.2]], { bug: pt => ['POR', pt > 1.75 ? 1 : 0, 1, 'BAY', "77'"] });
  YEAR('y87', 1987, { t0: t2, tp: t0, quiet: true, vis: [[t2, 'ph', 'y87madjer', { fy0: 0.5 }]], sc: W_('y87', 'two', 1), tags: [tg('y87', 'losing', 'BAYERN LEAD 1–0', RED, WHT), [t2 + 0.1, "MADJER 77' · BACKHEEL"], tg('y87', 'juary', "JUARY 79'", '#1d3f9a', WHT)] }); fx('whoosh', t2); }
YEAR('y88', 1988, { vis: [[null, 'chibi', {}]], sc: W_('y88', 'won'), tags: [tg('y88', 'quarter', 'QUARTER-FINAL: 1–1 · 0–0', WHT, INK), tg('y88', 'quarter', 'SEMI-FINAL: 1–1 · 0–0', WHT, INK), tg('y88', 'final', 'FINAL: 0–0 · WON ON PENS')] });
YEAR('y89', 1989, { vis: [[null, 'ph', 'y89dutch', { fy0: 0.25 }], [W_('y89', 'eighty') - 0.15, 'ph', 'y89gullit', { fy0: 0.3 }]], sc: W_('y89', 'four'), tags: [tg('y89', 'arrigo', 'COACH: ARRIGO SACCHI', WHT, INK), tg('y89', 'four', 'GULLIT 2 · VAN BASTEN 2')] });
YEAR('y90', 1990, { t0: W_('y89', 'ninety') - 0.12, vis: [[null, 'chibi', {}]], sc: W_('y89', 'one'), tags: [tg('y89', 'one', 'RIJKAARD'), [W_('y89', 'benfica') + 0.1, 'NEXT TO RETAIN IT: 2017', WHT, INK]] });
YEAR('y91', 1991, { vis: [[null, 'chibi', {}]], sc: W_('y91', 'penalties'), tags: [tg('y91', 'war', 'WAR IN YUGOSLAVIA', WHT, INK)] });
{ const t0 = ST('y92'), th = W_('y92', 'hundred') - 0.15, kk = W_('y92', 'ronald') + 0.1, t1 = W_('y92b', 'first') - 0.1;
  YEAR('y92', 1992, { vis: [[null, 'ph', 'y92guardiola', { fy0: 0.3, cap: 'PEP GUARDIOLA · AGE 21' }]], tags: [tg('y92', 'johan', 'COACH: JOHAN CRUYFF', WHT, INK), tg('y92', 'extra', 'EXTRA TIME', RED, WHT)] });
  PLAY(P_koeman, th, t1, [[th, 1.3 - (kk - th)], [kk, 1.3], [t1, 1.3 + (t1 - kk)]], { bug: pt => ['BAR', pt > 1.85 ? 1 : 0, 0, 'SAM', "112'"] });
  YEAR('y92b', 1992, { t0: t1, tp: t0, quiet: true, vis: [[t1, 'ph', 'y92koeman', { fy0: 0.4 }]], sc: t1 + 0.2, tags: [tg('y92', 'johan', 'COACH: JOHAN CRUYFF', WHT, INK), [t1 + 0.2, "KOEMAN · 112'"]] }); fx('whoosh', t1); }
TABLE('k3', [['RMA', 6, 'real'], ['MIL', 4, 'milan'], ['LIV', 4, 'liverpool'], ['AJA', 3, 'ajax'], ['BAY', 3, 'bayern']], 'AFTER 37 FINALS');

// ================= PART 5 =================
PART('c5', 5, 'THE CHAMPIONS LEAGUE', '1993 – 2004', 'y93omcup');
YEAR('y93', 1993, { vis: [[null, 'ph', 'y93om', { fy0: 0.35 }], [W_('y93', 'soon') - 0.15, 'ph', 'y93omcup', { fy0: 0.35, cap: 'MARSEILLE · 1993' }]], sc: W_('y93', 'marseille'), tags: [tg('y93', 'basile', 'BASILE BOLI HEADER', WHT, INK), tg('y93', 'milan', 'FIRST FRENCH CHAMPIONS'), tg('y93', 'scandal', 'STRIPPED OF FRENCH TITLE', RED, WHT)] });
YEAR('y94', 1994, { vis: [[null, 'ph', 'y94milan', { fy0: 0.4 }], [W_('y94', 'four') - 0.15, 'ph', 'y94desailly', { fy0: 0.35 }]], sc: W_('y94', 'four'), tags: [tg('y94', 'favourites', 'BARCELONA WERE FAVOURITES', WHT, INK), tg('y94', 'nil', 'DESAILLY · 2 YEARS · 2 CLUBS')] });
YEAR('y95', 1995, { vis: [[null, 'ph', 'y95kluivert', { fy0: 0.4 }], [W_('y95', 'ajax') - 0.15, 'ph', 'y95kluivertcup', { fy0: 0.35 }]], sc: W_('y95', 'winner'), tags: [tg('y95', 'eighteen', 'KLUIVERT · AGE 18'), tg('y95', 'unbeaten', 'UNBEATEN ALL SEASON', WHT, INK)] });
YEAR('y96', 1996, { vis: [[null, 'ph', 'y96juve', { fy0: 0.4 }], [W_('y96', 'penalties') - 0.15, 'ph', 'y96vialli', { fy0: 0.3 }]], sc: W_('y96', 'penalties'), tags: [tg('y96', 'penalties', 'CAPTAIN VIALLI', WHT, INK)] });
YEAR('y97', 1997, { vis: [[null, 'ph', 'y97ricken', { fy0: 0.4 }], [W_('y97', 'three') - 0.15, 'ph', 'y97bvb', { fy0: 0.35 }]], sc: W_('y97', 'three'), tags: [tg('y97', 'dortmund', 'RIEDLE · 2 GOALS', WHT, INK), tg('y97', 'sixteen', 'RICKEN · 16 SECONDS ON')] });
YEAR('y98', 1998, { vis: [[null, 'ph', 'y98real', { fy0: 0.35 }]], sc: W_('y98', 'real'), tags: [tg('y98', 'predrag', 'MIJATOVIĆ', WHT, INK), tg('y98', 'thirty', 'FIRST IN 32 YEARS')] });
{ const t0 = ST('y99'), t9 = W_('y99', 'ninety', 1) - 0.15, th = W_('y99', 'teddy') - 0.6, ks = W_('y99', 'sheringham') + 0.15, t1 = ST('y99b'), ko = W_('y99b', 'solskj') + 0.05, t2 = ST('y99c');
  S(t0, t => { const ts = W_('y99', 'sixth'), tn = W_('y99', 'ninety', 1), m = Math.round(lerp(1, 6, seg(t, t0, ts)) + 84 * ease(seg(t, ts + 0.3, tn))), sec = Math.floor((t - tn) * 1.7) % 60;
    clockBridge(t, t0, camp99F, t < tn ? m + "'" : '90:' + String(Math.max(0, sec)).padStart(2, '0'), ['MUN', 0, t > ts ? 1 : 0, 'BAY', (t < tn ? m : 90) + "'"]);
    ribbon(W / 2, 120, 'BARCELONA · CAMP NOU · 1999', seg(t, t0, t0 + 0.3), WHT, INK, 54, -2);
    tag(W / 2, 520, "BASLER FREE KICK · 6'", seg(t, ts - 0.1, ts + 0.15) * (1 - seg(t, tn - 0.25, tn - 0.05)), RED, WHT, 50, -3); scoreboardLED(W / 2, H - 170, seg(t, ts + 0.3, ts + 0.6), [['MAN UNITED', 0], ['BAYERN', 1]]);
    if (t > tn) tag(W / 2, 520, 'STILL 0–1', seg(t, tn, tn + 0.25), RED, WHT, 56, 3); }); fx('whoosh', t0); fx('whistle', W_('y99', 'ninety', 1));
  PLAY(P_sheringham, th, t1, [[th, 2.38 - (ks - th)], [ks, 2.38], [t1, 2.38 + (t1 - ks)]], { bug: pt => ['MUN', pt > 2.63 ? 1 : 0, 1, 'BAY', "90+1'"] });
  PLAY(P_solskjaer, t1, t2, [[t1, 0.2], [ko, 1.55], [t2, 1.55 + (t2 - ko)]], { bug: pt => ['MUN', pt > 1.73 ? 2 : 1, 1, 'BAY', "90+3'"] });
  YEAR('y99c', 1999, { vis: [[null, 'ph', 'y99solskjaer', { fy0: 0.35 }], [W_('y99c', 'manchester') - 0.15, 'ph', 'y99schmeichel', { fy0: 0.35 }]], sc: t2 + 0.2, tags: [tg('y99c', 'two', '2 SUBS · 2 GOALS', WHT, INK), tg('y99c', 'treble', 'THE TREBLE')] }); }
YEAR('y00', 2000, { vis: [[null, 'ph', 'y00real', { fy0: 0.35 }]], sc: W_('y00', 'valencia'), tags: [tg('y00', 'first', 'FIRST ALL-SPANISH FINAL', WHT, INK)] });
YEAR('y01', 2001, { vis: [[null, 'ph', 'y01kahn', { fy0: 0.3 }], [W_('y01', 'oliver') - 0.15, 'ph', 'y01kahncup', { fy0: 0.3 }]], sc: W_('y01', 'penalties'), tags: [tg('y01', 'again', 'VALENCIA LOST 2000 TOO', WHT, INK), tg('y01', 'three', 'KAHN SAVES 3 PENALTIES')] });
{ const t0 = ST('y02'), tj = W_('y02', 'just') - 0.15, kv = W_('y02b', 'volleys') + 0.05, t1 = W_('y02b', 'with') + 0.9;
  YEAR('y02', 2002, { vis: [[null, 'ph', 'y02zidanecup', { fy0: 0.3 }]], tags: [tg('y02', 'same', 'SAME STADIUM AS 1960', WHT, INK), tg('y02', 'one', "1–1 AT 45'")] });
  PLAY(P_zidane, tj, t1, [[tj, 0.1], [W_('y02', 'loops'), 0.6], [kv, 2.15], [t1, 2.15 + (t1 - kv)]], { bug: pt => ['RMA', pt > 2.5 ? 2 : 1, 1, 'B04', "45'"] });
  YEAR('y02b', 2002, { t0: t1, tp: t0, quiet: true, vis: [[t1, 'ph', 'y02volley', { fy0: 0.35 }]], sc: t1 + 0.2, tags: [tg('y02', 'same', 'SAME STADIUM AS 1960', WHT, INK), [t1 + 0.1, 'LEFT FOOT · HIS WEAKER ONE'], tg('y02b', 'greatest', 'THE GREATEST FINAL GOAL?', RED, WHT)] }); fx('whoosh', t1); }
YEAR('y03', 2003, { vis: [[null, 'ph', 'y03maldini', { fy0: 0.3 }]], sc: W_('y03', 'penalties'), tags: [tg('y03', 'andriy', 'SHEVCHENKO · WINNING PEN')] });
YEAR('y04', 2004, { vis: [[null, 'ph', 'y04porto', { fy0: 0.4 }], [W_('y04', 'jose') - 0.15, 'ph', 'y04mourinho', { fy0: 0.3 }]], sc: W_('y04', 'porto'), tags: [tg('y04', 'forty', 'MOURINHO · AGE 41')] });

// ================= PART 6 =================
PART('c6', 6, 'THE GOLDEN AGE', '2005 – 2015', 'y05gerrard');
{ const t0 = ST('y05'), tp = W_('y05', 'paolo') - 0.6, km = W_('y05', 'scores') + 0.1, tc = W_('y05', 'hernan') - 0.6, kc = W_('y05', 'more') + 0.1, th = W_('y05', 'milan') - 0.15;
  S(t0, t => { clockBridge(t, t0, ataF, "1'", ['MIL', 0, 0, 'LIV', "1'"]); ribbon(W / 2, 120, 'ISTANBUL · 2005', seg(t, t0, t0 + 0.3), WHT, INK, 60, -2); }); fx('whoosh', t0);
  PLAY(P_maldini, tp, tc, [[tp, 2.05 - (km - tp)], [km, 2.05], [tc, 2.05 + (tc - km)]], { bug: pt => ['MIL', pt > 2.35 ? 1 : 0, 0, 'LIV', "1'"], over: t => tag(W / 2, H - 140, '51 SECONDS', seg(t, W_('y05', 'fifty') - 0.1, W_('y05', 'fifty') + 0.15), GOLD, INK, 60, -3) });
  PLAY(P_crespo, tc, th, [[tc, 2.0 - (kc - tc) * 1.4], [kc, 2.0], [th, 2.0 + Math.max(th - kc, 1.0)]], { bug: pt => ['MIL', pt > 2.75 ? 3 : 2, 0, 'LIV', "44'"] });
  S(th, t => { stadBG(ataF, (t - th) * 0.05, -1.3, 8); scoreboardLED(W / 2, 470, seg(t, th, th + 0.25), [['MILAN', 3], ['LIVERPOOL', 0]], 'HALF-TIME'); }); fx('stamp', th); }
{ const t0 = ST('y05b'), tgK = W_('y05b', 'gerrard') + 0.2, ts = W_('y05b', 'vladimir') - 0.15, ks = W_('y05b', 'smicer') + 0.1, ta = W_('y05b', 'xabi') - 0.15, ka = W_('y05b', 'alonso') + 0.15, t1 = ST('y05c');
  PLAY(P_gerrard, t0, ts, [[t0, 1.95 - (tgK - t0)], [tgK, 1.95], [ts, 1.95 + Math.max(ts - tgK, 0.95)]], { bug: pt => ['MIL', 3, pt > 2.55 ? 1 : 0, 'LIV', "54'"], over: t => ribbon(W / 2, 130, 'IN SIX MINUTES…', seg(t, t0, t0 + 0.25) * (1 - seg(t, W_('y05b', 'steven') - 0.1, W_('y05b', 'steven') + 0.1)), WHT, INK, 60, -2) });
  PLAY(P_smicer, ts, ta, [[ts, 1.0 - (ks - ts)], [ks, 1.0], [ta, 1.0 + Math.max(ta - ks, 1.0)]], { bug: pt => ['MIL', 3, pt > 1.72 ? 2 : 1, 'LIV', "56'"] });
  PLAY(P_alonso2, ta, t1, [[ta, 1.9 - (ka - ta) * 1.3], [ka, 1.9], [t1, 1.9 + (t1 - ka)]], { bug: pt => ['MIL', 3, pt > 2.1 ? 3 : 2, 'LIV', "60'"], over: t => { const k = seg(t, W_('y05b', 'three') - 0.1, W_('y05b', 'three') + 0.15); if (k > 0) bigText(W / 2, 220, '3–3!', k, 190, GOLD, -5); } }); }
{ const t0 = ST('y05c'), sv = W_('y05c', 'twice') - 0.1, ta = W_('y05c', 'and') - 0.15, ks = W_('y05c', 'again') - 0.25, tm = W_('y05c', 'the', 1) - 0.15;
  PLAY(P_double, t0, ta, [[t0, 1.58 - (sv - t0) * 0.7], [sv, 1.58], [ta, 1.58 + (ta - sv)]], { bug: () => ['MIL', 3, 3, 'LIV', "117'"] });
  PLAY(P_shevpen, ta, tm, [[ta, 1.5 - (ks - ta)], [ks, 1.5], [tm, 1.5 + (tm - ks)]], { bug: () => ['MIL', 2, 3, 'LIV', 'PENS'] });
  YEAR('y05c', 2005, { t0: tm, vis: [[tm, 'ph', 'y05dudek', { fy0: 0.35 }]], sc: tm + 0.25, tags: [[tm + 0.3, 'THE MIRACLE OF ISTANBUL']] }); }
YEAR('y06', 2006, { vis: [[null, 'ph', 'y06barca', { fy0: 0.35 }]], sc: W_('y06', 'two', 1), tags: [tg('y06', 'eighteen', "LEHMANN SENT OFF · 18'", RED, WHT), tg('y06', 'barcelona', "ETO'O 76' · BELLETTI 81'")] });
YEAR('y07', 2007, { vis: [[null, 'ph', 'y07milan', { fy0: 0.3 }]], sc: W_('y07', 'twice'), tags: [tg('y07', 'revenge', 'REVENGE FOR 2005', WHT, INK), tg('y07', 'filippo', 'INZAGHI · 2 GOALS')] });
{ const t0 = ST('y08'), tpn = W_('y08', 'penalties') - 0.15, tj = W_('y08', 'john') - 0.15, kk = W_('y08b', 'slips') + 0.1, t2 = ST('y08c'), ta = W_('y08c', 'saves'), tm = W_('y08c', 'manchester') - 0.15;
  YEAR('y08', 2008, { vis: [[null, 'ph', 'y08united', { fy0: 0.35 }]], sc: W_('y08', 'one'), noteT: 1e9, tags: [tg('y08', 'rain', 'IN THE RAIN', WHT, INK), tg('y08', 'one', '1–1 AFTER EXTRA TIME')] });
  const SH = [[0, 1, 0, 'TEVEZ'], [1, 1, 0, 'BALLACK'], [0, 1, 0, 'CARRICK'], [1, 1, 0, 'BELLETTI'], [0, 0, 0, 'RONALDO'], [1, 1, 0, 'LAMPARD'], [0, 1, 0, 'HARGREAVES'], [1, 1, 0, 'A. COLE'], [0, 1, 0, 'NANI'], [1, 0, 0, 'TERRY'], [0, 1, 0, 'ANDERSON'], [1, 1, 0, 'KALOU'], [0, 1, 0, 'GIGGS'], [1, 0, 0, 'ANELKA']];
  SH.forEach((s, i) => s[2] = i < 9 ? tpn + 0.3 + i * (tj - tpn - 0.6) / 9 : i === 9 ? kk + 0.4 : i < 13 ? t2 + 0.2 + (i - 10) * (ta - t2 - 0.5) / 3 : ta);
  S(tpn, t => { shootBoard(t, tpn, ['MAN UNITED', 'CHELSEA'], ['#ff6a6a', '#6aa8ff'], SH, t => photoBG('y08united', t, 0.72, 26)); rain(t, 120, 0.22); }); fx('whoosh', tpn); SH.slice(0, 9).forEach(s => fx(s[1] ? 'net' : 'save', s[2]));
  PLAY(P_terry, tj, t2, [[tj, 1.3 - (kk - tj)], [kk, 1.3], [t2, 1.3 + (t2 - kk)]], { bug: () => ['MUN', 4, 4, 'CHE', 'PENS'] });
  S(t2, t => { shootBoard(t, t2 - 1, ['MAN UNITED', 'CHELSEA'], ['#ff6a6a', '#6aa8ff'], SH, t => photoBG('y08united', t, 0.72, 26)); rain(t, 120, 0.22); }); SH.slice(10).forEach(s => fx(s[1] ? 'net' : 'save', s[2]));
  YEAR('y08c', 2008, { t0: tm, tp: t0, vis: [[tm, 'ph', 'y08terry', { fy0: 0.35 }]], sc: tm + 0.2, tags: [[tm + 0.2, 'TERRY SLIPS', RED, WHT], [tm + 0.4, 'VAN DER SAR SAVES FROM ANELKA']] }); }
YEAR('y09', 2009, { vis: [[null, 'ph', 'y09messi', { fy0: 0.3 }], [W_('y09', 'lionel') - 0.15, 'ph', 'y09header', { fy0: 0.35 }]], sc: W_('y09', 'treble'), tags: [tg('y09', 'pep', "GUARDIOLA'S FIRST SEASON", WHT, INK), tg('y09', 'lionel', 'MESSI HEADER'), tg('y09', 'treble', 'THE TREBLE', '#a50044', WHT)] });
YEAR('y10', 2010, { vis: [[null, 'ph', 'y10inter', { fy0: 0.35 }], [W_('y10', 'and') - 0.15, 'ph', 'y10mourinho', { fy0: 0.3 }]], sc: W_('y10', 'another'), tags: [tg('y10', 'inter', 'MILITO · 2 GOALS'), tg('y10', 'treble', "INTER'S TREBLE", '#1f4bb5', WHT), tg('y10', 'real', 'NEXT STOP: REAL MADRID', WHT, INK)] });
YEAR('y11', 2011, { vis: [[null, 'ph', 'y11barca', { fy0: 0.35 }]], sc: W_('y11', 'three'), tags: [tg('y11', 'again', 'PEDRO · MESSI · VILLA')] });
{ const t0 = ST('y12'), th = W_('y12', 'then') - 0.15, kh = W_('y12', 'drogba') + 0.15, t1 = W_('y12b', 'arjen') - 0.15;
  YEAR('y12', 2012, { vis: [[null, 'ph', 'y12drogbacup', { fy0: 0.3 }]], tags: [tg('y12', 'bayerns', "BAYERN'S HOME STADIUM", WHT, INK), tg('y12', 'thomas', "MÜLLER 83'", RED, WHT)] });
  PLAY(P_drogba, th, t1, [[th, 1.55 - (kh - th)], [kh, 1.55], [t1, 1.55 + Math.max(t1 - kh, 1.4)]], { bug: pt => ['CHE', pt > 1.77 ? 1 : 0, 1, 'BAY', "88'"] });
  YEAR('y12b', 2012, { t0: t1, tp: t0, quiet: true, vis: [[t1, 'ph', 'y12drogba', { fy0: 0.3 }]], sc: t1 + 0.1, noteT: W_('y12b', 'shootout'), tags: [tg('y12', 'bayerns', "BAYERN'S HOME STADIUM", WHT, INK), [t1 + 0.1, "DROGBA 88'"], tg('y12b', 'arjen', 'ROBBEN MISSES A PENALTY', RED, WHT)] }); fx('whoosh', t1); }
YEAR('y13', 2013, { vis: [[null, 'ph', 'y13bayern', { fy0: 0.35 }], [W_('y13', 'eighty') - 0.15, 'ph', 'y13robben', { fy0: 0.3 }]], sc: W_('y13', 'wins'), tags: [tg('y13', 'eighty', "ROBBEN 89'"), tg('y13', 'lost', 'AFTER LOSING 2010 & 2012', WHT, INK)] });
{ const t0 = ST('y14'), tr = W_('y14', 'remember') - 0.15, kh = W_('y14', 'ramos') + 0.05, t1 = W_('y14', 'then') - 0.15;
  PLAY(P_ramos, tr, t1, [[tr, 1.0], [kh, 1.75], [t1, 1.75 + (t1 - kh)]], { replay: true, cam: { a: -0.5, d: 0.75, f: 1.1 }, bug: pt => ['RMA', pt > 2.17 ? 1 : 0, 1, 'ATM', "90+3'"], over: t => { const k = seg(t, W_('y14', 'ninety') - 0.1, W_('y14', 'ninety') + 0.15); if (k > 0) matchClock(W - 270, 290, k, '92:48', '#ffcf4a'); } });
  if (t0 < tr - 0.1) S(t0, t => { stadBG(stadLis, (t - t0) * 0.05, -1.2, 8); bigText(W / 2, H / 2, '2014', seg(t, t0, t0 + 0.25), 220, GOLD, -4); });
  YEAR('y14', 2014, { t0: t1, vis: [[t1, 'ph', 'y14ramos', { fy0: 0.3 }], [W_('y14', 'la') - 0.15, 'ph', 'y14team', { fy0: 0.35 }]], sc: t1 + 0.2, tags: [[t1 + 0.1, 'RAMOS · 92:48'], tg('y14', 'gareth', 'BALE · MARCELO · RONALDO', WHT, INK), tg('y14', 'la', 'LA DÉCIMA', GOLD, INK)] }); }
YEAR('y15', 2015, { vis: [[null, 'ph', 'y15team', { fy0: 0.4 }], [W_('y15', 'messi') - 0.15, 'ph', 'y15msn', { fy0: 0.35 }]], sc: W_('y15', 'second'), tags: [tg('y15', 'hundred', 'MSN · 122 GOALS'), tg('y15', 'second', 'SECOND TREBLE', '#a50044', WHT)] });
TABLE('k4', [['RMA', 10, 'real'], ['MIL', 7, 'milan'], ['BAY', 5, 'bayern'], ['LIV', 5, 'liverpool'], ['FCB', 5, 'barcelona']], 'AFTER 60 FINALS');

// ================= PART 7 =================
PART('c7', 7, 'THE NEW KINGS', '2016 – 2026', 'y17ronaldo');
YEAR('y16', 2016, { vis: [[null, 'ph', 'y16ronaldo', { fy0: 0.3 }]], sc: W_('y16', 'winning'), tags: [tg('y16', 'winning', 'RONALDO · WINNING PENALTY')] });
YEAR('y17', 2017, { t0: W_('y16', 'twenty', 1) - 0.12, vis: [[null, 'ph', 'y17ronaldo', { fy0: 0.3 }]], sc: W_('y16', 'twice'), tags: [tg('y16', 'twice', 'RONALDO · 2 GOALS'), tg('y16', 'first', 'FIRST TO RETAIN THE CL', WHT, INK)] });
{ const t0 = ST('y18'), tb = W_('y18', 'gareth') - 0.15, kb = W_('y18b', 'bicycle') + 0.1, t1 = ST('y18c');
  YEAR('y18', 2018, { vis: [[null, 'ph', 'y18karius', { fy0: 0.35 }]], tags: [tg('y18', 'one', "1–1 AFTER 55'", WHT, INK)] });
  PLAY(P_bale, tb, t1, [[tb, 0.0], [W_('y18', 'three') - 0.1, 0.5], [kb, 1.6], [t1, 1.6 + (t1 - kb)]], { bug: pt => ['RMA', pt > 1.95 ? 2 : 1, 1, 'LIV', "64'"] });
  YEAR('y18c', 2018, { t0: t1, tp: t0, quiet: true, vis: [[t1, 'ph', 'y18bale', { fy0: 0.3 }]], sc: W_('y18c', 'three'), tags: [tg('y18', 'one', "1–1 AFTER 55'", WHT, INK), [t1 + 0.1, "BALE · 64' · BICYCLE KICK"], tg('y18c', 'three', '3 IN A ROW', GOLD, INK, 1)] }); fx('whoosh', t1); }
YEAR('y19', 2019, { vis: [[null, 'ph', 'y19henderson', { fy0: 0.35 }]], sc: W_('y19', 'tottenham'), tags: [tg('y19', 'second', "SALAH PENALTY · 2'"), [WE('y19', 'minute') + 0.1, "ORIGI 87'", WHT, INK]] });
YEAR('y20', 2020, { vis: [[null, 'ph', 'y20neuer', { fy0: 0.35 }]], sc: W_('y20', 'beats'), tags: [tg('y20', 'august', 'AUGUST · NO FANS', WHT, INK), tg('y20', 'kingsley', 'COMAN · BORN IN PARIS')] });
YEAR('y21', 2021, { vis: [[null, 'ph', 'y21havertz', { fy0: 0.35 }], [W_('y21', 'chelsea') - 0.15, 'ph', 'y21team', { fy0: 0.35 }]], sc: W_('y21', 'chelsea'), tags: [tg('y21', 'kai', "HAVERTZ 42'")] });
YEAR('y22', 2022, { vis: [[null, 'ph', 'y22courtois', { fy0: 0.35 }]], sc: W_('y22', 'vin'), tags: [tg('y22', 'nine', 'COURTOIS · 9 SAVES'), tg('y22', 'vinicius', "VINÍCIUS 59'", WHT, INK)] });
YEAR('y23', 2023, { vis: [[null, 'ph', 'y23city', { fy0: 0.35 }]], sc: W_('y23', 'manchester'), tags: [tg('y23', 'rodri', "RODRI 68'"), tg('y23', 'treble', 'THE TREBLE', '#6cabdd', INK)] });
YEAR('y24', 2024, { vis: [[null, 'ph', 'y24vini', { fy0: 0.35 }]], sc: W_('y24', 'real'), tags: [tg('y24', 'dani', "CARVAJAL 74'", WHT, INK), tg('y24', 'vinicius', "VINÍCIUS 83'")] });
{ const t0 = ST('y25'), ta = W_('y25', 'achraf') - 0.2;
  YEAR('y25', 2025, { vis: [[null, 'ph', 'y25doue', { fy0: 0.3 }]] });
  const G = [[W_('y25', 'achraf'), 'HAKIMI', "12'"], [W_('y25', 'desire'), 'DOUÉ', "20'"], [W_('y25', 'doue', 1), 'DOUÉ', "63'"], [W_('y25', 'khvicha'), 'KVARATSKHELIA', "73'"], [W_('y25', 'senny'), 'MAYULU', "86'"]];
  S(ta, t => fiveNil(t, ta, G)); fx('whoosh', ta); G.forEach(g => fx('net', g[0])); fx('stamp', W_('y25', 'biggest')); }
{ const t0 = ST('y26'), t1 = ST('y26b'), tgb = W_('y26b', 'and') - 0.1, kg = W_('y26c', 'over') - 0.3, t3 = W_('y26c', 'paris') - 0.15;
  YEAR('y26', 2026, { vis: [[null, 'ph', 'y26vitinha', { fy0: 0.3 }]], sc: W_('y26', 'penalties'), noteT: 1e9, tags: [tg('y26', 'kai', "HAVERTZ 6'", '#ef0107', WHT), tg('y26', 'ousmane', "DEMBÉLÉ · PENALTY 65'")] });
  S(t1, t => { photoBG('y26vitinha', t, 0.75, 28); const u = t - t1; ribbon(W / 2, 140, 'PENALTY SHOOT-OUT', seg(u, 0, 0.25), GOLD, INK, 70, -2);
    const ev = [[W_('y26b', 'eze'), 'EZE MISSES', RED, WHT], [W_('y26b', 'lucas'), 'BERALDO SCORES · PSG 4–3', '#2fa36b', WHT]];
    tag(W / 2, 330, '1–1 AFTER EXTRA TIME', seg(u, 0.05, 0.3), WHT, INK, 60, 2); ev.forEach(([tt, s, bg, fg], i) => tag(W / 2, 560 + i * 200, s, seg(t, tt - 0.1, tt + 0.15), bg, fg, 84, i % 2 ? 2 : -2)); }); fx('whoosh', t1);
  PLAY(P_gabriel, tgb, t3, [[tgb, 1.3 - (kg - tgb)], [kg, 1.3], [t3, 1.3 + (t3 - kg)]], { bug: () => ['PSG', 4, 3, 'ARS', 'PENS'] });
  YEAR('y26c', 2026, { t0: t3, tp: t0, vis: [[t3, 'ph', 'y26vitinha', { fy0: 0.3 }]], sc: t3, noteT: t3, tags: [tg('y26', 'kai', "HAVERTZ 6'", '#ef0107', WHT), tg('y26', 'ousmane', "DEMBÉLÉ · PENALTY 65'"), [t3 + 0.2, 'CHAMPIONS AGAIN', GOLD, INK]], over: t => confLoop(t, 60, ['#1d2a52', '#e30613', '#ffffff', GOLD]) }); }

// ================= ENDING =================
TABLE('o0', [['RMA', 15, 'real'], ['MIL', 7, 'milan'], ['BAY', 6, 'bayern'], ['LIV', 6, 'liverpool'], ['FCB', 5, 'barcelona']], '71 FINALS · ALL-TIME TITLES');
{ const t0 = ST('o1'); S(t0, t => { photoBG('y05gerrard', t, 0.75, 24); const keys = ['y05dudek', 'y99solskjaer', 'y14ramos'], caps = ['ISTANBUL 2005', 'CAMP NOU 1999', 'LISBON 2014'], ws = ['istanbul', 'ninety', 'lisbon'];
    keys.forEach((k, i) => { const x = 360 + i * 600, tw = i ? W_('o1', ws[i]) - 0.15 : Math.min(t0 + 0.2, W_('o1', ws[i]) - 0.15), kk = seg(t, tw, tw + 0.35); if (kk <= 0) return; ctx.save(); ctx.translate(x, 470); ctx.rotate((i % 2 ? 3 : -3) * D2R); const s = eBack(kk); ctx.scale(s, s);
      ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.fillRect(-245, -215, 510, 450); ctx.fillStyle = '#f7f4ec'; ctx.fillRect(-260, -230, 520, 460); ctx.save(); ctx.beginPath(); ctx.rect(-245, -215, 490, 380); ctx.clip(); coverDraw(ctx, PHI[k], 0, -25, 490, 380, 1.05, 0.5, 0.35); ctx.restore();
      ctx.fillStyle = INK; ctx.font = 'italic 900 38px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(caps[i], 0, 198); ctx.restore(); });
    ribbon(W / 2, 110, 'THE GREATEST FINAL EVER?', seg(t, t0, t0 + 0.3), GOLD, INK, 76, -3);
    const kc = seg(t, W_('o1', 'comments') - 0.2, W_('o1', 'comments') + 0.1); if (kc > 0) tag(W / 2 - 330, 950, 'TELL US IN THE COMMENTS ↓', kc, WHT, INK, 44, -2);
    const ks = seg(t, W_('o1', 'subscribe') - 0.2, W_('o1', 'subscribe') + 0.1); if (ks > 0) { const sub = t > W_('o1', 'subscribe') + 0.7, pr = t > W_('o1', 'subscribe') + 0.6 && t < W_('o1', 'subscribe') + 0.8 ? 0.92 : 1; ctx.save(); ctx.translate(W / 2 + 400, 950); ctx.scale(eBack(ks) * pr, eBack(ks) * pr);
      ctx.fillStyle = sub ? '#606060' : '#e62117'; ctx.strokeStyle = INK; ctx.lineWidth = 7; rrect(-230, -55, 460, 110, 22); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.font = '900 52px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(sub ? 'SUBSCRIBED ✓' : 'SUBSCRIBE', 0, 4); ctx.restore(); } });
  ['istanbul', 'ninety', 'lisbon'].forEach(w => fx('whoosh', W_('o1', w))); fx('click', W_('o1', 'subscribe') + 0.7); }
const DUR = LE('o1') + 2.2;
// chapters for the YouTube description
CH.push([0, 'Ramos 92:48'], [ST('c1'), '1956–1966 The white dynasty'], [ST('c2'), '1967–1976 Total football'], [ST('c3'), '1977–1984 England rules Europe'], [ST('c4'), '1985–1992 Tragedy and miracles'], [ST('c5'), '1993–2004 The Champions League'], [ST('c6'), '2005–2015 The golden age'], [ST('c7'), '2016–2026 The new kings'], [ST('o0'), 'All-time titles']);

SC.sort((a, b) => a.t0 - b.t0);
function burst(t, t0, cols, seed) { const u = t - t0; if (u < 0 || u > 2.6) return; const R = rng(seed * 3 + 1); ctx.save(); ctx.beginPath(); ctx.rect(0, 0, PX - 90, H); ctx.clip(); ctx.globalAlpha = 1 - seg(u, 1.8, 2.6);
  for (let i = 0; i < 70; i++) { const side = i % 2 ? 1 : -1, vx = 250 + R() * 650, vy = 800 + R() * 650, x = side < 0 ? -20 + vx * u * 0.6 : PX - 70 - vx * u * 0.6, y = H + 20 - vy * u + 700 * u * u, r = u * (5 + R() * 8) + R() * 6; if (y > H + 30 && u > 0.2) continue;
    ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.fillStyle = cols[i % 3]; ctx.fillRect(-9, -5, 18, 10 * Math.abs(Math.cos(r * 1.3)) + 1); ctx.restore(); } ctx.restore(); }
let GRAIN = null; function grainTiles() { GRAIN = []; for (let k = 0; k < 4; k++) { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'), im = g.createImageData(256, 256), R = rng(77 + k);
  for (let i = 0; i < 256 * 256; i++) { const v = 128 + (R() - 0.5) * 170; im.data[i * 4] = im.data[i * 4 + 1] = im.data[i * 4 + 2] = v; im.data[i * 4 + 3] = 255; } g.putImageData(im, 0, 0); GRAIN.push(c); } }
let OLDY = 0; // set by yearScene for the film-grain pass
function postFX(t, cutT) {
  // floating dust in the light
  const R = rng(5); ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 26; i++) { const sp = 8 + R() * 18, x = (R() * W + t * sp * (R() < 0.5 ? 1 : -0.6)) % (W + 40), y = (R() * H - t * sp * 0.7 % (H + 40) + H + 40) % (H + 40), r = 1.5 + R() * 3.5, a = 0.05 + 0.08 * (0.5 + 0.5 * Math.sin(t * (0.5 + R()) + i));
    const g = ctx.createRadialGradient(x, y, 0, x, y, r * 3); g.addColorStop(0, `rgba(255,240,210,${a})`); g.addColorStop(1, 'rgba(255,240,210,0)'); ctx.fillStyle = g; ctx.fillRect(x - r * 3, y - r * 3, r * 6, r * 6); } ctx.restore();
  // film grain for the early decades
  if (OLDY && OLDY < 1980) { if (!GRAIN) grainTiles(); const tile = GRAIN[Math.floor(t * 24) % 4], ox = Math.floor(t * 997) % 256, oy = Math.floor(t * 613) % 256; ctx.save(); ctx.globalAlpha = OLDY < 1970 ? 0.11 : 0.07; ctx.globalCompositeOperation = 'overlay'; for (let x = -ox; x < W; x += 256) for (let y = -oy; y < H; y += 256) ctx.drawImage(tile, x, y); ctx.restore(); }
  // soft vignette
  const v = ctx.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, W * 0.72); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.32)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  // warm light leak after each cut
  const lk = t - cutT; if (lk >= 0 && lk < 0.7) { const a = 0.32 * (1 - lk / 0.7), x = W * (0.15 + 0.7 * ((cutT * 7.3) % 1)); const g = ctx.createRadialGradient(x, -80, 20, x, -80, 900); g.addColorStop(0, `rgba(255,190,110,${a})`); g.addColorStop(1, 'rgba(255,190,110,0)'); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); }
}
function renderAt(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; CAMX = null; OLDY = 0;
  let hk = 0, fl = 0; for (const [ht, hs] of HITS) { const u = t - ht; if (u >= 0 && u < 0.4) { hk = Math.max(hk, hs * (1 - u / 0.4)); fl = Math.max(fl, hs * (1 - u / 0.15)); } }
  let i = SC.length - 1; while (i > 0 && SC[i].t0 > t) i--;
  if (hk > 0) { const a = 16 * hk * hk; ctx.setTransform(1.02, 0, 0, 1.02, -W * 0.01 + Math.sin(t * 91) * a, -H * 0.01 + Math.cos(t * 77) * a); }
  SC[i].fn(t); CAMX = null; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none';
  postFX(t, SC[i].t0);
  if (fl > 0) { ctx.fillStyle = `rgba(255,255,255,${0.32 * fl})`; ctx.fillRect(0, 0, W, H); }
  const cut = t - SC[i].t0; if (cut >= 0 && cut < 0.1 && i > 0) { ctx.fillStyle = `rgba(255,255,255,${0.25 * (1 - cut / 0.1)})`; ctx.fillRect(0, 0, W, H); }
  if (t > DUR - 1.2) { ctx.fillStyle = `rgba(0,0,0,${seg(t, DUR - 1.2, DUR)})`; ctx.fillRect(0, 0, W, H); }
}

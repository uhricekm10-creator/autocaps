// ===== timeline: every scene anchored to the voice-over =====
const SC = [], SFX = []; function S(t0, fn) { SC.push({ t0, fn }); }
function pmap(t, K) { if (t <= K[0][0]) return K[0][1] + (t - K[0][0]); for (let i = 0; i < K.length - 1; i++) { const a = K[i], b = K[i + 1]; if (t <= b[0]) return lerp(a[1], b[1], (t - a[0]) / (b[0] - a[0])); } const e = K[K.length - 1]; return e[1] + (t - e[0]); }
function vinv(p, K) { if (p <= K[0][1]) return K[0][0] + (p - K[0][1]); for (let i = 0; i < K.length - 1; i++) { const a = K[i], b = K[i + 1]; if (p <= b[1]) return lerp(a[0], b[0], (p - a[1]) / (b[1] - a[1])); } const e = K[K.length - 1]; return e[0] + (p - e[1]); }
const PLOG = []; function PLAY(fn, t0, t1, K, o = {}) {
  K = K.slice(); let tS = t0;
  const tB = Math.min(vinv(-0.12, K), t1 - 0.5);
  if (pmap(t0, K) < -0.35 && o.pre && tB - t0 > 0.9) { tS = tB; const [mn, stad] = o.pre, b0 = o.bug ? o.bug(0) : null, ta = t0;
    S(ta, t => clockBridge(t, ta, stad, mn, b0)); }
  else if (pmap(t0, K) < 0) K = [[t0, 0], ...K.filter(k => k[0] > t0 + 0.05)];
  if (fn.dur && pmap(t1, K) > fn.dur + 0.2 && K[K.length - 1][1] < fn.dur - 0.1) K.push([t1, fn.dur]);
  PLOG.push([fn.name || 'anon', +tS.toFixed(2), +t1.toFixed(2), +pmap(tS, K).toFixed(2), +pmap(t1, K).toFixed(2), +(fn.dur || 0)]);
  S(tS, t => { const pt = pmap(t, K); CAMX = o.cam || null; fn(pt); CAMX = null; if (o.bug) { const b = o.bug(pt); if (b) scoreBug(t, 1, ...b); } if (o.replay) replayBug(t, seg(t, tS, tS + 0.15)); if (o.over) o.over(t, pt); });
  for (const [ty, pe] of fn.ev || []) { const vt = vinv(pe, K); if (vt >= tS && vt < t1) SFX.push([o.replay ? 'r' + ty : ty, vt]); }
}

const A_ = name => window[name];
const STEP = (t, a, b) => t < a ? 0 : t < b ? 1 : 2;
const CH = []; // chapter ranges for the rank chip
const fx = (ty, t) => SFX.push([ty, t]);

// ================= HOOK =================
S(0, t => { sadWalkers(t, t, ataF, [LV5(GERRARD), LV5(CARRA), LV5(HYYPIA), LV5(ALONSO), LV5(RIISE)]); ctx.fillStyle = 'rgba(8,10,26,0.25)'; ctx.fillRect(0, 0, W, H);
  ribbon(W / 2, 200, 'THEY WERE LOSING.', seg(t, 0.4, 0.7), '#ffffff', INK, 90, -3); ribbon(W / 2, 360, 'BY EVERYTHING.', seg(t, WD('h0', 'everything') - 0.1, WD('h0', 'everything') + 0.2), '#e23b2e', '#fff', 80, -3); });
const h1a = LT('h1'), h1b = WD('h1', '4–0') - 0.15, h1c = WD('h1', '1–0') - 0.15;
S(h1a, t => { sadWalkers(t, t - h1a + 3, ataF, [LV5(GERRARD), LV5(CARRA), LV5(HYYPIA), LV5(ALONSO), LV5(RIISE)], { f: 1300 }); scoreboardLED(W / 2, 360, seg(t, h1a, h1a + 0.3), [['MILAN', 3], ['LIVERPOOL', 0]], 'HALF-TIME'); });
S(h1b, t => { blurBG(camp17F, t, -1.8, 0.5); aggBoard(t, h1b, { title: 'FIRST LEG', rows: [['PARIS', 'PSG', 4, 0, 'BARÇA']], agg: ['4 GOALS DOWN', seg(t, h1b + 0.5, h1b + 0.8)] }); });
S(h1c, t => { blurBG(camp99F, t, -1.5, 0.45); ribbonTrophy(W / 2 - 320, 900, 2.1, ['#7c1631', '#c4c8ce'], seg(t, WD('h1', 'ribbons') - 0.3, WD('h1', 'ribbons') + 0.5), 0.4); matchClock(W / 2 + 380, 420, seg(t, h1c, h1c + 0.3), "90:00", '#ffcf4a');
  tag(W / 2 + 380, 640, 'BAYERN 1–0 MAN UTD', seg(t, h1c + 0.3, h1c + 0.6), '#7c1631', '#fff', 54, -3); });
const h2a = LT('h2'), h2t = WD('h2', 'these') - 0.1;
[['p18', 0], ['p14', 1], ['p5', 2], ['m21', 3]].forEach(([k, i]) => { const a = h2a + i * (h2t - h2a) / 4; S(a, t => { photoCard(t, a, a + 1.2, k, { z0: 1.12, z1: 1.2, rot: i % 2 ? 2 : -2 }); flash(t, a, 0.12); }); fx('whoosh', a); });
S(h2t, t => titleCard(t, h2t)); fx('boom', h2t + 0.3);

// ================= #4 LIVERPOOL 4–0 BARCELONA =================
{ const t0 = LT('a0') - 1.2; S(t0, t => chapterCard(t, t0, { num: 4, a: 'LIVERPOOL', b: 'BARCELONA', colA: ['#c8102e', '#fff'], colB: ['#1d3f9a', '#fff'], comp: 'CHAMPIONS LEAGUE SEMI-FINAL', date: '7 MAY 2019 · ANFIELD', story: 'FIRST LEG: 3–0 TO BARÇA', bg: (t, u) => stadBG(anfF, u, -2.2) })); fx('stinger', t0); }
{ const t0 = LT('a0b') - 0.2; S(t0, t => { blurBG(campF, t, -1.8, 0.5); aggBoard(t, t0, { title: '2018 QUARTER-FINAL', rows: [['FIRST LEG', 'BARÇA', 4, 1, 'ROMA'], ['SECOND LEG', 'ROMA', 3, 0, 'BARÇA', seg(t, t0 + 1.2, t0 + 1.5)]], agg: ['BARÇA OUT ON AWAY GOALS', seg(t, WD('a0b', 'roma'), WD('a0b', 'roma') + 0.3)] });
  if (t > WD('a0b', 'never') - 0.2) { ctx.fillStyle = `rgba(8,10,22,${0.6 * seg(t, WD('a0b', 'never') - 0.2, WD('a0b', 'never'))})`; ctx.fillRect(0, 0, W, H); ribbon(W / 2, H / 2, '“NEVER AGAIN.”', seg(t, WD('a0b', 'never') - 0.1, WD('a0b', 'never') + 0.2), '#ffd23f', INK, 120, -4); } }); }
{ const t0 = LT('a1') - 0.3; S(t0, t => { photoCard(t, t0, LT('a2') - 0.3, 'p0', { cap: 'CAMP NOU · 1 MAY 2019', sub: 'SEMI-FINAL, FIRST LEG', capCol: '#1d3f9a', fx0: 0.5, fy0: 0.35 });
  const k = seg(t, WD('a1', '3–0'), WD('a1', '3–0') + 0.3); if (k > 0) tag(W - 330, 150, 'BARÇA 3–0 LIV', k, '#1d3f9a', '#fff', 56, -4); }); }
// Suárez (old shot3: hit 11.76) – keep the ex-Liverpool tag
{ const t0 = LT('a2') - 0.3, hit = WD('a2', 'scored') + 0.1; PLAY(A_shot3, t0, LT('a3') - 0.2, [[t0, 10.85], [hit, 11.76]], { cam: { f: 1.0 } }); }
// Messi: tap-in (14.48) then the free kick (16.25), then the photo
{ const t0 = LT('a3') - 0.2, tap = WD('a3', 'twice') + 0.1; PLAY(A_shot4, t0, WD('a3', 'second') - 0.4, [[t0, 13.35], [tap, 14.48], [tap + 1, 15.3]], { cam: { f: 1.0 } });
  const t1 = WD('a3', 'second') - 0.4, kick = WD('a3', 'corner') - 0.6; PLAY(A_shot4, t1, WD('a3', '600th') - 0.3, [[t1, 15.45], [kick, 16.25]], { cam: { f: 1.05 } });
  const t2 = WD('a3', '600th') - 0.3; S(t2, t => { photoCard(t, t2, LE('a3') + 0.6, 'p2', { fx0: 0.4, fy0: 0.4, z1: 1.2 }); const k = seg(t, t2 + 0.3, t2 + 0.6); if (k > 0) tag(W - 360, 200, '600 GOALS FOR BARÇA', k, '#ffd23f', INK, 54, -5); }); }
{ const t0 = LT('a3b') - 0.1, kick = WD('a3b', 'missed') + 0.1; PLAY(P_dembele, t0, LT('a4') - 0.2, [[t0, 2.25 - (kick - t0)], [kick, 2.25], [kick + 1.8, 4.05], [kick + 3.6, 4.5]], { bug: () => ['BAR', 3, 0, 'LIV', "90+5'"],
  over: (t) => { if (t > WD('a3b', 'nobody') - 0.15) { ctx.fillStyle = `rgba(8,10,22,${0.55 * seg(t, WD('a3b', 'nobody') - 0.15, WD('a3b', 'nobody') + 0.1)})`; ctx.fillRect(0, 0, W, H); ribbon(W / 2, H / 2, 'NOBODY THOUGHT IT MATTERED', seg(t, WD('a3b', 'nobody') - 0.1, WD('a3b', 'nobody') + 0.2), '#ffffff', INK, 80, -3); } } }); }
{ const t0 = LT('a4') - 0.2; S(t0, t => { cardsScene(t, t0, [{ look: LIVP(SALAH), name: 'SALAH', sub: 'HEAD INJURY', in: WD('a4', 'salah') - 0.2, out: WD('a4', 'head') + 0.1 }, { look: LIVP(FIRMINO), name: 'FIRMINO', sub: 'GROIN INJURY', in: WD('a4', 'firmino') - 0.2, out: WD('a4', 'groin') + 0.1 }]);
  ribbon(W / 2, 110, 'SECOND LEG · ANFIELD', seg(t, t0 + 0.6, t0 + 0.9), '#ffffff', INK, 54, -2); const kw = seg(t, t0 + 0.1, t0 + 0.4) * (1 - seg(t, WD('a4', 'salah') - 0.5, WD('a4', 'salah') - 0.25)); if (kw > 0) ribbon(W / 2, H / 2, 'IT GOT WORSE…', kw, '#141418', '#fff', 110, -3); }); fx('stamp', WD('a4', 'head') + 0.1); fx('stamp', WD('a4', 'groin') + 0.1); }
{ const t0 = LT('a5') - 0.2; S(t0, t => salahTee(t, t0)); }
{ const t0 = LT('a5b') - 0.2; S(t0, t => quoteCard(t, t0, { bg: t => photoBG('p1', t, 0.55), look: LIVP(KLOPP, 'klopp'), name: 'JÜRGEN KLOPP', role: 'BEFORE THE SECOND LEG', col: '#c8102e', text: "If we fail, let's fail in the most beautiful way.", words: ['a5b', 'if'], talk: [WD('a5b', 'if'), LE('a5b')] })); }
// Origi 7' (old shot8: tap 31.0) live, then a slow replay from another angle
{ const t0 = LT('a6') - 0.2, tap = WD('a6', 'taps') + 0.1, t1 = tap + 1.6, ts = WD('a6', 'jordan') - 0.3;
  S(t0, t => minutesLater(t, t0, "7'", 'SECOND LEG · ANFIELD', ['LIV', 0, 0, 'BAR', "7'", 'AGG 0–3']));
  PLAY(A_shot8, ts, t1, [[ts, 29.95], [WD('a6', 'shot'), 30.48], [WD('a6', 'saved') + 0.05, 30.64], [tap, 31.0]], { cam: { f: 1.0 } });
  PLAY(A_shot8, t1, LT('a6b') - 0.2, [[t1, 29.95], [LT('a6b') - 0.2, 31.3]], { cam: { a: 0.55, d: 0.8, f: 1.25 }, replay: true }); }
{ const t0 = LT('a6b') - 0.2, sv = WD('a6b', 'saves') + 0.05; PLAY(P_alisson, t0, LT('a7') - 0.2, [[t0, 1.62 - (sv - t0)], [sv, 1.62], [sv + 2.5, 3.0]], { bug: () => ['LIV', 1, 0, 'BAR', "33'", 'AGG 1–3'] }); }
{ const t0 = LT('a7') - 0.2; S(t0, t => subScene(t, t0, anfF, -2.0, [[26, 5, Math.min(WD('a7', 'robertson'), t0 + 0.4), 'ROBERTSON', 'WIJNALDUM']], 'HALF-TIME', 'LIV 1–0 BAR · AGG 1–3', '#c8102e')); fx('whoosh', WD('a7', 'robertson')); }
// Wijnaldum 54' (old shot10: cross 37.2, hit 37.62): Trent's run on "Trent Alexander-Arnold", the goal shot from the replay angle, synced to "crosses" / "smashes"
const RCAM = { a: -0.35, d: 0.85, f: 1.2 };
{ const t0 = LT('a8') - 0.2, cr = WD('a8', 'crosses') + 0.35, hit = WD('a8', 'smashes') + 0.05, ts = cr - 0.45, t1 = LT('a9') - 0.2;
  S(t0, t => trentRun(t, t0, ts));
  PLAY(A_shot10, ts, t1, [[ts, 37.0], [cr, 37.2], [hit, 37.62], [hit + 0.5, 37.95], [t1, 38.38]], { cam: RCAM }); }
{ const t0 = LT('a9') - 0.2, cr = WD('a9', 'shaqiri') + 0.1, hit = WD('a9', 'heads') + 0.0, ts = cr - 0.35, t1 = WD('a9', '3–0') - 0.2;
  S(t0, t => minutesLater(t, t0, "56'", 'TWO MINUTES LATER', ['LIV', 2, 0, 'BAR', "56'", 'AGG 2–3']));
  PLAY(A_shot10, ts, t1, [[ts, 38.4], [cr, 38.52], [hit, 38.9], [hit + 0.4, 39.25], [t1, 39.25 + (t1 - hit - 0.4)]], { cam: RCAM });
  S(t1, t => { photoCard(t, t1, LT('a10') - 0.5, 'p3', { fx0: 0.45, fy0: 0.4 }); const k = seg(t, WD('a9', '3–3') - 0.1, WD('a9', '3–3') + 0.2); if (k > 0) tag(W - 330, 150, '3–3 ON AGGREGATE', k, '#ffd23f', INK, 54, -4); }); fx('stamp', WD('a9', '3–3')); }
// the corner: old shots 11–13 (40.4 → hit 49.75)
{ const t0 = LT('a10') - 0.5, kick = WD('a10', 'takes') + 0.05, hit = WD('a11', 'origi') + 0.1;
  const K = [[t0, 41.3], [WD('a10', 'trent') - 0.15, 45.4], [WD('a10', 'walks'), 45.7], [WD('a10', 'turns'), 47.1], [WD('a10', 'back'), 47.75], [kick, 48.4], [WD('a11', 'ready'), 49.2], [hit, 49.75], [hit + 0.75, 50.1]];
  const t1 = vinv(45.4, K), t2 = vinv(49.6, K);
  PLAY(A_shot11, t0, t1, K); PLAY(A_shot12, t1, t2, K); PLAY(A_shot13, t2, hit + 1.6, K);
  const t3 = hit + 1.6; S(t3, t => photoCard(t, t3, LT('a11b') + 0.3, 'p5', { fx0: 0.5, fy0: 0.35, z1: 1.18 })); }
{ const t0 = LT('a11b') - 0.2; S(t0, t => { photoCard(t, t0, LE('a11b') + 0.5, 'p6', { fx0: 0.55, fy0: 0.3 }); lowerThird(t, t0 + 0.3, WD('a11b', 'klopp') - 0.1, 'TRENT ALEXANDER-ARNOLD', 'AGE 20', '#c8102e');
  const k = seg(t, WD('a11b', 'mentality') - 0.1, WD('a11b', 'mentality') + 0.2); if (k > 0) { ribbon(W / 2, H - 200, '“MENTALITY GIANTS”', k, '#ffd23f', INK, 90, -3); } }); }
{ const t0 = LT('a12') - 0.2, t1 = WD('a12', 'three') - 0.15; S(t0, t => photoCard(t, t0, t1 + 0.3, 'p4', { fy0: 0.3, fy1: 0.5, cap: "YOU'LL NEVER WALK ALONE", sub: 'ANFIELD · 7 MAY 2019' }));
  S(t1, t => { redBG(t); const u = t - t1; bigEars(560, 900, 2.3, 0.5 + 0.5 * Math.sin(t * 5)); redConfetti(t, t1);
    ribbon(1250, 380, 'CHAMPIONS OF EUROPE', seg(u, 0.2, 0.5), '#ffd23f', INK, 70, -3); ribbon(1250, 560, 'FINAL · MADRID', seg(u, 0.5, 0.8), '#ffffff', INK, 56, -3); ribbon(1250, 720, 'LIVERPOOL 2–0 TOTTENHAM', seg(u, 0.8, 1.1), '#c8102e', '#fff', 56, -3); }); fx('boom', t1); CH.push([LT('a0b') - 0.2, LT('b0') - 1.2, 4, 'LIVERPOOL 4–0 BARÇA']); }

// ================= #3 BARCELONA 6–1 PSG =================
{ const t0 = LT('b0') - 1.2; S(t0, t => chapterCard(t, t0, { num: 3, a: 'BARCELONA', b: 'PARIS SAINT-GERMAIN', colA: ['#a50044', '#fff'], colB: ['#1d2440', '#fff'], comp: 'CHAMPIONS LEAGUE ROUND OF 16', date: '8 MARCH 2017 · CAMP NOU', story: 'FIRST LEG: 4–0 TO PSG', bg: (t, u) => stadBG(camp17F, u, -2.0) })); fx('stinger', t0); }
{ const t0 = LT('b1') - 0.2; S(t0, t => photoCard(t, t0, LT('b1b') - 0.1, 'p7', { cap: 'PARIS SAINT-GERMAIN', sub: 'FIRST LEG · 14 FEBRUARY 2017', capCol: '#1d2440', fy0: 0.3 })); }
{ const t0 = LT('b1b') - 0.1; S(t0, t => { blurBG(camp17F, t, -1.8, 0.5); aggBoard(t, t0, { title: 'FIRST LEG · PARIS', rows: [['FULL TIME', 'PSG', 4, 0, 'BARÇA']], agg: ['DI MARÍA 2 · DRAXLER · CAVANI', seg(t, WD('b1b', 'twice') - 0.2, WD('b1b', 'twice') + 0.1)], aggCol: '#1d2440' });
  const k = seg(t, WD('b1b', 'end') - 0.3, WD('b1b', 'end')); if (k > 0) ribbon(W / 2, 960, 'THE END OF AN ERA?', k, '#ffd23f', INK, 64, -3); }); }
{ const t0 = LT('b2') - 0.2; S(t0, t => statCard(t, t0, '0', 'TEAMS HAD EVER COME BACK', 'FROM 4–0 DOWN IN THE CHAMPIONS LEAGUE', t => blurBG(camp17F, t, -1.4, 0.55))); fx('boom', t0 + 0.1); }
{ const t0 = LT('b2b') - 0.2; S(t0, t => quoteCard(t, t0, { bg: t => photoBG('p8', t, 0.55), look: LIVP(LUISENRIQUE, 'klopp'), name: 'LUIS ENRIQUE', role: 'BARÇA COACH', col: '#a50044', text: 'If they can score four against us, we can score six.', words: ['b2b', 'if'], talk: [WD('b2b', 'if'), LE('b2b')] })); }
const bugP = (sa, sb, min, agg) => () => ['BAR', sa, sb, 'PSG', min, agg];
{ const t0 = LT('b3') - 0.2, hit = WD('b3', 'heads') + 0.1; PLAY(P_suarez17, t0, LT('b4') - 0.3, [[t0, 1.62 - (hit - t0)], [hit, 1.62]], { pre: ["3'", camp17F], bug: pt => ['BAR', pt > 1.85 ? 1 : 0, 0, 'PSG', "3'", pt > 1.85 ? 'AGG 1–4' : 'AGG 0–4'] }); }
{ const t0 = LT('b4') - 0.3, tc = WD('b4', 'own') + 0.05; PLAY(P_kurzawa, t0, LT('b5') - 0.3, [[t0, 1.42 - (tc - t0)], [tc, 1.42]], { pre: ["40'", camp17F], cam: { d: 1.35, f: 1.05, oy: 0.45 }, bug:pt => ['BAR', pt > 1.67 ? 2 : 1, 0, 'PSG', "40'", pt > 1.67 ? 'AGG 2–4' : 'AGG 1–4'] }); }
{ const t0 = LT('b5') - 0.3, dn = WD('b5', 'down') + 0.1; PLAY(t => P_fallGen(t, { att: B17(NEYMAR), def: PSG(MEUNIER), gk: TRAPPL(), stad: camp17F }), t0, WD('b5', 'messi') - 0.6, [[t0, 0.95 - (dn - t0)], [dn, 0.95]], { pre: ["48'", camp17F], bug: () => ['BAR', 2, 0, 'PSG', "48'", 'AGG 2–4'] }); fx('whistle', dn + 0.35);
  const t1 = WD('b5', 'messi') - 0.6, kick = WD('b5', 'penalty') + 0.1; PLAY(P_messipen, t1, WD('b5', '3–0') + 0.5, [[t1, 1.3 - (kick - t1)], [kick, 1.3]], { pre: ["50'", camp17F], bug: pt => ['BAR', pt > 1.62 ? 3 : 2, 0, 'PSG', "50'", pt > 1.62 ? 'AGG 3–4' : 'AGG 2–4'] });
  const t2 = WD('b5', '3–0') + 0.5; S(t2, t => photoCard(t, t2, LT('b6') + 0.2, 'p9', { fx0: 0.3, fy0: 0.5 })); }
{ const t0 = LT('b6') - 0.1, hit = WD('b6', 'cavani') + 0.1, t1 = WD('b6', '3–1') + 0.7; PLAY(P_cavani, t0, t1, [[t0, 1.1 - (hit - t0)], [hit, 1.1]], { pre: ["62'", camp17F], cam: { d: 1.35, f: 1.05, oy: 0.45 }, bug:pt => ['BAR', 3, pt > 1.4 ? 1 : 0, 'PSG', "62'", pt > 1.4 ? 'AGG 3–5' : 'AGG 3–4'] });
  S(t1, t => photoCard(t, t1, LT('b7') + 0.2, 'p11', { fx0: 0.4, fy0: 0.3 })); }
{ const t0 = LT('b7') + 0.1; S(t0, t => { blurBG(camp17F, t, -1.2, 0.5); aggBoard(t, t0, { title: 'AWAY GOALS', rows: [['AGGREGATE NOW', 'BARÇA', 3, 5, 'PSG'], ['TO GO THROUGH', 'BARÇA', 6, 5, 'PSG', seg(t, WD('b7', 'three') - 0.2, WD('b7', 'three'))]], agg: ['3 MORE GOALS · 28 MINUTES', seg(t, WD('b7', 'half') - 0.2, WD('b7', 'half') + 0.1)] }); }); }
{ const t0 = LT('b8') - 0.3, t1 = LT('b9') - 0.2; S(t0, t => { const u = t - t0; const c = lookCam(-9 + u * 0.5, 4.5, -15, -0.5, 0.8, 2, 1350, H * 0.52); const ex = [];
    [[-6, 2, NEYMAR], [-1, -3, MESSI], [4, 4, SUAREZ], [1, 8, INIESTA]].forEach(([x, z, w], i) => ex.push(fig(c, [x, 0, z], mixPose(IDLE, i % 2 ? HANDS_HEAD : HANDS_HIPS, 1), Object.assign(B17(w), { dir: 1, expr: 'sad' }), 1.05)));
    ex.push(fig(c, [3, 0, -1], runCyc(t * 6, 0.2), Object.assign(PSG(VERRATTI), { dir: -1, expr: 'smug' }), 1.05)); camp17F(c, t, {}, ex);
    const m = Math.floor(lerp(62, 87, ease(seg(t, t0 + 0.2, t1 - 0.2)))); matchClock(W / 2, 200, seg(u, 0, 0.3), m + ':00', '#ffcf4a'); }); }
{ const t0 = LT('b9') - 0.2, kick = WD('b9', 'curls') + 0.0; PLAY(P_neyfk, t0, LT('b10') - 0.2, [[t0, 1.3 - (kick - t0)], [kick, 1.3]], { pre: ["88'", camp17F], cam: { d: 1.35, f: 1.05, oy: 0.45 }, bug:pt => ['BAR', pt > 2.2 ? 4 : 3, 1, 'PSG', "88'", pt > 2.2 ? 'AGG 4–5' : 'AGG 3–5'] }); }
{ const t0 = LT('b10') - 0.2, dn = WD('b10', 'down') + 0.05; PLAY(P_suarezfall, t0, WD('b10', 'neymar') - 0.9, [[t0, 0.95 - (dn - t0)], [dn, 0.95]], { pre: ["90+1'", camp17F], bug: () => ['BAR', 4, 1, 'PSG', "90+1'", 'AGG 4–5'] });
  const t1 = WD('b10', 'neymar') - 0.9, kick = WD('b10', '5–1') - 0.35; PLAY(P_neypen, t1, LT('b11') - 0.2, [[t1, 1.3 - (kick - t1)], [kick, 1.3]], { bug: pt => ['BAR', pt > 1.62 ? 5 : 4, 1, 'PSG', "90+1'", pt > 1.62 ? 'AGG 5–5' : 'AGG 4–5'] }); }
{ const t0 = LT('b11') - 0.2, chip = WD('b11', 'chips'), hit = LT('b12') + 0.05; PLAY(P_sergi, t0, LT('b12') + 2.2, [[t0, 0.8 - (chip - t0)], [chip, 0.8], [chip + 0.5, 1.3], [hit, 2.05]], { pre: ["90+5'", camp17F], bug: pt => ['BAR', pt > 2.33 ? 6 : 5, 1, 'PSG', "90+5'", pt > 2.33 ? 'AGG 6–5' : 'AGG 5–5'] });
  const t1 = LT('b12') + 2.2; S(t1, t => { photoCard(t, t1, LT('b12b') + 0.3, 'p14', { fx0: 0.5, fy0: 0.3 }); const k = seg(t, WD('b12', 'remontada') - 0.2, WD('b12', 'remontada') + 0.1); if (k > 0) ribbon(W / 2, H - 170, 'LA REMONTADA', k, '#a50044', '#fff', 100, -3); }); }
{ const t0 = LT('b12b') - 0.2; S(t0, t => seismo(t, t0)); fx('rumble', WD('b12b', 'seismograph')); }
{ const t0 = LT('b12c') - 0.2; S(t0, t => factCard(t, t0, { look: B17(NEYMAR), pose: u => mixPose(F_STAND, F_ARMS_UP, 0.5 + 0.5 * Math.sin(u * 2)), expr: 'joy', title: 'NEYMAR · LAST 7 MINUTES', rows: [["88'  FREE KICK  ·  GOAL", WD('b12c', 'scored'), '#ffffff'], ["91'  PENALTY  ·  GOAL", WD('b12c', 'twice'), '#ffffff'], ["95'  ASSIST  ·  SERGI ROBERTO", WD('b12c', 'winner'), '#ffd23f']], bg: t => photoBG('p10', t, 0.55) })); }
{ const t0 = LT('b12d') - 0.2; S(t0, t => { blurBG(camp17F, t, -1.0, 0.55); aggBoard(t, t0, { title: 'QUARTER-FINAL', rows: [['AGGREGATE', 'JUVENTUS', 3, 0, 'BARÇA', seg(t, t0 + 0.4, t0 + 0.7)]], agg: ['BARÇA KNOCKED OUT', seg(t, WD('b12d', 'out') - 0.1, WD('b12d', 'out') + 0.2)] }); }); fx('stamp', WD('b12d', 'out')); CH.push([LT('b1') - 0.2, LT('c0') - 1.2, 3, 'BARÇA 6–1 PSG']); }

// ================= #2 ISTANBUL 2005 =================
{ const t0 = LT('c0') - 1.2; S(t0, t => chapterCard(t, t0, { num: 2, a: 'AC MILAN', b: 'LIVERPOOL', colA: ['#141414', '#fff'], colB: ['#c8102e', '#fff'], comp: 'CHAMPIONS LEAGUE FINAL', date: '25 MAY 2005 · ISTANBUL', story: 'ATATÜRK OLYMPIC STADIUM', bg: (t, u) => stadBG(ataF, u, -2.0) })); fx('stinger', t0); }
{ const t0 = LT('c0b') - 0.2; S(t0, t => factCard(t, t0, { look: LV5(GERRARD), pose: u => mixPose(F_STAND, F_KICK_WIND, 0.5 + 0.5 * Math.sin(u * 1.5)), side: true, expr: 'serious', title: 'LIVERPOOL 2004/05', rows: [['5TH IN THE PREMIER LEAGUE', WD('c0b', 'fifth') - 0.2, '#ffffff'], ["GROUP STAGE: GERRARD 86'", WD('c0b', 'gerrard') - 0.2, '#ffd23f'], ['BEAT OLYMPIACOS 3–1', WD('c0b', 'olympiacos') - 0.2, '#d01a25']], bg: t => blurBG(ataF, t, -1.6, 0.5) })); }
{ const t0 = LT('c1') - 0.2; S(t0, t => { photoCard(t, t0, LE('c1') + 0.3, 'p13', { fy0: 0.35, hgt: H * 0.7, y: H / 2 - 60 });
  [['MALDINI', 'maldini'], ['PIRLO', 'pirlo'], ['KAKÁ', 'kaka'], ['SHEVCHENKO', 'shevchenko']].forEach(([n, w], i) => tag(330 + i * 390, H - 150, n, seg(t, WD('c1', w) - 0.1, WD('c1', w) + 0.15), i % 2 ? '#ffffff' : '#141414', i % 2 ? INK : '#fff', 50, i % 2 ? 3 : -3)); }); }
{ const t0 = LT('c2') - 0.2, hit = WD('c2', 'volleys') + 0.05, t1 = WD('c2', 'still') - 0.2; PLAY(P_maldini, t0, t1, [[t0, 2.05 - (hit - t0)], [hit, 2.05]], { pre: ["1'", ataF], bug: pt => ['MIL', pt > 2.35 ? 1 : 0, 0, 'LIV', "1'"] });
  PLAY(P_maldini, t1, LT('c3') - 0.2, [[t1, 0.9], [LT('c3') - 0.2, 2.6]], { cam: { a: 0.7, d: 0.7, f: 1.3 }, replay: true, over: (t) => lowerThird(t, t1 + 0.3, 1e9, 'FASTEST GOAL', 'IN A CHAMPIONS LEAGUE FINAL', '#e23b2e', 90, 60) }); }
{ const t0 = LT('c3') - 0.2, chip = WD('c3', 'twice') + 0.0; PLAY(P_crespo, t0, WD('c3', '3–0') - 0.1, [[t0, 2.0 - (chip - t0)], [chip, 2.0]], { pre: ["44'", ataF], cam: { d: 1.35, f: 1.05, oy: 0.45 }, bug:pt => ['MIL', pt > 2.75 ? 3 : 2, 0, 'LIV', "44'"] });
  const t1 = WD('c3', '3–0') - 0.1; S(t1, t => { blurBG(ataF, t, -1.3, 0.45); scoreboardLED(W / 2, H / 2, seg(t, t1, t1 + 0.3), [['MILAN', 3], ['LIVERPOOL', 0]], 'HALF-TIME'); }); }
{ const t0 = LT('c4') - 0.3, t1 = WD('c4', 'but') - 0.1; S(t0, t => sadWalkers(t, t - t0, ataF, [LV5(GERRARD), LV5(CARRA), LV5(HYYPIA), LV5(ALONSO), LV5(RIISE)]));
  S(t1, t => photoCard(t, t1, LT('c5') - 0.1, 'p17', { cap: "YOU'LL NEVER WALK ALONE", sub: 'LIVERPOOL FANS · HALF-TIME', fy0: 0.4 })); fx('sing', t1); }
{ const t0 = LT('c5') - 0.1; S(t0, t => tacticsBoard(t, t0)); }
{ const t0 = LT('c6') - 0.3, hit = WD('c6', 'heads') + 0.05; PLAY(P_gerrard, t0, LT('c8') - 0.2, [[t0, 1.95 - (hit - t0)], [hit, 1.95], [WD('c7', 'waves'), 3.2], [LT('c8') - 0.2, 4.6]], { pre: ["54'", ataF], bug: pt => ['MIL', 3, pt > 2.55 ? 1 : 0, 'LIV', "54'"] }); }
{ const t0 = LT('c8') - 0.2, sh = WD('c8', 'shoots') + 0.0; PLAY(P_smicer, t0, LT('c9') - 0.2, [[t0, 1.0 - (sh - t0)], [sh, 1.0]], { pre: ["56'", ataF], bug: pt => ['MIL', 3, pt > 1.72 ? 2 : 1, 'LIV', "56'"] }); }
{ const t0 = LT('c9') - 0.2, dn = WD('c9', 'fouled') + 0.05; PLAY(t => P_fallGen(t, { att: LV5(GERRARD), def: MIL(GATTUSO), gk: DIDAL(), stad: ataF }), t0, WD('c9', 'alonso') - 0.4, [[t0, 0.95 - (dn - t0)], [dn, 0.95]], { pre: ["59'", ataF], bug: () => ['MIL', 3, 2, 'LIV', "59'"] }); fx('whistle', dn + 0.35);
  const t1 = WD('c9', 'alonso') - 0.4, kick = WD('c9', 'penalty') + 0.1, sv = WD('c9', 'dida'), hit = WD('c9', 'smashes') + 0.1; PLAY(P_alonso2, t1, LT('c10') - 0.1, [[t1, 1.2 - (kick - t1)], [kick, 1.2], [sv, 1.5], [hit - 0.5, 1.62], [hit, 1.9]], { bug: pt => ['MIL', 3, pt > 2.1 ? 3 : 2, 'LIV', "60'"] }); }
{ const t0 = LT('c10') - 0.1; S(t0, t => factCard(t, t0, { title: 'SIX MINUTES. THREE GOALS.', rows: [["54'  GERRARD", t0 + 0.3, '#ffffff'], ["56'  ŠMICER", t0 + 0.6, '#ffffff'], ["60'  ALONSO", t0 + 0.9, '#ffffff'], ['MILAN 3–3 LIVERPOOL', WD('c10', 'three') - 0.2, '#ffd23f']], bg: t => blurBG(ataF, t, -0.8, 0.5) })); }
{ const t0 = LT('c11') - 0.3; S(t0, t => cramp(t, t0)); }
{ const t0 = LT('c12') - 0.2, hd = WD('c12', 'heads') + 0.05, t1 = hd + 1.6, t2 = WD('c12', 'again') + 0.5; PLAY(P_double, t0, t1, [[t0, 1.4 - (hd - t0)], [hd, 1.4]], { pre: ["117'", ataF], bug: () => ['MIL', 3, 3, 'LIV', "117'"] });
  PLAY(P_double, t1, t2, [[t1, 1.2], [WD('c12', 'saves'), 1.58], [WD('c12', 'rebound'), 1.85], [WD('c12', 'again'), 2.08], [t2, 2.4]], { cam: { a: -0.5, d: 0.9, f: 1.2 }, replay: true });
  S(t2, t => photoCard(t, t2, LT('c13') - 0.1, 'p12', { fx0: 0.3, fy0: 0.4, z1: 1.22 })); }
{ const t0 = LT('c13') - 0.1, t1 = WD('c13', 'serginho') - 0.2; S(t0, t => { P_dance(t - t0); lowerThird(t, WD('c13', 'grobbelaar') - 0.2, 1e9, 'JUST LIKE GROBBELAAR', 'LIVERPOOL, 1984 FINAL', '#d01a25'); });
  S(t1, t => shootout(t, t1, [[0, 0, WD('c13', 'misses'), 'SERGINHO'], [1, 1, WD('c13', 'misses') + 0.6, 'HAMANN'], [0, 0, WD('c13', 'saved'), 'PIRLO'], [1, 1, WD('c13', 'saved') + 0.5, 'CISSÉ'], [0, 1, LE('c13') + 0.05, 'TOMASSON'], [1, 0, LE('c13') + 0.15, 'RIISE'], [0, 1, LE('c13') + 0.25, 'KAKÁ'], [1, 1, LE('c13') + 0.35, 'ŠMICER'], [0, 0, 1e9, 'SHEVCHENKO']]));
  fx('stamp', WD('c13', 'misses')); fx('stamp', WD('c13', 'saved')); }
{ const t0 = LT('c14') - 0.2, sv = WD('c14', 'saved') - 0.05, t1 = sv + 1.3; PLAY(P_shevpen, t0, t1, [[t0, 0.6], [sv - 0.25, 1.5], [sv, 1.8]], { bug: () => ['MIL', 2, 3, 'LIV', 'PENS'] });
  S(t1, t => photoCard(t, t1, LT('c15') + 0.3, 'p15', { fx0: 0.6, fy0: 0.5 })); }
{ const t0 = LT('c15') + 0.3, t1 = WD('c15', 'keep') - 0.2; S(t0, t => { photoCard(t, t0, t1 + 0.3, 'p18', { fy0: 0.3, cap: 'LIVERPOOL WIN ON PENALTIES', sub: 'FIFTH EUROPEAN CUP', capCol: '#c8102e' }); });
  S(t1, t => { photoCard(t, t1, LT('d0') - 1.2, 'p19', { fx0: 0.35, fy0: 0.35 }); const k = seg(t, t1 + 0.2, t1 + 0.5); if (k > 0) tag(W - 380, 170, 'THE TROPHY STAYS IN LIVERPOOL', k, '#ffd23f', INK, 44, -4); }); CH.push([LT('c0b') - 0.2, LT('d0') - 1.2, 2, 'ISTANBUL 2005']); }

// ================= #1 MAN UTD 2–1 BAYERN =================
{ const t0 = LT('d0') - 1.2, t1 = WD('d0', 'barcelona') - 0.3; S(t0, t => chapterCard(t, t0, { num: 1, a: 'MANCHESTER UNITED', b: 'BAYERN MUNICH', colA: ['#d3121f', '#fff'], colB: ['#7c1631', '#fff'], comp: 'CHAMPIONS LEAGUE FINAL', date: '26 MAY 1999 · CAMP NOU, BARCELONA', story: 'ONE WIN FROM THE TREBLE', bg: (t, u) => stadBG(camp99F, u, -2.0) })); fx('stinger', t0);
  S(t1, t => photoCard(t, t1, LT('d1') + 0.1, 'm20', { cap: 'CAMP NOU', sub: '26 MAY 1999', capCol: '#d3121f', fy0: 0.6 })); }
{ const t0 = LT('d1') + 0.1; S(t0, t => trebleScene(t, t0, [WD('d1', 'league'), WD('d1', 'fa'), null])); }
{ const t0 = LT('d2') - 0.2; S(t0, t => cardsScene(t, t0, [{ look: MUL(KEANE, { armband: '#ffd23f' }), name: 'ROY KEANE', sub: 'CAPTAIN', in: Math.min(WD('d2', 'keane') - 0.3, t0 + 0.2), out: WD('d2', 'suspended') - 0.1, label: 'SUSPENDED' }, { look: MUL(SCHOLES), name: 'PAUL SCHOLES', sub: 'MIDFIELD', in: Math.min(WD('d2', 'scholes') - 0.3, t0 + 0.45), out: WD('d2', 'suspended') + 0.1, label: 'SUSPENDED' }])); fx('stamp', WD('d2', 'suspended')); }
{ const t0 = LT('d2b') - 0.2; S(t0, t => { blurBG(camp99F, t, -1.0, 0.55); aggBoard(t, t0, { title: 'SEMI-FINAL · TURIN', rows: [["11 MINUTES", 'JUVENTUS', 2, 0, 'MAN UTD'], ['FULL TIME', 'JUVENTUS', 2, 3, 'MAN UTD', seg(t, WD('d2b', 'beat') - 0.2, WD('d2b', 'beat'))]], agg: ['BOTH BOOKED · BOTH MISS THE FINAL', seg(t, WD('d2b', 'booked') - 0.2, WD('d2b', 'booked') + 0.1)] }); }); }
{ const t0 = LT('d3') - 0.2, kick = WD('d3', 'free') + 0.2, t1 = WD('d3', '1–0') + 0.8; PLAY(P_basler, t0, t1, [[t0, 1.2 - (kick - t0)], [kick, 1.2]], { pre: ["6'", camp99F], bug: pt => ['MUN', 0, pt > 2.0 ? 1 : 0, 'BAY', "6'"] });
  S(t1, t => photoCard(t, t1, LT('d4') + 1.0, 'm25', { cap: 'BAYERN MUNICH', sub: '1–0 UP AFTER 6 MINUTES', capCol: '#7c1631', fy0: 0.4 })); }
{ const t0 = LT('d4') + 1.0, ch = WD('d4', 'chips') + 0.05, t1 = WD('d4', 'carsten') - 0.3, ov = WD('d4', 'overhead') + 0.1; PLAY(P_scholl, t0, t1, [[t0, 0.8 - (ch - t0)], [ch, 0.8], [ch + 1.5, 2.3]], { cam: { d: 1.25, oy: 0.47 }, pre: ["79'", camp99F], bug: () => ['MUN', 0, 1, 'BAY', "79'"] });
  PLAY(P_jancker, t1, LT('d5') - 0.2, [[t1, 1.0 - (ov - t1)], [ov, 1.0]], { pre: ["84'", camp99F], bug: () => ['MUN', 0, 1, 'BAY', "84'"] }); }
{ const t0 = LT('d5') - 0.2; S(t0, t => fourthOfficial(t, t0)); }
{ const t0 = LT('d5b') - 0.1; S(t0, t => subScene(t, t0, camp99F, -1.2, [[15, 10, Math.min(WD('d5b', 'teddy') - 0.2, t0 + 0.4), 'BLOMQVIST', 'SHERINGHAM'], [9, 20, WD('d5b', 'ole') - 0.2, 'COLE', 'SOLSKJÆR']], 'FERGUSON GAMBLES', "67' AND 81'", '#d3121f')); fx('whoosh', WD('d5b', 'teddy') - 0.2); fx('whoosh', WD('d5b', 'ole') - 0.2); }
{ const t0 = LT('d6') - 0.2; S(t0, t => johansson(t, t0)); }
{ const t0 = LT('d7') - 0.2; PLAY(P_schmeirun, t0, LT('d8') - 0.6, [[t0, 0], [LT('d8') - 0.6, 3.0]], { bug: () => ['MUN', 0, 1, 'BAY', "90+1'"] }); }
{ const t0 = LT('d8') - 0.6, gg = WD('d8', 'mishits') + 0.05, sh = WD('d8', 'turns') + 0.05, t1 = LT('d9') - 0.2; PLAY(P_sheringham, t0, t1, [[t0, 0.1], [t0 + 0.9, 1.0], [gg, 2.0], [sh, 2.38]], { bug: pt => ['MUN', pt > 2.63 ? 1 : 0, 1, 'BAY', "90+1'"] }); }
{ const t0 = LT('d9') - 0.2, ck = WD('d9', 'beckham') + 0.2, fl = WD('d9', 'flicks') + 0.05, hit = WD('d9', 'pokes') + 0.05, t1 = LT('d10') + 2.2; PLAY(P_solskjaer, t0, t1, [[t0, 0.0], [ck, 0.5], [fl, 1.25], [hit, 1.55], [LT('d10'), 1.75]], { bug: pt => ['MUN', pt > 1.73 ? 2 : 1, 1, 'BAY', "90+3'"] });
  S(t1, t => photoCard(t, t1, LT('d11') + 1.4, 'm21', { fx0: 0.5, fy0: 0.4, z1: 1.2 })); }
{ const t1 = LT('d11') + 1.4; S(t1, t => quoteCard(t, t1, { bg: t => { collapse(t, t1 - 2); ctx.fillStyle = 'rgba(8,10,22,0.35)'; ctx.fillRect(0, 0, W, H); }, look: LIVP(JOHANSSON, 'suit'), name: 'LENNART JOHANSSON', role: 'UEFA PRESIDENT', col: '#1d2440', text: 'The winners are crying, and the losers are dancing.', words: ['d11', 'the', 2], talk: [WD('d11', 'the', 2), LE('d11')] })); }
{ const t0 = LT('d12') - 0.2, t1 = WD('d12', 'united') - 0.2; S(t0, t => { redBG(t); playerCard(W / 2 - 300, H / 2 + 20, seg(t, t0, t0 + 0.35), LIVP(BUSBY, 'suit'), 'SIR MATT BUSBY', 'BORN 26 MAY 1909', 0, -4);
    ribbon(W / 2 + 330, 420, '26 MAY 1999', seg(t, t0 + 0.6, t0 + 0.9), '#ffffff', INK, 70, -3); ribbon(W / 2 + 330, 600, 'HIS 90TH BIRTHDAY', seg(t, WD('d12', '90th') - 0.2, WD('d12', '90th') + 0.1), '#ffd23f', INK, 64, -3); });
  S(t1, t => trebleScene(t, t1, [t1 - 10, t1 - 10, WD('d12', 'treble') - 0.1])); fx('boom', WD('d12', 'treble') - 0.1); }
{ const t0 = LT('d13') - 0.2; S(t0, t => quoteCard(t, t0, { bg: t => photoBG('m26', t, 0.5), look: LIVP(FERGIE, 'coat'), name: 'SIR ALEX FERGUSON', role: 'MANCHESTER UNITED', col: '#d3121f', text: 'Football. Bloody hell.', size: 96, words: ['d13', 'football'], talk: [WD('d13', 'football'), LE('d13')] })); CH.push([LT('d1') + 0.1, LT('o0') - 0.6, 1, 'MAN UTD 2–1 BAYERN']); }

// ================= OUTRO =================
{ const t0 = LT('o0') - 0.6; S(t0, t => { photoBG('m26', t, 0.6); const keys = ['p5', 'p14', 'p18', 'm22']; const nums = [4, 3, 2, 1];
    keys.forEach((k, i) => { const x = 250 + i * 473, kk = seg(t, t0 + 0.15 * i, t0 + 0.15 * i + 0.35); if (kk <= 0) return; ctx.save(); ctx.translate(x, H / 2 - 20); ctx.rotate((i % 2 ? 3 : -3) * D2R); const s = eBack(kk); ctx.scale(s, s);
      ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.fillRect(-195, -255, 410, 530); ctx.fillStyle = '#f7f4ec'; ctx.fillRect(-210, -270, 420, 540); ctx.save(); ctx.beginPath(); ctx.rect(-195, -255, 390, 510); ctx.clip(); coverDraw(ctx, PHI[k], 0, 0, 390, 510, 1.05, 0.5, 0.4); ctx.restore();
      ctx.restore(); bigText(x - 120, H / 2 - 250, '#' + nums[i], kk, 110, '#ffd23f', -6); });
    ribbon(W / 2, 110, 'FOUR GAMES. FOUR MIRACLES.', seg(t, t0 + 0.6, t0 + 0.9), '#e23b2e', '#fff', 70, -3); }); }
{ const t0 = LT('o0b') - 0.2; S(t0, t => factCard(t, t0, { title: 'HONOURABLE MENTIONS', rows: [['DEPORTIVO 4–0 MILAN · 2004', Math.min(WD('o0b', 'deportivo') - 0.2, t0 + 0.45), '#ffffff'], ['(1–4 IN THE FIRST LEG)', WD('o0b', 'milan') - 0.1, '#ffd23f'], ['ROMA 3–0 BARCELONA · 2018', WD('o0b', 'roma') - 0.2, '#ffffff'], ['(1–4 IN THE FIRST LEG)', WD('o0b', 'barcelona') - 0.1, '#ffd23f']], bg: t => blurBG(campF, t, -0.5, 0.55) })); }
{ const t0 = LT('o1') - 0.2; S(t0, t => { redBG(t); const u = t - t0; ribbon(W / 2, 150, 'WHICH COMEBACK IS THE GREATEST?', seg(u, 0, 0.3), '#ffffff', INK, 74, -3);
    [['#4', 'LIVERPOOL 4–0 BARÇA'], ['#3', 'BARÇA 6–1 PSG'], ['#2', 'ISTANBUL 2005'], ['#1', 'MAN UTD 1999']].forEach(([n, s], i) => { const k = seg(u, 0.3 + i * 0.15, 0.6 + i * 0.15); tag(W / 2 - 260 + (i % 2) * 520, 360 + Math.floor(i / 2) * 150, n + '  ' + s, k, i === 3 ? '#ffd23f' : '#ffffff', INK, 44, i % 2 ? 2 : -2); });
    const kc = seg(t, WD('o1', 'comments') - 0.2, WD('o1', 'comments') + 0.1); if (kc > 0) ribbon(W / 2, 720, 'TELL US IN THE COMMENTS ↓', kc, '#ffd23f', INK, 64, -3);
    const ks = seg(t, WD('o1', 'subscribe') - 0.2, WD('o1', 'subscribe') + 0.1); if (ks > 0) { const pr = t > WD('o1', 'subscribe') + 0.6 && t < WD('o1', 'subscribe') + 0.8 ? 0.92 : 1; ctx.save(); ctx.translate(W / 2, 900); ctx.scale(eBack(ks) * pr, eBack(ks) * pr); const sub = t > WD('o1', 'subscribe') + 0.7;
      ctx.fillStyle = sub ? '#606060' : '#e62117'; ctx.strokeStyle = INK; ctx.lineWidth = 7; rrect(-260, -60, 520, 120, 22); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.font = '900 58px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(sub ? 'SUBSCRIBED ✓' : 'SUBSCRIBE', 0, 4); ctx.restore(); } }); fx('click', WD('o1', 'subscribe') + 0.7); }
const DUR = LE('o1') + 2.2;

SC.sort((a, b) => a.t0 - b.t0);
function renderAt(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; CAMX = null;
  let i = SC.length - 1; while (i > 0 && SC[i].t0 > t) i--; SC[i].fn(t); CAMX = null; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none';
  for (const [a, b, n, txt] of CH) if (t > a && t < b) rankChip(t, n, txt, seg(t, a, a + 0.4) * (1 - seg(t, b - 0.3, b)));
  const cut = t - SC[i].t0; if (cut >= 0 && cut < 0.1 && i > 0) { ctx.fillStyle = `rgba(255,255,255,${0.25 * (1 - cut / 0.1)})`; ctx.fillRect(0, 0, W, H); }
  if (t > DUR - 1.2) { ctx.fillStyle = `rgba(0,0,0,${seg(t, DUR - 1.2, DUR)})`; ctx.fillRect(0, 0, W, H); }
}

// ===== WC 2022 final – timeline anchored to the voice-over =====
const SC = [], SFX = []; function S(t0, fn) { SC.push({ t0, fn }); } const CH = [];
function pmap(t, K) { if (t <= K[0][0]) return K[0][1] + (t - K[0][0]); for (let i = 0; i < K.length - 1; i++) { const a = K[i], b = K[i + 1]; if (t <= b[0]) return lerp(a[1], b[1], (t - a[0]) / (b[0] - a[0])); } const e = K[K.length - 1]; return e[1] + (t - e[0]); }
function vinv(p, K) { if (p <= K[0][1]) return K[0][0] + (p - K[0][1]); for (let i = 0; i < K.length - 1; i++) { const a = K[i], b = K[i + 1]; if (p <= b[1]) return lerp(a[0], b[0], (p - a[1]) / (b[1] - a[1])); } const e = K[K.length - 1]; return e[0] + (p - e[1]); }
const PLOG = []; function PLAY(fn, t0, t1, K, o = {}) {
  K = K.slice(); let tS = t0;
  if (!o.raw) { const tB = Math.min(vinv(-0.12, K), t1 - 0.5);
    if (pmap(t0, K) < -0.35 && o.pre && tB - t0 > 0.9) { tS = tB; const [mn, stad] = o.pre, b0 = o.bug ? o.bug(-9) : null, ta = t0; S(ta, t => clockBridge(t, ta, stad, mn, b0)); }
    else if (pmap(t0, K) < 0) K = [[t0, 0], ...K.filter(k => k[0] > t0 + 0.05)]; }
  PLOG.push([fn.name, +tS.toFixed(2), +t1.toFixed(2), +pmap(tS, K).toFixed(2), +pmap(t1, K).toFixed(2), +(fn.dur || 0)]);
  S(tS, t => { const pt = pmap(t, K); CAMX = o.cam || null; fn(pt); CAMX = null; if (o.bug) { const b = o.bug(pt); if (b) scoreBug(t, 1, ...b); } if (o.replay) replayBug(t, seg(t, tS, tS + 0.15)); if (o.over) o.over(t, pt); });
  for (const [ty, pe] of fn.ev || []) { const vt = vinv(pe, K); if (vt >= tS && vt < t1) SFX.push([o.replay ? 'r' + ty : ty, vt]); }
}
const fx = (ty, t) => SFX.push([ty, t]);
const BUG = (a, b, m) => () => ['ARG', a, b, 'FRA', m];
const dark = (t, a, b, al = 0.55) => { const k = seg(t, a, b); if (k > 0) { ctx.fillStyle = `rgba(8,10,22,${al * k})`; ctx.fillRect(0, 0, W, H); } };
const PH_ = (key, a, b, o) => { S(a, t => { photoCard(t, a, b, key, o || {}); if (o && o.over) o.over(t); }); fx('whoosh', a); };

// ================= HOOK: 120+3' =================
{ const sv = WD('h2', 'saves') + 0.05, t1 = LT('h3') - 0.05;
  PLAY(P_save, 0, 9.8, [[0, -4.4], [4.4, 0], [6.6, 1.6], [9.8, 2.6]], { raw: true, bug: BUG(3, 3, "120+3'"), over: t => {
    ribbon(W / 2, 175, 'WORLD CUP FINAL · 123RD MINUTE', seg(t, 0.15, 0.45) * (1 - seg(t, 4.2, 4.4)), '#ffffff', INK, 60, -2);
    bigText(W / 2, 330, '3–3', seg(t, WD('h0', '33') - 0.1, WD('h0', '33') + 0.1) * (1 - seg(t, 4.3, 4.5)), 170, '#ffd23f', -4);
    const k = seg(t, WD('h1', 'one') - 0.1, WD('h1', 'one') + 0.2); if (k > 0) ribbon(W / 2, H - 150, 'ONE TOUCH FROM ANOTHER WORLD CUP', k, '#1f2a52', '#ffffff', 56, -2); } });
  PLAY(P_save, 9.8, t1, [[9.8, 2.6], [sv - 0.25, 2.97], [sv, 3.14], [t1, 3.95]], { raw: true, cam: { a: -0.75, d: 0.55, f: 1.15 }, bug: BUG(3, 3, "120+3'"), over: t => {
    const k = seg(t, WD('h2', 'emiliano') - 0.1, WD('h2', 'emiliano') + 0.15) * (1 - seg(t, sv - 0.3, sv - 0.1)); if (k > 0) tag(W / 2, H - 140, 'EMILIANO "DIBU" MARTÍNEZ', k, '#a6e02e', INK, 54, -3); } });
  S(LT('h3') - 0.05, t => wcTitle(t, LT('h3') - 0.05)); fx('boom', LT('h3') + 0.2); }

// ================= CONTEXT =================
PH_('w2', LT('c0') - 0.15, WD('c0', 'lionel') - 0.15, { cap: 'QATAR 2022', sub: 'THE 22ND WORLD CUP', capCol: '#6a1b9a', fy0: 0.5 });
{ const t0 = WD('c0', 'lionel') - 0.15; S(t0, t => { factCard(t, t0, { look: ARG(MESSI22), title: 'LIONEL MESSI', rows: [['35 YEARS OLD', WD('c0', '35') - 0.1, '#ffffff'], ['5TH WORLD CUP', WD('c0', 'five') - 0.1, '#ffffff'], ['0 WORLD CUP TROPHIES', WD('c0', 'no') - 0.1, '#ffd23f']], bg: t => lusBG(t, -1.4, 0.5) });
  stamp(1300, 930, 'LAST CHANCE', seg(t, WD('c0', 'last') - 0.05, WD('c0', 'last') + 0.1), '#e23b2e', -6, 80); }); fx('stamp', WD('c0', 'last')); }
{ const t0 = LT('c0b') - 0.3, kg = WD('c0b', 'germany') - 0.2; S(t0, t => { messiTrophy(t, t0, { kit: 'arg14', walk: 3.0, mx0: 120, mx: 420, tx: 820, expr: 'sad' });
  ribbon(W / 2 + 60, 90, 'RIO DE JANEIRO · 2014 WORLD CUP FINAL', seg(t, t0 + 0.2, t0 + 0.5), '#ffffff', INK, 48, -2);
  if (t > kg) { scoreboardLED(1480, 520, seg(t, kg, kg + 0.3), [['GERMANY', 1], ['ARGENTINA', 0]], 'AFTER EXTRA TIME'); } }); }
{ const t0 = LT('c0c') - 0.3, k19 = WD('c0c', '19') - 0.2; S(t0, t => { lusBG(t, -2.2, 0.55); const sh = ease(seg(t, k19 - 0.3, k19 + 0.2));
  scoreboardLED(lerp(W / 2, 560, sh), 500, seg(t, t0 + 0.2, t0 + 0.5), [['FRANCE', 4], ['ARGENTINA', 3]], '2018 · ROUND OF 16');
  ribbon(W / 2, 120, 'RUSSIA 2018', seg(t, t0 + 0.1, t0 + 0.4), '#ffffff', INK, 60, -2);
  playerCard(1380, 560, seg(t, k19, k19 + 0.35), FRA(MBAPPE), 'MBAPPÉ', 'AGE 19 · 2 GOALS', 0, 4); }); fx('whoosh', k19); }
PH_('x12', LT('c1') - 0.3, WD('c1', 'to') - 0.1, { cap: 'GAME 1 · 22 NOVEMBER', sub: 'ARGENTINA v SAUDI ARABIA', capCol: '#1f6b3a', fy0: 0.5 });
PH_('x13', WD('c1', 'to') - 0.1, LT('c2') - 0.2, { fy0: 0.4, over: t => tag(W / 2, 140, 'SAUDI ARABIA 2–1 ARGENTINA', seg(t, WD('c1', '21') - 0.15, WD('c1', '21') + 0.1), '#1f6b3a', '#ffffff', 60, -3) });
{ const t0 = LT('c2') - 0.2; S(t0, t => { factCard(t, t0, { title: 'THEY NEVER LOSE AGAIN', rows: [['MEXICO 2–0', WD('c2', 'mexico') - 0.1, '#ffffff'], ['POLAND 2–0', WD('c2', 'poland') - 0.1, '#ffffff'], ['AUSTRALIA 2–1', WD('c2', 'australia') - 0.1, '#ffffff'], ['NETHERLANDS 2–2 · 4–3 PENS', WD('c2', 'netherlands') - 0.1, '#ffffff'], ['CROATIA 3–0', WD('c2', 'croatia') - 0.1, '#ffd23f']], bg: t => photoBG('x6', t, 0.62) });
  tag(1560, 560, 'MARTÍNEZ SAVES 2 PENS', seg(t, WD('c2', 'saves') - 0.1, WD('c2', 'saves') + 0.15) * (1 - seg(t, WD('c2', 'croatia') - 0.3, WD('c2', 'croatia') - 0.1)), '#a6e02e', INK, 44, 4); }); }
{ const t0 = LT('c3') - 0.2; S(t0, t => vsScene(t, t0)); fx('stinger', t0); }
PH_('w20', LT('c4') - 0.2, WD('c4', 'lusail') - 0.15, { cap: '18 DECEMBER 2022', sub: 'THE WORLD CUP FINAL', capCol: '#c2185b', fy0: 0.45 });
PH_('w3', WD('c4', 'lusail') - 0.15, WD('c4', '88966') - 0.25, { cap: 'LUSAIL STADIUM', sub: 'QATAR', capCol: '#6a1b9a', fy0: 0.5 });
{ const t0 = WD('c4', '88966') - 0.25; S(t0, t => { photoCard(t, t0, LT('f0') + 0.2, 'x2', { fy0: 0.4 }); dark(t, t0, t0 + 0.3, 0.35); counter(W / 2, H / 2 - 40, seg(t, t0, t0 + 0.25), 88966 * ease(seg(t, t0 + 0.1, WE('c4', 'people') - 0.4)), 210);
  ribbon(W / 2, H / 2 + 150, 'PEOPLE IN THE STADIUM', seg(t, WD('c4', 'people') - 0.15, WD('c4', 'people') + 0.1), '#ffffff', INK, 60, -3); }); fx('whoosh', t0); }

// ================= FIRST HALF =================
{ const t0 = LT('f0') + 0.2, t1 = LT('f1') - 0.1; PLAY(P_dmfoul, t0, t1, [[WD('f0', 'angel') - 0.6, 0], [WD('f0', 'penalty') + 0.1, 4.4]], { pre: ["23'", lusF], bug: BUG(0, 0, "23'") }); }
{ const t0 = LT('f1') - 0.1, kk = WD('f1', 'goes') - 0.05, t1 = WD('f1', '10') - 0.15; PLAY(P_messipen22, t0, t1, [[t0, 1.3 - (kk - t0)], [kk, 1.3]], { bug: pt => ['ARG', pt > 1.65 ? 1 : 0, 0, 'FRA', "23'"] });
  PH_('x14', t1, LT('f2') + 0.1, { fy0: 0.4, over: t => tag(W - 380, 150, 'MESSI 1–0', seg(t, t1 + 0.1, t1 + 0.35), '#75aadb', INK, 60, -4) }); }
{ const t0 = LT('f3') - 0.1, fl = WD('f3', 'flicks') + 0.05, pA = WD('f3', 'finds') + 0.05, sq = WD('f3', 'squares') + 0.05, sh = WD('f3', 'finishes') + 0.05, t1 = LT('f4') - 0.35;
  PLAY(P_teamgoal, LT('f2') + 0.1, t1, [[t0, 0.1], [fl, 0.5], [pA, 3.8], [sq, 6.5], [sh, 7.9], [t1, 9.5]], { pre: ["36'", lusF], bug: pt => ['ARG', pt > 8.15 ? 2 : 1, 0, 'FRA', "36'"],
    over: t => { const k = seg(t, WD('f2', 'one') - 0.1, WD('f2', 'one') + 0.2) * (1 - seg(t, LE('f2') - 0.1, LE('f2') + 0.1)); if (k > 0) ribbon(W / 2, H - 160, 'ONE OF THE GREATEST TEAM GOALS IN A FINAL', k, '#ffffff', INK, 54, -2); } }); }
{ const t0 = LT('f4') - 0.35; S(t0, t => statCard(t, t0, '0', 'FRANCE SHOTS', 'AFTER 40 MINUTES', t => lusBG(t, -1.3, 0.55))); fx('stamp', t0 + 0.1); }
PH_('x3', WD('f4', 'didier') - 0.15, WD('f4', 'olivier') - 0.2, { cap: 'DIDIER DESCHAMPS', sub: 'FRANCE COACH', capCol: '#1f2a52', fy0: 0.3 });
{ const t0 = WD('f4', 'olivier') - 0.2; S(t0, t => subScene(t, t0, lusF, -1.6, [[9, 15, WD('f4', 'olivier') - 0.1, 'GIROUD', 'THURAM'], [11, 12, WD('f4', 'ousmane') - 0.15, 'DEMBÉLÉ', 'KOLO MUANI']], 'DIDIER DESCHAMPS', "DOUBLE SUBSTITUTION · 41'", '#1f2a52')); fx('whoosh', WD('f4', 'olivier') - 0.15); fx('whoosh', WD('f4', 'ousmane') - 0.15); }
{ const t0 = LT('f5') - 0.4, t1 = WD('f5', 'still') - 0.15, t2 = WD('f5', 'messi') - 0.15;
  S(t0, t => clockBridge(t, t0, lusF, "79'", ['ARG', 2, 0, 'FRA', "79'"]));
  S(t1, t => statCard(t, t1, '0', 'FRENCH SHOTS ON TARGET', 'AFTER 79 MINUTES', t => lusBG(t, -1.1, 0.55))); fx('stamp', t1 + 0.1);
  S(t2, t => { messiTrophy(t, t2, { mx: 600, expr: 'proud' }); matchClock(1560, 470, seg(t, t2 + 0.2, t2 + 0.5), '11 MIN', '#ffcf4a'); ribbon(W / 2, 90, '11 MINUTES FROM THE TROPHY', seg(t, WD('f5', '11') - 0.1, WD('f5', '11') + 0.2), '#ffd23f', INK, 50, -3); }); }

// ================= THE COMEBACK =================
{ const fall = WD('m0', 'kolo') - 0.05; PLAY(P_otafoul, LT('m0') - 0.1, LT('m1') - 0.45, [[WD('m0', 'otamendi') - 0.2, 0.2], [fall, 1.45], [WD('m0', 'penalty') + 0.0, 2.4]], { pre: ["80'", lusF], bug: BUG(2, 0, "80'") }); }
{ const t0 = LT('m1') - 0.45, kk = WD('m1', 'mbappe') + 0.05, t1 = LT('m2') - 0.05; PLAY(P_mbapen1, t0, t1, [[t0, 1.3 - (kk - t0)], [kk, 1.3], [WD('m1', '21') - 0.05, 2.0], [t1, 2.9]], { bug: pt => ['ARG', 2, pt > 1.65 ? 1 : 0, 'FRA', "80'"] }); }
{ const t0 = LT('m2') - 0.05, t1 = WD('m2', 'mbappe') - 0.45; S(t0, t => { stopwatch(t, t0, t1 + 0.4); ribbon(W / 2, 120, '97 SECONDS LATER…', seg(t, t0, t0 + 0.25), '#ffffff', INK, 64, -2); }); fx('whoosh', t0); }
{ const t0 = WD('m2', 'mbappe') - 0.45, ps = WD('m2', 'plays'), hd = WD('m2', 'back') - 0.1, vo = WD('m2', 'volleys') + 0.05, t1 = LT('m3') - 0.1;
  PLAY(P_volley, t0, t1, [[t0, 0.0], [ps, 0.5], [hd, 2.0], [vo, 2.8], [WD('m2', '22'), 3.8], [t1, 4.6]], { bug: pt => ['ARG', 2, pt > 3.02 ? 2 : 1, 'FRA', "81'"] }); }
PH_('w0', LT('m3') - 0.1, LT('m4') - 0.15, { fy0: 0.4, over: t => { tag(W - 400, 160, '97 SECONDS', seg(t, LT('m3') - 0.05, LT('m3') + 0.2), '#ffd23f', INK, 70, -4); tag(W - 400, 280, '2–0 → 2–2', seg(t, WD('m3', 'all') - 0.15, WD('m3', 'all') + 0.1), '#1f2a52', '#ffffff', 56, 3); } });
{ const sh = WD('m4', 'shot') - 0.05, sv = WD('m4', 'over') + 0.05, t1 = LT('e0') - 0.1; PLAY(P_tipover, LT('m4') - 0.15, t1, [[sh - 0.9, 0], [sh, 0.9], [sv, 1.42], [t1, 3.0]], { pre: ["90+7'", lusF], bug: BUG(2, 2, "90+7'"),
  over: t => { const k = seg(t, WD('m4', 'extra') - 0.1, WD('m4', 'extra') + 0.2); if (k > 0) { dark(t, WD('m4', 'extra') - 0.15, WD('m4', 'extra') + 0.1, 0.45); ribbon(W / 2, H / 2 + 40, 'EXTRA TIME', k, '#ffd23f', INK, 130, -4); } } }); fx('stinger', WD('m4', 'extra') - 0.1); }

// ================= EXTRA TIME =================
{ const sh = WD('e0', 'shoots'), sv = WD('e0', 'saves') - 0.1, pk = WD('e0', 'pokes') + 0.05, t1 = WD('e0', 'jules') - 0.6, t2 = WD('e0', 'over') - 0.7, t3 = WD('e0', '32') - 0.3;
  PLAY(P_108, LT('e0') - 0.1, t1, [[sh - 0.6, 0], [sh, 0.6], [sv, 0.86], [pk, 1.6], [t1, 2.05]], { pre: ["108'", lusF], bug: pt => ['ARG', 2, 2, 'FRA', "108'"] });
  PLAY(P_108, t1, t3, [[t1, 1.55], [t2, 2.0], [t3, 2.2]], { raw: true, replay: true, cam: { a: -0.93, d: 0.6, f: 1.1 }, over: t => glPanel(t, t2) });
  PH_('w14', t3, LT('e1') - 0.15, { fy0: 0.4, over: t => { stamp(W / 2, 150, '3–2!', seg(t, WD('e0', '32') - 0.05, WD('e0', '32') + 0.1), '#75aadb', -6, 110); tag(W - 380, H - 130, "MESSI · 108'", seg(t, t3 + 0.3, t3 + 0.6), '#ffffff', INK, 50, -3); } }); fx('roar', WD('e0', '32')); }
{ const t0 = LT('e1') - 0.15; S(t0, t => { messiTrophy(t, t0, { mx: 600, expr: 'joy' }); matchClock(1560, 470, seg(t, t0 + 0.2, t0 + 0.5), '10 MIN', '#ffcf4a'); ribbon(W / 2, 90, '10 MINUTES FROM THE TROPHY', seg(t, WD('e1', '10') - 0.1, WD('e1', '10') + 0.2), '#ffd23f', INK, 50, -3); stamp(1560, 720, 'AGAIN.', seg(t, WD('e1', 'again') - 0.05, WD('e1', 'again') + 0.1), '#e23b2e', -8, 120); }); fx('stamp', WD('e1', 'again')); }
{ const sh = WD('e2', 'shoots'), hit = WD('e2', 'hits'), t1 = LT('e3') - 0.15; PLAY(P_handball, LT('e2') - 0.1, t1, [[sh - 0.6, 0], [sh, 0.6], [hit, 0.74], [WD('e2', 'arm'), 0.8], [WD('e2', 'penalty') - 0.25, 1.9], [t1, 2.6]], { pre: ["116'", lusF], bug: BUG(3, 2, "116'") }); }
{ const t0 = LT('e3') - 0.15, kk = WD('e3', 'mbappe') + 0.2, t1 = WD('e3', 'the') - 0.2; PLAY(P_mbapen2, t0, t1, [[t0, 1.3 - (kk - t0)], [kk, 1.3], [WD('e3', '33'), 2.0]], { bug: pt => ['ARG', 3, pt > 1.65 ? 3 : 2, 'FRA', "118'"] });
  PH_('x15', t1, LT('e4') - 0.1, { fy0: 0.35, over: t => { tag(W - 420, 150, 'HAT-TRICK', seg(t, WD('e3', 'hattrick') - 0.1, WD('e3', 'hattrick') + 0.15), '#ffd23f', INK, 76, -4); lowerThird(t, WD('e3', 'since') - 0.1, 1e9, 'FIRST IN A FINAL SINCE 1966', 'GEOFF HURST · ENGLAND 4–2 WEST GERMANY', '#1f2a52'); } }); }
{ const lb = WD('e4', 'long') - 0.1, t1 = LT('e5') + 0.7, sv = WD('e5', 'martinez') + 0.15, t2 = WD('e5', 'the') - 0.1;
  PLAY(P_save, LT('e4') - 0.1, t1, [[lb, 0], [WD('e4', 'kolo') - 0.1, 1.6], [sv - 0.15, 3.0], [sv, 3.14], [t1, 3.65]], { pre: ["120+3'", lusF], bug: BUG(3, 3, "120+3'"), cam: { a: 0.25, d: 1.0, f: 1.05 } });
  PLAY(P_save, t1, t2, [[t1, 2.82], [WD('e5', 'leg'), 3.12], [t2, 3.35]], { raw: true, replay: true, cam: { a: -0.75, d: 0.5, f: 1.2 }, over: t => { const k = seg(t, WD('e5', 'left') - 0.15, WD('e5', 'left') + 0.1); if (k > 0) tag(W / 2, H - 140, 'WITH HIS LEFT LEG', k, '#a6e02e', INK, 60, -3); } });
  PH_('w11', t2, LT('p0') - 0.25, { cap: "120+3' · MARTÍNEZ v KOLO MUANI", sub: 'THE SAVE THAT KEPT ARGENTINA ALIVE', capCol: '#2f7a2a', fy0: 0.4 }); }

// ================= PENALTIES =================
const SHOTS = [[0, 1, WD('p1', 'scores'), 'MBAPPÉ'], [1, 1, WD('p1', 'scores', 1), 'MESSI'], [0, 0, WD('p2', 'saved'), 'COMAN'], [1, 1, WD('p3', 'scores'), 'DYBALA'], [0, 0, WD('p4', 'wide'), 'TCHOUAMÉNI'], [1, 1, WD('p5', 'scores'), 'PAREDES'], [0, 1, WD('p5', 'scores', 1), 'KOLO MUANI'], [1, 1, WD('p7', 'argentina') - 0.1, 'MONTIEL']];
{ const a = LT('p0') - 0.25, b = WD('p1', 'messi') - 0.15; S(a, t => wcShootout(t, a, SHOTS)); fx('stinger', a); }
PH_('w13', WD('p1', 'messi') - 0.15, LT('p2') - 0.1, { fy0: 0.5, over: t => tag(W / 2, H - 120, 'MESSI ✓', seg(t, WD('p1', 'scores', 1) - 0.1, WD('p1', 'scores', 1) + 0.1), '#2fa36b', '#ffffff', 64, -3) });
PH_('x8', LT('p2') - 0.1, LT('p3') - 0.15, { fy0: 0.6, over: t => { tag(W / 2, 140, 'KINGSLEY COMAN', seg(t, LT('p2'), LT('p2') + 0.25), '#1f2a52', '#ffffff', 56, -3); stamp(W / 2, H - 150, 'SAVED!', seg(t, WD('p2', 'saved') - 0.05, WD('p2', 'saved') + 0.1), '#e23b2e', -6, 100); } });
{ const a = LT('p3') - 0.15; S(a, t => wcShootout(t, a, SHOTS)); fx('whoosh', a); }
PH_('x7', LT('p4') - 0.1, LT('p5') - 0.15, { fy0: 0.5, over: t => { tag(W / 2, 140, 'AURÉLIEN TCHOUAMÉNI', seg(t, LT('p4'), LT('p4') + 0.25), '#1f2a52', '#ffffff', 56, -3); stamp(W / 2, H - 150, 'WIDE!', seg(t, WD('p4', 'wide') - 0.05, WD('p4', 'wide') + 0.1), '#e23b2e', -6, 100); } });
{ const a = LT('p5') - 0.15; S(a, t => wcShootout(t, a, SHOTS)); fx('whoosh', a); }
{ const t0 = LT('p6') - 0.2, kk = WD('p6', 'penalty') + 0.35, t1 = LT('p7') + 0.8;
  PLAY(P_montiel, t0, t1, [[t0, 1.3 - (kk - t0) * 0.98], [kk, 1.3], [t1, 2.9]], { raw: true, bug: pt => pt > 1.62 ? ['ARG', '4', '2', 'FRA', 'PENS'] : ['ARG', '3', '2', 'FRA', 'PENS'],
    over: t => { const k = seg(t, WD('p7', 'argentina') - 0.1, WD('p7', 'argentina') + 0.15); if (k > 0) bigText(W / 2, 230, 'WORLD CHAMPIONS!', k, 130, '#ffd23f', -4); } }); }
{ const t0 = LT('p7') + 0.8; S(t0, t => { photoCard(t, t0, LT('p8') - 0.2, 'w16', { fy0: 0.4 }); confLoop(t); ribbon(W / 2, H - 120, 'ARGENTINA · WORLD CHAMPIONS 2022', seg(t, t0 + 0.2, t0 + 0.5), '#75aadb', INK, 60, -3); }); fx('whoosh', t0); }
{ const t0 = LT('p8') - 0.2; S(t0, t => kissScene(t, t0)); }
PH_('w18', WD('p8', 'then') - 0.15, WD('p8', 'wearing') - 0.15, { fy0: 0.4, over: t => confLoop(t, 60, ['#ffd23f', '#ffffff']) });
PH_('w19', WD('p8', 'wearing') - 0.15, LT('z0') - 0.1, { fy0: 0.35, cap: 'THE BISHT', sub: 'A GIFT FROM THE EMIR OF QATAR', capCol: '#16161c' });

// ================= AWARDS & ENDING =================
PH_('w21', LT('z0') - 0.1, WD('z0', 'and') - 0.15, { fy0: 0.4, over: t => tag(W - 380, 150, 'FINALLY.', seg(t, WD('z0', 'finally') - 0.05, WD('z0', 'finally') + 0.15), '#ffd23f', INK, 80, -5) });
{ const t0 = WD('z0', 'and') - 0.15; S(t0, t => factCard(t, t0, { look: ARG(MESSI22), title: 'GOLDEN BALL', tcol: '#ffd23f', rows: [['BEST PLAYER · 2014', t0 + 0.4, '#ffffff'], ['BEST PLAYER · 2022', WD('z0', 'player') - 0.2, '#ffffff'], ['FIRST TO WIN IT TWICE', WD('z0', 'twice') - 0.15, '#ffd23f']], bg: t => lusBG(t, -0.9, 0.55) })); fx('whoosh', t0); }
PH_('w9', LT('z1') - 0.1, LT('z2') - 0.1, { fy0: 0.4, over: t => { tag(W - 420, 150, 'HAT-TRICK IN THE FINAL', seg(t, WD('z1', 'hattrick') - 0.1, WD('z1', 'hattrick') + 0.15), '#1f2a52', '#ffffff', 46, -3); tag(W - 420, 250, 'GOLDEN BOOT · 8 GOALS', seg(t, WD('z1', 'golden') - 0.1, WD('z1', 'golden') + 0.15), '#ffd23f', INK, 46, 3); stamp(W / 2, H - 150, '…AND LOST', seg(t, WD('z1', 'lost') - 0.05, WD('z1', 'lost') + 0.1), '#e23b2e', -5, 90); } });
PH_('x9', LT('z2') - 0.1, LT('z3') - 0.15, { fy0: 0.35, cap: 'GOLDEN GLOVE', sub: 'EMILIANO MARTÍNEZ · BEST GOALKEEPER', capCol: '#2f7a2a' });
PH_('x1', LT('z3') - 0.15, WD('z3', 'buenos') - 0.15, { fy0: 0.5, cap: 'BUENOS AIRES', sub: '20 DECEMBER 2022', capCol: '#75aadb' });
PH_('x0', WD('z3', 'buenos') - 0.15, LT('o0') - 0.1, { fy0: 0.5, over: t => tag(W / 2, 140, 'MILLIONS ON THE STREETS', seg(t, WD('z3', 'buenos'), WD('z3', 'buenos') + 0.25), '#75aadb', INK, 60, -3) });
{ const t0 = LT('o0') - 0.1; S(t0, t => { photoBG('w18', t, 0.6); const keys = ['w6', 'w1', 'w14', 'w11']; const caps = ['6 GOALS', '2 COMEBACKS', 'EXTRA TIME', 'PENALTIES'];
    keys.forEach((k, i) => { const x = 250 + i * 473, kk = seg(t, t0 + 0.15 * i, t0 + 0.15 * i + 0.35); if (kk <= 0) return; ctx.save(); ctx.translate(x, 470); ctx.rotate((i % 2 ? 3 : -3) * D2R); const s = eBack(kk); ctx.scale(s, s);
      ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.fillRect(-195, -235, 410, 490); ctx.fillStyle = '#f7f4ec'; ctx.fillRect(-210, -250, 420, 500); ctx.save(); ctx.beginPath(); ctx.rect(-195, -235, 390, 470); ctx.clip(); coverDraw(ctx, PHI[k], 0, 0, 390, 470, 1.05, 0.5, 0.4); ctx.restore(); ctx.restore(); });
    ribbon(W / 2, 110, 'ARGENTINA 3–3 FRANCE · 4–2 ON PENALTIES', seg(t, t0 + 0.6, t0 + 0.9), '#75aadb', INK, 58, -2);
    const kq = seg(t, WD('o0', 'was') - 0.15, WD('o0', 'was') + 0.15); if (kq > 0) ribbon(W / 2, 790, 'THE GREATEST FINAL EVER?', kq, '#ffd23f', INK, 76, -3);
    const kc = seg(t, WD('o0', 'comments') - 0.2, WD('o0', 'comments') + 0.1); if (kc > 0) tag(W / 2 - 330, 950, 'TELL US IN THE COMMENTS ↓', kc, '#ffffff', INK, 44, -2);
    const ks = seg(t, WD('o0', 'subscribe') - 0.2, WD('o0', 'subscribe') + 0.1); if (ks > 0) { const sub = t > WD('o0', 'subscribe') + 0.7, pr = t > WD('o0', 'subscribe') + 0.6 && t < WD('o0', 'subscribe') + 0.8 ? 0.92 : 1; ctx.save(); ctx.translate(W / 2 + 400, 950); ctx.scale(eBack(ks) * pr, eBack(ks) * pr);
      ctx.fillStyle = sub ? '#606060' : '#e62117'; ctx.strokeStyle = INK; ctx.lineWidth = 7; rrect(-230, -55, 460, 110, 22); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.font = '900 52px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(sub ? 'SUBSCRIBED ✓' : 'SUBSCRIBE', 0, 4); ctx.restore(); } }); fx('click', WD('o0', 'subscribe') + 0.7); }
const DUR = LE('o0') + 2.2;

SC.sort((a, b) => a.t0 - b.t0);
function renderAt(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; CAMX = null;
  let i = SC.length - 1; while (i > 0 && SC[i].t0 > t) i--; SC[i].fn(t); CAMX = null; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none';
  const cut = t - SC[i].t0; if (cut >= 0 && cut < 0.1 && i > 0) { ctx.fillStyle = `rgba(255,255,255,${0.25 * (1 - cut / 0.1)})`; ctx.fillRect(0, 0, W, H); }
  if (t > DUR - 1.2) { ctx.fillStyle = `rgba(0,0,0,${seg(t, DUR - 1.2, DUR)})`; ctx.fillRect(0, 0, W, H); }
}

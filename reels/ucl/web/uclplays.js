const camK = (k, px, py, pz, tx, ty, tz, f, oy) => lookCam(tx + (px - tx) * k, ty + (py - ty) * k, tz + (pz - tz) * k, tx, ty, tz, f, oy);
// ===== animated plays for the all-winners video =====
const RMA = (w, e) => LIVP(w, 'rma', e), ATM = (w, e) => LIVP(w, 'atm', e), RMAG = i => genLook('rma', i), ATMG = i => genLook('atm', i);
const RAMOS = { hair: 'slick', hairCol: '#2a1a10', skin: SK.olive, beard: 'short', beardCol: '#2a1a10', num: 4 };
const MODRIC = { hair: 'long', hairCol: '#9a7a50', skin: SK.fair, num: 19 };
const COURT = { hair: 'flat', hairCol: '#3a2614', skin: SK.fair, num: 13 };
const GODIN = { hair: 'slick', hairCol: '#1a120c', skin: SK.olive, beard: 'thin', beardCol: '#1a120c', num: 2 };
const preK = (K, a, sd) => { const R = rng(sd * 11), [, x, z] = K[0]; return [[-6.5, x + a * (R() - 0.5) * 2, z + a * (R() - 0.5) * 2], [-4.2, x + a * (R() - 0.5) * 2, z + a * (R() - 0.5) * 2], [-2.0, x + a * (R() - 0.5) * 1.4, z + a * (R() - 0.5) * 1.4], ...K]; };
const stadLis = finF('rma', ['LISBOA 2014', 'FINAL', 'LISBOA 2014', 'FINAL']);
// ---------- 2014 · 90+3': Modrić corner, Ramos header ----------
function P_ramos(t) {
  const ck = 0.55, hit = 1.75; const c = camK(lerp(1.0, 0.7, ease(seg(t, -6.5, 0.3))), PL - 25, 8, -15, PL - 6, 0.9, 1.0, 1400, H * 0.5); const ex = [];
  xtra(c, t, preK([[0, PL - 1.6, PW - 0.6], [ck - 0.02, PL - 0.7, PW - 0.6], [ck + 0.5, PL - 1.2, PW - 1.2]], 0.35, 1), RMA(MODRIC), [PL - 9, 0], ex, ACT.kick(ck, { power: 0.9 }));
  const rK = preK([[0, PL - 15, 3.5], [0.9, PL - 13.5, 3.0], [hit - 0.08, PL - 9.6, 0.9], [hit + 0.4, PL - 8.8, 0.5], [3.4, PL - 11, -6], [5, PL - 15, -9]], 1.4, 2);
  xtra(c, t, rK, RMA(RAMOS), tt => tt < 2.3 ? [PL, 0] : null, ex, ACT.any(ACT.head(hit), ACT.cel(2.4, F_ARMS_UP)));
  xtra(c, t, preK([[0, PL - 14, 1.4], [hit - 0.1, PL - 10.4, 0.2], [3, PL - 10.6, 0.3]], 1.2, 3), ATM(GODIN), [PL - 9, 1], ex, ACT.sad(2.4, HANDS_HEAD));
  xtra(c, t, preK([[0, PL - 9, -2.5], [hit, PL - 8.4, -1.6]], 1.0, 4), ATMG(1), [PL - 9, 1], ex, ACT.sad(2.5, HANDS_HIPS));
  xtra(c, t, preK([[0, PL - 7, 3.6], [hit, PL - 6.6, 2.4]], 0.9, 5), ATMG(2), [PL - 9, 1], ex, ACT.sad(2.6, HANDS_HEAD));
  xtra(c, t, preK([[0, PL - 12, -4.4], [hit, PL - 10.8, -3.2], [3.2, PL - 10.4, -3.4]], 1.3, 6), RMAG(3), [PL, 0], ex, ACT.cel(2.5));
  xtra(c, t, preK([[0, PL - 6.5, -0.4], [hit, PL - 6, -0.8]], 0.9, 7), RMAG(0), [PL, 0], ex, ACT.cel(2.5));
  keeper(c, t, { x: PL - 0.9, set: [[0, 1.6], [hit, 1.0]], diveT: hit + 0.12, dur: 0.5, tz: -2.6, ty: 0.6, reach: 0.5, look: LIVP(COURT, 'gkatm') }, ex);
  const a = [PL - 0.3, 0.17, PW - 0.3], b = [PL - 9.3, 2.35, 0.75], e = [PL + 0.05, 0.6, -2.85];
  const bp = t < ck ? a : ballPos([{ t0: ck, t1: hit, a, b, h: 3.4 }, { t0: hit, t1: hit + 0.42, a: b, b: e, h: -0.4 }, ...netPieces(hit + 0.42, e, 1)], t);
  ex.push(ballR(c, bp, t)); stadLis(c, t, { cheer: t > hit + 0.45 }, ex);
  tagIf(c, rK, t, 'SERGIO RAMOS', seg(t, 0.4, 0.6) * (1 - seg(t, 2.2, 2.4)), '#ffffff', INK);
  tagIf(c, [[0, PL - 1.2, PW - 1.2]], t, 'MODRIĆ', seg(t, 0.0, 0.2) * (1 - seg(t, 0.9, 1.1)), '#ffffff', INK);
}
P_ramos.ev = [['kick', 0.55], ['head', 1.75], ['net', 2.17], ['roar', 2.2]]; P_ramos.dur = 5.0;

// ---------- 1992 · 112': Koeman free kick (Wembley) ----------
const BAR92 = (w, e) => LIVP(w, 'bara', e), SAMG = i => genLook('samp', i);
const KOEMAN = { hair: 'blond', hairCol: '#e6cf8a', skin: SK.pale, num: 4 };
const STOICH = { hair: 'flat', hairCol: '#1a120c', skin: SK.fair, num: 8 };
function P_koeman(t) {
  const kick = 1.3, u = seg(t, kick, kick + 0.55); const mx = PL - 23, mz = 4.5;
  const c = lookCam(mx - 10, 7, mz + 5, PL - 13, -1.5, -0.5, 1050, H * 0.5); const ex = [];
  const kK = [[0, mx - 3.4, mz + 2.2], [kick - 0.7, mx - 3.4, mz + 2.2], [kick - 0.02, mx - 0.45, mz + 0.3], [kick + 0.4, mx + 0.5, mz - 0.1], [3.6, mx + 2.5, mz - 2.5]];
  xtra(c, t, kK, BAR92(KOEMAN, { back: true }), [PL, -2], ex, ACT.any(ACT.kick(kick, { power: 1 }), ACT.cel(2.1, F_ARMS_UP)));
  xtra(c, t, [[0, mx - 1.2, mz - 1.6], [3, mx - 1.2, mz - 1.6]], BAR92(STOICH, { back: true }), [PL, 0], ex, ACT.cel(2.1, F_ARMS_UP));
  wall(c, t, mx + 9.15 * 0.95, mz - 9.15 * 0.3 + 0.4, 4, i => SAMG(i), kick + 0.05, ex);
  keeper(c, t, { x: PL - 0.6, set: [[0, 0.3], [kick, 0.0]], diveT: kick + 0.18, dur: 0.5, tz: -3.4, ty: 0.6, reach: 0.55, look: LIVP({ hair: 'slick', hairCol: '#2a1a10', skin: SK.olive, num: 1 }, 'gksamp') }, ex);
  const p0 = [mx + 0.5, 0.17, mz], p1 = [PL + 0.05, 0.55, -3.05];
  const bp = t < kick ? p0 : u < 1 ? [lerp(p0[0], p1[0], u), lerp(p0[1], p1[1], u) + 0.9 * 4 * u * (1 - u), lerp(p0[2], p1[2], u) - 0.6 * Math.sin(u * Math.PI)] : ballPos(netPieces(kick + 0.55, p1, 1), t);
  ex.push(ballR(c, bp, t)); wembleyF(c, t, { cheer: t > kick + 0.6, crowd: 'wem92', flags: null, boards: ['WEMBLEY', 'FINAL 1992', 'LONDON'] }, ex);
  tagIf(c, kK, t, 'RONALD KOEMAN', seg(t, 0.1, 0.3) * (1 - seg(t, 1.0, 1.2)), '#ff7a1a', INK);
  if (t > kick + 0.7) bigText(W / 2, 190, '1–0!', seg(t, kick + 0.7, kick + 0.85), 160, '#ffd23f', -5);
}
P_koeman.ev = [['whistle', 0.6], ['kick', 1.3], ['net', 1.85], ['roar', 1.9]]; P_koeman.dur = 4.0;

// ---------- 2002 · 45': Roberto Carlos loops it, Zidane's left-foot volley (Hampden) ----------
const B04G = i => genLook('b04', i);
const ZIDANE = { hair: 'buzz', bald: true, hairCol: '#4a3424', skin: SK.olive, num: 5 };
const RCARLOS = { hair: 'none', skin: SK.brown, num: 3 };
const stadHam = finF('ham', ['GLASGOW 2002', 'FINAL', 'GLASGOW 2002', 'FINAL']);
function P_zidane(t) {
  const cr = 0.6, vo = 2.15, net = 2.5;
  const c = lookCam(PL - 27, 4.2, 5, panT(PL - 21, PL - 10, t, 0.5, 2.3), 1.9, lerp(-15, -3, ease(seg(t, 0.5, 2.2))), 1250, H * 0.5); const ex = [];
  const rK = [[0, PL - 26, -27], [cr - 0.02, PL - 22.4, -26.2], [cr + 0.4, PL - 21.6, -25.8], [3.6, PL - 20, -24]];
  xtra(c, t, rK, RMA(RCARLOS), [PL - 15, -4], ex, ACT.any(ACT.kick(cr, { left: true, power: 0.8 }), ACT.cel(2.8, F_ARMS_UP)));
  const zK = [[0, PL - 19, -4.8], [vo - 0.4, PL - 16.6, -4.2], [vo - 0.02, PL - 15.9, -3.9], [vo + 0.35, PL - 15.4, -3.7], [4.4, PL - 18, -9]];
  xtra(c, t, zK, RMA(ZIDANE), tt => tt < vo + 0.6 ? [PL, 1] : null, ex, ACT.any((tt, st, lo) => tt > vo - 0.32 && tt < vo + 0.7 ? { pose: kickPose(tt - vo, runCyc(lo.ph, 0.5), { left: true, power: 1, after: IDLE }), hy: 0.1 * Math.sin(seg(tt, vo - 0.2, vo + 0.2) * Math.PI) } : null, ACT.cel(2.9, F_ARMS_UP)));
  xtra(c, t, [[0, PL - 13, -6], [vo, PL - 13.6, -4.8]], B04G(0), [PL - 16, -4], ex, ACT.sad(2.9, HANDS_HIPS));
  xtra(c, t, [[0, PL - 10, 1], [vo, PL - 11, -0.6]], B04G(2), [PL - 16, -4], ex, ACT.sad(3.0, HANDS_HEAD));
  xtra(c, t, [[0, PL - 9, -8], [vo, PL - 10, -6.2]], B04G(4), [PL - 16, -4], ex);
  keeper(c, t, { x: PL - 0.9, set: [[0, -1.2], [vo, -0.6]], diveT: vo + 0.08, dur: 0.48, tz: 2.9, ty: 2.1, reach: 0.6, look: LIVP({ hair: 'flat', hairCol: '#c9a660', skin: SK.pale, num: 1 }, 'gkb04') }, ex);
  const a = [PL - 21.9, 0.17, -25.9], vp = [PL - 15.35, 1.05, -3.75], gp = [PL + 0.05, 2.15, 2.95];
  const bp = t < cr ? a : ballPos([{ t0: cr, t1: vo, a, b: vp, h: 8.5 }, { t0: vo, t1: net, a: vp, b: gp, h: 0.5 }, ...netPieces(net, gp, 1)], t);
  ex.push(ballR(c, bp, t)); stadHam(c, t, { cheer: t > net + 0.05 }, ex);
  tagIf(c, zK, t, 'ZIDANE', seg(t, 0.1, 0.3) * (1 - seg(t, vo - 0.4, vo - 0.2)), '#ffffff', INK);
  tagIf(c, rK, t, 'ROBERTO CARLOS', seg(t, 0.0, 0.2) * (1 - seg(t, 1.2, 1.4)), '#ffffff', INK);
  if (t > net + 0.4) bigText(W / 2, 190, '2–1!', seg(t, net + 0.4, net + 0.55), 160, '#ffd23f', -5);
}
P_zidane.ev = [['kick', 0.6], ['kick', 2.15], ['net', 2.5], ['roar', 2.55]]; P_zidane.dur = 4.6;

// ---------- 2018 · 64': Marcelo cross, Bale's bicycle kick (Kyiv) ----------
const LFC = (w, e) => LIVP(w, 'lfc', e), LFCG = i => genLook('lfc', i);
const BALE = { hair: 'long', hairCol: '#3a2614', skin: SK.fair, beard: 'short', beardCol: '#3a2614', num: 11 };
const MARCELO = { hair: 'curly', hairCol: '#120c08', skin: SK.brown, num: 12 };
const KARIUS = { hair: 'slick', hairCol: '#c9a660', skin: SK.fair, num: 1 };
const stadKyiv = finF('kyiv', ['KYIV 2018', 'FINAL', 'KYIV 2018', 'FINAL']);
// bicycle kick: back to goal, body tips back, kicking leg scissors over the top
const BK = [[-0.45, null], [-0.25, { tor: -60, arch: -6, head: -24, fx: 0.7, lL1: 70, lL2: 110, lR1: 100, lR2: 120, aL1: 120, aL2: 150, aR1: 60, aR2: 100 }],
  [-0.05, { tor: 150, arch: -6, head: -30, fx: 0.7, lL1: 30, lL2: 60, lR1: -40, lR2: -10, aL1: 60, aL2: 100, aR1: 200, aR2: 230 }],
  [0.05, { tor: 175, arch: -4, head: -30, fx: 0.7, lL1: 60, lL2: 90, lR1: -90, lR2: -80, aL1: 70, aL2: 110, aR1: 210, aR2: 240 }],
  [0.3, { tor: 180, arch: 0, head: -20, fx: 0.7, lL1: 30, lL2: 10, lR1: 10, lR2: 0, aL1: 120, aL2: 150, aR1: 220, aR2: 250 }],
  [0.6, { tor: 182, head: -40, fx: 0.7, lL1: 12, lL2: 2, lR1: 0, lR2: -6, aL1: 140, aL2: 170, aR1: 200, aR2: 220 }]];
function bikePose(dt, run) { const K = BK.map(([tt, p]) => [tt, p || run]); return keyT(K, dt); }
function P_bale(t) {
  const cr = 0.5, hit = 1.6, net = 1.95;
  const c = camK(0.72, PL - 22, 3.6, -12.5, PL - 6, 1.4, 1.2, 1500, H * 0.5); const ex = [];
  xtra(c, t, [[0, PL - 18, -27], [cr - 0.02, PL - 15.6, -25.4], [cr + 0.4, PL - 15, -25]], RMA(MARCELO), [PL - 11, 0], ex, ACT.kick(cr, { left: true, power: 0.8 }));
  const bK = [[0, PL - 13.5, 2.4], [hit - 0.5, PL - 11.8, 1.6], [hit, PL - 11.6, 1.5], [hit + 0.6, PL - 11.8, 1.6], [2.6, PL - 11.8, 1.6], [4.6, PL - 14, -2]];
  xtra(c, t, bK, RMA(BALE), tt => tt < hit + 0.9 ? [PL - 20, 3] : null, ex, (tt, st, lo) => {
    if (tt > hit - 0.45 && tt < hit + 0.8) return { pose: bikePose(tt - hit, lo.pose), hy: tt < hit + 0.3 ? 1.1 * Math.sin(seg(tt, hit - 0.3, hit + 0.3) * Math.PI) : -0.55 * seg(tt, hit + 0.3, hit + 0.55) };
    if (tt >= hit + 0.8 && tt < 2.6) return { pose: mixPose(BK[5][1], { tor: -90, head: -10, fx: 0.4, lL1: 70, lL2: 120, lR1: 100, lR2: 120, aL1: -120, aL2: -110, aR1: -60, aR2: -70 }, seg(tt, hit + 0.8, 2.4)), hy: -0.55 * (1 - seg(tt, hit + 0.8, 2.4)), look: { expr: 'joy' } };
    if (tt >= 2.6) return { pose: F_ARMS_UP, look: { expr: 'joy' } }; return null; });
  xtra(c, t, [[0, PL - 12, 3.8], [hit, PL - 11.2, 3.0]], LFCG(0), [PL - 11, 1], ex, ACT.sad(2.4, HANDS_HEAD, 'shock'));
  xtra(c, t, [[0, PL - 9, -1], [hit, PL - 9.4, -0.6]], LFCG(3), [PL - 11, 1], ex, ACT.sad(2.5, HANDS_HIPS, 'shock'));
  xtra(c, t, [[0, PL - 8, 5], [hit, PL - 8.6, 4.2]], RMAG(1), [PL, 0], ex, ACT.cel(2.3));
  keeper(c, t, { x: PL - 1.0, set: [[0, -1.0], [hit, 0.2]], diveT: hit + 0.12, dur: 0.48, tz: 2.9, ty: 1.9, reach: 0.55, look: LIVP(KARIUS, 'gklfc') }, ex);
  const a = [PL - 15.3, 0.17, -25.2], b = [PL - 11.5, 2.05, 1.5], e = [PL + 0.05, 1.95, 2.9];
  const bp = t < cr ? a : ballPos([{ t0: cr, t1: hit, a, b, h: 4.2 }, { t0: hit, t1: net, a: b, b: e, h: 0.4 }, ...netPieces(net, e, 1)], t);
  ex.push(ballR(c, bp, t)); stadKyiv(c, t, { cheer: t > net + 0.05 }, ex);
  tagIf(c, bK, t, 'GARETH BALE', seg(t, 0.1, 0.3) * (1 - seg(t, hit - 0.5, hit - 0.3)), '#ffffff', INK);
  if (t > net + 0.4) bigText(W / 2, 190, '2–1!', seg(t, net + 0.4, net + 0.55), 160, '#ffd23f', -5);
}
P_bale.ev = [['kick', 0.5], ['kick', 1.6], ['net', 1.95], ['roar', 2.0]]; P_bale.dur = 4.2;

// ---------- 2012 · 88': Mata corner, Drogba's near-post header (Munich) ----------
const CHE = (w, e) => LIVP(w, 'che', e), CHEG = i => genLook('che', i), BAYG12 = i => genLook('bay12', i);
const DROGBA = { hair: 'buzz', hairCol: '#120c08', skin: SK.deep, beard: 'short', beardCol: '#120c08', num: 11 };
const MATA = { hair: 'flat', hairCol: '#1a120c', skin: SK.olive, beard: 'thin', beardCol: '#1a120c', num: 10 };
const NEUER = { hair: 'flat', hairCol: '#c9a660', skin: SK.fair, num: 1 };
const stadMun = finF('che', ['MÜNCHEN 2012', 'FINAL', 'MÜNCHEN 2012', 'FINAL']);
function P_drogba(t) {
  const ck = 0.55, hit = 1.55; const c = camK(0.7, PL - 24, 7, 13, PL - 6, 0.9, -2.5, 1450, H * 0.5); const ex = [];
  xtra(c, t, [[0, PL - 1.6, -PW + 0.6], [ck - 0.02, PL - 0.7, -PW + 0.6], [ck + 0.5, PL - 1.2, -PW + 1.2]], CHE(MATA), [PL - 6, 0], ex, ACT.kick(ck, { power: 0.9, left: true }));
  const dK = [[0, PL - 10, 1.5], [hit - 0.1, PL - 5.6, -1.8], [hit + 0.4, PL - 5.0, -2.0], [3.2, PL - 8, -6], [5, PL - 12, -8]];
  xtra(c, t, dK, CHE(DROGBA), tt => tt < 2.2 ? [PL, 0] : null, ex, ACT.any(ACT.head(hit), ACT.cel(2.3, F_ARMS_UP)));
  xtra(c, t, [[0, PL - 9, 0.5], [hit, PL - 6.4, -1.0]], BAYG12(0), [PL - 6, -2], ex, ACT.sad(2.3, HANDS_HEAD, 'shock'));
  xtra(c, t, [[0, PL - 8, 3], [hit, PL - 7.6, 2.2]], BAYG12(2), [PL - 6, -2], ex, ACT.sad(2.4, HANDS_HIPS));
  xtra(c, t, [[0, PL - 11, -3], [hit, PL - 9.4, -2.6]], CHEG(1), [PL, 0], ex, ACT.cel(2.3));
  keeper(c, t, { x: PL - 0.8, set: [[0, -0.6], [hit, -1.6]], diveT: hit + 0.08, dur: 0.45, tz: -3.4, ty: 2.0, reach: 0.3, look: LIVP(NEUER, 'gkbay12') }, ex);
  const a = [PL - 0.3, 0.17, -PW + 0.3], b = [PL - 5.3, 2.35, -1.9], e = [PL + 0.05, 2.1, -3.1];
  const bp = t < ck ? a : ballPos([{ t0: ck, t1: hit, a, b, h: 2.6 }, { t0: hit, t1: hit + 0.22, a: b, b: e }, ...netPieces(hit + 0.22, e, 1)], t);
  ex.push(ballR(c, bp, t)); stadMun(c, t, { cheer: t > hit + 0.25 }, ex);
  tagIf(c, dK, t, 'DIDIER DROGBA', seg(t, 0.3, 0.5) * (1 - seg(t, 2.0, 2.2)), '#ffffff', INK);
  if (t > hit + 0.5) bigText(W / 2, 190, '1–1!', seg(t, hit + 0.5, hit + 0.65), 160, '#ffd23f', -5);
}
P_drogba.ev = [['kick', 0.55], ['head', 1.55], ['net', 1.77], ['roar', 1.8]]; P_drogba.dur = 4.6;

// ---------- 1987 · 77': Madjer's backheel (Vienna) ----------
const POR = (w, e) => LIVP(w, 'por', e), BAY87G = i => genLook('bay87', i);
const MADJER = { hair: 'curly', hairCol: '#120c08', skin: SK.tan, mus: true, num: 8 };
const JUARY = { hair: 'curly', hairCol: '#120c08', skin: SK.dark, num: 16 };
const PFAFF = { hair: 'flat', hairCol: '#3a2614', skin: SK.fair, mus: true, num: 1 };
const stadVie = finF('vie', ['WIEN 1987', 'FINAL', 'WIEN 1987', 'FINAL']);
const BHEEL = [[-0.4, null], [-0.15, { tor: -72, head: 10, fx: 0.7, lL1: 96, lL2: 92, lR1: 70, lR2: 80, aL1: 40, aL2: 60, aR1: 140, aR2: 120 }],
  [0, { tor: -66, head: 20, fx: 0.7, lL1: 98, lL2: 94, lR1: 120, lR2: 175, aL1: 30, aL2: 60, aR1: 150, aR2: 120 }],
  [0.2, { tor: -70, head: 30, fx: 0.7, lL1: 96, lL2: 92, lR1: 130, lR2: 190, aL1: 30, aL2: 60, aR1: 150, aR2: 120 }], [0.55, null]];
function P_madjer(t) {
  const cr = 0.5, hit = 1.45, net = 1.72; const c = camK(0.72, PL - 16, 4.5, 14, PL - 2, 0.7, -1, 1500, H * 0.5); const ex = [];
  xtra(c, t, [[0, PL - 6, 16], [cr - 0.02, PL - 5.6, 15.2], [cr + 0.4, PL - 5.2, 14.8]], POR(JUARY), [PL - 5, 0], ex, ACT.kick(cr, { power: 0.6 }));
  const mK = [[0, PL - 9, -3], [hit - 0.3, PL - 4.6, -0.6], [hit, PL - 4.4, -0.5], [hit + 0.5, PL - 4.4, -0.5], [3.4, PL - 7, 3]];
  xtra(c, t, mK, POR(MADJER), tt => tt < hit + 0.7 ? [PL - 12, -1] : null, ex, (tt, st, lo) => {
    if (tt > hit - 0.4 && tt < hit + 0.55) { const K = BHEEL.map(([q, p]) => [q, p || lo.pose]); return { pose: keyT(K, tt - hit) }; } if (tt > 2.2) return { pose: mixPose(lo.pose, F_ARMS_UP, seg(tt, 2.2, 2.5)), look: { expr: 'joy' } }; return null; });
  xtra(c, t, [[0, PL - 6, -2.5], [hit, PL - 4.9, -1.6]], BAY87G(0), [PL - 5, 8], ex, ACT.sad(2.2, HANDS_HEAD, 'shock'));
  xtra(c, t, [[0, PL - 8.5, -5], [hit, PL - 7.4, -3.6]], BAY87G(2), [PL - 5, 8], ex, ACT.sad(2.3, HANDS_HIPS));
  keeper(c, t, { x: PL - 1.6, set: [[0, 1.6], [hit - 0.3, 1.2]], diveT: hit + 0.02, dur: 0.45, tz: -1.4, ty: 0.3, reach: 0.25, look: LIVP(PFAFF, 'gkbay87') }, ex);
  const a = [PL - 5.2, 0.17, 14.8], b = [PL - 4.75, 0.17, -0.2], e = [PL + 0.05, 0.25, 0.9];
  const bp = t < cr ? a : ballPos([{ t0: cr, t1: hit, a, b, h: 0.3 }, { t0: hit, t1: net, a: b, b: e }, ...netPieces(net, e, 1)], t);
  ex.push(ballR(c, bp, t)); stadVie(c, t, { cheer: t > net + 0.05 }, ex);
  tagIf(c, mK, t, 'RABAH MADJER', seg(t, 0.1, 0.3) * (1 - seg(t, 1.1, 1.3)), '#1d3f9a', '#ffffff');
  if (t > net + 0.2) { const q = P(c, [PL - 4.4, 0.4, -0.5]); if (q) tag(q[0], q[1] - 170, 'BACKHEEL!', seg(t, net + 0.2, net + 0.35), '#ffd23f', INK, 50, -6); }
  if (t > net + 0.7) bigText(W / 2, 190, '1–1', seg(t, net + 0.7, net + 0.85), 150, '#ffffff', -5);
}
P_madjer.ev = [['kick', 0.5], ['soft', 1.45], ['net', 1.72], ['roar', 1.75]]; P_madjer.dur = 3.8;

// ---------- penalties ----------
const MU08 = (w, e) => LIVP(w, 'mu08', e);
const TERRY = { hair: 'flat', hairCol: '#2a1a10', skin: SK.fair, num: 26, armband: '#ffd23f' };
const VDSAR = { hair: 'none', skin: SK.pale, num: 1 };
const stadMos = finF('mos', ['MOSCOW 2008', 'FINAL', 'MOSCOW 2008', 'FINAL']);
function rain(t, n = 220, a = 0.35) { const R = rng(31); ctx.save(); ctx.strokeStyle = `rgba(200,215,235,${a})`; ctx.lineWidth = 2; ctx.beginPath();
  for (let i = 0; i < n; i++) { const x = R() * (W + 200) - 100, sp = 1600 + R() * 800, y = ((t * sp + R() * 2000) % (H + 200)) - 100; ctx.moveTo(x, y); ctx.lineTo(x - 14, y + 46); } ctx.stroke(); ctx.restore(); }
function P_terry(t) { // the slip: plant foot goes, ball clips the outside of the post
  const kick = 1.3; const c = penalty(t, { kick, cam: lookCam(PL - 19.5, 3.0, -7.5, PL - 3, 1.1, 0.8, 1550, H * 0.5), tlook: Object.assign(LIVP(TERRY, 'che'), {}), gk: LIVP(VDSAR, 'gkmu08'), gz: 2.6, gy: 0.6, reach: 0.75, stad: stadMos, cheer: kick + 0.4,
    saved: (k, s0) => [{ t0: k, t1: k + 0.34, a: s0, b: [PL + 0.05, 1.0, -3.72] }, { t0: k + 0.34, t1: k + 1.0, a: [PL + 0.05, 1.0, -3.72], b: [PL + 2.4, 0.17, -7.2], h: 0.4 }],
    pre: (tt, st, lo) => tt > kick + 0.06 ? { pose: mixPose(kickPose(tt - kick, IDLE, { power: 0.6 }), F_FALL, seg(tt, kick + 0.06, kick + 0.35)), hy: -0.55 * seg(tt, kick + 0.1, kick + 0.45), look: { expr: 'shock' } } : null });
  rain(t); if (t > kick + 0.36) stamp(W / 2, 170, 'POST!', seg(t, kick + 0.36, kick + 0.5), '#e23b2e', -6, 90);
  const k1 = seg(t, 0.0, 0.3) * (1 - seg(t, kick - 0.2, kick)); if (k1 > 0) tag(W / 2, H - 140, 'SCORE AND CHELSEA WIN', k1, '#034694', '#ffffff', 50, -3);
}
P_terry.ev = [['kick', 1.3], ['clang', 1.64], ['ooh', 1.7], ['roar', 1.9]]; P_terry.dur = 3.6;
const STE86 = (w, e) => LIVP(w, 'ste', e);
const DUCK = { hair: 'curly', hairCol: '#2a1a10', skin: SK.fair, mus: true, num: 1 };
const stadSev = finF('sev', ['SEVILLA 1986', 'FINAL', 'SEVILLA 1986', 'FINAL']);
function P_duck(t) {
  const kick = 1.3; penalty(t, { kick, tlook: genLook('barh', 2), gk: LIVP(DUCK, 'gkste'), gz: -2.5, gy: 0.8, reach: 0.85, stad: stadSev, cheer: kick + 0.4,
    saved: (k, s0) => [{ t0: k, t1: k + 0.36, a: s0, b: [PL - 0.5, 0.75, -2.2] }, { t0: k + 0.36, t1: k + 0.95, a: [PL - 0.5, 0.75, -2.2], b: [PL - 4.5, 0.17, -5.5], h: 0.7 }],
    after: ACT.sad(2.0, HANDS_HEAD, 'shock') });
  if (t > kick + 0.36) stamp(W / 2, 170, 'SAVED!', seg(t, kick + 0.36, kick + 0.5), '#2f9e4a', -6, 90);
}
P_duck.ev = [['kick', 1.3], ['save', 1.66], ['roar', 1.7]]; P_duck.dur = 3.2;
const ARS = (w, e) => LIVP(w, 'ars', e);
const GABRIEL = { hair: 'slick', hairCol: '#120c08', skin: SK.tan, beard: 'short', beardCol: '#120c08', num: 6 };
const stadBud = finF('bud', ['BUDAPEST 2026', 'FINAL', 'BUDAPEST 2026', 'FINAL']);
function P_gabriel(t) {
  const kick = 1.3; penalty(t, { kick, tlook: ARS(GABRIEL), gk: LIVP({ hair: 'flat', hairCol: '#1a120c', skin: SK.fair, num: 30 }, 'gkpsg'), gz: 2.4, gy: 0.7, reach: 0.75, stad: stadBud, cheer: kick + 0.5,
    saved: (k, s0) => [{ t0: k, t1: k + 0.38, a: s0, b: [PL + 0.05, 2.95, -0.9] }, { t0: k + 0.38, t1: k + 1.3, a: [PL + 0.05, 2.95, -0.9], b: [PL + 9, 7.5, -1.8] }],
    after: ACT.sad(2.0, HANDS_HEAD, 'shock') });
  if (t > kick + 0.4) stamp(W / 2, 170, 'OVER!', seg(t, kick + 0.4, kick + 0.55), '#e23b2e', -6, 90);
  const k1 = seg(t, 0.0, 0.3) * (1 - seg(t, kick - 0.2, kick)); if (k1 > 0) tag(W / 2, H - 140, 'GABRIEL · MUST SCORE', k1, '#ef0107', '#ffffff', 50, -3);
}
P_gabriel.ev = [['kick', 1.3], ['ooh', 1.7], ['roar', 1.8]]; P_gabriel.dur = 3.8;

// ---------- shoot-out board for any final ----------
function shootBoard(t, t0, names, cols, shots, bg) {
  if (bg) bg(t); else navyBG(t); const u = t - t0; const k = seg(u, 0, 0.3); if (k <= 0) return; const s = eBack(k);
  ctx.save(); ctx.translate(W / 2, H / 2 + 10); ctx.scale(s, s); const bw = 1500, bh = 560;
  ctx.fillStyle = 'rgba(0,0,0,0.4)'; rrect(-bw / 2 + 16, -bh / 2 + 18, bw, bh, 30); ctx.fill(); ctx.fillStyle = 'rgba(10,14,30,0.95)'; ctx.strokeStyle = INK; ctx.lineWidth = 8; rrect(-bw / 2, -bh / 2, bw, bh, 30); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#ffd23f'; rrect(-bw / 2, -bh / 2, bw, 100, 30); ctx.fill(); ctx.fillRect(-bw / 2, -bh / 2 + 50, bw, 50); ctx.stroke();
  ctx.fillStyle = INK; ctx.font = 'italic 900 56px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('PENALTY SHOOT-OUT', 0, -bh / 2 + 52);
  names.forEach((n, r) => { const y = -bh / 2 + 210 + r * 190; ctx.fillStyle = cols[r]; ctx.textAlign = 'left'; fitFont(n, 420, 56, '900'); ctx.fillText(n, -bw / 2 + 50, y);
    let j = 0, sc = 0; const nmax = Math.max(...[0, 1].map(q => shots.filter(z => z[0] === q).length)), sp = Math.min(150, 820 / nmax); for (const [tm, ok, ts, nm] of shots) { if (tm !== r) continue; const x = -230 + j * sp + sp / 2; j++; const kk = seg(t, ts, ts + 0.25);
      ctx.strokeStyle = '#5a6070'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(x, y, Math.min(50, sp * 0.42), 0, 7); ctx.stroke(); if (kk <= 0) continue; if (ok) sc++;
      ctx.save(); ctx.translate(x, y); ctx.scale(eBack(kk) * Math.min(1, sp * 0.0084), eBack(kk) * Math.min(1, sp * 0.0084)); ctx.fillStyle = ok ? '#2fa36b' : '#e23b2e'; ctx.strokeStyle = INK; ctx.beginPath(); ctx.arc(0, 0, 50, 0, 7); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); if (ok) { ctx.moveTo(-22, 2); ctx.lineTo(-6, 20); ctx.lineTo(24, -18); } else { ctx.moveTo(-18, -18); ctx.lineTo(18, 18); ctx.moveTo(18, -18); ctx.lineTo(-18, 18); } ctx.stroke();
      if (nm) { ctx.fillStyle = '#9fd0ff'; ctx.textAlign = 'center'; fitFont(nm, (sp - 12) / Math.min(1, sp * 0.0084), 22, '800'); ctx.fillText(nm, 0, 80); } ctx.restore(); }
    ctx.fillStyle = '#ffd23f'; ctx.font = '900 80px Inter'; ctx.textAlign = 'center'; ctx.fillText(String(sc), bw / 2 - 70, y); });
  ctx.restore();
}
// ---------- 2025: five goals, one by one ----------
function fiveNil(t, t0, goals) { // goals: [[t, name, min]]
  const u = t - t0; photoBG('y25doue', t, 0.7, 30);
  const k = seg(u, 0, 0.3); if (k <= 0) return; const n = goals.filter(g => t >= g[0]).length;
  ctx.save(); ctx.translate(W / 2, 290); ctx.scale(1.35, 1.35); scoreboardLED(0, 0, k, [['PARIS SG', n], ['INTER', 0]], 'MUNICH · 31 MAY 2025'); ctx.restore();
  goals.forEach(([tg, nm, mn], i) => { const kk = seg(t, tg - 0.1, tg + 0.2); if (kk <= 0) return; const x = 230 + i * 365, y = 700;
    ctx.save(); ctx.globalAlpha = clamp(kk * 2); ctx.translate(x, y + 30 * (1 - eOut(kk))); ctx.fillStyle = 'rgba(10,14,30,0.85)'; ctx.strokeStyle = INK; ctx.lineWidth = 6; rrect(-170, -150, 340, 300, 22); ctx.fill(); ctx.stroke();
    bigEars(0, -40, 0.5, 0.4); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; fitFont(nm, 310, 46, '900'); ctx.fillText(nm, 0, 70); ctx.fillStyle = '#ffd23f'; ctx.font = '800 44px "JetBrains Mono"'; ctx.fillText(mn, 0, 118); ctx.restore(); });
  if (n === 5) ribbon(W / 2, 960, 'BIGGEST WIN IN A FINAL', seg(t, goals[4][0] + 0.8, goals[4][0] + 1.1), '#ffd23f', INK, 60, -2);
}

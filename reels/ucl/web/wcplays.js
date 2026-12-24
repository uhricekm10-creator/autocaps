// ===== the plays of the 2022 final, staged from the real footage. Argentina attack +PL in Argentina plays, France attack +PL in France plays =====
const lus = (c, t, cheer, ex) => lusF(c, t, { cheer }, ex);
const STAR = { tor: -88, head: -4, fx: 0, lL1: 150, lL2: 160, lR1: 52, lR2: 48, aL1: 172, aL2: 182, aR1: 8, aR2: -2 };
const PULL = { tor: -70, head: -6, fx: 0.6, lL1: 110, lL2: 80, lR1: 60, lR2: 100, aL1: 10, aL2: 0, aR1: 20, aR2: 10 };
const ARM_UP = { aR1: -95, aR2: -100 };
const REF = () => LIVP({ hair: 'buzz', hairCol: '#3a2a1a', skin: SK.fair }, 'refo');
const tagIf = (c, keys, t, txt, k, bg = '#ffffff', fg = INK) => { if (k <= 0) return; const s = trk(keys, t); lab3(c, [s.x, 2.55, s.z], txt, k, bg, fg); };
const panT = (a, b, t, t0, t1) => lerp(a, b, ease(seg(t, t0, t1)));

// ---------- 120+3': the long ball, Kolo Muani through, Martínez spreads and saves with his left leg ----------
function P_save(t) {
  const shot = 3.0, hitT = 3.13;
  const pan = ease(seg(t, -0.5, 2.9)); const c = lookCam(lerp(PL - 38, PL - 24, pan), 7.5, 17, lerp(PL - 27, PL - 7, pan), 0.8, lerp(2, 0, pan), lerp(1500, 1650, pan), H * 0.5); const ex = [];
  const kmK = [[-4.5, PL - 37, -5], [0, PL - 33.5, -1.5], [1.6, PL - 22.8, 1.6], [shot, PL - 11.2, 0.5], [shot + 0.35, PL - 10.2, 0.3], [5.5, PL - 11, 1.6]];
  xtra(c, t, kmK, FRA(KOLO), tt => tt < 3.5 ? [PL, 0] : null, ex, ACT.any(ACT.kick(shot, { power: 1 }), ACT.sad(3.6, HANDS_HEAD)));
  xtra(c, t, [[-4.5, PL - 33, -2], [0, PL - 31, -1], [1.0, PL - 26.6, 0.4], [1.7, PL - 25.8, 0.8], [3.6, PL - 17, 1.0]], ARG(OTAMENDI), tt => tt < 1.3 ? [PL - 40, 0] : [PL, 0], ex, ACT.head(1.12));
  xtra(c, t, [[-4.5, PL - 27, 9], [0, PL - 26, 8], [3.1, PL - 14, 3.4], [4.5, PL - 12, 2.6]], ARG(ROMERO), [PL, 0], ex, ACT.cel(4.0, F_ARMS_UP));
  xtra(c, t, [[-4.5, PL - 30, -9], [0, PL - 29, -8], [3.1, PL - 17, -4], [4.5, PL - 14, -3]], ARG(MOLINA), [PL, 0], ex, ACT.cel(4.1, F_ARMS_UP));
  xtra(c, t, [[-4.5, PL - 44, -4], [0, PL - 40, -3], [3.1, PL - 22, -1]], FRA(MBAPPE), [PL, 0], ex, ACT.sad(3.7, HANDS_HEAD));
  // Martínez rushes out, then the star jump
  const emK = [[-4.5, PL - 1.0, 0.3], [1.5, PL - 1.6, 0.6], [2.85, PL - 6.6, 0.3]], es = trk(emK, t);
  let pose, hy = 0; if (t < 2.8) { const lo = locoPose(es, t, 1); pose = lo.pose; hy = lo.hy; } else { pose = mixPose(READY, STAR, seg(t, 2.8, 2.98)); hy = 0.12 * Math.sin(seg(t, 2.8, 3.3) * Math.PI);
    if (t > 3.9) pose = mixPose(pose, F_ARMS_UP, seg(t, 3.9, 4.2)); }
  ex.push(fig(c, [es.x, hy, es.z], pose, EMI({ front: true, dir: 1, expr: t > 3.9 ? 'joy' : t > 2.8 ? 'strain' : 'focus' }), 1.05));
  const lb = [PL - 52, 0.17, -6], land = [PL - 23.6, 0.17, 1.6];
  const bp = ballPos([{ t0: -9, t1: 0, a: lb, b: lb }, { t0: 0, t1: 1.3, a: lb, b: land, h: 9 }, { t0: 1.3, t1: 1.6, a: land, b: [PL - 22.2, 0.17, 1.55], h: 0.4 }], Math.min(t, 1.6));
  let b = bp; if (t > 1.6 && t <= shot) b = dribble(trk(kmK, t), 0.55);
  const s0 = dribble(trk(kmK, shot), 0.55), hp = [PL - 6.4, 0.35, -0.55];
  if (t > shot) b = ballPos([{ t0: shot, t1: hitT, a: s0, b: hp }, { t0: hitT, t1: hitT + 0.9, a: hp, b: [PL + 1.2, 0.3, -9.5], h: 1.4 }], t);
  ex.push(ballR(c, b, t)); lus(c, t, t > 3.5, ex);
  tagIf(c, kmK, t, 'KOLO MUANI', seg(t, 0.9, 1.2) * (1 - seg(t, 2.6, 2.8)), '#1f2a52', '#ffffff');
  if (t > hitT) { const k = seg(t, hitT + 0.05, hitT + 0.2); stamp(W / 2, 160, 'SAVED!', k, '#2f9e4a', -8, 96); }
}
P_save.ev = [['kick', 0], ['head', 1.12], ['kick', 3.0], ['save', 3.13], ['roar', 3.3]]; P_save.dur = 5.5;

// ---------- 23': Di María skips past Dembélé, is clipped -> penalty ----------
function P_dmfoul(t) {
  const c = lookCam(panT(PL - 32, PL - 26, t, 0, 2.6), 6.5, -31, panT(PL - 22, PL - 15, t, 0, 2.6), 0.8, -12, 1850, H * 0.52); const ex = [];
  const dK = [[0, PL - 26, -21], [1.4, PL - 19.5, -17.5], [2.2, PL - 16.2, -14.2], [2.6, PL - 15, -12.8], [2.75, PL - 14.6, -12.4]];
  xtra(c, t, dK, ARG(DIMA22), [PL, 0], ex, ACT.fall(2.65));
  xtra(c, t, [[0, PL - 24, -15], [1.2, PL - 20.5, -16.2], [2.2, PL - 17.4, -14.5], [2.65, PL - 15.6, -13.1]], FRA(DEMBELE22), tt => [trk(dK, tt).x, trk(dK, tt).z], ex, (tt, st, lo) => tt > 2.45 && tt < 3.4 ? { pose: mixPose(lo.pose, F_TACKLE, seg(tt, 2.45, 2.6) * (1 - seg(tt, 3.0, 3.4))) } : tt > 3.4 ? { pose: F_SHRUG, look: { expr: 'shock' } } : null);
  xtra(c, t, [[0, PL - 13, -6], [3, PL - 13.5, -9]], FRA(KOUNDE), [PL - 16, -14], ex);
  xtra(c, t, [[0, PL - 11, 1], [3, PL - 11.5, -3]], FRA(VARANE), [PL - 16, -14], ex);
  xtra(c, t, [[0, PL - 20, -4], [2.4, PL - 18, -6]], ARG(JULIAN), [PL, 0], ex, ACT.cel(4.0, F_POINT));
  xtra(c, t, [[0, PL - 28, -10], [4.5, PL - 23, -10]], REF(), [PL - 15, -12.6], ex, (tt, st, lo) => tt > 4.0 ? { pose: mixPose(lo.pose, F_POINT, seg(tt, 4.0, 4.2)) } : null);
  keeper(c, t, { x: PL - 0.7, set: [[0, -1.0], [2.5, -2.4]], look: LLO() }, ex);
  const bp = t < 2.65 ? dribble(trk(dK, t), 0.6) : ballPos([{ t0: 2.65, t1: 3.8, a: dribble(trk(dK, 2.65), 0.6), b: [PL - 9.5, 0.17, -9] }], t);
  ex.push(ballR(c, bp, t)); lus(c, t, t > 4.2, ex);
  tagIf(c, dK, t, 'DI MARÍA', seg(t, 0.4, 0.7) * (1 - seg(t, 2.5, 2.65)), '#ffffff');
  if (t > 4.4) stamp(W / 2, 170, 'PENALTY!', seg(t, 4.4, 4.55), '#e23b2e', -8, 90);
}
P_dmfoul.ev = [['soft', 0.5], ['ooh', 2.7], ['whistle', 4.3], ['cheer', 4.4]]; P_dmfoul.dur = 5.4;

// ---------- penalties in the final ----------
function P_messipen22(t) { penalty(t, { cam: lookCam(PL - 19.5, 3.0, -7.5, PL - 3, 1.1, 0.8, 1550, H * 0.5), tlook: ARG(MESSI22), gk: LLO(), left: true, gz: -2.6, gy: 0.6, bz: 2.7, by: 0.3, after: ACT.cel(2.0, F_ARMS_UP), stad: lusF }); if (t > 2.4) stamp(W / 2, 170, '1–0', seg(t, 2.4, 2.55), '#75aadb', -6, 90); }
P_messipen22.ev = [['kick', 1.3], ['net', 1.62], ['roar', 1.65]]; P_messipen22.dur = 3.6;
function P_mbapen1(t) { penalty(t, { cam: lookCam(PL - 19.5, 3.0, -7.5, PL - 3, 1.1, 0.8, 1550, H * 0.5), tlook: FRA(MBAPPE), gk: EMI(), gz: -2.4, gy: 0.4, reach: 0.72, bz: -2.85, by: 0.25, after: ACT.cel(2.0, F_ARMS_UP), stad: lusF, cheer: 99 }); if (t > 2.0) stamp(W / 2, 170, '2–1', seg(t, 2.0, 2.15), '#1f2a52', -6, 90); }
P_mbapen1.ev = [['kick', 1.3], ['net', 1.62], ['ooh', 1.7]]; P_mbapen1.dur = 3.4;
function P_mbapen2(t) { penalty(t, { cam: lookCam(PL - 19.5, 3.0, -7.5, PL - 3, 1.1, 0.8, 1550, H * 0.5), tlook: FRA(MBAPPE), gk: EMI(), gz: -2.5, gy: 0.4, reach: 0.78, bz: -2.9, by: 0.2, after: ACT.cel(2.0, F_ARMS_UP), stad: lusF, cheer: 99 }); if (t > 2.0) stamp(W / 2, 170, '3–3', seg(t, 2.0, 2.15), '#1f2a52', -6, 100); }
P_mbapen2.ev = [['kick', 1.3], ['net', 1.62], ['ooh', 1.7]]; P_mbapen2.dur = 3.4;
function P_montiel(t) { penalty(t, { cam: lookCam(PL - 19.5, 3.0, -7.5, PL - 3, 1.1, 0.8, 1550, H * 0.5), tlook: ARG(MONTIEL), gk: LLO(), gz: 2.6, gy: 0.6, bz: -2.7, by: 0.3, after: ACT.cel(1.9, F_ARMS_UP), stad: lusF });
  const k1 = seg(t, -1.9, -1.6) * (1 - seg(t, 1.0, 1.2)); if (k1 > 0) tag(W / 2, H - 170, 'GONZALO MONTIEL', k1, '#ffffff', INK, 60, -3);
  const k2 = seg(t, -0.6, -0.3) * (1 - seg(t, 1.0, 1.2)); if (k2 > 0) tag(W / 2, H - 70, 'GAVE AWAY THE 3–3 PENALTY', k2, '#e23b2e', '#ffffff', 42, 2); }
P_montiel.ev = [['kick', 1.3], ['net', 1.62], ['roar', 1.65]]; P_montiel.dur = 4.5;

// ---------- 36': Messi flick -> Álvarez -> Mac Allister -> Di María ----------
function P_teamgoal(t) {
  const fl = 0.5, rA = 1.7, pA = 3.8, rM = 4.85, sq = 6.5, sh = 7.9, net = 8.15;
  const meK = [[0, -3, 7.5], [fl, -2.4, 7.6], [2.5, 2, 6], [9.5, 12, 4]];
  const alK = [[0, 2, 17], [rA, 7.2, 16.4], [pA, 12.8, 16.6], [9.5, 26, 15]];
  const maK = [[0, 8, 6], [pA, 22, 10], [rM, 29.6, 10.6], [sq, PL - 14.3, 7.6], [sq + 0.4, PL - 13, 7.2], [9.5, PL - 11, 4]];
  const dmK = [[0, 10, -12], [sq, PL - 16, -6.5], [sh, PL - 10.3, -3.6], [sh + 0.4, PL - 9.4, -3.2], [9.5, PL - 12, -10]];
  const b0 = [-14, 0.17, 4.5], bM = dribble(trk(meK, fl), 0.4), bA = dribble(trk(alK, rA), 0.5);
  let bp;
  if (t < fl) bp = ballPos([{ t0: -0.6, t1: fl, a: b0, b: bM }], t);
  else if (t < rA) bp = ballPos([{ t0: fl, t1: rA, a: bM, b: bA, h: 0.6 }], t);
  else if (t < pA) bp = dribble(trk(alK, t), 0.55);
  else if (t < rM) bp = ballPos([{ t0: pA, t1: rM, a: dribble(trk(alK, pA), 0.55), b: dribble(trk(maK, rM), 0.5) }], t);
  else if (t < sq) bp = dribble(trk(maK, t), 0.55);
  else bp = ballPos([{ t0: sq, t1: sh, a: dribble(trk(maK, sq), 0.55), b: [PL - 9.75, 0.17, -3.3] }, { t0: sh, t1: net, a: [PL - 9.75, 0.17, -3.3], b: [PL + 0.05, 0.45, 1.9] }, ...netPieces(net, [PL + 0.05, 0.45, 1.9], 1)], t);
  const bx = clamp(bp[0], -6, PL - 12), c = lookCam(bx - 9, 13, -31, bx + 4, 0, 3, 1650, H * 0.5); const ex = [];
  xtra(c, t, meK, ARG(MESSI22), tt => tt < 2 ? [8, 16] : [PL, 0], ex, ACT.any(ACT.kick(fl, { left: true, power: 0.4 }), ACT.cel(net + 0.3, F_ARMS_UP)));
  xtra(c, t, alK, ARG(JULIAN), tt => tt < pA + 0.3 ? null : [PL, 0], ex, ACT.any(ACT.kick(pA, { power: 0.7 }), ACT.cel(net + 0.3, F_ARMS_UP)));
  xtra(c, t, maK, ARG(MACA), tt => tt > sq ? [PL - 10, -3.5] : null, ex, ACT.any(ACT.kick(sq, { power: 0.6 }), ACT.cel(net + 0.25, F_ARMS_UP)));
  xtra(c, t, dmK, ARG(DIMA22), tt => tt < net + 0.2 ? null : [PL - 30, -10], ex, ACT.any(ACT.kick(sh, { left: true, power: 0.8 }), ACT.cel(net + 0.3, F_ARMS_UP)));
  xtra(c, t, [[0, 10, 14], [rA, 10, 15.5], [pA, 14.5, 15], [9.5, 24, 12]], FRA(UPA), tt => [bp[0], bp[2]], ex, ACT.sad(net + 0.5, HANDS_HIPS));
  xtra(c, t, [[0, 18, 4], [sq, PL - 15.5, 4.5], [sh, PL - 12, 2.5]], FRA(VARANE), tt => [bp[0], bp[2]], ex, ACT.sad(net + 0.5, HANDS_HEAD));
  xtra(c, t, [[0, 14, -4], [sq, PL - 17, -1.5], [sh, PL - 12.2, -1.2]], FRA(KOUNDE), tt => [bp[0], bp[2]], ex, ACT.sad(net + 0.5, HANDS_HIPS));
  xtra(c, t, [[0, 4, 2], [pA, 14, 6], [sq, 26, 6.5]], FRA(RABIOT), tt => [bp[0], bp[2]], ex);
  xtra(c, t, [[0, 0, -4], [sq, 20, -5]], FRA(GRIEZ), tt => [bp[0], bp[2]], ex);
  xtra(c, t, [[0, 6, -16], [sq, PL - 20, -12], [sh, PL - 16, -8]], FRA(THERNANDEZ), tt => [bp[0], bp[2]], ex);
  keeper(c, t, { x: PL - 0.8, set: [[0, 1], [sq, 3.2], [sq + 0.5, -1.6], [sh, -2.2]], diveT: sh + 0.03, dur: 0.45, tz: 0.8, ty: 0.4, reach: 0.55, look: LLO() }, ex);
  ex.push(ballR(c, bp, t)); lus(c, t, t > net, ex);
  tagIf(c, meK, t, 'MESSI', seg(t, 0.1, 0.3) * (1 - seg(t, 1.6, 1.8)), '#ffd23f');
  tagIf(c, alK, t, 'ÁLVAREZ', seg(t, 1.4, 1.6) * (1 - seg(t, 3.9, 4.1)), '#ffffff');
  tagIf(c, maK, t, 'MAC ALLISTER', seg(t, 4.6, 4.8) * (1 - seg(t, 6.5, 6.7)), '#ffffff');
  tagIf(c, dmK, t, 'DI MARÍA', seg(t, 6.6, 6.8) * (1 - seg(t, 8.0, 8.2)), '#ffffff');
  if (t > 8.75) stamp(W / 2, 170, '2–0', seg(t, 8.75, 8.9), '#75aadb', -6, 100);
}
P_teamgoal.ev = [['soft', -0.6], ['soft', 0.5], ['soft', 3.8], ['soft', 6.5], ['kick', 7.9], ['net', 8.15], ['roar', 8.2]]; P_teamgoal.dur = 9.5;

// ---------- 80': Otamendi pulls down Kolo Muani ----------
function P_otafoul(t) {
  const fall = 1.45; const c = lookCam(PL - 28, 6, 24, panT(PL - 22, PL - 14, t, 0, 1.4), 0.6, 7, 1500, H * 0.5); const ex = [];
  const kK = [[0, PL - 25, 12], [1.3, PL - 15, 7.6], [1.55, PL - 13.8, 7.0]];
  xtra(c, t, kK, FRA(KOLO), [PL, 0], ex, ACT.fall(fall));
  const oK = [[0, PL - 26.6, 13], [1.35, PL - 16.2, 8.2], [1.6, PL - 15.2, 7.6]];
  xtra(c, t, oK, ARG(OTAMENDI), [PL, 0], ex, (tt, st, lo) => tt > 1.1 && tt < 1.6 ? { pose: mixPose(lo.pose, PULL, seg(tt, 1.1, 1.25)) } : tt >= 1.6 ? { pose: mixPose(PULL, F_SHRUG, seg(tt, 1.9, 2.2)), look: { expr: 'shock' } } : null);
  xtra(c, t, [[0, PL - 12, 2], [2, PL - 12.5, 4]], ARG(ROMERO), [PL - 14, 7], ex, ACT.sad(2.1, HANDS_HEAD));
  xtra(c, t, [[0, PL - 18, -4], [2, PL - 15, -2]], FRA(MBAPPE), [PL, 0], ex, ACT.cel(2.2, F_POINT));
  xtra(c, t, [[0, PL - 30, 2], [2.6, PL - 24, 4]], REF(), [PL - 14, 7], ex, (tt, st, lo) => tt > 1.9 ? { pose: mixPose(lo.pose, F_POINT, seg(tt, 1.9, 2.1)) } : null);
  keeper(c, t, { x: PL - 0.7, set: [[0, 1.5], [1.4, 3.0]], look: EMI() }, ex);
  const bp = t < 1.4 ? dribble(trk(kK, t), 0.6) : ballPos([{ t0: 1.4, t1: 2.6, a: dribble(trk(kK, 1.4), 0.6), b: [PL - 9, 0.17, 4.8] }], t);
  ex.push(ballR(c, bp, t)); lus(c, t, false, ex);
  tagIf(c, kK, t, 'KOLO MUANI', seg(t, 0.0, 0.2) * (1 - seg(t, 0.6, 0.75)), '#1f2a52', '#ffffff');
  tagIf(c, oK, t, 'OTAMENDI', seg(t, 0.8, 0.95) * (1 - seg(t, 1.45, 1.6)), '#ffffff');
  if (t > 2.4) stamp(W / 2, 170, 'PENALTY!', seg(t, 2.4, 2.55), '#e23b2e', -8, 90);
}
P_otafoul.ev = [['ooh', 1.5], ['whistle', 1.9]]; P_otafoul.dur = 3.4;

// ---------- 81': Mbappé – Thuram – Mbappé volley ----------
function P_volley(t) {
  const ps = 0.5, hd = 2.0, vo = 2.8, net = 3.02;
  const c = lookCam(PL - 32, 7, -20, panT(PL - 19, PL - 9, t, 0.3, 3), 0.8, -3, 1500, H * 0.5); const ex = [];
  const mK = [[0, PL - 26, -9], [ps, PL - 24.4, -8.2], [vo, PL - 15.6, -6.6], [vo + 0.35, PL - 14.8, -6.4], [4.6, PL - 18, -12]];
  xtra(c, t, mK, FRA(MBAPPE), tt => tt < vo + 0.6 ? [PL, -1] : null, ex, ACT.any(ACT.kick(ps, { power: 0.5 }), (tt, st, lo) => tt > vo - 0.3 && tt < vo + 0.6 ? { pose: kickPose(tt - vo, runCyc(lo.ph, 0.7), { power: 1, after: IDLE }), hy: 0.25 * Math.sin(seg(tt, vo - 0.2, vo + 0.3) * Math.PI) } : null, ACT.cel(3.4, F_ARMS_UP)));
  const thK = [[0, PL - 19, -2], [hd, PL - 16.8, -3.2], [4, PL - 15, -4]];
  xtra(c, t, thK, FRA(THURAM), tt => tt < hd + 0.2 ? [PL - 24, -8] : [PL, 0], ex, ACT.any(ACT.head(hd), ACT.cel(3.4, F_ARMS_UP)));
  xtra(c, t, [[0, PL - 16, 0], [hd, PL - 15.8, -2.2]], ARG(OTAMENDI), [PL - 20, -6], ex, ACT.sad(3.3, HANDS_HEAD));
  xtra(c, t, [[0, PL - 13, -9], [vo, PL - 13.8, -7.5]], ARG(MOLINA), [PL - 16, -7], ex, ACT.sad(3.3, HANDS_HIPS));
  xtra(c, t, [[0, PL - 12, 3], [vo, PL - 12.5, -1]], ARG(ROMERO), [PL - 16, -7], ex, ACT.sad(3.4, HANDS_HEAD));
  keeper(c, t, { x: PL - 0.9, set: [[0, -1.5], [vo, -2.2]], diveT: vo + 0.06, dur: 0.45, tz: 2.6, ty: 0.9, reach: 0.6, look: EMI() }, ex);
  const pa = dribble(trk(mK, ps), 0.5), hp = [PL - 16.6, 2.1, -3.25], vp = [PL - 15.1, 0.75, -6.4], gp = [PL + 0.05, 0.7, 2.9];
  const bp = t < ps ? dribble(trk(mK, t), 0.5) : ballPos([{ t0: ps, t1: hd, a: pa, b: hp, h: 3.2 }, { t0: hd, t1: vo, a: hp, b: vp, h: 1.4 }, { t0: vo, t1: net, a: vp, b: gp }, ...netPieces(net, gp, 1)], t);
  ex.push(ballR(c, bp, t)); lus(c, t, false, ex);
  tagIf(c, thK, t, 'THURAM', seg(t, 0.6, 0.8) * (1 - seg(t, 2.1, 2.3)), '#1f2a52', '#ffffff');
  tagIf(c, mK, t, 'MBAPPÉ', seg(t, 0.0, 0.2) * (1 - seg(t, 0.6, 0.8)) + seg(t, 2.3, 2.45) * (1 - seg(t, 3.0, 3.1)), '#1f2a52', '#ffffff');
  if (t > 3.8) bigText(W / 2, 200, '2–2!', seg(t, 3.8, 3.95), 170, '#ffd23f', -5);
}
P_volley.ev = [['soft', 0.5], ['head', 2.0], ['kick', 2.8], ['net', 3.02], ['roar', 3.1]]; P_volley.dur = 4.6;

// ---------- 90+7': Lloris tips Messi's shot over ----------
function P_tipover(t) {
  const sh = 0.9, sv = 1.42; const c = lookCam(PL - 27, 3.6, -10, PL - 6, 1.3, 1.8, 1600, H * 0.52); const ex = [];
  const mK = [[0, PL - 25, 2], [sh, PL - 21.6, 3.4], [sh + 0.4, PL - 20.8, 3.6], [3, PL - 20, 3]];
  xtra(c, t, mK, ARG(MESSI22), [PL, 1], ex, ACT.any(ACT.kick(sh, { left: true, power: 1 }), ACT.sad(2.0, HANDS_HEAD, 'shock')));
  xtra(c, t, [[0, PL - 18, 1], [sh, PL - 19, 2.4]], FRA(TCHOUA), [PL - 21, 3.4], ex);
  xtra(c, t, [[0, PL - 13, 6], [sh, PL - 13, 5]], ARG(LAUTARO), [PL, 0], ex, ACT.sad(2.0, HANDS_HEAD, 'shock'));
  xtra(c, t, [[0, PL - 11, 0], [2, PL - 11.5, 1]], FRA(UPA), [PL - 20, 3], ex);
  keeper(c, t, { x: PL - 0.7, set: [[0, 0.2], [sh, 0.4]], diveT: sh + 0.12, dur: 0.45, tz: 2.9, ty: 2.4, reach: 0.72, look: LLO() }, ex);
  const s0 = dribble(trk(mK, sh), 0.5), tp = [PL - 0.55, 2.38, 2.4];
  const bp = t < sh ? dribble(trk(mK, t), 0.5) : ballPos([{ t0: sh, t1: sv, a: s0, b: tp, h: 0.3 }, { t0: sv, t1: sv + 0.5, a: tp, b: [PL + 2.6, 3.2, 3.0], h: 0.6 }, { t0: sv + 0.5, t1: sv + 1.0, a: [PL + 2.6, 3.2, 3.0], b: [PL + 4.5, 0.17, 3.2] }], t);
  ex.push(ballR(c, bp, t)); lus(c, t, false, ex);
  tagIf(c, mK, t, 'MESSI', seg(t, 0, 0.2) * (1 - seg(t, 0.9, 1.0)), '#ffd23f');
  if (t > sv + 0.15) stamp(W / 2, 170, 'TIPPED OVER!', seg(t, sv + 0.15, sv + 0.3), '#1f2a52', -6, 80);
}
P_tipover.ev = [['kick', 0.9], ['save', 1.42], ['ooh', 1.5]]; P_tipover.dur = 3;

// ---------- 108': Lautaro shoots, Lloris saves, Messi pokes it in, Koundé clears from behind the line ----------
function P_108(t) {
  const sh = 0.6, sv = 0.86, pk = 1.6, ln = 1.95, cl = 2.08;
  const c = lookCam(PL - 20, 4.6, 13, PL - 3.5, 0.8, 0.8, 1700, H * 0.5); const ex = [];
  const lK = [[0, PL - 14, 9], [sh, PL - 12.2, 7.2], [sh + 0.4, PL - 11.5, 6.8], [4, PL - 9, 3]];
  xtra(c, t, lK, ARG(LAUTARO), [PL, 0], ex, ACT.any(ACT.kick(sh, { power: 1 }), ACT.cel(2.6, F_ARMS_UP)));
  const mK = [[0, PL - 12.5, 1.5], [pk, PL - 5.7, 1.35], [pk + 0.4, PL - 4.8, 1.2], [4, PL - 6, 6]];
  xtra(c, t, mK, ARG(MESSI22), tt => tt < 2.5 ? [PL, 0.5] : null, ex, ACT.any(ACT.kick(pk, { power: 0.5 }), ACT.cel(2.5, F_ARMS_UP)));
  const kK = [[0, PL - 3, -3.5], [ln - 0.15, PL - 0.4, 0.05], [cl, PL + 0.15, 0.2], [4, PL - 0.6, 0.4]];
  xtra(c, t, kK, FRA(KOUNDE), [PL - 10, 6], ex, ACT.any(ACT.slide(ln - 0.15, cl + 0.25), ACT.kick(cl, { power: 0.8 }), ACT.sad(2.8, HANDS_HEAD)));
  xtra(c, t, [[0, PL - 9, 4], [2, PL - 7, 3]], FRA(UPA), [PL - 5, 1], ex, ACT.sad(2.6, HANDS_HIPS));
  xtra(c, t, [[0, PL - 9, -3], [2, PL - 6.5, -1.5]], FRA(VARANE), [PL - 5, 1], ex, ACT.sad(2.7, HANDS_HEAD));
  keeper(c, t, { x: PL - 1.0, set: [[0, 1.4], [sh, 2.0]], diveT: sh + 0.02, dur: 0.4, tz: 4.2, ty: 0.4, reach: 0.5, look: LLO() }, ex);
  const s0 = dribble(trk(lK, sh), 0.5), svp = [PL - 1.1, 0.3, 2.8], rb = [PL - 5.2, 0.17, 1.3], lp = [PL + 0.3, 0.3, 0.3];
  const bp = t < sh ? dribble(trk(lK, t), 0.5) : ballPos([{ t0: sh, t1: sv, a: s0, b: svp }, { t0: sv, t1: pk, a: svp, b: rb, h: 0.8 }, { t0: pk, t1: ln, a: rb, b: lp }, { t0: ln, t1: cl, a: lp, b: [PL + 0.35, 0.2, 0.3] }, { t0: cl, t1: cl + 0.9, a: [PL + 0.35, 0.2, 0.3], b: [PL - 12, 0.17, 9], h: 3 }], t);
  ex.push(ballR(c, bp, t)); lus(c, t, t > 2.5, ex);
  tagIf(c, lK, t, 'LAUTARO', seg(t, 0, 0.2) * (1 - seg(t, 0.7, 0.85)), '#ffffff');
  tagIf(c, mK, t, 'MESSI', seg(t, 1.1, 1.3) * (1 - seg(t, 1.65, 1.8)), '#ffd23f');
  tagIf(c, kK, t, 'KOUNDÉ', seg(t, 1.8, 1.9) * (1 - seg(t, 2.5, 2.7)), '#1f2a52', '#ffffff');
}
P_108.ev = [['kick', 0.6], ['save', 0.86], ['kick', 1.6], ['kick', 2.08], ['roar', 2.5]]; P_108.dur = 4;

// ---------- 116': Mbappé's shot hits Montiel's arm ----------
function P_handball(t) {
  const sh = 0.6, hit = 0.76; const c = lookCam(PL - 26, 3.6, -14, PL - 14.6, 1.3, -2.6, 1600, H * 0.52); const ex = [];
  const mK = [[0, PL - 20, -6], [sh, PL - 17.6, -3.6], [sh + 0.4, PL - 17, -3.3], [3, PL - 16, -2]];
  xtra(c, t, mK, FRA(MBAPPE), [PL, 0], ex, ACT.any(ACT.kick(sh, { power: 1 }), ACT.cel(1.4, F_POINT)));
  const gK = [[0, PL - 13.2, -1.4], [sh, PL - 14.3, -2.3], [3, PL - 14.4, -2.4]];
  xtra(c, t, gK, ARG(MONTIEL), tt => tt < 1.3 ? [PL - 17.6, -3.6] : [PL - 30, -2], ex, (tt, st, lo) => tt > 0.45 && tt < 1.3 ? { pose: mixPose(lo.pose, Object.assign({}, IDLE, { tor: -100, head: 20, aR1: -110, aR2: -120, aL1: 120, aL2: 100 }), seg(tt, 0.45, 0.6)) } : tt >= 1.3 ? { pose: mixPose(lo.pose, HANDS_HEAD, seg(tt, 1.3, 1.5)), look: { expr: 'shock' } } : null);
  xtra(c, t, [[0, PL - 12, 3], [2, PL - 12, 2]], ARG(OTAMENDI), [PL - 17, -3], ex);
  xtra(c, t, [[0, PL - 10, -8], [2, PL - 11, -6]], FRA(KOLO), [PL - 14, -2], ex, ACT.cel(1.6, F_ARMS_UP));
  xtra(c, t, [[0, PL - 30, 4], [2.5, PL - 25, 2]], REF(), [PL - 14, -2], ex, (tt, st, lo) => tt > 1.6 ? { pose: mixPose(lo.pose, F_POINT, seg(tt, 1.6, 1.8)) } : null);
  keeper(c, t, { x: PL - 0.8, set: [[0, -0.5], [sh, -1.0]], look: EMI() }, ex);
  const s0 = dribble(trk(mK, sh), 0.5), hp = [PL - 14.25, 1.75, -2.15];
  const bp = t < sh ? dribble(trk(mK, t), 0.5) : ballPos([{ t0: sh, t1: hit, a: s0, b: hp }, { t0: hit, t1: hit + 0.8, a: hp, b: [PL - 9, 0.17, -7], h: 0.8 }], t);
  ex.push(ballR(c, bp, t)); lus(c, t, false, ex);
  tagIf(c, gK, t, 'MONTIEL', seg(t, 0.66, 0.74) * (1 - seg(t, 1.5, 1.65)), '#ffffff');
  tagIf(c, mK, t, 'MBAPPÉ', seg(t, 0.0, 0.2) * (1 - seg(t, 0.5, 0.58)), '#1f2a52', '#ffffff');
  if (t > 0.78 && t < 1.5) { const q = P(c, hp); if (q) { ctx.save(); ctx.strokeStyle = '#ffd23f'; ctx.lineWidth = 8; ctx.globalAlpha = seg(t, 0.78, 0.9) * (1 - seg(t, 1.35, 1.5)); ctx.beginPath(); ctx.arc(q[0], q[1], 70 + 10 * Math.sin(t * 20), 0, 7); ctx.stroke(); ctx.restore(); } }
  if (t > 1.9) stamp(W / 2, 170, 'PENALTY!', seg(t, 1.9, 2.05), '#e23b2e', -8, 90);
}
P_handball.ev = [['kick', 0.6], ['save', 0.76], ['whistle', 1.6], ['ooh', 1.7]]; P_handball.dur = 3;

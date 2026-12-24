// ===== new plays (local time t = 0 at play start), attacking the +x goal =====
// each play: P_x(t, o) draws the scene; P_x.ev = sound events [[type, t]]; P_x.dur
const ACT = {
  kick: (tk, o = {}) => (tt, st, lo) => tt > tk - 0.32 && tt < tk + 0.7 ? { pose: kickPose(tt - tk, runCyc(lo.ph, o.run ?? 0.8), o) } : null,
  head: th => (tt, st, lo) => tt > th - 0.5 && tt < th + 0.6 ? { pose: headerPose(tt - th, lo.pose), hy: headerHy(tt - th) } : null,
  cel: (t0, pose = F_ARMS_UP) => (tt, st, lo) => tt > t0 ? { pose: mixPose(lo.pose, pose, seg(tt, t0, t0 + 0.3)), look: { expr: 'joy' } } : null,
  sad: (t0, pose = HANDS_HEAD, expr = 'sad') => (tt, st, lo) => tt > t0 ? { pose: mixPose(lo.pose, pose, seg(tt, t0, t0 + 0.4)), look: { expr } } : null,
  fall: (t0) => (tt, st, lo) => tt > t0 ? { pose: mixPose(lo.pose, F_FALL, seg(tt, t0, t0 + 0.3)), hy: -0.55 * seg(tt, t0 + 0.1, t0 + 0.45) } : null,
  slide: (t0, t1) => (tt, st, lo) => tt > t0 && tt < t1 ? { pose: mixPose(lo.pose, SLIDE, seg(tt, t0, t0 + 0.18)), hy: -0.55 * seg(tt, t0, t0 + 0.18) } : null,
  any: (...fs) => (tt, st, lo) => { for (const f of fs) { const r = f && f(tt, st, lo); if (r) return r; } return null; },
};
const KNEE = { tor: -86, head: -14, fx: 0.4, lL1: 0, lL2: 92, lR1: 0, lR2: 92, aL1: -150, aL2: -150, aR1: -30, aR2: -30 };
const WAVE = (tt) => ({ tor: -86, head: -10, fx: 0.5, lL1: 100, lL2: 92, lR1: 80, lR2: 88, aL1: -120 + 30 * Math.sin(tt * 9), aL2: -100 + 40 * Math.sin(tt * 9), aR1: -60 - 30 * Math.sin(tt * 9), aR2: -80 - 40 * Math.sin(tt * 9) });
const wave = t0 => (tt, st, lo) => tt > t0 ? { pose: mixPose(lo.pose, WAVE(tt), seg(tt, t0, t0 + 0.3)), look: { expr: 'joy' } } : null;
const ballR = (c, p, t) => ballItem(c, p, t * 11);
// standing / shuffling extra player: keys [[t,x,z]...]
function xtra(c, t, keys, look, face, ex, act) { return actor(c, t, { keys, look: Object.assign({ expr: 'focus' }, look), face, act }, ex); }
// a defensive wall of n players at (x, z0..), jumping at tj
function wall(c, t, x, z0, n, looks, tj, ex, dz = 0.72) {
  for (let i = 0; i < n; i++) { const ju = seg(t, tj, tj + 0.5), j = ju > 0 && ju < 1 ? Math.sin(ju * Math.PI) * 0.45 : 0;
    const wp = ju > 0 && ju < 1 ? mixPose(H_COCK, { tor: -90, aL1: 60, aL2: 120, aR1: 120, aR2: 60 }, 0.5) : { tor: -90, head: 0, fx: 0, lL1: 98, lL2: 92, lR1: 82, lR2: 88, aL1: 60, aL2: 120, aR1: 120, aR2: 60 };
    ex.push(fig(c, [x + i * 0.06, j, z0 + i * dz], wp, Object.assign({}, looks(i), { front: true, expr: 'focus' }), 1.05)); }
}
const goalFX = (t, tg, score, min) => { stamp(W / 2, 150, 'GOAL!', seg(t, tg + 0.08, tg + 0.22), '#e23b2e', -8, 90); };
const lab3 = (c, p, txt, k, bg = '#ffffff', fg = INK, size = 30) => { const q = P(c, p); if (q && q[0] > 80 && q[0] < W - 80 && q[1] > 80) nameTag(q[0], q[1], txt, k, bg, fg, size); };
// ---------- generic cameras ----------
const camSide = (x, z = 0, f = 1500) => lookCam(x - 6, 13, -PW - 16, x + 2, 0.5, z, f, H * 0.55);
const cam34 = (tx, tz, f = 1500, h = 11) => lookCam(tx - 22, h, tz - 16, tx, 0.6, tz, f, H * 0.52);
const camBehind = (px, pz, f = 1400) => lookCam(px - 11, 5.5, pz * 0.8, PL, 1.0, pz * 0.15, f, H * 0.5);
const camGoal = (z = 0, f = 1500) => lookCam(PL - 8, 4.4, z + 16, PL - 8, 0.8, z, f * 0.82, H * 0.5);

// ================= #4 extras =================
// Dembélé's last-minute miss at Camp Nou (2019 first leg)
function P_dembele(t, o = {}) {
  const pass = 0.55, shot = 2.25; const c = lookCam(PL - 31, 8, 15, PL - 10, 0.5, 0, 1700, H * 0.5); const ex = [];
  xtra(c, t, [[0, PL - 30, -7], [pass, PL - 29.2, -6.6], [3.5, PL - 25, -5]], BAR1(MESSI), [PL - 15, 1], ex, ACT.kick(pass, { power: 0.6 }));
  const dK = [[0, PL - 26, 7], [pass, PL - 23.5, 5.6], [shot - 0.05, PL - 13.2, 1.6], [shot + 0.5, PL - 11.6, 1.2], [4.5, PL - 11.0, 1.0]];
  xtra(c, t, dK, BAR1(DEMBELE), (tt) => tt < shot + 0.5 ? [PL, 0] : null, ex, ACT.any(ACT.kick(shot, { power: 0.4 }), ACT.sad(3.0, HANDS_HEAD, 'shock')));
  xtra(c, t, [[0, PL - 23, 2.5], [shot, PL - 14.5, 0.4], [4, PL - 13.2, 0]], LIV1(VVD), [PL - 13, 1.6], ex);
  xtra(c, t, [[0, PL - 20, 9], [shot, PL - 15, 4.4]], LIV1(MATIP), [PL - 13, 1.6], ex);
  keeper(c, t, { x: PL - 1.2, set: [[0, 0.2], [shot, 0.8]], diveT: shot + 0.18, dur: 0.45, tz: 1.5, ty: 0.3, reach: 0.35, look: LIP_ALI1() }, ex);
  const p0 = [PL - 29, 0.17, -6.3], p1 = dribble(trk(dK, shot), 0.55);
  const bp = t < pass ? p0 : t < shot ? (t < shot - 0.4 ? ballPos([{ t0: pass, t1: shot - 0.4, a: p0, b: dribble(trk(dK, shot - 0.4), 0.6) }], t) : dribble(trk(dK, t), 0.6)) : ballPos([{ t0: shot, t1: shot + 0.55, a: p1, b: [PL - 1.6, 0.3, 1.35] }, { t0: shot + 0.55, t1: shot + 0.9, a: [PL - 1.6, 0.3, 1.35], b: [PL - 1.3, 0.25, 1.5] }], t);
  ex.push(ballR(c, bp, t)); campF(c, t, { cheer: false }, ex);
  lab3(c, [trk(dK, t).x, 2.5, trk(dK, t).z], 'DEMBÉLÉ', seg(t, 0.2, 0.4) * (1 - seg(t, shot + 0.2, shot + 0.4)), '#ffffff');
  if (t > shot + 0.6) stamp(W / 2, 170, 'SAVED!', seg(t, shot + 0.6, shot + 0.75), '#2f9e4a', -6, 70);
}
P_dembele.ev = [['soft', 0.55], ['kick', 2.25], ['ooh', 2.9]]; P_dembele.dur = 4.6;
// Alisson keeps Liverpool alive (Anfield, first half)
function P_alisson(t) {
  const shot = 1.2; const c = camGoal(-3, 1450); const ex = [];
  const mK = [[0, PL - 22, -9], [shot - 0.05, PL - 16.4, -6.2], [2.5, PL - 15.6, -5.6]];
  xtra(c, t, mK, BAR2(MESSI), [PL, 0], ex, ACT.any(ACT.kick(shot, { left: true }), ACT.sad(1.9, HANDS_HEAD, 'shock')));
  xtra(c, t, [[0, PL - 16, -3], [shot, PL - 14.6, -4.6]], LIV2(VVD), [PL - 16, -6], ex);
  xtra(c, t, [[0, PL - 12, 2], [shot, PL - 11.5, 0.6]], LIV2(MATIP), [PL - 16, -6], ex);
  xtra(c, t, [[0, PL - 13, 6], [shot, PL - 11.8, 4]], BAR2(SUAREZ), [PL, 0], ex);
  keeper(c, t, { x: PL - 0.9, set: [[0, -0.8], [shot, -1.2]], diveT: shot + 0.12, dur: 0.5, tz: 2.6, ty: 1.4, reach: 0.75, look: LIP_ALI2() }, ex);
  const p1 = dribble(trk(mK, shot), 0.55);
  const bp = t < shot ? dribble(trk(mK, t), 0.6) : ballPos([{ t0: shot, t1: shot + 0.42, a: p1, b: [PL - 0.9, 1.4, 1.6], h: 0.4, cz: 0.6 }, { t0: shot + 0.42, t1: shot + 1.0, a: [PL - 0.9, 1.4, 1.6], b: [PL + 1.5, 3.4, 5.2], h: 0.5 }, { t0: shot + 1.0, t1: shot + 1.4, a: [PL + 1.5, 3.4, 5.2], b: [PL + 2.6, 0.17, 6.4] }], t);
  ex.push(ballR(c, bp, t)); anfF(c, t, {}, ex);
  if (t > shot + 0.4) stamp(W / 2, 170, 'WHAT A SAVE!', seg(t, shot + 0.4, shot + 0.55), '#2f9e4a', -6, 70);
}
P_alisson.ev = [['kick', 1.2], ['save', 1.62], ['ooh', 1.8]]; P_alisson.dur = 3.0;

// ================= #3 Barcelona v PSG (2017) =================
const B17 = (w, e) => LIVP(w, 'barh', e), PSG = (w, e) => LIVP(w, 'psg17', e), TRAPPL = () => LIVP(TRAPP, 'gktrapp'), TS17 = () => LIVP(TERST, 'gkts17');
const PSGG = i => genLook('psg17', i), B17G = i => genLook('barh', i);
function P_suarez17(t) { // 3': near-post header
  const cross = 0.9, hit = 1.62; const c = lookCam(PL - 20, 8, -15, PL - 4, 0.8, -2, 1650, H * 0.5); const ex = [];
  xtra(c, t, [[0, PL - 12, -22], [cross, PL - 9.6, -19.6], [3, PL - 8.8, -18.6]], B17(NEYMAR), (tt) => tt > cross + 0.3 ? [PL - 4, -2] : null, ex, ACT.kick(cross, { left: true, power: 0.9 }));
  const sK = [[0, PL - 14, 1], [hit - 0.1, PL - 4.6, -2.3], [hit + 0.4, PL - 3.8, -2.6], [3.6, PL - 6.5, -9]];
  xtra(c, t, sK, B17(SUAREZ), (tt) => tt < 2.2 ? [PL - 2, -2] : null, ex, ACT.any(ACT.head(hit), ACT.cel(2.3, PLANE)));
  xtra(c, t, [[0, PL - 12, -1], [hit, PL - 5.6, -1.4]], PSG(MARQUINHOS), [PL - 4, -2.5], ex, ACT.sad(2.2, HANDS_HIPS));
  xtra(c, t, [[0, PL - 10, 4], [hit, PL - 6.8, 2.2]], PSG(TSILVA), [PL - 4, -2.5], ex, ACT.sad(2.2, HANDS_HEAD));
  xtra(c, t, [[0, PL - 16, 6], [hit, PL - 11, 4]], B17(MESSI), [PL - 4, -2], ex, ACT.cel(2.3));
  keeper(c, t, { x: PL - 0.9, set: [[0, 0.6], [cross + 0.2, -1.6]], diveT: hit + 0.05, dur: 0.5, tz: -3.4, ty: 0.9, reach: 0.45, look: TRAPPL() }, ex);
  const a = [PL - 9.3, 0.17, -19.2], b = [PL - 4.3, 2.35, -2.35];
  const bp = t < cross ? a : ballPos([{ t0: cross, t1: hit, a, b, h: 2.2 }, { t0: hit, t1: hit + 0.22, a: b, b: [PL + 0.05, 0.9, -2.9] }, ...netPieces(hit + 0.22, [PL + 0.05, 0.9, -2.9], 1)], t);
  ex.push(ballR(c, bp, t)); camp17F(c, t, { cheer: t > hit + 0.25 }, ex);
  lab3(c, [trk(sK, t).x, 2.5, trk(sK, t).z], 'SUÁREZ', seg(t, 0.2, 0.4) * (1 - seg(t, hit - 0.2, hit)), '#ffffff');
}
P_suarez17.ev = [['kick', 0.9], ['head', 1.62], ['net', 1.84], ['cheer', 1.9]]; P_suarez17.dur = 3.6;
function P_kurzawa(t) { // 40': Iniesta's back-heel, Kurzawa turns it into his own net
  const heel = 1.0, touch = 1.42; const c = lookCam(PL - 15, 7, 12, PL - 3, 0.6, -5, 1700, H * 0.5); const ex = [];
  const iK = [[0, PL - 12, -14], [heel - 0.05, PL - 2.2, -11.4], [heel + 0.5, PL - 1.6, -11.2], [3.6, PL - 3, -9]];
  xtra(c, t, iK, B17(INIESTA), (tt) => tt < heel + 0.3 ? [PL + 2, -11] : [PL - 4, -4], ex, ACT.any((tt, st, lo) => tt > heel - 0.15 && tt < heel + 0.35 ? { pose: mixPose(lo.pose, { tor: -84, lL1: 96, lL2: 92, lR1: 140, lR2: 60, aL1: 120, aL2: 100, aR1: 60, aR2: 80 }, 1 - Math.abs(tt - heel) / 0.35) } : null, ACT.cel(2.3)));
  const kK = [[0, PL - 7, -6], [touch - 0.2, PL - 2.6, -4.4], [touch + 0.4, PL - 1.6, -3.4], [3.6, PL - 2.2, -3.6]];
  xtra(c, t, kK, PSG(KURZAWA), [PL - 1, -9], ex, ACT.any(ACT.slide(touch - 0.2, 2.6), ACT.sad(2.7, HANDS_HEAD)));
  xtra(c, t, [[0, PL - 13, -9], [touch, PL - 9, -6.4]], PSG(MEUNIER), [PL - 3, -10], ex, ACT.sad(2.2, HANDS_HIPS));
  xtra(c, t, [[0, PL - 14, 0], [touch, PL - 7, -1.8]], B17(SUAREZ), [PL - 2, -4], ex, ACT.cel(2.2));
  keeper(c, t, { x: PL - 0.9, set: [[0, -1.4], [heel, -2.4]], diveT: touch + 0.02, dur: 0.45, tz: -0.2, ty: 0.4, reach: 0.4, look: TRAPPL() }, ex);
  const a = dribble(trk(iK, heel), 0.5), b = [PL - 1.95, 0.17, -4.1];
  const bp = t < heel ? dribble(trk(iK, t), 0.55) : ballPos([{ t0: heel, t1: touch, a, b }, { t0: touch, t1: touch + 0.25, a: b, b: [PL + 0.05, 0.3, -1.8] }, ...netPieces(touch + 0.25, [PL + 0.05, 0.3, -1.8], 1)], t);
  ex.push(ballR(c, bp, t)); camp17F(c, t, { cheer: t > touch + 0.3 }, ex);
  lab3(c, [trk(kK, t).x, 2.5, trk(kK, t).z], 'KURZAWA', seg(t, 0.3, 0.5), '#ffffff'); lab3(c, [trk(iK, t).x, 2.5, trk(iK, t).z], 'INIESTA', seg(t, 0.2, 0.4) * (1 - seg(t, 1.6, 1.8)), '#ffd23f');
  if (t > touch + 0.4) stamp(W / 2, 170, 'OWN GOAL!', seg(t, touch + 0.4, touch + 0.55), '#e23b2e', -6, 74);
}
P_kurzawa.ev = [['soft', 1.0], ['soft', 1.42], ['net', 1.67], ['cheer', 1.7]]; P_kurzawa.dur = 3.6;
// generic penalty: o = { taker, tlook, gk, dive tz, ball tz, ty, stad, saved, rebound }
function penalty(t, o) {
  const kick = o.kick ?? 1.3; const c = o.cam || lookCam(PL - 21, 3.2, -3.2, PL, 1.1, 0.4, 1500, H * 0.5); const ex = [];
  const tK = [[0, PL - 13.6, -2.2], [0.25, PL - 13.6, -2.2], [kick - 0.02, PL - 11.45, -0.3], [kick + 0.4, PL - 10.9, 0]];
  xtra(c, t, tK, Object.assign({}, o.tlook, { back: true }), [PL, 0], ex, ACT.any(o.pre, ACT.kick(kick, { left: !!o.left, power: 1 }), o.after));
  keeper(c, t, { x: PL - 0.25, set: o.wobble ? [[0, 0.0], [0.4, 0.35], [0.8, -0.35], [1.2, 0.2], [kick, 0]] : [[0, 0], [kick, 0]], diveT: kick + 0.02, dur: 0.5, tz: o.gz, ty: o.gy ?? 0.8, reach: o.reach ?? 0.75, look: o.gk }, ex);
  if (o.extra) o.extra(c, t, ex);
  const s0 = [PL - 11, 0.17, 0], s1 = [PL + 0.05, o.by, o.bz];
  const bp = t < kick ? s0 : o.saved ? ballPos(o.saved(kick, s0), t) : ballPos([{ t0: kick, t1: kick + 0.32, a: s0, b: s1 }, ...netPieces(kick + 0.32, s1, 1)], t);
  ex.push(ballR(c, bp, t)); (o.stad || camp17F)(c, t, { cheer: o.cheer != null ? t > o.cheer : (!o.saved && t > kick + 0.35) }, ex);
  return c;
}
function P_messipen(t) { penalty(t, { tlook: B17(MESSI), gk: TRAPPL(), left: true, gz: 2.6, gy: 0.6, bz: -2.7, by: 0.5, after: ACT.cel(2.1, PLANE) }); if (t > 1.7) stamp(W / 2, 170, '3–0', seg(t, 1.7, 1.85), '#e23b2e', -6, 80); }
P_messipen.ev = [['kick', 1.3], ['net', 1.62], ['cheer', 1.65]]; P_messipen.dur = 3.2;
function P_neypen(t) { penalty(t, { tlook: B17(NEYMAR), gk: TRAPPL(), gz: 2.7, gy: 1.4, bz: -2.6, by: 1.9, after: ACT.cel(2.0, F_ARMS_UP) }); if (t > 1.7) stamp(W / 2, 170, '5–1', seg(t, 1.7, 1.85), '#e23b2e', -6, 80); }
P_neypen.ev = [['kick', 1.3], ['net', 1.62], ['cheer', 1.65]]; P_neypen.dur = 3.2;
function P_suarezfall(t) { // 90': Suárez goes down under Marquinhos' challenge
  const c = lookCam(PL - 22, 6, 9, PL - 9, 0.6, -1.5, 1700, H * 0.52); const ex = [];
  const sK = [[0, PL - 19, -6], [0.9, PL - 13.6, -3.2], [1.6, PL - 12.4, -2.6]];
  xtra(c, t, sK, B17(SUAREZ), [PL, -1], ex, ACT.fall(0.95));
  xtra(c, t, [[0, PL - 13, 2], [0.85, PL - 13.2, -2.4], [1.6, PL - 13, -2.2]], PSG(MARQUINHOS), [PL - 14, -3], ex, (tt, st, lo) => tt > 0.7 ? { pose: mixPose(lo.pose, { tor: -70, head: 10, lL1: 60, lL2: 80, lR1: 110, lR2: 100, aL1: 120, aL2: 80, aR1: 60, aR2: 40 }, seg(tt, 0.7, 0.9)) } : null);
  xtra(c, t, [[0, PL - 9, 3], [1.6, PL - 10, 1.5]], PSG(TSILVA), [PL - 13, -2], ex, ACT.sad(1.4, F_ANGRY, 'shock'));
  xtra(c, t, [[0, PL - 1, 4], [1.0, PL - 1, 4], [2, PL - 1, 4]], LIVP({ hair: 'buzz', hairCol: '#3a2614', skin: SK.fair }, 'ref', { num: null }), [PL - 13, -3], ex, (tt) => tt > 1.25 ? { pose: mixPose(F_STAND, F_POINT, seg(tt, 1.25, 1.4)) } : null);
  keeper(c, t, { x: PL - 0.9, z: 0, look: TRAPPL() }, ex);
  ex.push(ballR(c, t < 0.95 ? dribble(trk(sK, t), 0.6) : [PL - 11.8, 0.17, -1.6], t)); camp17F(c, t, { cheer: t > 1.3 }, ex);
  if (t > 1.3) stamp(W / 2, 170, 'PENALTY!', seg(t, 1.3, 1.45), '#e23b2e', -6, 74);
}
P_suarezfall.ev = [['whistle', 1.28], ['cheer', 1.3]]; P_suarezfall.dur = 2.2;
function P_cavani(t) { // 62': Cavani volleys in
  const shot = 1.1; const c = lookCam(PL - 21, 5, 8, PL - 4, 1, -1, 1500, H * 0.5); const ex = [];
  const cK = [[0, PL - 15, 4], [shot - 0.05, PL - 12.6, 2.4], [shot + 0.5, PL - 12, 2.1], [3.2, PL - 15, 6]];
  xtra(c, t, cK, PSG(CAVANI), (tt) => tt < 1.9 ? [PL, 0] : null, ex, ACT.any(ACT.kick(shot, { power: 1 }), ACT.cel(1.9, PLANE)));
  xtra(c, t, [[0, PL - 11, 0], [shot, PL - 10.6, 1.4]], B17(UMTITI), [PL - 13, 2.4], ex, ACT.sad(1.9, HANDS_HEAD));
  xtra(c, t, [[0, PL - 9, 4], [shot, PL - 10.2, 3.6]], B17(PIQUE), [PL - 13, 2.4], ex, ACT.sad(1.9, HANDS_HIPS));
  keeper(c, t, { x: PL - 1.4, set: [[0, 0.8], [shot, 0.4]], diveT: shot + 0.1, dur: 0.45, tz: -2.8, ty: 0.6, reach: 0.55, look: TS17() }, ex);
  const a = [PL - 15, 3.4, 3], b = [PL - 12.1, 0.6, 2.35], e = [PL + 0.05, 0.6, -2.8];
  const bp = ballPos([{ t0: 0, t1: shot, a, b, h: 1.2 }, { t0: shot, t1: shot + 0.3, a: b, b: e }, ...netPieces(shot + 0.3, e, 1)], t);
  ex.push(ballR(c, bp, t)); camp17F(c, t, { cheer: false }, ex);
  lab3(c, [trk(cK, t).x, 2.5, trk(cK, t).z], 'CAVANI', seg(t, 0.2, 0.4), '#ffffff');
  if (t > 1.5) stamp(W / 2, 170, '3–1', seg(t, 1.5, 1.65), '#1d2440', -6, 80);
}
P_cavani.ev = [['kick', 1.1], ['net', 1.4], ['groan', 1.5]]; P_cavani.dur = 3.2;
function P_neyfk(t) { // 88': free kick into the top corner
  const kick = 1.3, u = seg(t, kick, kick + 0.9); const mx = PL - 22.5, mz = -5;
  const c = lookCam(mx - 13, 7.5, mz - 3.5, PL - 3, 0.6, 1.5, 1650, H * 0.5); const ex = [];
  xtra(c, t, [[0, mx - 2.0, mz - 1.4], [kick - 0.6, mx - 2.0, mz - 1.4], [kick - 0.02, mx - 0.4, mz - 0.25], [kick + 0.4, mx + 0.4, mz + 0.1], [3.4, mx + 2, mz + 2]], B17(NEYMAR, { back: true }), [PL, 2], ex, ACT.any(ACT.kick(kick, { power: 1 }), ACT.cel(2.4, F_ARMS_UP)));
  wall(c, t, mx + 9.15 * 0.97, mz + 9.15 * 0.2 - 0.9, 4, i => PSGG(i), kick + 0.05, ex);
  keeper(c, t, { x: PL - 0.6, set: [[0, 0.6], [kick, 0.2]], diveT: kick + 0.45, dur: 0.55, tz: 3.4, ty: 2.25, reach: 0.55, look: TRAPPL() }, ex);
  const p0 = [mx + 0.5, 0.17, mz], p1 = [PL + 0.1, 2.15, 3.15];
  const bp = t < kick ? p0 : u < 1 ? [lerp(p0[0], p1[0], u), lerp(p0[1], p1[1], u) + 3.0 * 4 * u * (1 - u) * (1 - u * 0.3), lerp(p0[2], p1[2], u) - 2.6 * Math.sin(u * Math.PI) * 0.9] : [PL + 0.9, Math.max(0.17, 2.15 - 4.9 * (t - kick - 0.9) ** 2), 3.15];
  ex.push(ballR(c, bp, t)); camp17F(c, t, { cheer: t > kick + 0.92 }, ex);
  if (t > 2.3) stamp(W / 2, 170, '4–1', seg(t, 2.3, 2.45), '#e23b2e', -6, 80);
}
P_neyfk.ev = [['kick', 1.3], ['net', 2.2], ['cheer', 2.25]]; P_neyfk.dur = 3.6;
function P_sergi(t) { // 90+5': Neymar's chip, Sergi Roberto stretches
  const chip = 0.8, hit = 2.05; const c = lookCam(PL - 26, 9, 14, PL - 8, 0.6, -1, 1400, H * 0.5); const ex = [];
  xtra(c, t, [[0, PL - 26, -3], [chip, PL - 24.6, -3.6], [3.5, PL - 21, -1]], B17(NEYMAR), (tt) => tt < 1.6 ? [PL - 8, 1] : null, ex, ACT.any(ACT.kick(chip, { power: 0.7 }), ACT.cel(2.5, F_ARMS_UP)));
  const sK = [[0, PL - 19, 7], [hit - 0.05, PL - 8.7, 2.1], [hit + 0.4, PL - 7.6, 1.6], [4.6, PL - 14, 9]];
  xtra(c, t, sK, B17(SERGI), (tt) => tt < 2.6 ? [PL, 0] : null, ex, ACT.any(ACT.slide(hit - 0.12, hit + 0.45), ACT.kick(hit, { power: 0.7 }), ACT.cel(2.6, PLANE)));
  xtra(c, t, [[0, PL - 17, 1], [hit, PL - 9.6, 0.4]], PSG(MARQUINHOS), [PL - 8.4, 2], ex, ACT.sad(2.5, HANDS_HEAD));
  xtra(c, t, [[0, PL - 16, -4], [hit, PL - 9.8, -2.4]], PSG(KURZAWA), [PL - 8.4, 2], ex, ACT.sad(2.5, HANDS_HIPS));
  xtra(c, t, [[0, PL - 18, 3.5], [hit, PL - 11, 3.8]], B17(SUAREZ), [PL, 0], ex, ACT.cel(2.4));
  keeper(c, t, { x: PL - 1.2, set: [[0, 0.4], [chip + 0.6, 1.6]], diveT: hit + 0.02, dur: 0.45, tz: -0.4, ty: 0.9, reach: 0.4, look: TRAPPL() }, ex);
  const a = [PL - 24.1, 0.17, -3.2], b = [PL - 8.25, 0.7, 2.0], e = [PL + 0.05, 1.2, -1.2];
  const bp = t < chip ? a : ballPos([{ t0: chip, t1: hit, a, b, h: 4.6 }, { t0: hit, t1: hit + 0.28, a: b, b: e }, ...netPieces(hit + 0.28, e, 1)], t);
  ex.push(ballR(c, bp, t)); camp17F(c, t, { cheer: t > hit + 0.3 }, ex);
  lab3(c, [trk(sK, t).x, 2.5, trk(sK, t).z], 'SERGI ROBERTO', seg(t, 0.3, 0.5) * (1 - seg(t, 2.6, 2.8)), '#ffd23f');
  if (t > hit + 0.35) bigText(W / 2, 200, '6–1!', seg(t, hit + 0.35, hit + 0.5), 170, '#ffd23f', -5);
}
P_sergi.ev = [['kick', 0.8], ['kick', 2.05], ['net', 2.33], ['roar', 2.35]]; P_sergi.dur = 4.6;

// ================= #2 Istanbul 2005 =================
const LV5 = (w, e) => LIVP(w, 'liv05', e), MIL = (w, e) => LIVP(w, 'mil05', e), DUDEKL = () => LIVP(DUDEK, 'gkdudek'), DIDAL = () => LIVP(DIDA, 'gkdida');
const LV5G = i => genLook('liv05', i), MILG = i => genLook('mil05', i);
function P_maldini(t) { // 1': Pirlo free kick, Maldini volley
  const kick = 0.8, hit = 2.05; const c = lookCam(PL - 24, 8, -12, PL - 7, 0.6, 4, 1450, H * 0.5); const ex = [];
  xtra(c, t, [[0, PL - 29, 23.5], [kick - 0.02, PL - 27.6, 22.2], [kick + 0.5, PL - 27, 21.6]], MIL(PIRLO), [PL - 10, 2], ex, ACT.kick(kick, { power: 0.9 }));
  const mK = [[0, PL - 15, 4], [hit - 0.05, PL - 11.2, 1.2], [hit + 0.4, PL - 10.4, 0.8], [3.8, PL - 14, -5]];
  xtra(c, t, mK, MIL(MALDINI), (tt) => tt < 2.6 ? [PL, 0] : null, ex, ACT.any(ACT.kick(hit, { left: true, power: 0.9 }), ACT.cel(2.6, F_ARMS_UP)));
  for (const [x, z, w] of [[PL - 12, -1.5, TRAORE], [PL - 9.5, 3.8, HYYPIA], [PL - 10.5, 7.6, CARRA], [PL - 13.5, 6.4, GERRARD]]) xtra(c, t, [[0, x - 1, z], [hit, x, z - 0.4]], LV5(w), [PL - 11, 1.2], ex, ACT.sad(2.7, HANDS_HIPS));
  xtra(c, t, [[0, PL - 13, 9], [hit, PL - 10, 6.4]], MIL(SHEVA), [PL - 11, 1.2], ex, ACT.cel(2.6));
  keeper(c, t, { x: PL - 1.0, set: [[0, 1.6], [hit, 0.4]], diveT: hit + 0.06, dur: 0.5, tz: -3.0, ty: 0.5, reach: 0.5, look: DUDEKL() }, ex);
  const a = [PL - 27.2, 0.17, 21.8], b = [PL - 10.9, 0.5, 1.05], e = [PL + 0.05, 0.45, -2.6];
  const bp = t < kick ? a : ballPos([{ t0: kick, t1: hit, a, b, h: 4.2 }, { t0: hit, t1: hit + 0.3, a: b, b: e }, ...netPieces(hit + 0.3, e, 1)], t);
  ex.push(ballR(c, bp, t)); ataF(c, t, { cheer: t > hit + 0.32 }, ex);
  lab3(c, [PL - 27.4, 2.5, 22], 'PIRLO', seg(t, 0.1, 0.3) * (1 - seg(t, 1.5, 1.7)), '#ffffff'); lab3(c, [trk(mK, t).x, 2.5, trk(mK, t).z], 'MALDINI', seg(t, 1.2, 1.4), '#ffd23f');
}
P_maldini.ev = [['kick', 0.8], ['kick', 2.05], ['net', 2.35], ['cheer', 2.4]]; P_maldini.dur = 3.8;
function P_crespo(t) { // 44': Kaká's pass, Crespo chips Dudek
  const pass = 0.35, chip = 2.0; const c = lookCam(PL - 30, 11, -16, PL - 12, 0.6, -2, 1300, H * 0.5); const ex = [];
  xtra(c, t, [[0, PL - 42, 6], [pass, PL - 40.8, 5.2], [3, PL - 36, 3]], MIL(KAKA), [PL - 14, -6], ex, ACT.kick(pass, { power: 1 }));
  const cK = [[0, PL - 24, -8], [1.5, PL - 15.5, -7.2], [chip - 0.05, PL - 12.4, -5.8], [chip + 0.4, PL - 11.4, -5.2], [4, PL - 12, -9]];
  xtra(c, t, cK, MIL(CRESPO), (tt) => tt < 2.7 ? [PL, -1] : null, ex, ACT.any(ACT.kick(chip, { power: 0.5 }), ACT.cel(2.8, PLANE)));
  xtra(c, t, [[0, PL - 26, -4], [chip, PL - 14, -4.6]], LV5(CARRA), [PL - 12, -6], ex, ACT.sad(2.7, HANDS_HEAD));
  xtra(c, t, [[0, PL - 25, 4], [chip, PL - 15, 1]], LV5(HYYPIA), [PL - 12, -6], ex, ACT.sad(2.7, HANDS_HIPS));
  keeper(c, t, { x: PL - 1.0, set: [[0, 0], [1.4, -1.0], [chip, -1.6]], diveT: chip + 0.04, dur: 0.5, tz: -4.2, ty: 0.3, reach: 0.4, fwd: -2.5, look: DUDEKL() }, ex);
  const a = [PL - 40.4, 0.17, 5.0], b = dribble(trk(cK, chip), 0.5), e = [PL + 0.05, 0.8, -1.0];
  const bp = t < pass ? a : t < 1.5 ? ballPos([{ t0: pass, t1: 1.5, a, b: dribble(trk(cK, 1.5), 0.6) }], t) : t < chip ? dribble(trk(cK, t), 0.5) : ballPos([{ t0: chip, t1: chip + 0.75, a: b, b: e, h: 2.4 }, ...netPieces(chip + 0.75, e, 1)], t);
  ex.push(ballR(c, bp, t)); ataF(c, t, { cheer: t > chip + 0.8 }, ex);
  lab3(c, [PL - 41, 2.5, 5.5], 'KAKÁ', seg(t, 0.05, 0.25) * (1 - seg(t, 1.2, 1.4)), '#ffffff'); lab3(c, [trk(cK, t).x, 2.5, trk(cK, t).z], 'CRESPO', seg(t, 0.8, 1.0), '#ffd23f');
}
P_crespo.ev = [['kick', 0.35], ['soft', 2.0], ['net', 2.75], ['cheer', 2.8]]; P_crespo.dur = 4.0;
function P_gerrard(t) { // 54': Riise crosses, Gerrard heads in, then waves the fans on
  const cross = 0.8, hit = 1.95; const c = lookCam(PL - 26, 7, 14, PL - 7, 0.8, -3, 1450, H * 0.5); const ex = [];
  xtra(c, t, [[0, PL - 26, -27], [cross - 0.02, PL - 22.4, -24.8], [cross + 0.4, PL - 21.8, -24.4]], LV5(RIISE), [PL - 10, -1], ex, ACT.kick(cross, { left: true, power: 1 }));
  const gK = [[0, PL - 20, 3], [hit - 0.1, PL - 11.6, -0.9], [hit + 0.4, PL - 10.8, -1.2], [3.2, PL - 12.8, -3], [5.5, PL - 20, -1]];
  xtra(c, t, gK, LV5(GERRARD), (tt) => tt < 2.4 ? [PL, 0] : [PL - 40, 0], ex, ACT.any(ACT.head(hit), wave(2.5)));
  xtra(c, t, [[0, PL - 16, 1], [hit, PL - 12.6, 0.4]], MIL(STAM05), [PL - 11.4, -1], ex, ACT.sad(2.6, HANDS_HIPS));
  xtra(c, t, [[0, PL - 15, -4], [hit, PL - 12.4, -3]], MIL(NESTA), [PL - 11.4, -1], ex);
  xtra(c, t, [[0, PL - 16, 7], [hit, PL - 13, 5], [5, PL - 13, 3]], LV5(BAROS), [PL - 11, -1], ex, ACT.cel(2.4));
  keeper(c, t, { x: PL - 1.2, set: [[0, -1.8], [hit, -0.6]], diveT: hit + 0.18, dur: 0.55, tz: 3.4, ty: 1.6, reach: 0.55, look: DIDAL() }, ex);
  const a = [PL - 22, 0.17, -24.1], b = [PL - 11.3, 2.3, -1.0], e = [PL + 0.05, 1.5, 3.1];
  const bp = t < cross ? a : ballPos([{ t0: cross, t1: hit, a, b, h: 2.6 }, { t0: hit, t1: hit + 0.6, a: b, b: e, h: 0.9 }, ...netPieces(hit + 0.6, e, 1)], t);
  ex.push(ballR(c, bp, t)); ataF(c, t, { cheer: t > hit + 0.62 }, ex);
  lab3(c, [trk(gK, t).x, 2.5, trk(gK, t).z], 'GERRARD', seg(t, 0.3, 0.5), '#ffd23f'); lab3(c, [PL - 22.2, 2.5, -24.6], 'RIISE', seg(t, 0.1, 0.3) * (1 - seg(t, 1.3, 1.5)), '#ffffff');
  if (t > 2.6) stamp(W / 2, 170, '3–1', seg(t, 2.6, 2.75), '#e23b2e', -6, 80);
  if (t > 3.3) { const q = P(c, [trk(gK, t).x, 2.8, trk(gK, t).z]); if (q) tag(q[0], q[1] - 40, 'COME ON!', seg(t, 3.3, 3.5), '#ffd23f', INK, 44, -6); }
}
P_gerrard.ev = [['kick', 0.8], ['head', 1.95], ['net', 2.55], ['roar', 2.6]]; P_gerrard.dur = 5.4;
function P_smicer(t) { // 56': Šmicer from distance
  const shot = 1.0; const c = lookCam(PL - 34, 4.5, -4, PL - 4, 0.8, 2.2, 1300, H * 0.5); const ex = [];
  const sK = [[0, PL - 28, 2], [shot - 0.03, PL - 25.6, 2.8], [shot + 0.5, PL - 25, 3], [3.4, PL - 27, 0]];
  xtra(c, t, sK, LV5(SMICER), (tt) => tt < 2.0 ? [PL, 3] : null, ex, ACT.any(ACT.kick(shot, { power: 1 }), ACT.cel(2.0, F_ARMS_UP)));
  for (const [x, z, w] of [[PL - 19, 4.5, GATTUSO], [PL - 14, 0, STAM05], [PL - 13, 5, NESTA], [PL - 16, -4, PIRLO]]) xtra(c, t, [[0, x - 0.6, z], [shot, x, z]], MIL(w), [PL - 25, 3], ex, ACT.sad(2.1, HANDS_HIPS));
  xtra(c, t, [[0, PL - 12, 2], [shot, PL - 11, 1.5]], LV5(BAROS), [PL, 3], ex);
  keeper(c, t, { x: PL - 1.0, set: [[0, 0.2], [shot, 0.8]], diveT: shot + 0.35, dur: 0.55, tz: 3.6, ty: 0.4, reach: 0.6, look: DIDAL() }, ex);
  const a = dribble(trk(sK, shot), 0.5), e = [PL + 0.05, 0.35, 3.3];
  const bp = t < shot ? dribble(trk(sK, t), 0.55) : ballPos([{ t0: shot, t1: shot + 0.72, a, b: e, h: 0.3 }, ...netPieces(shot + 0.72, e, 1)], t);
  ex.push(ballR(c, bp, t)); ataF(c, t, { cheer: t > shot + 0.75 }, ex);
  lab3(c, [trk(sK, t).x, 2.5, trk(sK, t).z], 'ŠMICER', seg(t, 0.15, 0.35), '#ffd23f');
  if (t > 1.9) stamp(W / 2, 170, '3–2', seg(t, 1.9, 2.05), '#e23b2e', -6, 80);
}
P_smicer.ev = [['kick', 1.0], ['net', 1.72], ['roar', 1.75]]; P_smicer.dur = 3.4;
// Alonso's rebound needs the taker to follow in: custom version
function P_alonso2(t) {
  const kick = 1.2, reb = 1.62, hit = 1.9; const c = lookCam(PL - 23, 4.2, -6, PL, 1.0, -0.8, 1550, H * 0.5); const ex = [];
  const aK = [[0, PL - 13.6, -2.2], [0.25, PL - 13.6, -2.2], [kick - 0.02, PL - 11.45, -0.3], [kick + 0.3, PL - 10.4, -0.6], [hit - 0.02, PL - 7.3, -2.5], [hit + 0.4, PL - 6.4, -2.6], [4.2, PL - 9, -7]];
  xtra(c, t, aK, LV5(ALONSO, { back: t < 2.4 }), (tt) => tt < 2.5 ? [PL, -1] : null, ex, ACT.any(ACT.kick(kick, { power: 1 }), ACT.kick(hit, { power: 1, left: true }), ACT.cel(2.6, PLANE)));
  xtra(c, t, [[0, PL - 12.2, 4.5], [kick, PL - 12, 4.5], [hit, PL - 8, 1.5]], LV5(GERRARD), [PL, 0], ex, ACT.cel(2.4));
  xtra(c, t, [[0, PL - 12.4, -6], [kick, PL - 12.2, -6], [hit, PL - 8.6, -4.4]], MIL(GATTUSO), [PL - 7, -2.6], ex, ACT.sad(2.4, HANDS_HEAD));
  keeper(c, t, { x: PL - 0.25, z: 0, diveT: kick + 0.02, dur: 0.5, tz: -2.4, ty: 0.6, reach: 0.82, look: DIDAL() }, ex);
  const s0 = [PL - 11, 0.17, 0], sv = [PL - 0.5, 0.5, -1.95], rb = [PL - 6.9, 0.3, -2.55], e = [PL + 0.05, 2.15, -2.5];
  const bp = t < kick ? s0 : ballPos([{ t0: kick, t1: kick + 0.3, a: s0, b: sv }, { t0: kick + 0.3, t1: hit, a: sv, b: rb, h: 0.35 }, { t0: hit, t1: hit + 0.2, a: rb, b: e }, ...netPieces(hit + 0.2, e, 1)], t);
  ex.push(ballR(c, bp, t)); ataF(c, t, { cheer: t > hit + 0.22 }, ex);
  if (t > kick + 0.3 && t < hit) stamp(W / 2, 170, 'SAVED…', seg(t, kick + 0.3, kick + 0.42), '#1d2440', -6, 70);
  if (t > hit + 0.3) bigText(W / 2, 200, '3–3!', seg(t, hit + 0.3, hit + 0.45), 170, '#ffd23f', -5);
}
P_alonso2.ev = [['kick', 1.2], ['save', 1.5], ['ooh', 1.55], ['kick', 1.9], ['net', 2.1], ['roar', 2.12]]; P_alonso2.dur = 4.2;
function P_double(t) { // 117': Shevchenko header saved, rebound saved
  const cross = 0.5, hd = 1.4, sv1 = 1.58, sh = 1.95, sv2 = 2.08; const c = camGoal(1.5, 1500); const ex = [];
  xtra(c, t, [[0, PL - 13, 23], [cross, PL - 12.6, 21.4], [2.5, PL - 12, 20]], MIL(SERGINHO), [PL - 4, 0], ex, ACT.kick(cross, { power: 0.9 }));
  const sK = [[0, PL - 9, 4], [hd - 0.1, PL - 4.6, 0.8], [sh - 0.02, PL - 3.4, -0.2], [sh + 0.5, PL - 2.8, -0.4], [4.4, PL - 3.4, -0.6]];
  xtra(c, t, sK, MIL(SHEVA), [PL, 0], ex, ACT.any(ACT.head(hd), ACT.kick(sh, { power: 0.8 }), ACT.sad(2.7, HANDS_HEAD, 'shock')));
  xtra(c, t, [[0, PL - 8, -2], [hd, PL - 5, -1.6], [3, PL - 4.6, -1.2]], LV5(CARRA), [PL - 4, 0.8], ex, ACT.sad(3.0, F_ARMS_UP, 'shock'));
  xtra(c, t, [[0, PL - 9, 7], [hd, PL - 6.4, 3.6]], LV5(HYYPIA), [PL - 4, 0.8], ex);
  // Dudek: first dive to his right, then flings a hand up from the ground
  keeper(c, t, { x: PL - 1.0, set: [[0, 1.2], [hd, 0.4]], diveT: hd + 0.04, dur: 0.42, tz: -1.6, ty: 1.0, reach: 0.55, look: DUDEKL() }, ex);
  const h0 = [PL - 4.4, 2.2, 0.75], s1 = [PL - 1.3, 0.9, -0.5], rb = [PL - 2.9, 0.3, -0.3], up = [PL + 0.6, 3.6, -0.9];
  const bp = t < cross ? [PL - 12.4, 0.17, 21] : ballPos([{ t0: cross, t1: hd, a: [PL - 12.4, 0.17, 21], b: h0, h: 2.4 }, { t0: hd, t1: sv1, a: h0, b: s1 }, { t0: sv1, t1: sh, a: s1, b: rb, h: 0.3 }, { t0: sh, t1: sv2, a: rb, b: [PL - 1.2, 0.7, -0.7] }, { t0: sv2, t1: sv2 + 0.5, a: [PL - 1.2, 0.7, -0.7], b: up, h: 0.8 }, { t0: sv2 + 0.5, t1: sv2 + 0.9, a: up, b: [PL + 3, 0.17, -1.2] }], t);
  ex.push(ballR(c, bp, t)); ataF(c, t, { cheer: t > sv2 + 0.2 }, ex);
  if (t > sv1) stamp(W / 2 - 300, 170, 'SAVE!', seg(t, sv1, sv1 + 0.12), '#2f9e4a', -8, 70);
  if (t > sv2) stamp(W / 2 + 300, 170, 'AGAIN!', seg(t, sv2, sv2 + 0.12), '#2f9e4a', 6, 70);
}
P_double.ev = [['kick', 0.5], ['head', 1.4], ['save', 1.58], ['kick', 1.95], ['save', 2.08], ['ooh', 2.2]]; P_double.dur = 4.4;
// Dudek's dance + Shevchenko's penalty saved
const DANCE = tt => ({ tor: -86 + 6 * Math.sin(tt * 7), head: 6 * Math.sin(tt * 5), fx: 0, lL1: 110 + 22 * Math.sin(tt * 11), lL2: 92 - 20 * Math.sin(tt * 11 + 1), lR1: 70 - 22 * Math.sin(tt * 11 + 2), lR2: 88 + 20 * Math.sin(tt * 11 + 3), aL1: 150 + 25 * Math.sin(tt * 8), aL2: 110 + 30 * Math.sin(tt * 9), aR1: 30 - 25 * Math.sin(tt * 8 + 1), aR2: 70 - 30 * Math.sin(tt * 9 + 1) });
function P_dance(t) { // close-up: wobbling on the line
  const c = lookCam(PL - 7, 1.6, -1.2, PL - 0.3, 1.1, 0, 1500, H * 0.52); const ex = [];
  ex.push(fig(c, [PL - 0.3, 0.02 * Math.sin(t * 11), 0.25 * Math.sin(t * 2.2)], DANCE(t), Object.assign(DUDEKL(), { front: true, expr: 'smug' }), 1.05));
  ataF(c, t, { cheer: true }, ex); const q = P(c, [PL - 0.3, 2.5, 0]); if (q) nameTag(q[0], q[1], 'SPAGHETTI LEGS', seg(t, 0.4, 0.6), '#ffd23f', INK, 40);
}
P_dance.ev = []; P_dance.dur = 3;
function P_shevpen(t) {
  const kick = 1.5; penalty(t, { kick, stad: ataF, tlook: MIL(SHEVA), gk: Object.assign(DUDEKL(), {}), wobble: true, gz: -1.3, gy: 1.2, reach: 0.75, cheer: kick + 0.32,
    saved: (k, s0) => [{ t0: k, t1: k + 0.3, a: s0, b: [PL - 0.6, 1.0, -0.55] }, { t0: k + 0.3, t1: k + 0.9, a: [PL - 0.6, 1.0, -0.55], b: [PL - 4, 0.17, 2.6], h: 0.8 }],
    after: ACT.sad(2.3, HANDS_HEAD, 'shock') });
  if (t > kick + 0.32) bigText(W / 2, 200, 'SAVED!', seg(t, kick + 0.32, kick + 0.45), 170, '#ffd23f', -5);
}
P_shevpen.ev = [['kick', 1.5], ['save', 1.8], ['roar', 1.85]]; P_shevpen.dur = 3.6;

// ================= #1 Camp Nou 1999 =================
const MUL = (w, e) => LIVP(w, 'mu', e), BAYL = (w, e) => LIVP(w, 'bay', e), SCHL = () => LIVP(SCHMEICHEL, 'gkmu'), KAHNL = () => LIVP(KAHN, 'gkbay');
const MUG = i => genLook('mu', i), BAYG = i => genLook('bay', i);
function P_basler(t) { // 6': free kick curls around the wall, Schmeichel wrong-footed
  const kick = 1.2, u = seg(t, kick, kick + 0.8); const mx = PL - 19.5, mz = -9;
  const c = lookCam(mx - 13, 7, mz - 3, PL - 2, 0.6, -1, 1650, H * 0.5); const ex = [];
  xtra(c, t, [[0, mx - 1.8, mz - 1.6], [kick - 0.6, mx - 1.8, mz - 1.6], [kick - 0.02, mx - 0.4, mz - 0.3], [kick + 0.4, mx + 0.3, mz], [3.4, mx + 1, mz - 2]], BAYL(BASLER, { back: true }), [PL, -2], ex, ACT.any(ACT.kick(kick, { power: 1 }), ACT.cel(2.4, F_ARMS_UP)));
  wall(c, t, mx + 8.9, mz + 2.2, 4, i => MUL([STAM, JOHNSEN, BUTT, BECKHAM][i]), kick + 0.05, ex);
  keeper(c, t, { x: PL - 0.7, set: [[0, -1.4], [kick, -0.6], [kick + 0.35, 0.3]], diveT: kick + 0.55, dur: 0.5, tz: -3.4, ty: 0.4, reach: 0.4, look: SCHL() }, ex);
  const p0 = [mx + 0.5, 0.17, mz], p1 = [PL + 0.05, 0.45, -3.25];
  const bp = t < kick ? p0 : u < 1 ? [lerp(p0[0], p1[0], u), 0.2 + 0.9 * Math.sin(u * Math.PI) * (1 - u), lerp(p0[2], p1[2], u) - 3.2 * Math.sin(u * Math.PI)] : ballPos(netPieces(kick + 0.8, p1, 1), t);
  ex.push(ballR(c, bp, t)); camp99F(c, t, { cheer: false }, ex);
  if (t > 2.15) stamp(W / 2, 170, '0–1', seg(t, 2.15, 2.3), '#7c1631', -6, 80);
}
P_basler.ev = [['kick', 1.2], ['net', 2.0], ['groan', 2.05]]; P_basler.dur = 3.4;
function P_scholl(t) { // Scholl's chip hits the post, back into Schmeichel's arms
  const chip = 0.8, post = 1.65, grab = 2.15; const c = lookCam(PL - 20, 6, 10, PL - 4, 1, 1, 1500, H * 0.5); const ex = [];
  xtra(c, t, [[0, PL - 18, 2], [chip, PL - 14.6, 1.6], [3, PL - 13, 1.4]], BAYL(SCHOLL), [PL, 2], ex, ACT.any(ACT.kick(chip, { power: 0.5 }), ACT.sad(2.1, HANDS_HEAD, 'shock')));
  xtra(c, t, [[0, PL - 13, -2], [chip, PL - 12, -1]], MUL(STAM), [PL - 14, 1.6], ex);
  keeper(c, t, { x: PL - 1.0, set: [[0, 0.5], [chip, 0.2], [post, 0.6], [grab, 1.4]], look: SCHL() }, ex);
  const a = [PL - 14.1, 0.17, 1.6], pp = [PL - 0.05, 1.4, 3.55], r = [PL - 1.3, 1.0, 1.5];
  const bp = t < chip ? a : t < grab ? ballPos([{ t0: chip, t1: post, a, b: pp, h: 2.4 }, { t0: post, t1: grab, a: pp, b: r, h: 0.3 }], t) : [PL - 1.3, 1.05, 1.4];
  ex.push(ballR(c, bp, t)); camp99F(c, t, {}, ex);
  if (t > post) { const q = P(c, [PL, 2.6, 3.66]); if (q) stamp(q[0] - 120, q[1] - 40, 'POST!', seg(t, post, post + 0.1) * (1 - seg(t, post + 1.2, post + 1.4)), '#ffd23f', -8, 62); }
}
P_scholl.ev = [['kick', 0.8], ['clang', 1.65], ['ooh', 1.75]]; P_scholl.dur = 3.0;
const BIKE = { tor: 10, arch: 6, head: -40, fx: 0.7, lL1: -70, lL2: -60, lR1: 30, lR2: 60, aL1: 150, aL2: 160, aR1: 130, aR2: 150 };
function P_jancker(t) { // Jancker's overhead kick hits the bar
  const kick = 1.0, bar = 1.38; const c = lookCam(PL - 14, 4.5, -12, PL - 4, 1.6, -0.5, 1500, H * 0.5); const ex = [];
  const jK = [[0, PL - 8.4, 1.4], [kick, PL - 8.6, 1.0], [3, PL - 8.8, 1.0]];
  xtra(c, t, jK, BAYL(JANCKER), [PL - 20, 1], ex, (tt, st, lo) => tt > kick - 0.35 ? { pose: mixPose(mixPose(IDLE, BIKE, seg(tt, kick - 0.35, kick)), F_FALL, seg(tt, kick + 0.25, kick + 0.6)), hy: 0.9 * Math.sin(seg(tt, kick - 0.35, kick + 0.4) * Math.PI) - 0.5 * seg(tt, kick + 0.3, kick + 0.6), look: { expr: tt > bar + 0.2 ? 'shock' : 'strain' } } : null);
  xtra(c, t, [[0, PL - 7, -1], [kick, PL - 7.4, 0]], MUL(JOHNSEN), [PL - 8.6, 1], ex, ACT.sad(2.0, HANDS_HEAD, 'shock'));
  keeper(c, t, { x: PL - 1.0, set: [[0, 0], [kick, 0.2]], diveT: kick + 0.05, dur: 0.4, tz: 0.6, ty: 2.2, reach: 0.25, look: SCHL() }, ex);
  const a = [PL - 14, 1.6, 6], k0 = [PL - 8.5, 1.9, 1.0], br = [PL + 0.02, 2.44, 0.6];
  const bp = ballPos([{ t0: 0, t1: kick, a, b: k0, h: 2.0 }, { t0: kick, t1: bar, a: k0, b: br }, { t0: bar, t1: bar + 0.8, a: br, b: [PL - 9, 0.17, 4], h: 2.4 }], t);
  ex.push(ballR(c, bp, t)); camp99F(c, t, {}, ex);
  lab3(c, [trk(jK, t).x, 2.8, trk(jK, t).z], 'JANCKER', seg(t, 0.1, 0.3) * (1 - seg(t, 0.9, 1.0)), '#ffffff');
  if (t > bar) { const q = P(c, [PL, 2.44, 0.6]); if (q) stamp(q[0] - 60, q[1] - 90, 'CROSSBAR!', seg(t, bar, bar + 0.1) * (1 - seg(t, bar + 1.2, bar + 1.4)), '#ffd23f', -8, 62); }
}
P_jancker.ev = [['kick', 1.0], ['clang', 1.38], ['ooh', 1.5]]; P_jancker.dur = 2.8;
function P_schmeirun(t) { // Schmeichel charges into the Bayern box for the corner
  const c = lookCam(PL - 30, 6, -12, PL - 14, 0.9, -2, 1300, H * 0.52); const ex = [];
  const sK = [[0, PL - 23, -4], [2.2, PL - 10.5, -2.4], [3, PL - 10, -2.2]];
  xtra(c, t, sK, Object.assign(SCHL(), { expr: 'serious' }), [PL, -1], ex);
  xtra(c, t, [[0, PL - 13, 2], [3, PL - 12.6, 1]], BAYL(EFFENBERG), [PL - 20, -3], ex, (tt) => tt > 0.8 ? { pose: mixPose(F_STAND, F_POINT, seg(tt, 0.8, 1.0)), look: { expr: 'shock' } } : null);
  xtra(c, t, [[0, PL - 9, -5], [3, PL - 8.6, -4]], BAYL(KUFFOUR), [PL - 20, -3], ex);
  xtra(c, t, [[0, PL - 8, 3], [3, PL - 8, 2.5]], MUL(SHERINGHAM), [PL, 0], ex); xtra(c, t, [[0, PL - 11, 5], [3, PL - 10.6, 4]], MUL(YORKE), [PL, 0], ex);
  keeper(c, t, { x: PL - 0.6, z: 0, look: KAHNL() }, ex); camp99F(c, t, {}, ex);
  lab3(c, [trk(sK, t).x, 2.7, trk(sK, t).z], 'SCHMEICHEL', seg(t, 0.3, 0.5), '#2f9e4a', '#fff', 34);
  lab3(c, [trk(sK, t).x, 3.6, trk(sK, t).z], 'THE GOALKEEPER!', seg(t, 1.1, 1.3), '#ffd23f', INK, 30);
}
P_schmeirun.ev = []; P_schmeirun.dur = 3;
function P_sheringham(t) { // 90+1': Beckham corner, half-cleared, Giggs mishits, Sheringham turns it in
  const ck = 0.5, clr = 1.35, gg = 2.0, sh = 2.38; const c = lookCam(PL - 26, 9, -14, PL - 7, 0.8, 1.5, 1350, H * 0.5); const ex = [];
  xtra(c, t, [[0, PL - 1.6, PW - 0.6], [ck - 0.02, PL - 0.7, PW - 0.6], [ck + 0.5, PL - 1.2, PW - 1.2]], MUL(BECKHAM), [PL - 8, 0], ex, ACT.kick(ck, { power: 0.9 }));
  xtra(c, t, [[0, PL - 9, 2.2], [clr, PL - 7.6, 1.6]], BAYL(EFFENBERG), [PL - 2, PW], ex, ACT.head(clr));
  const gK = [[0, PL - 18, -3], [gg - 0.05, PL - 16.4, -0.6], [gg + 0.4, PL - 15.8, -0.4]];
  xtra(c, t, gK, MUL(GIGGS), [PL, 0], ex, ACT.any(ACT.kick(gg, { power: 0.5 }), ACT.cel(3.0, F_ARMS_UP)));
  const sK = [[0, PL - 8, -2.6], [sh - 0.05, PL - 6.2, -1.2], [sh + 0.4, PL - 5.6, -1.0], [4.4, PL - 8, -6]];
  xtra(c, t, sK, MUL(SHERINGHAM), (tt) => tt < 3.0 ? [PL, 0] : null, ex, ACT.any(ACT.kick(sh, { power: 0.6 }), ACT.cel(2.9, PLANE)));
  xtra(c, t, [[0, PL - 9.5, -0.5], [3, PL - 9.5, -0.5]], SCHL(), [PL - 2, PW], ex, ACT.cel(2.9, F_ARMS_UP));
  xtra(c, t, [[0, PL - 7, 4.5], [3, PL - 6.4, 3.8]], MUL(YORKE), [PL - 2, PW], ex, ACT.cel(2.9));
  xtra(c, t, [[0, PL - 6, -0.2], [sh, PL - 5, -0.6]], BAYL(LINKE), [PL - 8, 0], ex, ACT.sad(2.9, HANDS_HEAD));
  xtra(c, t, [[0, PL - 7, -4.6], [sh, PL - 6.6, -3.4]], BAYL(KUFFOUR), [PL - 8, 0], ex, ACT.sad(2.9, HANDS_HIPS));
  keeper(c, t, { x: PL - 0.8, set: [[0, 1.6], [gg, 0.2]], diveT: sh + 0.05, dur: 0.45, tz: 2.4, ty: 0.3, reach: 0.4, look: KAHNL() }, ex);
  const a = [PL - 0.3, 0.17, PW - 0.3], hb = [PL - 7.5, 2.4, 1.7], g0 = dribble(trk(gK, gg), 0.45), s0 = [PL - 5.95, 0.17, -1.1], e = [PL + 0.05, 0.3, 1.2];
  const bp = t < ck ? a : ballPos([{ t0: ck, t1: clr, a, b: hb, h: 3.4 }, { t0: clr, t1: gg, a: hb, b: g0, h: 1.4 }, { t0: gg, t1: sh, a: g0, b: s0, h: 0.15 }, { t0: sh, t1: sh + 0.25, a: s0, b: e }, ...netPieces(sh + 0.25, e, 1)], t);
  ex.push(ballR(c, bp, t)); camp99F(c, t, { cheer: t > sh + 0.3 }, ex);
  lab3(c, [trk(gK, t).x, 2.5, trk(gK, t).z], 'GIGGS', seg(t, 1.2, 1.4) * (1 - seg(t, 2.6, 2.8)), '#ffffff');
  lab3(c, [trk(sK, t).x, 2.5, trk(sK, t).z], 'SHERINGHAM', seg(t, 1.7, 1.9), '#ffd23f');
  if (t > sh + 0.4) bigText(W / 2, 200, '1–1!', seg(t, sh + 0.4, sh + 0.55), 170, '#ffd23f', -5);
}
P_sheringham.ev = [['kick', 0.5], ['head', 1.35], ['kick', 2.0], ['kick', 2.38], ['net', 2.63], ['roar', 2.65]]; P_sheringham.dur = 4.4;
function P_solskjaer(t) { // 90+3': near-post flick, Solskjær into the roof, knee slide
  const ck = 0.5, fl = 1.25, hit = 1.55; const c = lookCam(PL - 20, 7, 12, PL - 4, 1.0, -2, 1450, H * 0.5); const ex = [];
  xtra(c, t, [[0, PL - 1.6, -PW + 0.6], [ck - 0.02, PL - 0.7, -PW + 0.6], [ck + 0.5, PL - 1.2, -PW + 1.2]], MUL(BECKHAM), [PL - 6, -2], ex, ACT.kick(ck, { power: 0.9, left: false }));
  const shK = [[0, PL - 9, -6], [fl - 0.05, PL - 6.3, -3.6], [fl + 0.4, PL - 5.8, -3.2]];
  xtra(c, t, shK, MUL(SHERINGHAM), [PL - 1, -PW], ex, ACT.any(ACT.head(fl), ACT.cel(2.2)));
  const oK = [[0, PL - 8, 1.5], [hit - 0.05, PL - 2.9, 0.4], [hit + 0.35, PL - 2.4, 0.3], [2.6, PL - 6, 4], [4.8, PL - 12, 9]];
  xtra(c, t, oK, MUL(SOLSKJAER), (tt) => tt < 2 ? [PL, 0] : null, ex, ACT.any(ACT.kick(hit, { power: 0.6, left: false }), (tt, st, lo) => tt > 3.3 ? { pose: mixPose(lo.pose, KNEE, seg(tt, 3.3, 3.5)), hy: -0.42 * seg(tt, 3.3, 3.5), look: { expr: 'joy' } } : tt > 1.9 ? { pose: mixPose(lo.pose, PLANE, 0.7), look: { expr: 'joy' } } : null));
  xtra(c, t, [[0, PL - 7, -3], [fl, PL - 6, -3.1]], BAYL(LINKE), [PL - 1, -PW], ex, ACT.sad(2.0, HANDS_HEAD, 'shock'));
  xtra(c, t, [[0, PL - 6, 2], [hit, PL - 3.6, 1.4]], BAYL(KUFFOUR), [PL - 3, 0.4], ex, ACT.fall(2.0));
  keeper(c, t, { x: PL - 0.9, set: [[0, -1.6], [fl, -1.2]], diveT: hit + 0.02, dur: 0.4, tz: 1.2, ty: 1.8, reach: 0.3, look: KAHNL() }, ex);
  const a = [PL - 0.3, 0.17, -PW + 0.3], h0 = [PL - 5.9, 2.3, -3.4], s0 = [PL - 2.55, 0.5, 0.35], e = [PL + 0.05, 2.25, 0.6];
  const bp = t < ck ? a : ballPos([{ t0: ck, t1: fl, a, b: h0, h: 3.0 }, { t0: fl, t1: hit, a: h0, b: s0, h: 0.3 }, { t0: hit, t1: hit + 0.18, a: s0, b: e }, ...netPieces(hit + 0.18, e, 1)], t);
  ex.push(ballR(c, bp, t)); camp99F(c, t, { cheer: t > hit + 0.2 }, ex);
  lab3(c, [trk(shK, t).x, 2.5, trk(shK, t).z], 'SHERINGHAM', seg(t, 0.2, 0.4) * (1 - seg(t, 1.4, 1.6)), '#ffffff');
  lab3(c, [trk(oK, t).x, 2.5, trk(oK, t).z], 'SOLSKJÆR', seg(t, 0.6, 0.8), '#ffd23f');
  if (t > hit + 0.3) bigText(W / 2, 200, '2–1!', seg(t, hit + 0.3, hit + 0.45), 170, '#ffd23f', -5);
}
P_solskjaer.ev = [['kick', 0.5], ['head', 1.25], ['kick', 1.55], ['net', 1.73], ['roar', 1.75]]; P_solskjaer.dur = 5.0;

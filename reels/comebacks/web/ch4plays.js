const TA = { s1b: 4.0, s2: 5.75, s3: 10.85, s4: 13.35, s4b: 15.45, s5: 19.05, s6: 22.3, s7: 26.25, s8: 29.95, s9: 32.35, s10: 37.0, s10b: 38.4, s11: 40.4, s12: 45.4, s13: 49.6, s14: 51.0, s15: 53.4, end: 58.5 };
const BARA = i => genLook('bara', i), BARH = i => genLook('barh', i), LIVG = i => genLook('livaway', i), LIVH = i => genLook('liv', i);
// ===== the goals, re-staged from the real build-ups =====
const BAR1 = (who, extra) => LIVP(who, 'barh', extra), LIV1 = (who, extra) => LIVP(who, 'livaway', extra);
const BAR2 = (who, extra) => LIVP(who, 'bara', extra), LIV2 = (who, extra) => LIVP(who, 'liv', extra);
const react = (t0, pose, expr) => (t, st, lo) => t > t0 ? { pose: mixPose(lo.pose, pose, seg(t, t0, t0 + 0.35)), look: expr ? { expr } : {} } : null;
const planeArms = (t, t0, lo) => { const k = seg(t, t0, t0 + 0.3); const p = Object.assign({}, lo.pose); for (const kk of ['aL1', 'aL2', 'aR1', 'aR2']) p[kk] = lerp(p[kk], PLANE[kk], k); p.head = lerp(p.head, -10, k); return p; };
function ballItemR(c, p, t) { return ballItem(c, p, t * 11); }
function stage(c, t, stad, ex, cheer) { stad(c, t, { cheer }, ex); }

// ---------- S3: Suárez 26' – Alba's low cross from the left, Suárez slides in at the near post ----------
function A_shot3(t) {
  const t0 = TA.s3, cross = 11.42, hit = 11.76;
  const pan = ease(seg(t, 11.3, 11.85)); const c = lookCam(PL - 23, 11.5, 4, lerp(PL - 9, PL - 4.6, pan), 0, lerp(-8, -2.6, pan), 1750, H * 0.41);
  const ex = [];
  const albaK = [[t0, PL - 13.2, -12.6], [cross, PL - 9.4, -11.0], [cross + 0.3, PL - 8.4, -10.7], [13.4, PL - 7.8, -10.4]];
  actor(c, t, { keys: albaK, look: BAR1(ALBA, { expr: 'focus' }), face: (tt) => tt > cross + 0.3 ? [PL - 4, -2.6] : null,
    act: (tt, st, lo) => tt > cross - 0.32 ? { pose: kickPose(tt - cross, runCyc(lo.ph, 1), { left: true, power: 0.9 }) } : null }, ex);
  const suK = [[t0, PL - 13.4, -4.6], [hit - 0.24, PL - 6.7, -2.95], [hit, PL - 5.15, -2.62], [hit + 0.35, PL - 4.6, -2.5], [12.25, PL - 4.6, -2.5], [13.4, PL - 8.6, -7.6]];
  actor(c, t, { keys: suK, look: BAR1(SUAREZ, { expr: t > 12.0 ? 'joy' : 'focus' }), face: (tt) => tt < 12.25 ? [PL + 2, -2.4] : null,
    act: (tt, st, lo) => {
      if (tt > hit - 0.24 && tt < 12.25) { const k = seg(tt, hit - 0.24, hit - 0.05), up = seg(tt, 12.0, 12.25); return { pose: mixPose(mixPose(lo.pose, SLIDE, k), READY, up), hy: lerp(-0.55 * k, 0, up) }; }
      if (tt >= 12.25) return { pose: planeArms(tt, 12.25, lo) }; return null; } }, ex);
  actor(c, t, { keys: [[t0, PL - 13.4, -2.4], [hit, PL - 7.3, -3.9], [hit + 0.35, PL - 6.7, -3.9]], look: LIV1(MATIP, { expr: t > 12.1 ? 'sad' : 'focus' }), face: (tt) => tt < 12.1 ? [PL - 4.5, -2.5] : null, act: react(12.15, HANDS_HIPS) }, ex);
  actor(c, t, { keys: [[t0, PL - 10.2, 1.9], [hit + 0.1, PL - 6.8, 0.3]], look: LIV1(VVD, { expr: t > 12.1 ? 'shock' : 'focus' }), face: [PL - 4.5, -2.5], act: react(12.1, HANDS_HEAD) }, ex);
  actor(c, t, { keys: [[t0, PL - 15.6, -9.0], [cross + 0.1, PL - 13.2, -9.7], [12.4, PL - 12.0, -8.8]], look: LIV1(TRENT, { expr: 'focus' }), face: (tt) => [PL - 5, -3] }, ex);
  keeper(c, t, { x: PL - 0.7, set: [[t0, -0.6], [cross + 0.15, -1.9], [hit, -2.0]], diveT: hit + 0.08, dur: 0.5, tz: -0.4, ty: 0.3, reach: 0.4, look: LIP_ALI1() }, ex);
  const bp = t < cross ? dribble(trk(albaK, t), 0.6 + 0.12 * Math.sin(t * 15)) : ballPos([
    { t0: cross, t1: hit, a: dribble(trk(albaK, cross), 0.6), b: [PL - 4.5, 0.17, -2.5], h: 0.22 },
    { t0: hit, t1: hit + 0.22, a: [PL - 4.5, 0.17, -2.5], b: [PL + 0.05, 0.28, -0.6] }, ...netPieces(hit + 0.22, [PL + 0.05, 0.28, -0.6], 1)], t);
  ex.push(ballItemR(c, bp, t));
  stage(c, t, campF, ex, t > 12.0);
  scoreBug(t, seg(t, t0, t0 + 0.2), 'BAR', t > 12.0 ? 1 : 0, 0, 'LIV', "26'");
  { const q = P(c, [PL - 9.4, 2.5, -11.0]); if (q && q[0] > 60 && q[0] < W - 60) nameTag(q[0], q[1], 'JORDI ALBA', seg(t, t0 + 0.2, t0 + 0.4) * (1 - seg(t, 11.7, 11.85)), '#ffffff', INK, 28); }
  tagP(540, 1580, 'LUIS SUÁREZ', seg(t, t0 + 0.15, t0 + 0.35), '#ffd23f', INK, 70, -3);
  tagP(540, 1710, 'EX-LIVERPOOL', seg(t, 12.2, 12.4), '#c8102e', '#fff', 46, 2);
  stampP(540, 300, 'GOAL!', seg(t, 12.05, 12.2), '#e23b2e', -8, 96);
}
function LIP_ALI1() { return LIVP(ALISSON, 'gkpink'); }
function LIP_ALI2() { return LIVP(ALISSON, 'gkalloy'); }

// ---------- S4: Messi 75' (Suárez hits the bar, Messi taps in) and 82' (the free kick) ----------
function A_shot4(t) {
  if (t < TA.s4b) {
    const t0 = TA.s4, shot = 13.66, bar = 13.92, reb = 14.3, tap = 14.48;
    const c = lookCam(PL - 21, 12, -11, PL - 6.5, 0, 2.0, 1800, H * 0.46);
    const ex = [];
    const suK = [[t0, PL - 12.3, 6.0], [shot, PL - 11.0, 5.15], [shot + 0.4, PL - 10.4, 4.8], [15.45, PL - 9.6, 4.2]];
    actor(c, t, { keys: suK, look: BAR1(SUAREZ, { expr: t > 14.75 ? 'joy' : 'focus' }), face: (tt) => tt < 14.7 ? [PL, 1.5] : null,
      act: (tt, st, lo) => tt > shot - 0.32 && tt < shot + 0.7 ? { pose: kickPose(tt - shot, runCyc(lo.ph, 0.8), { power: 1 }) } : tt > 14.75 ? { pose: mixPose(lo.pose, F_ARMS_UP, seg(tt, 14.75, 15.0)) } : null }, ex);
    const meK = [[t0, PL - 12.4, -0.5], [reb, PL - 6.5, 0.1], [tap, PL - 6.15, 0.15], [tap + 0.4, PL - 5.6, 0.2], [15.45, PL - 6.2, 2.2]];
    actor(c, t, { keys: meK, look: BAR1(MESSI, { expr: t > 14.75 ? 'joy' : 'focus' }), face: (tt) => tt < 14.9 ? [PL, 0.2] : null,
      act: (tt, st, lo) => tt > tap - 0.3 && tt < tap + 0.5 ? { pose: kickPose(tt - tap, runCyc(lo.ph, 0.6), { left: true, power: 0.3 }) } : tt > 14.9 ? { pose: mixPose(lo.pose, F_ARMS_UP, seg(tt, 14.9, 15.15)) } : null }, ex);
    actor(c, t, { keys: [[t0, PL - 9.2, 3.4], [shot, PL - 9.7, 4.1], [reb + 0.1, PL - 8.6, 3.0]], look: LIV1(VVD, { expr: t > 14.75 ? 'sad' : 'focus' }), face: (tt) => tt < shot ? [PL - 11, 5.2] : [PL - 5, 0.5], act: react(14.8, HANDS_HIPS) }, ex);
    actor(c, t, { keys: [[t0, PL - 10.0, -3.2], [tap + 0.1, PL - 6.6, -2.4]], look: LIV1(MATIP, { expr: t > 14.75 ? 'shock' : 'focus' }), face: [PL - 4, 0.5], act: react(14.8, HANDS_HEAD) }, ex);
    keeper(c, t, { x: PL - 0.8, set: [[t0, 0.1], [shot, 1.0]], diveT: shot + 0.04, dur: 0.5, tz: 3.2, ty: 2.3, reach: 0.65, look: LIP_ALI1() }, ex);
    const pieces = [{ t0, t1: shot, a: [PL - 13.5, 0.17, 7.6], b: [PL - 10.45, 0.17, 4.95] },
      { t0: shot, t1: bar, a: [PL - 10.45, 0.17, 4.95], b: [PL - 0.05, 2.4, 1.7], h: 0.3 },
      { t0: bar, t1: reb, a: [PL - 0.05, 2.4, 1.7], b: [PL - 5.6, 0.17, 0.25], h: 0.9 },
      { t0: tap, t1: tap + 0.26, a: [PL - 5.6, 0.17, 0.25], b: [PL + 0.05, 0.25, -0.8] }, ...netPieces(tap + 0.24, [PL + 0.05, 0.25, -0.8], 1)];
    ex.push(ballItemR(c, ballPos(pieces, t), t));
    stage(c, t, campF, ex, t > 14.75);
    scoreBug(t, 1, 'BAR', t > 14.72 ? 2 : 1, 0, 'LIV', "75'");
    tagP(540, 1580, 'LIONEL MESSI', seg(t, t0 + 0.15, t0 + 0.35), '#ffd23f', INK, 70, -3);
    if (t > bar && t < bar + 0.5) { const q = P(c, [PL, 2.44, 1.7]); if (q) stamp(q[0] < W / 2 ? q[0] + 90 : q[0] - 90, q[1] - 70, 'CROSSBAR!', seg(t, bar, bar + 0.1) * (1 - seg(t, bar + 0.35, bar + 0.5)), '#ffd23f', -8, 50); }
    stampP(540, 300, '2–0', seg(t, 14.75, 14.9), '#e23b2e', -8, 96);
    return;
  }
  // free kick, 82': left foot over the wall, into the top corner
  const t0 = TA.s4b, kick = 16.25, u = seg(t, kick, kick + 0.95);
  const mx = PL - 27.5, mz = 3.5;
  const c = lookCam(mx - 10, 7.5, mz + 4, PL - 6, 0.5, -1.5, 1250, H * 0.28);
  const ex = [];
  actor(c, t, { keys: [[t0, mx - 2.0, mz - 1.5], [kick - 0.62, mx - 2.0, mz - 1.5], [kick - 0.02, mx - 0.4, mz - 0.22], [kick + 0.3, mx + 0.3, mz + 0.0]], look: BAR1(MESSI, { back: true, expr: 'focus' }), face: [PL, -2],
    act: (tt, st, lo) => tt < kick - 0.62 ? { pose: mixPose(IDLE, { tor: -86, head: 10, aL1: 120, aL2: 80, aR1: 70, aR2: 40 }, 0.6 + 0.4 * Math.sin(tt * 2)) } : tt < kick + 0.75 ? { pose: kickPose(tt - kick, runCyc(lo.ph, 0.55), { left: true }) } : { pose: mixPose(IDLE, F_VARDY_CEL, seg(tt, kick + 1.0, kick + 1.4)) } }, ex);
  const wx = mx + 9.15 * 0.95, wz = mz - 9.15 * 0.25;
  for (let i = 0; i < 4; i++) { const ju = seg(t, kick + 0.05, kick + 0.55), j = ju > 0 && ju < 1 ? Math.sin(ju * Math.PI) * 0.5 : 0;
    const wp = ju > 0 && ju < 1 ? mixPose(H_COCK, { tor: -90, aL1: 60, aL2: 120, aR1: 120, aR2: 60 }, 0.5) : { tor: -90, head: 0, fx: 0, lL1: 98, lL2: 92, lR1: 82, lR2: 88, aL1: 60, aL2: 120, aR1: 120, aR2: 60 };
    ex.push(fig(c, [wx + i * 0.1, j, wz - 1.2 + i * 0.75], wp, Object.assign(LIVG(i), { front: true, expr: 'focus' }), 1.05)); }
  keeper(c, t, { x: PL - 0.6, set: [[t0, 0.9], [kick, 0.5]], diveT: kick + 0.5, dur: 0.55, tz: -3.2, ty: 2.25, reach: 0.55, look: LIP_ALI1() }, ex);
  const p0 = [mx + 0.5, 0.17, mz], p1 = [PL + 0.3, 2.25, -3.2];
  const bp = t < kick ? p0 : u < 1 ? [lerp(p0[0], p1[0], u), lerp(p0[1], p1[1], u) + 3.2 * 4 * u * (1 - u) * (1 - u * 0.3), lerp(p0[2], p1[2], u) + 3.2 * Math.sin(u * Math.PI) * 0.9] : [PL + 0.9, Math.max(0.17, 2.25 - 4.9 * (t - kick - 0.95) ** 2), -3.2];
  ex.push(ballItem(c, bp, t * 9));
  campF(c, t, { cheer: t > kick + 0.95 }, ex);
  if (t > kick && t < kick + 1) { const pts = []; for (let i = 0; i <= 14; i++) { const uu = u * i / 14; pts.push(P(c, [lerp(p0[0], p1[0], uu), lerp(p0[1], p1[1], uu) + 3.2 * 4 * uu * (1 - uu) * (1 - uu * 0.3), lerp(p0[2], p1[2], uu) + 3.2 * Math.sin(uu * Math.PI) * 0.9])); } ctx.strokeStyle = 'rgba(255,230,120,0.8)'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.setLineDash([2, 18]); ctx.beginPath(); pts.forEach((q, i) => q && (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); ctx.stroke(); ctx.setLineDash([]); }
  scoreBug(t, 1, 'BAR', t > kick + 0.95 ? 3 : 2, 0, 'LIV', "82'");
  tagP(540, 1580, 'FREE KICK', seg(t, t0 + 0.4, t0 + 0.6), '#ffffff', INK, 60, -3);
  const k6 = seg(t, 16.85, 17.05); if (k6 > 0) { bigTextP(540, 360, '600', k6, 210, '#ffd23f', -5); tagP(540, 520, 'GOALS FOR BARÇA', seg(t, 17.6, 17.8), '#ffffff', INK, 48, 3); }
}

// ---------- S8: Origi 7' – Mané to Henderson, ter Stegen parries, Origi taps in ----------
function A_shot8(t) {
  const t0 = TA.s8, pass = 30.02, recv = 30.28, shot = 30.48, save = 30.64, reb = 30.95, tap = 31.0;
  const c = lookCam(-PL + 26, 14, -2.5, -PL + 7, 0, -2, 1650, H * 0.36);
  const ex = [];
  actor(c, t, { keys: [[t0, -PL + 15.8, -0.5], [pass, -PL + 15.4, -0.8], [32.4, -PL + 12.4, -2.4]], look: LIV2(MANE, { expr: t > 31.2 ? 'joy' : 'focus' }), face: (tt) => tt < 30.5 ? [-PL + 11, -6.5] : [-PL, -1],
    act: (tt, st, lo) => tt < pass + 0.5 ? { pose: kickPose(tt - pass, runCyc(lo.ph, 0.6), { power: 0.4 }) } : tt > 31.25 ? { pose: mixPose(lo.pose, F_ARMS_UP, seg(tt, 31.25, 31.5)) } : null }, ex);
  const heK = [[t0, -PL + 12.9, -7.7], [recv, -PL + 11.2, -6.3], [shot, -PL + 10.4, -5.8], [31.1, -PL + 8.8, -5.0], [32.4, -PL + 8.3, -4.4]];
  actor(c, t, { keys: heK, look: LIV2(HENDO, { expr: t > 31.2 ? 'joy' : 'focus' }), face: (tt) => tt < 31.3 ? [-PL, -1.5] : null,
    act: (tt, st, lo) => tt > shot - 0.3 && tt < shot + 0.65 ? { pose: kickPose(tt - shot, runCyc(lo.ph, 1), { power: 0.9 }) } : tt > 31.3 ? { pose: mixPose(lo.pose, F_ARMS_UP, seg(tt, 31.3, 31.55)) } : null }, ex);
  const orK = [[t0, -PL + 11.6, 2.6], [reb, -PL + 5.25, -0.25], [tap + 0.15, -PL + 4.6, -0.3], [32.4, -PL + 6.6, -5.2]];
  actor(c, t, { keys: orK, look: LIV2(ORIGI, { expr: t > 31.2 ? 'joy' : 'focus' }), face: (tt) => tt < 31.25 ? [-PL, 0] : null,
    act: (tt, st, lo) => tt > tap - 0.3 && tt < tap + 0.4 ? { pose: kickPose(tt - tap, runCyc(lo.ph, 0.9), { power: 0.35 }) } : tt > 31.25 ? { pose: planeArms(tt, 31.25, lo) } : null }, ex);
  actor(c, t, { keys: [[t0, -PL + 12.6, -10.4], [shot, -PL + 10.8, -8.4], [31.2, -PL + 9.8, -7.4]], look: BAR2(ALBA, { expr: t > 31.2 ? 'sad' : 'focus' }), face: [-PL + 10, -5.5], act: react(31.25, HANDS_HIPS) }, ex);
  actor(c, t, { keys: [[t0, -PL + 8.6, 0.4], [save, -PL + 7.2, -1.9], [31.2, -PL + 6.4, -1.5]], look: BAR2(PIQUE, { expr: t > 31.2 ? 'shock' : 'focus' }), face: (tt) => tt < save ? [-PL + 11, -6] : [-PL + 4.5, -0.3], act: react(31.22, HANDS_HEAD) }, ex);
  actor(c, t, { keys: [[t0, -PL + 10.2, 4.3], [tap, -PL + 6.6, 1.9]], look: BAR2(LENGLET, { expr: t > 31.2 ? 'shock' : 'focus' }), face: [-PL + 4.5, -0.3], act: react(31.2, HANDS_HEAD) }, ex);
  keeper(c, t, { x: -PL + 0.6, set: [[t0, 0.7], [shot, -1.4]], diveT: shot - 0.03, dur: 0.45, tz: -2.8, ty: 0.35, reach: 0.72, look: LIVP(TERST, 'gkbar') }, ex);
  const pieces = [{ t0: pass, t1: recv, a: [-PL + 14.8, 0.17, -1.0], b: dribble(trk(heK, recv), 0.55), h: 0.1 },
    { t0: recv, t1: shot, a: dribble(trk(heK, recv), 0.55), b: dribble(trk(heK, shot), 0.55) },
    { t0: shot, t1: save, a: dribble(trk(heK, shot), 0.55), b: [-PL + 0.75, 0.35, -2.25] },
    { t0: save, t1: reb, a: [-PL + 0.75, 0.35, -2.25], b: [-PL + 4.6, 0.17, -0.3], h: 0.45 },
    { t0: tap, t1: tap + 0.2, a: [-PL + 4.6, 0.17, -0.3], b: [-PL - 0.05, 0.3, 1.0] }, ...netPieces(tap + 0.2, [-PL - 0.05, 0.3, 1.0], -1)];
  const p0 = [-PL + 15.2, 0.17, -0.6];
  ex.push(ballItemR(c, t < pass ? p0 : ballPos(pieces, t), t));
  stage(c, t, anfF, ex, t > 31.2);
  scoreBug(t, seg(t, t0, t0 + 0.2), 'LIV', t > 31.2 ? 1 : 0, 0, 'BAR', "7'", t > 31.2 ? 'AGG 1–3' : 'AGG 0–3');
  { const q = P(c, [-PL + 11.2, 2.5, -6.3]); if (q && q[0] > 60 && q[0] < W - 60) nameTag(q[0], q[1], 'HENDERSON', seg(t, t0 + 0.15, t0 + 0.35) * (1 - seg(t, 30.7, 30.85)), '#ffffff', INK, 28); }
  if (t > save - 0.02 && t < save + 0.45) { const q = P(c, [-PL + 0.7, 1.6, -2.3]); if (q) stamp(clamp(q[0], 200, 880), q[1] - 60, 'SAVED…', seg(t, save, save + 0.08) * (1 - seg(t, save + 0.3, save + 0.45)), '#ffd23f', -6, 50); }
  tagP(540, 1580, 'DIVOCK ORIGI', seg(t, 30.9, 31.1), '#ffd23f', INK, 70, -3);
  stampP(540, 330, '1–0', seg(t, 31.2, 31.35), '#e23b2e', -8, 100);
}

// ---------- S10: Wijnaldum 54' (Trent's low cross) and 56' (header from Shaqiri's cross) ----------
function A_shot10(t) {
  if (t < TA.s10b) {
    const t0 = TA.s10, cross = 37.2, hit = 37.62;
    const pan = ease(seg(t, 37.22, 37.7)); const c = lookCam(PL - 24, 13, -7, lerp(PL - 13.5, PL - 5.5, pan), 0, lerp(10.5, 0.8, pan), 1550, H * 0.42);
    const ex = [];
    const trK = [[t0, PL - 17.0, 16.2], [cross, PL - 16.0, 15.5], [38.4, PL - 15.0, 14.9]];
    actor(c, t, { keys: trK, look: LIV2(TRENT, { expr: 'focus' }), face: (tt) => tt < cross + 0.5 ? [PL - 8, 3] : null,
      act: (tt, st, lo) => tt > cross - 0.3 && tt < cross + 0.7 ? { pose: kickPose(tt - cross, runCyc(lo.ph, 0.7), { power: 0.8 }) } : null }, ex);
    const wiK = [[t0, PL - 15.4, 0.6], [hit, PL - 10.7, 2.3], [hit + 0.3, PL - 9.9, 2.4], [38.4, PL - 8.9, 2.1]];
    actor(c, t, { keys: wiK, look: LIV2(WIJNAL, { expr: t > 37.95 ? 'joy' : 'focus' }), face: (tt) => tt < 38.0 ? [PL, 0] : null,
      act: (tt, st, lo) => tt > hit - 0.3 && tt < hit + 0.55 ? { pose: kickPose(tt - hit, runCyc(lo.ph, 1), { power: 0.85 }) } : tt > 38.0 ? { pose: mixPose(lo.pose, F_ARMS_UP, seg(tt, 38.0, 38.25)) } : null }, ex);
    actor(c, t, { keys: [[t0, PL - 11.6, 3.0], [hit, PL - 8.0, 1.2]], look: BAR2(LENGLET, { expr: t > 37.95 ? 'shock' : 'focus' }), face: (tt) => tt < hit ? [PL - 14, 12] : [PL, 0], act: react(38.0, HANDS_HEAD) }, ex);
    actor(c, t, { keys: [[t0, PL - 9.4, -1.6], [hit, PL - 7.3, -0.5]], look: BAR2(PIQUE, { expr: t > 37.95 ? 'sad' : 'focus' }), face: [PL - 10.5, 2.3], act: react(38.0, HANDS_HIPS) }, ex);
    actor(c, t, { keys: [[t0, PL - 18.4, 12.4], [cross, PL - 17.4, 13.6], [38.4, PL - 16.6, 14.0]], look: BAR2(ALBA, { expr: 'focus' }), face: [PL - 16.6, 18.9] }, ex);
    actor(c, t, { keys: [[t0, PL - 11.0, -4.4], [38.4, PL - 6.4, -2.6]], look: LIV2(MANE, { expr: t > 38 ? 'joy' : 'focus' }), face: (tt) => [PL, 0] }, ex);
    keeper(c, t, { x: PL - 0.7, set: [[t0, 1.6], [hit, 0.6]], diveT: hit + 0.02, dur: 0.45, tz: -1.3, ty: 0.25, reach: 0.75, look: LIVP(TERST, 'gkbar') }, ex);
    const cA = dribble(trk(trK, cross), 0.5), sA = [PL - 10.05, 0.17, 2.35], gl = [PL + 0.05, 0.22, -1.05];
    const pieces = [{ t0, t1: cross, a: [PL - 16.8, 0.17, 15.2], b: cA }, { t0: cross, t1: hit, a: cA, b: sA, h: 0.15 }, { t0: hit, t1: hit + 0.26, a: sA, b: gl }, ...netPieces(hit + 0.26, gl, 1)];
    ex.push(ballItemR(c, ballPos(pieces, t), t));
    stage(c, t, anfF, ex, t > 37.92);
    scoreBug(t, 1, 'LIV', t > 37.92 ? 2 : 1, 0, 'BAR', "54'", t > 37.92 ? 'AGG 2–3' : 'AGG 1–3');
    { const q = P(c, [PL - 16.0, 2.5, 15.5]); if (q && q[0] > 60 && q[0] < W - 60) nameTag(q[0], q[1], 'TRENT', seg(t, t0 + 0.05, t0 + 0.25) * (1 - seg(t, 37.7, 37.85)), '#ffffff', INK, 28); }
    tagP(540, 1580, 'GEORGINIO WIJNALDUM', seg(t, t0 + 0.1, t0 + 0.3), '#ffd23f', INK, 58, -3);
    stampP(540, 330, '2–0', seg(t, 37.95, 38.1), '#e23b2e', -8, 100);
    return;
  }
  const t0 = TA.s10b, cross = 38.52, hit = 38.9;
  const pan = ease(seg(t, 38.56, 38.98)); const c = lookCam(PL - 24, 13, 8, lerp(PL - 13.5, PL - 5.5, pan), 0, lerp(-11.5, 0.5, pan), 1550, H * 0.42);
  const ex = [];
  const shK = [[t0, PL - 18.8, -18.6], [cross, PL - 18.2, -18.2], [40.4, PL - 17.2, -17.4]];
  actor(c, t, { keys: shK, look: LIV2(SHAQIRI, { expr: t > 39.2 ? 'joy' : 'focus' }), face: (tt) => tt < 39.2 ? [PL - 8, 0] : null,
    act: (tt, st, lo) => tt < cross + 0.7 ? { pose: kickPose(tt - cross, runCyc(lo.ph, 0.5), { left: true, power: 1 }) } : tt > 39.25 ? { pose: mixPose(lo.pose, F_ARMS_UP, seg(tt, 39.25, 39.5)) } : null }, ex);
  const wiK = [[t0, PL - 13.6, 3.3], [hit - 0.35, PL - 8.9, 1.05], [hit, PL - 8.05, 0.6], [hit + 0.4, PL - 7.5, 0.5], [40.4, PL - 8.4, 3.4]];
  actor(c, t, { keys: wiK, look: LIV2(WIJNAL, { expr: t > 39.2 ? 'joy' : 'focus' }), face: (tt) => tt < 39.3 ? [PL, 0.6] : null,
    act: (tt, st, lo) => tt > hit - 0.5 && tt < hit + 0.6 ? { pose: headerPose(tt - hit, runCyc(lo.ph, 1)), hy: headerHy(tt - hit) } : tt >= hit + 0.6 ? { pose: mixPose(lo.pose, F_ARMS_UP, seg(tt, 39.5, 39.75)) } : null }, ex);
  actor(c, t, { keys: [[t0, PL - 11.0, -1.6], [hit - 0.2, PL - 9.4, -0.6], [40.4, PL - 9.0, -0.4]], look: BAR2(LENGLET, { expr: t > 39.2 ? 'shock' : 'focus' }), face: [PL - 9, -4],
    act: (tt, st, lo) => tt > hit - 0.35 && tt < hit + 0.75 ? { pose: headerPose(tt - hit - 0.15, IDLE), hy: 0.6 * headerHy(tt - hit - 0.15) } : tt > 39.3 ? { pose: mixPose(lo.pose, HANDS_HEAD, seg(tt, 39.4, 39.7)) } : null }, ex);
  actor(c, t, { keys: [[t0, PL - 8.6, -3.4], [hit, PL - 7.0, -2.6]], look: BAR2(PIQUE, { expr: t > 39.2 ? 'sad' : 'focus' }), face: [PL - 12, -9], act: react(39.3, HANDS_HIPS) }, ex);
  actor(c, t, { keys: [[t0, PL - 13.0, -4.4], [hit, PL - 10.5, -3.6]], look: LIV2(ORIGI, { expr: t > 39.2 ? 'joy' : 'focus' }), face: [PL, 0], act: react(39.3, F_ARMS_UP) }, ex);
  keeper(c, t, { x: PL - 0.7, set: [[t0, -1.3], [hit - 0.05, 0.3]], diveT: hit + 0.05, dur: 0.5, tz: 2.7, ty: 2.1, reach: 0.55, look: LIVP(TERST, 'gkbar') }, ex);
  const cA = dribble(trk(shK, cross), 0.5), hP = [PL - 7.75, 2.3, 0.55], gl = [PL + 0.05, 2.05, 2.75];
  const pieces = [{ t0: cross, t1: hit, a: cA, b: hP, h: 3.2 }, { t0: hit, t1: hit + 0.3, a: hP, b: gl, h: 0.2 }, ...netPieces(hit + 0.3, gl, 1)];
  ex.push(ballItemR(c, ballPos(pieces, t), t));
  stage(c, t, anfF, ex, t > 39.2);
  scoreBug(t, 1, 'LIV', t > 39.2 ? 3 : 2, 0, 'BAR', "56'", t > 39.2 ? 'AGG 3–3' : 'AGG 2–3');
  { const q = P(c, [PL - 18.2, 2.5, -18.2]); if (q && q[0] > 60 && q[0] < W - 60) nameTag(q[0], q[1], 'SHAQIRI', seg(t, t0 + 0.05, t0 + 0.25) * (1 - seg(t, 39.0, 39.15)), '#ffffff', INK, 28); }
  tagP(540, 1580, '2 GOALS IN 2 MINUTES', seg(t, t0 + 0.05, t0 + 0.25), '#ffffff', INK, 50, -3);
  stampP(540, 330, '3–3 AGG', seg(t, 39.2, 39.35), '#e23b2e', -8, 96);
}

// ---------- 79': the corner – taken from the right (Kenny Dalglish Stand side, Kop end) ----------
const CK2 = [PL - 0.3, PW - 0.3], TSPOT = [PL - 1.6, PW - 0.35], ORP2 = [PL - 6.9, 2.6], BB2 = [PL + 2.2, PW + 1.2];
const CBALL = [CK2[0] - 0.35, 0.17, CK2[1] - 0.35];
// Barcelona players turned away, organising themselves
const BW2 = [[PL - 8.2, -0.8, PIQUE], [PL - 10.2, 5.8, LENGLET], [PL - 12.6, 2.6, BUSQ], [PL - 9.2, -1.6, ALBA], [PL - 14.2, 8.4, VIDAL], [PL - 11.6, 10.2, SERGI]];
function barWalkers(c, t, ex, opt = {}) {
  BW2.forEach(([x, z, who], j) => { const w0 = opt.w0 ?? 0, w = opt.frozen ? 0 : Math.max(0, t - w0);
    const k = [[w0, x, z], [w0 + 6, x - 1.2 - 0.15 * j, z + 0.9 + 0.2 * (j % 3)]];
    actor(c, opt.frozen ? w0 : t, { keys: k, look: BAR2(who, { expr: opt.kick && t > opt.kick + 0.5 ? 'shock' : 'think', gaze: [-0.6, 0] }), seed: j * 1.7,
      act: (tt, st, lo) => opt.kick && t > opt.kick + 0.45 ? { pose: mixPose(IDLE, F_SHRUG, seg(t, opt.kick + 0.45, opt.kick + 0.8)) } : null,
      face: opt.kick && t > opt.kick + 0.4 ? [ORP2[0], ORP2[1]] : null }, ex); });
}
function A_shotHook(t) {
  const c = lookCam(PL - 17, 15, -8, PL - 6, 0, 9, 1150, H * 0.38);
  const ex = []; barWalkers(c, 0, ex, { frozen: true, w0: 47.0 });
  actor(c, 0, { keys: [[0, PL - 4.6, PW - 0.7]], look: LIV2(TRENT, { expr: 'smug' }), face: CK2 }, ex);
  actor(c, 0, { keys: [[0, ORP2[0], ORP2[1]]], look: LIV2(ORIGI, { expr: 'focus' }), face: CK2, act: () => ({ pose: READY }) }, ex);
  actor(c, 0, { keys: [[0, PL - 7.4, PW - 4.6]], look: LIV2(SHAQIRI, { expr: 'focus' }), face: CK2, act: () => ({ pose: runCyc(1.2, 0.3) }) }, ex);
  keeper(c, 0, { x: PL - 0.7, z: 1.0, look: LIVP(TERST, 'gkbar') }, ex);
  ex.push(ballItem(c, CBALL, 0));
  ctx.save(); const z = 1 + 0.05 * t; ctx.translate(W / 2, 760); ctx.scale(z, z); ctx.translate(-W / 2, -760);
  anfF(c, t, {}, ex);
  ctx.restore();
  ctx.fillStyle = 'rgba(10,14,30,0.25)'; ctx.fillRect(0, 0, W, H);
  const lab = (p, txt, k, col) => { const q = P(c, p); if (!q) return; const x = W / 2 + (q[0] - W / 2) * (1 + 0.05 * t), y = 760 + (q[1] - 760) * (1 + 0.05 * t); nameTag(x, y, txt, k, col, col === '#ffffff' ? INK : '#fff', 30); };
  const nl = typeof REW !== 'undefined' && REW ? 0 : 1; const k1 = nl * seg(t, 1.0, 1.2), k2 = nl * seg(t, 1.7, 1.9), k3 = nl * seg(t, 2.4, 2.6);
  lab([BW2[0][0], 2.45, BW2[0][1]], 'NOT LOOKING', k1, '#e23b2e'); lab([BW2[1][0], 2.45, BW2[1][1]], 'NOT LOOKING', k1, '#e23b2e');
  lab([ORP2[0], 2.45, ORP2[1]], 'UNMARKED', k2, '#2fa36b'); lab([PL - 4.6, 2.45, PW - 0.7], 'TRENT', k3, '#ffffff');
  tagP(540, 1580, "79'", seg(t, 0.25, 0.45), '#ffd23f', INK, 90, -4);
  if (t > 3.6) { const rw = seg(t, 3.6, TA.s1b + 1.75); filterAll(`grayscale(${rw}) contrast(${1 + rw * 0.3})`); }
}
const CROUCH_PLACE = { tor: -66, head: 24, fx: 0.7, lL1: 70, lL2: 112, lR1: 86, lR2: 116, aL1: 55, aL2: 70, aR1: 45, aR2: 60 };
// ---------- S11: the ball boy gets it back to Trent ----------
function A_shot11(t) {
  const t0 = TA.s11, u = ease(seg(t, t0, TA.s12));
  const c = lookCam(lerp(PL - 9, PL - 8.5, u), 11, PW - 10, PL + 0.8, 0.4, PW + 1.2, 1350, H * 0.42);
  const ex = [];
  const thr = 43.7, land = 44.25, place = 44.75;
  const bbPose = t < thr - 0.35 ? mixPose(IDLE, { aR1: 60, aR2: 0 }, seg(t, 42.6, 42.9)) : t < thr + 0.25 ? keyT([[thr - 0.35, { tor: -80, head: -6, fx: 0.6, lL1: 104, lL2: 90, lR1: 76, lR2: 90, aL1: 110, aL2: 90, aR1: -150, aR2: -130 }], [thr, { tor: -100, head: 6, fx: 0.6, lL1: 96, lL2: 92, lR1: 84, lR2: 88, aL1: 120, aL2: 90, aR1: 10, aR2: 20 }], [thr + 0.25, IDLE]], t) : mixPose(IDLE, F_ARMS_UP, seg(t, 45.0, 45.3));
  ex.push(fig(c, [BB2[0], 0, BB2[1]], bbPose, LIVP({ hair: 'flat', hairCol: '#6a4422', skin: SK.fair }, 'ballboy', { dir: faceDir(c, BB2, TSPOT), expr: t > land ? 'joy' : 'focus' }), 0.85));
  // Trent jogs to the flag, takes the ball, places it
  actor(c, t, { keys: [[t0, PL - 6.2, PW - 3.6], [42.9, TSPOT[0], TSPOT[1]]], look: LIV2(TRENT, { expr: t > land ? 'smug' : 'focus' }), face: (tt) => tt < 42.9 ? null : tt < land + 0.15 ? BB2 : tt < place + 0.45 ? [CBALL[0], CBALL[2]] : [PL - 7, 2],
    act: (tt, st, lo) => tt > 43.3 && tt < land + 0.1 ? { pose: mixPose(IDLE, F_HOLD_OUT, seg(tt, 43.3, 43.6)) } : tt >= land + 0.1 && tt < place + 0.5 ? { pose: keyT([[land + 0.1, F_HOLD_OUT], [place - 0.1, CROUCH_PLACE], [place + 0.1, CROUCH_PLACE], [place + 0.5, IDLE]], tt), hy: -0.12 * Math.sin(Math.PI * seg(tt, land + 0.1, place + 0.5)) } : null }, ex);
  BW2.slice(0, 4).forEach(([x, z, who], j) => actor(c, t, { keys: [[t0, x + 3, z + 0.6], [TA.s12, x + 0.6, z + 0.1]], look: BAR2(who, { expr: 'think' }), seed: j }, ex));
  const p0 = [BB2[0] - 0.3, 1.9, BB2[1] + 0.2], p1 = [TSPOT[0] + 0.3, 1.0, TSPOT[1] - 0.15];
  const bp = t < thr ? [BB2[0] + 0.25, 1.15, BB2[1]] : t < land ? (k => [lerp(p0[0], p1[0], k), lerp(p0[1], p1[1], k) + 1.2 * Math.sin(k * Math.PI), lerp(p0[2], p1[2], k)])(seg(t, thr, land)) : t < place ? p1 : CBALL;
  ex.push(ballItem(c, t > land && t < place ? [lerp(p1[0], CBALL[0], seg(t, place - 0.3, place)), lerp(p1[1], 0.17, seg(t, place - 0.3, place)), lerp(p1[2], CBALL[2], seg(t, place - 0.3, place))] : bp, t < land ? t * 6 : 0));
  anfF(c, t, {}, ex);
  scoreBug(t, seg(t, t0, t0 + 0.2), 'LIV', 3, 0, 'BAR', "79'", 'AGG 3–3');
  tagP(540, 1580, 'CORNER', seg(t, 41.6, 41.8), '#ffd23f', INK, 70, -3);
  { const q = P(c, [BB2[0], 2.1, BB2[1]]); if (q && q[0] > 60 && q[0] < W - 60) nameTag(q[0], q[1], 'BALL BOY', seg(t, 43.1, 43.3), '#ffd23f', INK, 32); }
  stampP(540, 330, 'FAST!', seg(t, 44.65, 44.8), '#2fa36b', -8, 96);
}
// ---------- S12: Trent walks away… turns… and whips it in before Barça are set ----------
function A_shot12(t) {
  const t0 = TA.s12, kick = 48.4, arrive = 49.75;
  const c = lookCam(PL - 17, 15, -8, PL - 6, 0, 9, 1150, H * 0.38);
  const ex = []; barWalkers(c, t, ex, { w0: t0 - 1.6, kick });
  const trK = [[t0, TSPOT[0], TSPOT[1]], [t0 + 0.2, TSPOT[0], TSPOT[1]], [47.1, PL - 4.6, PW - 0.7], [47.75, PL - 4.6, PW - 0.7], [kick - 0.02, CBALL[0] - 0.45, CBALL[2] + 0.05], [kick + 0.5, CBALL[0] - 0.05, CBALL[2] - 0.35]];
  actor(c, t, { keys: trK, look: LIV2(TRENT, { expr: t > 47.2 ? 'smug' : 'focus' }), face: (tt) => tt < 47.1 ? null : tt < kick + 0.3 ? [CBALL[0], CBALL[2]] : ORP2,
    act: (tt, st, lo) => tt > kick - 0.32 && tt < kick + 0.75 ? { pose: kickPose(tt - kick, runCyc(lo.ph, 0.8), { power: 0.7 }) } : null }, ex);
  actor(c, t, { keys: [[t0, PL - 10.2, PW - 7.2], [kick, PL - 6.0, PW - 4.0], [49.6, PL - 5.4, PW - 3.6]], look: LIV2(SHAQIRI, { expr: 'focus' }), face: (tt) => tt < kick ? CK2 : ORP2 }, ex);
  actor(c, t, { keys: [[t0, ORP2[0] - 0.5, ORP2[1]], [kick, ORP2[0] - 0.5, ORP2[1]], [arrive, ORP2[0] - 0.05, ORP2[1] - 0.1]], look: LIV2(ORIGI, { expr: 'focus' }), face: (tt) => tt < kick ? [PL - 3, PW - 2] : CK2,
    act: (tt, st, lo) => tt < kick ? { pose: READY } : null }, ex);
  keeper(c, t, { x: PL - 0.7, set: [[t0, 1.0], [kick, 1.0], [49.5, 1.7]], look: Object.assign(LIVP(TERST, 'gkbar'), {}) }, ex);
  const pieces = [{ t0: kick, t1: arrive, a: CBALL, b: [ORP2[0] + 0.5, 0.17, ORP2[1] - 0.1], h: 0.3 }];
  ex.push(ballItemR(c, ballPos(pieces, t), t));
  anfF(c, t, {}, ex);
  BW2.slice(0, 2).forEach(([x, z], j) => { const st = trk([[t0 - 1.6, x, z], [t0 + 4.4, x - 1.2 - 0.15 * j, z + 0.9 + 0.2 * (j % 3)]], t); const q = P(c, [st.x, 2.45, st.z]); if (q && q[0] > 60 && q[0] < W - 60) nameTag(q[0], q[1], 'NOT READY', seg(t, 45.6 + j * 0.15, 45.8 + j * 0.15), '#e23b2e', '#fff', 28); });
  { const st = trk(trK, t); const q = P(c, [st.x, 2.45, st.z]); if (q && q[0] > 60 && q[0] < W - 60) nameTag(q[0], q[1], 'TRENT', seg(t, 46.95, 47.15), '#ffffff', INK, 30); }
  { const st = trk([[t0, PL - 10.2, PW - 7.2], [kick, PL - 6.0, PW - 4.0], [49.6, PL - 5.4, PW - 3.6]], t); const q = P(c, [st.x, 2.45, st.z]); if (q && q[0] > 60 && q[0] < W - 60) nameTag(q[0], q[1], 'SHAQIRI', seg(t, 45.9, 46.1) * (1 - seg(t, 46.7, 46.9)), '#ffffff', INK, 26); }
  tagP(540, 1580, 'TRENT ALEXANDER-ARNOLD', seg(t, 47.35, 47.55), '#ffd23f', INK, 52, -3);
  stampP(540, 560, 'QUICK CORNER!', seg(t, kick + 0.05, kick + 0.2), '#2fa36b', -6, 74);
  if (t > kick && t < arrive) { const pts = []; for (let i = 0; i <= 16; i++) { const q = P(c, ballPos(pieces, lerp(kick, t, i / 16))); if (q) pts.push(q); } ctx.strokeStyle = 'rgba(255,230,120,0.75)'; ctx.lineWidth = 8; ctx.setLineDash([4, 18]); ctx.lineCap = 'round'; ctx.beginPath(); pts.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.stroke(); ctx.setLineDash([]); }
}
// ---------- S13: Origi, first time, into the roof of the net ----------
function A_shot13(t) {
  const t0 = TA.s13, hit = 49.75, line = 49.95;
  const c = lookCam(PL - 16, 9, 12.5, PL - 3, 0.6, 1.2, 1400, H * 0.42);
  const ex = [];
  actor(c, t, { keys: [[t0, ORP2[0] - 0.15, ORP2[1] - 0.05], [hit, ORP2[0], ORP2[1] - 0.1], [hit + 0.3, ORP2[0] + 0.4, ORP2[1]], [51.0, PL - 3.8, 5.6]], look: LIV2(ORIGI, { expr: t > 50.0 ? 'joy' : 'focus' }), face: (tt) => tt < 50.2 ? [PL, 2] : null,
    act: (tt, st, lo) => tt < hit + 0.45 ? { pose: kickPose(tt - hit, READY, { power: 0.9 }) } : { pose: planeArms(tt, hit + 0.45, lo) } }, ex);
  actor(c, t, { keys: [[t0, PL - 9.2, -1.1], [50.3, PL - 8.8, -0.2]], look: BAR2(PIQUE, { expr: t > 49.9 ? 'shock' : 'think' }), face: (tt) => tt < 49.8 ? [PL - 15, -2] : [PL, 2], act: react(50.05, HANDS_HEAD) }, ex);
  actor(c, t, { keys: [[t0, PL - 9.8, 3.4], [50.5, PL - 9.3, 3.0]], look: BAR2(LENGLET, { expr: t > 49.9 ? 'shock' : 'think' }), face: (tt) => tt < 49.8 ? [PL - 16, 6] : [PL, 2], act: react(50.1, HANDS_HEAD) }, ex);
  actor(c, t, { keys: [[t0, PL - 12.6, -3.6], [51, PL - 12.6, -3.6]], look: BAR2(ALBA, { expr: t > 49.9 ? 'sad' : 'think' }), face: (tt) => tt < 49.9 ? [PL - 16, -4] : [PL, 2], act: react(50.15, HANDS_HIPS) }, ex);
  keeper(c, t, { x: PL - 0.7, set: [[t0, 1.7]], diveT: hit + 0.06, dur: 0.5, tz: 2.6, ty: 2.2, reach: 0.4, look: LIVP(TERST, 'gkbar') }, ex);
  const sA = [ORP2[0] + 0.5, 0.17, ORP2[1] - 0.1], gl = [PL + 0.05, 2.2, 2.35];
  const pieces = [{ t0, t1: hit, a: [ORP2[0] + 0.1, 0.17, ORP2[1] + 1.0], b: sA }, { t0: hit, t1: line, a: sA, b: gl, h: 0.25 }, ...netPieces(line, gl, 1)];
  ex.push(ballItemR(c, ballPos(pieces, t), t));
  stage(c, t, anfF, ex, t > 49.97);
  scoreBug(t, 1, 'LIV', t > 49.97 ? 4 : 3, 0, 'BAR', "79'", t > 49.97 ? 'AGG 4–3' : 'AGG 3–3');
  const k = seg(t, 49.97, 50.12); if (k > 0) { bigTextP(540, 420, '4–0!', k, 220, '#ffd23f', -5); stampP(540, 1610, 'ORIGI!', seg(t, 50.05, 50.2), '#c8102e', -5, 100); }
}
// sound events on the old TA timeline
A_shot3.ev = [['soft', 11.42], ['kick', 11.76], ['net', 11.98], ['cheer', 12.0]];
A_shot4.ev = [['kick', 13.66], ['clang', 13.92], ['kick', 14.48], ['net', 14.72], ['cheer', 14.75], ['kick', 16.25], ['net', 17.2], ['roar', 17.2]];
A_shot8.ev = [['soft', 30.02], ['kick', 30.48], ['save', 30.64], ['kick', 31.0], ['net', 31.2], ['roar', 31.2]];
A_shot10.ev = [['soft', 37.2], ['kick', 37.62], ['net', 37.88], ['roar', 37.95], ['soft', 38.52], ['head', 38.9], ['net', 39.2], ['roar', 39.2]];
A_shot11.ev = [['save', 44.25]];
A_shot12.ev = [['ooh', 45.6], ['soft', 48.4]];
A_shot13.ev = [['kick', 49.75], ['net', 49.95], ['roar', 50.0]];

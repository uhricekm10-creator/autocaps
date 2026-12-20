// ===== René Higuita – the Scorpion Kick (Wembley 1995) =====
const buf = document.createElement('canvas'); buf.width = W; buf.height = H; const bctx = buf.getContext('2d');
function blurAll(px, dim = 0) { bctx.filter = `blur(${px}px)`; bctx.clearRect(0, 0, W, H); bctx.drawImage(cv, 0, 0); bctx.filter = 'none'; ctx.drawImage(buf, 0, 0); if (dim) { ctx.fillStyle = `rgba(8,14,40,${dim})`; ctx.fillRect(0, 0, W, H); } }
const T = { s2: 4.3, s3: 7.75, s4: 9.45, s5: 11.5, s6: 14.1, s7: 15.15, s8: 18.55, s9: 21.65, s10: 23.0, s11: 24.62, s12: 25.75, s13: 26.55, s14: 27.33, s15: 28.8, s16: 29.75, s17: 32.45, s18: 34.55, end: 37.4 };
function flagBox(x, y, w, id, rot = 0, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot * D2R); ctx.scale(w / 150, w / 150); ctx.fillStyle = INK; rrect(-81, -56, 162, 112, 10); ctx.fill(); ctx.translate(-75, -50); ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 150, 100); ctx.clip(); flagArt(id); ctx.restore(); ctx.restore(); }
function stamp(x, y, text, k, col = '#e23b2e', rot = -12, size = 64) {
  if (k <= 0) return; const s = 1 + 1.2 * (1 - eOut(k)); ctx.save(); ctx.globalAlpha = clamp(k * 2); ctx.translate(x, y); ctx.rotate(rot * D2R); ctx.scale(s, s);
  ctx.font = `italic 900 ${size}px Inter`; const w = ctx.measureText(text).width + 40, h = size * 1.3;
  ctx.fillStyle = 'rgba(255,255,255,0.9)'; rrect(-w / 2, -h / 2, w, h, 12); ctx.fill();
  ctx.strokeStyle = col; ctx.lineWidth = 9; rrect(-w / 2, -h / 2, w, h, 12); ctx.stroke();
  ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 4); ctx.restore();
}
function nameTag(x, y, text, k, bg = '#ffffff', fg = INK, size = 40) {
  if (k <= 0) return; const s = eBack(k); ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.font = `italic 900 ${size}px Inter`; const w = ctx.measureText(text).width + size * 0.9, h = size * 1.4;
  ctx.fillStyle = bg; ctx.strokeStyle = INK; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(-14, -2); ctx.lineTo(0, 22); ctx.lineTo(14, -2); ctx.closePath(); ctx.fill(); ctx.stroke();
  rrect(-w / 2, -h, w, h, h * 0.3); ctx.fill(); ctx.stroke();
  ctx.fillStyle = bg; ctx.fillRect(-11, -6, 22, 8);
  ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, -h / 2 + 2); ctx.restore();
}
function fig(c, p, pose, look, scl = 1, shadow = 0.25) { // p = [x, y_hip_extra, z] ; hip at 0.74*scl + p[1]
  return { d: depth(c, [p[0], 1, p[2]]), draw: () => {
    const q = P(c, [p[0], 0.74 * scl + p[1], p[2]]); if (!q) return; const sc = c.f / q[2] * MPX * scl;
    const g = P(c, [p[0], 0, p[2]]); if (g && shadow) { const a = clamp(1 - (p[1] + 0.2) / 2.5, 0.3, 1); ctx.fillStyle = `rgba(0,0,0,${shadow * a})`; ctx.beginPath(); ctx.ellipse(g[0], g[1], 70 * sc * (1.3 - 0.3 * a), 16 * sc, 0, 0, 7); ctx.fill(); }
    drawMan(q[0], q[1], sc, pose, look);
  } };
}
function ballItem(c, p, rot) { return { d: depth(c, p) - 0.15, draw: () => ball3(c, p, rot) }; }
function trailPts(c, pts) { for (const p of pts) { const q = P(c, p); if (!q) continue; const r = Math.max(2.5, c.f * 0.05 / q[2]); ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(q[0], q[1], r, 0, 7); ctx.fill(); ctx.stroke(); } }
// ---------- kits & looks ----------
Object.assign(KITS, {
  gkhig: { top: '#2a62c9', shorts: '#141414', sockCol: '#2a62c9', numCol: '#ffffff', shoe: '#141414', glove: '#f4f4f4', collar: '#f5c518' },
  colk: { top: '#f5c518', shorts: '#1f3f9a', sockCol: '#d8202f', numCol: '#1f3f9a', shoe: '#141414', collar: '#1f3f9a' },
  cmr: { top: '#1f8f4a', shorts: '#d8202f', sockCol: '#f5c518', numCol: '#f5c518', shoe: '#141414', collar: '#f5c518' },
  eng95: { top: '#f4f4f4', shorts: '#1d2f6b', sockCol: '#f4f4f4', numCol: '#1d2f6b', shoe: '#141414', collar: '#1d2f6b' },
  gkgen: { top: '#8a93a6', shorts: '#2c3140', sockCol: '#8a93a6', numCol: '#ffffff', shoe: '#141414', glove: '#f4f4f4' },
  lino: { top: '#141414', shorts: '#141414', sockCol: '#141414', numCol: '#ffffff', shoe: '#141414', collar: '#ffffff' },
  fan: { top: '#f4f4f4', shorts: '#1d2f6b', sockCol: '#f4f4f4', shoe: '#141414', collar: '#d8202f' },
});
const HIG = { hair: 'mane', hairCol: '#17120e', mus: true };
const MILLA = { hair: 'flat', hairCol: '#151515', num: 9 };
const REDK = { hair: 'flat', hairCol: '#6a4422' };
const F_HIPS = { tor: -90, head: -4, fx: 0, lL1: 100, lL2: 92, lR1: 80, lR2: 88, aL1: 140, aL2: 40, aR1: 40, aR2: 140 };
const F_SHRUG = { tor: -90, head: 6, fx: 0, lL1: 98, lL2: 92, lR1: 82, lR2: 88, aL1: 160, aL2: -150, aR1: 20, aR2: -30 };
const F_FLAGUP = { tor: -90, head: 0, fx: 0, lL1: 98, lL2: 92, lR1: 82, lR2: 88, aL1: 104, aL2: 96, aR1: -84, aR2: -90 };
const F_SCARED = { tor: -90, head: 4, fx: 0, lL1: 96, lL2: 88, lR1: 84, lR2: 92, aL1: 60, aL2: -60, aR1: 120, aR2: -120 };
const F_HANDS_HEAD = { tor: -90, head: 4, fx: 0, lL1: 98, lL2: 92, lR1: 82, lR2: 88, aL1: -165, aL2: -115, aR1: -15, aR2: -65 };
// ---------- the scorpion (side view, sprite faces right; dir -1 = towards -x) ----------
const SC_READY = { tor: -84, arch: 0, head: -22, fx: 0.6, lL1: 102, lL2: 86, lR1: 80, lR2: 96, aL1: 40, aL2: -20, aR1: 30, aR2: -30 };
const SC_LAUNCH = { tor: -38, arch: 0, head: -24, fx: 0.7, lL1: 122, lL2: 128, lR1: 68, lR2: 112, aL1: 10, aL2: 30, aR1: 0, aR2: 20 };
const SC_FLY = { tor: 4, arch: 6, head: -30, fx: 0.7, lL1: 176, lL2: 180, lR1: 170, lR2: 172, aL1: 62, aL2: 84, aR1: 52, aR2: 78 };
const SC_SCORP = { tor: 16, arch: 16, head: -55, fx: 0.7, lL1: -122, lL2: -28, lR1: -134, lR2: -44, aL1: 96, aL2: 100, aR1: 84, aR2: 94 };
const SC_AFTER = { tor: 8, arch: 6, head: -40, fx: 0.7, lL1: -160, lL2: -120, lR1: -170, lR2: -135, aL1: 92, aL2: 140, aR1: 80, aR2: 130 };
const SC_LAND = { tor: 4, arch: 0, head: -30, fx: 0.7, lL1: 178, lL2: 176, lR1: 172, lR2: 170, aL1: 80, aL2: 150, aR1: 70, aR2: 140 };
const SC_KEYS = [[0, SC_READY], [0.16, SC_LAUNCH], [0.33, SC_FLY], [0.5, SC_SCORP], [0.58, SC_SCORP], [0.76, SC_AFTER], [1, SC_LAND]];
const SC_Y = u => u < 0.16 ? lerp(0, -0.05, u / 0.16) : u < 0.33 ? lerp(-0.05, -0.12, (u - 0.16) / 0.17) : u < 0.5 ? lerp(-0.12, -0.2, (u - 0.33) / 0.17) : u < 0.76 ? lerp(-0.2, -0.34, (u - 0.5) / 0.26) : lerp(-0.34, -0.42, (u - 0.76) / 0.24);
const HX0 = 46.2, HZ = 0.4, GSC = 1.05; // Higuita start x, z, sprite scale
const SHOT_X = 25.1; // 30 yards from goal
// action clock: tau = real seconds since Redknapp's strike; dive spans tau 1.2..2.25, heel contact at tau 1.7
const TC = 1.7, D0 = 1.2, D1 = 2.25;
const diveU = tau => clamp((tau - D0) / (D1 - D0));
function higState(tau) {
  const u = diveU(tau);
  const pose = keyPose(SC_KEYS, u);
  const x = HX0 - 1.4 * ease(seg(u, 0.08, 0.5)) - 0.15 * seg(u, 0.5, 1);
  return { pose, x, y: SC_Y(u), u };
}
function heelW(st) { // world point between both heels
  const f = (a1, a2) => { const d1 = dirV(a1), d2 = dirV(a2); return [d1[0] * L.l1 + d2[0] * L.l2, d1[1] * L.l1 + d2[1] * L.l2]; };
  const a = f(st.pose.lL1, st.pose.lL2), b = f(st.pose.lR1, st.pose.lR2), fx = (a[0] + b[0]) / 2, fy = (a[1] + b[1]) / 2;
  return [st.x - fx * MPX * GSC, 0.74 * GSC + st.y - fy * MPX * GSC + 0.1, HZ];
}
const CP = heelW(higState(TC)); // contact point
const SP = [SHOT_X, 0.17, -0.6];
function ballW(tau) {
  if (tau < 0) return SP.slice();
  if (tau < TC) { const k = tau / TC; return [lerp(SP[0], CP[0], k), lerp(SP[1], CP[1], k) + 4 * 8.5 * k * (1 - k), lerp(SP[2], CP[2], k)]; }
  const k = tau - TC; return [CP[0] - 9.5 * k, CP[1] + 7.5 * k - 4.9 * k * k, CP[2] - 0.8 * k];
}
function higFig(c, tau, expr) {
  const st = higState(tau);
  const ex = expr || (st.u <= 0 ? 'focus' : st.u < 0.45 ? 'strain' : st.u < 0.8 ? 'focus' : 'joy');
  return fig(c, [st.x, st.y, HZ], st.pose, Object.assign(kit('gkhig'), HIG, { dir: -1, expr: ex, gaze: st.u <= 0 ? [-0.5, -0.8] : [0.4, -0.5] }), GSC, 0.3);
}
function redkFig(c, tau) {
  let pose; const x0 = SHOT_X - 3.2, x = tau < -0.12 ? lerp(x0, SHOT_X - 0.55, seg(tau, -0.9, -0.12)) : SHOT_X - 0.55;
  if (tau < -0.12) pose = runPose((tau + 1) * 13, -80);
  else if (tau < 0.15) pose = mixPose(F_KICK_WIND, { tor: -84, head: -10, fx: 0.6, lL1: 96, lL2: 92, lR1: 20, lR2: 0, aL1: 150, aL2: 160, aR1: 40, aR2: 30 }, seg(tau, -0.12, 0.08));
  else pose = mixPose({ tor: -84, head: -10, fx: 0.6, lL1: 96, lL2: 92, lR1: 20, lR2: 0, aL1: 150, aL2: 160, aR1: 40, aR2: 30 }, F_STAND, seg(tau, 0.15, 0.6));
  return fig(c, [x, 0, -0.6], pose, Object.assign(kit('eng95'), REDK, { dir: 1, expr: 'focus' }), 1);
}
const tauAt = (t, a, b, ta, tb) => lerp(ta, tb, seg(t, a, b));

// ---------- S1: meet René Higuita (Naples, 1990) ----------
function shot1(t) {
  const go = 2.55, hx = t < go ? -36 : -36 + 4.2 * (t - go) - 0.6 * Math.max(0, t - go) ** 2 * 0.2;
  const camx = lerp(-35.5, -31, ease(seg(t, go, T.s2)));
  const c = lookCam(camx, 1.45, -8.9, camx + lerp(-0.4, 1.2, seg(t, 2.4, 3.4)), 1.05, -4.5, 1080, H * 0.4);
  const ex = [];
  let pose, bp;
  if (t < go) { const ph = t * 5.2, up = Math.abs(Math.sin(ph)); pose = mixPose(F_STAND, { tor: -86, head: 14, fx: 0.7, lL1: 96, lL2: 92, lR1: 40, lR2: 70, aL1: 120, aL2: 100, aR1: 50, aR2: 60 }, Math.pow(1 - up, 3)); bp = [hx + 0.4, 0.2 + up * 0.75, -4.5]; }
  else { pose = runPose((t - go) * 12, -80); bp = [hx + 0.55 + 0.12 * Math.sin((t - go) * 12), 0.17, -4.5]; }
  ex.push(fig(c, [hx, 0, -4.5], pose, Object.assign(kit('gkhig'), HIG, { dir: 1, expr: t < go ? 'smug' : 'joy', gaze: t < go ? [0.4, 0.6] : [0.6, 0] }), 1));
  ex.push(ballItem(c, bp, t * 6));
  // a Cameroon forward who gets skinned
  const dx = -27.2, lunge = seg(t, 3.25, 3.5);
  ex.push(fig(c, [dx, 0, -3.6], t < 3.25 ? runPose(t * 9, -84) : mixPose(F_STAND, { tor: -40, head: -6, fx: 0.6, lL1: 140, lL2: 150, lR1: 60, lR2: 80, aL1: 160, aL2: 170, aR1: 10, aR2: 0 }, lunge), Object.assign(kit('cmr'), { hair: 'flat', hairCol: '#151515', dir: -1, expr: lunge > 0.5 ? 'shock' : 'focus' }), 1));
  naplesF(c, t, {}, ex);
  tag(540, 230, 'RENÉ HIGUITA', seg(t, 0.25, 0.45), '#ffd23f', INK, 76, -4);
  const k = seg(t, 1.45, 1.65); if (k > 0) { flagBox(330, 380, 90, 'col', -4, k); tag(600, 380, 'GOALKEEPER', k, '#ffffff', INK, 48, -3); }
  stamp(560, 1620, 'GOALKEEPER?!', seg(t, 3.0, 3.15), '#e23b2e', -6, 62);
}
// ---------- S2: World Cup 1990 – way out of his box ----------
const S2_PL = [[-6, -7, 'colk', 2.6, 1, '#1d140c'], [-3, 4.5, 'cmr', 3.0, 2, '#120c08'], [2, -2.5, 'cmr', 2.4, 3, '#120c08'], [5, 9.5, 'colk', 2.8, 4, '#2b1d12'],
  [-9, 12, 'cmr', 3.2, 5, '#120c08'], [-12, -12, 'colk', 3.0, 6, '#3a2616'], [8, -9, 'colk', 2.2, 7, '#1d140c'], [11, 3, 'cmr', 2.0, 8, '#120c08'], [-1, -14, 'cmr', 2.6, 9, '#120c08'], [14, -4, 'colk', 1.8, 10, '#c9a24a']];
function shot2(t) {
  const t0 = T.s2, u = ease(seg(t, t0, T.s3));
  const c = lookCam(lerp(-36, -33, u), 1.7, 1.2, -19, 1.0, -0.6, 1250, H * 0.5);
  const ex = [];
  const hx = lerp(-26, -18.5, seg(t, t0, T.s3)), mx = lerp(-6, -15.3, seg(t, t0, T.s3));
  ex.push(fig(c, [hx, 0, -1], runFront(t * 10), Object.assign(kit('gkhig'), HIG, { back: true, front: true }), 1.15));
  ex.push(ballItem(c, [hx + 0.6, 0.17, -1], t * 5));
  // the rest of the players, all drifting back towards Colombia's goal
  for (const [px, pz, team, sp, ph, hc] of S2_PL) {
    const x = px - sp * (t - t0), lat = Math.abs(pz) > 9;
    const look = Object.assign(kit(team), { hair: ph % 2 ? 'curly' : 'flat', hairCol: hc, expr: 'focus' }, lat ? { dir: -1 } : { front: true });
    ex.push(fig(c, [x, 0, pz + Math.sin(t * 0.7 + ph) * 0.6], lat ? runPose(t * 10 + ph, -80) : runFront(t * 10 + ph), look, 1.1));
  }
  ex.push(fig(c, [mx, 0, -0.6], runFront(t * 11), Object.assign(kit('cmr'), MILLA, { front: true, expr: 'focus' }), 1.15));
  naplesF(c, t, {}, ex);
  { const qh2 = P(c, [hx, 2.6, -1]); if (qh2) nameTag(qh2[0], qh2[1], 'HIGUITA', seg(t, 6.05, 6.25), '#ffffff', INK, 34); }
  tag(540, 230, 'WORLD CUP 1990', seg(t, t0 + 0.05, t0 + 0.25), '#ffd23f', INK, 76, -4);
  const k = seg(t, 4.9, 5.1); if (k > 0) { flagBox(300, 390, 110, 'col', -4, k); flagBox(780, 390, 110, 'cmr', 4, k); ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = '#fff'; ctx.font = 'italic 900 56px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.strokeStyle = INK; ctx.lineWidth = 12; ctx.strokeText('VS', 540, 395); ctx.fillText('VS', 540, 395); ctx.restore(); }
  tag(540, 520, 'EXTRA TIME', seg(t, 5.3, 5.5), '#ffffff', INK, 44, 3);
  // goal → keeper distance arrow
  const qg = P(c, [-52.5, 0, 0]), qh = P(c, [hx, 0, -1]);
  
  tag(540, 1620, 'WAY OUT OF HIS BOX!', seg(t, 6.3, 6.5), '#e23b2e', '#fff', 52, -3);
  const qm = P(c, [mx, 2.6, -0.6]); if (qm) nameTag(qm[0], qm[1], 'MILLA', seg(t, 7.0, 7.2), '#ffd23f', INK, 34);
}
// ---------- S3: Milla steals it ----------
function shot3(t) {
  const t0 = T.s3, u = ease(seg(t, t0, T.s4));
  const c = lookCam(lerp(-17.8, -19.2, u), 1.4, -5.6, lerp(-17.6, -19.6, u), 1.1, -0.8, 1050, H * 0.42);
  const ex = [];
  const steal = 8.05, fall = seg(t, 8.1, 8.6);
  const hx = -18.2 + 0.4 * seg(t, t0, steal);
  const hp = t < steal ? mixPose(F_STAND, { tor: -84, head: 8, fx: 0.7, lL1: 96, lL2: 92, lR1: 60, lR2: 70, aL1: 120, aL2: 110, aR1: 60, aR2: 70 }, seg(t, t0, steal)) : mixPose({ tor: -60, head: -10, fx: 0.7, lL1: 120, lL2: 110, lR1: 70, lR2: 80, aL1: 40, aL2: 20, aR1: 20, aR2: 0 }, { tor: -10, head: -30, fx: 0.7, lL1: 170, lL2: 175, lR1: 160, lR2: 165, aL1: 70, aL2: 90, aR1: 60, aR2: 80 }, fall);
  ex.push(fig(c, [hx + 0.6 * fall, -0.42 * fall, -1], hp, Object.assign(kit('gkhig'), HIG, { dir: 1, expr: t < steal ? 'smug' : 'shock' }), 1.05));
  const mx = t < steal ? lerp(-16.2, -17.0, seg(t, t0, steal)) : -17.0 - 6.2 * (t - steal);
  const mp = t < steal ? mixPose(runPose(t * 11, -82), { tor: -80, head: 6, fx: 0.7, lL1: 96, lL2: 92, lR1: 20, lR2: 30, aL1: 140, aL2: 150, aR1: 40, aR2: 30 }, seg(t, steal - 0.2, steal)) : runPose(t * 13, -76);
  ex.push(fig(c, [mx, 0, -0.4], mp, Object.assign(kit('cmr'), MILLA, { dir: -1, expr: t < steal ? 'focus' : 'joy' }), 1.05));
  const bx = t < steal ? hx + 0.55 : mx - 0.6;
  ex.push(ballItem(c, [bx, 0.17, -0.7], t * 8));
  naplesF(c, t, {}, ex);
  stamp(540, 300, 'STOLEN!', seg(t, steal + 0.02, steal + 0.17), '#e23b2e', -8, 86);
  const k = seg(t, 7.85, 8.05); if (k > 0) { tag(540, 1580, 'ROGER MILLA', k, '#ffd23f', INK, 56, -3); tag(540, 1700, '38 YEARS OLD', seg(t, 8.5, 8.7), '#ffffff', INK, 42, 3); }
}
// ---------- S4: empty net – Colombia go out ----------
function shot4(t) {
  const t0 = T.s4, u = ease(seg(t, t0, 10.6));
  const c = lookCam(lerp(-17, -30, u), 1.9, -1.6, -52.5, 1.0, 0, 1150, H * 0.45);
  const ex = [];
  const shotT = 10.05, mx = lerp(-24, -44.5, seg(t, t0, shotT));
  const mp = t < shotT ? runFront(t * 13) : mixPose(F_STAND, F_ARMS_UP, seg(t, shotT + 0.35, shotT + 0.6));
  ex.push(fig(c, [mx, 0, -0.3], mp, Object.assign(kit('cmr'), MILLA, { back: true, front: true }), 1));
  const hx = lerp(-22, -37, seg(t, t0, shotT + 0.4));
  const hp = t < 9.95 ? runFront(t * 14) : mixPose(runFront(0), { tor: -150, head: 0, fx: 0, lL1: 60, lL2: 40, lR1: 40, lR2: 20, aL1: -170, aL2: -170, aR1: -130, aR2: -140 }, seg(t, 9.95, 10.3));
  ex.push(fig(c, [hx, -0.5 * seg(t, 9.95, 10.4), 1.0], hp, Object.assign(kit('gkhig'), HIG, { back: true, front: true }), 1));
  const bp = t < shotT ? [mx - 0.7, 0.17, -0.3] : [lerp(mx - 0.7, -53.5, seg(t, shotT, shotT + 0.45)), 0.17, -0.3];
  ex.push(ballItem(c, bp, t * 9));
  naplesF(c, t, { cheer: t > shotT + 0.45 }, ex);
  tag(540, 260, 'EMPTY NET', seg(t, t0 + 0.1, t0 + 0.3), '#ffffff', INK, 66, -4);
  const k = seg(t, 10.75, 10.95); if (k > 0) { const s = eBack(k); ctx.save(); ctx.translate(540, 470); ctx.rotate(-3 * D2R); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; rrect(-340 + 10, -90 + 12, 680, 180, 26); ctx.fill();
    ctx.fillStyle = '#10183a'; ctx.strokeStyle = INK; ctx.lineWidth = 8; rrect(-340, -90, 680, 180, 26); ctx.fill(); ctx.stroke();
    flagBox(-250, -10, 100, 'cmr'); flagBox(250, -10, 100, 'col');
    ctx.fillStyle = '#ffd23f'; rrect(-130, -66, 260, 132, 20); ctx.fill(); ctx.stroke();
    ctx.fillStyle = INK; ctx.font = 'italic 900 96px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('2–1', 0, 4);
    ctx.fillStyle = '#fff'; ctx.font = 'italic 900 30px Inter'; ctx.fillText('CMR', -250, 64); ctx.fillText('COL', 250, 64); ctx.restore(); }
  stamp(540, 1640, 'COLOMBIA OUT', seg(t, 10.95, 11.1), '#e23b2e', -6, 64);
}
// ---------- S5: any other keeper would stay on his line ----------
function shot5(t) {
  const t0 = T.s5, u = ease(seg(t, t0, T.s6));
  const c = lookCam(lerp(-42.5, -44, u), 1.4, 0, -52.5, 1.2, 0, 1250, H * 0.43);
  const ex = [];
  const jit = Math.sin(t * 40) * 0.02;
  ex.push(fig(c, [-52.2, 0, 0.3 + jit], F_SCARED, Object.assign(kit('gkgen'), { hair: 'flat', hairCol: '#6a4422', front: true, expr: 'shock', gaze: [Math.sin(t * 3) * 0.6, 0] }), 1.05));
  naplesF(c, t, {}, ex);
  // glowing goal line
  const a = P(c, [-52.5, 0.02, -3.66]), b = P(c, [-52.5, 0.02, 3.66]); if (a && b) { const k = 0.6 + 0.4 * Math.sin(t * 6); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = `rgba(255,60,50,${0.55 * k})`; ctx.lineWidth = 26; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.restore(); }
  ruleCard(t, t0, 0);
}
function ruleCard(t, t0, nope) {
  const k = seg(t, t0 + 0.1, t0 + 0.3); if (k <= 0) return; const s = eBack(k);
  ctx.save(); ctx.translate(540, 330); ctx.rotate(-3 * D2R); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; rrect(-380 + 10, -130 + 12, 760, 260, 28); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.strokeStyle = INK; ctx.lineWidth = 8; rrect(-380, -130, 760, 260, 28); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#e23b2e'; ctx.font = 'italic 900 50px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('KEEPER RULE #1', 0, -56);
  ctx.fillStyle = INK; ctx.font = 'italic 900 68px Inter'; ctx.fillText('STAY ON YOUR LINE', 0, 36);
  ctx.restore();
  if (nope) stamp(560, 350, 'NOPE.', nope, '#e23b2e', 10, 110);
}
// ---------- S6: not Higuita ----------
function shot6(t) {
  const t0 = T.s6, u = ease(seg(t, t0, T.s7));
  const c = lookCam(-40, 1.6, -3, -52.5, 2.5, 0, 900, H * 0.5);
  naplesF(c, t, {}, []);
  blurAll(6, 0.08);
  const s = lerp(2.0, 2.12, u), gy = 1215;
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.beginPath(); ctx.ellipse(540, gy, 150, 26, 0, 0, 7); ctx.fill();
  drawMan(540, gy - 0.74 / MPX * s * 0.97, s, F_HIPS, Object.assign(kit('gkhig'), HIG, { front: true, expr: t > 14.55 ? 'wink' : 'smug' }));
  ballAt(700, 1190, 34, t * 2);
  ruleCard(t, t0 - 1, seg(t, 14.3, 14.45));
}
// ---------- S7: Wembley 1995 (aerial) ----------
function shot7(t) {
  const t0 = T.s7, u = ease(seg(t, t0, T.s8));
  const c = lookCam(lerp(95, 70, u), lerp(95, 74, u), lerp(-185, -150, u), -45, 0, 0, 980, H * 0.55);
  wembleyF(c, t, {}, []);
  tag(540, 230, 'WEMBLEY, 1995', seg(t, t0 + 0.1, t0 + 0.3), '#ffd23f', INK, 78, -4);
  const k = seg(t, 16.75, 16.95); if (k > 0) { flagBox(300, 400, 120, 'eng', -4, k); flagBox(780, 400, 120, 'col', 4, k); ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = '#fff'; ctx.font = 'italic 900 60px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.strokeStyle = INK; ctx.lineWidth = 12; ctx.strokeText('VS', 540, 405); ctx.fillText('VS', 540, 405); ctx.restore(); }
  tag(540, 1600, 'FRIENDLY · 6 SEPT 1995', seg(t, 17.4, 17.6), '#ffffff', INK, 46, -3);
}
// ---------- S8: Redknapp's lob from 30 yards (behind the shooter, camera follows the ball) ----------
const KICK8 = 19.6;
const tau8 = t => t < 20.7 ? t - KICK8 : tauAt(t, 20.7, T.s9, 1.1, 1.15);
const l3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
function shot8(t) {
  const t0 = T.s8, tau = tau8(t);
  const k1 = ease(seg(tau, 0.02, 0.55)), k2 = ease(seg(tau, 0.55, 1.12)), kp = ease(seg(tau, 0, 1.12));
  const bw = ballW(Math.max(0, tau));
  let tg = l3([SHOT_X + 8, 1.7, -0.2], [bw[0], Math.min(bw[1], 7) * 0.8 + 0.6, 0], k1); tg = l3(tg, [45.3, 1.9, 0.4], k2);
  const cp = l3([SHOT_X - 5.0, 1.6, -2.3], [SHOT_X + 10, 2.0, -3.0], kp);
  const c = lookCam(cp[0], cp[1], cp[2], tg[0], tg[1], tg[2], 1050, H * 0.48);
  const ex = [redkFig(c, tau), higFig(c, Math.min(tau, D0), 'focus')];
  ex.push(ballItem(c, bw, tau * 10));
  wembleyF(c, t, {}, ex);
  if (tau > 0) { const pts = []; for (let i = 1; i < 30; i++) { const tt = i * 0.06; if (tt > tau - 0.05) break; pts.push(ballW(tt)); } trailPts(c, pts); }
  // 30-yard measuring line from the ball to the goal line
  const k = seg(t, 18.85, 19.35) * (1 - seg(tau, 0.3, 0.6)); if (k > 0) { const a = P(c, [SHOT_X + 0.4, 0.02, -0.6]), b = P(c, [lerp(SHOT_X + 0.4, PL, eOut(k)), 0.02, lerp(-0.6, 0, eOut(k))]); if (a && b) { ctx.save(); ctx.globalAlpha = clamp(k * 3); ctx.strokeStyle = INK; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.strokeStyle = '#ffd23f'; ctx.lineWidth = 8; ctx.stroke(); ctx.restore(); } }
  tag(540, 1620, '30 YARDS', seg(t, 19.0, 19.2), '#ffd23f', INK, 64, -3);
  const qr = P(c, [SHOT_X - 0.55, 2.35, -0.6]); if (qr && tau < 0) nameTag(qr[0], qr[1], 'JAMIE REDKNAPP', seg(t, t0 + 0.1, t0 + 0.3), '#ffffff', INK, 38);
  const qh = P(c, [HX0, 2.5, HZ]); if (qh && tau > 0.75) nameTag(qh[0], qh[1], 'HIGUITA', seg(tau, 0.8, 1.0), '#ffd23f', INK, 36);
}
// ---------- S9: he could just catch it ----------
function shot9(t) {
  const t0 = T.s9, tau = tauAt(t, t0, T.s10, 1.15, 1.2), u = ease(seg(t, t0, T.s10));
  const c = lookCam(lerp(42.6, 42.2, u), 1.25, -2.9, 45.6, 2.6, 0.4, 760, H * 0.42);
  const ex = [higFig(c, tau, 'focus')];
  const bp = ballW(tau); ex.push(ballItem(c, bp, tau * 10));
  wembleyF(c, t, {}, ex);
  let qb = P(c, bp); const qg = P(c, [HX0 - 0.35, 1.95, HZ]);
  if (qb && (qb[1] < 170 || qb[0] < 80 || qb[0] > 1000)) { qb = [clamp(qb[0], 120, 960), Math.max(qb[1], 480)]; ctx.save(); ctx.fillStyle = '#fff'; ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(qb[0], qb[1], 16, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); }
  const k = seg(t, 21.85, 22.15);
  if (qb && qg && k > 0) { ctx.save(); ctx.globalAlpha = k; ctx.setLineDash([14, 12]); ctx.strokeStyle = '#36c46b'; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(qb[0], qb[1], 46 + 4 * Math.sin(t * 8), 0, 7); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
    arrow(qb[0] + 30, qb[1] + 60, qg[0] + 20, qg[1] - 30, k, '#36c46b', 11, -0.15); }
  tag(330, 330, 'EASY CATCH…', seg(t, 22.0, 22.2), '#36c46b', '#fff', 64, -4);
  tag(540, 1620, 'SLOW MOTION', seg(t, t0 + 0.05, t0 + 0.2), '#ffffff', INK, 44, -3);
}
// ---------- S10: instead… he dives forward ----------
function shot10(t) {
  const t0 = T.s10, tau = tauAt(t, t0, T.s11, 1.2, 1.55), u = ease(seg(t, t0, T.s11));
  const c = lookCam(lerp(40.4, 41.0, u), 1.5, lerp(-2.6, -2.2, u), 44.9, 1.15, 0.4, 1150, H * 0.47);
  const ex = [higFig(c, tau)];
  const bp = ballW(tau); ex.push(ballItem(c, bp, tau * 10));
  wembleyF(c, t, {}, ex);
  stamp(560, 260, 'INSTEAD…', seg(t, t0 + 0.05, t0 + 0.2), '#e23b2e', -6, 72);
}
// ---------- S11: heels over the head (real time, side) ----------
function shot11(t) {
  const t0 = T.s11, tau = tauAt(t, t0, T.s12, 1.55, 2.55), u = ease(seg(t, t0, T.s12));
  const c = lookCam(lerp(45.0, 44.4, u), 1.45, -5.6, 44.8, 1.4, 0.4, 1350, H * 0.46);
  const ex = [higFig(c, tau)];
  const bp = ballW(tau); ex.push(ballItem(c, bp, tau * 12));
  wembleyF(c, t, { stand: tau > 2.0 }, ex);
  if (tau > TC) { const pts = []; for (let i = 1; i < 14; i++) { const tt = TC + i * 0.07; if (tt > tau - 0.04) break; pts.push(ballW(tt)); } trailPts(c, pts); }
  impact(c, tau);
  tag(540, 260, 'SCORPION KICK!', seg(tau, TC + 0.02, TC + 0.2), '#ffd23f', INK, 76, -4);
}
function impact(c, tau) { const q = P(c, CP); if (!q || tau < TC) return; const k = seg(tau, TC, TC + 0.35); if (k >= 1) return; ctx.strokeStyle = `rgba(255,230,120,${1 - k})`; ctx.lineWidth = 8; ctx.lineCap = 'round'; for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; ctx.beginPath(); ctx.moveTo(q[0] + Math.cos(a) * (20 + 50 * k), q[1] + Math.sin(a) * (20 + 50 * k)); ctx.lineTo(q[0] + Math.cos(a) * (40 + 90 * k), q[1] + Math.sin(a) * (40 + 90 * k)); ctx.stroke(); } }
function replayBadge(t, t0) { const k = seg(t, t0 + 0.02, t0 + 0.15); if (k <= 0) return; ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = 'rgba(16,24,58,0.92)'; ctx.strokeStyle = INK; ctx.lineWidth = 6; rrect(70, 150, 330, 90, 22); ctx.fill(); ctx.stroke(); ctx.fillStyle = (Math.floor(t * 3) % 2) ? '#e23b2e' : '#ff7a6e'; ctx.beginPath(); ctx.arc(120, 195, 16, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.font = 'italic 900 50px Inter'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText('REPLAY', 150, 198); ctx.restore(); }
// ---------- S12: replay – from the front ----------
function shot12(t) {
  const t0 = T.s12, tau = tauAt(t, t0, T.s13, 1.3, 1.95), u = ease(seg(t, t0, T.s13));
  const c = lookCam(lerp(49.2, 48.6, u), 1.25, lerp(-3.6, -3.0, u), 44.4, 1.3, 0.4, 1100, H * 0.46);
  const ex = [higFig(c, tau)];
  const bp = ballW(tau); ex.push(ballItem(c, bp, tau * 6));
  wembleyF(c, t, {}, ex);
  impact(c, tau);
  replayBadge(t, t0);
}
// ---------- S13: replay – the heels, close up ----------
function shot13(t) {
  const t0 = T.s13, tau = tauAt(t, t0, T.s14, 1.58, 1.84), u = ease(seg(t, t0, T.s14));
  const c = lookCam(lerp(CP[0] + 1.2, CP[0] + 0.6, u), 1.15, -3.4, CP[0] + 0.1, 0.85, 0.4, 1150, H * 0.42);
  const ex = [higFig(c, tau)];
  const bp = ballW(tau); ex.push(ballItem(c, bp, tau * 4));
  wembleyF(c, t, {}, ex);
  impact(c, tau);
  replayBadge(t, t0 - 0.8);
  const q = P(c, CP); if (q) { const k = seg(t, 26.75, 27.0); if (k > 0) { arrow(q[0] + 300, q[1] + 260, q[0] + 70, q[1] + 60, k, '#e23b2e', 12, 0.2); tag(Math.min(880, q[0] + 330), q[1] + 330, 'HEELS!', k, '#ffd23f', INK, 54, -4); } }
}
// ---------- S14: Wembley can't believe it ----------
function shot14(t) {
  const t0 = T.s14, u = ease(seg(t, t0, T.s15));
  const c = lookCam(lerp(10, 14, u), 4, -30, lerp(10, 14, u), 10, 60, 900, H * 0.5);
  wembleyF(c, t, { hands: t < 27.9, cheer: t >= 27.9 }, []);
  blurAll(5, 0.15);
  const fans = [[260, 1.55, 'shock', 'flat', '#6a4422', 0], [540, 1.75, 'shock', 'curly', '#2b1d12', 1], [820, 1.55, 'shock', 'flat', '#c9a24a', 2]];
  for (const [x, s, ex, hair, hc, i] of fans) {
    const laugh = t > 27.85 + i * 0.12; const hop = laugh ? Math.max(0, Math.sin((t - 27.8) * 9 + i)) * 26 : 0; const gy = 1235 - hop;
    ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.beginPath(); ctx.ellipse(x, 1235, 110, 20, 0, 0, 7); ctx.fill();
    drawMan(x, gy - 0.74 / MPX * s * 0.97, s, laugh ? F_ARMS_UP : F_HANDS_HEAD, Object.assign(kit('fan'), { hair, hairCol: hc, front: true, expr: laugh ? 'joy' : ex }));
  }
  tag(540, 260, 'WHAT DID HE JUST DO?!', seg(t, t0 + 0.08, t0 + 0.25), '#ffffff', INK, 56, -4);
}
// ---------- S15: the best part? ----------
function shot15(t) {
  const t0 = T.s15, u = ease(seg(t, t0, T.s16));
  const c = lookCam(lerp(41.8, 42.3, u), 1.4, -1.3, 45.2, 1.25, 0.4, 1100, H * 0.42);
  const ex = [fig(c, [45.2, 0, 0.4], F_SHRUG, Object.assign(kit('gkhig'), HIG, { front: true, expr: 'smug' }), 1.05)];
  wembleyF(c, t, {}, ex);
  tag(540, 260, 'THE BEST PART?', seg(t, t0 + 0.05, t0 + 0.22), '#ffd23f', INK, 72, -4);
}
// ---------- S16: offside – it didn't even count ----------
function shot16(t) {
  const t0 = T.s16, u = ease(seg(t, t0, T.s17));
  const c = lookCam(lerp(29.6, 30.2, u), 1.8, -36.6, lerp(37, 38, u), 1.6, -18, 850, H * 0.44);
  const ex = [];
  const up = seg(t, t0 + 0.15, t0 + 0.4);
  ex.push(fig(c, [31.2, 0, -32.0], mixPose(F_STAND, F_FLAGUP, up), Object.assign(kit('lino'), { hair: 'flat', hairCol: '#9a9a9a', front: true, expr: 'focus', holdItem: h => { ctx.strokeStyle = '#d9d6cc'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(h[0], h[1] + 10); ctx.lineTo(h[0], h[1] - 70); ctx.stroke(); const wv = Math.sin(t * 10) * 6; for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { ctx.fillStyle = (i + j) % 2 ? '#f5c518' : '#e23b2e'; ctx.beginPath(); ctx.moveTo(h[0] + i * 26, h[1] - 70 + j * 20 + (i ? wv : 0)); ctx.lineTo(h[0] + (i + 1) * 26, h[1] - 70 + j * 20 + wv * (i + 1) / 2); ctx.lineTo(h[0] + (i + 1) * 26, h[1] - 50 + j * 20 + wv * (i + 1) / 2); ctx.lineTo(h[0] + i * 26, h[1] - 50 + j * 20 + (i ? wv : 0)); ctx.fill(); } ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.strokeRect(h[0], h[1] - 70, 52, 40); } }), 1));
  ex.push(fig(c, [45.2, 0, 0.4], F_SHRUG, Object.assign(kit('gkhig'), HIG, { front: true, expr: t > 31.2 ? 'laugh' : 'smug' }), 1.05));
  wembleyF(c, t, {}, ex);
  stamp(540, 300, 'OFFSIDE', seg(t, 30.2, 30.35), '#e23b2e', -8, 96);
  tag(540, 1620, "DIDN'T EVEN COUNT", seg(t, 31.2, 31.4), '#ffd23f', INK, 58, -3);
}
// ---------- S17: 0–0 on the scoreboard ----------
function shot17(t) {
  const t0 = T.s17, u = ease(seg(t, t0, T.s18));
  const c = lookCam(lerp(38, 42, u), 3, -2, 86, 17.6, 0, 2600, H * 0.5);
  wembleyF(c, t, { score: ['ENGLAND  0', 'COLOMBIA 0'] }, []);
  bigText(540, 1600, '0–0', seg(t, t0 + 0.08, t0 + 0.25), 190, '#ffd23f', -4);
  tag(540, 250, 'FINAL SCORE', seg(t, t0 + 0.05, t0 + 0.2), '#ffffff', INK, 60, -4);
}
// ---------- S18: the Scorpion Kick ----------
function shot18(t) {
  const t0 = T.s18, u = ease(seg(t, t0, T.end));
  const c = lookCam(lerp(36, 37, u), 2.2, -6, 50, 4, 0, 900, H * 0.5);
  wembleyF(c, t, { cheer: true }, []);
  blurAll(8, 0.45);
  const g = ctx.createRadialGradient(540, 880, 50, 540, 880, 620); g.addColorStop(0, 'rgba(255,215,90,0.5)'); g.addColorStop(1, 'rgba(255,215,90,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.translate(540, 880); ctx.rotate(t * 0.25); ctx.fillStyle = 'rgba(255,240,180,0.12)'; for (let i = 0; i < 12; i++) { ctx.rotate(Math.PI / 6); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-60, -900); ctx.lineTo(60, -900); ctx.closePath(); ctx.fill(); } ctx.restore();
  const s = 1.9, hipY = 1050, hipX = 600;
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.ellipse(540, 1190, 230, 26, 0, 0, 7); ctx.fill();
  drawMan(hipX, hipY, s, SC_SCORP, Object.assign(kit('gkhig'), HIG, { dir: -1, expr: 'smug', gaze: [0.5, -0.3] }));
  // ball resting on the heels
  const f = (a1, a2) => { const d1 = dirV(a1), d2 = dirV(a2); return [d1[0] * L.l1 + d2[0] * L.l2, d1[1] * L.l1 + d2[1] * L.l2]; };
  const a = f(SC_SCORP.lL1, SC_SCORP.lL2); ballAt(hipX - a[0] * s, hipY + a[1] * s - 34, 34, t * 2);
  bigText(540, 230, 'THE SCORPION', seg(t, 34.6, 34.8), 120, '#ffd23f', -4);
  bigText(540, 380, 'KICK', seg(t, 34.75, 34.95), 170, '#ffffff', -4);
  tag(540, 1620, 'RENÉ HIGUITA · WEMBLEY 1995', seg(t, 35.6, 35.8), '#ffffff', INK, 42, -3);
}

const CUTS = [T.s2, T.s3, T.s4, T.s5, T.s6, T.s7, T.s8, T.s9, T.s10, T.s11, T.s12, T.s13, T.s14, T.s15, T.s16, T.s17, T.s18];
const SHOTS = [shot1, shot2, shot3, shot4, shot5, shot6, shot7, shot8, shot9, shot10, shot11, shot12, shot13, shot14, shot15, shot16, shot17, shot18];
function renderAt(t) {
  ctx.save();
  let tc = -1; for (const x of CUTS) if (t >= x) tc = x;
  if (tc > 0) { const z = 1 + 0.07 * (1 - eOut(seg(t, tc, tc + 0.35))); ctx.translate(W / 2, H / 2); ctx.scale(z, z); ctx.translate(-W / 2, -H / 2); }
  const keys = [0, ...CUTS];
  let i = 0; for (let k = 0; k < keys.length; k++) if (t >= keys[k]) i = k;
  SHOTS[i](t);
  ctx.restore();
  vignette(0.3);
  for (const x of CUTS) flash(t, x, 0.08);
  captions(t);
}

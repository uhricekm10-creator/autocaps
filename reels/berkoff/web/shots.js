// ===== Berkoff shots =====
const buf = document.createElement('canvas'); buf.width = W; buf.height = H; const bctx = buf.getContext('2d');
function blurAll(px, dim = 0) { bctx.filter = `blur(${px}px)`; bctx.clearRect(0, 0, W, H); bctx.drawImage(cv, 0, 0); bctx.filter = 'none'; ctx.drawImage(buf, 0, 0); if (dim) { ctx.fillStyle = `rgba(8,14,40,${dim})`; ctx.fillRect(0, 0, W, H); } }
const LB = 3, ZB = laneZ(LB);
const T = { s2: 2.7, s3: 7.0, s4: 11.6, s5: 14.2, s6: 18.1, s6b: 20.7, s7: 21.9, s7b: 23.4, s8: 25.2, end: 28.6 };
const START = { tor: -100, fx: 0.6, head: 0, aR1: -40, aR2: -20, aL1: -48, aL2: -28, lL1: 10, lL2: 95, lR1: 22, lR2: 100 };
const ARC = { tor: -180, arch: 30, head: -30, fx: 0.6, aR1: -190, aR2: -188, aL1: -186, aL2: -184, lL1: 20, lL2: 60, lR1: 30, lR2: 70 };
const ENTRY = { tor: -208, arch: 8, head: -10, fx: 0.6, aR1: -212, aR2: -210, aL1: -208, aL2: -206, lL1: -10, lL2: -5, lR1: -6, lR2: -2 };

// sprite with the part below the waterline covered by water
function swimmerAbove(c, p, pose, look, scl = 1, splash = 0, t = 0, seed = 1) {
  const q = P(c, p); if (!q) return; const s = c.f / q[2] * MPX * scl;
  drawMan(q[0], q[1], s, pose, look);
  const wl = P(c, [p[0], 0, p[2]]); if (!wl) return;
  ctx.save(); if (c.y > 0.05) clipPool(c); ctx.beginPath(); ctx.rect(q[0] - 300 * s, wl[1], 600 * s, 420 * s); ctx.clip();
  ctx.translate(q[0], wl[1]); ctx.scale(1, 0.8); const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 290 * s);
  g.addColorStop(0, 'rgba(40,152,208,0.9)'); g.addColorStop(0.55, 'rgba(40,152,208,0.85)'); g.addColorStop(1, 'rgba(40,152,208,0)');
  ctx.fillStyle = g; ctx.fillRect(-300 * s, 0, 600 * s, 530 * s);
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = Math.max(2, 6 * s); ctx.lineCap = 'round';
  ctx.beginPath(); for (let i = 0; i <= 20; i++) { const x = q[0] - 230 * s + i * 23 * s, y = wl[1] + Math.sin(i * 1.3 + t * 8) * 4 * s; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
  if (splash > 0) { const R = rng(seed + Math.floor(t * 14)); ctx.fillStyle = 'rgba(255,255,255,0.92)';
    for (let i = 0; i < 12 * splash; i++) { const sx = q[0] + (R() < 0.5 ? -200 : 110) * s + R() * 80 * s, sy = wl[1] - R() * 60 * s; ctx.beginPath(); ctx.arc(sx, sy, (4 + R() * 8) * s, 0, 7); ctx.fill(); } }
}
function swimmerUnder(c, p, pose, look, scl = 1, alpha = 1) {
  const q = P(c, p); if (!q) return; const s = c.f / q[2] * MPX * scl;
  ctx.save(); ctx.globalAlpha = alpha; drawMan(q[0], q[1], s, pose, look); ctx.restore();
}
const other = i => Object.assign({}, BERK, { swimcap: SWIM_COLS[i % 7][0], capStripe: SWIM_COLS[i % 7][1], shorts: SWIM_COLS[i % 7][0], expr: 'focus' });

// split-level camera (camera at the waterline): top = above water, bottom = under water
function splitLevel(c, t, above, below) {
  const wy = c.oy;
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, wy); ctx.clip(); above(); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(0, wy, W, H - wy); ctx.clip(); below(); ctx.restore();
  // waterline
  ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fillRect(0, wy - 6, W, 12);
  ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 6; ctx.beginPath();
  for (let x = 0; x <= W; x += 12) { const y = wy + Math.sin(x * 0.03 + t * 5) * 5 + Math.sin(x * 0.011 - t * 3) * 4; x ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
  ctx.strokeStyle = 'rgba(20,90,150,0.6)'; ctx.lineWidth = 4; ctx.beginPath();
  for (let x = 0; x <= W; x += 12) { const y = wy + 8 + Math.sin(x * 0.03 + t * 5) * 5; x ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
}
function aboveWorld(c, t, opt = {}) { hallBG(c, t, opt); deck(c); poolBasin(c); endDecor(c, t); }

// ---------- S1: dive in, doesn't come up ----------
function berkStart(t) { // returns {p, pose} for the hook shot
  if (t < 0.35) return { p: [0.62, -0.08, ZB], pose: START, under: false };
  if (t < 1.0) { const u = seg(t, 0.35, 1.0); const pose = u < 0.55 ? mixPose(START, ARC, ease(u / 0.55)) : mixPose(ARC, ENTRY, ease((u - 0.55) / 0.45));
    return { p: [0.62 + 2.4 * u, -0.08 + 2.2 * u * (1 - u) - 0.55 * u * u, ZB], pose }; }
  const v = t - 1.0; return { p: [3.02 + 2.3 * v, -0.63 - Math.min(0.3, v * 0.4), ZB], pose: dolphin(t * 9) };
}
function shot1(t) {
  const b = berkStart(t);
  const c = cam(Math.max(1.25, b.p[0] + 0.25), 0, ZB - 3.3, 0, 0, 1150, H * 0.4);
  const look = Object.assign({}, BERK, { flip: -1, expr: t < 0.35 ? 'focus' : 'strain' });
  splitLevel(c, t, () => {
    aboveWorld(c, t); blocks(c); ropes(c, t);
    if (b.p[1] > -0.5) swimmerUnder(c, b.p, b.pose, look);
    if (t > 1.0 && t < 1.6) { const q = P(c, [3.0, 0, ZB]); if (q) { const k = seg(t, 1.0, 1.6), R = rng(3); ctx.fillStyle = `rgba(255,255,255,${1 - k})`; for (let i = 0; i < 26; i++) { const a = -Math.PI * R(), v = 120 + R() * 220; ctx.beginPath(); ctx.arc(q[0] + Math.cos(a) * v * k, q[1] + Math.sin(a) * v * k * 1.3 + 300 * k * k, 6 + R() * 10, 0, 7); ctx.fill(); } } }
    if (t > 1.0) { const q = P(c, [3.0, 0, ZB]); if (q) for (let r = 0; r < 3; r++) { const k = (t - 1.0 - r * 0.25); if (k < 0) continue; ctx.strokeStyle = `rgba(255,255,255,${Math.max(0, 0.7 - k * 0.4)})`; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(q[0], q[1] - 4, 40 + k * 180, 6 + k * 12, 0, Math.PI, Math.PI * 2); ctx.stroke(); } }
  }, () => {
    underBG(c, t); lightRays(t, 0.8); fog(0.2);
    swimmerUnder(c, b.p, b.pose, look);
    if (t > 1.0) bubbles(c, [b.p[0] - 0.9, b.p[1], ZB], t, 2, 16);
  });
  bigText(540, 360, '…?', seg(t, 1.55, 1.75), 150, '#ffffff', -4);
  if (t > 1.9) { const q = P(c, b.p); if (q) tag(q[0] - 60, q[1] - 230, 'STILL UNDER', seg(t, 1.9, 2.1), '#ffd23f', INK, 50, -3); }
}
// ---------- S2: everyone surfaces right away ----------
const GUN = 4.75;
function raceOthers(rc, i) { const surf = 0.62 + (i % 3) * 0.08; if (rc < 0) return { x: 0.62, y: -0.08, start: true };
  if (rc < surf) return { x: 0.62 + 2.6 * rc, y: -0.08 - 0.5 * Math.sin(Math.PI * rc / surf), sub: true };
  return { x: 0.62 + 2.6 * surf + 1.75 * (rc - surf), y: -0.06, surf: rc - surf }; }
function shot2(t) {
  const rc = t - GUN;
  const c = lookCam(-2.5, 5.0, ZB - 8.5, 5.5, 0, ZB + 0.5, 1050, H * 0.5);
  aboveWorld(c, t);
  // submerged bodies first (tinted by water)
  const bx = rc < 0 ? 0.62 : 0.62 + 2.35 * rc;
  for (let i = 0; i < 8; i++) { if (i === LB) { if (rc > 0) swimmerUnder(c, [bx, -0.7, laneZ(i)], dolphin(t * 9), Object.assign({}, BERK, { flip: -1 }), 1, 0.75); continue; }
    const o = raceOthers(rc, i); if (o.sub) swimmerUnder(c, [o.x, o.y, laneZ(i)], dolphin(t * 9), Object.assign(other(i), { flip: -1 }), 1, 0.75); }
  waterTop(c, t); ropes(c, t); flagsLine(c, t); blocks(c);
  const order = [...Array(8).keys()].sort((a, b) => laneZ(b) - laneZ(a));
  for (const i of order) {
    if (i === LB) { if (rc < 0) swimmerAbove(c, [0.62, -0.08, laneZ(i)], START, Object.assign({}, BERK, { flip: -1 }), 1, 0, t, i); continue; }
    const o = raceOthers(rc, i);
    if (o.start) swimmerAbove(c, [0.62, -0.08, laneZ(i)], START, Object.assign(other(i), { flip: -1 }), 1, 0, t, i);
    else if (!o.sub) swimmerAbove(c, [o.x, o.y, laneZ(i)], backstroke(t * 5 + i), Object.assign(other(i), { flip: -1, expr: 'strain' }), 1, o.surf < 0.3 ? 1.4 : 0.6, t, i);
  }
  if (rc < 0) { /* start signal */ }
  bigText(540, 330, '1988', seg(t, 2.8, 3.05), 200, '#ffd23f', -4);
  tag(540, 520, 'BACKSTROKE', seg(t, 4.15, 4.35), '#ffffff', INK, 64, 3);
  if (rc > 0.75) { const q = P(c, [bx, 0, ZB]); if (q) { arrow(q[0] + 260, q[1] - 300, q[0] + 30, q[1] - 40, seg(t, 5.6, 5.95), '#e23b2e', 14, 0.25); tag(q[0] + 250, q[1] - 360, 'NOT HIM', seg(t, 5.9, 6.1), '#e23b2e', '#fff', 52, -4); } }
  flash(t, T.s2, 0.1); flash(t, GUN, 0.06);
}
// ---------- S3: underwater 10 / 20 / 35 m ----------
const S3K = [[7.0, 4.5], [8.87, 10], [9.81, 20], [10.53, 35], [11.6, 37.5]];
function keyX(K, t) { if (t <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) if (t <= K[i + 1][0]) return lerp(K[i][1], K[i + 1][1], ease(seg(t, K[i][0], K[i + 1][0]))); return K[K.length - 1][1]; }
function shot3(t) {
  const xb = keyX(S3K, t), yb = -0.85;
  const c = lookCam(xb - 1.6, -0.7, ZB - 3.2, xb + 0.5, -0.95, ZB, 1050);
  underBG(c, t);
  // markers on the floor
  for (const [m, t0] of [[10, 8.87], [20, 9.81], [35, 10.53]]) { poly3(c, [[m - 0.08, FLOOR + 0.006, ZB - 1.1], [m + 0.08, FLOOR + 0.006, ZB - 1.1], [m + 0.08, FLOOR + 0.006, ZB + 1.1], [m - 0.08, FLOOR + 0.006, ZB + 1.1]], '#ffd23f');
    const q = P(c, [m, -0.2, ZB - 1.2]); if (q) tag(q[0], q[1] - 60, `${m} m`, seg(t, t0 - 0.05, t0 + 0.15), '#ffd23f', INK, 70, -4); }
  lightRays(t, 1); fog(0.22);
  // the others, at the surface, left behind
  for (const [i, lag] of [[4, 2.2], [5, 3.4], [6, 5.0]]) { const x = Math.min(xb - lag, 4.2 + 1.75 * (t - 7)); swimmerUnder(c, [x, -0.12, laneZ(i)], backstroke(t * 5 + i), Object.assign(other(i), { flip: -1 }), 1, 0.75); }
  swimmerUnder(c, [xb, yb, ZB], dolphin(t * 10), Object.assign({}, BERK, { flip: -1 }));
  bubbles(c, [xb - 1.0, yb, ZB], t, 5, 18);
  const fast = seg(t, 8.9, 9.2) * (1 - seg(t, 10.5, 10.8));
  speedLines(fast * 0.7, W / 2, H * 0.5, 7);
  tag(540, 330, 'STILL UNDER…', seg(t, 7.15, 7.35) * (1 - seg(t, 8.7, 8.85)), '#ffffff', INK, 60, -4);
  flash(t, T.s3, 0.1);
}
// ---------- S4: dolphin kick, on his back (close) ----------
function shot4(t) {
  const xb = 37.5 + 0.9 * (t - T.s4), yb = -0.85;
  const c = lookCam(xb - 0.6, -0.8, ZB - 2.3, xb + 0.25, -0.9, ZB, 1100);
  underBG(c, t); lightRays(t, 1); fog(0.15);
  swimmerUnder(c, [xb, yb, ZB], dolphin(t * 6, 1.4), Object.assign({}, BERK, { flip: -1, expr: 'focus' }));
  bubbles(c, [xb - 0.9, yb - 0.1, ZB], t, 9, 22);
  const q = P(c, [xb, yb, ZB]);
  if (q) {
    // wave arrows along the body
    const k = seg(t, 11.8, 12.2); if (k > 0) { ctx.strokeStyle = `rgba(255,210,63,${k})`; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); for (let i = 0; i <= 40; i++) { const x = q[0] - 380 + i * 19, y = q[1] + 210 + Math.sin(i * 0.5 - t * 8) * 26; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); }
    tag(540, 360, 'DOLPHIN KICK', seg(t, 11.8, 12.0), '#ffd23f', INK, 70, -4);
    arrow(q[0] + 330, q[1] - 330, q[0] + 210, q[1] - 70, seg(t, 13.15, 13.45), '#e23b2e', 13, -0.2);
    tag(q[0] + 300, q[1] - 390, 'ON HIS BACK', seg(t, 13.15, 13.35), '#ffffff', INK, 54, 4);
  }
  flash(t, T.s4, 0.1);
}
// ---------- S5: waves up top, none down here ----------
function shot5(t) {
  const xs = 30 + 1.7 * (t - T.s5), xb = xs + 1.3 + 1.0 * ease(seg(t, 16.6, 18.1)), yb5 = -1.45;
  const zs = laneZ(2), c = cam(xs + 0.6, 0, zs - 4.0, 0, 0, 1100, H * 0.45);
  const topHi = t < 16.55, dimA = 0.45;
  const surfPose = backstroke(t * 5), surfLook = Object.assign(other(2), { flip: -1, expr: 'strain' });
  splitLevel(c, t, () => {
    aboveWorld(c, t); ropes(c, t);
    const q = P(c, [xs, -0.05, zs]);
    if (q) {
      const s = c.f / q[2] * MPX;
      drawMan(q[0], q[1], s, surfPose, surfLook);
      // bow wave + wake
      ctx.fillStyle = 'rgba(255,255,255,0.95)'; ctx.strokeStyle = INK; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(q[0] + 150 * s, c.oy + 4); ctx.quadraticCurveTo(q[0] + 230 * s, c.oy - 90 * s, q[0] + 310 * s, c.oy + 4); ctx.closePath(); ctx.fill(); ctx.stroke();
      for (let k = 0; k < 4; k++) { const x = q[0] - 260 * s - k * 120 * s + (t * 60) % (120 * s); ctx.beginPath(); ctx.moveTo(x - 50 * s, c.oy + 4); ctx.quadraticCurveTo(x, c.oy - (50 - k * 10) * s, x + 50 * s, c.oy + 4); ctx.closePath(); ctx.fill(); ctx.stroke(); }
      if (topHi) for (let k = 0; k < 3; k++) arrow(q[0] + 420 * s, q[1] - 120 * s + k * 60 * s, q[0] + 300 * s, q[1] - 120 * s + k * 60 * s, seg(t, 14.6 + k * 0.12, 14.9 + k * 0.12), '#e23b2e', 11);
    }
    if (!topHi) { ctx.fillStyle = `rgba(10,15,35,${dimA})`; ctx.fillRect(0, 0, W, H); }
  }, () => {
    underBG(c, t); lightRays(t, 0.8); fog(0.2);
    swimmerUnder(c, [xs, -0.2, zs], surfPose, surfLook, 1, 0.9);
    swimmerUnder(c, [xb, yb5, ZB], dolphin(t * 9), Object.assign({}, BERK, { flip: -1 }));
    bubbles(c, [xb - 1.0, yb5, ZB], t, 3, 12);
    const q = P(c, [xb, yb5, ZB]);
    if (q && !topHi) arrow(q[0] - 260, q[1] + 150, q[0] + 120, q[1] + 150, seg(t, 16.7, 17.0), '#2fd06b', 16);
    if (topHi) { ctx.fillStyle = `rgba(10,15,35,${dimA})`; ctx.fillRect(0, 0, W, H); }
  });
  tag(240, 170, 'UP TOP', seg(t, 14.3, 14.5), '#ffffff', INK, 56, -4);
  tag(540, 760, 'WAVES = DRAG', seg(t, 15.0, 15.2), '#e23b2e', '#fff', 56, 3);
  tag(260, 1060, 'DOWN HERE', seg(t, 16.65, 16.85), '#ffffff', INK, 56, -4);
  tag(640, 1500, 'NO WAVES', seg(t, 17.1, 17.3), '#2fd06b', INK, 64, 3);
  flash(t, T.s5, 0.1);
}
// ---------- S6: scoreboard + world record ----------
function shot6(t) {
  const c = lookCam(20, 2.5, 8, 59, 8.5, 10.5, 900);
  aboveWorld(c, t); waterTop(c, t); ropes(c, t); blurAll(9, 0.35);
  const k = eBack(seg(t, T.s6, T.s6 + 0.3));
  ctx.save(); ctx.translate(540, 720); ctx.scale(k, k); ctx.rotate(-2 * D2R);
  ctx.fillStyle = '#0d0f12'; ctx.strokeStyle = INK; ctx.lineWidth = 12; rrect(-470, -340, 940, 680, 36); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#555'; ctx.lineWidth = 6; rrect(-450, -320, 900, 640, 26); ctx.stroke();
  ctx.save(); ctx.shadowColor = '#ffbf1f'; ctx.shadowBlur = 22; ctx.fillStyle = '#ffcf3a'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '800 46px "JetBrains Mono"'; ctx.fillText('1988 U.S. OLYMPIC TRIALS', 0, -250);
  ctx.font = '800 54px "JetBrains Mono"'; ctx.fillText('100 M BACKSTROKE', 0, -170);
  ctx.textAlign = 'left'; ctx.font = '800 64px "JetBrains Mono"'; ctx.fillText('1 BERKOFF', -400, -40);
  ctx.fillStyle = '#6fe08c'; ctx.textAlign = 'right'; ctx.fillText('USA', 400, -40);
  const pk = seg(t, 18.5, 18.8); ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.font = `800 ${150 + 30 * Math.sin(pk * Math.PI)}px "JetBrains Mono"`; ctx.fillText(pk > 0 ? '54.91' : '--.--', 0, 140);
  ctx.restore();
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; for (let y = -320; y < 320; y += 9) ctx.fillRect(-450, y, 900, 3);
  ctx.restore();
  tag(540, 1130, 'FIRST EVER UNDER 55 s', seg(t, 19.6, 19.8), '#2fd06b', INK, 56, -3);
  flash(t, T.s6, 0.1);
}
function shot6b(t) {
  const c = lookCam(46.6, 1.7, ZB - 3.0, 49.4, -0.1, ZB, 1100, H * 0.5);
  hallBG(c, t, { cheer: true, noBoard: true }); deck(c); poolBasin(c); endDecor(c, t); waterTop(c, t); ropes(c, t);
  const pose = { tor: -90, fx: 0.2, aL1: 110, aL2: 100, aR1: -70, aR2: -95, lL1: 96, lL2: 92, lR1: 84, lR2: 88 };
  swimmerAbove(c, [49.4, -0.45, ZB], pose, Object.assign({}, BERK, { goggles: false, gogglesUp: true, expr: 'joy', front: true }), 1, 0, t, 3);
  bigText(540, 400, 'WORLD RECORD', seg(t, 20.8, 21.0), 120, '#ffd23f', -4);
  flash(t, T.s6b, 0.1);
}
// ---------- S7: new rule ----------
function shot7(t) {
  const c = lookCam(30, 1.8, -6, 20, 1.5, 15, 900);
  aboveWorld(c, t); waterTop(c, t); ropes(c, t); flagsLine(c, t); blurAll(8, 0.15);
  // official with whistle and sign
  const blow = Math.max(0, Math.sin(Math.PI * seg(t, 22.1, 22.6)));
  const pose = { tor: -90, fx: 0, head: 0, aL1: 150, aL2: -100, aR1: 30, aR2: -60, lL1: 98, lL2: 92, lR1: 82, lR2: 88 };
  drawMan(560, 1520, 2.3, pose, { top: '#1d2f6b', shorts: '#8d8d8d', text: '', stripe: null, blazer: true, hair: 'none', hat: 'cap', hatCol: '#1d2f6b', front: true, expr: blow > 0.2 ? 'strain' : 'serious', shoe: '#222', sock: false });
  // whistle
  ctx.save(); ctx.translate(600, 1520 - 2.3 * 170); ctx.fillStyle = '#d9d9d9'; ctx.strokeStyle = INK; ctx.lineWidth = 6; rrect(-10, -16, 60, 32, 12); ctx.fill(); ctx.stroke(); ctx.restore();
  if (blow > 0) for (let i = 0; i < 3; i++) { ctx.strokeStyle = `rgba(255,255,255,${blow})`; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(680, 1130, 40 + i * 30, -0.6, 0.6); ctx.stroke(); }
  // sign
  const sk = seg(t, 22.4, 22.7);
  if (sk > 0) { ctx.save(); ctx.translate(300, 860); ctx.rotate(-0.08); ctx.scale(eBack(sk), eBack(sk)); ctx.strokeStyle = INK; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(0, 110); ctx.lineTo(0, 420); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.lineWidth = 9; rrect(-200, -130, 400, 250, 24); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#e23b2e'; ctx.font = 'italic 900 64px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('NEW RULE', 0, -50); ctx.fillStyle = INK; ctx.font = '900 40px Inter'; ctx.fillText('SURFACE BY', 0, 20); ctx.fillText('10 METERS', 0, 70); ctx.restore(); }
  flash(t, T.s7, 0.1);
}
function shot7b(t) {
  const rc = t - T.s7b, x = 3 + 5 * rc, up = x >= 9.6, cx = clamp(x + 0.6, 5.5, 10.2);
  const c = lookCam(cx, 3.6, ZB - 5.6, cx, -0.4, ZB, 1100, H * 0.48);
  aboveWorld(c, t);
  waterTop(c, t);
  if (!up) swimmerUnder(c, [x, -0.7, ZB], dolphin(t * 9), Object.assign({}, BERK, { flip: -1 }), 1, 0.6);
  // red 10 m zone line
  const k = seg(t, 23.5, 23.9);
  ctx.save(); ctx.shadowColor = '#ff3b30'; ctx.shadowBlur = 30 * k; poly3(c, [[9.9, 0.01, 0], [10.1, 0.01, 0], [10.1, 0.01, PW], [9.9, 0.01, PW]], `rgba(255,59,48,${0.95 * k})`); ctx.restore();
  poly3(c, [[0, 0.005, 0], [10, 0.005, 0], [10, 0.005, PW], [0, 0.005, PW]], `rgba(255,59,48,${0.12 * k})`);
  ropes(c, t); flagsLine(c, t); blocks(c);
  if (up) swimmerAbove(c, [x, -0.06, ZB], backstroke(t * 5), Object.assign({}, BERK, { flip: -1, expr: 'serious' }), 1, x < 10.4 ? 1.6 : 0.6, t, 2);
  const q = P(c, [10, 0.3, ZB + 3.5]); if (q) tag(q[0], q[1] - 120, '10 m', k, '#e23b2e', '#fff', 80, -4);
}
// ---------- S8: too good to allow ----------
function shot8(t) {
  const c = lookCam(3, 0.6, ZB - 7, 0, 1.2, ZB, 900);
  aboveWorld(c, t); waterTop(c, t); ropes(c, t); flagsLine(c, t); blocks(c); blurAll(9, 0.05);
  const k = ease(seg(t, T.s8, T.s8 + 0.5)), wink = t > 26.85;
  const pose = { tor: -90, fx: 0, head: Math.sin(t * 1.6) * 3, aL1: 200, aL2: 140, aR1: -20, aR2: 40, lL1: 98, lL2: 92, lR1: 82, lR2: 88 };
  const y = lerp(1600, 1500, k);
  drawMan(540, y, 2.9, pose, Object.assign({}, BERK, { goggles: false, gogglesUp: true, front: true, expr: wink ? 'wink' : 'smile' }));
  // water in front
  const wy = 1230; const g = ctx.createLinearGradient(0, wy, 0, H); g.addColorStop(0, 'rgba(38,160,215,0.92)'); g.addColorStop(1, 'rgba(15,90,150,0.97)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, wy); for (let x = 0; x <= W; x += 20) ctx.lineTo(x, wy + Math.sin(x * 0.02 + t * 3) * 8); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 7; ctx.beginPath(); for (let x = 0; x <= W; x += 20) { const yy = wy + Math.sin(x * 0.02 + t * 3) * 8; x ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy); } ctx.stroke();
  tag(540, 340, 'TOO GOOD', seg(t, 26.45, 26.65), '#ffd23f', INK, 96, -5);
  flash(t, T.s8, 0.12);
}
const CUTS = [T.s2, T.s3, T.s4, T.s5, T.s6, T.s6b, T.s7, T.s7b, T.s8];
const SHAKES = [[0.97, 22], [4.75, 9], [10.53, 8], [20.7, 14], [22.05, 7], [24.7, 10]];
function meterBadge(m, k) {
  if (k <= 0) return; const v = Math.min(35, Math.floor(m));
  ctx.save(); ctx.translate(200, 165); ctx.rotate(-4 * D2R); const sc = eBack(Math.min(1, k)); ctx.scale(sc, sc);
  ctx.fillStyle = INK; rrect(-150, -95, 300, 190, 30); ctx.fill();
  ctx.fillStyle = '#ffd23f'; ctx.font = 'italic 900 34px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('UNDERWATER', 0, -52);
  ctx.fillStyle = v >= 35 ? '#ffd23f' : '#fff'; ctx.font = 'italic 900 110px Inter'; ctx.fillText(v + ' m', 0, 22);
  ctx.restore();
}
function renderAt(t) {
  ctx.save();
  let tc = -1; for (const x of CUTS) if (t >= x) tc = x;
  if (tc > 0) { const z = 1 + 0.07 * (1 - eOut(seg(t, tc, tc + 0.35))); ctx.translate(W / 2, H / 2); ctx.scale(z, z); ctx.translate(-W / 2, -H / 2); }
  for (const [te, A] of SHAKES) { const d = t - te; if (d >= 0 && d < 0.6) { const a = A * Math.exp(-d * 7); ctx.translate(Math.sin(d * 83) * a, Math.cos(d * 71) * a); } }
  if (t < T.s2) shot1(t); else if (t < T.s3) shot2(t); else if (t < T.s4) shot3(t); else if (t < T.s5) shot4(t);
  else if (t < T.s6) shot5(t); else if (t < T.s6b) shot6(t); else if (t < T.s7) shot6b(t); else if (t < T.s7b) shot7(t); else if (t < T.s8) shot7b(t); else shot8(t);
  ctx.restore();
  if (t >= T.s3 && t < T.s5) meterBadge(t < T.s4 ? keyX(S3K, t) : 35, seg(t, T.s3 + 0.1, T.s3 + 0.4));
  vignette(0.25);
  flash(t, T.s7b, 0.08);
  captions(t);
}
window.renderAt = renderAt;

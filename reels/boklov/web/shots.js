// ===== Boklöv shots =====
const buf = document.createElement('canvas'); buf.width = W; buf.height = H; const bctx = buf.getContext('2d');
function blurAll(px, dim = 0) { bctx.filter = `blur(${px}px)`; bctx.clearRect(0, 0, W, H); bctx.drawImage(cv, 0, 0); bctx.filter = 'none'; ctx.drawImage(buf, 0, 0); if (dim) { ctx.fillStyle = `rgba(8,14,40,${dim})`; ctx.fillRect(0, 0, W, H); } }
const T = { s2: 2.1, s3: 4.35, s4: 6.35, s5: 8.45, s6: 11.35, s7: 13.5, s8: 15.35, s9: 17.5, s10: 19.3, s11: 22.8, s12: 26.85, s13: 29.4, end: 32.6 };
const SLOPE_IN = Math.atan(0.657) / D2R;

function placeSide(c, p, pose, look, skiAng, rot = 0, scl = 1, behind = false, dir = 1) {
  const q = P(c, p); if (!q) return null; const s = c.f / q[2] * MPX * scl;
  jumperSide(q[0], q[1], s, pose, look, skiAng, dir, rot, behind); return { x: q[0], y: q[1], s };
}
function placePlan(c, p, fwd, v, look, opt = {}, scl = 1) {
  const q = P(c, p), q2 = P(c, [p[0] + fwd[0], p[1] + fwd[1], p[2] + fwd[2]]); if (!q || !q2) return null;
  const hd = opt.hd != null ? opt.hd : Math.atan2(q2[1] - q[1], q2[0] - q[0]) / D2R, s = c.f / q[2] * PLAN_PX * scl;
  jumperPlan(q[0], q[1], s, hd, v, look, opt); return { x: q[0], y: q[1], s, hd };
}
function groundShadow(c, x, z, r, a) { const g = P(c, [x, hillY(x) + 0.03, z]); if (!g) return; const s = c.f / g[2]; ctx.fillStyle = `rgba(20,40,80,${a})`; ctx.beginPath(); ctx.ellipse(g[0], g[1], r * s, r * s * 0.35, 0, 0, 7); ctx.fill(); }
const FLAKES = (() => { const R = rng(77), a = []; for (let i = 0; i < 140; i++) a.push([R(), R(), 1.5 + R() * 4.5, R() * 6, 0.4 + R()]); return a; })();
function snowfall(t, a = 1) { for (const [u, v, r, ph, sp] of FLAKES) { const x = ((u * W + Math.sin(t * 0.8 + ph) * 40 - t * 25 * sp) % W + W) % W, y = ((v * H + t * 90 * sp) % H);
  ctx.fillStyle = `rgba(255,255,255,${0.55 * a})`; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); } }
function sweFlag(x, y, w, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot * D2R); ctx.scale(w / 150, w / 150); ctx.fillStyle = INK; rrect(-6, -6, 162, 112, 8); ctx.fill(); flagArt('swe'); ctx.restore(); }
// judges' score card
function card(x, y, txt, k, col = '#e23b2e', rot = 0) { if (k <= 0) return; const s = eBack(k); ctx.save(); ctx.translate(x, y); ctx.rotate(rot * D2R); ctx.scale(s, s);
  ctx.fillStyle = '#fff'; ctx.strokeStyle = INK; ctx.lineWidth = 6; rrect(-62, -44, 124, 88, 12); ctx.fill(); ctx.stroke();
  ctx.fillStyle = col; ctx.font = '900 54px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, 0, 3); ctx.restore(); }

var S1CAM = u => lookCam(lerp(36, 26, u), 30 - u * 2, lerp(-112, -102, u), -20, 2, 0, 900, H * 0.52);
// ---------- S1: 1985. Sweden. (establishing) ----------
function shot1(t) {
  const u = ease(seg(t, 0, T.s2));
  const c = S1CAM(u);
  hillWorld(c, t);
  // a small jumper waits at the top
  snowfall(t, 0.8);
  bigText(540, 330, '1985', seg(t, 0.3, 0.55), 210, '#ffd23f', -4);
  const k = seg(t, 1.05, 1.3); if (k > 0) { tag(600, 520, 'SWEDEN', k, '#ffffff', INK, 70, -4); ctx.save(); ctx.globalAlpha = k; sweFlag(310, 478, 120, -4); ctx.restore(); }
}
// ---------- S2: a ski jumper tries something weird (start + inrun) ----------
function shot2(t) {
  const push = 3.25, gx = -93;
  const run = Math.max(0, t - push), x = gx + 6 * run * run + 2 * run; // accelerates down the inrun
  const y = inrunY(x);
  const camX = Math.max(gx + 0.5, x + 0.8), c = lookCam(camX, inrunY(camX) + 1.6, -6.5, camX, inrunY(camX) + 0.6, 0, 1100, H * 0.52);
  hillWorld(c, t);
  // start bar
  const bq = P(c, [gx - 0.2, inrunY(gx) + 1.05, -1.6]), bq2 = P(c, [gx - 0.2, inrunY(gx) + 1.05, 1.6]);
  if (bq && bq2) { ctx.strokeStyle = INK; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(bq[0], bq[1]); ctx.lineTo(bq2[0], bq2[1]); ctx.stroke(); ctx.strokeStyle = '#ffd23f'; ctx.lineWidth = 8; ctx.stroke(); }
  let pose, hipY, rot = SLOPE_IN;
  if (t < push) { pose = J_SIT; hipY = 1.0; }
  else { const k = ease(seg(t, push, push + 0.35)); pose = mixPose(J_SIT, J_CROUCH, k); hipY = lerp(1.0, 0.55, k); }
  const look = Object.assign({}, BOK, { expr: t < 2.9 ? 'smile' : 'focus', skiGog: t < 2.75 ? 'up' : 'down' });
  const n = [Math.sin(rot * D2R), Math.cos(rot * D2R)];
  placeSide(c, [x + n[0] * hipY, y + n[1] * hipY, 0], pose, look, 0, rot, 1);
  snowfall(t, 0.6);
  if (t > 3.35) speedLines(seg(t, 3.4, 3.9) * 0.6, W / 2, H * 0.5, 3);
  const k = seg(t, 2.95, 3.15); tag(560, 360, 'SOMETHING WEIRD…', k, '#ffffff', INK, 62, -4);
}
// ---------- S3: his skis open into a V (from behind) ----------
const FL_B = flight(106), FL_P = flight(90);
function flyX(t, t0, x0 = 2, v = 24) { return x0 + v * (t - t0); }
function shot3(t) {
  const x = flyX(t, T.s3, 1.5, 21), y = FL_B(x), z = 0;
  const c = lookCam(x - 7, y + 3.6, 0, x + 8, y - 3.2, 0, 1050, H * 0.42);
  hillWorld(c, t);
  groundShadow(c, x + 2, 0, 1.4, 0.18);
  const v = 14 * eOut(seg(t, 4.95, 5.35)), glow = seg(t, 5.2, 5.5) * (1 - 0.6 * seg(t, 5.9, 6.3));
  const p = placePlan(c, [x, y, z], [1, -0.4, 0], v, {}, { glow, num: '7', hd: -90 }, 1.7);
  if (p) { const k = seg(t, 5.25, 5.45); bigText(p.x + 10, p.y - 330, 'V', k, 260, '#ffd23f', -3); }
  speedLines(0.45, W / 2, H * 0.42, 9);
  snowfall(t, 0.5);
}
// ---------- S4: everyone else keeps them parallel ----------
function shot4(t) {
  const c = lookCam(60, 18, -55, 70, -15, 0, 900, H * 0.5);
  hillWorld(c, t); blurAll(10, 0.45);
  const bob = i => Math.sin(t * 3 + i) * 8;
  tag(540, 250, 'EVERYONE', seg(t, 6.45, 6.65), '#ffffff', INK, 72, -4);
  for (let i = 0; i < 3; i++) { const k = seg(t, 6.6 + i * 0.15, 6.85 + i * 0.15); if (k <= 0) continue; ctx.save(); ctx.globalAlpha = k;
    jumperPlan(250 + i * 290, 700 + bob(i), 0.62 * eBack(k), -90, 0, RIVALS[i], { num: String(12 + i * 9) }); ctx.restore(); }
  { const k = seg(t, 7.0, 7.2); if (k > 0) { ctx.save(); ctx.font = 'italic 900 64px Inter'; ctx.globalAlpha = k; for (let i = 0; i < 3; i++) { ctx.fillStyle = '#9fb3d1'; ctx.textAlign = 'center'; ctx.fillText('‖', 250 + i * 290, 1010); } ctx.restore(); tag(540, 1010, 'PARALLEL', k, '#9fb3d1', INK, 52, 3); } }
  // him
  const kh = seg(t, 7.55, 7.8);
  if (kh > 0) { ctx.save(); ctx.globalAlpha = Math.min(1, kh * 2); jumperPlan(540, 1640 + bob(5) - 40 * (1 - eOut(kh)), 0.62 * eBack(kh), -90, 14, {}, { glow: 1, num: '7' }); ctx.restore();
    tag(300, 1500, 'HIM', kh, '#ffd23f', INK, 80, -5); bigText(800, 1500, 'V', kh, 170, '#ffd23f', -3); }
}
// ---------- S5: the judges hate it / cut his style points ----------
const JUDGE_SC = ['14.0', '13.5', '14.5', '13.5', '14.0'];
function shot5(t) {
  // background: through the tower window, the lit hill
  const c = lookCam(82, hillY(82) + 9, -20, 100, hillY(100) - 4, 10, 900, H * 0.4);
  hillWorld(c, t); blurAll(6, 0.25);
  // tower interior frame
  ctx.fillStyle = '#2d3650'; ctx.fillRect(0, 0, W, 160); ctx.fillRect(0, 860, W, H - 860);
  ctx.fillStyle = '#3b4664'; for (let i = 0; i <= 3; i++) ctx.fillRect(i * 360 - 14, 160, 28, 700);
  ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.strokeRect(-4, 160, W + 8, 700);
  ctx.fillStyle = 'rgba(180,210,255,0.08)'; ctx.fillRect(0, 160, W, 700);
  // judges sit behind the desk (we look at them from inside, they look out)
  const xs = [120, 330, 540, 750, 960];
  const shock = t < 9.55, cards = t > 9.8;
  for (let i = 0; i < 5; i++) { const x = xs[i], bob = Math.sin(t * 2 + i) * 3;
    const ck = seg(t, 9.8 + i * 0.12, 10.05 + i * 0.12);
    const pose = { tor: -90, head: shock ? (i % 2 ? 6 : -6) : 0, aL1: 100, aL2: 95, aR1: lerp(70, -60, ease(ck)), aR2: lerp(80, -100, ease(ck)), lL1: 96, lL2: 92, lR1: 84, lR2: 88, fx: 0 };
    drawMan(x, 1150 + bob, 1.3, pose, { top: '#26407a', shorts: '#26407a', blazer: true, text: '', stripe: null, hair: i % 3 === 0 ? 'flat' : 'tuft', hairCol: ['#3a2a1a', '#999', '#151515', '#6b4b2a', '#c9c9c9'][i], front: true, expr: shock ? 'shock' : 'serious', glasses: i === 2, shoe: '#222', sock: false });
    if (ck > 0) card(x + 40, 760 - 80 * eOut(ck), JUDGE_SC[i], ck, '#e23b2e', (i - 2) * 3);
  }
  // desk
  ctx.fillStyle = '#6d4c33'; ctx.fillRect(0, 1130, W, 90); ctx.fillStyle = '#5a3d28'; ctx.fillRect(0, 1220, W, H - 1220); ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(0, 1130); ctx.lineTo(W, 1130); ctx.stroke();
  ctx.fillStyle = 'rgba(0,0,0,0.18)'; for (let i = 0; i < 6; i++) ctx.fillRect(0, 1300 + i * 110, W, 6);
  tag(540, 1560, 'THE JUDGES', seg(t, 8.5, 8.7) * (1 - seg(t, 10.2, 10.35)), '#ffffff', INK, 64, -4);
  if (t > 8.75) bigText(540, 1720, 'UGLY!', seg(t, 8.75, 8.95) * (1 - seg(t, 9.6, 9.75)), 130, '#ff5a4a', -6);
  const kk = seg(t, 10.35, 10.55); if (kk > 0) { tag(540, 1620, '− STYLE POINTS', kk, '#e23b2e', '#fff', 76, -4); }
}
// ---------- S6: but Jan Boklöv flies farther (side tracking) ----------
function shot6(t) {
  const x = flyX(t, T.s6, 78, 18), land = 104;
  const xx = Math.min(x, land + (x > land ? 0 : 0));
  let y, pose, ski, rot = 0, onSnow = x >= land;
  const xs = onSnow ? land + (x - land) * 0.7 : x;
  if (!onSnow) { y = FL_B(xs) + 0.25; pose = J_FLY; ski = -14; }
  else { y = hillY(xs) + 0.85; const sl = Math.atan(-(hillY(xs + 0.5) - hillY(xs - 0.5))) / D2R; pose = J_LAND; ski = 0; rot = sl; }
  const c = lookCam(xs + 0.5, y + 0.6, -12.5, xs + 0.5, y - 0.8, 0, 1000, H * 0.44);
  hillWorld(c, t);
  // where everyone else lands
  const mk = seg(t, 11.45, 11.7);
  if (mk > 0) { const a = P(c, [90, hillY(90) + 0.05, -HW]), b = P(c, [90, hillY(90) + 0.05, HW]); if (a && b) { ctx.save(); ctx.globalAlpha = mk; ctx.strokeStyle = '#ff5a4a'; ctx.lineWidth = 12; ctx.setLineDash([26, 18]); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.restore();
      const q = P(c, [90, hillY(90) + 1.5, -3]); if (q) tag(q[0], q[1] - 40, 'EVERYONE ELSE', mk, '#ff5a4a', '#fff', 46, -4); } }
  groundShadow(c, xs + 0.5, 0, 1.6, onSnow ? 0.25 : 0.12);
  const q = placeSide(c, [xs, y, 0], pose, Object.assign({}, BOK, { expr: onSnow ? 'joy' : 'focus' }), ski, rot, 1.7, !onSnow);
  if (onSnow && x - land < 0.8) { const g = P(c, [land, hillY(land), 0]); if (g) { const R = rng(4), k = (x - land) / 0.8; ctx.fillStyle = `rgba(255,255,255,${1 - k})`; for (let i = 0; i < 24; i++) { ctx.beginPath(); ctx.arc(g[0] + (R() - 0.3) * 260 * k, g[1] - R() * 160 * k, 6 + R() * 12, 0, 7); ctx.fill(); } } }
  tag(540, 300, 'JAN BOKLÖV', seg(t, 11.75, 11.95), '#ffd23f', INK, 72, -4);
  if (onSnow) { tag(540, 450, 'FARTHER!', seg(t, 12.7, 12.9), '#2fd06b', INK, 80, 4); }
  snowfall(t, 0.4);
}
// ---------- S7: the V catches air like a wing (top-down) ----------
function shot7(t) {
  const x = 70 + 22 * (t - T.s7), y = FL_B(x), c = cam(x, y + 4.2, 0.001, Math.PI / 2, -Math.PI / 2 + 0.001, 1000, H * 0.45);
  hillWorld(c, t);
  // shadow of the V on the snow (offset by the light)
  const sp = P(c, [x - 0.4, hillY(x), 0.5]);
  const hd = (() => { const a = P(c, [x, y, 0]), b = P(c, [x + 1, y, 0]); return Math.atan2(b[1] - a[1], b[0] - a[0]) / D2R; })();

  // air flowing past
  ctx.strokeStyle = 'rgba(90,140,210,0.45)'; ctx.lineCap = 'round';
  for (let i = 0; i < 16; i++) { const lx = 60 + i * 64, off = ((t * 1500 + i * 237) % 2300) - 300; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(lx, off); ctx.lineTo(lx, off + 140); ctx.stroke(); }
  const wk = seg(t, 14.0, 14.4);
  const p = placePlan(c, [x, y, 0], [1, 0, 0], 14, {}, { glow: 0.6 + 0.4 * wk });
  if (p && wk > 0) { // wing overlay
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate((p.hd + 90) * D2R); ctx.scale(p.s, p.s);
    ctx.globalAlpha = 0.5 * wk; ctx.fillStyle = '#ffe066'; ctx.beginPath(); ctx.moveTo(0, 300); ctx.lineTo(-170, -260); ctx.quadraticCurveTo(0, -330, 170, -260); ctx.closePath(); ctx.fill();
    ctx.globalAlpha = wk; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 10; ctx.setLineDash([30, 22]); ctx.stroke(); ctx.restore(); }
  tag(540, 260, 'TOP VIEW', seg(t, 13.6, 13.8), '#ffffff', INK, 54, -4);
  tag(540, 1580, 'LIKE A WING', wk, '#ffd23f', INK, 84, -4);
}
// ---------- S8: more lift, longer jumps (2D comparison) ----------
const GX = x => 100 + x * 6.9, GY = y => 430 - y * 8.6;
const ARC_V = x => FL_B(x) + 4.5 * Math.sin(Math.PI * clamp(x / 106)), ARC_P = x => FL_P(x) + 1.2 * Math.sin(Math.PI * clamp(x / 90));
function shot8(t) {
  const c = lookCam(80, hillY(80) + 6, -30, 60, hillY(60), 0, 900, H * 0.5);
  hillWorld(c, t); blurAll(10, 0.62);
  // hill profile
  ctx.beginPath(); ctx.moveTo(GX(-12), GY(inrunY(-12))); for (let x = -12; x <= 0; x += 1) ctx.lineTo(GX(x), GY(inrunY(x)));
  ctx.lineTo(GX(0), GY(hillY(0))); for (let x = 0; x <= 150; x += 1) ctx.lineTo(GX(x), GY(hillY(x))); ctx.lineTo(GX(150), H + 20); ctx.lineTo(GX(-12), H + 20); ctx.closePath();
  const g = ctx.createLinearGradient(0, 400, 0, 1200); g.addColorStop(0, '#eef5fb'); g.addColorStop(1, '#b9cde6'); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.stroke();
  ctx.save(); ctx.globalAlpha = 0.5; for (let x = 40; x <= 120; x += 10) { const X = GX(x), Y = GY(hillY(x)); ctx.strokeStyle = x === 90 ? '#e23b2e' : '#5b85c4'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(X, Y); ctx.lineTo(X + 14, Y + 26); ctx.stroke(); } ctx.restore();
  const xe = Math.max(0, (t - 15.45) * 74);
  const run = (F, L, col, dash, look, v, lbl, lblCol) => {
    const xx = Math.min(xe, L), landed = xe >= L;
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 10; ctx.setLineDash(dash); ctx.lineCap = 'round'; if (!dash.length) { ctx.shadowColor = col; ctx.shadowBlur = 22; }
    ctx.beginPath(); for (let x = 0; x <= xx; x += 1) { const X = GX(x), Y = GY(F(x) + 0.4); x ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); } ctx.lineTo(GX(xx), GY(F(xx) + 0.4)); ctx.stroke(); ctx.restore();
    const X = GX(xx), Y = GY(F(xx) + 0.4), d = (F(xx + 0.5) - F(xx - 0.5)), ang = Math.atan2(-d * 8.6, 6.9) / D2R;
    if (!landed) jumperSide(X, Y - 20, 0.34, J_FLY, look, -14, 1, ang * 0.6, true);
    else { const sl = Math.atan2(-(hillY(L + 0.5) - hillY(L - 0.5)) * 8.6, 6.9) / D2R; jumperSide(GX(L) + 10, GY(hillY(L)) - 52, 0.34, J_LAND, look, 0, 1, sl, false);
      ctx.fillStyle = col; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(GX(L), GY(hillY(L)), 15, 0, 7); ctx.fill(); ctx.stroke(); }
    if (xe > 6) { const below = dash.length > 0; tag(landed ? GX(L) - 150 : X + (below ? -90 : -20), landed ? GY(hillY(L)) + 70 : Y + (below ? 90 : -130), lbl, 1, lblCol, INK, 44, -4); }
    return { X, Y };
  };
  run(ARC_P, 90, '#c9d6ea', [22, 16], RIVALS[0], 0, xe >= 90 ? 'SHORTER' : 'PARALLEL', '#c9d6ea');
  const qv = run(ARC_V, 106, '#ffd23f', [], BOK, 14, xe >= 106 ? 'FARTHER' : 'V', '#ffd23f');
  const lk = seg(t, 15.5, 15.75) * (1 - seg(t, 16.75, 16.95));
  if (lk > 0) for (let i = 0; i < 3; i++) { const ph = (t * 1.8 + i / 3) % 1; arrow(qv.X - 60 + i * 60, qv.Y + 190 - ph * 40, qv.X - 60 + i * 60, qv.Y + 90 - ph * 40, lk, '#2fd06b', 12); }
  tag(540, 220, 'MORE LIFT', seg(t, 15.45, 15.65), '#2fd06b', INK, 80, -4);
  tag(540, 1560, 'LONGER JUMPS', seg(t, 16.25, 16.45), '#ffd23f', INK, 80, 3);
}
// ---------- S9: he refuses to change ----------
function shot9(t) {
  const c = lookCam(160, hillY(160) + 1.6, 5.5, 110, hillY(110) + 8, -2, 950, H * 0.5);
  hillWorld(c, t, { cheer: false }); blurAll(5, 0.15);
  const shake = Math.sin(t * 16) * seg(t, 17.6, 17.75) * (1 - seg(t, 18.3, 18.45));
  const tu = seg(t, 18.35, 18.6);
  const pose = { tor: -90, head: shake * 14, fx: shake * 0.6, aL1: lerp(100, 150, tu * 0), aL2: 95, aR1: lerp(80, -20, ease(tu)), aR2: lerp(85, -95, ease(tu)), lL1: 94, lL2: 92, lR1: 86, lR2: 88 };
  const look = Object.assign({}, BOK, { skiGog: 'up', front: true, expr: tu > 0.3 ? 'smile' : 'serious' });
  drawMan(540, 1500, 2.2, pose, look);
  tag(540, 360, 'NOPE.', seg(t, 17.65, 17.85), '#ffffff', INK, 96, -5);
  tag(540, 520, 'STILL V', seg(t, 18.45, 18.65), '#ffd23f', INK, 70, 4);
}
var S1CAM = u => lookCam(lerp(36, 26, u), 30 - u * 2, lerp(-112, -102, u), -20, 2, 0, 900, H * 0.52);
// ---------- S10: 1989 World Cup ----------
function shot10(t) {
  const c = lookCam(175, hillY(175) + 3, 0, 60, 22, 0, 850, H * 0.45);
  hillWorld(c, t, { cheer: true }); blurAll(8, 0.35);
  // spotlight
  const g = ctx.createRadialGradient(540, 1200, 50, 540, 1200, 700); g.addColorStop(0, 'rgba(255,240,190,0.35)'); g.addColorStop(1, 'rgba(255,240,190,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // podium
  const pod = (x, w, h, n, col) => { ctx.fillStyle = col; ctx.strokeStyle = INK; ctx.lineWidth = 8; rrect(x - w / 2, 1720 - h, w, h + 40, 14); ctx.fill(); ctx.stroke(); ctx.fillStyle = INK; ctx.font = '900 90px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(n, x, 1720 - h / 2 + 10); };
  pod(200, 300, 160, '2', '#d9dde4'); pod(880, 300, 110, '3', '#e0a46a'); pod(540, 340, 250, '1', '#ffd23f');
  const clap = Math.abs(Math.sin(t * 12));
  for (const [x, h, i] of [[200, 160, 0], [880, 110, 1]]) drawMan(x, 1720 - h - 140 * 1.15, 1.15, { tor: -90, aL1: 60, aL2: -10 + clap * 30, aR1: 120, aR2: 190 - clap * 30, lL1: 96, lL2: 92, lR1: 84, lR2: 88 }, Object.assign({}, RIVALS[i + 1], { front: true, skiGog: 'up', expr: 'smile' }));
  const lift = ease(seg(t, 19.5, 19.9));
  drawMan(540, 1720 - 250 - 140 * 1.4, 1.4, { tor: -90, aL1: lerp(100, -120, lift), aL2: lerp(95, -80, lift), aR1: lerp(80, -60, lift), aR2: lerp(85, -100, lift), lL1: 96, lL2: 92, lR1: 84, lR2: 88 }, Object.assign({}, BOK, { front: true, skiGog: 'up', expr: 'joy' }));
  // trophy
  const ty = lerp(1300, 820, lift), tx = 540;
  ctx.save(); ctx.translate(tx, ty); const sc = 1.2; ctx.scale(sc, sc);
  ctx.shadowColor = '#ffd23f'; ctx.shadowBlur = 40 * lift;
  const tg = ctx.createLinearGradient(-80, 0, 80, 0); tg.addColorStop(0, '#b8860b'); tg.addColorStop(0.45, '#fff2a8'); tg.addColorStop(1, '#c99a12');
  ctx.fillStyle = tg; ctx.strokeStyle = INK; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(-80, -120); ctx.lineTo(80, -120); ctx.quadraticCurveTo(80, 10, 14, 30); ctx.lineTo(14, 70); ctx.lineTo(50, 80); ctx.lineTo(50, 100); ctx.lineTo(-50, 100); ctx.lineTo(-50, 80); ctx.lineTo(-14, 70); ctx.lineTo(-14, 30); ctx.quadraticCurveTo(-80, 10, -80, -120); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.shadowBlur = 0; ctx.lineWidth = 12; ctx.strokeStyle = INK; for (const sg of [-1, 1]) { ctx.beginPath(); ctx.arc(sg * 88, -70, 34, sg > 0 ? -1.4 : Math.PI - 1.7, sg > 0 ? 1.7 : Math.PI + 1.4, sg < 0); ctx.stroke(); }
  ctx.strokeStyle = '#e5b92a'; ctx.lineWidth = 6; for (const sg of [-1, 1]) { ctx.beginPath(); ctx.arc(sg * 88, -70, 34, sg > 0 ? -1.4 : Math.PI - 1.7, sg > 0 ? 1.7 : Math.PI + 1.4, sg < 0); ctx.stroke(); }
  ctx.restore();
  if (t > 19.9) confetti(t, 19.9);
  bigText(540, 330, '1989', seg(t, 19.4, 19.65), 220, '#ffd23f', -4);
  tag(540, 520, 'WORLD CUP WINNER', seg(t, 21.0, 21.2), '#ffffff', INK, 66, 3);
  const fk = seg(t, 20.2, 20.5); if (fk > 0) { ctx.save(); ctx.globalAlpha = fk; sweFlag(70, 640, 150, -8); sweFlag(860, 660, 150, 8); ctx.restore(); }
}
var S1CAM = u => lookCam(lerp(36, 26, u), 30 - u * 2, lerp(-112, -102, u), -20, 2, 0, 900, H * 0.52);
// ---------- S11: 1992 Olympics – almost everyone flies the V ----------
const FLYERS = [[-0.6, 300, 2, 14], [-0.2, 760, 1, 14], [0.25, 180, 3, 13], [0.6, 620, 4, 15], [0.95, 380, 0, 14], [1.3, 860, -1, 0], [1.65, 240, 2, 14], [2.0, 660, 4, 13], [2.35, 420, 1, 14]];
function shot11(t) {
  const c = lookCam(150, hillY(150) + 2, 0, 40, 30, 0, 800, H * 0.62);
  hillWorld(c, t, { cheer: true });
  ctx.fillStyle = 'rgba(8,14,40,0.2)'; ctx.fillRect(0, 0, W, H);
  const tt = t - T.s11;
  for (const [t0, x0, ri, v] of FLYERS) { const u = (tt - t0) / 2.2; if (u < 0 || u > 1) continue;
    const x = x0 + u * 300 - 150, y = 2050 - u * 2150, s = 0.55 + 0.12 * Math.sin(t0 * 7);
    const look = ri < 0 ? Object.assign({}, RIVALS[0], { top: '#8f8f8f', shorts: '#8f8f8f', helmet: '#cfcfcf', ski: '#cfcfcf' }) : (ri === 2 && t0 === 0 ? BOK : RIVALS[ri]);
    jumperPlan(x, y, s, -70, v, look, { num: String(3 + Math.round(t0 * 10)), glow: v ? 0.35 : 0 });
    if (u > 0.15 && u < 0.85) { if (v) { ctx.fillStyle = '#2fd06b'; ctx.font = '900 60px Inter'; ctx.textAlign = 'center'; ctx.strokeStyle = INK; ctx.lineWidth = 10; ctx.strokeText('✓', x + 170, y); ctx.fillText('✓', x + 170, y); }
      else { tag(x + (x > 540 ? -200 : 200), y, 'STILL PARALLEL', 1, '#9fb3d1', INK, 38, -4); } } }
  bigText(540, 330, '1992', seg(t, 22.9, 23.15), 220, '#ffd23f', -4);
  tag(540, 520, 'OLYMPICS', seg(t, 23.4, 23.6), '#ffffff', INK, 70, 3);
  tag(540, 1560, 'ALMOST EVERYONE: V', seg(t, 25.0, 25.2), '#2fd06b', INK, 62, -3);
}
var S1CAM = u => lookCam(lerp(36, 26, u), 30 - u * 2, lerp(-112, -102, u), -20, 2, 0, 900, H * 0.52);
// ---------- S12: today nobody jumps any other way ----------
const MODERN = Object.assign({}, BOK, { top: '#e23b2e', shorts: '#e23b2e', piping: '#ffffff', stripe: '#ffffff', helmet: '#ffffff', helmetStripe: '#e23b2e', ski: '#ffffff', skiTip: '#1f1f1f' });
function shot12(t) {
  const x = flyX(t, T.s12, 22, 22), y = FL_B(x);
  const c = lookCam(x - 7, y + 3.4, 1.2, x + 6, y - 3.4, -0.2, 1050, H * 0.44);
  hillWorld(c, t);
  groundShadow(c, x + 1.5, 0, 1.4, 0.15);
  placePlan(c, [x, y, 0], [1, -0.4, 0], 15, MODERN, { glow: 0.25, num: '1' }, 1.5);
  speedLines(0.35, W / 2, H * 0.44, 12);
  tag(540, 300, 'TODAY', seg(t, 26.95, 27.15), '#ffffff', INK, 84, -4);
  const k = seg(t, 27.8, 28.05); if (k > 0) bigText(540, 1600, '100% V', k, 170, '#ffd23f', -4);
}
var S1CAM = u => lookCam(lerp(36, 26, u), 30 - u * 2, lerp(-112, -102, u), -20, 2, 0, 900, H * 0.52);
// ---------- S13: they punished him… for being right ----------
function shot13(t) {
  const c = lookCam(165, hillY(165) + 2, 0, 60, 26, 0, 900, H * 0.45);
  hillWorld(c, t); blurAll(9, 0.3);
  const k = seg(t, 30.55, 30.8);
  const g = ctx.createRadialGradient(540, 1050, 40, 540, 1050, 650); g.addColorStop(0, `rgba(255,215,90,${0.45 * k})`); g.addColorStop(1, 'rgba(255,215,90,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const pose = { tor: -90, head: Math.sin(t * 1.5) * 3, fx: 0.15, aL1: 100, aL2: 95, aR1: 80, aR2: 85, lL1: 94, lL2: 92, lR1: 86, lR2: 88 };
  drawMan(540, 1500, 3.0, pose, Object.assign({}, BOK, { front: true, skiGog: 'up', expr: t > 31.0 ? 'wink' : (t > 30.6 ? 'smile' : 'serious') }));
  // the low score card falls away
  const ck = seg(t, 29.5, 29.7), fall = seg(t, 30.6, 31.3);
  if (ck > 0 && fall < 1) { card(250, 560 + fall * fall * 1400, '13.5', ck, '#e23b2e', -8 + fall * 60);
    if (t > 29.75) { ctx.save(); ctx.translate(250, 560 + fall * fall * 1400); ctx.rotate((-8 + fall * 60) * D2R); ctx.strokeStyle = '#e23b2e'; ctx.lineWidth = 12; const kk = seg(t, 29.75, 29.95); ctx.globalAlpha = kk; ctx.beginPath(); ctx.moveTo(-70, -50); ctx.lineTo(70, 50); ctx.moveTo(70, -50); ctx.lineTo(-70, 50); ctx.stroke(); ctx.restore(); } }
  tag(780, 420, 'PUNISHED…', seg(t, 29.55, 29.75) * (1 - seg(t, 30.5, 30.6)), '#e23b2e', '#fff', 62, 4);
  tag(540, 400, 'FOR BEING RIGHT', k, '#ffd23f', INK, 84, -4);
}
// ---------- master ----------
const CUTS = [T.s2, T.s3, T.s4, T.s5, T.s6, T.s7, T.s8, T.s9, T.s10, T.s11, T.s12, T.s13];
const SHAKES = [[3.3, 6], [5.25, 10], [9.85, 7], [12.68, 14], [19.9, 10]];
function renderAt(t) {
  ctx.save();
  let tc = -1; for (const x of CUTS) if (t >= x) tc = x;
  if (tc > 0) { const z = 1 + 0.07 * (1 - eOut(seg(t, tc, tc + 0.35))); ctx.translate(W / 2, H / 2); ctx.scale(z, z); ctx.translate(-W / 2, -H / 2); }
  for (const [te, A] of SHAKES) { const d = t - te; if (d >= 0 && d < 0.6) { const a = A * Math.exp(-d * 7); ctx.translate(Math.sin(d * 83) * a, Math.cos(d * 71) * a); } }
  if (t < T.s2) shot1(t); else if (t < T.s3) shot2(t); else if (t < T.s4) shot3(t); else if (t < T.s5) shot4(t); else if (t < T.s6) shot5(t);
  else if (t < T.s7) shot6(t); else if (t < T.s8) shot7(t); else if (t < T.s9) shot8(t); else if (t < T.s10) shot9(t); else if (t < T.s11) shot10(t);
  else if (t < T.s12) shot11(t); else if (t < T.s13) shot12(t); else shot13(t);
  ctx.restore();
  vignette(0.3);
  for (const x of CUTS) flash(t, x, 0.08);
  captions(t);
}

// ===== NIGHTMARE #1 · EL SILBÓN · PART 1 =====
const LT = id => LINES[id].t0, LE = id => LINES[id].t1;
function WD(id, pre, n = 0) { const ws = LINES[id].words.filter(w => w[0].toLowerCase().replace(/[^a-z0-9]/g, '').startsWith(pre)); if (!ws.length) throw new Error('WD ' + id + ' ' + pre); return ws[Math.min(n, ws.length - 1)][1]; }
const P1 = (() => { const throwT = WD('a1', 'throw') + 0.15, hitT = throwT + 0.32, venT = WD('a3', 'venez'), sleepT = LE('a3') + 0.25, titleT = sleepT + 0.95, wakeT = LT('b1') - 0.1, houseT = WD('b2', 'farm') - 0.3, heardT = WD('b3', 'heard'), whistleT = LE('b3') + 0.15, porchT = LT('c1') - 0.15, grabT = WD('c1', 'grab'), closeT = LT('c2') - 0.1, behindT = WD('c3', 'behind'), faceT = LE('c3') + 0.2, turnT = WD('c4', 'turn'), revealT = LE('c4') + 0.05, endT = revealT + 2.6, DUR = endT + 2.9;
  return { throwT, hitT, venT, sleepT, titleT, wakeT, houseT, heardT, whistleT, porchT, grabT, closeT, behindT, faceT, turnT, revealT, endT, DUR }; })();
const DUR = P1.DUR;
const CUTS = [P1.hitT + 0.3, P1.sleepT, P1.titleT, P1.wakeT, P1.porchT, P1.closeT, P1.faceT, P1.revealT, P1.endT];
function zoomAt(cx, cy, z, tx = W / 2, ty = H / 2) { ctx.translate(tx, ty); ctx.scale(z, z); ctx.translate(-cx, -cy); }

const TIPUV = mapUV(VEN[0], VEN[1]), TIPW = mapW(TIPUV[0], TIPUV[1]);
const LIE = { tor: 0, head: 0, fx: 0, lL1: 180, lL2: 180, lR1: 178, lR2: 178, aL1: 172, aL2: 176, aR1: 186, aR2: 182 };
function sBedroom(t) {
  const P = P1, mv = t >= P.hitT + 0.3 ? 1 : 0, venZ = ease(seg(t, P.venT - 0.7, P.venT + 0.4));
  const pos0 = [lerp(1.35, 1.1, seg(t, 0, P.hitT)), 1.75, lerp(-0.9, -0.3, ease(seg(t, 0, P.hitT)))], tg0 = [-0.6, 1.8, 5.2];
  const pos1 = [TIPW[0], TIPW[1], lerp(3.3, 3.6, seg(t, P.hitT + 0.3, P.venT - 0.7)) + (4.78 - 3.6) * venZ], tg1 = [TIPW[0], TIPW[1], 5.2];
  const sh = t > P.hitT ? Math.max(0, 1 - (t - P.hitT) / 0.25) * 0.012 : 0;
  const cp = camLerp(pos0, pos1, mv); 
  const c = C3(cp, camLerp(tg0, tg1, mv), 1150, sh, t);
  const k2 = seg(t, P.throwT, P.throwT + 0.25);
  const pose = t < P.throwT ? keyPose([[0, P_STAND], [1, P_AIM]], ease(seg(t, 0.2, 0.9))) : mixPose(P_AIM, P_THROW, ease(k2));
  const hand = [0.42, 1.9, 2.45];
  bedroom3(c, t, { lamp: 1, ven: venZ, patch: mv > 0.6 ? [TIPUV[0], TIPUV[1], 0.1, 0.1] : null, people: () => {
    man3(c, 0.15, 2.4, pose, Object.assign({}, HERO, { back: true, front: false }));
    if (t < P.throwT) spr3(c, hand, () => dart3(c, hand, [0.06, -0.08, -0.25], Math.sin(t * 2) * 0.03), -0.2);
  } });
  if (t >= P.throwT && t < P.hitT) { const u = seg(t, P.throwT, P.hitT), p = [lerp(hand[0], TIPW[0], u), lerp(hand[1], TIPW[1], u) + Math.sin(u * Math.PI) * 0.25, lerp(hand[2], TIPW[2], u)]; dart3(c, p, [(hand[0] - TIPW[0]) * 0.09, (hand[1] - TIPW[1]) * 0.09 - 0.02, -0.25]); }
  if (t >= P.hitT) { const wob = Math.sin((t - P.hitT) * 40) * 0.25 * Math.exp(-(t - P.hitT) * 5); dart3(c, TIPW, [0.05, -0.06, -0.24], wob);
    const r = t - P.hitT, q = P3(c, TIPW); if (r < 0.5 && q) { ctx.strokeStyle = `rgba(255,255,255,${0.8 * (1 - r / 0.5)})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(q[0], q[1], 10 + r * 160, 0, 7); ctx.stroke(); } }
  if (mv) { const R = rng(77); for (let i = 0; i < 60; i++) { const x = (R() * W + t * (10 + R() * 25)) % W, y = (R() * H + Math.sin(t * 0.7 + i) * 40 - t * 12 * R()) % H, r = 1.5 + R() * 3.5, a = 0.12 + 0.25 * R() * (0.6 + 0.4 * Math.sin(t * 2 + i)); ctx.fillStyle = `rgba(255,235,200,${a})`; ctx.beginPath(); ctx.arc(x, (y + H) % H, r, 0, 7); ctx.fill(); }
    const lg = ctx.createLinearGradient(1080, 0, 300, 1300); lg.addColorStop(0, 'rgba(180,200,255,0.10)'); lg.addColorStop(1, 'rgba(180,200,255,0)'); ctx.fillStyle = lg; ctx.beginPath(); ctx.moveTo(1080, 0); ctx.lineTo(1080, 500); ctx.lineTo(200, 1500); ctx.lineTo(500, 0); ctx.closePath(); ctx.fill(); }
  vign(0.45);
  const la = ease(seg(t, P.venT - 0.1, P.venT + 0.3)); if (la > 0) { const s = eBack(seg(t, P.venT - 0.1, P.venT + 0.35)); ctx.save(); ctx.translate(540, 1240); ctx.scale(s, s); ctx.fillStyle = 'rgba(5,6,10,0.85)'; rrect(-330, -70, 660, 140, 24); ctx.fill(); ctx.strokeStyle = '#c81e1e'; ctx.lineWidth = 6; ctx.stroke(); T('VENEZUELA', 0, 4, 104, '#ffffff', { track: 6 }); ctx.restore(); T('LOS LLANOS', 540, 1370, 48, '#f0c27b', { track: 10, a: la, w: 800, stroke: '#05060a' }); }
}
function sSleep(t) {
  const P = P1, u = seg(t, P.sleepT, P.titleT), off = seg(t, P.sleepT + 0.45, P.sleepT + 0.5);
  const c = C3([0.7, 1.45, lerp(3.2, 3.5, u)], [-1.7, 0.75, 3.9], 1150);
  bedroom3(c, t, { lamp: 1 - off, ven: 1, people: () => man3(c, -1.72, 3.85, LIE, Object.assign({}, PJ, { expr: 'strain' }), { y: 0.05, shadow: false }) });
  vign(0.55);
}
function sLlanos(t) {
  const P = P1, k = t - P.wakeT; let c;
  const up = ease(seg(k, 0.6, 1.7)), heard = t >= P.heardT, tense = ease(seg(t, P.heardT, P.heardT + 0.6)), relax = ease(seg(t, LT('b4') + 1.2, LE('b4')));
  const walk = ease(seg(t, LT('b4') + 1.4, P.porchT)), hz = [0, 0, 6 + 1.2 * walk];
  if (t < P.houseT) { const a = lerp(0.55, 0.3, seg(t, P.wakeT, P.houseT)); c = C3([Math.sin(a) * 3.0, lerp(0.9, 1.3, seg(k, 0, 3)), 6 - Math.cos(a) * 3.0], [0, lerp(0.6, 1.0, up), 6], 1150); }
  else if (!heard) { const u = seg(t, P.houseT, P.heardT); c = C3([0.35, 1.62, lerp(3.4, 3.9, ease(u))], [6, 1.0, 60], 1250); }
  else { const u = ease(seg(t, P.heardT, P.heardT + 2.8)), dd = lerp(2.0, 4.6, u); c = C3([0.15, 1.45, 6 - dd], [0, 1.35, 6], 1150 * dd / 2.0); }
  const pose = up < 1 ? mixPose(P_SITG, P_STAND, up) : tense > 0 && relax < 1 ? mixPose(P_STAND, P_TENSE, tense * (1 - relax)) : walk > 0 ? runCyc(t * 7, 0) : P_STAND;
  const look = Math.sin(k * 1.3) * (1 - tense), front = heard;
  const rp = seg(t, WD('b2', 'grass') - 0.3, LE('b2') + 0.6), still = ease(seg(t, WD('b2', 'and') - 0.2, WD('b2', 'and') + 0.4)) * (1 - ease(seg(t, LE('b2') + 0.4, P.heardT)));
  const rx = lerp(7, 0.9, rp), rz = lerp(24, 8.5, rp), bend = rp > 0 && rp < 1 ? (x, z, j) => { const dd = Math.hypot(x - rx, z - rz); return dd < 2.6 ? (1 - dd / 2.6) * (0.6 + Math.sin(t * 18 + j * 1.3 + x * 3) * 0.6) * (x > rx ? 1 : -1) : 0; } : null;
  llanos3(c, t, { hx: 2.5, hz: 60, bend, wind: (1 - 0.8 * tense * (1 - relax)) * (1 - 0.9 * still), people: () => {
    man3(c, hz[0], hz[2], Object.assign({}, pose, { fx: tense > 0.3 && relax < 0.7 ? 0.9 : front ? 0 : look }), Object.assign({}, HERO, { front: front && walk === 0, back: !front && t >= P.houseT, expr: tense > 0.3 && relax < 0.6 ? 'shock' : relax > 0.6 ? 'smile' : k < 2 ? 'sad' : 'serious', gaze: tense > 0.3 && relax < 0.7 ? [0.9, -0.1] : [look, 0] }), { y: up < 1 ? -0.42 * (1 - up) : 0 });
  } });
  notes3(c, t, P.whistleT, [9, 3.5, 62], [-0.9, 0.25, -2.0], 4.5, 0.9);
  vign(0.55 + 0.25 * tense);
  if (t > P.whistleT - 0.1 && t < LT('b4') + 1) { const a = ease(seg(t, P.whistleT, P.whistleT + 0.3)) * (1 - seg(t, LT('b4') + 0.5, LT('b4') + 1)); T('♪ do · re · mi · fa · sol · la · si ♪', 540, 330, 50, '#dfeaff', { a: a * 0.95, w: 800, glow: 'rgba(150,190,255,0.7)' }); }
}
function sPorch(t) {
  const P = P1, k = t - P.porchT, grab = ease(seg(t, P.grabT, P.grabT + 0.15)), walkIn = ease(seg(k, 0, 1.3));
  const c = C3([lerp(0.9, 0.6, seg(k, 0, 2.6)), 1.4, lerp(5.2, 5.7, seg(k, 0, 2.6))], [-1.0, 1.1, 9.0], 1150);
  const rock = Math.sin(t * 1.6) * 0.04 * (1 - grab);
  porch3(c, t, { people: () => {
    chair3(c, -1.45, 8.95, rock);
    man3(c, -1.45, 8.9, grab > 0 ? mixPose(P_ROCK, P_GRAB, grab) : P_ROCK, Object.assign({}, OLD, { expr: grab > 0.5 ? 'serious' : 'sad', gaze: [0.9, 0] }), { y: -0.02, hat: true, shadow: false });
    dog3(c, -2.25, 8.55, 'lie', t, -1, { y: 0.25 });
    const hx = lerp(3.4, -0.35, walkIn); man3(c, hx, 8.75, walkIn < 1 ? runCyc(k * 7, 0) : grab > 0 ? mixPose(P_STAND, P_TENSE, grab) : P_STAND, Object.assign({}, HERO, { dir: -1, expr: grab > 0.4 ? 'shock' : 'serious' }), { y: 0.25 });
  } });
  vign(0.6);
}
function sClose(t) {
  const P = P1, k = t - P.closeT, fl = t > P.behindT && t < P.behindT + 0.6 ? (Math.sin(t * 70) > 0 ? 0.35 : 1) : 1;
  const c = C3([-1.42 + 0.05 * k, 1.42, lerp(7.25, 7.5, seg(k, 0, 3))], [-1.42, 1.25, 8.9], 1150);
  porch3(c, t, { people: () => {
    chairW(c, -1.42, 9.02, 'z+', { bh: 1.55, w: 0.62, h: 0.47, col: '#3a2616' });
    man3(c, -1.42, 8.9, { tor: -90, head: 4, fx: 0, lL1: 112, lL2: 92, lR1: 68, lR2: 88, aL1: 110, aL2: 96, aR1: 70, aR2: 84 }, Object.assign({}, OLD, { front: true, expr: t > P.behindT - 0.1 ? 'shock' : 'grim', gaze: [0, 0] }), { y: -0.02, hat: true, shadow: false });
  } });
  const g = ctx.createRadialGradient(560, 760, 50, 540, 900, 1000); g.addColorStop(0, `rgba(255,170,80,${0.12 * fl})`); g.addColorStop(1, 'rgba(0,0,0,0.85)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = `rgba(0,0,0,${1 - fl})`; ctx.fillRect(0, 0, W, H);
}
function sFace(t) {
  const P = P1, k = t - P.faceT, turn = ease(seg(t, P.turnT, P.turnT + 0.6));
  const c = C3([0.05, 1.52, lerp(4.55, 4.8, seg(k, 0, 2.3))], [0, 1.47, 6.3], 1150);
  llanos3(c, t, { hx: 2.5, hz: 60, wind: 0.1, n: 1800, people: () => {
    man3(c, (t > WD('c4', 'breath') && t < P.turnT ? Math.sin(t * 60) * 0.008 : 0), 6.3, { tor: -90, head: 0, fx: lerp(0, 0.9, turn), aL1: 110, aL2: 96, aR1: 70, aR2: 84 }, Object.assign({}, HERO, { front: turn < 0.5, expr: 'shock', gaze: [lerp(0, 1, turn), 0] }));
  } });
  { const bt = WD('c4', 'breath'), u = seg(t, bt - 0.25, bt + 1.3); if (u > 0 && u < 1) { const q = P3(c, [0.32, 1.25, 6.45]); if (q) for (let i = 0; i < 4; i++) { const v = clamp(u * 1.4 - i * 0.12), r = 30 + v * 130; ctx.fillStyle = `rgba(200,225,255,${0.22 * Math.sin(v * Math.PI)})`; ctx.beginPath(); ctx.ellipse(q[0] + 120 - v * 140 + i * 18, q[1] - 30 - v * 60 + i * 10, r, r * 0.6, -0.3, 0, 7); ctx.fill(); } } }
  const sd = seg(k, 0.4, 1.4); if (sd > 0 && sd < 1) { ctx.fillStyle = '#bfe0ff'; ctx.beginPath(); ctx.ellipse(640, 700 + sd * 70, 9, 14, 0, 0, 7); ctx.fill(); }
  vign(0.8);
}
function sReveal(t) {
  const P = P1, k = t - P.revealT, tilt = ease(seg(k, 0.1, 2.0)), sh = Math.max(0, 1 - k / 0.4) * 0.03;
  const c = C3([0, 0.3, 4.4], [lerp(-0.5, 0.1, tilt), lerp(1.0, 2.55, tilt), 7.7], 1000, sh, t);
  llanos3(c, t, { hx: 2.5, hz: 60, wind: 0.3, people: () => {
    silbon3(c, 0.7, 7.8, t, { k: 1.15, flip: -1, eyes: k > 1.2 ? 0.5 * ease(seg(k, 1.2, 1.8)) : 0 });
    man3(c, -0.75, 7.6, { tor: -92, head: -24, fx: 0.8, aL1: 150, aL2: 110, aR1: 30, aR2: 70 }, Object.assign({}, HERO, { expr: 'shock', gaze: [0.7, -0.8] }));
  } });
  vign(0.85);
  const fl = Math.max(0, 1 - k / 0.18); if (fl > 0) { ctx.fillStyle = `rgba(255,255,255,${0.85 * fl})`; ctx.fillRect(0, 0, W, H); }
}

function sTitle(t) {
  const P = P1, k = t - P.titleT, fl = (Math.sin(k * 60) > 0.6 && k < 0.5) ? 0.4 : 1;
  ctx.fillStyle = '#030305'; ctx.fillRect(0, 0, W, H);
  fog(t, 700, 500, 0.18, 4, '120,20,20');
  const a = ease(seg(k, 0, 0.25)) * fl, s = 1.15 - 0.15 * ease(seg(k, 0, 1.6));
  ctx.save(); ctx.translate(540, 900); ctx.scale(s, s);
  T('NIGHTMARE', 0, -120, 150, '#d01818', { a, glow: 'rgba(255,0,0,0.6)', gb: 40, track: 8 });
  T('#1', 0, 30, 110, '#ffffff', { a });
  ctx.restore();
  const b = ease(seg(k, 0.35, 0.7)); T('EL SILBÓN', 540, 1130, 96, '#e9e2d0', { a: b * fl, track: 14, w: 800 }); T('THE WHISTLER', 540, 1230, 44, '#9a8f7a', { a: b, track: 16, w: 700 });
  // scratches
  const R = rng(Math.floor(k * 12)); ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 2; for (let i = 0; i < 6; i++) { const x = R() * W; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + R() * 20, H); ctx.stroke(); }
}
function sEnd(t) {
  const P = P1, k = t - P.endT;
  const c = C3([0, 1.3, -2 + 0.3 * k], [0, 2.0, 40], 1150);
  llanos3(c, t, { hx: 2.5, hz: 60, n: 4000, people: () => silbon3(c, -1.2, 22 - 0.9 * k, t, { sil: true, walk: 1 }) });
  ctx.fillStyle = 'rgba(3,3,6,0.55)'; ctx.fillRect(0, 0, W, H);
  const gl = Math.sin(k * 40) > 0.85 ? 6 : 0;
  T('PART 2', 540 + gl, 520, 190, '#d01818', { a: ease(seg(k, 0, 0.25)), glow: 'rgba(255,0,0,0.6)', gb: 40, track: 10 });
  T('FOLLOW SO YOU DON\'T MISS IT', 540, 700, 46, '#e9e2d0', { a: ease(seg(k, 0.4, 0.7)), track: 4, w: 800, stroke: '#05060a' });
  T('NIGHTMARE #1 · EL SILBÓN', 540, 1640, 38, '#b0a690', { a: ease(seg(k, 0.6, 0.9)), track: 8, w: 700, stroke: '#05060a' });
}
function vign(a) { const v = ctx.createRadialGradient(540, 960, 380, 540, 960, 1250); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, `rgba(0,0,0,${a})`); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H); }
function scene(t) {
  const P = P1;
  if (t < P.sleepT) sBedroom(t); else if (t < P.titleT) sSleep(t); else if (t < P.wakeT) sTitle(t); else if (t < P.porchT) sLlanos(t); else if (t < P.closeT) sPorch(t); else if (t < P.faceT) sClose(t); else if (t < P.revealT) sFace(t); else if (t < P.endT) sReveal(t); else sEnd(t);
}
const CAP_IDS = ['a1', 'a2', 'a3', 'b1', 'b2', 'b3', 'b4', 'c1', 'c2', 'c3', 'c4'];
function overlay(t) { if (t > P1.revealT && t < P1.endT) bossTag(t, P1.revealT + 1.5, 'EL SILBÓN', 'THE WHISTLER · VENEZUELA', 280);
  // series badge top-left in story scenes
  if (t > P1.wakeT && t < P1.revealT) { T('NIGHTMARE #1', 70, 110, 34, 'rgba(208,24,24,0.85)', { al: 'left', f: 'Anton', w: 400, track: 6 }); } }

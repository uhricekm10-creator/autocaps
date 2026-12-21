// ===== Fruit slop: Bananino Portierino (original characters) =====
const buf = document.createElement('canvas'); buf.width = W; buf.height = H; const bctx = buf.getContext('2d');
const buf2 = document.createElement('canvas'); buf2.width = W; buf2.height = H; const b2 = buf2.getContext('2d');
function blurAll(px, dim = 0) { bctx.filter = `blur(${px}px)`; bctx.clearRect(0, 0, W, H); bctx.drawImage(cv, 0, 0); bctx.filter = 'none'; ctx.drawImage(buf, 0, 0); if (dim) { ctx.fillStyle = `rgba(40,10,40,${dim})`; ctx.fillRect(0, 0, W, H); } }
function stamp(x, y, text, k, col = '#e23b2e', rot = -12, size = 64) {
  if (k <= 0) return; const s = 1 + 1.2 * (1 - eOut(k)); ctx.save(); ctx.globalAlpha = clamp(k * 2); ctx.translate(x, y); ctx.rotate(rot * D2R); ctx.scale(s, s);
  ctx.font = `italic 900 ${size}px Inter`; const w = ctx.measureText(text).width + 40, h = size * 1.3;
  ctx.fillStyle = 'rgba(255,255,255,0.9)'; rrect(-w / 2, -h / 2, w, h, 12); ctx.fill();
  ctx.strokeStyle = col; ctx.lineWidth = 9; rrect(-w / 2, -h / 2, w, h, 12); ctx.stroke();
  ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 4); ctx.restore();
}
const BOARDS = { boards: ['FRUTTA CUP', 'MANGIA!', 'SUCCO 100%'], crowd: 'it90', flags: ['ita'] };
const T = { s2: 1.8, s3: 3.3, s3b: 4.35, s4: 5.1, s4b: 6.0, s5: 6.9, s6: 8.0, s7: 9.6, end: 12.0 };
const CUTS = [T.s2, T.s3, T.s3b, T.s4, T.s4b, T.s5, T.s6, T.s7];
const BAN = { gloves: '#3ad16b', boots: '#1a1a1a', iris: ['#c8f7ff', '#1d7fd6'] };
const FRA = { lashes: true, lips: '#d0103a', bow: true, iris: ['#ffd1f0', '#c2187a'], boots: '#ff5fae' };
const ARA = { thickBrows: true, chain: true, band: '#1f5fd6', iris: ['#d6ffd0', '#2a8a3e'], boots: '#ffd84a' };
const P_CLAP = k => ({ aL: [150, lerp(-20, 10, k)], aR: [30, lerp(200, 170, k)], lL: [100, 92], lR: [80, 88] });
const P_FLEX = { aL: [180, -90], aR: [0, -90], lL: [104, 92], lR: [76, 88] };
const P_HUG = { aL: [160, 120], aR: [20, 60], lL: [98, 80], lR: [70, 110] };
const P_SHOCK = { aL: [-150, -120], aR: [-30, -60], lL: [104, 96], lR: [76, 84] };
const P_GKREADY = { aL: [160, -150], aR: [20, -30], lL: [115, 80], lR: [65, 100] };
const P_DIVE = { aL: [-170, -175], aR: [-150, -160], lL: [40, 30], lR: [20, 10] };
const P_KICK = { aL: [150, 120], aR: [20, -20], lL: [100, 95], lR: [20, -10] };
const P_SIP = { aL: [120, 100], aR: [60, -60], lL: [98, 92], lR: [82, 88] };
const P_NO = { aL: [120, 100], aR: [-20, -80], lL: [98, 92], lR: [82, 88] };
const P_KISS = { aL: [150, 120], aR: [-10, -140], lL: [98, 96], lR: [70, 100] };

function bg(t, cam, blur = 7, dim = 0.05) { const c = lookCam(...cam); naplesF(c, t, BOARDS, []); if (blur) blurAll(blur, dim); return c; }
function floatHearts(t, t0, n = 10, seed = 3) { const R = rng(seed); for (let i = 0; i < n; i++) { const x = 100 + R() * 880, sp = 120 + R() * 140, ph = R() * 3, y = 1250 - ((t - t0) * sp + ph * 200) % 1100; heart(x + 20 * Math.sin(t * 3 + i), y, 22 + R() * 22, R() < 0.5 ? '#ff2266' : '#ff6fb0', clamp((t - t0) * 3) * 0.9, Math.sin(t * 2 + i) * 0.3); } }
function sparkles(t, n = 14, seed = 9, area = [0, 0, W, 1150]) { const R = rng(seed); for (let i = 0; i < n; i++) { const x = area[0] + R() * area[2], y = area[1] + R() * area[3], ph = R() * 6, sp = 2 + R() * 3; const k = Math.max(0, Math.sin(t * sp + ph)); star4(x, y, 10 + 26 * k * k, k); } }
function rays(cx, cy, t, col = '255,220,140', a = 0.18) { ctx.save(); ctx.translate(cx, cy); ctx.rotate(t * 0.4); ctx.fillStyle = `rgba(${col},${a})`; for (let i = 0; i < 14; i++) { ctx.rotate(Math.PI / 7); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-70, -1400); ctx.lineTo(70, -1400); ctx.closePath(); ctx.fill(); } ctx.restore(); }
function shadow(x, y, w) { ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.ellipse(x, y, w, w * 0.16, 0, 0, 7); ctx.fill(); }
function brokenHeart(x, y, r, k) { if (k <= 0) return; const sp = 40 * eOut(k);
  ctx.save(); ctx.beginPath(); ctx.rect(x - 200, y - 200, 200 - 4, 400); ctx.clip(); heart(x - sp, y, r, '#e0103a', 1, -0.15 * k); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(x + 4, y - 200, 200, 400); ctx.clip(); heart(x + sp, y, r, '#e0103a', 1, 0.15 * k); ctx.restore();
  ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x, y - r * 0.5); ctx.lineTo(x - 12, y - r * 0.1); ctx.lineTo(x + 10, y + r * 0.2); ctx.lineTo(x - 4, y + r * 0.7); ctx.stroke(); }
function clockBox(x, y, txt, k) { if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k * 2); ctx.translate(x, y); ctx.scale(eBack(k), eBack(k)); ctx.fillStyle = '#0c0e14'; ctx.strokeStyle = INK; ctx.lineWidth = 8; rrect(-170, -60, 340, 120, 22); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#ff3b3b'; ctx.font = '800 84px "JetBrains Mono", monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, 0, 6); ctx.restore(); }
// a fruit placed in the 3D world (feet on the ground)
function fruit3(c, k, x, z, o, h = 2.3) { return { d: depth(c, [x, 1, z]), draw: () => { const g = P(c, [x, 0, z]); if (!g) return; const s = c.f / g[2] * h / 330; shadow(g[0], g[1], 90 * s); drawFruit(k, g[0], g[1] - (o.lift || 0) * s - 200 * s, s, o); } }; }

// ---------- S1: Bananino Portierino ----------
function shot1(t) {
  const u = ease(seg(t, 0, T.s2));
  bg(t, [44, 1.6, -5, 52.5, 1.4, 0, 900, H * 0.42], 6);
  rays(540, 760, t);
  const bounce = Math.abs(Math.sin(t * 7)) * 18, s = lerp(2.2, 2.45, u);
  shadow(540, 980, 170);
  drawFruit('banana', 560, 680 - bounce, s, Object.assign({}, BAN, { t, expr: 'happy', pose: P_CLAP(Math.abs(Math.sin(t * 7))), gaze: [0.3, 0] }));
  sparkles(t, 16, 4);
  tag(540, 230, 'IL PORTIERE', seg(t, 0.15, 0.35), '#3ad16b', '#fff', 70, -4);
}
// ---------- S2: Fragolina ----------
function shot2(t) {
  const u = ease(seg(t, T.s2, T.s3));
  bg(t, [30, 1.6, -8, 40, 4, 30, 900, H * 0.45], 8, 0.0);
  ctx.fillStyle = 'rgba(255,80,170,0.18)'; ctx.fillRect(0, 0, W, H);
  rays(540, 800, t, '255,180,230', 0.2);
  floatHearts(t, T.s2, 12, 5);
  const sway = Math.sin(t * 5) * 6;
  shadow(540, 990, 160);
  drawFruit('straw', 540, 680, lerp(2.3, 2.5, u), Object.assign({}, FRA, { t, rot: sway, expr: t < 2.6 ? 'love' : 'wink', pose: P_KISS, gaze: [0.5, -0.2] }));
  if (t > 2.6) heart(820 + (t - 2.6) * 300, 600 - (t - 2.6) * 200, 40 + (t - 2.6) * 30, '#ff2266', 1, 0.3);
  tag(540, 230, 'FRAGOLINA', seg(t, T.s2 + 0.05, T.s2 + 0.25), '#ff5fae', '#fff', 72, -4);
}
// ---------- S3: the betrayal with Arancione Bomberone ----------
function shot3(t) {
  const u = ease(seg(t, T.s3, T.s3b));
  bg(t, [30, 1.6, -8, 40, 4, 30, 900, H * 0.45], 8);
  ctx.fillStyle = 'rgba(255,140,40,0.15)'; ctx.fillRect(0, 0, W, H);
  rays(560, 800, -t, '255,200,120', 0.2);
  shadow(720, 995, 175); shadow(330, 985, 140);
  const flexK = Math.abs(Math.sin(t * 6));
  drawFruit('orange', 720, 720, lerp(2.15, 2.3, u), Object.assign({}, ARA, { t, expr: 'smug', pose: { aL: [180, lerp(-60, -100, flexK)], aR: [0, lerp(-120, -80, flexK)], lL: [104, 92], lR: [76, 88] }, gaze: [-0.5, 0] }));
  drawFruit('straw', 340, 730, 1.85, Object.assign({}, FRA, { t, expr: 'love', pose: P_HUG, rot: 8 + Math.sin(t * 4) * 3, gaze: [0.7, -0.3] }));
  heart(540, 380 + Math.sin(t * 5) * 10, 46, '#ff2266', seg(t, T.s3 + 0.1, T.s3 + 0.3));
  sparkles(t, 12, 7);
  tag(540, 230, 'ARANCIONE BOMBERONE', seg(t, 3.85, 4.05), '#ff8c12', '#fff', 64, -4);
}
// ---------- S3b: Bananino sees everything (dramatic triple zoom) ----------
function shot3b(t) {
  const step = t < 4.6 ? 0 : t < 4.85 ? 1 : 2, z = [1, 1.45, 2.05][step];
  bg(t, [44, 1.6, -5, 52.5, 1.4, 0, 900, H * 0.42], 9, 0.25);
  ctx.save(); ctx.translate(540, 720); ctx.scale(z, z); ctx.translate(-540, -720);
  ctx.fillStyle = `rgba(255,0,40,${0.08 + step * 0.08})`; ctx.fillRect(-500, -500, W + 1000, H + 1000);
  shadow(540, 980, 170);
  drawFruit('banana', 560 + (step ? Math.sin(t * 90) * 4 : 0), 690, 2.3, Object.assign({}, BAN, { t, expr: 'shock', pose: P_SHOCK }));
  ctx.restore();
  brokenHeart(540, 340, 70, seg(t, 4.85, 5.0));
  stamp(540, 1620, 'TRADIMENTO!', seg(t, 4.5, 4.62), '#e0103a', -6, 80);
}
// ---------- S4: penalty, last minute ----------
const PEN = 41.5, GL = 52.5;
function shot4(t) {
  const u = ease(seg(t, T.s4, T.s4b));
  const c = lookCam(lerp(37.0, 37.6, u), 1.5, -2.6, GL, 1.2, 0, 950, H * 0.46);
  const ex = [fruit3(c, 'orange', PEN - 0.2, -3.1, Object.assign({}, ARA, { t, expr: 'smug', pose: P_FLEX, gaze: [0.8, 0] })),
    fruit3(c, 'banana', GL - 0.4, 0, Object.assign({}, BAN, { t, expr: 'angry', pose: P_GKREADY }))];
  ex.push({ d: depth(c, [PEN, 0.2, 0]), draw: () => { const q = P(c, [PEN, 0.11, 0]); if (q) ballAt(q[0], q[1], c.f / q[2] * 0.11, 0); } });
  naplesF(c, t, BOARDS, ex);
  ctx.fillStyle = 'rgba(255,120,40,0.12)'; ctx.fillRect(0, 0, W, H);
  clockBox(540, 420, "90+5'", seg(t, 5.6, 5.8));
  tag(540, 230, 'RIGORE!', seg(t, T.s4 + 0.05, T.s4 + 0.2), '#e0103a', '#fff', 86, -4);
}
// ---------- S4b: Bananino on fire ----------
function shot4b(t) {
  const u = ease(seg(t, T.s4b, T.s5));
  bg(t, [44, 1.6, -5, 52.5, 1.4, 0, 900, H * 0.42], 9, 0.35);
  ctx.fillStyle = 'rgba(255,60,0,0.22)'; ctx.fillRect(0, 0, W, H);
  shadow(540, 990, 170);
  drawFruit('banana', 560 + Math.sin(t * 60) * 3, 680, lerp(2.4, 2.7, u), Object.assign({}, BAN, { t, expr: 'angry', pose: P_GKREADY, fire: true }));
  tag(540, 230, 'ULTIMO MINUTO', seg(t, 6.15, 6.35), '#ffd23f', INK, 66, -4);
}
// ---------- S5: the kick and the save (slow motion) ----------
const KT = 7.05, ST = 7.6;
function ballPos(t) { // world
  if (t < KT) return [PEN, 0.11, 0];
  if (t < ST) { const k = (t - KT) / (ST - KT); return [lerp(PEN, GL - 0.6, k), 0.11 + 1.3 * k + 0.4 * Math.sin(Math.PI * k), lerp(0, 1.9, k)]; }
  const k = (t - ST) / 0.55; return [lerp(GL - 0.6, PEN - 1.0, k), 1.41 + 1.2 * Math.sin(Math.PI * Math.min(1, k) * 0.9) - 0.5 * k, lerp(1.9, -0.4, k)];
}
function shot5(t) {
  const u = ease(seg(t, T.s5, T.s6));
  const c = lookCam(lerp(47.2, 47.8, u), 1.2, -3.4, 50.6, 1.25, 0.9, 950, H * 0.46);
  const dive = ease(seg(t, 7.2, ST)), kick = seg(t, 6.95, KT + 0.15);
  const ex = [fruit3(c, 'orange', PEN - 1.1, -0.5, Object.assign({}, ARA, { t, expr: t < ST ? 'smug' : 'shock', pose: kick < 1 ? mixFP(P_FLEX, P_KICK, kick) : P_KICK, flip: false })),
    fruit3(c, 'banana', GL - 0.4, lerp(0, 1.5, dive), Object.assign({}, BAN, { t, expr: t < ST ? 'angry' : 'happy', pose: mixFP(P_GKREADY, P_DIVE, dive), rot: -80 * dive, lift: 120 * Math.sin(Math.PI * Math.min(1, dive * 0.95)) + 40 * dive }))];
  const bp = ballPos(t);
  ex.push({ d: depth(c, bp), draw: () => { const q = P(c, bp); if (q) ballAt(q[0], q[1], c.f / q[2] * 0.11, t * 8); } });
  naplesF(c, t, BOARDS, ex);
  const q = P(c, [GL - 0.6, 1.41, 1.9]); const k = seg(t, ST, ST + 0.25);
  if (q && t >= ST && k < 1) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; ctx.strokeStyle = `rgba(255,240,150,${1 - k})`; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(q[0] + Math.cos(a) * 40, q[1] + Math.sin(a) * 40); ctx.lineTo(q[0] + Math.cos(a) * (60 + 200 * k), q[1] + Math.sin(a) * (60 + 200 * k)); ctx.stroke(); } ctx.restore(); star4(q[0], q[1], 120 * (1 - k), 1); }
  tag(540, 230, 'SLOW MOTION', seg(t, T.s5 + 0.05, T.s5 + 0.2), '#ffffff', INK, 52, -3);
  if (t > ST) tag(540, 360, 'PARATA!', seg(t, ST, ST + 0.15), '#3ad16b', '#fff', 80, -5);
}
function mixFP(a, b, k) { const o = {}; for (const key of ['aL', 'aR', 'lL', 'lR']) o[key] = [lerp(a[key][0], b[key][0], k), lerp(a[key][1], b[key][1], k)]; return o; }
// ---------- S6: SPREMUTA ----------
const HIT = 8.15;
function shot6(t) {
  bg(t, [34, 1.5, -6, 41, 1.6, 0, 900, H * 0.45], 7, 0.05);
  rays(540, 820, t * 2, '255,190,80', 0.22);
  const sq = seg(t, HIT, HIT + 0.2), morph = seg(t, 8.65, 8.95);
  if (t < HIT) { const k = seg(t, T.s6, HIT); ballAt(lerp(-80, 470, k), lerp(340, 560, k), lerp(60, 80, k), t * 12); }
  if (morph < 1) { ctx.save(); ctx.globalAlpha = 1 - morph; shadow(560, 980, 160);
    drawFruit('orange', 560, 690 + 60 * sq, 2.3, Object.assign({}, ARA, { t, expr: 'shock', pose: P_SHOCK, squash: 0.45 * sq })); ctx.restore(); }
  // juice burst
  if (t >= HIT) { const k = seg(t, HIT, HIT + 0.7), R = rng(11); for (let i = 0; i < 40; i++) { const a = R() * 6.28, sp = 300 + R() * 700, x = 560 + Math.cos(a) * sp * k, y = 690 + Math.sin(a) * sp * k + 900 * k * k, r = (8 + R() * 18) * (1 - k * 0.6);
      ctx.fillStyle = R() < 0.5 ? '#ffa31a' : '#ffcf4a'; ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.beginPath(); ctx.arc(x - r * 0.3, y - r * 0.3, r * 0.3, 0, 7); ctx.fill(); } }
  if (morph > 0) { const s = 2.6 * eBack(morph); juiceGlass(560, 680, s, 1, t); sparkles(t, 10, 13, [260, 500, 600, 700]); }
  if (t >= HIT) bigText(540, 330, 'SPREMUTA!', seg(t, HIT, HIT + 0.15), 150, '#ffb21a', -5);
}
// ---------- S7: Bananino enjoys his juice; Fragolina comes back ----------
function shot7(t) {
  const u = ease(seg(t, T.s7, T.end));
  bg(t, [44, 1.6, -5, 52.5, 1.4, 0, 900, H * 0.42], 7, 0.05);
  rays(560, 820, t, '255,230,150', 0.2);
  // Fragolina sliding in from the left, hopeful
  const fk = ease(seg(t, 10.0, 10.6));
  if (fk > 0) { shadow(lerp(-150, 240, fk), 990, 120); drawFruit('straw', lerp(-150, 240, fk), 760, 1.65, Object.assign({}, FRA, { t, expr: t < 11.0 ? 'love' : 'cry', pose: P_KISS, gaze: [0.8, -0.2] })); if (t < 11.0) heart(lerp(-150, 240, fk) + 120, 440 + Math.sin(t * 6) * 10, 30, '#ff2266', fk); }
  shadow(700, 995, 170);
  const turn = t > 10.85;
  drawFruit('banana', 720, 700, lerp(2.15, 2.3, u), Object.assign({}, BAN, { t, expr: 'cool', sip: !turn, flip: turn, pose: turn ? P_NO : P_SIP,
    hold: turn ? null : h => { ctx.save(); ctx.translate(h[1][0], h[1][1]); ctx.scale(1, 1); juiceGlass(10, 30, 0.75, lerp(1, 0.25, seg(t, T.s7, 10.8)), t); ctx.restore(); } }));
  sparkles(t, 10, 17);
  stamp(820, 440, 'NO.', seg(t, 10.9, 11.0), '#e0103a', 8, 90);
  bigText(540, 1640, 'PARTE 2?', seg(t, 11.15, 11.35), 130, '#ff5fae', -4);
}
const SHOTS = [shot1, shot2, shot3, shot3b, shot4, shot4b, shot5, shot6, shot7];

// ---------- post: bloom, colour grade, glitch cuts ----------
function slopFX(t) {
  bctx.filter = 'blur(16px) brightness(1.15) saturate(1.7)'; bctx.clearRect(0, 0, W, H); bctx.drawImage(cv, 0, 0); bctx.filter = 'none';
  ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = 0.38; ctx.drawImage(buf, 0, 0); ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'soft-light'; const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(255,80,200,0.55)'); g.addColorStop(0.5, 'rgba(255,200,80,0.25)'); g.addColorStop(1, 'rgba(120,60,255,0.45)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore();
  // RGB split for a few frames after each cut
  let tc = -9; for (const x of CUTS) if (t >= x) tc = x; const gk = 1 - seg(t, tc, tc + 0.12);
  if (gk > 0 && t >= tc) { const px = 18 * gk; b2.clearRect(0, 0, W, H); b2.drawImage(cv, 0, 0); b2.globalCompositeOperation = 'multiply'; b2.fillStyle = '#ff0000'; b2.fillRect(0, 0, W, H); b2.globalCompositeOperation = 'destination-in'; b2.drawImage(cv, 0, 0); b2.globalCompositeOperation = 'source-over';
    bctx.clearRect(0, 0, W, H); bctx.drawImage(cv, 0, 0); bctx.globalCompositeOperation = 'multiply'; bctx.fillStyle = '#00ffff'; bctx.fillRect(0, 0, W, H); bctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); ctx.drawImage(buf, -px * 0.5, 0); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.drawImage(buf2, px, 0); ctx.restore(); }
}
function renderAt(t) {
  ctx.save();
  let tc = -1; for (const x of CUTS) if (t >= x) tc = x;
  if (tc > 0) { const z = 1 + 0.1 * (1 - eOut(seg(t, tc, tc + 0.3))); ctx.translate(W / 2, H / 2); ctx.scale(z, z); ctx.translate(-W / 2, -H / 2); }
  const keys = [0, ...CUTS]; let i = 0; for (let k = 0; k < keys.length; k++) if (t >= keys[k]) i = k;
  SHOTS[i](t);
  ctx.restore();
  slopFX(t);
  vignette(0.35);
  for (const x of CUTS) flash(t, x, 0.1);
  captions(t);
}

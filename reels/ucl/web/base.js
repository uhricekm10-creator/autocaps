var REW = false;
// ===== Barcelona 3-0 Liverpool, Liverpool 4-0 Barcelona (2019) =====
const buf = document.createElement('canvas'); buf.width = W; buf.height = H; const bctx = buf.getContext('2d');
function blurAll(px, dim = 0, filt = '') { bctx.filter = `${filt} blur(${px}px)`; bctx.clearRect(0, 0, W, H); bctx.drawImage(cv, 0, 0); bctx.filter = 'none'; ctx.drawImage(buf, 0, 0); if (dim) { ctx.fillStyle = `rgba(8,14,40,${dim})`; ctx.fillRect(0, 0, W, H); } }
function filterAll(f) { bctx.filter = f; bctx.clearRect(0, 0, W, H); bctx.drawImage(cv, 0, 0); bctx.filter = 'none'; ctx.drawImage(buf, 0, 0); }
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
function fig(c, p, pose, look, scl = 1, shadow = 0.25) {
  return { d: depth(c, [p[0], 1, p[2]]), draw: () => {
    const q = P(c, [p[0], 0.74 * scl + p[1], p[2]]); if (!q) return; const sc = c.f / q[2] * MPX * scl;
    const g = P(c, [p[0], 0, p[2]]); if (g && shadow) { const a = clamp(1 - (p[1] + 0.2) / 2.5, 0.3, 1); ctx.fillStyle = `rgba(0,0,0,${shadow * a})`; ctx.beginPath(); ctx.ellipse(g[0], g[1], 70 * sc * (1.3 - 0.3 * a), 16 * sc, 0, 0, 7); ctx.fill(); }
    drawMan(q[0], q[1], sc, pose, look);
  } };
}
function ballItem(c, p, rot) { return { d: depth(c, p) - 0.15, draw: () => ball3(c, p, rot) }; }
const sp = (x, y, s) => ({ x, y, s }); // helper
function shadowAt(x, y, w) { ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.beginPath(); ctx.ellipse(x, y, w, w * 0.2, 0, 0, 7); ctx.fill(); }
// standing figure: hip so that feet land on y (feet ≈ 136 px below hip at scale 1)
function man(x, footY, s, pose, look) { drawMan(x, footY - 132 * s, s, pose, look); }
// ---------- poses ----------
const F_POINT = { tor: -90, head: -4, fx: 0.3, lL1: 100, lL2: 92, lR1: 80, lR2: 88, aL1: 110, aL2: 96, aR1: -20, aR2: -30 };
const F_HIPS = { tor: -90, head: -4, fx: 0, lL1: 100, lL2: 92, lR1: 80, lR2: 88, aL1: 140, aL2: 40, aR1: 40, aR2: 140 };
const F_SHRUG = { tor: -90, head: 6, fx: 0, lL1: 98, lL2: 92, lR1: 82, lR2: 88, aL1: 160, aL2: -150, aR1: 20, aR2: -30 };
const F_PRESENT = { tor: -90, head: 0, fx: 0.2, lL1: 98, lL2: 92, lR1: 82, lR2: 88, aL1: 104, aL2: 96, aR1: 10, aR2: -20 };
const F_CROSS = { tor: -90, head: 4, fx: 0.3, lL1: 98, lL2: 92, lR1: 82, lR2: 88, aL1: 50, aL2: -10, aR1: 130, aR2: 190 };
const F_SIT = { tor: -92, head: 6, fx: 0, lL1: 20, lL2: 95, lR1: 160, lR2: 85, aL1: 110, aL2: 60, aR1: 70, aR2: 120 };
const F_SIT_TENSE = { tor: -80, head: 12, fx: 0, lL1: 30, lL2: 100, lR1: 150, lR2: 80, aL1: 70, aL2: -60, aR1: 110, aR2: -120 };
const F_JUMP = { tor: -90, head: -10, fx: 0, lL1: 120, lL2: 70, lR1: 60, lR2: 110, aL1: -130, aL2: -115, aR1: -50, aR2: -65 };
const F_VARDY_CEL = { tor: -90, head: -12, fx: 0.2, lL1: 104, lL2: 90, lR1: 76, lR2: 90, aL1: 185, aL2: 185, aR1: -5, aR2: -5 };
const F_WORK = { tor: -82, head: 14, fx: 0.6, lL1: 96, lL2: 92, lR1: 84, lR2: 88, aL1: 40, aL2: 10, aR1: 30, aR2: 0 };
const F_LIFT = { tor: -90, head: -12, fx: 0, lL1: 100, lL2: 92, lR1: 80, lR2: 88, aL1: -110, aL2: -80, aR1: -70, aR2: -100 };
const F_DIVE = { tor: 0, arch: 6, head: -10, fx: 0.7, lL1: 170, lL2: 175, lR1: 160, lR2: 170, aL1: -10, aL2: -5, aR1: -20, aR2: -15 };
const F_HEADER = { tor: -70, arch: -6, head: -30, fx: 0.7, lL1: 120, lL2: 70, lR1: 70, lR2: 120, aL1: 160, aL2: 120, aR1: 20, aR2: 60 };
const F_TACKLE = { tor: -40, head: -10, fx: 0.7, lL1: 170, lL2: 175, lR1: 100, lR2: 70, aL1: 130, aL2: 160, aR1: 40, aR2: 10 };
const F_FALL = { tor: -10, head: -30, fx: 0.6, lL1: 160, lL2: 175, lR1: 140, lR2: 160, aL1: -60, aL2: -30, aR1: -120, aR2: -150 };
const F_EAT = { tor: -90, head: 6, fx: 0.4, lL1: 98, lL2: 92, lR1: 82, lR2: 88, aL1: 104, aL2: 96, aR1: -60, aR2: 200 };
const F_HOLD_OUT = { tor: -90, head: 2, fx: 0.4, lL1: 98, lL2: 92, lR1: 82, lR2: 88, aL1: 104, aL2: 96, aR1: -10, aR2: -10 };
// ---------- textures ----------
function noiseRect(x, y, w, h, seed, n, col, sz = 3) { const R = rng(seed); ctx.fillStyle = col; for (let i = 0; i < n; i++) ctx.fillRect(x + R() * w, y + R() * h, sz * (0.5 + R()), sz * (0.5 + R())); }
function wallpaper(x, y, w, h, base, line, motif, seed = 3) {
  ctx.fillStyle = base; ctx.fillRect(x, y, w, h);
  ctx.fillStyle = line; for (let xx = x; xx < x + w; xx += 54) ctx.fillRect(xx, y, 10, h);
  ctx.fillStyle = motif; for (let yy = y + 30, r = 0; yy < y + h; yy += 70, r++) for (let xx = x + 27 + (r % 2) * 27; xx < x + w; xx += 54) { ctx.beginPath(); ctx.moveTo(xx, yy - 12); ctx.lineTo(xx + 8, yy); ctx.lineTo(xx, yy + 12); ctx.lineTo(xx - 8, yy); ctx.closePath(); ctx.fill(); }
  noiseRect(x, y, w, h, seed, 900, 'rgba(0,0,0,0.05)', 3);
}
function brickWall(x, y, w, h, base = '#8a4a36', seed = 4) {
  ctx.fillStyle = '#5a3326'; ctx.fillRect(x, y, w, h); const R = rng(seed);
  for (let yy = y, r = 0; yy < y + h; yy += 36, r++) for (let xx = x - (r % 2) * 40; xx < x + w; xx += 80) { ctx.fillStyle = shade(base, 0.82 + R() * 0.3); ctx.fillRect(xx + 3, yy + 3, 74, 30); }
  noiseRect(x, y, w, h, seed + 1, 1400, 'rgba(0,0,0,0.08)', 3);
}
function woodFloor(y0, y1, base = '#8a5a34', seed = 5) {
  const R = rng(seed); ctx.fillStyle = shade(base, 0.7); ctx.fillRect(0, y0, W, y1 - y0);
  for (let y = y0, r = 0; y < y1; r++) { const h = 26 + r * 9; for (let x = -((r * 137) % 300); x < W; x += 300) { ctx.fillStyle = shade(base, 0.85 + R() * 0.3); ctx.fillRect(x + 2, y + 2, 296, h - 3); ctx.strokeStyle = 'rgba(60,30,10,0.18)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x + 20, y + h * 0.4); ctx.quadraticCurveTo(x + 150, y + h * (0.2 + R() * 0.5), x + 280, y + h * 0.5); ctx.stroke(); } y += h; }
}
function tiles(x, y, w, h, a, b, sz = 60) { for (let yy = y, r = 0; yy < y + h; yy += sz, r++) for (let xx = x, cI = r; xx < x + w; xx += sz, cI++) { ctx.fillStyle = cI % 2 ? a : b; ctx.fillRect(xx, yy, sz, sz); } ctx.strokeStyle = 'rgba(0,0,0,0.12)'; ctx.lineWidth = 2; for (let xx = x; xx < x + w; xx += sz) { ctx.beginPath(); ctx.moveTo(xx, y); ctx.lineTo(xx, y + h); ctx.stroke(); } for (let yy = y; yy < y + h; yy += sz) { ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x + w, yy); ctx.stroke(); } }
// ---------- props ----------
function pizza(x, y, r, rot = 0, bites = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.fillStyle = '#d99a4e'; ctx.strokeStyle = INK; ctx.lineWidth = Math.max(3, r * 0.06); ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#e0452f'; ctx.beginPath(); ctx.arc(0, 0, r * 0.84, 0, 7); ctx.fill();
  ctx.fillStyle = '#ffd77a'; const R = rng(11); for (let i = 0; i < 9; i++) { const a = R() * 6.28, d = R() * r * 0.6; ctx.beginPath(); ctx.ellipse(Math.cos(a) * d, Math.sin(a) * d, r * 0.22, r * 0.15, a, 0, 7); ctx.fill(); }
  ctx.fillStyle = '#a3241c'; for (let i = 0; i < 7; i++) { const a = i * 0.9 + 0.3, d = r * (0.3 + (i % 3) * 0.17); ctx.beginPath(); ctx.arc(Math.cos(a) * d, Math.sin(a) * d, r * 0.1, 0, 7); ctx.fill(); }
  ctx.fillStyle = '#2f8a3e'; for (let i = 0; i < 4; i++) { const a = i * 1.6 + 1, d = r * 0.45; ctx.beginPath(); ctx.ellipse(Math.cos(a) * d, Math.sin(a) * d, r * 0.09, r * 0.05, a, 0, 7); ctx.fill(); }
  ctx.strokeStyle = 'rgba(80,30,10,0.5)'; ctx.lineWidth = Math.max(2, r * 0.03); for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-Math.cos(i * Math.PI / 4) * r * 0.95, -Math.sin(i * Math.PI / 4) * r * 0.95); ctx.lineTo(Math.cos(i * Math.PI / 4) * r * 0.95, Math.sin(i * Math.PI / 4) * r * 0.95); ctx.stroke(); }
  ctx.restore();
}
function trophy(x, y, s, glint = 0) { // Premier League-style trophy: silver body, gold crown
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.lineJoin = 'round';
  const silver = ctx.createLinearGradient(-60, 0, 60, 0); silver.addColorStop(0, '#9aa3ad'); silver.addColorStop(0.35, '#f4f6f8'); silver.addColorStop(0.6, '#c5ccd4'); silver.addColorStop(1, '#7f8892');
  const gold = ctx.createLinearGradient(-50, 0, 50, 0); gold.addColorStop(0, '#b07d18'); gold.addColorStop(0.4, '#ffe27a'); gold.addColorStop(1, '#a8740f');
  // base plinth
  ctx.fillStyle = '#2b2f3a'; ctx.beginPath(); ctx.moveTo(-58, 0); ctx.lineTo(58, 0); ctx.lineTo(50, -40); ctx.lineTo(-50, -40); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = silver; ctx.fillRect(-50, -52, 100, 12); ctx.strokeRect(-50, -52, 100, 12);
  // stem
  ctx.beginPath(); ctx.moveTo(-22, -52); ctx.quadraticCurveTo(-10, -80, -16, -110); ctx.lineTo(16, -110); ctx.quadraticCurveTo(10, -80, 22, -52); ctx.closePath(); ctx.fill(); ctx.stroke();
  // cup body
  ctx.beginPath(); ctx.moveTo(-60, -200); ctx.quadraticCurveTo(-62, -120, -16, -110); ctx.lineTo(16, -110); ctx.quadraticCurveTo(62, -120, 60, -200); ctx.closePath(); ctx.fill(); ctx.stroke();
  // lion-head handles (stylised)
  for (const sx of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sx * 58, -190); ctx.bezierCurveTo(sx * 100, -195, sx * 100, -135, sx * 44, -132); ctx.lineWidth = 9; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 5; ctx.strokeStyle = '#d7dde3'; ctx.stroke(); ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.fillStyle = gold; ctx.beginPath(); ctx.arc(sx * 84, -162, 10, 0, 7); ctx.fill(); ctx.stroke(); }
  // gold crown on top
  ctx.fillStyle = gold; ctx.beginPath(); ctx.moveTo(-48, -200); ctx.lineTo(48, -200); ctx.lineTo(44, -222); ctx.lineTo(-44, -222); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-44, -222); for (let i = 0; i <= 6; i++) { const xx = -44 + i * 88 / 6; ctx.lineTo(xx - 6, -222); ctx.lineTo(xx, -262 + (i % 2) * 14); ctx.lineTo(xx + 6, -222); } ctx.lineTo(44, -222); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#d8202f'; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(-33 + i * 22, -211, 4.5, 0, 7); ctx.fill(); }
  ctx.fillStyle = gold; ctx.beginPath(); ctx.arc(0, -276, 12, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.fillRect(-36, -192, 9, 70);
  if (glint > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = glint; ctx.translate(30, -230); ctx.rotate(glint * 2); ctx.fillStyle = '#fff'; ctx.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, r = i % 2 ? 8 : 38; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } ctx.closePath(); ctx.fill(); ctx.restore(); }
  ctx.restore();
}
function santaHat(x, y, s, rot = -0.3) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.fillStyle = '#d8202f'; ctx.beginPath(); ctx.moveTo(-58, 0); ctx.quadraticCurveTo(-20, -110, 70, -70); ctx.quadraticCurveTo(20, -60, 58, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#fff'; rrect(-66, -14, 132, 28, 14); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(74, -70, 15, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); }
function snow(t, seed = 2, n = 90) { const R = rng(seed); ctx.fillStyle = 'rgba(255,255,255,0.85)'; for (let i = 0; i < n; i++) { const x = (R() * W + Math.sin(t * 1.3 + i) * 30) % W, y = (R() * H + t * (80 + R() * 90)) % H, r = 3 + R() * 6; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); } }
function blueConfetti(t, t0, seed = 7, n = 110) { const k = t - t0; if (k < 0) return; const R = rng(seed); const cols = ['#1747a6', '#ffffff', '#ffd23f', '#3a7ee8', '#ffffff']; for (let i = 0; i < n; i++) { const x = R() * W, vy = 300 + R() * 380, y = -40 + vy * k - 500 * R(), r = t * (2 + R() * 4) + R() * 6; if (y > H + 40 || y < -60) continue; ctx.save(); ctx.translate(x + Math.sin(t * 3 + i) * 34, y); ctx.rotate(r); ctx.fillStyle = cols[i % cols.length]; ctx.fillRect(-11, -6, 22, 12 * Math.abs(Math.cos(r))); ctx.restore(); } }
// ---------- stadiums (illustrative, night) ----------
CROWD_PAL.bar = ['#a50044', '#1d3f9a', '#ffffff', '#f2c230', '#a50044', '#1d3f9a', '#e8e2d0', '#1d3f9a', '#a50044', '#ffffff'];
CROWD_PAL.liv = ['#c8102e', '#c8102e', '#ffffff', '#c8102e', '#e8e2d0', '#c8102e', '#f2c230', '#c8102e', '#ffffff', '#1d6b4a'];
CROWD_PAL.mad = ['#c8102e', '#ffffff', '#c8102e', '#1b2347', '#ffffff', '#c8102e', '#e8e2d0', '#c8102e', '#f4f4f4', '#c8102e'];
function stadF(c, t, SEGS, opt, extra = []) {
  nightSkyF(c);
  drawStands(c, t, SEGS, opt);
  ctx.fillStyle = 'rgba(8,10,26,0.16)'; ctx.fillRect(0, 0, W, H);   // push the crowd back so players read clearly
  outerApron(c, opt.ax || PL + 8, opt.az || PW + 7, opt.apron || '#2d5f33');
  pitchGround(c, true);
  grassLight(c);
  const items = [...adBoards(c, Object.assign({ bo: 3, boe: 4 }, opt)), ...goal3(c, -1), ...goal3(c, 1), ...extra];
  items.sort((a, b) => b.d - a.d);
  for (const it of items) if (it.d > NEAR) it.draw();
}
const campF = (c, t, opt = {}, ex = []) => stadF(c, t, CAMP_S, Object.assign({ crowd: 'bar', flashes: true, scarf: '#a50044', ax: PL + 14, az: PW + 11, apron: '#3a6b3a', boards: ['CAMP NOU', 'SEMI-FINAL', 'BARÇA', '2019'] }, opt), ex);
const anfF = (c, t, opt = {}, ex = []) => stadF(c, t, ANF_S, Object.assign({ crowd: 'liv', flashes: true, scarf: '#c8102e', ax: PL + 6, az: PW + 5, boards: ['ANFIELD', 'SEMI-FINAL', 'YNWA', '2019'] }, opt), ex);
// TV-style score bug
function scoreBug(t, k, a, sa, sb, b, min, agg) {
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k * 2); ctx.translate(-30 * (1 - eOut(k)), 0);
  ctx.font = '900 40px Inter'; ctx.textBaseline = 'middle'; const x = 40, y = 70, h = 64;
  const tA = ctx.measureText(a).width, tS = ctx.measureText(`${sa}–${sb}`).width, tB = ctx.measureText(b).width, tM = ctx.measureText(min).width;
  const w = 28 + tA + 26 + tS + 26 + tB + 30 + tM + 26;
  ctx.fillStyle = 'rgba(10,14,30,0.92)'; ctx.strokeStyle = INK; ctx.lineWidth = 5; rrect(x, y, w, h, 12); ctx.fill(); ctx.stroke();
  let xx = x + 18; ctx.fillStyle = '#fff'; ctx.textAlign = 'left'; ctx.fillText(a, xx, y + h / 2 + 2); xx += tA + 16;
  ctx.fillStyle = '#ffd23f'; rrect(xx - 4, y + 8, tS + 16, h - 16, 8); ctx.fill(); ctx.fillStyle = INK; ctx.fillText(`${sa}–${sb}`, xx + 4, y + h / 2 + 2); xx += tS + 26;
  ctx.fillStyle = '#fff'; ctx.fillText(b, xx, y + h / 2 + 2); xx += tB + 30; ctx.fillStyle = '#9fd0ff'; ctx.fillText(min, xx, y + h / 2 + 2);
  if (agg) { ctx.font = '900 30px Inter'; const ta = ctx.measureText(agg).width; ctx.fillStyle = '#c8102e'; rrect(x, y + h + 8, ta + 32, 46, 10); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.fillText(agg, x + 16, y + h + 32); }
  ctx.restore();
}
// generic goal scene. sg = which goal (+1 / -1)
function sideDir(c, x, z) { const a = P(c, [x, 1, z]), b = P(c, [x + 1, 1, z]); return a && b && b[0] > a[0] ? 1 : -1; }
function goalScene(t, o) {
  const sg = o.sg, gx = sg * PL;
  const c = o.cam;
  const ex = [];
  const k = o.kickT, sp = o.scorer.p; // [x, z]
  const kind = o.kind || 'shot';
  const runIn = seg(t, o.t0, k);
  const sx = lerp(sp[0] - sg * (o.run ?? 2.5), sp[0], runIn), sz = sp[1];
  const dS = sideDir(c, sx, sz) * sg; // screen dir for facing the goal
  let pose, hy = 0;
  if (t < k - 0.25) pose = runPose(t * 11, -80);
  else if (t < k + 0.15) pose = kind === 'header' ? F_HEADER : kind === 'slide' ? F_TACKLE : F_KICK_WIND;
  else pose = mixPose(kind === 'header' ? F_HEADER : F_PASS_BACK, F_ARMS_UP, seg(t, k + 0.45, k + 0.75));
  if (kind === 'header') hy = Math.sin(clamp((t - k + 0.3) / 0.6) * Math.PI) * 0.6;
  if (kind === 'slide') hy = -0.35 * seg(t, k - 0.2, k);
  ex.push(fig(c, [sx, hy, sz], pose, Object.assign({}, o.scorer.look, { dir: dS, expr: t > k + 0.3 ? 'joy' : 'focus' }), 1.1));
  // keeper
  const kd = seg(t, k + 0.12, k + 0.5), tz = o.target[1];
  const kz = lerp(o.kz ?? 0.3, tz * 0.8, eOut(kd));
  ex.push(fig(c, [gx - sg * 0.6, Math.sin(kd * Math.PI) * 0.4 - 0.35 * seg(t, k + 0.5, k + 0.8), kz], kd > 0 ? mixPose(F_GK_READY, F_DIVE, eOut(kd)) : F_GK_READY, Object.assign({}, o.keeper, { dir: sideDir(c, gx, kz) * Math.sign(tz - (o.kz ?? 0.3) || 1), expr: t > k + 0.5 ? 'shock' : 'focus' }), 1.1));
  for (const [dx, dz, look, i] of (o.defs || [])) ex.push(fig(c, [dx + sg * 0.8 * seg(t, o.t0, k + 0.3), 0, dz], t < k ? runPose(t * 10 + i, -80) : mixPose(F_STAND, F_SHRUG, seg(t, k + 0.4, k + 0.8)), Object.assign({}, look, { dir: sideDir(c, dx, dz) * sg, expr: t > k + 0.4 ? 'shock' : 'focus' }), 1.05));
  // ball
  const contact = kind === 'header' ? [sp[0] + sg * 0.15, 0.74 * 1.1 + 0.6 + 0.75, sz] : [sp[0] + sg * 0.55, 0.17, sz];
  let bp;
  if (t < k) { const u = seg(t, o.bt0 ?? o.t0, k); const f = o.ballFrom; bp = [lerp(f[0], contact[0], u), lerp(f[1], contact[1], u) + (o.arc ?? 0) * 4 * u * (1 - u), lerp(f[2], contact[2], u)]; }
  else { const u = seg(t, k, k + (o.flight ?? 0.32)); const tg = [gx + sg * 0.6, o.target[0], tz]; bp = [lerp(contact[0], tg[0], u), lerp(contact[1], tg[1], u) + (o.lift ?? 0) * 4 * u * (1 - u), lerp(contact[2], tg[2], u)]; if (u >= 1) { const d = t - k - (o.flight ?? 0.32); bp = [tg[0] + sg * Math.min(0.9, d * 2), Math.max(0.17, tg[1] - 4.9 * d * d), tg[2]]; } }
  ex.push(ballItem(c, bp, t * 9));
  o.stad(c, t, { cheer: o.cheerAt != null && t > o.cheerAt }, ex);
  return { c, bp };
}
// ---------- the 79th-minute corner (hook + S11-S13) ----------
const CK = [PL - 0.3, -PW + 0.3];               // corner spot (Kop end, +x)
const ORP = [PL - 6.6, -2.6];                    // Origi, unmarked
const BAR_WALK = [[PL - 8, -1, 0], [PL - 10, -6, 1], [PL - 12.5, -3, 2], [PL - 9, 1.5, 3], [PL - 14, -8, 4], [PL - 11.5, -9.5, 0]];
function cornerFigs(c, t, kickT, ex, opt = {}) {
  // Trent at the flag
  const run = seg(t, kickT - 0.5, kickT);
  const tp = t < kickT - 0.5 ? F_STAND : t < kickT ? mixPose(runPose(t * 12, -80), F_KICK_WIND, run) : mixPose(F_PASS_BACK, F_STAND, seg(t, kickT + 0.3, kickT + 0.8));
  ex.push(fig(c, [CK[0] - 0.9 + 0.5 * run, 0, CK[1] - 0.9 + 0.5 * run], tp, LIVP(TRENT, 'liv', { dir: sideDir(c, CK[0], CK[1]) * 1, expr: 'focus' }), 1.05));
  // Barcelona players walking away, not looking
  BAR_WALK.forEach(([x, z, i], j) => { const w = opt.frozen ? 0 : (t - (opt.walk0 ?? 0)) * 0.45; const xx = x - w * 0.8, zz = z + Math.sin(j) * 0.1 * w;
    const look = Object.assign(BARA(j), { dir: sideDir(c, xx, zz) * -1, expr: t > kickT + 0.5 ? 'shock' : 'think', gaze: [-0.6, 0] });
    if (j === 0) Object.assign(look, MESSI, { num: 10, hairCol: MESSI.hairCol });
    ex.push(fig(c, [xx, 0, zz], t > kickT + 0.5 ? mixPose(F_STAND, F_SHRUG, seg(t, kickT + 0.5, kickT + 0.9)) : runPose(t * 4 + j, -86), look, 1.05)); });
  return [CK[0] - 0.4, 0.17, CK[1] - 0.4];
}
function cornerBall(t, kickT) { const a = [CK[0] - 0.4, 0.17, CK[1] - 0.4], b = [ORP[0] + 0.5, 0.17, ORP[1]]; const u = seg(t, kickT, kickT + 0.75); return t < kickT ? a : [lerp(a[0], b[0], u), 0.17 + 0.6 * Math.sin(u * Math.PI), lerp(a[2], b[2], u)]; }
function shotHook(t) {
  const c = lookCam(PL - 17, 15, 8, PL - 6, 0, -9, 1150, H * 0.38);
  const ex = []; cornerFigs(c, 0, 99, ex, { frozen: true });
  ex.push(fig(c, [ORP[0], 0, ORP[1]], F_GK_READY, LIVP(ORIGI, 'liv', { dir: sideDir(c, ORP[0], ORP[1]) * -1, expr: 'focus' }), 1.05));
  ex.push(fig(c, [PL - 0.6, 0, 0.8], F_GK_READY, Object.assign(LIVP(TERST, 'gkbar'), { dir: sideDir(c, PL, 0) * -1, expr: 'think' }), 1.05));
  ex.push(ballItem(c, cornerBall(0, 99), 0));
  ctx.save(); const z = 1 + 0.05 * t; ctx.translate(540, 760); ctx.scale(z, z); ctx.translate(-540, -760);
  anfF(c, t, {}, ex);
  ctx.restore();
  ctx.fillStyle = 'rgba(10,14,30,0.25)'; ctx.fillRect(0, 0, W, H);
  // labels
  const lab = (p, txt, k, col) => { const q = P(c, p); if (!q) return; const x = 540 + (q[0] - 540) * (1 + 0.05 * t), y = 760 + (q[1] - 760) * (1 + 0.05 * t); nameTag(x, y, txt, k, col, col === '#ffffff' ? INK : '#fff', 30); };
  const nl = typeof REW !== 'undefined' && REW ? 0 : 1; const k1 = nl * seg(t, 1.0, 1.2), k2 = nl * seg(t, 1.7, 1.9), k3 = nl * seg(t, 2.4, 2.6);
  lab([BAR_WALK[0][0], 2.45, BAR_WALK[0][1]], 'NOT LOOKING', k1, '#e23b2e'); lab([BAR_WALK[2][0], 2.45, BAR_WALK[2][1]], 'NOT LOOKING', k1, '#e23b2e');
  lab([ORP[0], 2.45, ORP[1]], 'UNMARKED', k2, '#2fa36b'); lab([CK[0] - 0.9, 2.45, CK[1] - 0.9], 'TRENT', k3, '#ffffff');
  tag(540, 1580, "79'", seg(t, 0.25, 0.45), '#ffd23f', INK, 90, -4);
  if (t > 3.6) { const rw = seg(t, 3.6, T.s1b + 1.75); filterAll(`grayscale(${rw}) contrast(${1 + rw * 0.3})`); }
}
function shotRewind(t) {
  REW = true; shotHook(Math.max(0, 3.6 - (t - T.s1b) * 3.5)); REW = false;
  const rw = 1; filterAll('grayscale(1) contrast(1.25)');
  ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.12)'; for (let y = (t * 2400) % 60; y < H; y += 60) ctx.fillRect(0, y, W, 6);
  ctx.translate(540, 760); ctx.fillStyle = '#fff'; ctx.strokeStyle = INK; ctx.lineWidth = 10; ctx.lineJoin = 'round'; for (const dx of [-70, 50]) { ctx.beginPath(); ctx.moveTo(dx + 60, -70); ctx.lineTo(dx - 60, 0); ctx.lineTo(dx + 60, 70); ctx.closePath(); ctx.stroke(); ctx.fill(); } ctx.restore();
  tag(540, 950, 'BACK TO THE 1ST LEG', seg(t, T.s1b + 0.1, T.s1b + 0.3), '#ffd23f', INK, 64, -3);
}
// ---------- S2: Camp Nou, semi-final ----------
function teamBox(x, y, w, h, name, cols, stripes) { ctx.save(); ctx.fillStyle = cols[0]; ctx.strokeStyle = INK; ctx.lineWidth = 7; rrect(x - w / 2, y - h / 2, w, h, 18); ctx.fill(); ctx.save(); ctx.clip(); if (stripes) { ctx.fillStyle = cols[1]; for (let i = -3; i < 4; i += 2) ctx.fillRect(x + i * w / 7 - w / 14, y - h / 2, w / 7, h); } ctx.restore(); rrect(x - w / 2, y - h / 2, w, h, 18); ctx.stroke();
  ctx.font = 'italic 900 50px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.strokeStyle = INK; ctx.lineWidth = 10; ctx.strokeText(name, x, y + h / 2 + 50); ctx.fillStyle = '#fff'; ctx.fillText(name, x, y + h / 2 + 50); ctx.restore(); }
function shot2(t) {
  const t0 = T.s2, u = ease(seg(t, t0, T.s3));
  const a = lerp(-0.5, 0.15, u), c = lookCam(Math.sin(a) * 20, 22, -38, 0, 22, 45, 1000, H * 0.3);
  // teams lining up
  const ex = []; for (let i = 0; i < 11; i++) { ex.push(fig(c, [-8 + i * 1.5, 0, -1.2], F_STAND, BARH(i), 1)); ex.push(fig(c, [-8 + i * 1.5, 0, 1.2], F_STAND, i === 0 ? LIVP(ALISSON, 'gkpink') : LIVG(i), 1)); }
  campF(c, t, {}, ex);
  tag(540, 140, 'MAY 1, 2019', seg(t, t0 + 0.05, t0 + 0.25), '#ffd23f', INK, 60, -3);
  tag(540, 260, 'CHAMPIONS LEAGUE SEMI-FINAL', seg(t, 6.95, 7.15), '#ffffff', INK, 44, 2);
  const k = eBack(seg(t, 8.9, 9.15)); if (k > 0) { ctx.save(); ctx.translate(540, 1600); ctx.scale(k, k); ctx.translate(-540, -1600);
    teamBox(290, 1560, 230, 190, 'BARCELONA', ['#a50044', '#1d3f9a'], true); teamBox(790, 1560, 230, 190, 'LIVERPOOL', ['#c8102e', '#c8102e'], false);
    bigText(540, 1570, 'VS', 1, 90, '#ffd23f', -4); ctx.restore(); }
  tag(540, 1830, 'CAMP NOU · 1ST LEG', seg(t, 9.7, 9.9), '#ffffff', INK, 40, -2);
}
// ---------- S3: Suárez vs his old club ----------
function shot3(t) {
  const t0 = T.s3;
  const c = lookCam(PL - 14, 7, -18, PL - 3, 0.4, -1.2, 1550, H * 0.4);
  goalScene(t, { t0, sg: 1, cam: c, kickT: 11.75, kind: 'slide', scorer: { p: [PL - 5.5, -2.2], look: LIVP(SUAREZ, 'barh') }, run: 3, ballFrom: [PL - 13, 0.17, 7], bt0: t0, arc: 0.5, target: [0.4, 1.6], flight: 0.3,
    keeper: LIVP(ALISSON, 'gkpink'), kz: -0.4, defs: [[PL - 5.2, -0.4, LIVG(1), 1], [PL - 6.5, 2.5, LIVG(2), 2]], stad: campF, cheerAt: 12.1 });
  scoreBug(t, seg(t, t0, t0 + 0.2), 'BAR', t > 12.1 ? 1 : 0, 0, 'LIV', "26'");
  tag(540, 1580, 'LUIS SUÁREZ', seg(t, t0 + 0.15, t0 + 0.35), '#ffd23f', INK, 70, -3);
  tag(540, 1710, 'EX-LIVERPOOL', seg(t, 12.2, 12.4), '#c8102e', '#fff', 46, 2);
  stamp(540, 300, 'GOAL!', seg(t, 12.1, 12.25), '#e23b2e', -8, 96);
}
// ---------- S4: Messi x2 – the 600th ----------
function shot4(t) {
  if (t < T.s4b) {
    const t0 = T.s4, c = lookCam(PL - 13, 7, 11, PL - 2.5, 0.4, 0, 1450, H * 0.4);
    goalScene(t, { t0, sg: 1, cam: c, kickT: 14.5, scorer: { p: [PL - 4, 0.8], look: LIVP(MESSI, 'barh') }, run: 2, ballFrom: [PL - 0.3, 2.4, 0.6], bt0: 14.05, arc: 0.2, target: [0.5, -1.2], flight: 0.25,
      keeper: LIVP(ALISSON, 'gkpink'), kz: 1.6, defs: [[PL - 7, -3, LIVG(3), 3]], stad: campF, cheerAt: 14.8 });
    scoreBug(t, 1, 'BAR', t > 14.8 ? 2 : 1, 0, 'LIV', "75'");
    tag(540, 1580, 'LIONEL MESSI', seg(t, t0 + 0.15, t0 + 0.35), '#ffd23f', INK, 70, -3);
    stamp(540, 300, '2–0', seg(t, 14.8, 14.95), '#e23b2e', -8, 96);
    return;
  }
  // free kick: camera behind Messi
  const t0 = T.s4b, kick = 16.25, u = seg(t, kick, kick + 0.95);
  const mx = PL - 27.5, mz = 3.5;
  const c = lookCam(mx - 10, 7.5, mz + 4, PL - 6, 0.5, -1.5, 1250, H * 0.3);
  const ex = [];
  const run = seg(t, kick - 0.6, kick);
  const mp = t < kick - 0.6 ? F_STAND : t < kick ? mixPose(runPose(t * 10, -80), F_KICK_WIND, run) : mixPose(F_PASS_BACK, F_VARDY_CEL, seg(t, kick + 1.0, kick + 1.4));
  ex.push(fig(c, [mx - 1.2 + 1.0 * run, 0, mz + 0.6 - 0.5 * run], mp, LIVP(MESSI, 'barh', { back: true, expr: 'focus' }), 1.1));
  // the wall
  const wx = mx + 9.15 * 0.95, wz = mz - 9.15 * 0.25;
  for (let i = 0; i < 4; i++) { const j = t > kick + 0.1 && t < kick + 0.6 ? Math.sin(seg(t, kick + 0.1, kick + 0.6) * Math.PI) * 0.45 : 0; ex.push(fig(c, [wx + i * 0.1, j, wz - 1.2 + i * 0.75], { tor: -90, head: 0, fx: 0, lL1: 98, lL2: 92, lR1: 82, lR2: 88, aL1: 60, aL2: 120, aR1: 120, aR2: 60 }, Object.assign(LIVG(i), { front: true, expr: 'focus' }), 1.05)); }
  // Alisson
  const kd = seg(t, kick + 0.4, kick + 0.9);
  ex.push(fig(c, [PL - 0.6, Math.sin(kd * Math.PI) * 0.8, lerp(0.4, -2.4, eOut(kd))], kd > 0 ? mixPose(F_GK_READY, F_DIVE, eOut(kd)) : F_GK_READY, Object.assign(LIVP(ALISSON, 'gkpink'), { dir: sideDir(c, PL, 0) * -1, expr: 'shock' }), 1.1));
  const p0 = [mx + 0.5, 0.17, mz], p1 = [PL + 0.3, 2.25, -3.2];
  const bp = t < kick ? p0 : u < 1 ? [lerp(p0[0], p1[0], u), lerp(p0[1], p1[1], u) + 3.2 * 4 * u * (1 - u) * (1 - u * 0.3), lerp(p0[2], p1[2], u) + 3.2 * Math.sin(u * Math.PI) * 0.9] : [PL + 0.9, Math.max(0.17, 2.25 - 4.9 * (t - kick - 0.95) ** 2), -3.2];
  ex.push(ballItem(c, bp, t * 9));
  campF(c, t, { cheer: t > kick + 0.95 }, ex);
  if (t > kick && t < kick + 1) { const pts = []; for (let i = 0; i <= 14; i++) { const uu = u * i / 14; pts.push(P(c, [lerp(p0[0], p1[0], uu), lerp(p0[1], p1[1], uu) + 3.2 * 4 * uu * (1 - uu) * (1 - uu * 0.3), lerp(p0[2], p1[2], uu) + 3.2 * Math.sin(uu * Math.PI) * 0.9])); } ctx.strokeStyle = 'rgba(255,230,120,0.8)'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.setLineDash([2, 18]); ctx.beginPath(); pts.forEach((q, i) => q && (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); ctx.stroke(); ctx.setLineDash([]); }
  scoreBug(t, 1, 'BAR', t > kick + 0.95 ? 3 : 2, 0, 'LIV', "82'");
  tag(540, 1580, 'FREE KICK', seg(t, t0 + 0.4, t0 + 0.6), '#ffffff', INK, 60, -3);
  const k6 = seg(t, 16.85, 17.05); if (k6 > 0) { bigText(540, 360, '600', k6, 210, '#ffd23f', -5); tag(540, 520, 'GOALS FOR BARÇA', seg(t, 17.6, 17.8), '#ffffff', INK, 48, 3); }
}
// ---------- S5: 3-0, need four ----------
function shot5(t) {
  const t0 = T.s5;
  const c = lookCam(-6, 1.6, 9, 0, 1.6, 0, 1000, H * 0.42);
  const ex = []; [[-1.5, 0], [0.4, -1], [2, 0.6]].forEach(([x, z], i) => ex.push(fig(c, [x, 0, z], { tor: -95, head: 25, fx: 0, lL1: 98, lL2: 92, lR1: 82, lR2: 88, aL1: 140, aL2: 100, aR1: 40, aR2: 80 }, Object.assign(LIVG(i + 2), { front: true, expr: 'sad' }), 1.1)));
  campF(c, t, {}, ex); blurAll(5, 0.35);
  const k = eBack(seg(t, t0, t0 + 0.25)); if (k > 0) { ctx.save(); ctx.translate(540, 520); ctx.scale(k, k); ctx.rotate(-2 * D2R);
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; rrect(-450 + 10, -170 + 12, 900, 340, 28); ctx.fill(); ctx.fillStyle = '#10183a'; ctx.strokeStyle = INK; ctx.lineWidth = 8; rrect(-450, -170, 900, 340, 28); ctx.fill(); ctx.stroke();
    ctx.font = 'italic 900 56px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#fff'; ctx.fillText('BARÇA', -250, -70); ctx.fillText('LIVERPOOL', 250, -70);
    ctx.fillStyle = '#ffd23f'; ctx.font = 'italic 900 150px Inter'; ctx.fillText('3–0', 0, 60); ctx.restore(); }
  const k2 = seg(t, 20.5, 20.7); if (k2 > 0) { tag(540, 1560, 'NEED 4 GOALS', k2, '#c8102e', '#fff', 70, -3);
    for (let i = 0; i < 4; i++) { const kk = eBack(seg(t, 20.6 + i * 0.22, 20.8 + i * 0.22)); if (kk > 0) { ctx.save(); ctx.translate(330 + i * 140, 1730); ctx.scale(kk, kk); ballAt(0, 0, 48, i); ctx.restore(); } } }
  tag(540, 1060, 'AT ANFIELD', seg(t, 21.55, 21.75), '#ffffff', INK, 50, 3);
}
// ---------- S6: Salah + Firmino injured ----------
function redBG(t) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#5a0a16'); g.addColorStop(1, '#a50f26'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.globalAlpha = 0.08; ctx.strokeStyle = '#fff'; ctx.lineWidth = 26; for (let x = -H; x < W; x += 90) { ctx.beginPath(); ctx.moveTo(x + (t * 30) % 90, H); ctx.lineTo(x + H + (t * 30) % 90, 0); ctx.stroke(); } ctx.restore(); }
function playerCard(x, y, k, look, name, injury, out, rot, label = 'OUT') {
  if (k <= 0) return; const s = eBack(k); ctx.save(); ctx.translate(x, y); ctx.rotate(rot * D2R); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; rrect(-200 + 12, -300 + 14, 400, 600, 30); ctx.fill();
  const g = ctx.createLinearGradient(0, -300, 0, 300); g.addColorStop(0, '#f2d27a'); g.addColorStop(1, '#c99a3a'); ctx.fillStyle = g; ctx.strokeStyle = INK; ctx.lineWidth = 8; rrect(-200, -300, 400, 600, 30); ctx.fill(); ctx.stroke();
  ctx.save(); rrect(-170, -270, 340, 380, 20); ctx.clip(); ctx.fillStyle = '#c8102e'; ctx.fillRect(-170, -270, 340, 380); drawMan(0, 260, 1.55, F_STAND, Object.assign({}, look, { front: true, expr: out > 0.5 ? 'sad' : 'focus' })); ctx.restore();
  ctx.strokeStyle = INK; ctx.lineWidth = 6; rrect(-170, -270, 340, 380, 20); ctx.stroke();
  ctx.fillStyle = INK; ctx.font = 'italic 900 52px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(name, 0, 170);
  ctx.fillStyle = '#5a0a16'; ctx.font = '900 32px Inter'; ctx.fillText(injury, 0, 235);
  if (out > 0) { ctx.globalAlpha = clamp(out * 2); ctx.fillStyle = 'rgba(40,0,0,0.35)'; rrect(-200, -300, 400, 600, 30); ctx.fill(); ctx.globalAlpha = 1; stamp(0, -60, label, out, '#e23b2e', -14, label.length > 3 ? 78 : 110); }
  ctx.restore();
}
function shot6(t) {
  const t0 = T.s6; redBG(t);
  tag(540, 180, 'IT GETS WORSE', seg(t, t0 + 0.05, t0 + 0.25), '#ffffff', INK, 66, -3);
  playerCard(290, 740, seg(t, 23.55, 23.8), LIVP(SALAH, 'liv'), 'SALAH', 'CONCUSSION', seg(t, 25.6, 25.75), -4);
  playerCard(790, 740, seg(t, 24.6, 24.85), LIVP(FIRMINO, 'liv'), 'FIRMINO', 'MUSCLE INJURY', seg(t, 25.75, 25.9), 4);
  // physio bag + crutches detail below captions
  const k = seg(t, t0 + 0.3, t0 + 0.6); if (k > 0) { ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = '#f4f4f4'; ctx.strokeStyle = INK; ctx.lineWidth = 7; rrect(330, 1560, 420, 230, 30); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#e23b2e'; ctx.fillRect(505, 1600, 70, 150); ctx.fillRect(465, 1640, 150, 70); ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(440, 1560); ctx.quadraticCurveTo(540, 1470, 640, 1560); ctx.stroke(); ctx.restore(); }
  tag(540, 1840, 'BOTH MISS THE 2ND LEG', seg(t, 25.9, 26.05), '#ffd23f', INK, 44, 2);
}
// ---------- S7: Never Give Up ----------
function shot7(t) {
  const t0 = T.s7, u = ease(seg(t, t0, T.s8));
  // back of the Main Stand: empty red seat rows behind him, roof and lights above (no fans behind his head)
  { const g = ctx.createLinearGradient(0, 0, 0, 1150); g.addColorStop(0, '#0b0e1c'); g.addColorStop(0.3, '#171a28'); g.addColorStop(1, '#2a1018'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 1150);
    ctx.fillStyle = '#20232e'; ctx.fillRect(0, 300, W, 60); for (let x = 60; x < W; x += 190) { const gr = ctx.createRadialGradient(x, 330, 0, x, 330, 90); gr.addColorStop(0, 'rgba(255,255,235,0.85)'); gr.addColorStop(1, 'rgba(255,255,235,0)'); ctx.fillStyle = gr; ctx.fillRect(x - 90, 240, 180, 180); }
    for (let r = 0; r < 8; r++) { const y = 420 + r * 92, sc = 0.55 + r * 0.06; ctx.fillStyle = shade('#3a0c16', 0.8 + r * 0.05); ctx.fillRect(0, y, W, 92); for (let x = (r % 2) * 40 - 20; x < W + 60; x += 110 * sc + 30) { ctx.fillStyle = shade('#b3122b', 0.5 + r * 0.06); rrect(x, y + 12, 100 * sc, 58 * sc, 10 * sc); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fillRect(x + 6, y + 16, 100 * sc - 12, 5); } }
    ctx.fillStyle = '#e6e8ee'; ctx.font = 'italic 900 64px Inter'; ctx.textAlign = 'center';  }
  // stand rows in front
  for (let r = 0; r < 3; r++) { ctx.fillStyle = shade('#a8102a', 0.7 + r * 0.1); ctx.fillRect(0, 1150 + r * 90, W, 90); for (let x = 20 + r * 40; x < W; x += 120) { ctx.fillStyle = shade('#a8102a', 0.5); rrect(x, 1160 + r * 90, 90, 60, 12); ctx.fill(); } }
  ctx.fillStyle = '#2a1a1e'; ctx.fillRect(0, 1420, W, 500); noiseRect(0, 1420, W, 500, 7, 800, 'rgba(255,255,255,0.04)', 4);
  const z = lerp(1, 1.1, u); ctx.save(); ctx.translate(540, 900); ctx.scale(z, z); ctx.translate(-540, -900);
  // fans around him
  [[180, 0], [900, 1]].forEach(([x, i]) => man(x, 1150, 1.45, F_STAND, Object.assign(kit('tee'), { top: '#c8102e', hair: i ? 'curly' : 'flat', hairCol: '#3a2a1a', skin: i ? SK.med : SK.pale, front: true, expr: 'smile', num: null })));
  man(540, 1180, 1.9, { tor: -90, head: 0, fx: 0, lL1: 96, lL2: 92, lR1: 84, lR2: 88, aL1: 120, aL2: 60, aR1: 60, aR2: 120 }, LIVP(SALAH, 'tee', { num: null, front: true, expr: 'smile', shirtText: 'NEVER\nGIVE UP', gaze: [0, -0.3] }));
  ctx.restore();
  { const k = 1 - seg(t, 28.7, 28.95); if (k > 0) { ctx.save(); ctx.globalAlpha = k; ctx.translate(540, 1640); ctx.rotate(-5 * D2R); ctx.fillStyle = 'rgba(0,0,0,0.35)'; rrect(-330 + 10, -120 + 12, 660, 240, 20); ctx.fill();
    ctx.fillStyle = '#f4efe2'; ctx.strokeStyle = INK; ctx.lineWidth = 7; rrect(-330, -120, 660, 240, 20); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#c8102e'; ctx.fillRect(-330 + 4, -116, 150, 232); ctx.setLineDash([10, 10]); ctx.beginPath(); ctx.moveTo(-176, -116); ctx.lineTo(-176, 116); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = '#fff'; ctx.font = '900 40px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.save(); ctx.translate(-253, 0); ctx.rotate(-Math.PI / 2); ctx.fillText('ADMIT ONE', 0, 0); ctx.restore();
    ctx.fillStyle = INK; ctx.textAlign = 'left'; ctx.font = 'italic 900 34px Inter'; ctx.fillText('LIVERPOOL v BARCELONA', -150, -55); ctx.font = '800 32px Inter'; ctx.fillStyle = '#5a5a66'; ctx.fillText('ANFIELD · 7 MAY 2019', -150, 0); ctx.fillText('SEMI-FINAL · 2ND LEG', -150, 45); ctx.restore(); } }
  tag(540, 140, 'MO SALAH', seg(t, t0 + 0.05, t0 + 0.25), '#ffd23f', INK, 64, -3);
  tag(540, 260, 'IN THE STANDS', seg(t, 27.5, 27.7), '#ffffff', INK, 44, 2);
  const k = seg(t, 28.95, 29.15); if (k > 0) { bigText(540, 1570, 'NEVER', k, 130, '#ffffff', -4); bigText(540, 1720, 'GIVE UP', seg(t, 29.25, 29.45), 130, '#ffd23f', -4); }
}
// ---------- S8: Origi 7' ----------
function shot8(t) {
  const t0 = T.s8;
  const c = lookCam(-PL + 13, 8.5, -11, -PL + 2.5, 0.3, -0.5, 1600, H * 0.4);
  goalScene(t, { t0, sg: -1, cam: c, kickT: 30.85, scorer: { p: [-PL + 4.2, -0.8], look: LIVP(ORIGI, 'liv') }, run: 2, ballFrom: [-PL + 1.2, 0.5, 1.6], bt0: 30.45, arc: 0.3, target: [0.5, -1.0], flight: 0.25,
    keeper: LIVP(TERST, 'gkbar'), kz: 1.2, defs: [[-PL + 2.5, 3, BARA(1), 1], [-PL + 6, 4.5, BARA(2), 2], [-PL + 12, 3, LIVP(HENDO, 'liv'), 3]], stad: anfF, cheerAt: 31.1 });
  scoreBug(t, seg(t, t0, t0 + 0.2), 'LIV', t > 31.1 ? 1 : 0, 0, 'BAR', "7'", t > 31.1 ? 'AGG 1–3' : 'AGG 0–3');
  tag(540, 1580, 'DIVOCK ORIGI', seg(t, t0 + 0.15, t0 + 0.35), '#ffd23f', INK, 70, -3);
  stamp(540, 330, '1–0', seg(t, 31.1, 31.25), '#e23b2e', -8, 100);
}
// ---------- S9: half-time – Robertson off, Wijnaldum on ----------
function subBoard(x, y, k, off, on) { if (k <= 0) return; const s = eBack(k); ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-4 * D2R);
  ctx.fillStyle = '#1c1c22'; ctx.strokeStyle = INK; ctx.lineWidth = 7; rrect(-170, -130, 340, 260, 20); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#3a3a44'; ctx.fillRect(-20, 130, 40, 120); ctx.strokeRect(-20, 130, 40, 120);
  ctx.font = '800 96px "JetBrains Mono"'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#ff3b3b'; ctx.fillText(off, 0, -60); ctx.fillStyle = '#3bff6a'; ctx.fillText(on, 0, 60);
  ctx.fillStyle = '#ff3b3b'; ctx.beginPath(); ctx.moveTo(-140, -80); ctx.lineTo(-110, -40); ctx.lineTo(-140, -40 + 0); ctx.fill(); ctx.restore(); }
function shot9(t) {
  const t0 = T.s9, u = ease(seg(t, t0, T.s10));
  const c = lookCam(lerp(0.4, 1.0, u), 9, -PW + 8, 0.9, 0.5, -PW - 0.6, 1300, H * 0.45);
  const ex = [];
  const rx = lerp(-0.3, -1.3, seg(t, t0, 35.0)), wx = lerp(2.6, 1.0, seg(t, 35.0, T.s10));
  ex.push(fig(c, [rx, 0, -PW + 1.2], mixPose(F_STAND, { tor: -84, head: 18, fx: 0.3, lL1: 100, lL2: 96, lR1: 70, lR2: 92, aL1: 140, aL2: 60, aR1: 60, aR2: 90 }, 0.5 + 0.5 * Math.sin(t * 6)), LIVP(ROBBO, 'liv', { dir: -1, expr: 'strain' }), 1.1));
  ex.push(fig(c, [wx, 0, -PW - 1.6], t > 35.0 ? runCyc(t * 9, 0.55) : F_STAND, LIVP(WIJNAL, 'liv', { dir: -1, front: t <= 35, expr: 'focus' }), 1.1));
  ex.push(fig(c, [3.4, 0, -PW - 2.2], mixPose(F_STAND, F_ARMS_UP, 0.3 + 0.3 * Math.sin(t * 4)), LIVP(KLOPP, 'klopp', { front: true, expr: 'laugh' }), 1.12));
  anfF(c, t, {}, ex);
  tag(540, 140, 'HALF-TIME', seg(t, t0 + 0.05, t0 + 0.25), '#ffffff', INK, 60, -3);
  { const q = P(c, [rx, 2.45, -PW + 1.2]); if (q) nameTag(q[0], q[1], 'ROBERTSON', seg(t, 33.55, 33.75), '#e23b2e', '#fff', 32); }
  { const q = P(c, [wx, 2.45, -PW - 1.6]); if (q) nameTag(q[0], q[1], 'WIJNALDUM', seg(t, 35.6, 35.8), '#2fa36b', '#fff', 32); }
  subBoard(820, 1620, seg(t, 34.95, 35.15), '26', '5');
  tag(330, 1580, 'INJURED', seg(t, 34.45, 34.6), '#e23b2e', '#fff', 52, -4);
  tag(330, 1720, 'SUB ON', seg(t, 36.25, 36.4), '#2fa36b', '#fff', 52, 3);
}
// ---------- S10: Wijnaldum – two in two minutes ----------
function shot10(t) {
  if (t < T.s10b) {
    const t0 = T.s10, c = lookCam(PL - 14, 8.5, 11, PL - 2.5, 0.3, 0.6, 1450, H * 0.4);
    goalScene(t, { t0, sg: 1, cam: c, kickT: 37.6, scorer: { p: [PL - 9, 1.0], look: LIVP(WIJNAL, 'liv') }, run: 2, ballFrom: [PL - 19, 0.17, -4], bt0: t0, arc: 0.1, target: [0.4, -1.4], flight: 0.32,
      keeper: LIVP(TERST, 'gkbar'), kz: 0.2, defs: [[PL - 6.5, -1.5, BARA(2), 2], [PL - 5, 4.5, BARA(3), 3]], stad: anfF, cheerAt: 37.95 });
    scoreBug(t, 1, 'LIV', t > 37.95 ? 2 : 1, 0, 'BAR', "54'", t > 37.95 ? 'AGG 2–3' : 'AGG 1–3');
    tag(540, 1580, 'GEORGINIO WIJNALDUM', seg(t, t0 + 0.1, t0 + 0.3), '#ffd23f', INK, 58, -3);
    stamp(540, 330, '2–0', seg(t, 37.95, 38.1), '#e23b2e', -8, 100);
    return;
  }
  const t0 = T.s10b, c = lookCam(PL - 19, 8.5, -15, PL - 3.5, 0.6, -0.5, 1450, H * 0.42);
  goalScene(t, { t0, sg: 1, cam: c, kickT: 38.85, kind: 'header', scorer: { p: [PL - 6.8, -0.9], look: LIVP(WIJNAL, 'liv') }, run: 1.6, ballFrom: [PL - 14, 1.0, -16], bt0: t0, arc: 2.5, target: [1.3, 1.9], flight: 0.3,
    keeper: LIVP(TERST, 'gkbar'), kz: -0.6, defs: [[PL - 4.5, 2.2, BARA(4), 4], [PL - 9, 3, BARA(1), 1]], stad: anfF, cheerAt: 39.15 });
  scoreBug(t, 1, 'LIV', t > 39.15 ? 3 : 2, 0, 'BAR', "56'", t > 39.15 ? 'AGG 3–3' : 'AGG 2–3');
  tag(540, 1580, '2 GOALS IN 2 MINUTES', seg(t, t0 + 0.05, t0 + 0.25), '#ffffff', INK, 50, -3);
  stamp(540, 330, '3–3 AGG', seg(t, 39.15, 39.3), '#e23b2e', -8, 96);
}
// ---------- S11: 79' – the ball boy ----------
const BB = [PL + 2.2, -PW - 1.2];
function shot11(t) {
  const t0 = T.s11, u = ease(seg(t, t0, T.s12));
  const c = lookCam(lerp(PL - 9, PL - 8.5, u), 11, -PW + 10, PL + 0.8, 0.4, -PW - 1.2, 1350, H * 0.42);
  const ex = [];
  const thr = 43.7, land = 44.25;
  // ball boy behind the boards
  const bbPose = t < thr - 0.3 ? F_STAND : t < thr ? { tor: -80, head: -10, fx: 0.6, lL1: 104, lL2: 90, lR1: 76, lR2: 90, aL1: 110, aL2: 90, aR1: -150, aR2: -130 } : mixPose({ tor: -95, head: 0, fx: 0.6, lL1: 96, lL2: 92, lR1: 84, lR2: 88, aL1: 110, aL2: 90, aR1: -20, aR2: -10 }, F_ARMS_UP, seg(t, 45.0, 45.3));
  ex.push(fig(c, BB.length ? [BB[0], 0, BB[1]] : 0, bbPose, LIVP({ hair: 'flat', hairCol: '#6a4422', skin: SK.fair }, 'ballboy', { dir: sideDir(c, BB[0], BB[1]) * -1, expr: t > land ? 'joy' : 'focus' }), 0.85));
  // Trent receives
  const tx = CK[0] - 0.9, tz = CK[1] - 0.9;
  ex.push(fig(c, [tx, 0, tz], t < land - 0.2 ? F_STAND : mixPose(F_HOLD_OUT, F_STAND, seg(t, land, land + 0.5)), LIVP(TRENT, 'liv', { dir: sideDir(c, tx, tz) * -1, expr: t > land ? 'smug' : 'focus' }), 1.05));
  BAR_WALK.slice(0, 4).forEach(([x, z, i], j) => ex.push(fig(c, [x - (t - t0) * 0.5, 0, z], runPose(t * 4 + j, -86), Object.assign(j === 0 ? Object.assign(BARA(0), MESSI, { num: 10 }) : BARA(j), { dir: sideDir(c, x, z) * -1, expr: 'think' }), 1.05)));
  const p0 = [BB[0] - 0.3, 1.9, BB[1] + 0.2], p1 = [tx - 0.3, 1.0, tz + 0.3];
  let bp = t < thr ? [BB[0] + 0.2, 1.7, BB[1]] : t < land ? (k => [lerp(p0[0], p1[0], k), lerp(p0[1], p1[1], k) + 1.2 * Math.sin(k * Math.PI), lerp(p0[2], p1[2], k)])(seg(t, thr, land)) : t < land + 0.5 ? p1 : [CK[0] - 0.4, 0.17, CK[1] - 0.4];
  ex.push(ballItem(c, bp, t * 6));
  anfF(c, t, {}, ex);
  scoreBug(t, seg(t, t0, t0 + 0.2), 'LIV', 3, 0, 'BAR', "79'", 'AGG 3–3');
  tag(540, 1580, 'CORNER', seg(t, 41.6, 41.8), '#ffd23f', INK, 70, -3);
  { const q = P(c, [BB[0], 2.1, BB[1]]); if (q) nameTag(q[0], q[1], 'BALL BOY', seg(t, 43.1, 43.3), '#ffd23f', INK, 32); }
  stamp(540, 330, 'FAST!', seg(t, 44.65, 44.8), '#2fa36b', -8, 96);
}
// ---------- S12: Barcelona not ready – Trent's quick corner ----------
function shot12(t) {
  const t0 = T.s12, kick = 48.4;
  const c = lookCam(PL - 17, 15, 8, PL - 6, 0, -9, 1150, H * 0.38);
  const ex = []; cornerFigs(c, t, kick, ex, { walk0: t0 - 2 });
  const ob = seg(t, kick + 0.75, kick + 0.95);
  ex.push(fig(c, [ORP[0] - 0.5 + 0.5 * seg(t, kick, kick + 0.6), 0, ORP[1]], t < kick + 0.6 ? runPose(t * 6, -84) : F_KICK_WIND, LIVP(ORIGI, 'liv', { dir: sideDir(c, ORP[0], ORP[1]) * 1, expr: 'focus' }), 1.05));
  ex.push(fig(c, [PL - 0.6, 0, 0.8], F_GK_READY, Object.assign(LIVP(TERST, 'gkbar'), { dir: sideDir(c, PL, 0) * -1, expr: t > kick + 0.4 ? 'shock' : 'think' }), 1.05));
  ex.push(ballItem(c, cornerBall(t, kick), t * 8));
  anfF(c, t, {}, ex);
  BAR_WALK.slice(0, 4).forEach(([x, z], j) => { const q = P(c, [x - (t - t0 + 2) * 0.36, 2.45, z]); if (q && j % 2 === 0) nameTag(q[0], q[1], 'NOT READY', seg(t, 45.6 + j * 0.15, 45.8 + j * 0.15), '#e23b2e', '#fff', 28); });
  { const q = P(c, [CK[0] - 0.9, 2.45, CK[1] - 0.9]); if (q) nameTag(q[0], q[1], 'TRENT', seg(t, 46.95, 47.15), '#ffffff', INK, 30); }
  tag(540, 1580, 'TRENT ALEXANDER-ARNOLD', seg(t, 47.35, 47.55), '#ffd23f', INK, 52, -3);
  stamp(540, 300, 'QUICK CORNER!', seg(t, kick + 0.05, kick + 0.2), '#2fa36b', -6, 80);
  if (t > kick && t < kick + 0.8) { const a = P(c, [CK[0], 0.2, CK[1]]), b = P(c, [ORP[0], 0.2, ORP[1]]); if (a && b) { ctx.strokeStyle = 'rgba(255,230,120,0.75)'; ctx.lineWidth = 8; ctx.setLineDash([4, 18]); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.setLineDash([]); } }
}
// ---------- S13: Origi! 4-0 ----------
function shot13(t) {
  const t0 = T.s13;
  const c = lookCam(PL - 15, 8.5, -11, PL - 2.5, 0.4, -1, 1450, H * 0.42);
  goalScene(t, { t0, sg: 1, cam: c, kickT: 49.75, scorer: { p: [ORP[0], ORP[1]], look: LIVP(ORIGI, 'liv') }, run: 0.6, ballFrom: [ORP[0] - 0.5, 0.25, ORP[1] - 1.5], bt0: t0, arc: 0.1, target: [2.2, 1.0], flight: 0.22,
    keeper: LIVP(TERST, 'gkbar'), kz: 0.8, defs: [[PL - 9.5, 0.5, BARA(1), 1], [PL - 11, 3.2, BARA(2), 2]], stad: anfF, cheerAt: 49.97 });
  scoreBug(t, 1, 'LIV', t > 49.97 ? 4 : 3, 0, 'BAR', "79'", t > 49.97 ? 'AGG 4–3' : 'AGG 3–3');
  const k = seg(t, 49.97, 50.12); if (k > 0) { bigText(540, 420, '4–0!', k, 220, '#ffd23f', -5); stamp(540, 1610, 'ORIGI!', seg(t, 50.05, 50.2), '#c8102e', -5, 100); }
}
// ---------- S14: You'll Never Walk Alone ----------
function scarf(h, col = '#c8102e', s = 1) { ctx.save(); ctx.translate(h[0], h[1]); ctx.rotate(-0.15); ctx.fillStyle = col; ctx.strokeStyle = INK; ctx.lineWidth = 3 / s; ctx.fillRect(-60, -16, 120, 22); ctx.strokeRect(-60, -16, 120, 22); ctx.fillStyle = '#fff'; ctx.font = '900 13px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('YNWA', 0, -5); ctx.fillStyle = '#fff'; for (const sx of [-1, 1]) for (let i = 0; i < 4; i++) ctx.fillRect(sx * 60 + (sx > 0 ? 0 : -6), -14 + i * 5, 6, 2); ctx.restore(); }
function shot14(t) {
  const t0 = T.s14;
  const c = lookCam(PL - 26, 7, 0, PL + 3, 0, 0, 1000, H * 0.25);
  anfF(c, t, { hands: true, stand: true }, []); blurAll(4, 0.15);
  // red scarves held aloft in the Kop
  const R = rng(23); for (let i = 0; i < 50; i++) { const x = R() * W, y = 230 + R() * 190, s = 0.4 + R() * 0.5; ctx.save(); ctx.translate(x, y + Math.sin(t * 2 + i) * 6); ctx.scale(s * 1.6, s * 1.6); scarf([0, 0]); ctx.restore(); }
  const sw = i => Math.sin(t * 2.4 + i) * 4;
  const team = [[95, LIVP(TRENT, 'liv')], [265, LIVP(ORIGI, 'liv')], [815, LIVP(WIJNAL, 'liv')], [985, LIVP(HENDO, 'liv')]];
  team.forEach(([x, lk], i) => man(x, 1060, 1.3, mixPose(F_STAND, F_ARMS_UP, 0.75 + 0.25 * Math.sin(t * 2.4 + i)), Object.assign(lk, { front: true, expr: i % 2 ? 'joy' : 'laugh' })));
  man(540, 1070, 1.4, mixPose(F_STAND, F_ARMS_UP, 0.85), LIVP(KLOPP, 'klopp', { front: true, expr: 'laugh' }));
  bigText(540, 1560, "YOU'LL NEVER", seg(t, 51.9, 52.05), 110, '#ffffff', -4);
  bigText(540, 1700, 'WALK ALONE', seg(t, 52.4, 52.55), 120, '#c8102e', -4);
  tag(540, 140, 'LIVERPOOL 4–3 AGG', seg(t, t0 + 0.05, t0 + 0.25), '#ffd23f', INK, 60, -3);
}
// ---------- S15: Champions of Europe ----------
function bigEars(x, y, s, glint = 0) { // the real "big ears": round domed foot, knopped stem, cone body widest at the shoulder, short neck, thin rod handles that curl at the rim and sweep down to the lower body
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const silver = (x0, x1) => { const g = ctx.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, '#7d8792'); g.addColorStop(0.18, '#dfe4e9'); g.addColorStop(0.36, '#ffffff'); g.addColorStop(0.5, '#aab3bc'); g.addColorStop(0.62, '#5f6873'); g.addColorStop(0.78, '#d3d9df'); g.addColorStop(1, '#8a939d'); return g; };
  const rod = pts => { const path = () => { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length - 1; i++) { const mx = (pts[i][0] + pts[i + 1][0]) / 2, my = (pts[i][1] + pts[i + 1][1]) / 2; ctx.quadraticCurveTo(pts[i][0], pts[i][1], mx, my); } const l = pts[pts.length - 1]; ctx.lineTo(l[0], l[1]); };
    path(); ctx.strokeStyle = INK; ctx.lineWidth = 11; ctx.stroke(); path(); ctx.strokeStyle = '#c9d0d7'; ctx.lineWidth = 6; ctx.stroke(); path(); ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 2; ctx.stroke(); };
  const H1 = [[36, -209], [43, -221], [37, -232], [39, -248], [53, -260], [65, -262], [79, -255], [85, -232], [82, -192], [72, -142], [53, -98], [35, -74]];
  // handles behind the body
  for (const sx of [-1, 1]) rod(H1.map(([px, py]) => [px * sx, py]));
  ctx.strokeStyle = INK; ctx.lineWidth = 4;
  // foot
  ctx.fillStyle = silver(-47, 47); ctx.beginPath(); ctx.moveTo(-47, 0); ctx.lineTo(47, 0); ctx.lineTo(46, -6); ctx.bezierCurveTo(36, -12, 18, -18, 14, -29); ctx.lineTo(-14, -29); ctx.bezierCurveTo(-18, -18, -36, -12, -46, -6); ctx.closePath(); ctx.fill(); ctx.stroke();
  // stem with two knops
  ctx.fillStyle = silver(-20, 20); ctx.beginPath(); ctx.moveTo(-14, -29); ctx.bezierCurveTo(-20, -33, -20, -37, -12, -40); ctx.bezierCurveTo(-19, -43, -18, -48, -11, -52); ctx.lineTo(11, -52); ctx.bezierCurveTo(18, -48, 19, -43, 12, -40); ctx.bezierCurveTo(20, -37, 20, -33, 14, -29); ctx.closePath(); ctx.fill(); ctx.stroke();
  // body: cone from a narrow bottom to a broad shoulder, then a short neck and a flared lip
  ctx.fillStyle = silver(-62, 62); ctx.beginPath(); ctx.moveTo(-14, -52); ctx.bezierCurveTo(-34, -60, -56, -130, -61, -178); ctx.bezierCurveTo(-62, -192, -50, -198, -38, -201); ctx.bezierCurveTo(-36, -206, -40, -210, -44, -213);
  ctx.lineTo(44, -213); ctx.bezierCurveTo(40, -210, 36, -206, 38, -201); ctx.bezierCurveTo(50, -198, 62, -192, 61, -178); ctx.bezierCurveTo(56, -130, 34, -60, 14, -52); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = 'rgba(40,46,56,0.4)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-58, -186); ctx.quadraticCurveTo(0, -180, 58, -186); ctx.stroke();
  // mouth
  ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.fillStyle = '#5a636d'; ctx.beginPath(); ctx.ellipse(0, -213, 44, 5.5, 0, 0, 7); ctx.fill(); ctx.stroke();
  // engraved emblem + inscription lines
  ctx.strokeStyle = 'rgba(40,46,56,0.55)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, -162, 9, 0, 7); ctx.stroke();
  ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(-36, -143); ctx.lineTo(36, -143); ctx.moveTo(-20, -134); ctx.lineTo(20, -134); ctx.stroke();
  // highlight
  ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.beginPath(); ctx.moveTo(-44, -176); ctx.bezierCurveTo(-46, -140, -36, -96, -22, -66); ctx.lineTo(-17, -68); ctx.bezierCurveTo(-30, -98, -38, -140, -37, -176); ctx.closePath(); ctx.fill();
  if (glint > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = glint; ctx.translate(24, -176); ctx.rotate(glint * 2); ctx.fillStyle = '#fff'; ctx.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, r = i % 2 ? 7 : 34; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } ctx.closePath(); ctx.fill(); ctx.restore(); }
  ctx.restore();
}
function redConfetti(t, t0) { const k = t - t0; if (k < 0) return; const R = rng(8); const cols = ['#c8102e', '#ffffff', '#ffd23f', '#c8102e']; for (let i = 0; i < 110; i++) { const x = R() * W, vy = 300 + R() * 380, y = -40 + vy * k - 500 * R(), r = t * (2 + R() * 4) + R() * 6; if (y > H + 40 || y < -60) continue; ctx.save(); ctx.translate(x + Math.sin(t * 3 + i) * 34, y); ctx.rotate(r); ctx.fillStyle = cols[i % 4]; ctx.fillRect(-11, -6, 22, 12 * Math.abs(Math.cos(r))); ctx.restore(); } }
function shot15(t) {
  const t0 = T.s15;
  const c = lookCam(0, 7, 10, 0, 0, PW + 3, 1000, H * 0.25);
  stadF(c, t, MAD_S, { crowd: 'mad', cheer: true, flashes: true, boards: ['MADRID', 'FINAL', '2019'] }, []); blurAll(4, 0.15);
  const lift = eOut(seg(t, t0 + 0.2, t0 + 0.7)), gl = seg(t, t0 + 0.7, t0 + 1.1) * (1 - seg(t, t0 + 1.1, t0 + 1.5));
  [[95, LIVP(SALAH, 'liv')], [250, LIVP(ORIGI, 'liv')], [870, LIVP(TRENT, 'liv')], [1000, LIVP(WIJNAL, 'liv')]].forEach(([x, lk], i) => { const j = Math.abs(Math.sin(t * 8 + i)) * 22; man(x, 1000 - j, 1.05, mixPose(F_ARMS_UP, F_JUMP, 0.5 + 0.5 * Math.sin(t * 8 + i)), Object.assign(lk, { front: true, expr: i % 2 ? 'laugh' : 'joy' })); });
  man(335, 1110, 1.45, F_ARMS_UP, LIVP(KLOPP, 'klopp', { front: true, expr: 'laugh' }));
  man(660, 1110, 1.6, mixPose(F_STAND, { tor: -90, head: -8, fx: 0.2, lL1: 100, lL2: 92, lR1: 80, lR2: 88, aL1: -130, aL2: -115, aR1: -40, aR2: -78 }, lift), LIVP(HENDO, 'liv', { front: true, expr: 'joy', holdItem: h => bigEars(h[0] + 4, h[1] + 30, 0.55, gl) }));
  redConfetti(t, t0 + 0.2);
  tag(540, 140, 'MADRID · JUNE 1, 2019', seg(t, t0 + 0.1, t0 + 0.3), '#ffffff', INK, 50, -3);
  bigText(540, 1570, 'CHAMPIONS', seg(t, 55.2, 55.4), 150, '#ffd23f', -4);
  bigText(540, 1710, 'OF EUROPE', seg(t, 55.5, 55.7), 110, '#ffffff', -4);
  tag(540, 1850, 'FINAL: LIVERPOOL 2–0 SPURS', seg(t, 56.3, 56.5), '#c8102e', '#fff', 40, 2);
}
{ const _nt = nameTag; nameTag = function (x, ...a) { ctx.font = '900 32px Inter'; const hw = Math.min(300, ctx.measureText(a[0]).width / 2 + 30); return _nt(clamp(x, hw, W - hw), ...a); }; }

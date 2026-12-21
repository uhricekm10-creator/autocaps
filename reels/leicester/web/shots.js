// ===== Leicester City 2015-16 – the 5000-1 miracle =====
const buf = document.createElement('canvas'); buf.width = W; buf.height = H; const bctx = buf.getContext('2d');
function blurAll(px, dim = 0, filt = '') { bctx.filter = `${filt} blur(${px}px)`; bctx.clearRect(0, 0, W, H); bctx.drawImage(cv, 0, 0); bctx.filter = 'none'; ctx.drawImage(buf, 0, 0); if (dim) { ctx.fillStyle = `rgba(8,14,40,${dim})`; ctx.fillRect(0, 0, W, H); } }
function filterAll(f) { bctx.filter = f; bctx.clearRect(0, 0, W, H); bctx.drawImage(cv, 0, 0); bctx.filter = 'none'; ctx.drawImage(buf, 0, 0); }
const T = { s2: 6.1, s3: 8.8, s4: 10.8, s5: 14.1, s5b: 15.75, s5c: 17.95, s6: 20.05, s7: 24.35, s8: 27.3, s8b: 29.05, s9: 30.8, s10: 34.7, s11: 36.6, s12: 42.3, s13: 45.2, s14: 46.6, end: 50.0 };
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
// ---------- King Power-style stadium (illustrative, daytime, blue seats) ----------
CROWD_PAL.lei = ['#1747a6', '#ffffff', '#1747a6', '#3a7ee8', '#ffffff', '#1747a6', '#e8e2d0', '#1747a6', '#ffd23f', '#ffffff'];
CROWD_PAL.tv = ['#1d3fa0', '#ffffff', '#1d3fa0', '#e8e2d0', '#1d3fa0', '#ffffff'];
const KP = { A: 24, R: 41, rows: 26, td: 0.85, rise: 0.56, y0: 1.2, N: 110, roof: true, roofFront: 2, roofY: 17.5, roofBack: 20.5, seat: '#1d4fb8', riser: '#28304a', wall: '#dfe4ec', wallBand: '#1747a6' };
const KP_BOWL = makeBowl(KP, 15);
function kpF(c, t, opt = {}, extra = []) {
  daySky(c);
  const R = rng(33);
  for (let i = 0; i < 80; i++) { const p = ovalP(KP, i / 80 + R() * 0.01, KP.R + KP.rows * KP.td + 6 + R() * 16); const q = P(c, [p[0], 15 + R() * 7, p[1]]); if (!q) continue; const r = c.f * (3 + R() * 3) / q[2]; if (R() < 0.4) { ctx.fillStyle = R() < 0.5 ? '#9a5a44' : '#b8735a'; ctx.fillRect(q[0] - r * 1.4, q[1] - r * 0.6, r * 2.8, r * 1.6); ctx.fillStyle = '#5a3a30'; ctx.beginPath(); ctx.moveTo(q[0] - r * 1.5, q[1] - r * 0.6); ctx.lineTo(q[0], q[1] - r * 1.3); ctx.lineTo(q[0] + r * 1.5, q[1] - r * 0.6); ctx.fill(); ctx.fillStyle = '#e8e0c8'; for (let w = -1; w <= 1; w++) ctx.fillRect(q[0] + w * r * 0.8 - r * 0.15, q[1] - r * 0.25, r * 0.3, r * 0.35); } else { ctx.fillStyle = R() < 0.5 ? '#5f8f5a' : '#6d9c63'; ctx.beginPath(); ctx.arc(q[0], q[1], r, 0, 7); ctx.arc(q[0] + r * 0.7, q[1] + r * 0.3, r * 0.8, 0, 7); ctx.fill(); } }
  const o = Object.assign({ crowd: 'lei', day: true, scarf: '#1747a6' }, opt);
  const segs = KP_BOWL.map(g => ({ g, d: depth(c, [(g.a[0] + g.b[0]) / 2 + g.a[2] * 12, 10, (g.a[1] + g.b[1]) / 2 + g.a[3] * 12]) })).filter(s => s.d > -25).sort((a, b) => b.d - a.d);
  for (const s of segs) { bowlSegG(c, KP, s.g, t, o); roofSeg(c, KP, s.g, t); }
  pitchGround(c, false);
  grassLight(c);
  const items = [...adBoards(c, Object.assign({ bo: 3, boe: 4, boards: o.boards || ['FOXES', 'LEICESTER', 'KING POWER', '2015/16'] }, opt)), ...goal3(c, -1), ...goal3(c, 1), ...extra];
  items.sort((a, b) => b.d - a.d);
  for (const it of items) if (it.d > NEAR) it.draw();
}
// ---------- S1: the bookies' board – 5000-1 ----------
function shopBG(t) {
  wallpaper(0, 0, W, 1400, '#1f4a3a', '#24543f', 'rgba(255,220,140,0.08)', 21);
  // skirting + counter
  ctx.fillStyle = '#4a2c1a'; ctx.fillRect(0, 1400, W, 520); woodFloor(1400, 1920, '#7a4a2a', 8);
  ctx.fillStyle = '#5a361f'; ctx.fillRect(0, 1560, W, 50); ctx.fillStyle = '#3a2213'; ctx.fillRect(0, 1610, W, 310);
  for (let x = 30; x < W; x += 210) { ctx.strokeStyle = 'rgba(0,0,0,0.3)'; ctx.lineWidth = 4; ctx.strokeRect(x, 1640, 170, 240); }
  noiseRect(0, 1560, W, 360, 41, 500, 'rgba(255,220,170,0.05)', 4);
}
function oddsBoard(t, x0, y0, w, rows, hiRow, hiK) {
  ctx.fillStyle = 'rgba(0,0,0,0.4)'; rrect(x0 + 14, y0 + 18, w, 120 + rows.length * 92, 20); ctx.fill();
  ctx.fillStyle = '#c99a3a'; ctx.strokeStyle = INK; ctx.lineWidth = 7; rrect(x0 - 16, y0 - 16, w + 32, 152 + rows.length * 92, 22); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#10261c'; rrect(x0, y0, w, 120 + rows.length * 92, 14); ctx.fill();
  noiseRect(x0, y0, w, 120 + rows.length * 92, 9, 700, 'rgba(255,255,255,0.035)', 3);
  ctx.fillStyle = '#ffd23f'; ctx.font = 'italic 900 50px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('TO WIN THE LEAGUE', x0 + w / 2, y0 + 62);
  ctx.fillStyle = 'rgba(255,210,63,0.5)'; ctx.fillRect(x0 + 40, y0 + 110, w - 80, 4);
  rows.forEach(([team, odds], i) => { const y = y0 + 170 + i * 92;
    if (team === '·') { ctx.fillStyle = 'rgba(240,240,220,0.18)'; rrect(x0 + 60, y - 14, w * 0.42, 28, 14); ctx.fill(); rrect(x0 + w - 220, y - 14, 160, 28, 14); ctx.fill(); return; }
    const hi = i === hiRow ? hiK : 0;
    if (hi > 0) { ctx.save(); ctx.globalAlpha = hi; ctx.fillStyle = '#e23b2e'; rrect(x0 + 24, y - 40, w - 48, 80, 16); ctx.fill(); ctx.restore(); }
    ctx.fillStyle = '#f4efe0'; ctx.font = `900 ${hi > 0 ? 54 : 50}px Inter`; ctx.textAlign = 'left'; ctx.fillText(team, x0 + 60, y + 2);
    ctx.textAlign = 'right'; ctx.fillStyle = hi > 0 ? '#ffd23f' : '#f4efe0'; ctx.font = `800 ${hi > 0 ? 58 : 50}px "JetBrains Mono"`; ctx.fillText(odds, x0 + w - 60, y + 2); });
}
function shot1(t) {
  const z = 1 + 0.012 * t; ctx.save(); ctx.translate(540, 600); ctx.scale(z, z); ctx.translate(-540, -600);
  shopBG(t);
  const rows = [['CHELSEA', '13/8'], ['MAN CITY', '5/2'], ['·'], ['·'], ['·'], ['·'], ['·'], ['LEICESTER', '5000/1']];
  oddsBoard(t, 110, 260, 860, rows, 7, seg(t, 3.0, 3.25));
  ctx.restore();
  // the bookie behind the counter, laughing at the Leicester line
  const lk = Object.assign(kit('casual'), { top: '#7a1f2a', collar: '#ffffff', hair: 'flat', hairCol: '#3a2a1a', skin: SK.fair, front: true, tie: '#1c1c1c', shirt: '#ffffff', expr: t > 3.4 ? 'laugh' : 'smile' });
  const bob = t > 3.4 ? Math.abs(Math.sin(t * 14)) * 8 : 0;
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, 1715); ctx.clip(); man(800, 2000 - bob, 1.6, t > 3.4 ? F_HIPS : F_STAND, lk); ctx.restore();
  ctx.fillStyle = '#6a4024'; ctx.fillRect(0, 1700, W, 34); ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fillRect(0, 1700, W, 5); ctx.fillStyle = '#3a2213'; ctx.fillRect(0, 1734, W, 200); for (let x = 30; x < W; x += 210) { ctx.strokeStyle = 'rgba(0,0,0,0.3)'; ctx.lineWidth = 4; ctx.strokeRect(x, 1760, 170, 200); }
  // betting slip on the counter
  { const k = eOut(seg(t, 1.0, 1.5)); if (k > 0) { ctx.save(); ctx.translate(lerp(-300, 280, k), 1800); ctx.rotate(-0.08); ctx.fillStyle = '#fbf6e6'; ctx.strokeStyle = INK; ctx.lineWidth = 5; rrect(-190, -80, 380, 170, 10); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#c2a96a'; for (let i = 0; i < 3; i++) ctx.fillRect(-160, -50 + i * 26, 200 - i * 40, 9); ctx.fillStyle = INK; ctx.font = 'italic 900 34px Inter'; ctx.textAlign = 'left'; ctx.fillText('LEICESTER TO WIN', -160, 30); ctx.fillStyle = '#e23b2e'; ctx.font = '800 38px "JetBrains Mono"'; ctx.fillText('@ 5000/1', -160, 70); ctx.restore(); } }
  tag(540, 140, 'SUMMER 2015', seg(t, 0.2, 0.4), '#ffd23f', INK, 60, -3);
  stamp(560, 900, '5000–1', seg(t, 3.35, 3.5), '#e23b2e', -8, 120);
}
// ---------- S2 / S10: league table ----------
function tableCard(t, title, leiPos, k, opts = {}) {
  const x0 = 140, y0 = 190, w = 800, rh = 43;
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; rrect(x0 + 14, y0 + 16, w, 110 + 20 * rh, 22); ctx.fill();
  ctx.fillStyle = '#ffffff'; ctx.strokeStyle = INK; ctx.lineWidth = 8; rrect(x0, y0, w, 110 + 20 * rh, 22); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#2d1a4f'; rrect(x0, y0, w, 96, 22); ctx.fill(); ctx.fillRect(x0, y0 + 60, w, 36); ctx.strokeStyle = INK; ctx.lineWidth = 8; rrect(x0, y0, w, 110 + 20 * rh, 22); ctx.stroke();
  ctx.fillStyle = '#fff'; ctx.font = 'italic 900 50px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(title, x0 + w / 2, y0 + 50);
  const ty = i => y0 + 120 + i * rh;
  if (opts.zone) { ctx.fillStyle = 'rgba(226,59,46,0.16)'; ctx.fillRect(x0 + 6, ty(17) - 4, w - 12, 3 * rh); ctx.strokeStyle = '#e23b2e'; ctx.lineWidth = 3; ctx.setLineDash([12, 8]); ctx.beginPath(); ctx.moveTo(x0 + 6, ty(17) - 4); ctx.lineTo(x0 + w - 6, ty(17) - 4); ctx.stroke(); ctx.setLineDash([]); }
  if (opts.top) { ctx.fillStyle = 'rgba(47,163,107,0.14)'; ctx.fillRect(x0 + 6, ty(0) - 4, w - 12, 4 * rh); }
  for (let i = 0; i < 20; i++) { if (i === Math.round(leiPos) - 1) continue; const y = ty(i) + rh / 2;
    ctx.fillStyle = '#9aa0ad'; ctx.font = '800 26px "JetBrains Mono"'; ctx.textAlign = 'right'; ctx.fillText(String(i + 1), x0 + 66, y);
    ctx.fillStyle = '#d9dce3'; rrect(x0 + 92, y - 11, 260 + ((i * 53) % 120), 22, 11); ctx.fill(); rrect(x0 + w - 150, y - 11, 100, 22, 11); ctx.fill(); }
  const y = ty(leiPos - 1) + rh / 2;
  ctx.fillStyle = opts.rowCol || '#1747a6'; ctx.strokeStyle = INK; ctx.lineWidth = 5; rrect(x0 - 20, y - 30, w + 40, 60, 14); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#fff'; ctx.font = '800 30px "JetBrains Mono"'; ctx.textAlign = 'right'; ctx.fillText(String(Math.round(leiPos)), x0 + 66, y + 2);
  ctx.font = 'italic 900 38px Inter'; ctx.textAlign = 'left'; ctx.fillText('LEICESTER CITY', x0 + 92, y + 2);
  return [x0 + w, y];
}
function blueBG(t, a = '#0f2a66', b = '#1747a6') { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.globalAlpha = 0.08; ctx.strokeStyle = '#fff'; ctx.lineWidth = 26; for (let x = -H; x < W; x += 90) { ctx.beginPath(); ctx.moveTo(x + (t * 30) % 90, H); ctx.lineTo(x + H + (t * 30) % 90, 0); ctx.stroke(); } ctx.restore(); }
function shot2(t) {
  const t0 = T.s2; blueBG(t, '#2a0f18', '#5a1a22');
  const pos = lerp(20, 14, ease(seg(t, 7.6, 8.4)));
  ctx.save(); const k = eBack(seg(t, t0, t0 + 0.3)); ctx.translate(540, 700); ctx.scale(k, k); ctx.translate(-540, -700);
  const [ex, ey] = tableCard(t, 'PREMIER LEAGUE 2014/15', pos, 1, { zone: true, rowCol: pos > 17.5 ? '#e23b2e' : '#1747a6' });
  ctx.restore();
  if (t < 8.2) stamp(540, 1470, 'BOTTOM OF THE LEAGUE', seg(t, t0 + 0.4, t0 + 0.55), '#e23b2e', -4, 54); else stamp(540, 1470, 'SURVIVED!', seg(t, 8.2, 8.35), '#2fa36b', -4, 64);
  // nervous fan
  const fk = Object.assign(kit('lei'), { hair: 'flat', hairCol: '#5a3a20', skin: SK.fair, front: true, expr: t > 8.2 ? 'joy' : 'shock', scarfless: 1 });
  man(540, 2060, 1.4, t > 8.2 ? F_ARMS_UP : { tor: -90, head: 4, fx: 0, lL1: 98, lL2: 92, lR1: 82, lR2: 88, aL1: 20, aL2: -95, aR1: 160, aR2: -85 }, fk);
}
// ---------- S3: Claudio Ranieri ----------
function pressBG(t) {
  ctx.fillStyle = '#e8ecf3'; ctx.fillRect(0, 0, W, 1200);
  ctx.font = 'italic 900 34px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  for (let r = 0; r < 14; r++) for (let i = -1; i < 5; i++) { const x = i * 340 + (r % 2) * 170, y = 50 + r * 86; ctx.fillStyle = r % 2 ? '#1747a6' : '#7a8aa8'; ctx.fillText(r % 2 ? 'LEICESTER CITY' : 'KING POWER', x, y); }
  ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(0, 0, W, 1200);
}
function journalists(t, y) { const R = rng(91);
  for (let i = 0; i < 6; i++) { const x = 80 + i * 186 + (R() - 0.5) * 40, s = 1.35 + R() * 0.2;
    const lk = Object.assign(kit('casual'), { top: ['#3b4252', '#5a4636', '#2d3a5a', '#6a2f2f', '#3a5a40', '#4a4a4a'][i], hair: 'long', hairCol: ['#2a1a10', '#6a4a2a', '#111', '#a07840', '#3a2a1a', '#8a8a8a'][i], skin: [SK.fair, SK.med, SK.pale, SK.tan, SK.dark, SK.fair][i], back: true, front: true });
    drawMan(x, y + R() * 30, s, { tor: -90, head: 0, fx: 0, lL1: 96, lL2: 92, lR1: 84, lR2: 88, aL1: -60, aL2: -100, aR1: -120, aR2: -80 }, lk);
    // camera held up
    if (i % 2 === 0) { ctx.fillStyle = '#1c1c1c'; ctx.strokeStyle = INK; ctx.lineWidth = 4; rrect(x - 46, y - 330 * s / 1.4, 92, 60, 10); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#4a5468'; ctx.beginPath(); ctx.arc(x, y - 300 * s / 1.4, 20, 0, 7); ctx.fill(); ctx.stroke(); if (((t * 3 + i * 1.7) % 2.2) < 0.12) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(x, y - 300 * s / 1.4, 0, x, y - 300 * s / 1.4, 160); g.addColorStop(0, 'rgba(255,255,255,0.95)'); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(x - 160, y - 300 * s / 1.4 - 160, 320, 320); ctx.restore(); } } }
}
function shot3(t) {
  const t0 = T.s3, u = ease(seg(t, t0, T.s4));
  ctx.save(); const z = lerp(1.0, 1.06, u); ctx.translate(540, 800); ctx.scale(z, z); ctx.translate(-540, -800);
  pressBG(t);
  const rk = Object.assign(kit('suit'), RANIERI, { front: true, expr: seg(t, t0 + 0.3, t0 + 0.5) > 0.5 ? 'smile' : 'think', gaze: [0, 0] });
  man(540, 1300, 2.3, { tor: -90, head: 0, fx: 0, lL1: 96, lL2: 92, lR1: 84, lR2: 88, aL1: 60, aL2: 10, aR1: 120, aR2: 170 }, rk);
  // desk + microphones
  ctx.fillStyle = '#1747a6'; ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.fillRect(-20, 1010, W + 40, 190); ctx.strokeRect(-20, 1010, W + 40, 190);
  ctx.fillStyle = '#123a8a'; ctx.fillRect(-20, 1010, W + 40, 26); ctx.fillStyle = '#fff'; ctx.font = 'italic 900 44px Inter'; ctx.textAlign = 'center'; ctx.fillText('LEICESTER CITY', 540, 1120);
  for (const [x, col] of [[420, '#d8202f'], [500, '#1c1c1c'], [580, '#f5c518'], [660, '#1c1c1c']]) { ctx.strokeStyle = '#2a2a2a'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x, 1010); ctx.lineTo(540 + (x - 540) * 0.35, 900); ctx.stroke(); ctx.fillStyle = col; ctx.strokeStyle = INK; ctx.lineWidth = 4; rrect(540 + (x - 540) * 0.35 - 14, 870, 28, 44, 12); ctx.fill(); ctx.stroke(); }
  ctx.restore();
  ctx.fillStyle = '#20242e'; ctx.fillRect(0, 1200, W, 720); noiseRect(0, 1200, W, 720, 17, 900, 'rgba(255,255,255,0.04)', 4);
  journalists(t, 1960);
  tag(540, 150, 'NEW MANAGER', seg(t, t0 + 0.05, t0 + 0.25), '#ffffff', INK, 52, -3);
  const k = seg(t, 9.15, 9.35); if (k > 0) { tag(600, 270, 'CLAUDIO RANIERI', k, '#ffd23f', INK, 64, -3); flagBox(150, 280, 100, 'ita', -6, k); }
}
// ---------- S4: the pizza promise ----------
function lockerRoom(t) {
  ctx.fillStyle = '#163a86'; ctx.fillRect(0, 0, W, 1250);
  for (let i = 0; i < 6; i++) { const x = 20 + i * 180; ctx.fillStyle = '#1d4aa6'; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.fillRect(x, 120, 160, 900); ctx.strokeRect(x, 120, 160, 900);
    ctx.fillStyle = '#0f2a66'; ctx.fillRect(x + 10, 130, 140, 40); ctx.fillStyle = '#fff'; ctx.font = '900 30px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(['1', '5', '9', '14', '26', '11'][i], x + 80, 152);
    // hanging shirt
    ctx.fillStyle = '#1747a6'; ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x + 40, 220); ctx.lineTo(x + 120, 220); ctx.lineTo(x + 150, 260); ctx.lineTo(x + 128, 280); ctx.lineTo(x + 120, 270); ctx.lineTo(x + 120, 400); ctx.lineTo(x + 40, 400); ctx.lineTo(x + 40, 270); ctx.lineTo(x + 32, 280); ctx.lineTo(x + 10, 260); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.fillText(['1', '5', '9', '14', '26', '11'][i], x + 80, 330);
    ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 3; for (let v = 0; v < 6; v++) { ctx.beginPath(); ctx.moveTo(x + 60 + v * 8, 900); ctx.lineTo(x + 60 + v * 8, 960); ctx.stroke(); } }
  noiseRect(0, 0, W, 1250, 51, 900, 'rgba(255,255,255,0.04)', 3);
  // bench
  ctx.fillStyle = '#8a5a34'; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.fillRect(0, 1030, W, 46); ctx.strokeRect(-10, 1030, W + 20, 46);
  tiles(0, 1076, W, 900, '#d9dde4', '#c5cad3', 72);
}
function pizzaBox(hand, k = 1) { const [x, y] = hand; ctx.save(); ctx.translate(x - 10, y - 20); ctx.fillStyle = '#e6cfa0'; ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-60, 0); ctx.lineTo(60, 0); ctx.lineTo(48, 20); ctx.lineTo(-48, 20); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); pizza(x - 10, y - 30, 50 * k, 0); }
function shot4(t) {
  const t0 = T.s4; lockerRoom(t);
  const up = eOut(seg(t, t0 + 0.6, t0 + 1.0));
  const rk = Object.assign(kit('suit'), RANIERI, { front: true, expr: t > 12.6 ? 'wink' : 'smile' });
  // players on the bench, drooling
  const drool = t > 11.8;
  const pl = [[140, VARDY, 'shock'], [330, KANTE, 'joy'], [520, MORGAN, 'shock']];
  for (const [x, who, ex] of pl) { const lk = LEI(who, { front: true, expr: drool ? ex : 'smile', gaze: [0.2 * Math.sign(540 - x), -0.5] }); drawMan(x, 1030, 1.6, F_SIT, lk); }
  man(760, 1200, 2.0, mixPose(F_STAND, F_HOLD_OUT, up), Object.assign(rk, { holdItem: h => { if (up > 0.05) { ctx.save(); ctx.globalAlpha = up; pizzaBox(h); ctx.restore(); } } }));
  // promise card
  const k = seg(t, 12.0, 12.25); if (k > 0) { const s = eBack(k); ctx.save(); ctx.translate(540, 1620); ctx.rotate(-3 * D2R); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; rrect(-400 + 10, -130 + 12, 800, 260, 26); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = INK; ctx.lineWidth = 8; rrect(-400, -130, 800, 260, 26); ctx.fill(); ctx.stroke();
    ctx.fillStyle = INK; ctx.font = 'italic 900 64px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('CLEAN SHEET', -80, -40); ctx.fillStyle = '#1747a6'; ctx.font = 'italic 900 50px Inter'; ctx.fillText('(0 GOALS CONCEDED)', -80, 40);
    ctx.fillStyle = INK; ctx.font = '900 80px Inter'; ctx.fillText('=', 205, 0); pizza(310, 0, 70, t); ctx.restore(); }
  tag(540, 140, 'THE DEAL', seg(t, t0 + 0.1, t0 + 0.3), '#ffd23f', INK, 60, -3);
}
// ---------- S5: Jamie Vardy – hero, factory, non-league ----------
function heroShot(t, t0, t1, who, look, label, num, pose) {
  const u = ease(seg(t, t0, t1));
  const c = lookCam(lerp(-6, -4, u), 1.6, 26, 0, 4, 0, 900, H * 0.42);
  kpF(c, t, { cheer: true }, []);
  blurAll(7, 0.25);
  const g = ctx.createRadialGradient(540, 760, 60, 540, 760, 620); g.addColorStop(0, 'rgba(120,180,255,0.45)'); g.addColorStop(1, 'rgba(120,180,255,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  shadowAt(540, 1170, 200);
  const k = eBack(seg(t, t0, t0 + 0.3));
  ctx.save(); ctx.translate(540, 1170); ctx.scale(k, k); man(0, 0, 2.6, pose, look); ctx.restore();
  tag(540, 1580, label, seg(t, t0 + 0.15, t0 + 0.35), '#ffd23f', INK, 70, -3);
  if (num) { const kk = seg(t, t0 + 0.3, t0 + 0.5); if (kk > 0) { ctx.save(); ctx.globalAlpha = kk; bigText(880, 300, num, kk, 150, '#ffffff', 6); ctx.restore(); } }
}
function factoryBG(t) {
  brickWall(0, 0, W, 1250, '#7a4636', 12);
  // windows with grime
  for (let i = 0; i < 3; i++) { const x = 70 + i * 340; ctx.fillStyle = '#3a3a33'; ctx.fillRect(x, 90, 260, 320); for (let a = 0; a < 3; a++) for (let b = 0; b < 4; b++) { ctx.fillStyle = 'rgba(230,220,180,0.55)'; ctx.fillRect(x + 10 + a * 84, 100 + b * 76, 76, 68); } }
  // big machine
  ctx.fillStyle = '#56636a'; ctx.strokeStyle = INK; ctx.lineWidth = 6; rrect(40, 500, 330, 520, 16); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#e2b13a'; ctx.fillRect(40, 560, 330, 30); ctx.fillStyle = '#2a2f33'; for (let i = 0; i < 6; i++) ctx.fillRect(40, 560 + i * 9, 330, 3);
  for (const [x, y, r] of [[120, 720, 50], [270, 760, 34], [200, 900, 40]]) { ctx.save(); ctx.translate(x, y); ctx.rotate(t * 2); ctx.fillStyle = '#8a969c'; ctx.beginPath(); for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, rr = i % 2 ? r : r * 0.8; ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#56636a'; ctx.beginPath(); ctx.arc(0, 0, r * 0.3, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); }
  // pipes
  ctx.strokeStyle = '#3a454b'; ctx.lineWidth = 26; ctx.beginPath(); ctx.moveTo(1080, 470); ctx.lineTo(760, 470); ctx.lineTo(760, 0); ctx.stroke(); ctx.strokeStyle = '#6a777e'; ctx.lineWidth = 12; ctx.stroke();
  // conveyor / workbench
  ctx.fillStyle = '#2f3438'; ctx.fillRect(330, 1000, 760, 60); ctx.fillStyle = '#4a5156'; ctx.fillRect(330, 990, 760, 16);
  for (let x = 340 - (t * 120) % 70; x < W; x += 70) { ctx.fillStyle = '#23272a'; ctx.beginPath(); ctx.arc(x, 1032, 12, 0, 7); ctx.fill(); }
  for (let i = 0; i < 6; i++) { const x = 1100 - ((t * 120 + i * 190) % 900); if (x < 360) continue; ctx.save(); ctx.translate(x, 978); ctx.fillStyle = '#f3efe2'; ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-40, 0); ctx.lineTo(30, 0); ctx.lineTo(30, -40); ctx.lineTo(16, -40); ctx.lineTo(16, -12); ctx.lineTo(-40, -12); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }
  ctx.fillStyle = '#3a3a38'; ctx.fillRect(0, 1060, W, 900); noiseRect(0, 1060, W, 860, 13, 1600, 'rgba(255,255,255,0.05)', 4); noiseRect(0, 1060, W, 860, 14, 400, 'rgba(0,0,0,0.12)', 10);
  ctx.strokeStyle = '#e2b13a'; ctx.lineWidth = 16; ctx.setLineDash([40, 30]); ctx.beginPath(); ctx.moveTo(0, 1500); ctx.lineTo(W, 1500); ctx.stroke(); ctx.setLineDash([]);
}
function nonLeagueBG(t, c) {
  // overcast sky, terraced houses, small covered stand, wooden fence, muddy pitch
  const g = ctx.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, '#8d97a3'); g.addColorStop(1, '#c9cfd4'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 900);
  const R = rng(61); for (let i = 0; i < 8; i++) { ctx.fillStyle = 'rgba(235,238,242,0.55)'; const x = R() * W, y = 80 + R() * 300, s = 60 + R() * 80; ctx.beginPath(); ctx.ellipse(x, y, s * 2, s * 0.5, 0, 0, 7); ctx.ellipse(x + s * 0.6, y - s * 0.3, s, s * 0.55, 0, 0, 7); ctx.fill(); }
  ctx.fillStyle = '#6f7d6a'; ctx.beginPath(); ctx.moveTo(0, 620); for (let x = 0; x <= W; x += 60) ctx.lineTo(x, 600 - 40 * Math.sin(x * 0.006) - 20 * Math.sin(x * 0.02)); ctx.lineTo(W, 760); ctx.lineTo(0, 760); ctx.fill();
  for (let i = 0; i < 9; i++) { const x = -20 + i * 130, h = 120 + (i % 3) * 20; ctx.fillStyle = ['#9a5a44', '#a86a50', '#8a4e3a'][i % 3]; ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.fillRect(x, 720 - h, 128, h); ctx.strokeRect(x, 720 - h, 128, h); ctx.fillStyle = '#4a3a34'; ctx.beginPath(); ctx.moveTo(x - 6, 720 - h); ctx.lineTo(x + 64, 720 - h - 50); ctx.lineTo(x + 134, 720 - h); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#dfe6ea'; for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) ctx.fillRect(x + 20 + a * 60, 720 - h + 20 + b * 50, 30, 34); ctx.fillStyle = '#5a3a30'; ctx.fillRect(x + 90, 690 - h - 40, 14, 26); }
  // stand
  ctx.fillStyle = '#3d4a5a'; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(560, 640); ctx.lineTo(1060, 610); ctx.lineTo(1060, 640); ctx.lineTo(560, 670); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#d9d4c4'; ctx.fillRect(580, 665, 470, 120); ctx.strokeRect(580, 665, 470, 120); for (let x = 600; x < 1050; x += 110) { ctx.fillStyle = '#5a6470'; ctx.fillRect(x, 640, 8, 140); }
  for (let i = 0; i < 9; i++) { const x = 610 + i * 50, y = 720 + (i % 2) * 34; ctx.fillStyle = ['#d8202f', '#2a4a8a', '#3a3a3a', '#6a5a3a'][i % 4]; ctx.beginPath(); ctx.ellipse(x, y + 12, 14, 18, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#f2dccb'; ctx.beginPath(); ctx.arc(x, y - 10, 10, 0, 7); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke(); }
  // fence
  for (let x = 0; x < W; x += 34) { ctx.fillStyle = x % 68 ? '#7a5a3a' : '#6a4a2e'; ctx.fillRect(x, 770, 32, 90); } ctx.fillStyle = '#5a3e26'; ctx.fillRect(0, 790, W, 10); ctx.fillRect(0, 836, W, 10);
  ctx.fillStyle = '#ffffff'; ctx.fillRect(80, 784, 220, 50); ctx.fillStyle = '#2a4a8a'; ctx.font = 'italic 900 28px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('LOCAL BUTCHER', 190, 810);
  // pitch with mud
  const pg = ctx.createLinearGradient(0, 860, 0, H); pg.addColorStop(0, '#5f8a42'); pg.addColorStop(1, '#3f6a2e'); ctx.fillStyle = pg; ctx.fillRect(0, 860, W, H - 860);
  for (let i = 0; i < 7; i++) { ctx.fillStyle = i % 2 ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)'; ctx.fillRect(0, 860 + i * 160, W, 160); }
  noiseRect(0, 860, W, 1060, 62, 1600, 'rgba(30,50,20,0.25)', 4);
  const M = rng(63); for (let i = 0; i < 14; i++) { ctx.fillStyle = 'rgba(100,70,40,0.55)'; ctx.beginPath(); ctx.ellipse(M() * W, 900 + M() * 1000, 40 + M() * 90, 12 + M() * 26, 0, 0, 7); ctx.fill(); }
  // small goal at right
  ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(880, 1150); ctx.lineTo(880, 830); ctx.lineTo(1100, 800); ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 2; for (let y = 840; y < 1150; y += 22) { ctx.beginPath(); ctx.moveTo(880, y); ctx.lineTo(1080, y - 30); ctx.stroke(); } for (let x = 900; x < 1080; x += 22) { ctx.beginPath(); ctx.moveTo(x, 830 - (x - 880) * 0.13); ctx.lineTo(x, 1150); ctx.stroke(); }
  // floodlight pole
  ctx.fillStyle = '#7a8088'; ctx.fillRect(40, 150, 14, 700); ctx.fillStyle = '#3a3f46'; rrect(10, 120, 74, 50, 6); ctx.fill();
}
function shot5(t) {
  if (t < T.s5b) { heroShot(t, T.s5, T.s5b, VARDY, LEI(VARDY, { front: true, expr: 'smug' }), 'JAMIE VARDY', '#9', F_POINT); return; }
  if (t < T.s5c) {
    factoryBG(t);
    const ov = Object.assign(kit('overall'), VARDY, { num: null, front: true, expr: 'sad', gaze: [0.6, 0.4], holdItem: h => { ctx.save(); ctx.translate(h[0], h[1]); ctx.rotate(-0.3); ctx.fillStyle = '#f3efe2'; ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-30, 0); ctx.lineTo(26, 0); ctx.lineTo(26, -34); ctx.lineTo(14, -34); ctx.lineTo(14, -10); ctx.lineTo(-30, -10); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); } });
    man(520, 1180, 2.1, mixPose(F_WORK, F_STAND, 0.5 + 0.5 * Math.sin(t * 5)), ov);
    filterAll('sepia(0.55) contrast(1.05)');
    tag(540, 160, 'A FEW YEARS EARLIER', seg(t, T.s5b + 0.05, T.s5b + 0.25), '#ffffff', INK, 52, -3);
    tag(540, 1580, 'FACTORY WORKER', seg(t, 16.5, 16.7), '#ffd23f', INK, 70, -3);
    return;
  }
  nonLeagueBG(t);
  const t0 = T.s5c, kick = 18.75;
  const vx = lerp(160, 600, seg(t, t0, kick));
  const pose = t < kick - 0.15 ? runPose((t - t0) * 12, -80) : t < kick + 0.1 ? F_KICK_WIND : mixPose(F_PASS_BACK, F_VARDY_CEL, seg(t, kick + 0.4, kick + 0.7));
  const nl = Object.assign(kit('lei'), VARDY, { top: '#f2b632', shorts: '#1d2f6b', sockCol: '#f2b632', numCol: '#1d2f6b', collar: '#1d2f6b', num: 9, dir: 1, expr: t > kick + 0.3 ? 'joy' : 'focus' });
  shadowAt(vx, 1150, 90); man(vx, 1150, 1.6, pose, nl);
  const bx = t < kick ? vx + 70 : lerp(vx + 70, 1000, eOut(seg(t, kick, kick + 0.35))), by = t < kick ? 1132 : lerp(1132, 930, eOut(seg(t, kick, kick + 0.35)));
  ballAt(bx, by, 22, t * 9);
  tag(540, 160, 'NON-LEAGUE FOOTBALL', seg(t, t0 + 0.05, t0 + 0.25), '#ffffff', INK, 56, -3);
  stamp(540, 1620, 'GOAL!', seg(t, kick + 0.35, kick + 0.5), '#e23b2e', -8, 90);
}
Object.assign(KITS, {
  opp: { top: '#d8202f', shorts: '#ffffff', sockCol: '#d8202f', numCol: '#ffffff', shoe: '#141414', collar: '#ffffff' },
  opp2: { top: '#f4f4f4', shorts: '#141414', sockCol: '#141414', numCol: '#141414', shoe: '#141414', collar: '#141414' },
  opp3: { top: '#6a1f3a', shorts: '#6a1f3a', sockCol: '#6a1f3a', numCol: '#9fd0ff', shoe: '#141414', collar: '#9fd0ff' },
});
const OPPH = [['flat', '#2a1a10', SK.fair], ['curly', '#120c08', SK.med], ['flat', '#a07840', SK.pale], ['buzz', '#120c08', SK.dark]];
const oppLook = (team, i, extra) => Object.assign(kit(team), { hair: OPPH[i % 4][0], hairCol: OPPH[i % 4][1], skin: OPPH[i % 4][2], num: [4, 6, 3, 8][i % 4] }, extra);
// ---------- S6: Riyad Mahrez ----------
function priceTag(x, y, text, k, t) { if (k <= 0) return; const sw = Math.sin(t * 5) * 0.18; ctx.save(); ctx.translate(x, y); ctx.rotate(sw); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 50); ctx.stroke(); ctx.translate(0, 50); const s = eBack(k); ctx.scale(s, s);
  ctx.fillStyle = '#ffd23f'; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(120, 30); ctx.lineTo(120, 130); ctx.lineTo(-120, 130); ctx.lineTo(-120, 30); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(0, 22, 7, 0, 7); ctx.fill();
  ctx.font = 'italic 900 64px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 84); ctx.restore(); }
function shot6(t) {
  const t0 = T.s6, t1 = T.s7, u = seg(t, t0, t1);
  const mx = lerp(6, 23, u), mz = -0.6 + Math.sin(u * 9) * 0.5;
  const c = lookCam(mx - 1.2, 1.5, -7.2, mx + 0.6, 1.0, 0, 1250, H * 0.4);
  const ex = [];
  ex.push(fig(c, [mx, 0, mz], runPose(t * 12, -80), LEI(MAHREZ, { dir: 1, expr: 'smug' }), 1.1));
  ex.push(ballItem(c, [mx + 0.7, 0.17, mz + 0.1], t * 10));
  [[12.5, 1.0, 'opp', 0], [17.5, 1.3, 'opp', 1], [21.5, 1.1, 'opp', 2]].forEach(([dx, dz, team, i]) => {
    const tp = t0 + (dx - 6) / 17 * (t1 - t0) - 0.25, k = seg(t, tp, tp + 0.25), f = seg(t, tp + 0.3, tp + 0.7);
    const pose = k <= 0 ? mixPose(F_STAND, F_GK_READY, 0.5) : f <= 0 ? mixPose(F_STAND, F_TACKLE, k) : mixPose(F_TACKLE, F_FALL, f);
    ex.push(fig(c, [dx - 0.6 * k, -0.45 * f, dz], pose, oppLook(team, i, { dir: -1, expr: k > 0 ? 'shock' : 'focus' }), 1.1));
  });
  kpF(c, t, {}, ex);
  const qh = P(c, [mx, 2.25, mz]); if (qh) priceTag(qh[0] + 120, qh[1] - 260, '£400K', seg(t, 22.1, 22.35), t);
  tag(540, 1580, 'RIYAD MAHREZ', seg(t, t0 + 0.1, t0 + 0.3), '#ffd23f', INK, 70, -3);
  tag(540, 1710, 'LEFT WING · #26', seg(t, t0 + 0.4, t0 + 0.6), '#ffffff', INK, 44, 2);
  stamp(540, 240, 'BARGAIN!', seg(t, 23.3, 23.45), '#e23b2e', -8, 84);
}
// ---------- S7: N'Golo Kanté – everywhere ----------
function puff(q, k, r) { if (k <= 0 || k >= 1) return; ctx.save(); ctx.globalAlpha = 1 - k; ctx.fillStyle = '#fff'; ctx.strokeStyle = INK; ctx.lineWidth = 3; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, d = r * (0.6 + k); ctx.beginPath(); ctx.arc(q[0] + Math.cos(a) * d, q[1] + Math.sin(a) * d * 0.5, r * 0.3 * (1 - k * 0.5), 0, 7); ctx.fill(); ctx.stroke(); } ctx.restore(); }
const KAN_SPOTS = [[-4.5, 0.5, 24.45], [2.5, -3.5, 24.95], [-1, 4, 25.4], [5, 1.5, 25.85], [-6.5, -3.2, 26.3]];
function shot7(t) {
  const t0 = T.s7, u = ease(seg(t, t0, T.s8));
  const c = lookCam(lerp(-1.5, 1.5, u), 4.2, -11.5, -0.5, 0.3, 0.8, 1250, H * 0.4);
  const ex = [];
  KAN_SPOTS.forEach(([x, z, tp], i) => {
    const k = eBack(seg(t, tp, tp + 0.25)); const ox = x + 1.6, oz = z + 0.3;
    const steal = seg(t, tp + 0.15, tp + 0.4);
    ex.push(fig(c, [ox, 0, oz], steal > 0 ? mixPose(F_STAND, F_SHRUG, steal) : runPose(t * 10 + i, -80), oppLook(i % 2 ? 'opp2' : 'opp3', i, { dir: -1, expr: steal > 0 ? 'shock' : 'focus' }), 1.1));
    const bx = lerp(ox - 0.7, x + 0.6, steal); ex.push(ballItem(c, [bx, 0.17, lerp(oz, z, steal)], t * 6 + i));
    if (k > 0) ex.push(fig(c, [x, 0, z], t < tp + 0.4 ? F_TACKLE : mixPose(F_STAND, F_ARMS_UP, 0.25 * (1 + Math.sin(t * 6 + i))), LEI(KANTE, { dir: 1, expr: 'joy' }), 1.0 * k));
  });
  kpF(c, t, {}, ex);
  KAN_SPOTS.forEach(([x, z, tp]) => { const q = P(c, [x, 1, z]); if (q) puff(q, seg(t, tp, tp + 0.45), 60); });
  tag(540, 1580, "N'GOLO KANTÉ", seg(t, t0 + 0.1, t0 + 0.3), '#ffd23f', INK, 70, -3);
  tag(540, 1710, 'MIDFIELD · #14', seg(t, t0 + 0.4, t0 + 0.6), '#ffffff', INK, 44, 2);
  stamp(540, 240, 'EVERYWHERE!', seg(t, 26.4, 26.55), '#e23b2e', -8, 84);
}
// ---------- S8: Schmeichel save, Morgan header ----------
function shot8(t) {
  if (t < T.s8b) {
    const t0 = T.s8, u = ease(seg(t, t0, T.s8b));
    const c = lookCam(-42.5, 1.3, -3.2, -52.5, 1.15, lerp(0.9, 1.2, u), 1950, H * 0.4);
    const sdir = (P(c, [-51.3, 1, 1])[0] > P(c, [-51.3, 1, 0])[0]) ? 1 : -1;
    const ex = [];
    const tk = 27.6, catchT = 28.15, dv = seg(t, 27.85, catchT);
    const sz = lerp(0.2, 2.2, eOut(dv)), sy = Math.sin(dv * Math.PI) * 0.5 + (t > catchT ? -0.45 * seg(t, catchT, catchT + 0.3) : 0) + 0.2 * dv;
    ex.push(fig(c, [-51.3, sy, sz], dv > 0 ? mixPose(F_GK_READY, F_DIVE, eOut(dv)) : F_GK_READY, LEI(SCHMEI, { dir: dv > 0 ? sdir : -1, expr: dv > 0 ? 'strain' : 'focus' }), 1.1));
    const b0 = [-38, 0.2, -2], b1 = [-51.0, 1.45, 2.55];
    let bp; if (t < tk) bp = b0; else if (t < catchT) { const k = seg(t, tk, catchT); bp = [lerp(b0[0], b1[0], k), lerp(b0[1], b1[1], k) + Math.sin(k * Math.PI) * 1.2, lerp(b0[2], b1[2], k)]; } else bp = [b1[0], b1[1] + sy - (Math.sin(Math.PI) * 0.5 + 0.2) - 0.45 * seg(t, catchT, catchT + 0.3) + 0.45 * seg(t, catchT, catchT + 0.3), sz + 0.35];
    ex.push(ballItem(c, bp, t * 8));
    ex.push(fig(c, [-38.7, 0, -2.2], t < tk ? F_KICK_WIND : F_PASS_BACK, oppLook('opp', 1, { dir: -1, expr: t > catchT ? 'shock' : 'focus' }), 1.05));
    kpF(c, t, {}, ex);
    tag(540, 1580, 'KASPER SCHMEICHEL', seg(t, t0 + 0.1, t0 + 0.3), '#ffd23f', INK, 64, -3);
    tag(540, 1710, 'GOALKEEPER · #1', seg(t, t0 + 0.4, t0 + 0.6), '#ffffff', INK, 44, 2);
    stamp(540, 240, 'SAVED!', seg(t, catchT + 0.05, catchT + 0.2), '#2fa36b', -8, 90);
    return;
  }
  const t0 = T.s8b, u = ease(seg(t, t0, T.s9));
  const c = lookCam(-30, 1.2, -6.2, -33, 1.9, 0, 1100, H * 0.42);
  const ex = [];
  const jt = 29.55, j = Math.sin(clamp((t - jt) / 0.6) * Math.PI);
  ex.push(fig(c, [-33, j * 0.7, 0], t < jt ? F_GK_READY : mixPose(F_STAND, F_HEADER, j), LEI(MORGAN, { dir: 1, expr: t > jt + 0.2 ? 'strain' : 'focus' }), 1.18));
  ex.push(fig(c, [-34.6, j * 0.4, 0.8], t < jt ? F_GK_READY : mixPose(F_STAND, F_HEADER, j * 0.8), oppLook('opp', 3, { dir: 1, expr: 'focus' }), 1.05));
  const hb = [-32.45, 0.74 * 1.18 + 0.7 + 0.95, 0];
  const bp = t < jt + 0.3 ? [lerp(-24, hb[0], seg(t, t0, jt + 0.3)), lerp(4, hb[1], seg(t, t0, jt + 0.3)), 0] : [hb[0] + 12 * (t - jt - 0.3), hb[1] + 9 * (t - jt - 0.3) - 4.9 * (t - jt - 0.3) ** 2, -1.5 * (t - jt - 0.3)];
  ex.push(ballItem(c, bp, t * 8));
  kpF(c, t, {}, ex);
  tag(540, 1580, 'WES MORGAN', seg(t, t0 + 0.1, t0 + 0.3), '#ffd23f', INK, 70, -3);
  tag(540, 1710, 'CAPTAIN · #5', seg(t, t0 + 0.4, t0 + 0.6), '#ffffff', INK, 44, 2);
  stamp(540, 240, 'CLEARED!', seg(t, jt + 0.35, jt + 0.5), '#2fa36b', -8, 84);
}
// ---------- S9: Vardy – 11 games in a row ----------
function shot9(t) {
  const t0 = T.s9, u = ease(seg(t, t0, T.s10));
  const vx = lerp(-23, -28.0, u);
  const c = lookCam(-31.6, 1.2, -0.8, -26, 1.0, 0.2, 1100, H * 0.45);
  const ex = [];
  const arms = { tor: -90, head: -12, fx: 0, lL1: 100, lL2: 92, lR1: 80, lR2: 88, aL1: 178, aL2: 182, aR1: 2, aR2: -2 };
  const rp = runFront(t * 11); const pose = mixPose(rp, Object.assign({}, rp, { aL1: 178, aL2: 182, aR1: 2, aR2: -2, head: -12 }), 0.9);
  ex.push(fig(c, [vx, 0, 0.2], pose, LEI(VARDY, { front: true, expr: 'laugh' }), 1.05));
  kpF(c, t, { cheer: true }, ex);
  // counter panel
  const n = Math.min(11, Math.floor(seg(t, t0 + 0.2, 33.2) * 11 + (t > t0 + 0.2 ? 1 : 0)));
  const k = eBack(seg(t, t0, t0 + 0.25)); if (k > 0) { ctx.save(); ctx.translate(540, 300); ctx.scale(k, k); ctx.rotate(-2 * D2R);
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; rrect(-450 + 10, -190 + 12, 900, 380, 28); ctx.fill(); ctx.fillStyle = '#10183a'; ctx.strokeStyle = INK; ctx.lineWidth = 8; rrect(-450, -190, 900, 380, 28); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.font = 'italic 900 50px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('SCORED IN', 0, -140);
    for (let i = 0; i < 11; i++) { const x = -375 + i * 75, on = i < n; ctx.globalAlpha = on ? 1 : 0.25; if (on) ballAt(x, -40, 30, i); else { ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, -40, 30, 0, 7); ctx.stroke(); } ctx.globalAlpha = 1; }
    ctx.fillStyle = '#ffd23f'; ctx.font = 'italic 900 96px Inter'; ctx.fillText(`${n} GAMES`, 0, 80); ctx.restore(); }
  stamp(540, 1610, 'PREMIER LEAGUE RECORD', seg(t, 33.4, 33.55), '#e23b2e', -5, 56);
}
// ---------- S10: top at Christmas ----------
function shot10(t) {
  const t0 = T.s10; blueBG(t, '#0c2457', '#1d56c0'); snow(t, 4, 70);
  ctx.save(); const k = eBack(seg(t, t0, t0 + 0.3)); ctx.translate(540, 700); ctx.scale(k, k); ctx.translate(-540, -700);
  const [ex, ey] = tableCard(t, 'CHRISTMAS 2015', 1, 1, { top: true }); santaHat(ex - 10, ey - 34, 0.75, 0.25);
  ctx.restore();
  stamp(540, 1470, 'TOP OF THE LEAGUE', seg(t, t0 + 0.35, t0 + 0.5), '#2fa36b', -4, 56);
  const rk = Object.assign(kit('suit'), RANIERI, { front: true, expr: 'joy' });
  const hip = [540, 2080 - 132 * 1.3]; man(540, 2080, 1.3, F_ARMS_UP, rk);
  santaHat(540, hip[1] - (100 + 66 * 0.82) * 1.3 - 66 * 1.3 * 0.55, 0.8, -0.15);
  snow(t + 3, 8, 30);
}
// ---------- S11-S13: Vardy's living room ----------
function tvPicture(t, x, y, w, h, sc, ev) { // broadcast: pitch in perspective, players, scoreboard
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#2a3550'); g.addColorStop(0.28, '#3a4a66'); g.addColorStop(0.3, '#3f8a3a'); g.addColorStop(1, '#2f7a2e'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  // crowd band
  const R = rng(77); for (let i = 0; i < 260; i++) { ctx.fillStyle = CROWD_PAL.tv[i % 6]; ctx.fillRect(x + R() * w, y + h * (0.06 + R() * 0.2), 5, 6); }
  for (let i = 0; i < 8; i++) { ctx.fillStyle = i % 2 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'; ctx.fillRect(x + i * w / 8, y + h * 0.3, w / 8, h * 0.7); }
  ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = Math.max(2, w / 300); ctx.beginPath(); ctx.moveTo(x, y + h * 0.36); ctx.lineTo(x + w, y + h * 0.36); ctx.moveTo(x + w * 0.5, y + h * 0.36); ctx.lineTo(x + w * 0.5, y + h); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(x + w * 0.5, y + h * 0.66, w * 0.14, h * 0.16, 0, 0, 7); ctx.stroke();
  // goal on the right edge
  const gx = x + w * 0.88, gy = y + h * 0.42; ctx.strokeStyle = '#fff'; ctx.lineWidth = Math.max(3, w / 200); ctx.strokeRect(gx, gy, w * 0.1, h * 0.22);
  ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 1.5; for (let i = 1; i < 6; i++) { ctx.beginPath(); ctx.moveTo(gx + i * w * 0.1 / 6, gy); ctx.lineTo(gx + i * w * 0.1 / 6, gy + h * 0.22); ctx.stroke(); }
  // players as little figures
  const pr = Math.max(5, w / 90);
  const pl = [[0.3, 0.55, 0], [0.42, 0.48, 1], [0.55, 0.7, 0], [0.62, 0.52, 1], [0.7, 0.62, 1], [0.78, 0.5, 0], [0.82, 0.58, 1], [0.92, 0.53, 1], [0.48, 0.8, 0], [0.68, 0.82, 1]];
  pl.forEach(([px, py, tm], i) => { const xx = x + w * (px + 0.01 * Math.sin(t * 2 + i)), yy = y + h * py; ctx.fillStyle = tm ? '#f4f4f4' : '#1d3fa0'; ctx.strokeStyle = INK; ctx.lineWidth = 1.5; rrect(xx - pr, yy - pr * 2.2, pr * 2, pr * 2.4, pr * 0.6); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#f2d2b8'; ctx.beginPath(); ctx.arc(xx, yy - pr * 2.8, pr * 0.75, 0, 7); ctx.fill(); ctx.stroke(); });
  if (ev) { const k = ev.k; const sx = x + w * 0.62, sy = y + h * 0.6, ex2 = gx + w * 0.02, ey2 = gy + h * 0.04; const bx = lerp(sx, ex2, k) , by = lerp(sy, ey2, k) - Math.sin(k * Math.PI) * h * 0.18; if (k > 0 && k < 1) { ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 3; ctx.setLineDash([6, 6]); ctx.beginPath(); for (let i = 0; i <= 20; i++) { const kk = k * i / 20; const xx = lerp(sx, ex2, kk), yy = lerp(sy, ey2, kk) - Math.sin(kk * Math.PI) * h * 0.18; i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); ctx.setLineDash([]); } ctx.fillStyle = '#fff'; ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(k >= 1 ? ex2 : bx, k >= 1 ? ey2 : by, pr * 0.9, 0, 7); ctx.fill(); ctx.stroke(); }
  // scoreboard
  const fs = Math.max(18, w * 0.04); ctx.font = `900 ${fs}px Inter`; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
  const tw1 = ctx.measureText(`CHE ${sc[0]}–${sc[1]} TOT`).width, tw2 = ctx.measureText(sc[2]).width;
  const bw = fs * 1.0 + tw1 + fs * 0.7 + tw2 + fs * 0.6, bh = fs * 1.6, bx0 = x + w * 0.04, by0 = y + h * 0.05;
  ctx.fillStyle = 'rgba(12,16,30,0.92)'; rrect(bx0, by0, bw, bh, 6); ctx.fill();
  ctx.fillStyle = '#1d3fa0'; ctx.fillRect(bx0, by0, fs * 0.35, bh); ctx.fillStyle = '#f4f4f4'; ctx.fillRect(bx0 + fs * 0.35, by0, fs * 0.35, bh);
  ctx.fillStyle = '#fff'; ctx.fillText(`CHE ${sc[0]}–${sc[1]} TOT`, bx0 + fs * 1.0, by0 + bh / 2 + 1);
  ctx.fillStyle = '#ffd23f'; ctx.fillText(sc[2], bx0 + fs * 1.7 + tw1, by0 + bh / 2 + 1);
  ctx.fillStyle = 'rgba(255,255,255,0.05)'; for (let yy = y; yy < y + h; yy += 4) ctx.fillRect(x, yy, w, 1);
  ctx.restore();
}
function livingRoom(t) {
  wallpaper(0, 0, W, 1250, '#e9dcc4', '#e2d3b8', 'rgba(150,110,70,0.14)', 31);
  // window with night street
  ctx.fillStyle = '#16203a'; ctx.fillRect(-10, 160, 120, 520); ctx.fillStyle = '#f2c86a'; for (let i = 0; i < 4; i++) ctx.fillRect(20, 220 + i * 110, 26, 36);
  ctx.fillStyle = '#8a2f3a'; ctx.fillRect(100, 130, 40, 580); ctx.fillRect(-10, 130, 30, 580);
  // picture frames + shelf
  ctx.fillStyle = '#6a4024'; ctx.fillRect(960, 300, 120, 20);
  for (const [x, y, w, h, c1] of [[970, 180, 90, 110, '#1747a6'], [180, 760, 0, 0, '']]) if (w) { ctx.fillStyle = '#c99a3a'; ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.fillRect(x, y, w, h); ctx.strokeRect(x, y, w, h); ctx.fillStyle = c1; ctx.fillRect(x + 10, y + 10, w - 20, h - 20); ctx.fillStyle = '#fff'; ctx.font = '900 34px Inter'; ctx.textAlign = 'center'; ctx.fillText('9', x + w / 2, y + h / 2 + 4); }
  // lamp
  ctx.fillStyle = '#3a2a1a'; ctx.fillRect(1010, 420, 10, 420); ctx.fillStyle = '#f2dca0'; ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(975, 420); ctx.lineTo(1055, 420); ctx.lineTo(1035, 350); ctx.lineTo(995, 350); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const lg = ctx.createRadialGradient(1015, 400, 10, 1015, 400, 260); lg.addColorStop(0, 'rgba(255,200,120,0.35)'); lg.addColorStop(1, 'rgba(255,200,120,0)'); ctx.fillStyle = lg; ctx.fillRect(755, 140, 520, 520); ctx.restore();
  // TV cabinet
  ctx.fillStyle = '#4a2f1d'; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.fillRect(170, 700, 740, 120); ctx.strokeRect(170, 700, 740, 120); ctx.fillStyle = '#3a2214'; ctx.fillRect(190, 720, 340, 80); ctx.fillRect(550, 720, 340, 80);
}
function tvFrame(x, y, w, h) { ctx.fillStyle = '#121418'; ctx.strokeStyle = INK; ctx.lineWidth = 6; rrect(x - 18, y - 18, w + 36, h + 36, 12); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#2a2d33'; ctx.fillRect(x + w / 2 - 50, y + h + 18, 100, 30); }
function tvGlow(x, y, w, h, a) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(x + w / 2, y + h / 2, 50, x + w / 2, y + h / 2, w); g.addColorStop(0, `rgba(120,170,255,${a})`); g.addColorStop(1, 'rgba(120,170,255,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 1250); ctx.restore(); }
const SOFA_CREW = [[230, 'h1'], [430, VARDY], [640, MORGAN], [850, SCHMEI]];
const HOOD = { h1: { hair: 'flat', hairCol: '#5a3a1e', skin: SK.fair, stubble: 'rgba(90,60,30,0.4)' } };
const crewLook = (who, i, extra) => Object.assign(kit('casual'), { top: ['#2d4a7a', '#7d828c', '#f2f2f2', '#2b2b2f'][i], collar: null, num: null }, typeof who === 'string' ? HOOD[who] : who, { num: null, armband: null }, extra);
function sofa(y, front = false) {
  ctx.fillStyle = '#5a6b8a'; ctx.strokeStyle = INK; ctx.lineWidth = 7; rrect(60, y, 960, 230, 40); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#4d5d7a'; for (let i = 0; i < 3; i++) { rrect(90 + i * 305, y + 30, 290, 170, 26); ctx.fill(); ctx.stroke(); }
  noiseRect(60, y, 960, 230, 71, 500, 'rgba(255,255,255,0.05)', 3);
}
function shot11(t) {
  const t0 = T.s11;
  livingRoom(t);
  const tx = 210, ty = 200, tw = 660, th = 380;
  tvFrame(tx, ty, tw, th);
  const sc = t < 39.6 ? ['0', '2', 'HT'] : ['1', '2', "58'"];
  tvPicture(t, tx, ty, tw, th, sc, null);
  tvGlow(tx, ty, tw, th, 0.18);
  // players from behind on the sofa
  SOFA_CREW.forEach(([x, who], i) => { const lk = crewLook(who, i, { back: true, front: true }); drawMan(x, 1120 + (i % 2) * 6, 1.5, { tor: -90, head: Math.sin(t * 1.3 + i) * 4, fx: 0, lL1: 96, lL2: 92, lR1: 84, lR2: 88, aL1: 120, aL2: 100, aR1: 60, aR2: 80 }, lk); });
  sofa(1000);
  ctx.fillStyle = '#3a2a22'; ctx.fillRect(0, 1230, W, 690); woodFloor(1400, 1920, '#9a6a40', 9);
  // rug + coffee table with snacks
  ctx.fillStyle = '#8a2f3a'; ctx.beginPath(); ctx.ellipse(540, 1700, 520, 170, 0, 0, 7); ctx.fill(); ctx.strokeStyle = '#d9b26a'; ctx.lineWidth = 8; ctx.beginPath(); ctx.ellipse(540, 1700, 470, 140, 0, 0, 7); ctx.stroke();
  ctx.fillStyle = '#5a3a24'; ctx.strokeStyle = INK; ctx.lineWidth = 6; rrect(220, 1560, 640, 90, 16); ctx.fill(); ctx.stroke(); ctx.fillRect(250, 1650, 24, 110); ctx.fillRect(806, 1650, 24, 110);
  ctx.fillStyle = '#e6cfa0'; ctx.fillRect(280, 1528, 200, 34); ctx.strokeRect(280, 1528, 200, 34); pizza(380, 1520, 70, 0.5);
  for (const [x, c1] of [[560, '#d8202f'], [620, '#1d56c0'], [680, '#2fa36b']]) { ctx.fillStyle = c1; ctx.strokeStyle = INK; ctx.lineWidth = 4; rrect(x, 1480, 40, 80, 8); ctx.fill(); ctx.stroke(); }
  ctx.fillStyle = '#f2c86a'; ctx.beginPath(); ctx.ellipse(780, 1540, 60, 22, 0, 0, 7); ctx.fill(); ctx.stroke();
  tag(540, 110, 'MAY 2, 2016', seg(t, t0 + 0.05, t0 + 0.25), '#ffd23f', INK, 60, -3);
  tag(540, 1800, "AT VARDY'S HOUSE", seg(t, 40.4, 40.6), '#ffffff', INK, 56, 2);
  { const k = seg(t, 38.4, 38.6); if (k > 0) { const s = eBack(k) * 0.8; ctx.save(); ctx.translate(540, 520); ctx.scale(s, s); ctx.fillStyle = '#ffffff'; ctx.strokeStyle = INK; ctx.lineWidth = 6; rrect(-330, -50, 660, 100, 20); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#1d3fa0'; ctx.fillRect(-305, -30, 50, 60); ctx.strokeRect(-305, -30, 50, 60); ctx.strokeRect(255, -30, 50, 60); ctx.fillStyle = INK; ctx.font = 'italic 900 44px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('CHELSEA v SPURS', 0, 3); ctx.restore(); } }
}
function shot12(t) {
  const t0 = T.s12, z = lerp(1.0, 1.08, ease(seg(t, t0, T.s13)));
  ctx.fillStyle = '#121418'; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.translate(540, 680); ctx.scale(z, z); ctx.translate(-540, -680);
  const x = 40, y = 380, w = 1000, h = 600;
  tvFrame(x, y, w, h);
  const gk = seg(t, 43.6, 44.15);
  const sc = gk >= 1 ? ['2', '2', "83'"] : ['1', '2', "83'"];
  tvPicture(t, x, y, w, h, sc, t > 43.3 ? { k: gk } : null);
  if (gk >= 1) { const k = seg(t, 44.15, 44.3); ctx.save(); ctx.globalAlpha = 1 - k * 0.6; ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.fillRect(x, y, w, h); ctx.restore(); }
  ctx.restore();
  tvGlow(x, y, w, h, 0.12);
  tag(540, 190, 'SPURS MUST WIN', seg(t, t0 + 0.05, t0 + 0.25), '#ffffff', INK, 60, -3);
  // the lads from behind, leaning in
  ctx.save(); ctx.beginPath(); ctx.rect(0, 1400, W, 520); ctx.clip();
  SOFA_CREW.forEach(([xx, who], i) => { const lk = crewLook(who, i, { back: true, front: true }); const lean = gk >= 1 ? 0 : Math.sin(t * 8 + i) * 2; drawMan(xx * 1.1 - 54, 2080, 2.2, { tor: -90 + lean, head: 0, fx: 0, lL1: 96, lL2: 92, lR1: 84, lR2: 88, aL1: gk >= 1 ? -120 : 150, aL2: gk >= 1 ? -110 : -150, aR1: gk >= 1 ? -60 : 30, aR2: gk >= 1 ? -70 : -30 }, lk); });
  ctx.restore();
  stamp(540, 720, '2–2!', seg(t, 44.2, 44.35), '#e23b2e', -8, 120);
}
function shot13(t) {
  const t0 = T.s13;
  livingRoom(t);
  const tx = 210, ty = 200, tw = 660, th = 380; tvFrame(tx, ty, tw, th); tvPicture(t, tx, ty, tw, th, ['2', '2', 'FT'], null);
  sofa(1060);
  // jumping off the sofa, facing camera
  SOFA_CREW.forEach(([x, who], i) => { const ph = t * 9 + i * 1.3, j = Math.abs(Math.sin(ph)) * 40 * seg(t, t0, t0 + 0.2);
    const lk = crewLook(who, i, { front: true, expr: i % 2 ? 'laugh' : 'joy' });
    drawMan(x, 1010 - j, 1.45, mixPose(F_ARMS_UP, F_JUMP, 0.5 + 0.5 * Math.sin(ph)), lk); });
  ctx.fillStyle = '#3a2a22'; ctx.fillRect(0, 1230, W, 690); woodFloor(1400, 1920, '#9a6a40', 9);
  ctx.fillStyle = '#8a2f3a'; ctx.beginPath(); ctx.ellipse(540, 1700, 520, 170, 0, 0, 7); ctx.fill();
  // pizza slices flying
  for (let i = 0; i < 4; i++) { const k = t - t0, x = 200 + i * 230 + Math.sin(i) * 40, y = 1800 - 900 * k + 500 * k * k - i * 30; if (y < 1420) continue; pizza(x, y, 44, t * 4 + i); }
  confetti(t, t0);
  bigText(540, 1560, 'CHAMPIONS!', seg(t, t0 + 0.05, t0 + 0.2), 150, '#ffd23f', -4);
}
// ---------- S14: the trophy – 5000-1 ----------
const F_LIFT_SIDE = { tor: -90, head: -8, fx: 0.2, lL1: 100, lL2: 92, lR1: 80, lR2: 88, aL1: -130, aL2: -115, aR1: -40, aR2: -78 };
function shot14(t) {
  trophyScene(t, T.s14);
  bigText(540, 1600, '5000–1', seg(t, 46.75, 46.95), 200, '#ffd23f', -4);
  tag(540, 1800, 'PREMIER LEAGUE CHAMPIONS', seg(t, 47.6, 47.8), '#ffffff', INK, 46, 2);
}
function trophyScene(t, t0) {
  const c = lookCam(-2, 1.7, 30, 0, 6, 0, 900, H * 0.42);
  kpF(c, t, { cheer: true, flashes: true }, []);
  blurAll(6, 0.2);
  const back = [[110, MAHREZ], [455, KANTE], [830, VARDY], [990, SCHMEI]];
  back.forEach(([x, who], i) => { const j = Math.abs(Math.sin(t * 8 + i)) * 22; man(x, 1110 - j, 1.25, mixPose(F_ARMS_UP, F_JUMP, 0.5 + 0.5 * Math.sin(t * 8 + i)), LEI(who, { front: true, expr: i % 2 ? 'laugh' : 'joy' })); });
  man(290, 1200, 1.8, F_ARMS_UP, Object.assign(kit('suit'), RANIERI, { front: true, expr: 'laugh' }));
  const lift = eOut(seg(t, t0 + 0.1, t0 + 0.6)), gl = seg(t, t0 + 0.6, t0 + 1.0) * (1 - seg(t, t0 + 1.0, t0 + 1.4));
  man(620, 1200, 2.0, mixPose(F_STAND, F_LIFT_SIDE, lift), LEI(MORGAN, { front: true, expr: 'joy', holdItem: h => trophy(h[0] + 4, h[1] + 30, 0.62, gl) }));
  blueConfetti(t, t0 + 0.2);
}
// ---------- timeline ----------
const CUTS = [T.s2, T.s3, T.s4, T.s5, T.s6, T.s7, T.s8, T.s9, T.s10, T.s11, T.s12, T.s13, T.s14];
const SHOTS = [shot1, shot2, shot3, shot4, shot5, shot6, shot7, shot8, shot9, shot10, shot11, shot12, shot13, shot14];
const SUBCUTS = [T.s5b, T.s5c, T.s8b];
function renderMain(t) {
  ctx.save();
  let tc = -1; for (const x of [...CUTS, ...SUBCUTS]) if (t >= x && x > tc) tc = x;
  if (tc > 0) { const z = 1 + 0.07 * (1 - eOut(seg(t, tc, tc + 0.35))); ctx.translate(W / 2, H / 2); ctx.scale(z, z); ctx.translate(-W / 2, -H / 2); }
  const keys = [0, ...CUTS];
  let i = 0; for (let k = 0; k < keys.length; k++) if (t >= keys[k]) i = k;
  SHOTS[i](t);
  ctx.restore();
  vignette(0.3);
  for (const x of [...CUTS, ...SUBCUTS]) flash(t, x, 0.08);
  captions(t);
}

// ---------- HOOK: flash-forward to the trophy ----------
const HK = 4.2;
const HOOK_GROUPS = (() => { const g = []; for (const ln of HOOK_LINES) { const w = ln.words; let i = 0; while (i < w.length) { const n = (w[i][0].length + (w[i + 1] ? w[i + 1][0].length : 0) > 13) ? 1 : 2; const part = w.slice(i, i + n); g.push({ text: part.map(x => x[0]).join(' '), t0: part[0][1], t1: part[part.length - 1][2] }); i += n; } }
  for (let i = 0; i < g.length - 1; i++) g[i].t1 = Math.min(Math.max(g[i].t1, g[i + 1].t0 - 0.25), g[i + 1].t0); return g; })();
function hookCaptions(t) {
  const g = HOOK_GROUPS.find(x => t >= x.t0 - 0.03 && t < x.t1 + 0.12); if (!g) return;
  const k = seg(t, g.t0 - 0.03, g.t0 + 0.1), s = 0.82 + 0.18 * eBack(k), num = /[0-9]/.test(g.text);
  ctx.save(); ctx.translate(W / 2, 1310); ctx.scale(s, s); ctx.font = 'italic 900 104px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  ctx.strokeStyle = INK; ctx.lineWidth = 22; ctx.strokeText(g.text, 0, 0); ctx.fillStyle = num ? '#ffd23f' : '#ffffff'; ctx.fillText(g.text, 0, 0); ctx.restore();
}
function shotHook(t) {
  const z = 1.12 - 0.12 * eOut(seg(t, 0, 0.6)); ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(z, z); ctx.translate(-W / 2, -H / 2);
  trophyScene(t, -0.45);
  ctx.restore();
  bigText(540, 1590, '0.02%', seg(t, 1.25, 1.45), 210, '#ffd23f', -4);
  tag(540, 1790, 'CHANCE TO WIN THE LEAGUE', seg(t, 1.9, 2.1), '#ffffff', INK, 46, 2);
  stamp(540, 230, '…AND WON!', seg(t, 3.1, 3.25), '#2fa36b', -6, 96);
  // rewind to 2015
  const rw = seg(t, 3.75, HK);
  if (rw > 0) { filterAll(`grayscale(${rw}) contrast(${1 + rw * 0.3})`); ctx.save(); ctx.globalAlpha = rw; ctx.fillStyle = 'rgba(255,255,255,0.12)'; for (let y = (t * 2400) % 60; y < H; y += 60) ctx.fillRect(0, y, W, 6);
    ctx.translate(540, 820); ctx.fillStyle = '#fff'; ctx.strokeStyle = INK; ctx.lineWidth = 10; ctx.lineJoin = 'round'; for (const dx of [-70, 50]) { ctx.beginPath(); ctx.moveTo(dx + 60, -70); ctx.lineTo(dx - 60, 0); ctx.lineTo(dx + 60, 70); ctx.closePath(); ctx.stroke(); ctx.fill(); }
    ctx.restore(); tag(540, 1000, 'BACK TO 2015', rw, '#ffd23f', INK, 64, -3); }
}
function renderAt(t) {
  if (t >= HK) return renderMain(t - HK);
  shotHook(t); vignette(0.3); flash(t, 0, 0.1); hookCaptions(t);
}

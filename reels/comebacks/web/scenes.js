// ===== non-play scenes: graphics, cards, small 3D moments =====
const orbitCam = (u, cx, cz, r, h, a0, sp, f = 1150, ty = 6) => lookCam(cx + Math.cos(a0 + u * sp) * r, h, cz + Math.sin(a0 + u * sp) * r, cx * 0.4, ty, cz * 0.4, f, H * 0.5);
const stadBG = (stad, u, a0 = -1.6, blur = 0) => { stad(orbitCam(u, 0, 0, 50, 22, a0, 0.02, 1150, 7), u + 100, {}); if (blur) blurAll(blur, 0.0); };
const blurBG = (stad, t, a0, dim = 0.45) => { stadBG(stad, t, a0); blurAll(14); ctx.fillStyle = `rgba(8,10,22,${dim})`; ctx.fillRect(0, 0, W, H); };
// ---------- hook ----------
const WALK_OFF = (u) => ({ tor: -96, head: 24, fx: 0.4, ...runCyc(u * 4, 0) });
function sadWalkers(t, u, stad, looks, opt = {}) { // players trudging off, heads down
  const c = lookCam(-3 + u * 1.1, 3.0, -PW + 11, -0.5 + u * 1.1, 1.2, -PW - 1, opt.f || 1500, H * 0.52); const ex = [];
  looks.forEach((lk, i) => { const x = -6 + i * 2.6 + u * 1.1, z = -PW + 0.6 + (i % 2) * 1.6; const ph = u * 4.2 + i * 1.7;
    ex.push(fig(c, [x, 0, z], Object.assign({}, runCyc(ph, 0), { tor: -100, head: 30 }), Object.assign({}, lk, { dir: 1, expr: 'sad' }), 1.05)); });
  stad(c, t, { stand: false }, ex);
}
function scoreboardLED(x, y, k, rows, sub) { // stadium LED board
  if (k <= 0) return; const s = eBack(k); ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const w = 760, h = 110 + rows.length * 96; ctx.fillStyle = 'rgba(0,0,0,0.45)'; rrect(-w / 2 + 12, -h / 2 + 14, w, h, 18); ctx.fill();
  ctx.fillStyle = '#0d0f14'; ctx.strokeStyle = INK; ctx.lineWidth = 8; rrect(-w / 2, -h / 2, w, h, 18); ctx.fill(); ctx.stroke();
  ctx.font = '800 64px "JetBrains Mono"'; ctx.textBaseline = 'middle';
  rows.forEach(([n, s2], i) => { const yy = -h / 2 + 60 + i * 96; ctx.fillStyle = '#ffcf4a'; ctx.textAlign = 'left'; ctx.fillText(n, -w / 2 + 40, yy); ctx.textAlign = 'right'; ctx.fillText(String(s2), w / 2 - 40, yy); });
  if (sub) { ctx.fillStyle = '#ff5a3a'; ctx.font = '800 44px "JetBrains Mono"'; ctx.textAlign = 'center'; ctx.fillText(sub, 0, h / 2 - 40); }
  ctx.restore();
}
function ribbonTrophy(x, y, s, cols, k = 1, glint = 0) { // big ears with two-colour ribbons tied to the handles
  bigEars(x, y, s, glint); if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineWidth = 4; ctx.strokeStyle = INK;
  for (const sx of [-1, 1]) for (let j = 0; j < 2; j++) { const L = 150 * k, x0 = sx * 120, y0 = -200;
    ctx.fillStyle = cols[j]; ctx.beginPath(); ctx.moveTo(x0 + sx * j * 14, y0); ctx.bezierCurveTo(x0 + sx * (30 + j * 14), y0 + L * 0.35, x0 + sx * (j * 14 - 10), y0 + L * 0.7, x0 + sx * (20 + j * 14), y0 + L);
    ctx.lineTo(x0 + sx * (34 + j * 14), y0 + L - 6); ctx.bezierCurveTo(x0 + sx * (j * 14 + 6), y0 + L * 0.7, x0 + sx * (44 + j * 14), y0 + L * 0.35, x0 + sx * (14 + j * 14), y0); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  for (const sx of [-1, 1]) { ctx.fillStyle = cols[0]; ctx.beginPath(); ctx.ellipse(sx * 126, -200, 22, 14, 0, 0, 7); ctx.fill(); ctx.stroke(); }
  ctx.restore();
}
function matchClock(x, y, k, txt, col = '#ffffff') { if (k <= 0) return; const s = eBack(k); ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.font = '800 130px "JetBrains Mono"'; const w = ctx.measureText(txt).width + 80;
  ctx.fillStyle = 'rgba(10,14,30,0.92)'; ctx.strokeStyle = INK; ctx.lineWidth = 8; rrect(-w / 2, -95, w, 190, 26); ctx.fill(); ctx.stroke(); ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, 0, 8); ctx.restore(); }
function titleCard(t, t0) {
  const u = t - t0; stadBG(ataF, u, -2.0); blurAll(8); ctx.fillStyle = 'rgba(8,10,22,0.55)'; ctx.fillRect(0, 0, W, H);
  ribbon(W / 2, 330, 'THE 4 GREATEST', seg(u, 0, 0.3), '#ffffff', INK, 110, -4);
  ribbon(W / 2, 530, 'COMEBACKS', seg(u, 0.25, 0.55), '#e23b2e', '#fff', 170, -4);
  ribbon(W / 2, 730, 'IN FOOTBALL HISTORY', seg(u, 0.5, 0.8), '#ffd23f', INK, 80, -4);
  arrow(1720, 880, 1540, 600, seg(u, 0.9, 1.3), '#e23b2e', 18, -0.25);
}
// ---------- cards ----------
function cardsScene(t, t0, cards, bg) { // cards: [{look, name, sub, kOut:[t], label}]
  if (bg) bg(t); else redBG(t);
  const n = cards.length, gap = n > 2 ? 470 : 560;
  cards.forEach((cd, i) => { const x = W / 2 + (i - (n - 1) / 2) * gap; playerCard(x, H / 2 + 30, seg(t, cd.in ?? t0 + 0.15 * i, (cd.in ?? t0 + 0.15 * i) + 0.35), cd.look, cd.name, cd.sub, cd.out ? seg(t, cd.out, cd.out + 0.25) : 0, i % 2 ? 4 : -4, cd.label || 'OUT'); });
}
function factCard(t, t0, o) { // o: look, pose, rows [[text, tIn, col]], title, bg
  if (o.bg) o.bg(t); else redBG(t);
  const u = t - t0, kp = seg(u, 0, 0.4);
  if (o.look) { ctx.save(); ctx.globalAlpha = clamp(kp * 2); ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.ellipse(420, 945, 230, 40, 0, 0, 7); ctx.fill();
    drawMan(420, 645, 2.2, typeof o.pose === 'function' ? o.pose(u) : (o.pose || F_STAND), Object.assign({}, o.look, { front: !o.side, dir: 1, expr: o.expr || 'focus' })); ctx.restore(); }
  const x0 = o.look ? 800 : 260;
  if (o.title) ribbon(x0, 200, o.title, seg(u, 0.1, 0.4), o.tcol || '#ffd23f', INK, 70, -3, true);
  (o.rows || []).forEach(([txt, tin, col], i) => { const k = seg(t, tin, tin + 0.3); if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k * 2); ctx.translate(x0 + 40 - 50 * (1 - eOut(k)), 380 + i * 140);
    ctx.font = 'italic 900 62px Inter'; const w = ctx.measureText(txt).width + 70; ctx.transform(1, 0, -0.18, 1, 0, 0); ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(10, -40, w, 96);
    ctx.fillStyle = col || '#ffffff'; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.fillRect(0, -50, w, 96); ctx.strokeRect(0, -50, w, 96); ctx.fillStyle = col === '#e23b2e' || col === '#1d2440' || col === '#2f9e4a' ? '#fff' : INK; ctx.textBaseline = 'middle'; ctx.fillText(txt, 35, 0); ctx.restore(); });
}
function statCard(t, t0, big, line1, line2, bg) {
  if (bg) bg(t); else redBG(t); const u = t - t0;
  bigText(W / 2, 400, big, seg(u, 0.05, 0.4), 330, '#ffd23f', -5);
  ribbon(W / 2, 700, line1, seg(u, 0.35, 0.65), '#ffffff', INK, 64, -3);
  if (line2) ribbon(W / 2, 840, line2, seg(u, 0.6, 0.9), '#e23b2e', '#fff', 56, -3);
}
// ---------- Salah in the stands in his T-shirt ----------
function salahTee(t, t0) {
  const u = t - t0; const c = lookCam(0, 3, -10, 0, 9, -PW - 14, 1250, H * 0.5); anfF(c, t, {}); blurAll(6); ctx.fillStyle = 'rgba(8,10,26,0.25)'; ctx.fillRect(0, 0, W, H);
  const z = 1 + 0.04 * u; ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(z, z); ctx.translate(-W / 2, -H / 2);
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.ellipse(W / 2, 995, 240, 40, 0, 0, 7); ctx.fill();
  drawMan(W / 2, 690, 2.2, mixPose(F_STAND, HANDS_HIPS, 1), Object.assign(LIVP(SALAH, 'tee'), { front: true, expr: 'serious', num: null }));
  ctx.restore();
  lowerThird(t, t0 + 0.3, 1e9, 'MOHAMED SALAH', 'WATCHING FROM THE STANDS', '#c8102e');
  { const kk = seg(t, WD('a5', 'never') - 0.1, WD('a5', 'never') + 0.15); tag(W / 2 + 560, 360, 'NEVER GIVE UP', kk, '#141418', '#ffffff', 70, -5); if (kk > 0) arrow(W / 2 + 430, 440, W / 2 + 120, 560, kk, '#e23b2e', 14, 0.25); }
}
// ---------- substitution board over a stadium ----------
function subScene(t, t0, stad, a0, pairs, title, sub, col) { // pairs: [[off,on,tIn,offName,onName]]
  blurBG(stad, t, a0, 0.35);
  pairs.forEach(([off, on, tin, nOff, nOn], i) => { const x = pairs.length > 1 ? W / 2 + (i - 0.5) * 760 : W / 2 - 200; subBoard(x, H / 2 - 40, seg(t, tin, tin + 0.35), off, on);
    const k = seg(t, tin + 0.3, tin + 0.6); if (k > 0) { tag(x + (pairs.length > 1 ? 0 : 520), H / 2 - 90 + (pairs.length > 1 ? 250 : 0), nOn, k, '#2f9e4a', '#fff', 50, -3); if (nOff) tag(x + (pairs.length > 1 ? 0 : 520), H / 2 + 40 + (pairs.length > 1 ? 230 : 0), nOff + ' OFF', k, '#e23b2e', '#fff', 36, 2); } });
  if (title) lowerThird(t, t0 + 0.3, 1e9, title, sub, col);
}
// ---------- tactics board (Benítez at half-time) ----------
function tacticsBoard(t, t0) {
  redBG(t); const u = t - t0;
  const bx = 1000, by = 70, bw = 780, bh = 780; ctx.save(); ctx.fillStyle = 'rgba(0,0,0,0.35)'; rrect(bx + 14, by + 16, bw, bh, 24); ctx.fill();
  ctx.fillStyle = '#2d7a3e'; ctx.strokeStyle = INK; ctx.lineWidth = 8; rrect(bx, by, bw, bh, 24); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 4; ctx.strokeRect(bx + 40, by + 40, bw - 80, bh - 80); ctx.beginPath(); ctx.moveTo(bx + 40, by + bh / 2); ctx.lineTo(bx + bw - 40, by + bh / 2); ctx.stroke(); ctx.beginPath(); ctx.arc(bx + bw / 2, by + bh / 2, 80, 0, 7); ctx.stroke();
  ctx.strokeRect(bx + bw / 2 - 160, by + bh - 40 - 130, 320, 130);
  const A = [[0.2, 0.68], [0.4, 0.7], [0.6, 0.7], [0.8, 0.68], [0.2, 0.5], [0.4, 0.52], [0.6, 0.52], [0.8, 0.5], [0.4, 0.3], [0.6, 0.3]], B = [[0.3, 0.7], [0.5, 0.72], [0.7, 0.7], [0.12, 0.5], [0.38, 0.55], [0.62, 0.55], [0.88, 0.5], [0.5, 0.42], [0.4, 0.26], [0.6, 0.26]];
  const k = ease(seg(t, WD('c5', 'changed') - 0.3, WD('c5', 'changed') + 0.6));
  A.forEach((p, i) => { const q = [lerp(p[0], B[i][0], k), lerp(p[1], B[i][1], k)]; const x = bx + 40 + q[0] * (bw - 80), y = by + 40 + q[1] * (bh - 80);
    const isH = i === 7 && t > WD('c5', 'hamann'); ctx.fillStyle = isH ? '#ffd23f' : '#d01a25'; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(x, y, 30, 0, 7); ctx.fill(); ctx.stroke();
    if (isH) { ctx.fillStyle = INK; ctx.font = '900 28px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('16', x, y + 2); } });
  ctx.fillStyle = '#ffffff'; ctx.font = 'italic 900 56px Inter'; ctx.textAlign = 'center'; ctx.fillText(k < 0.5 ? '4–4–2' : '3–5–2', bx + bw / 2, by + 100);
  ctx.restore();
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.ellipse(470, 945, 220, 40, 0, 0, 7); ctx.fill();
  drawMan(470, 645, 2.2, mixPose(F_STAND, F_POINT, seg(u, 0.3, 0.6)), Object.assign(LIVP(BENITEZ, 'suitB'), { front: true, expr: 'serious', num: null }));
  lowerThird(t, t0 + 0.3, 1e9, 'RAFA BENÍTEZ', 'HALF-TIME CHANGE', '#d01a25', 120, H - 170);
  const kh = seg(t, WD('c5', 'hamann'), WD('c5', 'hamann') + 0.3); if (kh > 0) { tag(1390, 920, 'FINNAN OFF · HAMANN ON', kh, '#ffd23f', INK, 40, -2); }
}
// ---------- seismograph ----------
function seismo(t, t0) {
  const u = t - t0; ctx.fillStyle = '#f4efe2'; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(40,60,120,0.18)'; ctx.lineWidth = 2; for (let y = 120; y < H; y += 60) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); } for (let x = 0; x < W; x += 60) { ctx.beginPath(); ctx.moveTo(x - (u * 120) % 60, 0); ctx.lineTo(x - (u * 120) % 60, H); ctx.stroke(); }
  const head = Math.min(W - 260, 200 + u * 330), spikeX = 200 + (WD('b12b', 'seismograph') - t0) * 330;
  ctx.strokeStyle = '#141414'; ctx.lineWidth = 4; ctx.beginPath(); const R = rng(4);
  for (let x = 0; x <= head; x += 4) { const d = x - spikeX; const amp = 6 + (d > 0 ? 300 * Math.exp(-d / 220) : 0); const y = H / 2 + Math.sin(x * 0.21) * amp * 0.6 + (R() - 0.5) * amp; x ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
  ctx.stroke(); ctx.fillStyle = '#e23b2e'; ctx.beginPath(); ctx.arc(head, H / 2, 12, 0, 7); ctx.fill();
  ribbon(W / 2, 140, 'THE GOAL REGISTERED AS AN EARTHQUAKE', seg(u, 0.2, 0.5), '#e23b2e', '#fff', 58, -2);
  const k = seg(t, WD('b12b', 'micro') - 0.2, WD('b12b', 'micro') + 0.15); if (k > 0) { tag(1450, 900, 'MICRO-EARTHQUAKE', k, '#ffd23f', INK, 60, -5); tag(1450, 1000, 'RECORDED NEAR CAMP NOU', k, '#ffffff', INK, 34, 2); }
}
// ---------- penalty shoot-out tracker ----------
function shootout(t, t0, shots) { // shots: [[team 0/1, ok, tShow, name]]
  blurBG(ataF, t, -1.2, 0.5); const u = t - t0; const k = seg(u, 0, 0.35); if (k <= 0) return; const s = eBack(k);
  ctx.save(); ctx.translate(W / 2, H / 2 + 10); ctx.scale(s, s); const bw = 1300, bh = 520;
  ctx.fillStyle = 'rgba(0,0,0,0.4)'; rrect(-bw / 2 + 16, -bh / 2 + 18, bw, bh, 30); ctx.fill(); ctx.fillStyle = 'rgba(10,14,30,0.95)'; ctx.strokeStyle = INK; ctx.lineWidth = 8; rrect(-bw / 2, -bh / 2, bw, bh, 30); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#ffd23f'; rrect(-bw / 2, -bh / 2, bw, 100, 30); ctx.fill(); ctx.fillRect(-bw / 2, -bh / 2 + 50, bw, 50); ctx.stroke();
  ctx.fillStyle = INK; ctx.font = 'italic 900 56px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('PENALTY SHOOT-OUT', 0, -bh / 2 + 52);
  ['AC MILAN', 'LIVERPOOL'].forEach((n, r) => { const y = -bh / 2 + 200 + r * 170; ctx.font = 'italic 900 56px Inter'; ctx.fillStyle = '#fff'; ctx.textAlign = 'left'; ctx.fillText(n, -bw / 2 + 50, y);
    let j = 0; for (const [tm, ok, ts, nm] of shots) { if (tm !== r) continue; const x = -60 + j * 150; j++; const kk = seg(t, ts, ts + 0.25);
      ctx.strokeStyle = '#5a6070'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(x, y, 50, 0, 7); ctx.stroke(); if (kk <= 0) continue;
      ctx.save(); ctx.translate(x, y); ctx.scale(eBack(kk), eBack(kk)); ctx.fillStyle = ok ? '#2fa36b' : '#e23b2e'; ctx.strokeStyle = INK; ctx.beginPath(); ctx.arc(0, 0, 50, 0, 7); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); if (ok) { ctx.moveTo(-22, 2); ctx.lineTo(-6, 20); ctx.lineTo(24, -18); } else { ctx.moveTo(-18, -18); ctx.lineTo(18, 18); ctx.moveTo(18, -18); ctx.lineTo(-18, 18); } ctx.stroke();
      ctx.fillStyle = '#9fd0ff'; ctx.font = '800 22px Inter'; ctx.textAlign = 'center'; ctx.fillText(nm, 0, 78); ctx.restore(); } });
  ctx.restore();
}
// ---------- treble ----------
function faCup(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = INK; ctx.lineWidth = 5; const sv = ctx.createLinearGradient(-60, 0, 60, 0); sv.addColorStop(0, '#8f98a3'); sv.addColorStop(0.4, '#f6f8fa'); sv.addColorStop(1, '#7c8590'); ctx.fillStyle = sv;
  ctx.beginPath(); ctx.moveTo(-40, 0); ctx.lineTo(40, 0); ctx.lineTo(24, -30); ctx.lineTo(-24, -30); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillRect(-8, -90, 16, 60); ctx.strokeRect(-8, -90, 16, 60);
  ctx.beginPath(); ctx.moveTo(-60, -210); ctx.quadraticCurveTo(-60, -90, 0, -90); ctx.quadraticCurveTo(60, -90, 60, -210); ctx.closePath(); ctx.fill(); ctx.stroke();
  for (const sx of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sx * 58, -190); ctx.bezierCurveTo(sx * 110, -200, sx * 110, -120, sx * 40, -120); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(-40, -210); ctx.lineTo(40, -210); ctx.lineTo(0, -270); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }
function trebleScene(t, t0, fills) { // fills: times at which each slot is ticked (null = question mark)
  redBG(t); const u = t - t0; const lbl = ['PREMIER LEAGUE', 'FA CUP', 'CHAMPIONS LEAGUE'];
  lbl.forEach((l, i) => { const x = W / 2 + (i - 1) * 560, y = 640, k = seg(u, 0.1 + i * 0.2, 0.45 + i * 0.2); if (k <= 0) return; const s = eBack(k);
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = 'rgba(0,0,0,0.3)'; rrect(-220 + 12, -420 + 14, 440, 560, 30); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.strokeStyle = INK; ctx.lineWidth = 7; rrect(-220, -420, 440, 560, 30); ctx.fill(); ctx.stroke(); ctx.restore();
    if (i === 0) trophy(x, y + 10, 1.3 * s); else if (i === 1) faCup(x, y + 10, 1.25 * s); else bigEars(x, y + 10, 1.25 * s, fills[2] && t > fills[2] ? 0.5 + 0.5 * Math.sin(t * 6) : 0);
    ctx.font = 'italic 900 40px Inter'; ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.fillText(l, x, y + 190);
    const ft = fills[i]; if (ft == null) { const q = seg(u, 0.7, 1.0); if (q > 0 && !(fills[2] && t > fills[2])) bigText(x, y - 130, '?', q, 260, '#ffd23f', 0); }
    else { const kk = seg(t, ft, ft + 0.3); if (kk > 0) { ctx.save(); ctx.translate(x + 150, y - 330); ctx.scale(eBack(kk), eBack(kk)); ctx.fillStyle = '#2fa36b'; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, 0, 56, 0, 7); ctx.fill(); ctx.stroke(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-24, 2); ctx.lineTo(-6, 22); ctx.lineTo(26, -20); ctx.stroke(); ctx.restore(); } } });
}
// ---------- Johansson leaves his seat, the trophy dressed in Bayern ribbons ----------
function johansson(t, t0) {
  blurBG(camp99F, t, -1.5, 0.35); const u = t - t0;
  ctx.fillStyle = '#3a2a22'; ctx.fillRect(0, 900, W, 180); ctx.fillStyle = '#5a4234'; ctx.fillRect(0, 900, W, 14);
  // VIP seats
  for (let i = 0; i < 8; i++) { const x = 140 + i * 120; ctx.fillStyle = '#7c1631'; ctx.strokeStyle = INK; ctx.lineWidth = 4; rrect(x - 40, 820, 80, 90, 12); ctx.fill(); ctx.stroke(); }
  const wx = lerp(460, 1100, ease(seg(t, WD('d6', 'leaves'), WD('d6', 'pitch') + 0.6))), walking = t > WD('d6', 'leaves') && t < WD('d6', 'pitch') + 0.6;
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.ellipse(wx, 1005, 120, 22, 0, 0, 7); ctx.fill();
  drawMan(wx, 700, 1.7, walking ? runCyc(t * 7, 0) : F_STAND, Object.assign(LIVP(JOHANSSON, 'suit'), { dir: 1, expr: 'serious', num: null }));
  // trophy on a plinth with Bayern ribbons being tied
  ctx.fillStyle = '#e8e2d0'; ctx.strokeStyle = INK; ctx.lineWidth = 6; rrect(1450, 760, 260, 260, 10); ctx.fill(); ctx.stroke();
  const kr = seg(t, WD('d6', 'ribbons') - 0.4, WD('d6', 'ribbons') + 0.6); ribbonTrophy(1580, 770, 1.35, ['#7c1631', '#c4c8ce'], kr, 0.3 + 0.3 * Math.sin(t * 4));
  lowerThird(t, t0 + 0.3, 1e9, 'LENNART JOHANSSON', 'UEFA PRESIDENT', '#1d2440', 90, 130);
  const kb = seg(t, WD('d6', 'ribbons') + 0.2, WD('d6', 'ribbons') + 0.5); if (kb > 0) tag(1580, 300, 'BAYERN RIBBONS', kb, '#7c1631', '#fff', 50, -4);
}
// ---------- fourth official, +3 ----------
function fourthOfficial(t, t0) {
  const u = t - t0; const c = lookCam(-2.5 + u * 0.3, 2.2, -PW + 11, 0, 1.4, -PW + 2, 1500, H * 0.58); const ex = [];
  const lift = seg(u, 0.4, 0.8);
  ex.push(fig(c, [0, 0, -PW + 2.6], mixPose(F_STAND, { aR1: -60, aR2: -80 }, lift), Object.assign(LIVP({ hair: 'flat', hairCol: '#3a2614', skin: SK.fair }, 'ref99', { num: null }), { front: true, expr: 'serious' }), 1.05));
  camp99F(c, t, {}, ex);
  const q = P(c, [0.55, 2.35, -PW + 2.6]); const k = seg(u, 0.6, 0.9);
  if (q && k > 0) { ctx.save(); ctx.translate(q[0] + 120, q[1] - 60); const s = eBack(k); ctx.scale(s, s); ctx.fillStyle = '#141414'; ctx.strokeStyle = INK; ctx.lineWidth = 8; rrect(-170, -105, 340, 210, 20); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#3a3a44'; ctx.fillRect(-14, 105, 28, 60); ctx.font = '800 150px "JetBrains Mono"'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#3bff6a'; ctx.fillText('+3', 0, 10); ctx.restore(); }
  matchClock(W - 300, 150, seg(u, 0.2, 0.5), '90:00', '#ffcf4a');
  scoreBug(t, seg(u, 0, 0.3), 'MUN', 0, 1, 'BAY', "90'");
}
// ---------- Carragher's cramp ----------
function cramp(t, t0) {
  const u = t - t0; const c = lookCam(PL - 30 + u * 0.4, 2.2, 6, PL - 24, 0.6, 0, 1700, H * 0.55); const ex = [];
  const legUp = { tor: -2, arch: 0, head: -40, fx: 0.4, lL1: 120 - 20 * Math.sin(u * 3), lL2: 120, lR1: 176, lR2: 180, aL1: -40, aL2: -20, aR1: 80, aR2: 60 };
  ex.push(fig(c, [PL - 24, -0.55, 0], legUp, Object.assign(LV5(CARRA), { front: true, dir: 1, expr: 'strain' }), 1.05));
  ex.push(fig(c, [PL - 23, 0, 0.6], { tor: -60, head: 20, fx: 0.6, lL1: 80, lL2: 120, lR1: 60, lR2: 110, aL1: 140, aL2: 160, aR1: 150, aR2: 170 }, Object.assign(LV5(HAMANN), { dir: -1, expr: 'focus' }), 1.05));
  ex.push(fig(c, [PL - 27, 0, -3], IDLE, Object.assign(LV5(GERRARD), { dir: 1, expr: 'sad' }), 1.05));
  ataF(c, t, {}, ex);
  lowerThird(t, t0 + 0.3, 1e9, 'EXTRA TIME', 'JAMIE CARRAGHER: CRAMP', '#d01a25');
  scoreBug(t, seg(u, 0, 0.3), 'MIL', 3, 3, 'LIV', "105'");
}
// ---------- quick fall in the box ----------
function P_fallGen(t, o) {
  const c = lookCam(PL - 22, 6, 9, PL - 9, 0.6, -1.5, 1700, H * 0.52); const ex = [];
  const sK = [[0, PL - 19, -6], [0.9, PL - 13.6, -3.2], [1.6, PL - 12.4, -2.6]];
  xtra(c, t, sK, o.att, [PL, -1], ex, ACT.fall(0.95));
  xtra(c, t, [[0, PL - 13, 2], [0.85, PL - 13.2, -2.4], [1.6, PL - 13, -2.2]], o.def, [PL - 14, -3], ex, (tt, st, lo) => tt > 0.7 ? { pose: mixPose(lo.pose, { tor: -70, head: 10, lL1: 60, lL2: 80, lR1: 110, lR2: 100, aL1: 120, aL2: 80, aR1: 60, aR2: 40 }, seg(tt, 0.7, 0.9)) } : null);
  keeper(c, t, { x: PL - 0.9, z: 0, look: o.gk }, ex);
  ex.push(ballR(c, t < 0.95 ? dribble(trk(sK, t), 0.6) : [PL - 11.8, 0.17, -1.6], t)); o.stad(c, t, { cheer: t > 1.3 }, ex);
  if (t > 1.3) stamp(W / 2, 170, 'PENALTY!', seg(t, 1.3, 1.45), '#e23b2e', -6, 74);
}
// ---------- Bayern collapse (3D) ----------
function collapse(t, t0) {
  const u = t - t0; const c = lookCam(-6 + u * 0.5, 2.4, 9, 0, 0.5, 0, 1500, H * 0.55); const ex = [];
  const lie = { tor: -2, head: -30, fx: 0.3, lL1: 176, lL2: 180, lR1: 168, lR2: 176, aL1: 160, aL2: 170, aR1: 20, aR2: 10 };
  [[0, 0, KUFFOUR], [-3.5, -2, EFFENBERG], [3.4, -1.5, BASLER], [-1.5, 3, MATTHAUS]].forEach(([x, z, w], i) => { const pound = i === 0 ? { aL1: 120 + 50 * Math.abs(Math.sin(t * 6)), aL2: 150, aR1: 60 - 50 * Math.abs(Math.sin(t * 6 + 1)), aR2: 30 } : {};
    ex.push(fig(c, [x, -0.55, z], Object.assign({}, lie, pound), Object.assign(BAYL(w), { front: true, dir: i % 2 ? 1 : -1, expr: 'sad' }), 1.05)); });
  ex.push(fig(c, [5, 0, 2], runCyc(t * 9, 1), Object.assign(MUL(SOLSKJAER), { dir: 1, expr: 'joy' }), 1.05));
  camp99F(c, t, { cheer: true }, ex);
}
// ---------- Trent carries the ball down the right before his 54' cross (leads straight into A_shot10 at old t=37.0) ----------
function trentRun(t, t0, t1) {
  const D = t1 - t0, u = clamp((t - t0) / D) * D, k = clamp((t - t0) / D);
  const tx = lerp(PL - 33, PL - 17.0, k), tz = lerp(19.5, 16.2, k);
  const c = lookCam(tx - 9, 4.2, tz - 9.5, tx + 3, 0.6, tz - 1.5, 1500, H * 0.52); const ex = [];
  const trK = [[0, PL - 33, 19.5], [D, PL - 17.0, 16.2]];
  actor(c, u, { keys: trK, look: LIV2(TRENT, { expr: 'focus' }), face: null }, ex);
  actor(c, u, { keys: [[0, PL - 31, 15.5], [D, PL - 18.4, 12.4]], look: BAR2(ALBA, { expr: 'focus' }), face: null }, ex);
  actor(c, u, { keys: [[0, PL - 30, 2.5], [D, PL - 15.4, 0.6]], look: LIV2(WIJNAL, { expr: 'focus' }), face: null }, ex);
  actor(c, u, { keys: [[0, PL - 25, -6.5], [D, PL - 11.0, -4.4]], look: LIV2(MANE, { expr: 'focus' }), face: null }, ex);
  actor(c, u, { keys: [[0, PL - 22, 5], [D, PL - 11.6, 3.0]], look: BAR2(LENGLET, { expr: 'focus' }), face: null }, ex);
  ex.push(ballItemR(c, dribble(trk(trK, u), 0.6), t));
  stage(c, t, anfF, ex, false);
  scoreBug(t, 1, 'LIV', 1, 0, 'BAR', "54'", 'AGG 1–3');
  const q = P(c, [tx, 2.6, tz]); if (q) nameTag(q[0], q[1], 'TRENT', seg(t, WD('a8', 'trent') - 0.15, WD('a8', 'trent') + 0.1), '#ffffff', INK, 30);
  matchClock(W - 300, 150, seg(t, t0, t0 + 0.3) * (1 - seg(t, t1 - 0.6, t1 - 0.3)), "54'", '#ffcf4a');
}
// ---------- "two minutes later" bridge ----------
function minutesLater(t, t0, min, txt, bug) {
  const u = t - t0; stadBG(anfF, u, -2.4 + u * 0.05); ctx.fillStyle = 'rgba(8,10,22,0.35)'; ctx.fillRect(0, 0, W, H);
  matchClock(W / 2, 420, seg(u, 0, 0.25), min, '#ffcf4a'); ribbon(W / 2, 650, txt, seg(u, 0.15, 0.4), '#ffffff', INK, 80, -3);
  scoreBug(t, 1, ...bug);
}
// ---------- minute bridge: live stadium sweep + the match clock (covers "54th minute…" before the action) ----------
function clockBridge(t, t0, stad, min, bug) {
  const u = t - t0; stad(orbitCam(u, 0, 0, 44 - u * 2.5, 14 - u * 1.2, -1.75, 0.06, 1150, 5), t, { cheer: false });
  const g = ctx.createLinearGradient(0, 0, 0, H * 0.5); g.addColorStop(0, 'rgba(8,10,22,0.45)'); g.addColorStop(1, 'rgba(8,10,22,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H * 0.5);
  matchClock(W / 2, 300, seg(u, 0, 0.25), min, '#ffcf4a');
  if (bug) scoreBug(t, 1, ...bug);
}

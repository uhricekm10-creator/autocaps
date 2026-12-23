// ===== WC 2022 final: non-play scenes =====
const lusBG = (t, a0 = -1.6, dim = 0.45) => blurBG(lusF, t, a0, dim);
function navyBG(t) { const g = ctx.createRadialGradient(W / 2, H * 0.35, 50, W / 2, H / 2, W * 0.75); g.addColorStop(0, '#2a3a6a'); g.addColorStop(1, '#070a18'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.globalAlpha = 0.18; ctx.fillStyle = '#9fd0ff'; ctx.beginPath(); ctx.moveTo(W / 2 - 120, 0); ctx.lineTo(W / 2 + 120, 0); ctx.lineTo(W / 2 + 520, H); ctx.lineTo(W / 2 - 520, H); ctx.closePath(); ctx.fill(); ctx.restore(); }
function confLoop(t, n = 110, cols = ['#75aadb', '#ffffff', '#ffd23f', '#75aadb', '#ffffff']) { const R = rng(9);
  for (let i = 0; i < n; i++) { const x0 = R() * W, sp = 260 + R() * 300, ph = R() * 10, y = ((t * sp + ph * 200) % (H + 120)) - 60, r = t * (2 + R() * 4) + R() * 6;
    ctx.save(); ctx.translate(x0 + Math.sin(t * 2 + i) * 30, y); ctx.rotate(r); ctx.fillStyle = cols[i % cols.length]; ctx.fillRect(-11, -6, 22, 12 * Math.abs(Math.cos(r))); ctx.restore(); } }
// title card: THE GREATEST WORLD CUP FINAL EVER, the trophy on the right
function wcTitle(t, t0) {
  const u = t - t0; stadBG(lusF, u, -2.0); blurAll(8); ctx.fillStyle = 'rgba(8,10,22,0.55)'; ctx.fillRect(0, 0, W, H);
  ctx.save(); const gl = ctx.createRadialGradient(1460, 560, 20, 1460, 560, 420); gl.addColorStop(0, 'rgba(255,214,90,0.45)'); gl.addColorStop(1, 'rgba(255,214,90,0)'); ctx.globalAlpha = seg(u, 0.4, 1.0); ctx.fillStyle = gl; ctx.fillRect(1000, 100, 920, 900); ctx.restore();
  wcTrophy(1460, 980 - 30 * ease(seg(u, 0.4, 1.4)), 2.0, seg(u, 0.4, 0.9), 0.5 + 0.5 * Math.sin(u * 2.2));
  ribbon(640, 250, 'ARGENTINA vs FRANCE', seg(u, 0, 0.3), '#ffffff', INK, 66, -3);
  ribbon(640, 420, 'THE GREATEST', seg(u, 0.25, 0.55), '#75aadb', INK, 120, -3);
  ribbon(640, 590, 'WORLD CUP FINAL', seg(u, 0.5, 0.8), '#e23b2e', '#fff', 110, -3);
  ribbon(640, 760, 'EVER PLAYED', seg(u, 0.75, 1.05), '#ffd23f', INK, 96, -3);
  const kd = seg(u, 1.4, 1.8); if (kd > 0) { ctx.save(); ctx.globalAlpha = kd; ctx.font = 'italic 800 44px Inter'; ctx.fillStyle = '#9fd0ff'; ctx.textAlign = 'center'; ctx.fillText('QATAR 2022 · 18 DECEMBER · LUSAIL', 640, 900); ctx.restore(); }
}
// Messi walking past the trophy (2014: dark blue away kit) or standing by it (2022)
KITS.arg14 = { top: '#1d2a5a', shorts: '#1d2a5a', sockCol: '#1d2a5a', numCol: '#ffffff', shoe: '#e9d9a8', collar: '#75aadb' };
function messiTrophy(t, t0, o = {}) {
  const u = t - t0; if (o.bg) o.bg(t); else navyBG(t);
  const tx = o.tx ?? 1000, ty = 900; ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.ellipse(tx, ty + 6, 190, 30, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#20263a'; ctx.strokeStyle = INK; ctx.lineWidth = 6; rrect(tx - 150, ty - 120, 300, 130, 14); ctx.fill(); ctx.stroke();
  wcTrophy(tx, ty - 120, 1.35, 1, 0.5 + 0.5 * Math.sin(u * 2));
  const walk = o.walk ? ease(seg(u, 0, o.walk)) : 1, mx = lerp(o.mx0 ?? 400, o.mx ?? 620, walk), ph = u * 6;
  const pose = o.walk && walk < 1 ? Object.assign({}, runCyc(ph, 0), { tor: -96, head: -8 }) : Object.assign({}, IDLE, { head: -14 });
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.ellipse(mx, ty + 6, 120, 22, 0, 0, 7); ctx.fill();
  drawMan(mx, ty - 250, 2.0, pose, LIVP(MESSI22, o.kit || 'arg', { armband: o.kit === 'arg14' ? '#ffd23f' : MESSI22.armband, dir: 1, expr: o.expr || 'sad' }));
}
// Messi vs Mbappé
function vsScene(t, t0) {
  const u = t - t0; lusBG(t, -1.9, 0.5);
  for (const [i, lk, nm, sub, col] of [[0, ARG(MESSI22), 'LIONEL MESSI', 'ARGENTINA · 35', '#75aadb'], [1, FRA(MBAPPE), 'KYLIAN MBAPPÉ', 'FRANCE · 23', '#1f2a52']]) {
    const k = seg(u, 0.1 + i * 0.25, 0.45 + i * 0.25); if (k <= 0) continue; const x = i ? 1460 : 460, s = eBack(k);
    ctx.save(); ctx.translate(x, 0); ctx.scale(s, 1); ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.ellipse(0, 940, 200, 32, 0, 0, 7); ctx.fill();
    drawMan(0, 700, 1.9, F_CROSS, Object.assign({}, lk, { dir: i ? -1 : 1, front: true, expr: 'serious' })); ctx.restore();
    tag(x, 110, nm, k, col, i ? '#ffffff' : INK, 56, i ? 3 : -3); tag(x, 192, sub, seg(u, 0.5 + i * 0.25, 0.8 + i * 0.25), '#ffffff', INK, 36, i ? 3 : -3); }
  bigText(W / 2, 520, 'VS', seg(u, 0.6, 0.9), 200, '#ffd23f', -4);
  const kh = seg(t, WD('c3', 'holders') - 0.15, WD('c3', 'holders') + 0.15); if (kh > 0) ribbon(1460, 1000, 'THE HOLDERS · WORLD CHAMPIONS 2018', kh, '#1f2a52', '#ffffff', 34, -2);
  const kp = seg(t, WD('c3', 'teammate') - 0.15, WD('c3', 'teammate') + 0.15); if (kp > 0) ribbon(W / 2, 730, 'TEAMMATES AT PSG', kp, '#e23b2e', '#ffffff', 52, -3);
}
// stopwatch: 97 seconds
function stopwatch(t, t0, t1, secs = 97) {
  const u = t - t0; lusBG(t, -1.5, 0.55); const k = seg(u, 0, 0.3); if (k <= 0) return; const s = eBack(k), p = clamp((t - t0 - 0.2) / (t1 - t0 - 0.6));
  ctx.save(); ctx.translate(W / 2, 520); ctx.scale(s, s); ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.beginPath(); ctx.arc(14, 18, 300, 0, 7); ctx.fill();
  ctx.fillStyle = '#f4f4f4'; ctx.strokeStyle = INK; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(0, 0, 300, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = INK; rrect(-40, -370, 80, 70, 10); ctx.fill();
  ctx.fillStyle = 'rgba(31,42,82,0.85)'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 270, -Math.PI / 2, -Math.PI / 2 + p * secs / 60 * Math.PI * 2 % (Math.PI * 2) + (p * secs >= 60 ? 0 : 0)); ctx.closePath(); ctx.fill();
  for (let i = 0; i < 60; i++) { const a = i / 60 * Math.PI * 2, L = i % 5 ? 14 : 30; ctx.strokeStyle = INK; ctx.lineWidth = i % 5 ? 3 : 6; ctx.beginPath(); ctx.moveTo(Math.sin(a) * 285, -Math.cos(a) * 285); ctx.lineTo(Math.sin(a) * (285 - L), -Math.cos(a) * (285 - L)); ctx.stroke(); }
  const a = p * secs / 60 * Math.PI * 2; ctx.strokeStyle = '#e23b2e'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(a) * 250, -Math.cos(a) * 250); ctx.stroke();
  ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(0, 0, 18, 0, 7); ctx.fill();
  const sec = Math.round(p * secs); ctx.fillStyle = '#ffffff'; ctx.strokeStyle = INK; ctx.lineWidth = 6; rrect(-170, 90, 340, 110, 18); ctx.fillStyle = 'rgba(10,14,30,0.95)'; ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#ffcf4a'; ctx.font = '800 84px "JetBrains Mono"'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(`${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`, 0, 148); ctx.restore();
}
// goal-line verdict panel (illustrative)
function glPanel(t, t0) {
  const k = seg(t, t0, t0 + 0.3); if (k <= 0) return; const s = eBack(k); ctx.save(); ctx.translate(W - 215, H - 235); ctx.scale(s * 0.7, s * 0.7);
  ctx.fillStyle = 'rgba(0,0,0,0.4)'; rrect(-280 + 14, -250 + 16, 560, 520, 26); ctx.fill(); ctx.fillStyle = 'rgba(10,14,30,0.95)'; ctx.strokeStyle = INK; ctx.lineWidth = 8; rrect(-280, -250, 560, 520, 26); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#2d7a3e'; ctx.fillRect(-240, -190, 480, 330); ctx.fillStyle = '#ffffff'; ctx.fillRect(-12, -190, 24, 330); ctx.fillStyle = 'rgba(255,255,255,0.15)'; for (let i = 0; i < 6; i++) ctx.fillRect(-240 + i * 80, -190, 40, 330);
  ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.font = '800 26px Inter'; ctx.textAlign = 'center'; ctx.fillText('GOAL LINE', 0, -205 + 0); 
  const bx = lerp(-120, 46, ease(seg(t, t0 + 0.3, t0 + 0.8))); ctx.fillStyle = '#fff'; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(bx, -25, 32, 0, 7); ctx.fill(); ctx.stroke();
  const kg = seg(t, t0 + 0.9, t0 + 1.1); if (kg > 0) { ctx.fillStyle = '#2fa36b'; rrect(-240, 160, 480, 90, 16); ctx.fill(); ctx.fillStyle = '#fff'; ctx.font = 'italic 900 64px Inter'; ctx.textBaseline = 'middle'; ctx.globalAlpha = kg; ctx.fillText('GOAL ✓', 0, 207); }
  ctx.restore();
}
// shoot-out board: France kicked first
function wcShootout(t, t0, shots, bg) {
  if (bg) bg(t); else lusBG(t, -1.2, 0.5); const u = t - t0; const k = seg(u, 0, 0.3); if (k <= 0) return; const s = eBack(k);
  ctx.save(); ctx.translate(W / 2, H / 2 + 10); ctx.scale(s, s); const bw = 1400, bh = 560;
  ctx.fillStyle = 'rgba(0,0,0,0.4)'; rrect(-bw / 2 + 16, -bh / 2 + 18, bw, bh, 30); ctx.fill(); ctx.fillStyle = 'rgba(10,14,30,0.95)'; ctx.strokeStyle = INK; ctx.lineWidth = 8; rrect(-bw / 2, -bh / 2, bw, bh, 30); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#ffd23f'; rrect(-bw / 2, -bh / 2, bw, 100, 30); ctx.fill(); ctx.fillRect(-bw / 2, -bh / 2 + 50, bw, 50); ctx.stroke();
  ctx.fillStyle = INK; ctx.font = 'italic 900 56px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('PENALTY SHOOT-OUT', 0, -bh / 2 + 52);
  ['FRANCE', 'ARGENTINA'].forEach((n, r) => { const y = -bh / 2 + 210 + r * 190; ctx.font = 'italic 900 56px Inter'; ctx.fillStyle = r ? '#75aadb' : '#ffffff'; ctx.textAlign = 'left'; ctx.fillText(n, -bw / 2 + 50, y);
    let j = 0, sc = 0; for (const [tm, ok, ts, nm] of shots) { if (tm !== r) continue; const x = -110 + j * 150; j++; const kk = seg(t, ts, ts + 0.25);
      ctx.strokeStyle = '#5a6070'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(x, y, 50, 0, 7); ctx.stroke(); if (kk <= 0) continue; if (ok) sc++;
      ctx.save(); ctx.translate(x, y); ctx.scale(eBack(kk), eBack(kk)); ctx.fillStyle = ok ? '#2fa36b' : '#e23b2e'; ctx.strokeStyle = INK; ctx.beginPath(); ctx.arc(0, 0, 50, 0, 7); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); if (ok) { ctx.moveTo(-22, 2); ctx.lineTo(-6, 20); ctx.lineTo(24, -18); } else { ctx.moveTo(-18, -18); ctx.lineTo(18, 18); ctx.moveTo(18, -18); ctx.lineTo(-18, 18); } ctx.stroke();
      ctx.fillStyle = '#9fd0ff'; ctx.font = '800 22px Inter'; ctx.textAlign = 'center'; ctx.fillText(nm, 0, 80); ctx.restore(); }
    ctx.fillStyle = '#ffd23f'; ctx.font = '900 80px Inter'; ctx.textAlign = 'center'; ctx.fillText(String(sc), bw / 2 - 70, y); });
  ctx.restore();
}
// Messi kisses the trophy on the podium
function kissScene(t, t0) {
  const u = t - t0; ctx.fillStyle = '#070912'; ctx.fillRect(0, 0, W, H);
  const g = ctx.createRadialGradient(W / 2, 300, 40, W / 2, 560, 900); g.addColorStop(0, 'rgba(255,214,90,0.35)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 40; i++) { const R = rng(i + 3); const x = R() * W, y = R() * 500, r = 2 + R() * 4; ctx.fillStyle = `rgba(255,255,255,${0.3 + 0.5 * Math.abs(Math.sin(t * 3 + i))})`; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }
  ctx.fillStyle = '#20263a'; ctx.strokeStyle = INK; ctx.lineWidth = 6; rrect(W / 2 + 40, 800, 300, 150, 14); ctx.fill(); ctx.stroke();
  wcTrophy(W / 2 + 190, 800, 1.3, 1, 0.6 + 0.4 * Math.sin(u * 3));
  const lean = ease(seg(u, 0.2, 0.9)) * (1 - ease(seg(u, 1.6, 2.0)));
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.ellipse(W / 2 - 170, 952, 120, 20, 0, 0, 7); ctx.fill();
  drawMan(W / 2 - 170, 650, 2.35, Object.assign({}, IDLE, { tor: -88 + 26 * lean, head: -10 - 10 * lean, aL1: 60 - 30 * lean, aR1: 50 - 30 * lean, aL2: 40, aR2: 30 }), ARG(MESSI22, { dir: 1, expr: lean > 0.5 ? 'proud' : 'joy' }));
  if (lean > 0.8 && u < 1.8) { ctx.fillStyle = '#e23b2e'; ctx.font = '900 60px Inter'; ctx.textAlign = 'center'; ctx.globalAlpha = seg(u, 0.8, 1.0); ctx.fillText('♥', W / 2 + 40, 360 - 30 * seg(u, 0.8, 1.8)); ctx.globalAlpha = 1; }
  confLoop(t, 70, ['#ffd23f', '#ffffff', '#75aadb']);
}
// trophy-lift / champions celebration: players jumping on the pitch
function champs(t, t0) {
  const u = t - t0; const c = lookCam(-12, 4.2, -14, 0, 1.4, 0, 1300, H * 0.52); const ex = [];
  const L = [MESSI22, DIMA22, JULIAN, MACA, OTAMENDI, MONTIEL, DEPAUL, ENZO, LAUTARO, PAREDES, DYBALA];
  L.forEach((lk, i) => { const a = i / L.length * Math.PI * 2, r = 2.2 + (i % 3) * 0.8, x = Math.cos(a) * r, z = Math.sin(a) * r * 0.8, j = Math.max(0, Math.sin(u * 7 + i * 1.3)) * 0.45;
    ex.push(fig(c, [x, j, z], Object.assign({}, F_ARMS_UP, { aL1: -120 + 20 * Math.sin(u * 7 + i), aR1: -60 - 20 * Math.sin(u * 7 + i) }), ARG(lk, { dir: x < 0 ? 1 : -1, expr: 'joy' }), 1.05)); });
  ex.push(fig(c, [0.3, Math.max(0, Math.sin(u * 6)) * 0.4, -1.8], F_ARMS_UP, EMI({ dir: 1, expr: 'joy' }), 1.05));
  lusF(c, t, { cheer: true }, ex); confLoop(t);
}
// big counter (attendance)
function counter(x, y, k, v, size = 190, col = '#ffd23f') { if (k <= 0) return; bigText(x, y, Math.round(v).toLocaleString('en-US'), k, size, col, -4); }

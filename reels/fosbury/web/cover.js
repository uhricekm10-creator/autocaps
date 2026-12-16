function renderCover() {
  // background: stadium side view, blurred a bit
  const c = lookCam(5.2, 1.4, -3.6, 0, 1.6, 0.4, 1000, H * 0.62);
  world(c, 2); blurAll(3, 0.0);
  // diagonal split: top = everyone (dim, cold), bottom = him (warm, glowing)
  const y0 = 820, y1 = 1020;
  ctx.save(); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(W, 0); ctx.lineTo(W, y0); ctx.lineTo(0, y1); ctx.closePath(); ctx.clip();
  ctx.fillStyle = 'rgba(20,30,70,0.55)'; ctx.fillRect(0, 0, W, H);
  // rival straddle face down
  barEnd(560, 610, 24);
  drawMan(530, 515, 1.55, STR_KEYS[1][1], Object.assign({}, RIV, { expr: 'strain' }));
  ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.moveTo(0, y1); ctx.lineTo(W, y0); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.clip();
  const g = ctx.createRadialGradient(560, 1330, 50, 560, 1330, 800); g.addColorStop(0, 'rgba(255,210,80,0.55)'); g.addColorStop(1, 'rgba(255,120,40,0.1)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // glow outline around Fosbury
  const sc = 2.1, hx = 430, hy = 1270, bx = hx + 50 * sc, by = hy + 68 * sc;
  ctx.save(); ctx.shadowColor = '#fff'; ctx.shadowBlur = 0;
  for (const [ox, oy] of [[-8, 0], [8, 0], [0, -8], [0, 8], [-6, -6], [6, 6], [-6, 6], [6, -6]]) { ctx.save(); ctx.translate(ox, oy); ctx.filter = 'brightness(0) invert(1)'; drawMan(hx, hy, sc, ARCH, Object.assign({}, FOS, { flip: -1, expr: 'focus' })); ctx.restore(); }
  ctx.filter = 'none'; ctx.restore();
  barEnd(bx, by, 26, 1);
  drawMan(hx, hy, sc, ARCH, Object.assign({}, FOS, { flip: -1, expr: 'focus' }));
  ctx.restore();
  // split edge
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(0, y1); ctx.lineTo(W, y0); ctx.stroke();
  ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, y1 + 10); ctx.lineTo(W, y0 + 10); ctx.stroke();
  // ribbons
  tag(250, 190, 'EVERYONE', 1, '#ffffff', INK, 78, -6);
  tag(700, 1070, 'HIM', 1, '#ffd23f', INK, 96, -6);
  bigText(560, 790, '✕ FACE DOWN', 1, 70, '#ff5a4a', -6);
  // gold medal + big number
  ctx.save(); ctx.translate(955, 1300); ctx.rotate(0.12); ctx.scale(0.8, 0.8);
  ctx.strokeStyle = '#1f6fd1'; ctx.lineWidth = 22; ctx.beginPath(); ctx.moveTo(-70, -230); ctx.lineTo(0, -90); ctx.lineTo(70, -230); ctx.stroke();
  const mg = ctx.createRadialGradient(-35, -35, 10, 0, 0, 130); mg.addColorStop(0, '#fff7c2'); mg.addColorStop(0.45, '#f5c63a'); mg.addColorStop(1, '#a87806');
  ctx.fillStyle = mg; ctx.strokeStyle = INK; ctx.lineWidth = 11; ctx.beginPath(); ctx.arc(0, 0, 115, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#7a5400'; ctx.font = 'italic 900 90px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('1', 0, 6);
  ctx.restore();
  bigText(540, 1790, 'BACKWARDS = GOLD', 1, 88, '#ffd23f', -4);
  // red curved arrow from the "face down" side to him
  arrow(150, 880, 260, 1210, 1, '#e23b2e', 20, -0.35);
  bigText(540, 360, '1968', 1, 150, '#ffffff', -4);
  vignette(0.3);
}
window.renderCover = renderCover;

function renderCover() {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.textAlign = 'left';
  const split = (x0, x1, key, z, fx, fy) => { ctx.save(); ctx.beginPath(); ctx.moveTo(x0 + 120, 0); ctx.lineTo(x1 + 120, 0); ctx.lineTo(x1 - 120, H); ctx.lineTo(x0 - 120, H); ctx.closePath(); ctx.clip();
    coverDraw(ctx, PHI[key], (x0 + x1) / 2, H / 2, x1 - x0 + 260, H, z, fx, fy); ctx.restore(); };
  split(-200, 960, 'p18', 1.15, 0.45, 0.3); split(960, 2200, 'm21', 1.1, 0.5, 0.35);
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 22; ctx.beginPath(); ctx.moveTo(1080, -10); ctx.lineTo(840, H + 10); ctx.stroke(); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.stroke();
  const v = ctx.createLinearGradient(0, 0, 0, H); v.addColorStop(0, 'rgba(0,0,0,0.45)'); v.addColorStop(0.35, 'rgba(0,0,0,0)'); v.addColorStop(0.7, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.5)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  // chibi in the middle, celebrating
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.ellipse(960, 1000, 200, 34, 0, 0, 7); ctx.fill();
  drawMan(960, 720, 1.9, F_ARMS_UP, Object.assign(LV5(GERRARD), { front: true, expr: 'joy' }));
  ribbon(500, 150, '0–3 DOWN…', 1, '#ffffff', INK, 120, -5);
  ribbon(1450, 150, '…THEN THIS', 1, '#ffd23f', INK, 120, -5);
  arrow(1450, 300, 1560, 520, 1, '#e23b2e', 26, -0.3);
  ctx.save(); ctx.fillStyle = '#e23b2e'; ctx.strokeStyle = INK; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(0, 860); ctx.lineTo(W, 820); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.translate(W / 2, 955); ctx.rotate(-1.2 * D2R); ctx.font = 'italic 900 132px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.strokeStyle = INK; ctx.lineWidth = 16; ctx.strokeText('TOP 4 COMEBACKS EVER', 0, 0); ctx.fillStyle = '#fff'; ctx.fillText('TOP 4 COMEBACKS EVER', 0, 0); ctx.restore();
}

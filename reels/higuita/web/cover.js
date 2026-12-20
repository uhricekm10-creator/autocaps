function renderCover() {
  const y0 = 700, y1 = 880, t = 36;
  // bottom: Wembley night – the scorpion kick
  const c2 = lookCam(36.5, 2.2, -6, 50, 4, 0, 900, H * 0.5);
  wembleyF(c2, t, { cheer: true }, []);
  blurAll(5, 0.3);
  const g = ctx.createRadialGradient(560, 1250, 60, 560, 1250, 700); g.addColorStop(0, 'rgba(255,215,90,0.45)'); g.addColorStop(1, 'rgba(255,215,90,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.translate(560, 1250); ctx.fillStyle = 'rgba(255,240,180,0.12)'; for (let i = 0; i < 12; i++) { ctx.rotate(Math.PI / 6); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-60, -900); ctx.lineTo(60, -900); ctx.closePath(); ctx.fill(); } ctx.restore();
  const s = 2.15, hipY = 1400, hipX = 640;
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.ellipse(560, 1580, 260, 28, 0, 0, 7); ctx.fill();
  drawMan(hipX, hipY, s, SC_SCORP, Object.assign(kit('gkhig'), HIG, { dir: -1, expr: 'smug', gaze: [0.5, -0.3] }));
  const f = (a1, a2) => { const d1 = dirV(a1), d2 = dirV(a2); return [d1[0] * L.l1 + d2[0] * L.l2, d1[1] * L.l1 + d2[1] * L.l2]; };
  const a = f(SC_SCORP.lL1, SC_SCORP.lL2); const bx = hipX - a[0] * s, by = hipY + a[1] * s - 38;
  ballAt(bx, by, 38, 0.3);
  // top: Naples 1990 – Milla steals the ball
  ctx.save(); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(W, 0); ctx.lineTo(W, y0); ctx.lineTo(0, y1); ctx.closePath(); ctx.clip();
  const c1 = lookCam(-18, 1.4, -5.6, -18, 1.1, -0.8, 1050, H * 0.3);
  naplesF(c1, 8, {}, []);
  ctx.fillStyle = 'rgba(255,255,255,0.1)'; ctx.fillRect(0, 0, W, H);
  drawMan(330, 560, 1.3, { tor: -40, head: -20, fx: 0.7, lL1: 140, lL2: 150, lR1: 110, lR2: 120, aL1: 40, aL2: 60, aR1: 10, aR2: 20 }, Object.assign(kit('gkhig'), HIG, { dir: 1, expr: 'shock' }));
  drawMan(760, 560, 1.3, runPose(1.3, -76), Object.assign(kit('cmr'), MILLA, { dir: -1, expr: 'joy' }));
  ballAt(640, 640, 26, 0.5);
  ctx.restore();
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(0, y1); ctx.lineTo(W, y0); ctx.stroke();
  ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, y1 + 10); ctx.lineTo(W, y0 + 10); ctx.stroke();
  tag(380, 150, 'LOST THE BALL', 1, '#ffffff', INK, 64, -6);
  bigText(850, 205, '1990', 1, 110, '#ffd23f', -6);
  stamp(260, 960, 'WEMBLEY', 1, '#e23b2e', -8, 58);
  bigText(860, 950, '1995', 1, 120, '#ffd23f', -6);
  arrow(150, 1040, bx - 70, by - 30, 1, '#e23b2e', 20, -0.35);
  ctx.save(); ctx.translate(540, 1790); ctx.rotate(-3 * D2R); ctx.fillStyle = '#e23b2e'; ctx.strokeStyle = INK; ctx.lineWidth = 10; rrect(-490, -85, 980, 170, 28); ctx.fill(); ctx.stroke(); ctx.restore();
  bigText(540, 1795, 'SCORPION KICK', 1, 104, '#ffd23f', -3);
  vignette(0.3);
}

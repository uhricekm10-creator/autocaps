function renderCover() {
  const y0 = 720, y1 = 900, t = 48;
  // bottom: the trophy
  const c = lookCam(-2, 1.7, 30, 0, 6, 0, 900, H * 0.42);
  kpF(c, t, { cheer: true }, []); blurAll(6, 0.2);
  const g = ctx.createRadialGradient(600, 1150, 60, 600, 1150, 700); g.addColorStop(0, 'rgba(255,215,90,0.45)'); g.addColorStop(1, 'rgba(255,215,90,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  blueConfetti(1.6, 0, 7, 90);
  // top: the bookies' board
  ctx.save(); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(W, 0); ctx.lineTo(W, y0); ctx.lineTo(0, y1); ctx.closePath(); ctx.clip();
  shopBG(0);
  ctx.save(); ctx.translate(540, 0); ctx.scale(0.8, 0.8); ctx.translate(-540, 0);
  oddsBoard(0, 110, 140, 860, [['CHELSEA', '13/8'], ['MAN CITY', '5/2'], ['·'], ['·'], ['LEICESTER', '5000/1']], 4, 1);
  ctx.restore();
  ctx.restore();
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(0, y1); ctx.lineTo(W, y0); ctx.stroke();
  ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, y1 + 10); ctx.lineTo(W, y0 + 10); ctx.stroke();
  man(170, 1640, 1.5, F_ARMS_UP, LEI(VARDY, { front: true, expr: 'laugh' }));
  man(920, 1640, 1.5, F_ARMS_UP, Object.assign(kit('suit'), RANIERI, { front: true, expr: 'laugh' }));
  man(560, 1700, 2.2, F_LIFT_SIDE, LEI(MORGAN, { front: true, expr: 'joy', holdItem: h => trophy(h[0] + 4, h[1] + 30, 0.62, 0.8) }));
  tag(300, 70, '2015', 1, '#ffd23f', INK, 56, -6);
  bigText(540, 640, '5000–1', 1, 190, '#ffd23f', -5);
  stamp(230, 980, '2016', 1, '#e23b2e', -8, 64);
  arrow(1010, 1060, 860, 880, 1, '#e23b2e', 20, 0.35);
  ctx.save(); ctx.translate(540, 1790); ctx.rotate(-3 * D2R); ctx.fillStyle = '#e23b2e'; ctx.strokeStyle = INK; ctx.lineWidth = 10; rrect(-490, -85, 980, 170, 28); ctx.fill(); ctx.stroke(); ctx.restore();
  bigText(540, 1795, 'THEY WON IT', 1, 110, '#ffd23f', -3);
  vignette(0.3);
}

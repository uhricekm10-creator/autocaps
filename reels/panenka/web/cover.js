function renderCover() {
  const y0 = 760, y1 = 940;
  // bottom: Belgrade final – Maier dives, the ball floats down the middle
  const c2 = lookCam(34.5, 2.9, -0.6, 52, 1.5, 0, 2300, 1330);
  const ex = [];
  ex.push(keeperF(c2, 30, { look: MAIER, dir: 1, diveT: 29, expr: () => 'shock', gaze: () => [-0.6, -0.5] }));
  const path = k => chipPath(k, 1.9, 53.7);
  ex.push(ballItem(c2, path(0.72), 0.4));
  belgradeF(c2, 40, { crowd: 'final', boards: ['EURO 76', 'BEOGRAD'], flags: ['tch'], cheer: true }, ex);
  trail(c2, path, 0.72);
  const g = ctx.createRadialGradient(560, 1250, 60, 560, 1250, 700); g.addColorStop(0, 'rgba(255,220,90,0.25)'); g.addColorStop(1, 'rgba(255,140,40,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // top: Prague training – lost every bet
  ctx.save(); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(W, 0); ctx.lineTo(W, y0); ctx.lineTo(0, y1); ctx.closePath(); ctx.clip();
  const c1 = lookCam(44.8, 1.3, -6, 46.6, 1.6, 0.6, 900, H * 0.3);
  trainingF(c1, 9, {}, []);
  ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fillRect(0, 0, W, H);
  drawMan(290, 560, 1.35, { tor: -88, head: -4, fx: 0.3, lL1: 100, lL2: 92, lR1: 80, lR2: 88, aL1: 120, aL2: 100, aR1: -40, aR2: -70 }, Object.assign(kit('gkboh'), HRUSKA, { front: true, expr: 'joy', holdItem: h => beer(h[0] + 4, h[1] - 30, 0.75) }));
  drawMan(760, 570, 1.35, F_SAD, Object.assign(kit('boh'), PANENKA, { front: true, expr: 'sad', holdItem: h => choc(h[0] - 6, h[1] + 4, 0.55, 0.3) }));
  ctx.restore();
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(0, y1); ctx.lineTo(W, y0); ctx.stroke();
  ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, y1 + 10); ctx.lineTo(W, y0 + 10); ctx.stroke();
  tag(380, 150, 'LOST EVERY BET', 1, '#ffffff', INK, 64, -6);
  bigText(850, 205, 'PRAGUE', 1, 96, '#ffd23f', -6);
  stamp(290, 1020, 'EURO FINAL', 1, '#e23b2e', -8, 58);
  bigText(880, 1010, '1976', 1, 120, '#ffd23f', -6);
  arrow(170, 1100, 330, 1300, 1, '#e23b2e', 20, -0.35);
  ctx.save(); ctx.translate(540, 1790); ctx.rotate(-3 * D2R); ctx.fillStyle = '#e23b2e'; ctx.strokeStyle = INK; ctx.lineWidth = 10; rrect(-490, -85, 980, 170, 28); ctx.fill(); ctx.stroke(); ctx.restore();
  bigText(540, 1795, 'NAMED AFTER HIM', 1, 100, '#ffd23f', -3);
  vignette(0.3);
}

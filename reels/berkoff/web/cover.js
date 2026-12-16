function renderCover() {
  const t = 15.3, xs = 30, zs = laneZ(2);
  const c = cam(xs + 0.9, 0, zs - 3.4, 0, 0, 1150, 900);
  const surfLook = Object.assign(other(2), { flip: -1, expr: 'strain' }), sp = backstroke(1.3);
  const berkP = [xs + 1.9, -1.25, ZB];
  splitLevel(c, t, () => {
    aboveWorld(c, t); ropes(c, t);
    const sx = 470, sy = 905, s = 1.7;
    drawMan(sx, sy, s, sp, surfLook);
    ctx.fillStyle = 'rgba(255,255,255,0.95)'; ctx.strokeStyle = INK; ctx.lineWidth = 6;
    for (let k = 0; k < 5; k++) { const x = sx + 360 - k * 210; ctx.beginPath(); ctx.moveTo(x - 90, c.oy + 4); ctx.quadraticCurveTo(x, c.oy - (110 - k * 14), x + 90, c.oy + 4); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    const R = rng(5); for (let i = 0; i < 30; i++) { ctx.beginPath(); ctx.arc(sx + 300 + R() * 200, c.oy - 40 - R() * 150, 6 + R() * 12, 0, 7); ctx.fill(); }
    for (let k = 0; k < 3; k++) arrow(1040, 700 + k * 70, 900, 700 + k * 70, 1, '#e23b2e', 14);
    ctx.fillStyle = 'rgba(20,30,70,0.45)'; ctx.fillRect(0, 0, W, H);
  }, () => {
    underBG(c, t); lightRays(t, 1); fog(0.15);
    ctx.save(); ctx.globalAlpha = 0.45; drawMan(470, 905, 1.7, sp, surfLook); ctx.restore();
    const g = ctx.createRadialGradient(560, 1360, 40, 560, 1360, 700); g.addColorStop(0, 'rgba(160,255,255,0.45)'); g.addColorStop(1, 'rgba(160,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const q = [600, 1290], s = 1.75, pose = dolphin(0.8, 1.2), look = Object.assign({}, BERK, { flip: -1, expr: 'focus' });
    for (const [ox, oy] of [[-9, 0], [9, 0], [0, -9], [0, 9], [-6, -6], [6, 6], [-6, 6], [6, -6]]) { ctx.save(); ctx.translate(ox, oy); ctx.filter = 'brightness(0) invert(1)'; drawMan(q[0], q[1], s, pose, look); ctx.restore(); }
    ctx.filter = 'none'; drawMan(q[0], q[1], s, pose, look);
    ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 4; const R2 = rng(9); for (let i = 0; i < 22; i++) { ctx.beginPath(); ctx.arc(120 + R2() * 260, 1150 + R2() * 250 - i * 6, 6 + R2() * 14, 0, 7); ctx.stroke(); }
  });
  // ribbons
  tag(270, 190, 'EVERYONE', 1, '#ffffff', INK, 80, -6);
  bigText(640, 560, 'WAVES = SLOW', 1, 84, '#ff5a4a', -6);
  tag(200, 1010, 'HIM', 1, '#ffd23f', INK, 100, -6);
  arrow(300, 1080, 540, 1210, 1, '#e23b2e', 22, -0.3);
  bigText(560, 1540, '35 m UNDER', 1, 150, '#ffd23f', -5);
  // bottom banner
  ctx.save(); ctx.translate(540, 1765); ctx.rotate(-3 * D2R); ctx.fillStyle = '#e23b2e'; ctx.strokeStyle = INK; ctx.lineWidth = 10; rrect(-470, -95, 940, 190, 28); ctx.fill(); ctx.stroke(); ctx.restore();
  bigText(540, 1735, 'SO THEY CHANGED', 1, 76, '#ffffff', -3);
  bigText(540, 1825, 'THE RULES', 1, 96, '#ffd23f', -3);
  vignette(0.35);
}

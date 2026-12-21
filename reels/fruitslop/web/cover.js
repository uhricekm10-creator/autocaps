function renderCover() {
  const t = 4.9;
  bg(t, [44, 1.6, -5, 52.5, 1.4, 0, 900, H * 0.42], 9, 0.15);
  ctx.fillStyle = 'rgba(255,0,60,0.18)'; ctx.fillRect(0, 0, W, H);
  rays(540, 900, 0.3, '255,200,120', 0.25);
  // couple in the back, hearts
  shadow(800, 1060, 130); shadow(590, 1060, 110);
  drawFruit('orange', 800, 820, 1.65, Object.assign({}, ARA, { t, expr: 'smug', pose: P_FLEX, gaze: [-0.6, 0] }));
  drawFruit('straw', 600, 830, 1.35, Object.assign({}, FRA, { t, expr: 'love', pose: P_HUG, rot: 10, gaze: [0.8, -0.3] }));
  heart(700, 470, 48, '#ff2266');
  // shocked banana keeper in front
  shadow(300, 1420, 200);
  drawFruit('banana', 330, 1080, 2.6, Object.assign({}, BAN, { t, expr: 'shock', pose: P_SHOCK }));
  brokenHeart(250, 520, 70, 1);
  juiceGlass(880, 1330, 1.5, 1, 0); star4(820, 1220, 60, 1);
  sparkles(1.3, 14, 4);
  bigText(540, 210, 'TRADIMENTO', 1, 140, '#ffffff', -5);
  arrow(560, 330, 690, 620, 1, '#e23b2e', 18, 0.3);
  slopFX(-1);
  vignette(0.3);
  ctx.save(); ctx.translate(540, 1790); ctx.rotate(-3 * D2R); ctx.fillStyle = '#e23b2e'; ctx.strokeStyle = INK; ctx.lineWidth = 10; rrect(-490, -85, 980, 170, 28); ctx.fill(); ctx.stroke(); ctx.restore();
  bigText(540, 1795, 'SPREMUTA!', 1, 120, '#ffd23f', -3);
}

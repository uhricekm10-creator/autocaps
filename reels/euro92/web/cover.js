function renderCover() {
  const t = 40;
  const c = lookCam(0, 1.2, -4.3, 0, 1.4, 0, 1100, H * 0.52);
  stadiumF(c, t, { crowd: 'final', boards: ['EURO 92', 'SVERIGE'], cheer: true, flags: ['den'] }, []);
  const y0 = 760, y1 = 940;
  // top: 1990, keeper holds the ball (cold, dim)
  ctx.save(); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(W, 0); ctx.lineTo(W, y0); ctx.lineTo(0, y1); ctx.closePath(); ctx.clip();
  ctx.fillStyle = 'rgba(15,20,50,0.72)'; ctx.fillRect(0, 0, W, H);
  const gl = kit('gk90', { front: true, expr: 'smile', hair: 'tuft', hairCol: '#6b4a2b' });
  drawMan(330, 700, 1.5, { tor: -90, head: 0, fx: 0, lL1: 98, lL2: 92, lR1: 82, lR2: 88, aL1: 140, aL2: 10, aR1: 40, aR2: 170 }, gl);
  ballAt(330, 600, 58, 0.3);
  stopwatch(790, 520, 130, 4.2, 1);
  ctx.restore();
  // bottom: Denmark with the trophy (glow)
  ctx.save(); ctx.beginPath(); ctx.moveTo(0, y1); ctx.lineTo(W, y0); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.clip();
  const g = ctx.createRadialGradient(560, 1150, 60, 560, 1150, 800); g.addColorStop(0, 'rgba(255,220,90,0.5)'); g.addColorStop(1, 'rgba(255,140,40,0.03)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const la1 = L.a1, la2 = L.a2; L.a1 = 95; L.a2 = 95;
  const pose = { tor: -90, head: -6, fx: 0, lL1: 100, lL2: 92, lR1: 80, lR2: 88, aL1: -110, aL2: -85, aR1: -70, aR2: -95 };
  const look = kit('den', { front: true, num: 3, hair: 'flat', hairCol: '#3a2a1a', expr: 'joy' });
  const cx = 600, cy = 1680, sc = 1.2; const hp = handR(cx, cy, sc, pose, look);
  for (const [x, n, hr, hc] of [[250, 7, 'tuft', '#d8b25a'], [930, 11, 'flat', '#6b4a2b']]) drawMan(x, 1640, 1.1, F_JUMP, kit('den', { front: true, num: n, hair: hr, hairCol: hc, expr: 'joy' }));
  trophy(cx, hp[1] + 14 * sc, sc * 0.95, 1);
  drawMan(cx, cy, sc, pose, look); L.a1 = la1; L.a2 = la2;
  ctx.restore();
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(0, y1); ctx.lineTo(W, y0); ctx.stroke();
  ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, y1 + 10); ctx.lineTo(W, y0 + 10); ctx.stroke();
  tag(370, 170, 'HANDS = BORING', 1, '#8fa3c7', INK, 62, -6);
  bigText(820, 230, '1990', 1, 110, '#ffffff', -6);
  stamp(270, 1020, 'NOT INVITED', 1, '#e23b2e', -8, 58);
  bigText(880, 1010, '1992', 1, 120, '#ffd23f', -6);
  arrow(250, 1090, 440, 1330, 1, '#e23b2e', 20, -0.35);
  ctx.save(); ctx.translate(540, 1790); ctx.rotate(-3 * D2R); ctx.fillStyle = '#e23b2e'; ctx.strokeStyle = INK; ctx.lineWidth = 10; rrect(-460, -85, 920, 170, 28); ctx.fill(); ctx.stroke(); ctx.restore();
  bigText(540, 1795, 'WON IT ALL', 1, 120, '#ffd23f', -3);
  vignette(0.3);
}

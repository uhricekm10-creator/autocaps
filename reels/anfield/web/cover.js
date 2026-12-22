function renderCover() {
  const y0 = 760, y1 = 940, t = 50;
  // bottom: Anfield, the Kop end, Origi + Trent celebrate
  const c = lookCam(PL - 26, 7, 0, PL + 3, 0, 0, 1000, H * 0.25);
  ctx.save(); ctx.translate(0, 700); anfF(c, t, { cheer: true, hands: true }, []); ctx.restore(); blurAll(4, 0.15);
  ctx.fillStyle = '#3f9a45'; ctx.fillRect(0, 1180, W, 740);
  const g = ctx.createRadialGradient(560, 1300, 60, 560, 1300, 700); g.addColorStop(0, 'rgba(255,90,90,0.35)'); g.addColorStop(1, 'rgba(255,90,90,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // top: Camp Nou, Messi celebrates
  ctx.save(); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(W, 0); ctx.lineTo(W, y0); ctx.lineTo(0, y1); ctx.closePath(); ctx.clip();
  const c2 = lookCam(10, 22, -38, 0, 22, 45, 1000, H * 0.3); campF(c2, t, { cheer: true }); blurAll(3, 0.1);
  ctx.fillStyle = 'rgba(10,14,40,0.25)'; ctx.fillRect(0, 0, W, y1);
  man(850, 860, 1.7, F_ARMS_UP, LIVP(MESSI, 'barh', { front: true, expr: 'laugh' }));
  man(630, 880, 1.45, F_ARMS_UP, LIVP(SUAREZ, 'barh', { front: true, expr: 'joy' }));
  ctx.restore();
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(0, y1); ctx.lineTo(W, y0); ctx.stroke();
  ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, y1 + 10); ctx.lineTo(W, y0 + 10); ctx.stroke();
  man(560, 1580, 1.45, F_ARMS_UP, LIVP(ORIGI, 'liv', { front: true, expr: 'laugh' }));
  man(745, 1600, 1.35, F_ARMS_UP, LIVP(TRENT, 'liv', { front: true, expr: 'joy' }));
  man(950, 1590, 1.4, F_ARMS_UP, LIVP(KLOPP, 'klopp', { front: true, expr: 'laugh' }));
  tag(250, 90, 'CAMP NOU', 1, '#ffffff', INK, 52, -6);
  bigText(300, 330, '3–0', 1, 200, '#ffd23f', -5);
  tag(300, 470, 'BARÇA WIN', 1, '#a50044', '#fff', 46, -4);
  stamp(240, 1370, 'ANFIELD', 1, '#c8102e', -8, 64);
  bigText(215, 1190, '4–0', 1, 165, '#ffd23f', -5);
  arrow(330, 560, 300, 1030, 1, '#e23b2e', 20, 0.25);
  ctx.save(); ctx.translate(540, 1790); ctx.rotate(-3 * D2R); ctx.fillStyle = '#e23b2e'; ctx.strokeStyle = INK; ctx.lineWidth = 10; rrect(-500, -85, 1000, 170, 28); ctx.fill(); ctx.stroke(); ctx.restore();
  bigText(540, 1795, 'THE COMEBACK', 1, 104, '#ffd23f', -3);
  vignette(0.3);
}

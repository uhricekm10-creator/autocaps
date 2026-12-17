function renderCover() {
  const t = 12.0, x = 60, y = FL_B(x);
  const c = lookCam(x - 7, y + 3.6, -0.6, x + 8, y - 3.2, 0, 1050, H * 0.5);
  hillWorld(c, t); 
  const y0 = 820, y1 = 1000;
  // top: the judges (dim, cold)
  ctx.save(); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(W, 0); ctx.lineTo(W, y0); ctx.lineTo(0, y1); ctx.closePath(); ctx.clip();
  ctx.fillStyle = 'rgba(15,20,50,0.72)'; ctx.fillRect(0, 0, W, H);
  const xs = [190, 420, 650, 880];
  for (let i = 0; i < 4; i++) { drawMan(xs[i], 870, 1.25, { tor: -90, aL1: 100, aL2: 95, aR1: -60, aR2: -100, lL1: 96, lL2: 92, lR1: 84, lR2: 88 }, { top: '#26407a', shorts: '#26407a', blazer: true, text: '', stripe: null, hair: i % 2 ? 'flat' : 'tuft', hairCol: ['#3a2a1a', '#151515', '#999', '#6b4b2a'][i], front: true, expr: 'serious', glasses: i === 1, shoe: '#222', sock: false });
    card(xs[i] + 45, 500, ['14.0', '13.5', '14.5', '13.5'][i], 1, '#e23b2e', (i - 1.5) * 4); }
  ctx.restore();
  // bottom: him, glowing V
  ctx.save(); ctx.beginPath(); ctx.moveTo(0, y1); ctx.lineTo(W, y0); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.clip();
  const g = ctx.createRadialGradient(560, 1400, 60, 560, 1400, 800); g.addColorStop(0, 'rgba(255,220,90,0.55)'); g.addColorStop(1, 'rgba(255,140,40,0.05)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  jumperPlan(600, 1460, 0.95, -100, 15, {}, { glow: 1, num: '7' });
  ctx.restore();
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(0, y1); ctx.lineTo(W, y0); ctx.stroke();
  ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, y1 + 10); ctx.lineTo(W, y0 + 10); ctx.stroke();
  tag(270, 170, 'JUDGES', 1, '#ffffff', INK, 84, -6);
  bigText(760, 190, '✕ UGLY', 1, 96, '#ff5a4a', -6);
  tag(230, 1080, 'HIM', 1, '#ffd23f', INK, 100, -6);
  arrow(260, 1160, 430, 1330, 1, '#e23b2e', 22, -0.35);
  bigText(860, 1100, '1989', 1, 130, '#ffd23f', -6);
  ctx.save(); ctx.translate(540, 1790); ctx.rotate(-3 * D2R); ctx.fillStyle = '#e23b2e'; ctx.strokeStyle = INK; ctx.lineWidth = 10; rrect(-440, -85, 880, 170, 28); ctx.fill(); ctx.stroke(); ctx.restore();
  bigText(540, 1795, 'V = FARTHER', 1, 110, '#ffd23f', -3);
  vignette(0.3);
}

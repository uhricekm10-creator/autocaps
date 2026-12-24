// thumbnails for the all-winners video (minimal)
function thumbUCL(v) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.filter = 'none'; ctx.globalAlpha = 1;
  if (v === 'A') { // photo wall + giant trophy
    ctx.fillStyle = '#05060c'; ctx.fillRect(0, 0, W, H);
    const keys = ['y60distefano5', 'y72cruyff', 'y99solskjaer', 'y05dudek', 'y12drogba', 'y14ramos', 'y18bale', 'y02volley', 'y86duckadam', 'y67celticcup', 'y15msn', 'y26vitinha'];
    keys.forEach((k, i) => { const cx = 240 + (i % 4) * 480, cy = 180 + Math.floor(i / 4) * 360; ctx.save(); ctx.beginPath(); ctx.rect(cx - 238, cy - 178, 476, 356); ctx.clip(); coverDraw(ctx, PHI[k], cx, cy, 476, 356, 1.05, 0.5, 0.35); ctx.restore(); });
    const g = ctx.createRadialGradient(W / 2, H / 2, 120, W / 2, H / 2, W * 0.62); g.addColorStop(0, 'rgba(6,8,18,0.35)'); g.addColorStop(1, 'rgba(6,8,18,0.88)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const gl = ctx.createRadialGradient(W / 2, 640, 20, W / 2, 640, 420); gl.addColorStop(0, 'rgba(255,220,120,0.55)'); gl.addColorStop(1, 'rgba(255,220,120,0)'); ctx.fillStyle = gl; ctx.fillRect(0, 0, W, H);
    bigEars(W / 2, 830, 1.5, 0.9);
    stroked('EVERY WINNER', W / 2, 150, 190, '#ffffff', '#0b1440', 22, 'center', -3);
    stroked('1956 – 2026', W / 2, 975, 130, '#ffd23f', '#0b1440', 20, 'center', -3);
  } else { // Ramos header photo + big number
    coverDraw(ctx, PHI.y14ramos, W / 2, H / 2, W, H, 1.05, 0.5, 0.3);
    const g = ctx.createLinearGradient(0, 0, W, 0); g.addColorStop(0, 'rgba(6,8,18,0.92)'); g.addColorStop(0.55, 'rgba(6,8,18,0.55)'); g.addColorStop(1, 'rgba(6,8,18,0.1)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    stroked('71', 90, 400, 420, '#ffd23f', '#0b1440', 26, 'left', -4);
    stroked('FINALS', 110, 690, 190, '#ffffff', '#0b1440', 22, 'left', -4);
    stroked('EVERY WINNER', 110, 900, 120, '#ffffff', '#e23b2e', 20, 'left', -4);
  }
}
// minimal variants
function thumbMin(v) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.filter = 'none'; ctx.globalAlpha = 1;
  const glow = (x, y, r, a = 0.5, col = '255,220,140') => { const g = ctx.createRadialGradient(x, y, 10, x, y, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); };
  const txt = (s, x, y, size, col, al = 'left', wt = 900, it = 'italic ') => { ctx.save(); ctx.font = `${it}${wt} ${size}px Inter`; ctx.textAlign = al; ctx.textBaseline = 'middle'; ctx.fillStyle = col; ctx.fillText(s, x, y); ctx.restore(); };
  if (v === 1) { ctx.fillStyle = '#0b1230'; ctx.fillRect(0, 0, W, H); glow(1360, 560, 560, 0.35);
    bigEars(1360, 1010, 3.3, 0); txt('EVERY', 110, 380, 210, '#ffffff'); txt('WINNER', 110, 600, 210, '#ffd23f'); txt('1956 – 2026', 120, 790, 80, 'rgba(255,255,255,0.55)', 'left', 800); }
  if (v === 2) { ctx.fillStyle = '#05060a'; ctx.fillRect(0, 0, W, H);
    const g = ctx.createLinearGradient(W / 2, 0, W / 2, H); g.addColorStop(0, 'rgba(255,240,210,0.0)'); g.addColorStop(1, 'rgba(255,240,210,0.18)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(W / 2 - 90, 0); ctx.lineTo(W / 2 + 90, 0); ctx.lineTo(W / 2 + 520, H); ctx.lineTo(W / 2 - 520, H); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,240,210,0.12)'; ctx.beginPath(); ctx.ellipse(W / 2, 985, 330, 40, 0, 0, 7); ctx.fill();
    bigEars(W / 2, 985, 2.85, 0); txt('71 FINALS', W / 2, 95, 90, '#ffffff', 'center', 900, ''); }
  if (v === 3) { ctx.fillStyle = '#0b1230'; ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 71; i++) { const c = i % 12, r = Math.floor(i / 12), x = 260 + c * 128, y = 255 + r * 118; ctx.save(); if (i < 70) ctx.globalAlpha = 0.35; bigEars(x, y + 50, 0.38, 0); ctx.restore(); }
    txt('71 FINALS', W / 2, 130, 130, '#ffffff', 'center'); txt('24 CHAMPIONS', W / 2, 1010, 70, '#ffd23f', 'center', 800); }
  if (v === 4) { ctx.save(); ctx.filter = 'grayscale(1) contrast(1.15) brightness(0.75)'; coverDraw(ctx, PHI.y14ramos, W / 2, H / 2, W, H, 1.05, 0.5, 0.3); ctx.restore();
    ctx.fillStyle = 'rgba(5,8,20,0.35)'; ctx.fillRect(0, 0, W, H); txt('92:48', 1450, 900, 230, '#ffd23f', 'center', 800, ''); }
  if (v === 5) { ctx.fillStyle = '#f2f0ea'; ctx.fillRect(0, 0, W / 2, H); ctx.fillStyle = '#0b1230'; ctx.fillRect(W / 2, 0, W / 2, H);
    txt('1956', 90, 540, 230, '#0b1230', 'left', 900, ''); txt('2026', W - 90, 540, 230, '#ffffff', 'right', 900, ''); bigEars(W / 2, 960, 3.1, 0); }
  if (v === 6) { ctx.fillStyle = '#ffd23f'; ctx.fillRect(0, 0, W, H); bigEars(560, 1010, 3.3, 0); txt('EVERY', 1050, 400, 190, '#0b1230'); txt('WINNER', 1050, 600, 190, '#0b1230'); txt('OF THE CHAMPIONS LEAGUE', 1060, 760, 52, 'rgba(11,18,48,0.7)', 'left', 800); }
}

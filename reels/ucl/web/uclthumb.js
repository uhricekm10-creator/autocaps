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

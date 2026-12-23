// YouTube thumbnails in the "split + two scoreboards" style
const BADGE = { LIV: ['#c8102e', '#fff'], BAR: ['#a50044', '#ffd23f'], PSG: ['#1d2a5a', '#e30613'], MIL: ['#141414', '#d0021b'], MUN: ['#da291c', '#ffd23f'], BAY: ['#7c1631', '#ffffff'] };
function badge(x, y, r, ab) { if (ab === 'ARG' || ab === 'FRA') { ctx.save(); ctx.translate(x, y); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(0, 0, r * 0.9, 0, 7); ctx.clip();
    if (ab === 'ARG') { ctx.fillStyle = '#75aadb'; ctx.fillRect(-r, -r, 2 * r, 2 * r); ctx.fillStyle = '#fff'; ctx.fillRect(-r, -r * 0.3, 2 * r, r * 0.6); ctx.fillStyle = '#f2b430'; ctx.beginPath(); ctx.arc(0, 0, r * 0.2, 0, 7); ctx.fill(); }
    else { ['#1f3a8a', '#ffffff', '#d8202f'].forEach((c, i) => { ctx.fillStyle = c; ctx.fillRect(-r + i * 2 * r / 3, -r, 2 * r / 3 + 1, 2 * r); }); }
    ctx.restore(); return; } const CI = (window.CREST || {})[ab]; if (CI) { const k = Math.min(2.25 * r / CI.width, 2.25 * r / CI.height), w = CI.width * k, h = CI.height * k; ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 14; ctx.drawImage(CI, x - w / 2, y - h / 2, w, h); ctx.restore(); return; }
  const [c1, c2] = BADGE[ab]; ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill();
  ctx.fillStyle = c1; ctx.beginPath(); ctx.arc(0, 0, r * 0.88, 0, 7); ctx.fill();
  ctx.strokeStyle = c2; ctx.lineWidth = r * 0.1; ctx.beginPath(); ctx.arc(0, 0, r * 0.72, 0, 7); ctx.stroke();
  ctx.fillStyle = '#fff'; ctx.font = `italic 900 ${r * 0.62}px Inter`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(ab, 0, r * 0.04); ctx.restore(); }
function board(cx, y, label, a, score, b) {
  const w = 700, h = 210; ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 30; ctx.fillStyle = '#fff'; ctx.fillRect(cx - w * 0.36, y - 95, w * 0.72, 95); ctx.shadowBlur = 0;
  ctx.fillStyle = '#1f3fd1'; ctx.font = '900 64px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(label, cx, y - 44);
  const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#1f45e0'); g.addColorStop(1, '#1433b0'); ctx.fillStyle = g; ctx.fillRect(cx - w / 2, y, w, h);
  ctx.fillStyle = '#0b1440'; ctx.fillRect(cx - w * 0.2, y, w * 0.4, h);
  const rb = ctx.createLinearGradient(cx - w / 2, 0, cx + w / 2, 0); ['#00e5ff', '#ffe600', '#ff3df2', '#7a5cff'].forEach((c, i) => rb.addColorStop(i / 3, c)); ctx.fillStyle = rb; ctx.fillRect(cx - w / 2, y + h - 8, w, 8);
  badge(cx - w * 0.35, y + h / 2, 82, a); badge(cx + w * 0.35, y + h / 2, 82, b);
  ctx.save(); ctx.translate(cx, y + h / 2 + 6); ctx.scale(0.78, 1); ctx.fillStyle = '#fff'; ctx.font = '900 190px Inter'; ctx.fillText(score, 0, 0); ctx.restore();
  ctx.restore();
}
function bigTitle(txt, y, size = 250) {
  ctx.save(); ctx.translate(W / 2, y); ctx.transform(0.78, 0, -0.2 * 0.78, 1, 0, 0); ctx.font = `italic 900 ${size}px Inter`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  let s = 1; const mw = ctx.measureText(txt).width; if (mw > 2300) s = 2300 / mw; ctx.scale(s, s);
  ctx.shadowColor = '#2f7bff'; ctx.shadowBlur = 50; ctx.strokeStyle = '#0a1a6b'; ctx.lineWidth = 26; ctx.strokeText(txt, 0, 0); ctx.shadowBlur = 0;
  ctx.strokeStyle = '#2a66ff'; ctx.lineWidth = 12; ctx.strokeText(txt, 0, 0);
  const g = ctx.createLinearGradient(0, -size / 2, 0, size / 2); g.addColorStop(0, '#ffffff'); g.addColorStop(0.55, '#ffffff'); g.addColorStop(1, '#9cc8ff'); ctx.fillStyle = g; ctx.fillText(txt, 0, 0); ctx.restore();
}
function half(key, x0, x1, z, fx, fy, sad, dy = 0) {
  ctx.save(); ctx.beginPath(); ctx.rect(x0, 0, x1 - x0, H); ctx.clip(); if (dy) { ctx.filter = 'blur(30px)'; coverDraw(ctx, PHI[key], (x0 + x1) / 2, H / 2, x1 - x0, H, 1.3, fx, 0.1); ctx.filter = 'none'; } coverDraw(ctx, PHI[key], (x0 + x1) / 2, H / 2 + dy, x1 - x0, H, z, fx, fy);
  ctx.fillStyle = sad ? 'rgba(10,20,50,0.12)' : 'rgba(0,0,0,0.12)'; ctx.fillRect(x0, 0, x1 - x0, H); ctx.restore();
}
function renderThumb(o) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  half(o.L[0], 0, 965, o.L[1], o.L[2], o.L[3], true, o.L[4]); half(o.R[0], 955, W, o.R[1], o.R[2], o.R[3], false, o.R[4]);
  const v = ctx.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 1.0); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.6)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  const tg = ctx.createLinearGradient(0, 0, 0, 420); tg.addColorStop(0, 'rgba(0,0,0,0.55)'); tg.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = tg; ctx.fillRect(0, 0, W, 420);
  // neon divider
  ctx.save(); const dg = ctx.createLinearGradient(0, 0, 0, H); ['#00e5ff', '#ffe600', '#ff8a00', '#ff3df2', '#7a5cff'].forEach((c, i) => dg.addColorStop(i / 4, c));
  ctx.strokeStyle = dg; ctx.lineWidth = 10; ctx.shadowColor = '#ffffff'; ctx.shadowBlur = 25; ctx.beginPath(); ctx.moveTo(975, 0); ctx.lineTo(945, H); ctx.stroke(); ctx.restore();
  bigTitle(o.title, o.ty || 170, o.size || 250);
  board(470, 790, o.b1[0], o.b1[1], o.b1[2], o.b1[3]); board(1450, 790, o.b2[0], o.b2[1], o.b2[2], o.b2[3]);
  if (o.chibi) { ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.ellipse(960, 1060, 150, 22, 0, 0, 7); ctx.fill(); drawMan(960, 830, 1.35, F_STAND, Object.assign({}, o.chibi, { front: true, expr: 'shock' })); }
}
const THUMBS = {
  A: { title: 'GREATEST FINAL EVER!', size: 190, ty: 130, L: ['w21', 1.05, 0.5, 0.15], R: ['x15', 1.15, 0.62, 0.3], b1: ['FULL TIME', 'ARG', '3-3', 'FRA'], b2: ['PENALTIES', 'ARG', '4-2', 'FRA'] },
  B: { title: 'MESSI vs MBAPPÉ', size: 220, ty: 140, L: ['w19', 1.1, 0.5, 0.2], R: ['w0', 1.15, 0.62, 0.3], b1: ['FULL TIME', 'ARG', '3-3', 'FRA'], b2: ['PENALTIES', 'ARG', '4-2', 'FRA'] },
};

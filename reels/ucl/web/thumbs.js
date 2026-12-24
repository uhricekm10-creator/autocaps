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
// ---- alternative layouts ----
function stroked(txt, x, y, size, fill, stroke = '#0b1440', lw = 18, align = 'left', rot = -4, maxW = 1800) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot * D2R); ctx.font = `italic 900 ${size}px Inter`; const w = ctx.measureText(txt).width; if (w > maxW) ctx.scale(maxW / w, maxW / w);
  ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 30; ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.strokeText(txt, 0, 0); ctx.shadowBlur = 0; ctx.fillStyle = fill; ctx.fillText(txt, 0, 0); ctx.restore(); }
function full(key, z, fx, fy) { coverDraw(ctx, PHI[key], W / 2, H / 2, W, H, z, fx, fy); }
function miniBoard(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 30; ctx.fillStyle = '#0b1440'; ctx.fillRect(-330, -80, 660, 160); ctx.shadowBlur = 0;
  badge(-250, 0, 62, 'ARG'); badge(250, 0, 62, 'FRA'); ctx.fillStyle = '#fff'; ctx.font = '900 120px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('3-3', 0, 6);
  ctx.fillStyle = '#ffe600'; ctx.fillRect(-330, 80, 660, 56); ctx.fillStyle = '#0b1440'; ctx.font = '900 40px Inter'; ctx.fillText('4-2 ON PENALTIES', 0, 110); ctx.restore(); }
function circleArrow(cx, cy, r, ax, ay) { ctx.save(); ctx.strokeStyle = '#ff2a2a'; ctx.lineWidth = 16; ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 16; ctx.beginPath(); ctx.ellipse(cx, cy, r, r * 0.8, -0.2, 0, 7); ctx.stroke();
  const a = Math.atan2(cy - ay, cx - ax), ex = cx - Math.cos(a) * r * 1.05, ey = cy - Math.sin(a) * r * 0.85; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(ex, ey); ctx.stroke();
  ctx.fillStyle = '#ff2a2a'; ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(ex - 60 * Math.cos(a - 0.45), ey - 60 * Math.sin(a - 0.45)); ctx.lineTo(ex - 60 * Math.cos(a + 0.45), ey - 60 * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); ctx.restore(); }
function vign(a = 0.65) { const v = ctx.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, `rgba(0,0,0,${a})`); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H); }
const ALT = {
  C: () => { full('w21', 1.12, 0.12, 0.08); const g = ctx.createLinearGradient(0, 0, W * 0.65, 0); g.addColorStop(0, 'rgba(5,10,30,0.92)'); g.addColorStop(1, 'rgba(5,10,30,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); vign(0.4);
    stroked('5 WORLD CUPS.', 70, 250, 140, '#ffffff', '#0b1440', 18, 'left', -4, 900); stroked('0 TROPHIES.', 70, 430, 150, '#9cc8ff', '#0b1440', 18, 'left', -4, 900); stroked('LAST CHANCE.', 70, 640, 175, '#ffe600', '#0b1440', 22, 'left', -4, 820); miniBoard(470, 900, 0.95); },
  D: () => { ctx.save(); ctx.filter = 'contrast(1.12) saturate(1.3) brightness(1.04)'; full('w11hd', 1.06, 0.62, 0.5); ctx.restore();
    // spotlight on Martínez, darker edges
    const sp = ctx.createRadialGradient(1350, 560, 150, 1350, 560, 1300); sp.addColorStop(0, 'rgba(0,0,0,0)'); sp.addColorStop(0.55, 'rgba(0,0,0,0.25)'); sp.addColorStop(1, 'rgba(0,0,0,0.85)'); ctx.fillStyle = sp; ctx.fillRect(0, 0, W, H);
    const gt = ctx.createLinearGradient(0, 0, 0, 330); gt.addColorStop(0, 'rgba(0,0,0,0.75)'); gt.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = gt; ctx.fillRect(0, 0, W, 330);
    const gb = ctx.createLinearGradient(0, H - 330, 0, H); gb.addColorStop(0, 'rgba(0,0,0,0)'); gb.addColorStop(1, 'rgba(0,0,0,0.8)'); ctx.fillStyle = gb; ctx.fillRect(0, H - 330, W, 330);
    // glowing circle around the leg + ball
    const cx = 1560, cy = 700; ctx.save(); ctx.shadowColor = '#ff2a2a'; ctx.shadowBlur = 40; ctx.strokeStyle = '#ff3030'; ctx.lineWidth = 18; ctx.beginPath(); ctx.ellipse(cx, cy, 215, 135, -0.15, 0, 7); ctx.stroke();
    ctx.shadowBlur = 0; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(cx, cy, 215, 135, -0.15, 0, 7); ctx.stroke(); ctx.restore();
    // arrow from the title down to the circle
    ctx.save(); ctx.strokeStyle = '#ff3030'; ctx.fillStyle = '#ff3030'; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 14;
    const ax0 = 1870, ay0 = 400, ex = 1770, ey = 620, qx = 1880, qy = 560; ctx.beginPath(); ctx.moveTo(ax0, ay0); ctx.quadraticCurveTo(qx, qy, ex, ey); ctx.stroke();
    const an = Math.atan2(ey - qy, ex - qx); ctx.beginPath(); ctx.moveTo(ex + 30 * Math.cos(an), ey + 30 * Math.sin(an)); ctx.lineTo(ex - 45 * Math.cos(an - 0.5), ey - 45 * Math.sin(an - 0.5)); ctx.lineTo(ex - 45 * Math.cos(an + 0.5), ey - 45 * Math.sin(an + 0.5)); ctx.closePath(); ctx.fill(); ctx.restore();
    // title
    bigTitle('THIS SAVE…', 150, 230);
    // bottom line: trophy + WON A WORLD CUP
    const gl = ctx.createRadialGradient(200, 800, 10, 200, 800, 300); gl.addColorStop(0, 'rgba(255,214,90,0.55)'); gl.addColorStop(1, 'rgba(255,214,90,0)'); ctx.fillStyle = gl; ctx.fillRect(0, 0, W, H);
    wcTrophy(200, 1050, 1.0, 1, 1);
    ctx.save(); ctx.translate(1060, 975); ctx.rotate(-3 * D2R); ctx.font = 'italic 900 150px Inter'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
    const t1 = 'WON A ', t2 = 'WORLD CUP', w1 = ctx.measureText(t1).width, w2 = ctx.measureText(t2).width, x0 = -(w1 + w2) / 2;
    ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 30; ctx.strokeStyle = '#0b1440'; ctx.lineWidth = 22; ctx.strokeText(t1 + t2, x0, 0); ctx.shadowBlur = 0;
    ctx.fillStyle = '#ffffff'; ctx.fillText(t1, x0, 0); const gy = ctx.createLinearGradient(0, -70, 0, 70); gy.addColorStop(0, '#fff6a0'); gy.addColorStop(0.5, '#ffd21a'); gy.addColorStop(1, '#f0a000'); ctx.fillStyle = gy; ctx.fillText(t2, x0 + w1, 0); ctx.restore();
    // 120+3' badge
    ctx.save(); ctx.translate(250, 330); ctx.rotate(-6 * D2R); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 20; ctx.fillStyle = '#e01b1b'; rrect(-200, -62, 400, 124, 20); ctx.fill(); ctx.shadowBlur = 0;
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 6; rrect(-200, -62, 400, 124, 20); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.font = 'italic 900 84px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText("120+3'", 0, 5); ctx.restore();
    },
  E: () => { navyBG(0); const gl = ctx.createRadialGradient(W / 2, 600, 30, W / 2, 600, 560); gl.addColorStop(0, 'rgba(255,214,90,0.55)'); gl.addColorStop(1, 'rgba(255,214,90,0)'); ctx.fillStyle = gl; ctx.fillRect(0, 0, W, H);
    wcTrophy(W / 2, 1010, 1.75, 1, 1);
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.ellipse(420, 1040, 220, 34, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(1500, 1040, 220, 34, 0, 0, 7); ctx.fill();
    drawMan(420, 830, 1.85, Object.assign({}, F_POINT, { aL1: -40 }), ARG(MESSI22, { dir: 1, front: true, expr: 'serious' })); drawMan(1500, 830, 1.85, F_CROSS, FRA(MBAPPE, { dir: -1, front: true, expr: 'smug' }));
    stroked('MESSI vs MBAPPÉ', W / 2, 135, 170, '#ffffff', '#0b1440', 22, 'center', -3); stroked('3-3', W / 2 - 540, 330, 120, '#ffe600', '#0b1440', 20, 'center', -8); stroked('PENS!', W / 2 + 540, 330, 110, '#ff4a4a', '#ffffff', 16, 'center', 6); },
  F: () => { ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); const cols = [['w14', 0.85, 0.2], ['x15', 0.6, 0.3], ['w11', 0.9, 0.4]];
    cols.forEach(([k, fx, fy], i) => { ctx.save(); ctx.beginPath(); ctx.moveTo(i * 640 + 40, 0); ctx.lineTo(i * 640 + 680 + 40, 0); ctx.lineTo(i * 640 + 640 - 40, H); ctx.lineTo(i * 640 - 40 - 40, H); ctx.closePath(); ctx.clip(); coverDraw(ctx, PHI[k], i * 640 + 320, H / 2, 760, H, 1.1, fx, fy); ctx.restore(); });
    ctx.strokeStyle = '#ffe600'; ctx.lineWidth = 12; for (const x of [680, 1320]) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x - 80, H); ctx.stroke(); } vign(0.5);
    stroked('6 GOALS.', 330, 150, 130, '#ffffff', '#0b1440', 18, 'center', -4, 560); stroked('2 COMEBACKS.', 960, 150, 120, '#9cc8ff', '#0b1440', 18, 'center', -4, 560); stroked('PENALTIES.', 1600, 150, 130, '#ffe600', '#0b1440', 18, 'center', -4, 560); miniBoard(W / 2, 930, 0.9); },
};
// ---- minimalist set ----
function mtext(txt, x, y, size, fill = '#fff', align = 'center') { ctx.save(); ctx.font = `900 ${size}px Inter`; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.shadowColor = 'rgba(0,0,0,0.75)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 6; ctx.fillStyle = fill; ctx.fillText(txt, x, y); ctx.restore(); }
function dimEdge(side, a = 0.75) { const g = side === 'b' ? ctx.createLinearGradient(0, H * 0.45, 0, H) : side === 't' ? ctx.createLinearGradient(0, H * 0.55, 0, 0) : side === 'l' ? ctx.createLinearGradient(W * 0.6, 0, 0, 0) : ctx.createLinearGradient(W * 0.4, 0, W, 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${a})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function photo(key, z, fx, fy, f = 'contrast(1.1) saturate(1.2)') { ctx.save(); ctx.filter = f; full(key, z, fx, fy); ctx.restore(); }
Object.assign(ALT, {
  M1: () => { photo('w11hd', 1.06, 0.62, 0.5); const sp = ctx.createRadialGradient(1500, 620, 150, 1500, 620, 1300); sp.addColorStop(0, 'rgba(0,0,0,0)'); sp.addColorStop(1, 'rgba(0,0,0,0.8)'); ctx.fillStyle = sp; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.shadowColor = '#ff2a2a'; ctx.shadowBlur = 30; ctx.strokeStyle = '#ff3030'; ctx.lineWidth = 14; ctx.beginPath(); ctx.ellipse(1560, 700, 215, 135, -0.15, 0, 7); ctx.stroke(); ctx.restore();
    mtext('THIS SAVE.', 80, 150, 160, '#fff', 'left'); },
  M2: () => { ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W / 2, H); ctx.clip(); ctx.filter = 'contrast(1.1) saturate(1.2)'; coverDraw(ctx, PHI.w14, W / 4, H / 2, W / 2, H, 1.25, 0.7, 0.25); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.rect(W / 2, 0, W / 2, H); ctx.clip(); ctx.filter = 'contrast(1.1) saturate(1.2)'; coverDraw(ctx, PHI.x15, W * 0.75, H / 2, W / 2, H, 1.15, 0.66, 0.3); ctx.restore();
    ctx.fillStyle = '#fff'; ctx.fillRect(W / 2 - 3, 0, 6, H); dimEdge('t', 0.75); mtext('3–3', W / 2, 175, 230); },
  M3: () => { photo('w21', 1.2, 0.0, 0.1); dimEdge('l', 0.9); mtext('LAST', 70, 430, 150, '#fff', 'left'); mtext('CHANCE.', 70, 580, 150, '#ffd21a', 'left'); },
  M4: () => { photo('w19', 1.1, 0.5, 0.2); dimEdge('t', 0.6); mtext('FINALLY.', 60, 120, 150, '#fff', 'left'); },
  M5: () => { const g = ctx.createRadialGradient(W / 2, H / 2, 50, W / 2, H / 2, 1100); g.addColorStop(0, '#24366e'); g.addColorStop(1, '#070c22'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const gl = ctx.createRadialGradient(W / 2, 560, 20, W / 2, 560, 500); gl.addColorStop(0, 'rgba(255,214,90,0.45)'); gl.addColorStop(1, 'rgba(255,214,90,0)'); ctx.fillStyle = gl; ctx.fillRect(0, 0, W, H);
    wcTrophy(W / 2, 1000, 1.9, 1, 1);
    for (const x of [430, 1490]) { ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.ellipse(x, 905, 170, 26, 0, 0, 7); ctx.fill(); }
    drawMan(430, 700, 1.6, F_STAND, ARG(MESSI22, { dir: 1, front: true, expr: 'serious' })); drawMan(1490, 700, 1.6, F_STAND, FRA(MBAPPE, { dir: -1, front: true, expr: 'serious' })); mtext('WHO WINS?', W / 2, 140, 150); },
  M6: () => { photo('w13', 1.1, 0.5, 0.5); dimEdge('t', 0.75); mtext('4–2', W / 2, 190, 260, '#fff'); },
});

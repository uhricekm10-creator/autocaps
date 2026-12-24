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
// minimal variants with photos
function thumbPh(v) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.filter = 'none'; ctx.globalAlpha = 1;
  const txt = (s, x, y, size, col, al = 'left', wt = 900, it = 'italic ') => { ctx.save(); ctx.font = `${it}${wt} ${size}px Inter`; ctx.textAlign = al; ctx.textBaseline = 'middle'; ctx.lineWidth = size * 0.12; ctx.strokeStyle = 'rgba(5,8,20,0.85)'; ctx.lineJoin = 'round'; ctx.strokeText(s, x, y); ctx.fillStyle = col; ctx.fillText(s, x, y); ctx.restore(); };
  const ph = (k, x, y, w, h, z = 1, fx = 0.5, fy = 0.4, f = '') => { ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.filter = f || 'none'; coverDraw(ctx, PHI[k], x + w / 2, y + h / 2, w, h, z, fx, fy); ctx.restore(); };
  const shade = (x0, x1, a0, a1) => { const g = ctx.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, `rgba(5,8,20,${a0})`); g.addColorStop(1, `rgba(5,8,20,${a1})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); };
  const glow = (x, y, r) => { const g = ctx.createRadialGradient(x, y, 10, x, y, r); g.addColorStop(0, 'rgba(255,225,150,0.45)'); g.addColorStop(1, 'rgba(255,225,150,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); };
  const bar = (x, y, w, h) => { ctx.fillStyle = '#05081a'; ctx.fillRect(x, y, w, h); };
  if (v === 1) { // then vs now
    ph('y60distefano5', 0, 0, W / 2, H, 1.0, 0.5, 0.5, 'grayscale(1) contrast(1.1) brightness(0.85)'); ph('y26vitinha', W / 2, 0, W / 2, H, 1.0, 0.5, 0.15, 'brightness(0.9)');
    const g = ctx.createLinearGradient(0, H * 0.55, 0, H); g.addColorStop(0, 'rgba(5,8,20,0)'); g.addColorStop(1, 'rgba(5,8,20,0.85)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    bar(W / 2 - 5, 0, 10, H); ctx.fillStyle = '#05081a'; ctx.fillRect(W / 2 - 520, 870, 1040, 160); txt('1956 – 2026', W / 2, 952, 140, '#ffd23f', 'center', 900, ''); }
  if (v === 2) { // the cup itself
    ph('y05gerrard', 0, 0, W, H, 1.0, 0.5, 0.3, 'brightness(0.9) saturate(1.1)'); { const g = ctx.createLinearGradient(0, H * 0.6, 0, H); g.addColorStop(0, 'rgba(5,8,20,0)'); g.addColorStop(1, 'rgba(5,8,20,0.9)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
    txt('EVERY WINNER', W / 2 + 300, 965, 150, '#ffd23f', 'center'); }
  if (v === 3) { // three eras
    const ks = [['y60distefano5', 'grayscale(1) brightness(0.85)', 0.5, '1960'], ['y05gerrard', 'brightness(0.9)', 0.3, '2005'], ['y26vitinha', 'brightness(0.9)', 0.15, '2026']];
    ks.forEach(([k, f, fy], i) => ph(k, i * W / 3, 0, W / 3, H, 1.0, 0.5, fy, f));
    const g = ctx.createLinearGradient(0, H * 0.55, 0, H); g.addColorStop(0, 'rgba(5,8,20,0)'); g.addColorStop(1, 'rgba(5,8,20,0.9)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    bar(W / 3 - 5, 0, 10, H); bar(2 * W / 3 - 5, 0, 10, H); txt('EVERY WINNER', W / 2, 965, 150, '#ffffff', 'center'); }
  if (v === 4) { // one moment, one number
    ph('y14ramos', 0, 0, W, H, 1.05, 0.62, 0.3, 'brightness(0.85)'); shade(0, W * 0.6, 0.9, 0);
    txt('71', 90, 400, 330, '#ffd23f', 'left', 900, ''); txt('FINALS', 100, 620, 150, '#ffffff', 'left'); }
}
// trend-led variants: one focal face, 1–3 huge words, two colours, mobile-readable
function thumbTrend(v) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.filter = 'none'; ctx.globalAlpha = 1;
  const txt = (s, x, y, size, col, al = 'left') => { ctx.save(); ctx.font = `900 ${size}px Inter`; ctx.textAlign = al; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.lineWidth = size * 0.14; ctx.strokeStyle = '#05081a'; ctx.strokeText(s, x, y); ctx.fillStyle = col; ctx.fillText(s, x, y); ctx.restore(); };
  const ph = (k, x, y, w, h, z, fx, fy, f) => { ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.filter = f || 'none'; coverDraw(ctx, PHI[k], x + w / 2, y + h / 2, w, h, z, fx, fy); ctx.restore(); };
  const vgrad = (y0, a) => { const g = ctx.createLinearGradient(0, y0, 0, H); g.addColorStop(0, 'rgba(5,8,26,0)'); g.addColorStop(1, `rgba(5,8,26,${a})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); };
  if (v === 1) { // then vs now, faces bigger, years huge, no box
    ph('y60distefano5', 0, 0, W / 2, H, 1.35, 0.42, 0.22, 'grayscale(1) contrast(1.25) brightness(0.9)'); ph('y26vitinha', W / 2, 0, W / 2, H, 1.08, 0.55, 0.05, 'saturate(1.25) contrast(1.1)');
    vgrad(H * 0.55, 0.9); ctx.fillStyle = GOLD; ctx.fillRect(W / 2 - 6, 0, 12, H);
    txt('1956', W / 4, 940, 230, '#ffffff', 'center'); txt('2026', 3 * W / 4, 940, 230, GOLD, 'center'); }
  if (v === 2) { // one face + the cup, big words in the empty side
    ctx.fillStyle = '#05081a'; ctx.fillRect(0, 0, W, H); ph('y26vitinha', W * 0.42, 0, W * 0.58, H, 1.15, 0.55, 0.2, 'saturate(1.2) contrast(1.1)');
    const g = ctx.createLinearGradient(W * 0.42, 0, W * 0.62, 0); g.addColorStop(0, 'rgba(5,8,26,1)'); g.addColorStop(1, 'rgba(5,8,26,0)'); ctx.fillStyle = g; ctx.fillRect(W * 0.42, 0, W * 0.2, H);
    txt('ALL 71', 90, 400, 230, GOLD); txt('FINALS', 90, 640, 230, '#ffffff'); }
  if (v === 3) { // the legend with five cups, one number
    ctx.fillStyle = '#05081a'; ctx.fillRect(0, 0, W, H); ph('y60distefano5', 0, 0, W * 0.62, H, 1.0, 0.5, 0.45, 'grayscale(1) contrast(1.2)');
    const g = ctx.createLinearGradient(W * 0.45, 0, W * 0.62, 0); g.addColorStop(0, 'rgba(5,8,26,0)'); g.addColorStop(1, 'rgba(5,8,26,1)'); ctx.fillStyle = g; ctx.fillRect(W * 0.45, 0, W * 0.17, H);
    txt('71', 1530, 420, 380, GOLD, 'center'); txt('FINALS', 1530, 700, 150, '#ffffff', 'center'); }
}
// font variants of the trend layouts
async function loadThumbFonts() { const F = [['Anton', 'Anton'], ['Bebas', 'BebasNeue'], ['ArchivoBlack', 'ArchivoBlack'], ['Bowlby', 'BowlbyOne'], ['Oswald', 'Oswald'], ['Playfair', 'PlayfairDisplay'], ['BigShoulders', 'BigShoulders'], ['Teko', 'Teko']];
  for (const [n, f] of F) { const ff = new FontFace(n, `url(fonts/${f}.ttf)`, { weight: '100 900' }); await ff.load(); document.fonts.add(ff); } }
function thumbFont(layout, fam, wt = 400, sc = 1, opt = {}) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.filter = 'none'; ctx.globalAlpha = 1;
  const txt = (s, x, y, size, col, al = 'left', stroke = true) => { size *= sc; ctx.save(); ctx.font = `${opt.it ? 'italic ' : ''}${wt} ${size}px ${fam}`; ctx.textAlign = al; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; if (opt.track) ctx.letterSpacing = opt.track + 'px';
    if (opt.shadow) { ctx.shadowColor = 'rgba(0,0,0,0.75)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 10; } if (stroke && !opt.noStroke) { ctx.lineWidth = size * 0.1; ctx.strokeStyle = opt.stroke || '#05081a'; ctx.strokeText(s, x, y); } ctx.shadowColor = 'transparent'; ctx.fillStyle = col; ctx.fillText(s, x, y); ctx.restore(); };
  const ph = (k, x, y, w, h, z, fx, fy, f) => { ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.filter = f || 'none'; coverDraw(ctx, PHI[k], x + w / 2, y + h / 2, w, h, z, fx, fy); ctx.restore(); };
  
  const G = opt.gold || GOLD, BG = opt.bg || '#05081a', WT = opt.white || '#ffffff', bgr = (() => { const h = BG.replace('#', ''); return [0, 2, 4].map(i => parseInt(h.substr(i, 2), 16)).join(','); })();
  const vgrad = (y0, a) => { const g = ctx.createLinearGradient(0, y0, 0, H); g.addColorStop(0, `rgba(${bgr},0)`); g.addColorStop(1, `rgba(${bgr},${a})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); };
  if (layout === 'split') { ph('y60distefano5', 0, 0, W / 2, H, 1.35, 0.42, 0.22, 'grayscale(1) contrast(1.25) brightness(0.9)'); ph('y26vitinha', W / 2, 0, W / 2, H, 1.08, 0.55, 0.05, 'saturate(1.25) contrast(1.1)');
    vgrad(H * 0.5, 0.92); ctx.fillStyle = G; ctx.fillRect(W / 2 - 6, 0, 12, H);
    if (opt.top) txt(opt.top, W / 2, 95, 90, '#ffffff', 'center');
    txt('1956', W / 4, opt.y || 930, 250, WT, 'center'); txt('2026', 3 * W / 4, opt.y || 930, 250, G, 'center'); }
  if (layout === 'vit') { ctx.fillStyle = BG; ctx.fillRect(0, 0, W, H); ph('y26vitinha', W * 0.42, 0, W * 0.58, H, 1.12, 0.55, 0.12, 'saturate(1.2) contrast(1.1)');
    const g = ctx.createLinearGradient(W * 0.42, 0, W * 0.62, 0); g.addColorStop(0, `rgba(${bgr},1)`); g.addColorStop(1, `rgba(${bgr},0)`); ctx.fillStyle = g; ctx.fillRect(W * 0.42, 0, W * 0.2, H);
    txt(opt.l1 || 'ALL 71', 90, opt.y1 || 400, 230, G); txt(opt.l2 || 'FINALS', 90, opt.y2 || 640, 230, WT); }
  if (layout === 'legend') { ctx.fillStyle = BG; ctx.fillRect(0, 0, W, H); ph('y60distefano5', 0, 0, W * 0.62, H, 1.0, 0.5, 0.45, 'grayscale(1) contrast(1.2)');
    const g = ctx.createLinearGradient(W * 0.45, 0, W * 0.62, 0); g.addColorStop(0, `rgba(${bgr},0)`); g.addColorStop(1, `rgba(${bgr},1)`); ctx.fillStyle = g; ctx.fillRect(W * 0.45, 0, W * 0.17, H);
    txt(opt.l1 || '71', 1530, opt.y1 || 420, opt.s1 || 380, G, 'center'); txt(opt.l2 || 'FINALS', 1530, opt.y2 || 700, opt.s2 || 150, '#ffffff', 'center'); }
}

// starry "European night" pattern for the empty side (no official logo)
function starPattern(x0, x1, base) {
  ctx.save(); ctx.beginPath(); ctx.rect(x0, 0, x1 - x0, H); ctx.clip();
  const g = ctx.createRadialGradient(x0 + (x1 - x0) * 0.35, H * 0.45, 50, x0 + (x1 - x0) * 0.35, H * 0.45, 1100); g.addColorStop(0, '#0a3a86'); g.addColorStop(0.55, base); g.addColorStop(1, '#000c22'); ctx.fillStyle = g; ctx.fillRect(x0, 0, x1 - x0, H);
  const star = (x, y, r, a, rot = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.beginPath(); for (let i = 0; i < 10; i++) { const rr = i % 2 ? r * 0.42 : r, an = -Math.PI / 2 + i * Math.PI / 5; ctx.lineTo(Math.cos(an) * rr, Math.sin(an) * rr); } ctx.closePath(); ctx.fillStyle = `rgba(255,255,255,${a})`; ctx.fill(); ctx.restore(); };
  // curved light sweeps
  ctx.lineWidth = 3; for (let i = 0; i < 7; i++) { ctx.strokeStyle = `rgba(120,190,255,${0.09 + 0.04 * (i % 3)})`; ctx.beginPath(); ctx.ellipse(x0 + (x1 - x0) * 0.2, H * 1.25, 600 + i * 95, 420 + i * 80, -0.25, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke(); }
  // tiled star grid (staggered)
  const sp = 86; for (let r = -1; r < H / sp + 1; r++) for (let c = -1; c < (x1 - x0) / sp + 1; c++) { const x = x0 + c * sp + (r % 2 ? sp / 2 : 0), y = r * sp + 30; star(x, y, r % 2 ? 13 : 9, 0.13 + 0.06 * ((r + c) % 2)); }
  // a few bright stars arranged in a ring like a starball, but generic
  const cx = x0 + (x1 - x0) * 0.78, cy = H * 0.16; for (let i = 0; i < 8; i++) { const an = i * Math.PI / 4; star(cx + Math.cos(an) * 120, cy + Math.sin(an) * 120, 24, 0.22, an); }
  const R = rng(31); for (let i = 0; i < 26; i++) { const x = x0 + R() * (x1 - x0), y = R() * H, r = 1.5 + R() * 3; const gg = ctx.createRadialGradient(x, y, 0, x, y, r * 5); gg.addColorStop(0, 'rgba(200,230,255,0.5)'); gg.addColorStop(1, 'rgba(200,230,255,0)'); ctx.fillStyle = gg; ctx.fillRect(x - r * 5, y - r * 5, r * 10, r * 10); }
  ctx.restore();
}
function thumbStar(fam = 'ArchivoBlack', v = 1) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.filter = 'none'; ctx.globalAlpha = 1;
  starPattern(0, W, '#001a3d');
  const oc = document.createElement('canvas'); oc.width = W; oc.height = H; const o = oc.getContext('2d');
  o.save(); o.beginPath(); o.rect(W * 0.42, 0, W * 0.58, H); o.clip(); o.filter = 'saturate(1.2) contrast(1.1)'; coverDraw(o, PHI.y26vitinha, W * 0.71, H / 2, W * 0.58, H, 1.12, 0.55, 0.12); o.restore();
  o.globalCompositeOperation = 'destination-in'; const g = o.createLinearGradient(W * 0.43, 0, W * 0.58, 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,1)'); o.fillStyle = g; o.fillRect(0, 0, W, H);
  ctx.drawImage(oc, 0, 0);
  const txt = (s, x, y, size, col) => { ctx.save(); ctx.translate(x, y); ctx.scale(0.86, 1); x = 0; y = 0; ctx.font = `400 ${size}px ${fam}`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.lineWidth = size * 0.11; ctx.strokeStyle = '#05081a'; ctx.strokeText(s, x, y); ctx.fillStyle = col; ctx.fillText(s, x, y); ctx.restore(); };
  txt('ALL 71', 80, 320, 250, '#2ee6ff'); txt('FINALS', 80, 640, 250, '#ffffff');
}

// background from the user-supplied official star artwork: left edge strip mirrored, trophy area excluded
function thumbStarArt(img, v = 1, opt = {}) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.filter = 'none'; ctx.globalAlpha = 1;
  ctx.filter = 'saturate(1.35) contrast(1.15) brightness(1.05)';
  if (opt.mode === 'tile') { // zoomed-out kaleidoscope of the trophy-free strip
    const sw = 520, sh = img.height, k = opt.k || 0.62, dw = sw * k, dh = sh * k;
    for (let r = 0; r * dh < H + dh; r++) for (let c = 0; c * dw < W * 0.65; c++) { ctx.save(); ctx.translate(c * dw + (c % 2 ? dw : 0), r * dh - dh * 0.25 + (r % 2 ? dh : 0)); ctx.scale(c % 2 ? -1 : 1, r % 2 ? -1 : 1); ctx.drawImage(img, 0, 0, sw, sh, 0, 0, dw, dh); ctx.restore(); }
  } else { // whole artwork, trophy pushed under the photo, mirrored on the far left
    const k = opt.k || 1.0, dw = img.width * k, dh = img.height * k, ox = opt.ox ?? 1340 - 700 * k, oy = (H - dh) / 2;
    ctx.drawImage(img, ox, oy, dw, dh);
    if (ox > 0) { ctx.save(); ctx.translate(ox * 2, 0); ctx.scale(-1, 1); ctx.drawImage(img, ox, oy, dw, dh); ctx.restore(); }
    if (oy > 0) { ctx.save(); ctx.translate(0, oy * 2); ctx.scale(1, -1); ctx.drawImage(img, ox, oy, dw, dh); ctx.restore(); ctx.save(); ctx.translate(0, (oy + dh) * 2); ctx.scale(1, -1); ctx.drawImage(img, ox, oy, dw, dh); ctx.restore(); }
  }
  ctx.filter = 'none';
  ctx.fillStyle = 'rgba(0,10,60,0.12)'; ctx.fillRect(0, 0, W, H);
  const oc = document.createElement('canvas'); oc.width = W; oc.height = H; const o = oc.getContext('2d');
  o.save(); o.beginPath(); o.rect(W * 0.42, 0, W * 0.58, H); o.clip(); o.filter = 'saturate(1.2) contrast(1.1)'; coverDraw(o, PHI.y26vitinha, W * 0.71, H / 2, W * 0.58, H, 1.12, 0.55, 0.12); o.restore();
  o.globalCompositeOperation = 'destination-in'; const g = o.createLinearGradient(W * 0.43, 0, W * 0.58, 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,1)'); o.fillStyle = g; o.fillRect(0, 0, W, H);
  ctx.drawImage(oc, 0, 0);
  const cols = v === 1 ? ['#2ee6ff', '#ffffff'] : v === 2 ? ['#ffffff', '#ffd23f'] : ['#ffffff', '#ffffff'];
  const txt = (s, x, y, size, col) => { ctx.save(); ctx.translate(x, y); ctx.scale(0.86, 1); ctx.font = `400 ${size}px ArchivoBlack`; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.shadowColor = 'rgba(0,0,30,0.7)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 12; ctx.lineWidth = size * 0.11; ctx.strokeStyle = '#020a2e'; ctx.strokeText(s, 0, 0); ctx.shadowColor = 'transparent'; ctx.fillStyle = col; ctx.fillText(s, 0, 0); ctx.restore(); };
  txt('ALL 71', 80, 320, 250, cols[0]); txt('FINALS', 80, 640, 250, cols[1]);
}
// drawn starball pattern (8 stars round a ball) with neon rainbow edges, after the user's reference art
function starballBG(cx, cy, R, rot = 0) {
  const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, W); g.addColorStop(0, '#1b4dff'); g.addColorStop(0.45, '#0a22c8'); g.addColorStop(1, '#020a5a'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const starPath = (x, y, ro, ri, a) => { ctx.beginPath(); for (let i = 0; i < 10; i++) { const rr = i % 2 ? ri : ro, an = a + i * Math.PI / 5; ctx.lineTo(x + Math.cos(an) * rr, y + Math.sin(an) * rr); } ctx.closePath(); };
  const neon = (x, y) => { const lg = ctx.createLinearGradient(x - 300, y - 300, x + 300, y + 300); lg.addColorStop(0, '#36e0ff'); lg.addColorStop(0.3, '#7dffb0'); lg.addColorStop(0.5, '#fff36b'); lg.addColorStop(0.7, '#ff4fd8'); lg.addColorStop(1, '#5b7bff'); return lg; };
  const one = (x, y, ro, a, alpha) => { const ri = ro * 0.45;
    ctx.save(); ctx.globalAlpha = alpha; starPath(x, y, ro, ri, a); const fg = ctx.createLinearGradient(x - ro, y - ro, x + ro, y + ro); fg.addColorStop(0, '#2f6bff'); fg.addColorStop(0.5, '#1238e0'); fg.addColorStop(1, '#0a1fa8'); ctx.fillStyle = fg; ctx.fill();
    // facets
    ctx.globalAlpha = alpha * 0.35; for (let i = 0; i < 5; i++) { const an = a + i * 2 * Math.PI / 5; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(an) * ro, y + Math.sin(an) * ro); ctx.lineTo(x + Math.cos(an + Math.PI / 5) * ri, y + Math.sin(an + Math.PI / 5) * ri); ctx.closePath(); ctx.fillStyle = i % 2 ? '#4f8bff' : '#0b2bd0'; ctx.fill(); }
    ctx.globalAlpha = alpha; starPath(x, y, ro, ri, a); ctx.lineJoin = 'round'; ctx.shadowColor = '#7fe8ff'; ctx.shadowBlur = 26; ctx.lineWidth = 7; ctx.strokeStyle = neon(x, y); ctx.stroke(); ctx.shadowBlur = 0; ctx.lineWidth = 2.5; ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.stroke(); ctx.restore(); };
  // faint big stars in the far background
  one(cx + R * 2.3, cy - R * 1.5, R * 0.9, -Math.PI / 2 + 0.3, 0.35); one(cx - R * 0.4, cy + R * 2.2, R * 0.8, -Math.PI / 2 - 0.2, 0.35);
  // the ball: dark core then 8 stars, one point outward each
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R * 0.98, 0, 7); const bg2 = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.3, 0, cx, cy, R); bg2.addColorStop(0, 'rgba(13,47,216,0.5)'); bg2.addColorStop(1, 'rgba(3,16,106,0.5)'); ctx.fillStyle = bg2; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(140,200,255,0.25)'; ctx.stroke(); ctx.restore();
  for (let i = 0; i < 8; i++) { const an = rot + i * Math.PI / 4; one(cx + Math.cos(an) * R * 0.68, cy + Math.sin(an) * R * 0.68, R * 0.31, an, 1); }
}
function thumbStarball(v = 1, o = {}) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.filter = 'none'; ctx.globalAlpha = 1;
  starballBG(o.cx ?? 520, o.cy ?? 540, o.R ?? 520, o.rot ?? 0.2);
  ctx.fillStyle = `rgba(2,8,60,${o.dim ?? 0.25})`; ctx.fillRect(0, 0, W, H);
  const oc = document.createElement('canvas'); oc.width = W; oc.height = H; const c = oc.getContext('2d');
  c.save(); c.beginPath(); c.rect(W * 0.42, 0, W * 0.58, H); c.clip(); c.filter = 'saturate(1.2) contrast(1.1)'; coverDraw(c, PHI.y26vitinha, W * 0.71, H / 2, W * 0.58, H, 1.12, 0.55, 0.12); c.restore();
  c.globalCompositeOperation = 'destination-in'; const g = c.createLinearGradient(W * 0.43, 0, W * 0.58, 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,1)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  ctx.drawImage(oc, 0, 0);
  const cols = v === 1 ? ['#2ee6ff', '#ffffff'] : v === 2 ? ['#ffffff', '#ffd23f'] : ['#ffffff', '#ffffff'];
  const txt = (s, x, y, size, col) => { ctx.save(); ctx.translate(x, y); ctx.scale(0.86, 1); ctx.font = `400 ${size}px ArchivoBlack`; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.shadowColor = 'rgba(0,0,30,0.8)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 12; ctx.lineWidth = size * 0.11; ctx.strokeStyle = '#020a2e'; ctx.strokeText(s, 0, 0); ctx.shadowColor = 'transparent'; ctx.fillStyle = col; ctx.fillText(s, 0, 0); ctx.restore(); };
  txt('ALL 71', 80, 320, 250, cols[0]); txt('FINALS', 80, 640, 250, cols[1]);
}
// background = user-supplied starball-stadium artwork (logo corner falls under the photo)
function thumbStadium(img, v = 1, o = {}) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  const k = (o.k || 1) * H / img.height, dw = img.width * k, dh = img.height * k;
  const ox = (o.sx ?? 470) - (o.bx ?? 250) * k, oy = (o.sy ?? 540) - (o.by ?? 168) * k;
  ctx.fillStyle = '#030a24'; ctx.fillRect(0, 0, W, H);
  ctx.filter = 'saturate(1.3) contrast(1.1) brightness(1.1)'; ctx.drawImage(img, ox, oy, dw, dh); ctx.filter = 'none';
  ctx.fillStyle = `rgba(2,6,30,${o.dim ?? 0.15})`; ctx.fillRect(0, 0, W, H);
  const oc = document.createElement('canvas'); oc.width = W; oc.height = H; const c = oc.getContext('2d');
  c.save(); c.beginPath(); c.rect(W * 0.42, 0, W * 0.58, H); c.clip(); c.filter = 'saturate(1.2) contrast(1.1)'; coverDraw(c, PHI.y26vitinha, W * 0.71, H / 2, W * 0.58, H, 1.12, 0.55, 0.12); c.restore();
  c.globalCompositeOperation = 'destination-in'; const g = c.createLinearGradient(W * 0.43, 0, W * 0.58, 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,1)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  ctx.drawImage(oc, 0, 0);
  const cols = v === 1 ? ['#2ee6ff', '#ffffff'] : v === 2 ? ['#ffffff', '#ffd23f'] : ['#ffffff', '#ffffff'];
  const txt = (s, x, y, size, col) => { ctx.save(); ctx.translate(x, y); ctx.scale(0.86, 1); ctx.font = `400 ${size}px ArchivoBlack`; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.shadowColor = 'rgba(0,0,30,0.85)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 12; ctx.lineWidth = size * 0.11; ctx.strokeStyle = '#020a2e'; ctx.strokeText(s, 0, 0); ctx.shadowColor = 'transparent'; ctx.fillStyle = col; ctx.fillText(s, 0, 0); ctx.restore(); };
  const ty = o.ty || [320, 640]; txt('ALL 71', 80, ty[0], 250, cols[0]); txt('FINALS', 80, ty[1], 250, cols[1]);
}

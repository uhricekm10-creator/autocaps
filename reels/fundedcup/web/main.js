const cv = document.getElementById('c'), ctx = cv.getContext('2d'), W = 1080, H = 1920;
const DUR = 32.0, END0 = LINES.end.t0 - 0.1;
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), ease = x => 1 - Math.pow(1 - cl(x), 3), back = x => { x = cl(x); const c = 1.9; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
// assets from the FundedCup pack (assets/), placeholders if missing
const AS = {}; for (const k of ['mark', 'dashboard', 'endcard']) { const im = new Image(); if (ASSET[k]) im.src = ASSET[k]; AS[k] = im; }
const ok = k => AS[k].complete && AS[k].naturalWidth > 0;
const T = [
  { id: 'ars', name: 'ARSENAL', r: 9, body: '#d81e2c', sleeve: '#ffffff', trim: '#ffffff', chips: ['1ST', '37 PTS', '1 DEFEAT IN 16'] },
  { id: 'bri', name: 'BRIGHTON', r: 8, body: '#1a5fc4', sleeve: '#1a5fc4', trim: '#ffffff', stripes: '#ffffff', chips: ['3RD', '11 CONCEDED'] },
  { id: 'liv', name: 'LIVERPOOL', r: 7, body: '#c8102e', sleeve: '#c8102e', trim: '#f5d27a', chips: ['4TH', 'AWAY AT HULL'] },
  { id: 'mci', name: 'MAN CITY', r: 7, body: '#7cc4ee', sleeve: '#7cc4ee', trim: '#0b2346', chips: ['2ND', '6 PTS BEHIND'] },
  { id: 'mun', name: 'MAN UNITED', r: 2, body: '#c4161c', sleeve: '#c4161c', trim: '#111111', chips: ['20TH', '11 PTS FROM 16'] },
];
const RC = r => r >= 8 ? '#35e07a' : r >= 6 ? '#ffd23f' : '#ff4a3d';
function txt(s, x, y, size, col, o = {}) { ctx.save(); ctx.font = `${size}px ${o.f || 'Anton'}`; ctx.textAlign = o.al || 'center'; ctx.textBaseline = 'middle'; if (o.track) ctx.letterSpacing = o.track + 'px'; ctx.lineJoin = 'round';
  if (o.stroke !== false) { ctx.lineWidth = size * (o.sw || 0.12); ctx.strokeStyle = o.sc || '#05070f'; ctx.strokeText(s, x, y); } ctx.fillStyle = col; ctx.fillText(s, x, y); ctx.restore(); }
function rr(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function bg(col, t) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#05070f'); g.addColorStop(0.5, col); g.addColorStop(1, '#05070f'); ctx.fillStyle = '#05070f'; ctx.fillRect(0, 0, W, H);
  ctx.globalAlpha = 0.35; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1;
  // pitch-line motif, slowly drifting
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 6; const dy = (t * 40) % 240;
  ctx.beginPath(); ctx.arc(W / 2, 980, 330, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, 980); ctx.lineTo(W, 980); ctx.stroke();
  for (let y = -240 + dy; y < H; y += 240) { ctx.globalAlpha = 0.5; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y + 120); ctx.stroke(); } ctx.restore();
  const v = ctx.createRadialGradient(W / 2, H / 2, 300, W / 2, H / 2, 1200); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.65)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
}
function shirt(x, y, s, d, rot = 0) { // plain kit, no crest
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  const P = () => { ctx.beginPath(); ctx.moveTo(-110, -200); ctx.quadraticCurveTo(0, -165, 110, -200); ctx.lineTo(260, -120); ctx.lineTo(210, 10); ctx.lineTo(150, -20); ctx.lineTo(150, 230); ctx.quadraticCurveTo(0, 250, -150, 230); ctx.lineTo(-150, -20); ctx.lineTo(-210, 10); ctx.lineTo(-260, -120); ctx.closePath(); };
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 60; ctx.shadowOffsetY = 30; P(); ctx.fillStyle = d.body; ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.save(); P(); ctx.clip();
  if (d.stripes) { ctx.fillStyle = d.stripes; for (let i = -3; i <= 3; i++) ctx.fillRect(i * 60 - 18, -220, 36, 480); }
  ctx.fillStyle = d.sleeve; ctx.beginPath(); ctx.moveTo(110, -200); ctx.lineTo(260, -120); ctx.lineTo(210, 10); ctx.lineTo(150, -20); ctx.lineTo(140, -150); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(-110, -200); ctx.lineTo(-260, -120); ctx.lineTo(-210, 10); ctx.lineTo(-150, -20); ctx.lineTo(-140, -150); ctx.closePath(); ctx.fill();
  const sh = ctx.createLinearGradient(-200, 0, 200, 0); sh.addColorStop(0, 'rgba(0,0,0,0.3)'); sh.addColorStop(0.45, 'rgba(255,255,255,0.12)'); sh.addColorStop(1, 'rgba(0,0,0,0.35)'); ctx.fillStyle = sh; ctx.fillRect(-270, -220, 540, 480);
  ctx.restore();
  ctx.lineWidth = 12; ctx.strokeStyle = d.trim; ctx.beginPath(); ctx.moveTo(-110, -200); ctx.quadraticCurveTo(0, -120, 110, -200); ctx.stroke();
  ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(0,0,0,0.5)'; P(); ctx.stroke(); ctx.restore();
}
function pundit(x, y, t, cardT, r) { // faceless stickman holding a score card
  const up = ease((t - cardT + 0.25) / 0.3), bob = Math.sin(t * 3) * 4;
  ctx.save(); ctx.translate(x, y + bob); ctx.strokeStyle = '#f4f6ff'; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.fillStyle = '#f4f6ff';
  ctx.beginPath(); ctx.arc(0, -250, 46, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(0, -200); ctx.lineTo(0, -60); ctx.moveTo(0, -60); ctx.lineTo(-40, 50); ctx.moveTo(0, -60); ctx.lineTo(40, 50); ctx.stroke();
  const hx = 90 + 70 * up, hy = -150 - 60 * up; ctx.beginPath(); ctx.moveTo(0, -170); ctx.lineTo(hx * 0.5, (hy - 170) / 2 + 30 * (1 - up)); ctx.lineTo(hx, hy); ctx.moveTo(0, -170); ctx.lineTo(-60, -90); ctx.stroke();
  if (up > 0.01) { ctx.save(); ctx.translate(hx + 95, hy + 10); ctx.rotate(-0.08 * (1 - up)); rr(-75, -85, 150, 170, 14); ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = '#05070f'; ctx.stroke(); txt(String(r), 0, 4, 130, RC(r) === '#ffd23f' ? '#c79a00' : RC(r), { stroke: false }); ctx.restore(); }
  ctx.restore();
}
function header(t, i) {
  rr(90, 120, 900, 120, 60); ctx.fillStyle = 'rgba(5,7,15,0.75)'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.stroke();
  txt('BOXING DAY RATINGS', 540, 182, 76, '#ffffff', { stroke: false, track: 2 });
  for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.arc(540 - 120 + k * 60, 290, 14, 0, 7); ctx.fillStyle = k < i ? '#ffffff' : k === i ? '#ffd23f' : 'rgba(255,255,255,0.22)'; ctx.fill(); }
}
function teamScene(t, i) {
  const d = T[i], L = LINES[d.id], t0 = L.t0 - 0.05, nxt = i < 4 ? LINES[T[i + 1].id].t0 : LINES.cta.t0, lt = t - t0;
  const rateT = L.t1 - 0.42; // the rating number is the line's last word
  bg(d.body, t); header(t, i);
  const inn = back(lt / 0.45), out = ease((t - (nxt - 0.2)) / 0.2);
  const sx = 540 + (1 - inn) * 900 - out * 900, rot = Math.sin(t * 1.6) * 0.03 + (1 - inn) * 0.3;
  shirt(sx, 700, 1.15, d, rot);
  txt(d.name, sx, 1080, d.name.length > 8 ? 150 : 175, '#ffffff', { sw: 0.1 });
  // stat chips, timed by their position in the spoken line
  const words = L.text.split(' ').length, span = (L.t1 - L.t0) * 0.78;
  d.chips.forEach((c, k) => { const ct = L.t0 + span * (0.18 + 0.62 * k / Math.max(1, d.chips.length - 1) * 0.9), a = ease((t - ct) / 0.25); if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = a * (1 - out); ctx.font = '58px Archivo'; const w = ctx.measureText(c).width + 70, y = 1215 + k * 98; ctx.translate(540, y); ctx.scale(0.8 + 0.2 * a, 0.8 + 0.2 * a);
    rr(-w / 2, -44, w, 88, 44); ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.stroke(); txt(c, 0, 3, 58, '#ffffff', { f: 'Archivo', stroke: false }); ctx.restore(); });
  // rating bar + stamp
  const by = 1500, rs = ease((t - rateT) / 0.5);
  for (let k = 0; k < 10; k++) { const on = k < d.r && rs > k / d.r; rr(150 + k * 80, by, 66, 34, 10); ctx.fillStyle = on ? RC(d.r) : 'rgba(255,255,255,0.15)'; ctx.globalAlpha = 1 - out; ctx.fill(); ctx.globalAlpha = 1; }
  if (t > rateT) { const p = back((t - rateT) / 0.3), s = 2.2 - 1.2 * p; ctx.save(); ctx.globalAlpha = cl((t - rateT) / 0.12) * (1 - out); ctx.translate(820, 640); ctx.rotate(-0.12); ctx.scale(s, s);
    ctx.beginPath(); ctx.arc(0, 0, 150, 0, 7); ctx.fillStyle = RC(d.r); ctx.fill(); ctx.lineWidth = 12; ctx.strokeStyle = '#05070f'; ctx.stroke();
    txt(String(d.r), -12, -6, 190, '#05070f', { stroke: false }); txt('/10', 70, 70, 56, '#05070f', { stroke: false }); ctx.restore();
    const fl = 1 - cl((t - rateT) / 0.25); if (fl > 0) { ctx.fillStyle = `rgba(255,255,255,${0.35 * fl})`; ctx.fillRect(0, 0, W, H); } }
  pundit(150, 1835, t, rateT, d.r);
}
function hook(t) {
  bg('#2a2f6b', t);
  const a = back(t / 0.35); ctx.save(); ctx.translate(540, 560); ctx.scale(a, a); txt('BOXING DAY', 0, 0, 190, '#ffffff'); txt('RATINGS', 0, 200, 190, '#ffd23f'); ctx.restore();
  const b = back((t - 0.45) / 0.35); ctx.save(); ctx.translate(540, 960); ctx.scale(b, b); rr(-170, -90, 340, 180, 40); ctx.fillStyle = '#ffffff'; ctx.fill(); txt('/10', 0, 6, 150, '#05070f', { stroke: false }); ctx.restore();
  // five plain kits fan in
  T.forEach((d, k) => { const p = back((t - 0.7 - k * 0.12) / 0.35); if (p <= 0) return; shirt(140 + k * 200, 1340 + Math.sin(t * 2 + k) * 8, 0.36 * p, d, (k - 2) * 0.1); });
  // "the last one hurts": United kit gets a red ring + ?
  const q = ease((t - 2.3) / 0.3); if (q > 0) { ctx.save(); ctx.globalAlpha = q; ctx.lineWidth = 12; ctx.strokeStyle = '#ff4a3d'; ctx.beginPath(); ctx.arc(940, 1340, 135, 0, 7 * q); ctx.stroke(); txt('?', 940, 1560, 120, '#ff4a3d'); ctx.restore(); }
  pundit(170, 1800, t, 99, 0);
}
function placeholder(x, y, w, h, label) { rr(x, y, w, h, 30); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill(); ctx.setLineDash([18, 14]); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.stroke(); ctx.setLineDash([]); txt(label, x + w / 2, y + h / 2, 44, 'rgba(255,255,255,0.7)', { f: 'Archivo', stroke: false }); }
function fit(im, x, y, w, h) { const k = Math.min(w / im.naturalWidth, h / im.naturalHeight), dw = im.naturalWidth * k, dh = im.naturalHeight * k; ctx.drawImage(im, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh); }
function lockup(cx, cy, sc) { // brand mark + wordmark
  ctx.save(); ctx.translate(cx, cy); ctx.scale(sc, sc);
  ctx.font = '150px Archivo'; const tw = ctx.measureText('FundedCup').width, mw = 190, gap = 30, x0 = -(mw + gap + tw) / 2;
  if (ok('mark')) ctx.drawImage(AS.mark, x0 - 30, -125, 250, 250);
  txt('FundedCup', x0 + mw + gap, 8, 150, '#ffffff', { f: 'Archivo', al: 'left', stroke: false }); ctx.restore(); }
function cta(t) {
  const t0 = LINES.cta.t0 - 0.05, lt = t - t0; bg('#0b2a6e', t);
  const a = back(lt / 0.4); ctx.save(); ctx.translate(540, 300); ctx.scale(a, a); txt('THINK MY RATINGS', 0, 0, 104, '#ffffff'); txt('ARE WRONG?', 0, 120, 104, '#ffd23f'); ctx.restore();
  // my ratings recap, the viewer is invited to make their own
  T.forEach((d, k) => { const p = ease((lt - 0.2 - k * 0.08) / 0.3); if (p <= 0) return; const y = 560 + k * 112; ctx.save(); ctx.globalAlpha = p; ctx.translate((1 - p) * -200, 0);
    rr(170, y - 46, 740, 92, 46); ctx.fillStyle = 'rgba(255,255,255,0.1)'; ctx.fill(); shirt(235, y, 0.17, d, 0); txt(d.name, 300, y + 3, 64, '#ffffff', { al: 'left', stroke: false });
    ctx.beginPath(); ctx.arc(850, y, 38, 0, 7); ctx.fillStyle = RC(d.r); ctx.fill(); txt(String(d.r), 850, y + 3, 56, '#05070f', { stroke: false }); ctx.restore(); });
  const b = back((lt - 1.0) / 0.45); if (b > 0) { ctx.save(); ctx.translate(540, 1300); ctx.scale(b, b); rr(-470, -130, 940, 260, 60); ctx.fillStyle = '#05070f'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.stroke(); lockup(0, 0, 0.7); ctx.restore(); }
  const c = ease((lt - 1.6) / 0.35); ctx.save(); ctx.globalAlpha = c; txt('MAKE YOUR OWN PICKS', 540, 1560, 86, '#ffffff'); txt('in the FundedCup skill challenge', 540, 1665, 48, '#7fd4ff', { f: 'Archivo' }); ctx.restore();
  txt('18+  ·  skill-based predictions', 540, 1840, 34, 'rgba(255,255,255,0.6)', { f: 'Archivo', stroke: false });
}
function endcard(t) {
  if (ok('endcard')) { ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); fit(AS.endcard, 0, 0, W, H); return; }
  ctx.fillStyle = '#05070f'; ctx.fillRect(0, 0, W, H); const g = ctx.createRadialGradient(540, 860, 50, 540, 860, 900); g.addColorStop(0, 'rgba(40,90,220,0.45)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const lt = t - END0, a = back(lt / 0.4); ctx.save(); ctx.translate(540, 800); ctx.scale(a, a); if (ok('mark')) ctx.drawImage(AS.mark, -200, -200, 400, 400); ctx.restore();
  txt('FundedCup', 540, 1100, 130, '#ffffff', { f: 'Archivo', stroke: false });
  const b = ease((lt - 0.3) / 0.3); ctx.save(); ctx.globalAlpha = b; rr(140, 1250, 800, 130, 65); ctx.fillStyle = '#ffffff'; ctx.fill(); txt('fundedcup.com/tiktok', 540, 1318, 56, '#05070f', { f: 'Archivo', stroke: false }); ctx.restore();
  txt('18+  ·  skill-based predictions', 540, 1840, 34, 'rgba(255,255,255,0.6)', { f: 'Archivo', stroke: false });
}
function renderAt(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  if (t < LINES.ars.t0 - 0.05) hook(t);
  else if (t < LINES.cta.t0 - 0.05) { let i = 0; while (i < 4 && t >= LINES[T[i + 1].id].t0 - 0.05) i++; teamScene(t, i); }
  else if (t < END0) cta(t); else endcard(t);
  // quick white cut flash at section starts
  for (const c of [LINES.ars.t0, LINES.bri.t0, LINES.liv.t0, LINES.mci.t0, LINES.mun.t0, LINES.cta.t0, END0 + 0.05]) { const f = 1 - cl((t - c + 0.05) / 0.12); if (t >= c - 0.05 && f > 0) { ctx.fillStyle = `rgba(255,255,255,${0.25 * f})`; ctx.fillRect(0, 0, W, H); } }
}

const cv = document.getElementById('c'), ctx = cv.getContext('2d'), W = 1080, H = 1920;
const DUR = 44.9, END0 = LINES.end.t0 - 0.1;
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), ease = x => 1 - Math.pow(1 - cl(x), 3), back = x => { x = cl(x); const c = 1.9; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const AS = {}; for (const k of ['mark', 'dashboard', 'endcard']) { const im = new Image(); if (ASSET[k]) im.src = ASSET[k]; AS[k] = im; }
const ok = k => AS[k].complete && AS[k].naturalWidth > 0;
const K = { liv: { body: '#c8102e', sleeve: '#c8102e', trim: '#ffffff' }, mil: { body: '#ffffff', sleeve: '#ffffff', trim: '#c8102e' }, bra: { body: '#ffd400', sleeve: '#ffd400', trim: '#0a8a3a' }, ger: { body: '#ffffff', sleeve: '#ffffff', trim: '#111111' },
  psg: { body: '#0b1f4d', sleeve: '#0b1f4d', trim: '#e30613' }, ars: { body: '#d81e2c', sleeve: '#ffffff', trim: '#ffffff' }, rma: { body: '#f4f4f4', sleeve: '#f4f4f4', trim: '#c9a227' }, lei: { body: '#1d4ea8', sleeve: '#1d4ea8', trim: '#f5c400' } };
const Q = [
  { q: 'q1', a: 'a1', tag: 'ISTANBUL 2005', text: ['LIVERPOOL 0–3 MILAN', 'AT HALF-TIME.', 'FINAL SCORE?'], kits: ['liv', 'mil'], opts: ['3–2', '3–3', '4–3'], ok: 1, note: 'LIVERPOOL WON ON PENS', col: '#c8102e' },
  { q: 'q2', a: 'a2', tag: 'WORLD CUP 2014', text: ['BRAZIL vs GERMANY', 'SEMI-FINAL.', 'FINAL SCORE?'], kits: ['bra', 'ger'], opts: ['0–5', '2–6', '1–7'], ok: 2, note: 'IN BRAZIL', col: '#0a8a3a' },
  { q: 'q3', a: 'a3', tag: 'CHAMPIONS LEAGUE', text: ['WHO WON THE', '2026 FINAL?'], kits: ['psg', 'ars', 'rma'], opts: ['PSG', 'ARSENAL', 'REAL MADRID'], ok: 0, note: 'BEAT ARSENAL IN THE FINAL', col: '#0b1f4d' },
  { q: 'q4', a: 'a4', tag: 'PREMIER LEAGUE', text: ["LEICESTER'S SHOCK", 'TITLE.', 'WHICH SEASON?'], kits: ['lei'], opts: ['2014–15', '2015–16', '2016–17'], ok: 1, note: 'CHAMPIONS OF ENGLAND', col: '#1d4ea8' },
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
function placeholder(x, y, w, h, label) { rr(x, y, w, h, 30); ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fill(); ctx.setLineDash([18, 14]); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.stroke(); ctx.setLineDash([]); txt(label, x + w / 2, y + h / 2, 44, 'rgba(255,255,255,0.7)', { f: 'Archivo', stroke: false }); }
function fit(im, x, y, w, h) { const k = Math.min(w / im.naturalWidth, h / im.naturalHeight), dw = im.naturalWidth * k, dh = im.naturalHeight * k; ctx.drawImage(im, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh); }

function header(i) {
  rr(90, 110, 900, 120, 60); ctx.fillStyle = 'rgba(5,7,15,0.75)'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.stroke();
  txt('FOOTBALL QUIZ', 380, 172, 76, '#ffffff', { stroke: false, track: 2 }); rr(700, 130, 250, 80, 40); ctx.fillStyle = '#ffd23f'; ctx.fill(); txt(`Q${i + 1} / 4`, 825, 172, 60, '#05070f', { stroke: false });
}
function timer(x, y, p, n) { // p: 0..1 elapsed
  ctx.save(); ctx.lineWidth = 22; ctx.strokeStyle = 'rgba(255,255,255,0.15)'; ctx.beginPath(); ctx.arc(x, y, 95, 0, 7); ctx.stroke();
  ctx.strokeStyle = p > 0.66 ? '#ff4a3d' : '#ffd23f'; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(x, y, 95, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - p)); ctx.stroke();
  const s = 1 + 0.15 * (1 - ((p * 3) % 1)); ctx.translate(x, y); ctx.scale(s, s); txt(String(n), 0, 6, 120, '#ffffff'); ctx.restore();
}
function qScene(t, i) {
  const d = Q[i], Lq = LINES[d.q], La = LINES[d.a], t0 = Lq.t0 - 0.05, lt = t - t0, nxt = i < 3 ? LINES[Q[i + 1].q].t0 - 0.05 : LINES.cta.t0 - 0.05;
  const cd0 = Lq.t1 + 0.05, cd1 = La.t0 - 0.05, rev = cd1; // countdown then reveal
  bg(d.col, t); header(i);
  const out = ease((t - (nxt - 0.2)) / 0.2);
  ctx.save(); ctx.globalAlpha = 1 - out;
  // tag + question
  const ta = back(lt / 0.35); ctx.save(); ctx.translate(540, 330); ctx.scale(ta, ta); ctx.font = '50px Archivo'; const tw = ctx.measureText(d.tag).width + 60; rr(-tw / 2, -40, tw, 80, 40); ctx.fillStyle = 'rgba(255,255,255,0.14)'; ctx.fill(); txt(d.tag, 0, 3, 50, '#ffd23f', { f: 'Archivo', stroke: false }); ctx.restore();
  d.text.forEach((s, k) => { const p = ease((lt - 0.1 - k * 0.18) / 0.3); ctx.save(); ctx.globalAlpha = p * (1 - out); txt(s, 540 + (1 - p) * 60, 470 + k * 115, 104, k === d.text.length - 1 ? '#ffd23f' : '#ffffff'); ctx.restore(); });
  // kits
  const kn = d.kits.length, ky = 470 + d.text.length * 115 + 170;
  d.kits.forEach((k, j) => { const p = back((lt - 0.4 - j * 0.12) / 0.4); if (p <= 0) return; const x = 540 + (j - (kn - 1) / 2) * (kn === 3 ? 300 : 330); shirt(x, ky + Math.sin(t * 2 + j) * 6, 0.5 * p, K[k], (j - (kn - 1) / 2) * 0.08); });
  if (kn === 2) txt('vs', 540, ky, 70, '#ffffff');
  // options
  const oy = ky + 260; d.opts.forEach((o, j) => { const p = ease((lt - 1.0 - j * 0.12) / 0.3); if (p <= 0) return; const y = oy + j * 128, rv = ease((t - rev) / 0.25), good = j === d.ok;
    ctx.save(); ctx.globalAlpha = p * (1 - out) * (rv > 0 && !good ? 1 - 0.6 * rv : 1); const sc = good && rv > 0 ? 1 + 0.08 * Math.sin(Math.PI * cl((t - rev) / 0.35)) : 1; ctx.translate(540, y); ctx.scale(sc, sc);
    rr(-380, -52, 760, 104, 52); ctx.fillStyle = good && rv > 0 ? `rgba(53,224,122,${0.25 + 0.75 * rv})` : 'rgba(255,255,255,0.12)'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.stroke();
    txt('ABC'[j], -320, 4, 56, '#ffd23f', { f: 'Archivo', stroke: false }); txt(o, 0, 5, 72, good && rv > 0.5 ? '#05070f' : '#ffffff', { stroke: false });
    if (good && rv > 0) txt('✓', 320, 4, 64, '#05070f', { f: 'Archivo', stroke: false }); ctx.restore(); });
  // countdown (3..1) during the silent gap, then the answer note
  if (t >= cd0 && t < cd1) { const p = (t - cd0) / (cd1 - cd0); timer(540, 1790, p, 3 - Math.floor(p * 3)); }
  if (t >= rev) { const p = back((t - rev - 0.15) / 0.35); ctx.save(); ctx.translate(540, 1790); ctx.scale(p, p); ctx.font = '54px Archivo'; const w = ctx.measureText(d.note).width + 80; rr(-w / 2, -50, w, 100, 50); ctx.fillStyle = '#ffffff'; ctx.fill(); txt(d.note, 0, 4, 54, '#05070f', { f: 'Archivo', stroke: false }); ctx.restore();
    const fl = 1 - cl((t - rev) / 0.25); ctx.fillStyle = `rgba(255,255,255,${0.3 * fl})`; ctx.fillRect(0, 0, W, H); }
  ctx.restore();
}
function hook(t) {
  bg('#2a2f6b', t);
  const a = back(t / 0.35); ctx.save(); ctx.translate(540, 520); ctx.scale(a, a); txt('FOOTBALL', 0, 0, 200, '#ffffff'); txt('QUIZ', 0, 210, 230, '#ffd23f'); ctx.restore();
  const b = back((t - 0.5) / 0.35); ctx.save(); ctx.translate(540, 960); ctx.scale(b, b); rr(-400, -75, 800, 150, 75); ctx.fillStyle = '#ffffff'; ctx.fill(); txt('4 QUESTIONS · 4/4?', 0, 6, 82, '#05070f', { stroke: false }); ctx.restore();
  const tp = cl((t - 0.9) / 2.0); if (t > 0.9) timer(540, 1330, tp, 3 - Math.min(2, Math.floor(tp * 3)));
  ['liv', 'bra', 'psg', 'lei'].forEach((k, j) => { const p = back((t - 1.1 - j * 0.12) / 0.35); if (p <= 0) return; shirt(195 + j * 230, 1640 + Math.sin(t * 2 + j) * 8, 0.34 * p, K[k], (j - 1.5) * 0.1); });
}
function lockup(cx, cy, sc) { ctx.save(); ctx.translate(cx, cy); ctx.scale(sc, sc); ctx.font = '150px Archivo'; const tw = ctx.measureText('FundedCup').width, mw = 190, gap = 30, x0 = -(mw + gap + tw) / 2;
  if (ok('mark')) ctx.drawImage(AS.mark, x0 - 30, -125, 250, 250); txt('FundedCup', x0 + mw + gap, 8, 150, '#ffffff', { f: 'Archivo', al: 'left', stroke: false }); ctx.restore(); }
function cta(t) {
  const t0 = LINES.cta.t0 - 0.05, lt = t - t0; bg('#0b2a6e', t);
  const a = back(lt / 0.4); ctx.save(); ctx.translate(540, 330); ctx.scale(a, a); txt('HOW MANY', 0, 0, 130, '#ffffff'); txt('DID YOU GET?', 0, 140, 130, '#ffd23f'); ctx.restore();
  [0, 1, 2, 3].forEach(k => { const p = back((lt - 0.4 - k * 0.1) / 0.3); if (p <= 0) return; ctx.save(); ctx.translate(255 + k * 190, 700); ctx.scale(p, p); ctx.beginPath(); ctx.arc(0, 0, 70, 0, 7); ctx.fillStyle = '#35e07a'; ctx.fill(); txt(`${k + 1}`, 0, 5, 80, '#05070f', { stroke: false }); ctx.restore(); });
  txt('COMMENT YOUR SCORE 👇', 540, 860, 64, '#ffffff', { f: 'Archivo', stroke: false });
  const b = back((lt - 1.6) / 0.45); if (b > 0) { ctx.save(); ctx.translate(540, 1180); ctx.scale(b, b); rr(-470, -130, 940, 260, 60); ctx.fillStyle = '#05070f'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.stroke(); lockup(0, 0, 0.7); ctx.restore(); }
  const c = ease((lt - 2.4) / 0.35); ctx.save(); ctx.globalAlpha = c; txt('PREDICT FOOTBALL?', 540, 1460, 92, '#ffffff'); txt('Try the FundedCup skill challenge', 540, 1570, 48, '#7fd4ff', { f: 'Archivo' }); ctx.restore();
  txt('18+  ·  skill-based predictions', 540, 1840, 34, 'rgba(255,255,255,0.6)', { f: 'Archivo', stroke: false });
}
function endcard(t) {
  if (ok('endcard')) { ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); fit(AS.endcard, 0, 0, W, H); return; }
  ctx.fillStyle = '#05070f'; ctx.fillRect(0, 0, W, H); const g = ctx.createRadialGradient(540, 860, 50, 540, 860, 900); g.addColorStop(0, 'rgba(40,90,220,0.45)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const lt = t - END0, a = back(lt / 0.4); ctx.save(); ctx.translate(540, 800); ctx.scale(a, a); if (ok('mark')) ctx.drawImage(AS.mark, -200, -200, 400, 400); ctx.restore();
  txt('FundedCup', 540, 1100, 130, '#ffffff', { f: 'Archivo', stroke: false });
  const b = ease((lt - 0.2) / 0.25); ctx.save(); ctx.globalAlpha = b; rr(140, 1250, 800, 130, 65); ctx.fillStyle = '#ffffff'; ctx.fill(); txt('fundedcup.com/tiktok', 540, 1318, 56, '#05070f', { f: 'Archivo', stroke: false }); ctx.restore();
  txt('18+  ·  skill-based predictions', 540, 1840, 34, 'rgba(255,255,255,0.6)', { f: 'Archivo', stroke: false });
}
function renderAt(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  if (t < LINES.q1.t0 - 0.05) hook(t);
  else if (t < LINES.cta.t0 - 0.05) { let i = 0; while (i < 3 && t >= LINES[Q[i + 1].q].t0 - 0.05) i++; qScene(t, i); }
  else if (t < END0) cta(t); else endcard(t);
  for (const c of [LINES.q1.t0, LINES.q2.t0, LINES.q3.t0, LINES.q4.t0, LINES.cta.t0, END0 + 0.05]) { const f = 1 - cl((t - c + 0.05) / 0.12); if (t >= c - 0.05 && f > 0) { ctx.fillStyle = `rgba(255,255,255,${0.25 * f})`; ctx.fillRect(0, 0, W, H); } }
}

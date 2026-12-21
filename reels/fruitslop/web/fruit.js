// ===== glossy "AI slop" fruit characters (original designs) =====
const FRUIT = {
  banana: { c0: '#fff6a8', c1: '#ffd51e', c2: '#d68f00', sh: [-98, -4], sh2: [6, -4], hip: [[-58, 78], [-22, 92]], face: [-46, -18], fs: 0.82 },
  straw: { c0: '#ff9aa8', c1: '#ff2b4a', c2: '#a50d27', sh: [-82, 10], sh2: [82, 10], hip: [[-28, 100], [28, 100]], face: [0, -12], fs: 1 },
  orange: { c0: '#ffd08a', c1: '#ff8c12', c2: '#c2560a', sh: [-98, 8], sh2: [98, 8], hip: [[-34, 92], [34, 92]], face: [0, -8], fs: 1 },
};
const P_STAND = { aL: [120, 100], aR: [60, 80], lL: [98, 92], lR: [82, 88] };
function fruitPath(k) {
  ctx.beginPath();
  if (k === 'banana') { ctx.moveTo(26, -118); ctx.bezierCurveTo(-140, -96, -140, 96, 16, 112); ctx.bezierCurveTo(-28, 70, -28, -70, 26, -118); }
  else if (k === 'straw') { ctx.moveTo(0, -86); ctx.bezierCurveTo(74, -104, 110, -30, 84, 22); ctx.bezierCurveTo(62, 76, 22, 112, 0, 116); ctx.bezierCurveTo(-22, 112, -62, 76, -84, 22); ctx.bezierCurveTo(-110, -30, -74, -104, 0, -86); }
  else ctx.arc(0, 0, 102, 0, 7);
  ctx.closePath();
}
function limb(p, a1, a2, l1, l2, col, w) {
  const d1 = dirV(a1), d2 = dirV(a2); const e = [p[0] + d1[0] * l1, p[1] + d1[1] * l1], h = [e[0] + d2[0] * l2, e[1] + d2[1] * l2];
  ctx.strokeStyle = INK; ctx.lineWidth = w + 6; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(e[0], e[1]); ctx.lineTo(h[0], h[1]); ctx.stroke();
  if (col) { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.stroke(); }
  return h;
}
function star4(x, y, r, a = 1, col = '255,255,240') {
  if (a <= 0 || r <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 1.4); g.addColorStop(0, `rgba(${col},0.9)`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(-r * 1.4, -r * 1.4, r * 2.8, r * 2.8);
  ctx.fillStyle = `rgb(${col})`; ctx.beginPath(); for (let i = 0; i < 8; i++) { const rr = i % 2 ? r * 0.16 : r, a2 = i * Math.PI / 4; ctx.lineTo(Math.cos(a2) * rr, Math.sin(a2) * rr); } ctx.closePath(); ctx.fill(); ctx.restore();
}
function heart(x, y, r, col = '#ff3b7a', a = 1, rot = 0) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(r / 50, r / 50);
  ctx.beginPath(); ctx.moveTo(0, 40); ctx.bezierCurveTo(-60, 0, -55, -50, 0, -22); ctx.bezierCurveTo(55, -50, 60, 0, 0, 40); ctx.closePath();
  const g = ctx.createLinearGradient(0, -45, 0, 40); g.addColorStop(0, '#ff9ec2'); g.addColorStop(1, col); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.beginPath(); ctx.ellipse(-20, -18, 9, 6, -0.6, 0, 7); ctx.fill(); ctx.restore();
}
function eye(x, y, o, side) {
  const e = o.expr || 'happy', g = o.gaze || [0, 0], R = e === 'shock' ? 1.2 : 1;
  if (e === 'cool') return;
  if ((e === 'wink' && side > 0) || e === 'blissful') { ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(x, y + 4, 15, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); return; }
  ctx.fillStyle = '#fff'; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(x, y, 20 * R, 25 * R, 0, 0, 7); ctx.fill(); ctx.stroke();
  ctx.save(); ctx.beginPath(); ctx.ellipse(x, y, 20 * R, 25 * R, 0, 0, 7); ctx.clip();
  const ix = x + g[0] * 6, iy = y + g[1] * 7;
  if (e === 'shock') { ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(ix, iy, 5, 0, 7); ctx.fill(); }
  else if (e === 'love') heart(ix, iy + 2, 17, '#ff2266');
  else {
    const ic = e === 'angry' ? ['#ffec7a', '#ff2a00'] : (o.iris || ['#9ad7ff', '#1b5fb8']);
    const gg = ctx.createRadialGradient(ix, iy - 6, 2, ix, iy, 16); gg.addColorStop(0, ic[0]); gg.addColorStop(1, ic[1]); ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(ix, iy, 15, 0, 7); ctx.fill();
    ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(ix, iy, 7.5, 0, 7); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(ix - 5, iy - 7, 5.5, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(ix + 5, iy + 5, 2.6, 0, 7); ctx.fill();
  }
  if (e === 'smug') { ctx.fillStyle = o.lid; ctx.fillRect(x - 30, y - 34, 60, 32); ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x - 22, y - 2); ctx.lineTo(x + 22, y - 2); ctx.stroke(); }
  ctx.restore();
  if (o.lashes) { ctx.strokeStyle = INK; ctx.lineWidth = 4; for (let i = 0; i < 3; i++) { const a = -Math.PI / 2 + side * (0.5 + i * 0.32); ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * 20, y + Math.sin(a) * 25); ctx.lineTo(x + Math.cos(a) * 31, y + Math.sin(a) * 35); ctx.stroke(); } }
}
function face(o, F) {
  const [fx, fy] = F.face, e = o.expr || 'happy';
  ctx.save(); ctx.translate(fx, fy); ctx.scale(F.fs, F.fs);
  // blush
  if (o.blush || e === 'love' || e === 'happy') { ctx.fillStyle = 'rgba(255,90,140,0.45)'; for (const sx of [-44, 44]) { ctx.beginPath(); ctx.ellipse(sx, 26, 15, 8, 0, 0, 7); ctx.fill(); } }
  eye(-28, 0, o, -1); eye(28, 0, o, 1);
  // brows
  ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.lineWidth = o.thickBrows ? 10 : 6;
  const br = { angry: [[-46, -40, -12, -26], [46, -40, 12, -26]], shock: [[-44, -44, -14, -50], [44, -44, 14, -50]], smug: [[-44, -34, -12, -34], [44, -46, 12, -38]], cry: [[-44, -30, -14, -42], [44, -30, 14, -42]] }[e] || [[-44, -38, -14, -42], [44, -38, 14, -42]];
  if (e !== 'cool') for (const b of br) { ctx.beginPath(); ctx.moveTo(b[0], b[1]); ctx.lineTo(b[2], b[3]); ctx.stroke(); }
  // sunglasses
  if (e === 'cool') { ctx.fillStyle = INK; ctx.beginPath(); ctx.ellipse(-28, 0, 27, 20, 0, 0, 7); ctx.ellipse(28, 0, 27, 20, 0, 0, 7); ctx.fill(); ctx.fillRect(-10, -6, 20, 6);
    const g = ctx.createLinearGradient(-50, -20, 50, 20); g.addColorStop(0, 'rgba(255,255,255,0.0)'); g.addColorStop(0.45, 'rgba(255,255,255,0.55)'); g.addColorStop(0.55, 'rgba(255,255,255,0.0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(-28, 0, 22, 15, 0, 0, 7); ctx.ellipse(28, 0, 22, 15, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-55, -4); ctx.lineTo(-62, -10); ctx.moveTo(55, -4); ctx.lineTo(62, -10); ctx.stroke(); }
  // mouth
  ctx.lineWidth = 5; ctx.strokeStyle = INK; const lip = o.lips;
  if (e === 'shock') { ctx.fillStyle = '#5a0f1a'; ctx.beginPath(); ctx.ellipse(0, 40, 12, 17, 0, 0, 7); ctx.fill(); ctx.stroke(); }
  else if (e === 'angry') { ctx.fillStyle = '#fff'; rrect(-22, 30, 44, 18, 6); ctx.fill(); ctx.stroke(); ctx.lineWidth = 3; for (const x of [-8, 7]) { ctx.beginPath(); ctx.moveTo(x, 30); ctx.lineTo(x, 48); ctx.stroke(); } ctx.beginPath(); ctx.moveTo(-22, 39); ctx.lineTo(22, 39); ctx.stroke(); }
  else if (e === 'smug' || e === 'cool') { ctx.beginPath(); ctx.moveTo(-16, 38); ctx.quadraticCurveTo(4, 44, 20, 30); ctx.stroke(); }
  else if (e === 'cry') { ctx.fillStyle = '#5a0f1a'; ctx.beginPath(); ctx.moveTo(-20, 44); ctx.quadraticCurveTo(0, 22, 20, 44); ctx.quadraticCurveTo(0, 36, -20, 44); ctx.fill(); ctx.stroke(); }
  else if (o.sip) { ctx.fillStyle = '#5a0f1a'; ctx.beginPath(); ctx.ellipse(0, 36, 7, 6, 0, 0, 7); ctx.fill(); ctx.stroke(); }
  else { ctx.fillStyle = '#5a0f1a'; ctx.beginPath(); ctx.moveTo(-22, 30); ctx.quadraticCurveTo(0, 62, 22, 30); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.save(); ctx.clip(); ctx.fillStyle = '#ff6f8a'; ctx.beginPath(); ctx.ellipse(0, 50, 12, 8, 0, 0, 7); ctx.fill(); ctx.restore(); }
  if (lip && e !== 'shock' && e !== 'cry') { ctx.strokeStyle = lip; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-18, 33); ctx.quadraticCurveTo(0, 28, 18, 33); ctx.stroke(); }
  // tears
  if (e === 'cry') { const tt = o.t || 0; for (const sx of [-28, 28]) { ctx.fillStyle = 'rgba(120,200,255,0.9)'; ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(sx - 9, 18); ctx.quadraticCurveTo(sx - 16 + 4 * Math.sin(tt * 9), 80, sx - 4, 140); ctx.lineTo(sx + 6, 140); ctx.quadraticCurveTo(sx + 14, 80, sx + 9, 18); ctx.fill(); ctx.stroke(); } }
  ctx.restore();
}
// x,y = body centre in screen px; s = scale (1 → body ≈ 230 px tall)
function drawFruit(k, x, y, s, o = {}) {
  const F = FRUIT[k], p = Object.assign({}, P_STAND, o.pose || {}), t = o.t || 0;
  ctx.save(); ctx.translate(x, y); ctx.rotate((o.rot || 0) * D2R);
  const sq = o.squash || 0; ctx.scale(s * (o.flip ? -1 : 1) * (1 + sq * 0.6), s * (1 - sq));
  // aura (angry fire / love glow)
  if (o.aura) { const g = ctx.createRadialGradient(0, 0, 60, 0, 0, 260); g.addColorStop(0, o.aura + 'cc'); g.addColorStop(1, o.aura + '00'); ctx.fillStyle = g; ctx.fillRect(-260, -260, 520, 520); }
  if (o.fire) { for (let i = 0; i < 14; i++) { const a = -Math.PI / 2 + (i - 6.5) * 0.24, fl = 150 + 50 * Math.sin(t * 14 + i * 2.1); ctx.fillStyle = i % 2 ? 'rgba(255,120,0,0.85)' : 'rgba(255,210,40,0.85)'; ctx.beginPath(); ctx.moveTo(Math.cos(a - 0.2) * 95, Math.sin(a - 0.2) * 95); ctx.quadraticCurveTo(Math.cos(a) * fl * 1.1, Math.sin(a) * fl * 1.1 - 30, Math.cos(a + 0.05) * fl * 1.35, Math.sin(a) * fl * 1.35 - 20); ctx.lineTo(Math.cos(a + 0.2) * 95, Math.sin(a + 0.2) * 95); ctx.fill(); } }
  // legs (behind)
  const ankles = [limb(F.hip[0], p.lL[0], p.lL[1], 44, 44, null, 9), limb(F.hip[1], p.lR[0], p.lR[1], 44, 44, null, 9)];
  for (const [i, a] of ankles.entries()) { const L = i ? p.lR : p.lL; const fw = Math.cos(L[1] * D2R) >= -0.2 ? 1 : -1; ctx.fillStyle = o.boots || '#1a1a1a'; ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(a[0] + fw * 10, a[1] + 4, 22, 11, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.beginPath(); ctx.ellipse(a[0] + fw * 4, a[1], 8, 3, 0, 0, 7); ctx.fill(); }
  if (o.behindArms) o.behindArms();
  // body with glossy gradient
  fruitPath(k);
  const g = k === 'banana' ? ctx.createLinearGradient(-110, -40, 10, 20) : ctx.createRadialGradient(-30, -40, 10, 0, 0, 120);
  if (k === 'banana') { g.addColorStop(0, F.c2); g.addColorStop(0.35, F.c1); g.addColorStop(0.8, F.c0); g.addColorStop(1, F.c1); } else { g.addColorStop(0, F.c0); g.addColorStop(0.55, F.c1); g.addColorStop(1, F.c2); }
  ctx.fillStyle = g; ctx.fill();
  ctx.save(); ctx.clip();
  if (k === 'orange') { const R = rng(3); ctx.fillStyle = 'rgba(170,70,0,0.28)'; for (let i = 0; i < 140; i++) { const a = R() * 6.28, r = Math.sqrt(R()) * 98; ctx.beginPath(); ctx.arc(Math.cos(a) * r, Math.sin(a) * r, 2.2, 0, 7); ctx.fill(); } }
  if (k === 'straw') { const R = rng(5); for (let yy = -70; yy < 110; yy += 26) for (let xx = -90; xx < 90; xx += 28) { const sx = xx + ((yy / 26) % 2 ? 14 : 0) + (R() - 0.5) * 6, sy = yy + (R() - 0.5) * 6; if (Math.hypot(sx, (sy + 10) * 1.1) < 72) continue; ctx.fillStyle = '#ffe066'; ctx.strokeStyle = 'rgba(120,20,20,0.6)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(sx, sy, 3.5, 6, 0.3, 0, 7); ctx.fill(); ctx.stroke(); } }
  if (k === 'banana') { ctx.strokeStyle = 'rgba(160,100,0,0.45)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(18, -112); ctx.bezierCurveTo(-88, -70, -88, 70, 10, 106); ctx.stroke(); }
  // hyper gloss: big soft sheen + sharp specular streak + rim light
  const sh = ctx.createRadialGradient(-40, -60, 4, -40, -60, 90); sh.addColorStop(0, 'rgba(255,255,255,0.75)'); sh.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = sh; ctx.fillRect(-140, -140, 220, 200);
  ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.beginPath(); ctx.ellipse(k === 'banana' ? -78 : -50, -58, 9, 26, 0.5, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(k === 'banana' ? -70 : -34, -86, 5, 0, 7); ctx.fill();
  ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = 'rgba(255,200,255,0.35)'; ctx.lineWidth = 14; fruitPath(k); ctx.translate(6, 6); ctx.stroke();
  ctx.restore();
  fruitPath(k); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.stroke();
  // tops: stem / leaves
  if (k === 'banana') { ctx.fillStyle = '#6b4a1c'; ctx.strokeStyle = INK; ctx.lineWidth = 4; rrect(16, -138, 16, 26, 5); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#3a2a10'; ctx.beginPath(); ctx.ellipse(14, 110, 8, 6, 0.4, 0, 7); ctx.fill(); }
  if (k === 'straw' || k === 'orange') { const n = k === 'straw' ? 6 : 2, ty = k === 'straw' ? -86 : -100;
    for (let i = 0; i < n; i++) { const a = k === 'straw' ? -Math.PI / 2 + (i - (n - 1) / 2) * 0.55 : -Math.PI / 2 + (i ? 0.6 : 0.1); ctx.save(); ctx.translate(0, ty); ctx.rotate(a + Math.PI / 2); ctx.fillStyle = i % 2 ? '#3fc45a' : '#2ea84a'; ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-10, 0); ctx.quadraticCurveTo(-16, -30, 0, k === 'straw' ? -44 : -50); ctx.quadraticCurveTo(16, -30, 10, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }
    ctx.fillStyle = '#5a3a1a'; ctx.strokeStyle = INK; ctx.lineWidth = 4; rrect(-5, ty - 26, 10, 26, 4); ctx.fill(); ctx.stroke(); }
  if (o.bow) { ctx.save(); ctx.translate(34, -96); ctx.fillStyle = '#ff5fae'; ctx.strokeStyle = INK; ctx.lineWidth = 4; for (const sx of [-1, 1]) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(sx * 30, -26, sx * 32, 0); ctx.quadraticCurveTo(sx * 30, 24, 0, 0); ctx.fill(); ctx.stroke(); } ctx.beginPath(); ctx.arc(0, 0, 8, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); }
  if (o.band) { ctx.save(); fruitPath(k); ctx.clip(); ctx.fillStyle = o.band; ctx.fillRect(-120, -80, 240, 16); ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(-120, -78, 240, 4); ctx.restore(); }
  face(Object.assign({ lid: F.c1 }, o), F);
  if (o.chain) { ctx.save(); ctx.strokeStyle = '#ffd84a'; ctx.lineWidth = 7; ctx.setLineDash([9, 5]); ctx.beginPath(); ctx.arc(0, 40, 62, 0.35, Math.PI - 0.35); ctx.stroke(); ctx.setLineDash([]); ctx.fillStyle = '#ffd84a'; ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 103, 13, 0, 7); ctx.fill(); ctx.stroke(); star4(-4, 99, 10, 1); ctx.restore(); }
  // arms (front)
  const hands = [limb(F.sh, p.aL[0], p.aL[1], 46, 44, null, 9), limb(F.sh2, p.aR[0], p.aR[1], 46, 44, null, 9)];
  for (const h of hands) { const gr = o.gloves; ctx.fillStyle = gr || '#ffffff'; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(h[0], h[1], gr ? 21 : 14, 0, 7); ctx.fill(); ctx.stroke(); if (gr) { ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.beginPath(); ctx.arc(h[0] - 6, h[1] - 7, 6, 0, 7); ctx.fill(); ctx.fillStyle = INK; ctx.fillRect(h[0] - 12, h[1] + 10, 24, 6); } }
  if (o.hold) o.hold(hands);
  ctx.restore();
  return null;
}
function juiceGlass(x, y, s, fill = 1, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = INK; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(-40, -70); ctx.lineTo(40, -70); ctx.lineTo(30, 70); ctx.lineTo(-30, 70); ctx.closePath(); ctx.fillStyle = 'rgba(220,240,255,0.35)'; ctx.fill();
  ctx.save(); ctx.clip(); const top = lerp(70, -50, fill); const g = ctx.createLinearGradient(0, top, 0, 70); g.addColorStop(0, '#ffb43a'); g.addColorStop(1, '#ff7a00'); ctx.fillStyle = g; ctx.fillRect(-50, top + 3 * Math.sin(t * 6), 100, 140);
  ctx.fillStyle = 'rgba(255,255,255,0.8)'; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(-16 + i * 8, top + 20 + ((t * 40 + i * 17) % 50), 3, 0, 7); ctx.fill(); } ctx.restore();
  ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.fillRect(-30, -60, 7, 110);
  // straw + umbrella + slice
  ctx.strokeStyle = INK; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(12, 30); ctx.lineTo(28, -110); ctx.lineTo(48, -126); ctx.stroke(); ctx.strokeStyle = '#ff4fa3'; ctx.lineWidth = 6; ctx.stroke();
  ctx.fillStyle = '#ff8c12'; ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(-40, -70, 26, Math.PI * 0.95, Math.PI * 2.05); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#ffd08a'; ctx.beginPath(); ctx.arc(-40, -70, 18, Math.PI, 2 * Math.PI); ctx.fill();
  ctx.restore();
}

// ===== post effects + first-person helpers =====
const FXC = document.createElement('canvas'); FXC.width = W; FXC.height = H; const fxc = FXC.getContext('2d');
const FXR = document.createElement('canvas'); FXR.width = W; FXR.height = H; const fxr = FXR.getContext('2d');
function snap() { fxc.globalCompositeOperation = 'copy'; fxc.drawImage(cv, 0, 0); fxc.globalCompositeOperation = 'source-over'; }
// spike envelope: quick attack, exponential decay
const spike = (t, t0, d = 0.35) => t < t0 ? 0 : Math.exp(-(t - t0) / d) * (t - t0 < 0.02 ? (t - t0) / 0.02 : 1);
// RGB split: red one way, cyan the other
function chroma(px) { if (px < 0.6) return; snap();
  fxr.globalCompositeOperation = 'copy'; fxr.drawImage(FXC, 0, 0); fxr.globalCompositeOperation = 'multiply'; fxr.fillStyle = '#ff0000'; fxr.fillRect(0, 0, W, H);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'copy'; ctx.drawImage(FXC, -px, 0); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = '#00ffff'; ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = 'lighter'; ctx.drawImage(FXR, px, 0); ctx.restore(); }
// horizontal glitch slices
function glitch(t, amt) { if (amt < 0.05) return; snap(); const R = rng(Math.floor(t * 30) * 13 + 5), n = Math.round(3 + 8 * amt);
  for (let i = 0; i < n; i++) { const y = R() * H, h = 8 + R() * 90 * amt, dx = (R() - 0.5) * 160 * amt; ctx.drawImage(FXC, 0, y, W, h, dx, y, W, h); if (R() < 0.3) { ctx.fillStyle = `rgba(${R() < 0.5 ? '255,30,40' : '40,220,255'},${0.18 * amt})`; ctx.fillRect(0, y, W, h); } } }
// radial zoom blur (for cuts and shocks)
function zoomBlur(amt, cx = W / 2, cy = H / 2) { if (amt < 0.02) return; snap(); ctx.save();
  for (let i = 1; i <= 6; i++) { const s = 1 + amt * 0.03 * i; ctx.globalAlpha = 0.22 * (1 - i / 7); ctx.setTransform(s, 0, 0, s, cx * (1 - s), cy * (1 - s)); ctx.drawImage(FXC, 0, 0); } ctx.restore(); }
// pulse zoom of the whole frame (heartbeat)
function pulseZoom(s, cx = W / 2, cy = H / 2) { if (Math.abs(s - 1) < 0.001) return; snap(); ctx.save(); ctx.setTransform(s, 0, 0, s, cx * (1 - s), cy * (1 - s)); ctx.drawImage(FXC, 0, 0); ctx.restore(); }
// colour grade: teal shadows / warm highlights (soft-light), optional tint
function grade(warm = 0.5, a = 0.35) { ctx.save(); ctx.globalCompositeOperation = 'soft-light'; const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, `rgba(${Math.round(lerp(20, 255, warm))},${Math.round(lerp(90, 150, warm))},${Math.round(lerp(140, 60, warm))},${a})`); g.addColorStop(1, `rgba(10,40,60,${a})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); }
// blur the whole frame (eyes opening)
function blurAll(px) { if (px < 0.3) return; snap(); ctx.save(); ctx.globalCompositeOperation = 'copy'; ctx.filter = `blur(${px}px)`; ctx.drawImage(FXC, 0, 0); ctx.restore(); }
// floating embers / dust in a warm room
function embers(t, n = 40, seed = 3, col = '255,160,70') { const R = rng(seed); ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) { const sp = 30 + R() * 70, x0 = R() * W, ph = R() * 7, life = 4 + R() * 4, u = ((t + R() * life) % life) / life, x = x0 + Math.sin(t * 0.8 + ph) * 40, y = H * 1.05 - u * H * 1.1 - sp * 0.2, r = 1.5 + R() * 3.5, a = Math.sin(u * Math.PI) * (0.35 + 0.5 * R());
    const g = ctx.createRadialGradient(x, y, 0, x, y, r * 5); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(x - r * 5, y - r * 5, r * 10, r * 10); } ctx.restore(); }
// god rays from a point
function rays(x, y, a = 0.12, col = '255,170,90', n = 7, t = 0, len = 1500) { ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) { const ang = -Math.PI / 2 + (i - (n - 1) / 2) * 0.22 + Math.sin(t * 0.4 + i) * 0.03, w = 0.05 + 0.03 * Math.sin(i * 3.1);
    const g = ctx.createRadialGradient(x, y, 0, x, y, len); g.addColorStop(0, `rgba(${col},${a * (0.6 + 0.4 * Math.sin(t * 1.7 + i * 2))})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, len, ang - w, ang + w); ctx.closePath(); ctx.fill(); } ctx.restore(); }
// anamorphic lens flare streak
function flare(x, y, a = 0.6, len = 420, col = '255,190,110') { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createLinearGradient(x - len, 0, x + len, 0); g.addColorStop(0, `rgba(${col},0)`); g.addColorStop(0.5, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(x - len, y - 3, len * 2, 6);
  const r = ctx.createRadialGradient(x, y, 0, x, y, 90); r.addColorStop(0, `rgba(${col},${a * 0.7})`); r.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = r; ctx.fillRect(x - 90, y - 90, 180, 180); ctx.restore(); }
// eyelids (0 closed .. 1 open)
function eyelids(o) { if (o >= 0.999) return; const h = (1 - o) * H * 0.52; ctx.fillStyle = '#020203';
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(W, 0); ctx.lineTo(W, h - 120); ctx.quadraticCurveTo(W / 2, h + 120, 0, h - 120); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(0, H); ctx.lineTo(W, H); ctx.lineTo(W, H - h + 120); ctx.quadraticCurveTo(W / 2, H - h - 120, 0, H - h + 120); ctx.closePath(); ctx.fill(); }
// first-person hands: sleeves from the bottom edge to hand points
function povArm(x0, y0, x1, y1, sleeve, opt = {}) { const r = opt.r || 52; ctx.save(); ctx.lineCap = 'round';
  ctx.strokeStyle = '#121014'; ctx.lineWidth = r * 2 + 16; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo((x0 + x1) / 2 + (opt.bend || 0), (y0 + y1) / 2, x1, y1); ctx.stroke();
  ctx.strokeStyle = sleeve; ctx.lineWidth = r * 2; ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.lineWidth = r * 0.5; ctx.beginPath(); ctx.moveTo(x0 - r * 0.4, y0); ctx.quadraticCurveTo((x0 + x1) / 2 + (opt.bend || 0) - r * 0.4, (y0 + y1) / 2, x1 - r * 0.4, y1); ctx.stroke();
  ctx.fillStyle = opt.skin || '#f2efe9'; ctx.strokeStyle = '#121014'; ctx.lineWidth = 10; ctx.beginPath(); ctx.ellipse(x1 + (opt.hx || 0), y1 - r * 0.6, r * 0.95, r * 0.85, opt.rot || 0, 0, 7); ctx.fill(); ctx.stroke();
  if (opt.fist) { ctx.lineWidth = 6; for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(x1 + i * r * 0.4 + (opt.hx || 0), y1 - r * 1.2); ctx.lineTo(x1 + i * r * 0.4 + (opt.hx || 0), y1 - r * 0.8); ctx.stroke(); } }
  ctx.restore(); }
// heartbeat envelope (beats per second bps)
const beat = (t, bps = 1.6) => { const u = (t * bps) % 1; return Math.exp(-u * 9) + 0.6 * Math.exp(-Math.max(0, u - 0.18) * 11) * (u > 0.18 ? 1 : 0); };

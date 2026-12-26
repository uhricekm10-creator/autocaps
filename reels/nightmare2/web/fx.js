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
// ===== particle system (stateless: every particle is derived from its seed + spawn time, so any frame can be rendered alone) =====
// spec: { seed, rate (per s), t0, t1, life [min,max], pos(R) -> [x,y,z], vel(R) -> [vx,vy,vz], g [gx,gy,gz], drag, turb, size [min,max] (m), grow,
//         col 'r,g,b', alpha, add (additive), glow, shape: 'soft'|'dot'|'mist'|'streak', fade [in,out] (fractions of life), bias }
function particles(c, t, sp) {
  const rate = sp.rate, t0 = sp.t0 ?? -10, t1 = Math.min(sp.t1 ?? 1e9, t), lifeMax = sp.life[1];
  const i0 = Math.max(0, Math.floor((t - lifeMax - t0) * rate)), i1 = Math.floor((t1 - t0) * rate);
  for (let i = i0; i <= i1; i++) {
    const R = rng((sp.seed || 1) * 7919 + i * 104729 + 17), ts = t0 + (i + R()) / rate, age = t - ts, life = lerp(sp.life[0], sp.life[1], R());
    if (age < 0 || age > life || ts > t1) continue;
    const u = age / life, p0 = sp.pos(R), v0 = sp.vel ? sp.vel(R) : [0, 0, 0], g = sp.g || [0, 0, 0], dr = sp.drag || 0;
    const k = dr > 0 ? (1 - Math.exp(-dr * age)) / dr : age, kg = dr > 0 ? (age - k) / dr : age * age / 2;   // integrated drag
    const tb = sp.turb || 0, ph = R() * 50;
    const p = [p0[0] + v0[0] * k + g[0] * kg + tb * Math.sin(age * 1.7 + ph), p0[1] + v0[1] * k + g[1] * kg + tb * 0.5 * Math.sin(age * 2.3 + ph * 1.3), p0[2] + v0[2] * k + g[2] * kg + tb * Math.cos(age * 1.3 + ph)];
    const fi = sp.fade ? sp.fade[0] : 0.15, fo = sp.fade ? sp.fade[1] : 0.4, a = (sp.alpha ?? 1) * Math.min(1, u / Math.max(1e-3, fi)) * Math.min(1, (1 - u) / Math.max(1e-3, fo)) * (sp.flick ? 0.6 + 0.4 * Math.sin(t * 13 + ph) : 1);
    if (a <= 0.003) continue;
    const size = lerp(sp.size[0], sp.size[1], R()) * (1 + (sp.grow || 0) * u), col = typeof sp.col === 'function' ? sp.col(u, R) : sp.col, shape = sp.shape || 'soft';
    const d = depth(c, p); if (d < 0.15) continue;
    dlAdd(d + (sp.bias || 0), () => { const q = P(c, p); if (!q) return; const r = Math.max(0.8, c.f * size / q[2]); if (q[0] < -r || q[0] > W + r || q[1] < -r || q[1] > H + r) return;
      ctx.save(); if (sp.add) ctx.globalCompositeOperation = 'lighter';
      if (shape === 'dot') { ctx.fillStyle = `rgba(${col},${a})`; ctx.beginPath(); ctx.arc(q[0], q[1], r, 0, 7); ctx.fill(); if (sp.glow) { const gg = ctx.createRadialGradient(q[0], q[1], 0, q[0], q[1], r * sp.glow); gg.addColorStop(0, `rgba(${col},${a * 0.5})`); gg.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = gg; ctx.fillRect(q[0] - r * sp.glow, q[1] - r * sp.glow, r * sp.glow * 2, r * sp.glow * 2); } }
      else if (shape === 'streak') { const q2 = P(c, [p[0] - v0[0] * 0.05, p[1] - v0[1] * 0.05 - g[1] * age * 0.05, p[2] - v0[2] * 0.05]); ctx.strokeStyle = `rgba(${col},${a})`; ctx.lineWidth = r; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(q[0], q[1]); if (q2) ctx.lineTo(q2[0], q2[1]); ctx.stroke(); }
      else { const gg = ctx.createRadialGradient(q[0], q[1], 0, q[0], q[1], r); gg.addColorStop(0, `rgba(${col},${a})`); gg.addColorStop(shape === 'mist' ? 0.5 : 0.35, `rgba(${col},${a * (shape === 'mist' ? 0.6 : 0.35)})`); gg.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = gg; ctx.fillRect(q[0] - r, q[1] - r, r * 2, r * 2); }
      ctx.restore(); }); } }
// presets
const PFX = {
  embers: (c, t, src, o = {}) => particles(c, t, Object.assign({ seed: 11, rate: 14, life: [1.6, 3.2], pos: R => [src[0] + (R() - 0.5) * 0.4, src[1] + R() * 0.15, src[2] + (R() - 0.5) * 0.4], vel: R => [0.25 + R() * 0.25, 0.5 + R() * 0.6, (R() - 0.5) * 0.3], g: [0, 0.25, 0], drag: 0.6, turb: 0.12, size: [0.006, 0.014], col: (u) => u < 0.4 ? '255,210,120' : '255,120,40', add: true, glow: 5, shape: 'dot', flick: true, fade: [0.05, 0.5] }, o)),
  smoke: (c, t, src, o = {}) => particles(c, t, Object.assign({ seed: 12, rate: 5, life: [3, 5], pos: R => [src[0] + (R() - 0.5) * 0.2, src[1], src[2] + (R() - 0.5) * 0.2], vel: R => [0.15 + R() * 0.1, 0.35, 0], drag: 0.3, turb: 0.15, size: [0.12, 0.2], grow: 2.5, col: '60,50,45', alpha: 0.18, shape: 'mist', fade: [0.2, 0.6] }, o)),
  dust: (c, t, box, o = {}) => particles(c, t, Object.assign({ seed: 13, rate: 18, life: [4, 7], pos: R => [lerp(box[0], box[3], R()), lerp(box[1], box[4], R()), lerp(box[2], box[5], R())], vel: R => [(R() - 0.5) * 0.05, -0.02, (R() - 0.5) * 0.05], turb: 0.08, size: [0.003, 0.007], col: '255,235,200', alpha: 0.55, add: true, glow: 4, shape: 'dot', fade: [0.3, 0.4] }, o)),
  burst: (c, t, t0, src, o = {}) => particles(c, t, Object.assign({ seed: 14, rate: 260, t0, t1: t0 + 0.12, life: [0.6, 1.5], pos: R => [src[0] + (R() - 0.5) * 0.3, src[1] + R() * 0.05, src[2] + (R() - 0.5) * 0.2], vel: R => [(R() - 0.5) * 1.8, 0.3 + R() * 1.0, (R() - 0.5) * 1.2], g: [0, -1.2, 0], drag: 2.2, size: [0.02, 0.05], grow: 1.5, col: '150,130,110', alpha: 0.45, shape: 'mist', fade: [0.05, 0.7] }, o)),
  mist: (c, t, t0, src, dir, o = {}) => particles(c, t, Object.assign({ seed: 15, rate: 22, t0, life: [2.5, 4], pos: R => [src[0] + (R() - 0.5) * 0.9, src[1] + R() * 0.25, src[2]], vel: R => [dir[0] + (R() - 0.5) * 0.3, dir[1] + R() * 0.05, dir[2] * (0.6 + R() * 0.6)], drag: 0.5, turb: 0.2, size: [0.25, 0.45], grow: 1.8, col: '150,175,215', alpha: 0.2, shape: 'mist', fade: [0.15, 0.6] }, o)),
  seeds: (c, t, ctr, o = {}) => particles(c, t, Object.assign({ seed: 16, rate: 40, life: [3, 5], pos: R => [ctr[0] + (R() - 0.5) * 14, 0.2 + R() * 1.6, ctr[2] + (R() - 0.2) * 16], vel: R => [-0.8 - R() * 0.6, 0.05 + R() * 0.1, -0.3 + R() * 0.2], turb: 0.3, size: [0.006, 0.012], col: '210,220,190', alpha: 0.6, shape: 'dot', fade: [0.2, 0.3] }, o)),
  notes: (c, t, t0, src, o = {}) => particles(c, t, Object.assign({ seed: 17, rate: 30, t0, t1: t0 + 1.5, life: [1.2, 2.2], pos: R => [src[0] + (R() - 0.5) * 0.3, src[1] + (R() - 0.5) * 0.3, src[2]], vel: R => { const a = R() * 6.283, s = 0.8 + R() * 1.4; return [Math.cos(a) * s, Math.sin(a) * s, -R() * 0.6]; }, drag: 1.2, size: [0.012, 0.03], col: '200,220,255', alpha: 0.8, add: true, glow: 4, shape: 'dot', fade: [0.05, 0.6] }, o)),
};

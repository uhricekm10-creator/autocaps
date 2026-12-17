// ===== ski jump hill at night =====
// x = downhill (jump direction), y = up, z = lateral. Takeoff edge at x=0, y=0.
const HW = 13; // half width of the landing hill
const K_X = 92; // K-point (horizontal)
// inrun profile
function inrunY(x) { if (x <= -25) return 10.4 + (-25 - x) * 0.657; return 0.00962 * x * x - 0.176 * x; }
// landing hill profile (precomputed table)
const HILL = (() => { const T = []; let y = -3.0; for (let i = 0; i <= 520; i++) { const x = i * 0.5;
  let ang; if (x < 48) ang = 37 * ease(x / 48) + 4 * (1 - x / 48); else if (x < K_X + 6) ang = 37; else if (x < 155) ang = 37 * (1 - ease((x - K_X - 6) / (155 - K_X - 6))); else ang = 0;
  T.push(y); y -= Math.tan(ang * D2R) * 0.5; } return T; })();
function hillY(x) { if (x <= 0) return -3 + x * 0.06; const f = x / 0.5, i = Math.min(519, Math.floor(f)); return lerp(HILL[i], HILL[i + 1], f - i); }
function groundY(x) { return x < 0 ? Math.min(inrunY(x) - 2.6, -3 + x * 0.06 + (x < -6 ? (-6 - x) * 0.62 : 0)) : hillY(x); }
function terrY(x, z) { return groundY(x) - 0.32 * Math.max(0, Math.abs(z) - HW - 2); }
// flight curve that lands at horizontal distance L
function flight(L) { const k = (0.6 - 0.12 * L - hillY(L)) / (L * L); return x => 0.6 - 0.12 * x - k * x * x; }

// ---------- sky ----------
const STARS = (() => { const R = rng(11), a = []; for (let i = 0; i < 220; i++) a.push([R(), R() * 0.55, 0.4 + R() * 1.6, R() * 6]); return a; })();
function nightSky(c, t) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#060b22'); g.addColorStop(0.45, '#122450'); g.addColorStop(1, '#2b4a86');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // stars live on a sphere: use camera yaw/pitch to scroll them a little
  const yaw = Math.atan2(c.sy, c.cy), pit = Math.atan2(c.sp, c.cp);
  for (const [u, v, r, ph] of STARS) { const x = ((u * 3000 - yaw * 600) % W + W) % W, y = v * H + pit * 700 - 200; if (y < -10 || y > H) continue;
    ctx.fillStyle = `rgba(255,255,240,${0.45 + 0.35 * Math.sin(t * 2 + ph)})`; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }
  // moon
  const m = P(c, [c.x + 900, c.y + 520, c.z - 700]);
  if (m) { const rg = ctx.createRadialGradient(m[0], m[1], 10, m[0], m[1], 260); rg.addColorStop(0, 'rgba(230,240,255,0.5)'); rg.addColorStop(1, 'rgba(230,240,255,0)'); ctx.fillStyle = rg; ctx.fillRect(m[0] - 260, m[1] - 260, 520, 520);
    ctx.fillStyle = '#f4f1e2'; ctx.beginPath(); ctx.arc(m[0], m[1], 44, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(180,180,170,0.35)'; ctx.beginPath(); ctx.arc(m[0] - 12, m[1] - 8, 9, 0, 7); ctx.arc(m[0] + 14, m[1] + 10, 6, 0, 7); ctx.fill(); }
  // far mountains (very distant ridge)
  for (const [dist, col, amp, seed] of [[1400, '#1b2f5c', 260, 3], [900, '#22396b', 170, 7]]) {
    ctx.fillStyle = col; ctx.beginPath(); let first = true; const R = rng(seed);
    const hs = []; for (let i = 0; i <= 40; i++) hs.push(R());
    for (let i = 0; i <= 40; i++) { const a = (i / 40 - 0.5) * 1.5 + yaw; const px = c.x + Math.sin(a) * dist, pz = c.z + Math.cos(a) * dist; const h = -60 + hs[i] * amp + Math.sin(i * 0.7) * amp * 0.3;
      const p = P(c, [px, h, pz]); if (!p) continue; first ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]); first = false; }
    ctx.lineTo(W + 50, H + 50); ctx.lineTo(-50, H + 50); ctx.closePath(); ctx.fill(); }
}

// ---------- world display list ----------
const TREES = (() => { const R = rng(21), a = []; for (let i = 0; i < 420; i++) { const x = -110 + R() * 330, side = R() < 0.5 ? -1 : 1, z = side * (19 + R() * 90); if (x > 165 && Math.abs(z) < 60) continue; a.push([x, z, 5 + R() * 7, R()]); } return a; })();
const MASTS = (() => { const a = []; for (const x of [-60, -20, 18, 55, 95, 135]) for (const s of [-1, 1]) a.push([x, s * (x < 0 ? 9 : 20)]); return a; })();
const CROWD2 = (() => { const R = rng(5), a = [], cols = ['#e23b2e', '#ffd23f', '#2a9fd8', '#2fa36b', '#ffffff', '#e6338a', '#f39a1f', '#7b4fd1']; for (let k = 0; k < 6; k++) for (let i = 0; i < 140; i++) { const z = -48 + i * 0.68 + R() * 0.3; a.push({ k, z, col: cols[Math.floor(R() * cols.length)], ph: R() * 6, flag: R() < 0.04 ? FLAGS[Math.floor(R() * FLAGS.length)] : null }); } return a; })();
function hillWorld(c, t, opt = {}) {
  nightSky(c, t);
  const L = []; const push = (pts, draw) => { let d = 0; for (const p of pts) d += depth(c, p); L.push([d / pts.length, draw]); };
  // terrain cells
  const xs = []; for (let x = -110; x < 230; x += x < -30 ? 6 : 3) xs.push(x);
  const zs = [-200, -90, -45, -22, -HW, -4.5, 4.5, HW, 22, 45, 90, 200];
  for (let i = 0; i < xs.length - 1; i++) { const x0 = xs[i], x1 = xs[i + 1];
    for (let j = 0; j < zs.length - 1; j++) { const z0 = zs[j], z1 = zs[j + 1]; if (opt.noNear && z1 <= -HW) continue; const lit = Math.abs(z0 + z1) / 2 < HW && x0 >= 0;
      const pts = [[x0, terrY(x0, z0), z0], [x1, terrY(x1, z0), z0], [x1, terrY(x1, z1), z1], [x0, terrY(x0, z1), z1]];
      const sl = Math.atan2(groundY(x0) - groundY(x1), x1 - x0);
      let col; if (lit) { const b = 0.92 + 0.06 * Math.sin(i * 0.9); col = `rgb(${Math.round(228 * b)},${Math.round(240 * b)},${Math.round(252 * b)})`; }
      else { const far = Math.min(1, Math.abs((z0 + z1) / 2) / 120); const b = 1 - far * 0.45 - sl * 0.25; col = `rgb(${Math.round(150 * b)},${Math.round(176 * b)},${Math.round(214 * b)})`; }
      push(pts, () => poly3(c, pts, col)); } }
  // distance lines + K line on the landing hill
  for (let x = 40; x <= 130; x += 10) { const y = hillY(x) + 0.03, isK = x === K_X - 2 || x === 90; push([[x, y, 0]], () => { line3(c, [x, y, -HW], [x, y, HW], isK ? 'rgba(226,59,46,0.95)' : 'rgba(60,120,200,0.55)', isK ? 0.35 : 0.14); }); }
  // track in the inrun
  for (let x = -95; x < 0; x += 5) { const a = [x, inrunY(x) + 0.05, 0], b = [x + 5, inrunY(x + 5) + 0.05, 0];
    push([a, b], () => { for (const zz of [-0.55, 0.55]) line3(c, [a[0], a[1], zz], [b[0], b[1], zz], '#7a90b0', 0.16); }); }
  // inrun ramp (structure)
  for (let x = -95; x < 0; x += 5) { const y0 = inrunY(x), y1 = inrunY(x + 5);
    const top = [[x, y0, -1.6], [x + 5, y1, -1.6], [x + 5, y1, 1.6], [x, y0, 1.6]];
    push(top, () => { poly3(c, top, '#eef5fb'); for (const zz of [-1.6, 1.6]) { poly3(c, [[x, y0, zz], [x + 5, y1, zz], [x + 5, y1 + 0.3, zz], [x, y0 + 0.3, zz]], '#c64a3a', INK, 1); } });
    const gy = groundY(x);
    if (y0 - gy > 1) for (const zz of [-1.4, 1.4]) push([[x, (y0 + gy) / 2, zz]], () => line3(c, [x, gy, zz], [x, y0, zz], '#5a6b86', 0.25)); }
  // takeoff table edge
  push([[0, 0, 0]], () => { poly3(c, [[-0.3, 0.02, -1.6], [0, 0.02, -1.6], [0, 0.02, 1.6], [-0.3, 0.02, 1.6]], '#e23b2e'); poly3(c, [[0, 0, -1.6], [0, -3, -1.6], [0, -3, 1.6], [0, 0, 1.6]], '#8394ad', INK, 1.5); });
  // start tower + gate
  push([[-97, 58, 0]], () => { poly3(c, [[-100, inrunY(-95) - 6, -3], [-95, inrunY(-95) - 6, -3], [-95, inrunY(-95) + 6, -3], [-100, inrunY(-95) + 6, -3]], '#3c4a66', INK, 2);
    poly3(c, [[-100, inrunY(-95) + 6, -3], [-95, inrunY(-95) + 6, -3], [-95, inrunY(-95) + 6, 3], [-100, inrunY(-95) + 6, 3]], '#e23b2e', INK, 2); });
  // side boards along the landing hill
  for (let x = 2; x < 165; x += 6) for (const s of [-1, 1]) { const z = s * HW, y0 = hillY(x), y1 = hillY(x + 6), n = Math.floor(x / 6);
    const pts = [[x, y0, z], [x + 6, y1, z], [x + 6, y1 + 1.1, z], [x, y0 + 1.1, z]];
    push(pts, () => { poly3(c, pts, ['#1f5fb0', '#e23b2e', '#ffd23f', '#ffffff'][n % 4], INK, 1.5);
      if (x >= 40 && x <= 130 && x % 10 < 6) { const q = P(c, [x + 3, (y0 + y1) / 2 + 0.55, z - s * 0.05]); if (q) { const s2 = c.f / q[2]; if (s2 > 5) { ctx.fillStyle = n % 4 === 2 || n % 4 === 3 ? INK : '#fff'; ctx.font = `900 ${s2 * 0.75}px Inter`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(Math.round((x + 3) / 10) * 10 + '', q[0], q[1]); } } } }); }
  // trees
  for (const [x, z, h, r] of TREES) { if (opt.noNear && z < 0) continue; const gy = terrY(x, z); push([[x, gy + h / 2, z]], () => tree(c, x, gy, z, h, r)); }
  // floodlight masts
  for (const [x, z] of MASTS) { if (opt.noNear && z < 0) continue; const gy = terrY(x, z); push([[x, gy + 14, z]], () => mast(c, x, gy, z, t)); }
  // judges tower (left side, near K)
  if (!opt.noNear) push([[82, hillY(82) + 7, -26]], () => judgeTower(c, 82, -26));
  // stands at the outrun
  for (let k = 5; k >= 0; k--) { const x = 178 + k * 2.2, y = hillY(170) + 0.4 + k * 1.1;
    push([[x, y, 0]], () => { poly3(c, [[x, y, -50], [x, y, 50], [x + 2.2, y, 50], [x + 2.2, y, -50]], k % 2 ? '#3a4b6e' : '#33425f');
      poly3(c, [[x, y - 1.1, -50], [x, y - 1.1, 50], [x, y, 50], [x, y, -50]], '#26324c');
      for (const p of CROWD2) { if (p.k !== k) continue; const hop = opt.cheer ? Math.max(0, Math.sin(t * 9 + p.ph)) * 0.35 : Math.sin(t * 2 + p.ph) * 0.04;
        const pb = P(c, [x + 1.1, y + 0.45 + hop, p.z]), ph = P(c, [x + 1.1, y + 1.0 + hop, p.z]); if (!pb || !ph) continue; const s = c.f / pb[2]; if (s < 1.5) continue;
        ctx.fillStyle = p.col; ctx.beginPath(); ctx.ellipse(pb[0], pb[1], s * 0.25, s * 0.32, 0, 0, 7); ctx.fill();
        ctx.fillStyle = '#ffe8d0'; ctx.beginPath(); ctx.arc(ph[0], ph[1], s * 0.2, 0, 7); ctx.fill();
        if (p.flag && s > 4) { const fp = P(c, [x + 1.1, y + 2.0 + hop, p.z]); if (fp) { ctx.strokeStyle = INK; ctx.lineWidth = Math.max(1, s * 0.05); ctx.beginPath(); ctx.moveTo(pb[0] + s * 0.25, pb[1]); ctx.lineTo(fp[0] + s * 0.25, fp[1] - s * 0.4); ctx.stroke();
          ctx.save(); ctx.translate(fp[0] + s * 0.25, fp[1] - s * 0.4); ctx.scale(s * 0.9 / 150, s * 0.6 / 100); flagArt(p.flag); ctx.restore(); } } } }); }
  if (opt.noNear) push([[60, -40, -HW - 50]], () => { const pts = []; for (let x = -100; x <= 230; x += 4) pts.push([x, groundY(x), -HW]); pts.push([230, -140, -HW], [-100, -140, -HW]); poly3(c, pts, '#1b2c52', '#0e1830', 3); });
  L.sort((a, b) => b[0] - a[0]);
  for (const [, d] of L) d();
  // floodlight glow on top
  for (const [x, z] of MASTS) { if (opt.noNear && z < 0) continue; const p = P(c, [x, terrY(x, z) + 26, z]); if (!p) continue; const r = Math.min(500, c.f * 9 / p[2]);
    const rg = ctx.createRadialGradient(p[0], p[1], 2, p[0], p[1], r); rg.addColorStop(0, 'rgba(255,250,225,0.55)'); rg.addColorStop(0.25, 'rgba(255,245,210,0.16)'); rg.addColorStop(1, 'rgba(255,245,210,0)'); ctx.fillStyle = rg; ctx.fillRect(p[0] - r, p[1] - r, r * 2, r * 2); }
}
function tree(c, x, gy, z, h, r) {
  const b = P(c, [x, gy, z]), tp = P(c, [x, gy + h, z]); if (!b || !tp) return; const s = c.f / b[2]; const w = h * 0.36 * s;
  if (b[1] - tp[1] < 3) return;
  const far = Math.min(1, b[2] / 260);
  const col = far > 0.6 ? '#1d3a4a' : '#21503f';
  ctx.fillStyle = '#3b2a20'; ctx.fillRect(b[0] - w * 0.08, b[1] - (b[1] - tp[1]) * 0.12, w * 0.16, (b[1] - tp[1]) * 0.12);
  for (let k = 0; k < 3; k++) { const y0 = lerp(b[1] - (b[1] - tp[1]) * 0.1, tp[1], k / 3), y1 = lerp(b[1] - (b[1] - tp[1]) * 0.1, tp[1], (k + 1.6) / 3), ww = w * (1 - k * 0.27);
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(b[0] - ww, y0); ctx.lineTo(b[0], Math.max(tp[1], y1)); ctx.lineTo(b[0] + ww, y0); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(235,245,255,0.85)'; ctx.beginPath(); ctx.moveTo(b[0] - ww * 0.55, lerp(y0, y1, 0.42)); ctx.lineTo(b[0], Math.max(tp[1], y1)); ctx.lineTo(b[0] + ww * 0.55, lerp(y0, y1, 0.42)); ctx.quadraticCurveTo(b[0], lerp(y0, y1, 0.3), b[0] - ww * 0.55, lerp(y0, y1, 0.42)); ctx.fill(); }
}
function mast(c, x, gy, z, t) {
  line3(c, [x, gy, z], [x, gy + 25, z], '#4b5670', 0.35, 1.5);
  const p = P(c, [x, gy + 26, z]); if (!p) return; const s = c.f / p[2];
  ctx.fillStyle = '#2b3348'; ctx.fillRect(p[0] - s * 1.6, p[1] - s * 0.8, s * 3.2, s * 1.6);
  ctx.fillStyle = '#fffbe6'; for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { ctx.beginPath(); ctx.arc(p[0] - s * 1.05 + i * s * 1.05, p[1] - s * 0.38 + j * s * 0.76, s * 0.3, 0, 7); ctx.fill(); }
}
function judgeTower(c, x, z) {
  const gy = hillY(x) - 4; const T0 = gy, T1 = hillY(x) + 9;
  const box = (x0, x1, y0, y1, z0, z1, col) => { poly3(c, [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], col, INK, 1.5); poly3(c, [[x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0]], '#4a5772', INK, 1.5); poly3(c, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], '#6b7896', INK, 1.5); };
  box(x - 4, x + 4, T0, T1, z - 3, z + 3, '#5d6a86');
  const zf = z + 3.02;
  poly3(c, [[x - 3.5, T1 - 3.2, zf], [x + 3.5, T1 - 3.2, zf], [x + 3.5, T1 - 0.8, zf], [x - 3.5, T1 - 0.8, zf]], '#ffe9a8', INK, 1.5);
  for (let i = 1; i < 5; i++) line3(c, [x - 3.5 + i * 1.4, T1 - 3.2, zf], [x - 3.5 + i * 1.4, T1 - 0.8, zf], INK, 0.08);
  for (let i = 0; i < 5; i++) { const p = P(c, [x - 2.8 + i * 1.4, T1 - 2.2, zf]); if (!p) continue; const s = c.f / p[2]; ctx.fillStyle = '#2b3348'; ctx.beginPath(); ctx.arc(p[0], p[1], s * 0.3, 0, 7); ctx.fill(); ctx.fillRect(p[0] - s * 0.35, p[1] + s * 0.2, s * 0.7, s * 0.6); }
}

// ---------- the jumper ----------
const BOK = { top: '#1f5fb8', shorts: '#1f5fb8', piping: '#ffd23f', stripe: '#ffd23f', text: '', hair: 'none', helmet: '#1f5fb8', helmetStripe: '#ffd23f', skiGog: 'down', shoe: '#ffd23f', sock: false, expr: 'focus', ski: '#ffd23f', skiTip: '#e23b2e' };
const RIVALS = [
  { top: '#d8312a', shorts: '#d8312a', piping: '#ffffff', stripe: '#ffffff', helmet: '#ffffff', helmetStripe: '#d8312a', ski: '#ffffff', skiTip: '#1f1f1f' },
  { top: '#1f1f1f', shorts: '#1f1f1f', piping: '#e23b2e', stripe: '#ffd23f', helmet: '#e23b2e', helmetStripe: '#111', ski: '#e23b2e', skiTip: '#ffffff' },
  { top: '#2fa36b', shorts: '#2fa36b', piping: '#ffffff', stripe: '#ffffff', helmet: '#ffffff', helmetStripe: '#2fa36b', ski: '#2a9fd8', skiTip: '#ffffff' },
  { top: '#f39a1f', shorts: '#f39a1f', piping: '#1f1f1f', stripe: '#1f1f1f', helmet: '#1f1f1f', helmetStripe: '#f39a1f', ski: '#ffffff', skiTip: '#e23b2e' },
  { top: '#7b4fd1', shorts: '#7b4fd1', piping: '#ffffff', stripe: '#ffd23f', helmet: '#ffffff', helmetStripe: '#7b4fd1', ski: '#ffd23f', skiTip: '#1f1f1f' }].map(r => Object.assign({}, BOK, r));
// poses (canvas degrees, figure faces right with flip 1)
const J_SIT = { tor: -80, head: -5, aL1: 60, aL2: 20, aR1: 50, aR2: 10, lL1: 10, lL2: 95, lR1: 0, lR2: 90, fx: 0.6 };
const J_CROUCH = { tor: -12, arch: -6, head: -42, aL1: 165, aL2: 175, aR1: 160, aR2: 170, lL1: 40, lL2: 128, lR1: 34, lR2: 124, fx: 0.8 };
const J_TAKEOFF = { tor: -38, arch: -4, head: -30, aL1: 150, aL2: 165, aR1: 145, aR2: 160, lL1: 112, lL2: 120, lR1: 108, lR2: 116, fx: 0.8 };
const J_FLY = { tor: -24, arch: -5, head: -26, aL1: 168, aL2: 172, aR1: 164, aR2: 170, lL1: 168, lL2: 166, lR1: 164, lR2: 162, fx: 0.8 };
const J_LAND = { tor: -82, head: -4, aL1: 20, aL2: 10, aR1: 160, aR2: 170, lL1: 70, lL2: 115, lR1: 118, lR2: 95, fx: 0.6 };
const J_STAND = { tor: -90, head: 0, aL1: 100, aL2: 95, aR1: 80, aR2: 85, lL1: 94, lL2: 92, lR1: 86, lR2: 88, fx: 0.3 };
function footOf(pose, near, o) { const lo = 6, td = dirV(pose.tor), perp = [-td[1], td[0]], sgn = near ? 1 : -1;
  const b = [perp[0] * lo * sgn, perp[1] * lo * sgn], a1 = near ? pose.lR1 : pose.lL1, a2 = near ? pose.lR2 : pose.lL2;
  const d1 = dirV(a1), d2 = dirV(a2); return [b[0] + d1[0] * L.l1 + d2[0] * L.l2, b[1] + d1[1] * L.l1 + d2[1] * L.l2]; }
function skiSide(f, ang, o, near) { // in sprite space; ang = ski direction (deg), binding at foot
  const d = dirV(ang), n = [-d[1], d[0]], tipL = 250, tailL = 175, th = 13;
  const A = [f[0] - d[0] * tailL + n[0] * 12, f[1] - d[1] * tailL + n[1] * 12], B = [f[0] + d[0] * tipL + n[0] * 12, f[1] + d[1] * tipL + n[1] * 12];
  const T = [B[0] + d[0] * 34 - n[0] * 22, B[1] + d[1] * 34 - n[1] * 22];
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.strokeStyle = INK; ctx.lineWidth = th + 9; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.quadraticCurveTo(B[0] + d[0] * 24, B[1] + d[1] * 24, T[0], T[1]); ctx.stroke();
  ctx.strokeStyle = near ? o.ski : shade(o.ski); ctx.lineWidth = th; ctx.stroke();
  ctx.strokeStyle = o.skiTip; ctx.lineWidth = th; ctx.beginPath(); ctx.moveTo(B[0] - d[0] * 40, B[1] - d[1] * 40); ctx.lineTo(B[0], B[1]); ctx.quadraticCurveTo(B[0] + d[0] * 24, B[1] + d[1] * 24, T[0], T[1]); ctx.stroke();
  // binding
  ctx.fillStyle = '#333'; ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(f[0] + n[0] * 8, f[1] + n[1] * 8, 22, 9, ang * D2R, 0, 7); ctx.fill(); ctx.stroke();
}
function shade(hex) { const v = parseInt(hex.slice(1), 16), r = (v >> 16) & 255, g = (v >> 8) & 255, b = v & 255; return `rgb(${r * 0.72 | 0},${g * 0.72 | 0},${b * 0.78 | 0})`; }
// side-view jumper (faces screen-right; dir -1 mirrors)
function jumperSide(x, y, s, pose, look, skiAng, dir = 1, rot = 0, skisBehind = false) {
  pose = Object.assign({}, POSE0, pose); const o = Object.assign({}, BOK, look);
  ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s); ctx.rotate(rot * D2R);
  const hasSki = skiAng !== null && skiAng !== undefined;
  if (hasSki) skiSide(footOf(pose, false, o), skiAng, o, false);
  if (hasSki && skisBehind) skiSide(footOf(pose, true, o), skiAng, o, true);
  drawMan(0, 0, 1, pose, Object.assign({}, o, { dir: 1, flip: 1 }));
  if (hasSki && !skisBehind) skiSide(footOf(pose, true, o), skiAng, o, true);
  ctx.restore();
}
// plan view (from above / behind): heading = screen angle of travel (deg, -90 = up), v = half-angle of the V (deg)
function jumperPlan(x, y, s, heading, v, look, opt = {}) {
  const o = Object.assign({}, BOK, look);
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate((heading + 90) * D2R);
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  // skis: tails meet behind the feet, tips forward (-y); pivot at the tail
  const foot = 150, tip = 420, tail = 150, L2 = tip + tail;
  const vr = v * D2R, feet = [-1, 1].map(sg => [sg * (12 + tail * Math.sin(vr)), foot + tail - tail * Math.cos(vr)]);
  const skiPath = (sg, pad) => { ctx.save(); ctx.translate(sg * 12, foot + tail); ctx.rotate(sg * vr); rrect(-11 - pad, -L2 - pad, 22 + 2 * pad, L2 + 2 * pad, 11 + pad); ctx.restore(); };
  if (opt.glow > 0) { ctx.save(); ctx.globalAlpha = opt.glow; ctx.shadowColor = '#ffe066'; ctx.shadowBlur = 45; ctx.strokeStyle = '#ffe066'; ctx.lineWidth = 12; for (const sg of [-1, 1]) { skiPath(sg, 16); ctx.stroke(); } ctx.restore(); }
  for (const sg of [-1, 1]) { ctx.fillStyle = INK; skiPath(sg, 6); ctx.fill(); }
  for (const sg of [-1, 1]) { ctx.save(); ctx.translate(sg * 12, foot + tail); ctx.rotate(sg * vr);
    ctx.fillStyle = o.ski; rrect(-11, -L2, 22, L2, 11); ctx.fill();
    ctx.fillStyle = o.skiTip; rrect(-11, -L2, 22, 70, 11); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(-7, -L2 + 80, 4, L2 - 110);
    ctx.restore(); }
  // legs
  for (const [i, sg] of [[0, -1], [1, 1]]) { const f = feet[i]; ctx.strokeStyle = INK; ctx.lineWidth = 34; ctx.beginPath(); ctx.moveTo(sg * 14, 10); ctx.lineTo(f[0], f[1]); ctx.stroke(); ctx.strokeStyle = o.top; ctx.lineWidth = 22; ctx.stroke();
    ctx.fillStyle = o.shoe; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(f[0], f[1] + 4, 15, 22, sg * vr, 0, 7); ctx.fill(); ctx.stroke(); }
  // arms tight along the body, hands at the hips
  for (const sg of [-1, 1]) { ctx.strokeStyle = INK; ctx.lineWidth = 24; ctx.beginPath(); ctx.moveTo(sg * 40, -95); ctx.quadraticCurveTo(sg * 56, -40, sg * 46, 20); ctx.stroke(); ctx.strokeStyle = o.top; ctx.lineWidth = 13; ctx.stroke();
    ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(sg * 46, 24, 10, 0, 7); ctx.fill(); }
  // torso
  ctx.fillStyle = INK; rrect(-46, -125, 92, 150, 44); ctx.fill();
  ctx.fillStyle = o.top; rrect(-38, -117, 76, 134, 37); ctx.fill();
  ctx.fillStyle = o.piping; ctx.fillRect(-38, -40, 76, 9);
  if (opt.bib !== false) { ctx.fillStyle = '#fff'; ctx.strokeStyle = INK; ctx.lineWidth = 4; rrect(-26, -96, 52, 44, 8); ctx.fill(); ctx.stroke(); ctx.fillStyle = INK; ctx.font = '900 30px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(opt.num || '7', 0, -73); }
  ctx.fillStyle = 'rgba(255,255,255,0.18)'; rrect(-32, -110, 20, 110, 10); ctx.fill();
  // helmet (seen from above/behind)
  ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(0, -165, 50, 0, 7); ctx.fill();
  ctx.fillStyle = o.helmet; ctx.beginPath(); ctx.arc(0, -165, 43, 0, 7); ctx.fill();
  ctx.strokeStyle = o.helmetStripe; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(0, -205); ctx.lineTo(0, -125); ctx.stroke();
  ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(0, -165, 46, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.4)'; ctx.beginPath(); ctx.ellipse(-16, -182, 12, 7, -0.6, 0, 7); ctx.fill();
  ctx.restore();
}
// place a plan-view jumper in the world, lying on the plane under the camera; returns screen pos
const PLAN_PX = 1.9 / 470; // metres per plan pixel (skis ~ 2.4 m)

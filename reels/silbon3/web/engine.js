// ===== core: canvas, math, 3D projection =====
const W = window.CW || 1080, H = window.CH || 1920;
const cv = document.getElementById('c'); cv.width = W; cv.height = H;
let ctx = cv.getContext('2d');
const D2R = Math.PI / 180;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, u) => a + (b - a) * u;
const ease = u => { u = clamp(u); return u * u * (3 - 2 * u); };
const eOut = u => { u = clamp(u); return 1 - Math.pow(1 - u, 3); };
const eIn = u => { u = clamp(u); return u * u * u; };
const eBack = u => { u = clamp(u); const c = 1.9; return 1 + (c + 1) * Math.pow(u - 1, 3) + c * Math.pow(u - 1, 2); };
const seg = (t, a, b) => clamp((t - a) / (b - a));
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
const INK = '#141414';

function cam(x, y, z, yaw, pitch = 0, f = 1150, oy = H * 0.5) {
  return { x, y, z, cy: Math.cos(yaw), sy: Math.sin(yaw), cp: Math.cos(pitch), sp: Math.sin(pitch), f, ox: W / 2, oy };
}
function lookCam(px, py, pz, tx, ty, tz, f = 1150, oy) {
  const dx = tx - px, dz = tz - pz, dy = ty - py;
  const yaw = Math.atan2(dx, dz), pitch = Math.atan2(dy, Math.hypot(dx, dz));
  return cam(px, py, pz, yaw, pitch, f, oy);
}
function toCam(c, p) {
  const dx = p[0] - c.x, dy = p[1] - c.y, dz = p[2] - c.z;
  const rx = dx * c.cy - dz * c.sy, rz = dx * c.sy + dz * c.cy;
  return [rx, dy * c.cp - rz * c.sp, rz * c.cp + dy * c.sp];
}
const NEAR = 0.15;
function prj(c, v) { return [c.ox + c.f * v[0] / v[2], c.oy - c.f * v[1] / v[2], v[2]]; }
function P(c, p) { const v = toCam(c, p); return v[2] > NEAR ? prj(c, v) : null; }
function clipNear(vs) {
  const out = [];
  for (let i = 0; i < vs.length; i++) {
    const a = vs[i], b = vs[(i + 1) % vs.length];
    const ai = a[2] > NEAR, bi = b[2] > NEAR;
    if (ai) out.push(a);
    if (ai !== bi) { const u = (NEAR - a[2]) / (b[2] - a[2]); out.push([lerp(a[0], b[0], u), lerp(a[1], b[1], u), NEAR]); }
  }
  return out;
}
function poly3(c, pts, fill, stroke, lw) {
  let vs = clipNear(pts.map(p => toCam(c, p)));
  if (vs.length < 3) return;
  vs = vs.map(v => prj(c, v));
  ctx.beginPath(); ctx.moveTo(vs[0][0], vs[0][1]);
  for (let i = 1; i < vs.length; i++) ctx.lineTo(vs[i][0], vs[i][1]);
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 2; ctx.stroke(); }
}
function line3(c, a, b, col, wMeters, minPx = 1) {
  let va = toCam(c, a), vb = toCam(c, b);
  if (va[2] < NEAR && vb[2] < NEAR) return;
  if (va[2] < NEAR) { const u = (NEAR - va[2]) / (vb[2] - va[2]); va = va.map((x, i) => lerp(x, vb[i], u)); }
  if (vb[2] < NEAR) { const u = (NEAR - vb[2]) / (va[2] - vb[2]); vb = vb.map((x, i) => lerp(x, va[i], u)); }
  const pa = prj(c, va), pb = prj(c, vb);
  const zz = (va[2] + vb[2]) / 2;
  ctx.strokeStyle = col; ctx.lineWidth = Math.max(minPx, c.f * wMeters / zz); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(pa[0], pa[1]); ctx.lineTo(pb[0], pb[1]); ctx.stroke();
}
function depth(c, p) { return toCam(c, p)[2]; }

// ===== sky / world =====
function sky(c, warm = 0) {
  const hz = P(c, [c.x + 1000 * c.sy, c.y, c.z + 1000 * c.cy]);
  const hy = hz ? hz[1] : H * 0.5;
  const g = ctx.createLinearGradient(0, hy - 1400, 0, hy);
  g.addColorStop(0, warm ? '#2c4f9e' : '#2f6fd0');
  g.addColorStop(0.6, warm ? '#c77ca0' : '#6ea6ea');
  g.addColorStop(1, warm ? '#ffc58a' : '#cfe4f7');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // sun glow
  const sp = P(c, [c.x - 400, c.y + 330, c.z + 300]) || P(c, [c.x + 300, c.y + 330, c.z + 400]);
  if (sp) {
    const rg = ctx.createRadialGradient(sp[0], sp[1], 10, sp[0], sp[1], 520);
    rg.addColorStop(0, 'rgba(255,252,235,0.95)'); rg.addColorStop(0.12, 'rgba(255,245,210,0.55)'); rg.addColorStop(1, 'rgba(255,240,200,0)');
    ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
  }
  // clouds (billboards far away)
  const R = rng(7);
  for (let i = 0; i < 16; i++) {
    const a = R() * Math.PI * 2, d = 500, x = Math.sin(a) * d, z = 20 + Math.cos(a) * d, y = 110 + R() * 140;
    const p = P(c, [x, y, z]); if (!p) continue;
    const s = c.f * (40 + R() * 40) / p[2];
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.ellipse(p[0] + (k - 2) * s * 0.55, p[1] + Math.sin(k * 2.1) * s * 0.12, s * 0.5, s * 0.26, 0, 0, 7); ctx.fill(); }
    ctx.fillStyle = 'rgba(190,210,235,0.35)';
    ctx.beginPath(); ctx.ellipse(p[0], p[1] + s * 0.16, s * 1.3, s * 0.12, 0, 0, 7); ctx.fill();
  }
  // distant mountains
  const M = rng(3); const pts = [];
  for (let i = 0; i <= 96; i++) { const a = i / 96 * Math.PI * 2; pts.push([Math.sin(a) * 900, 40 + 60 * Math.abs(Math.sin(a * 3 + 1)) + 50 * M(), 20 + Math.cos(a) * 900]); }
  for (let i = 0; i < 96; i++) {
    const a = pts[i], b = pts[i + 1];
    poly3(c, [[a[0], -5, a[2]], a, b, [b[0], -5, b[2]]], warm ? '#8a6c9a' : '#8d9fc9');
  }
}

// stadium bowl centred at (0,0,SZ)
const SZ = 22, SR = 54, TIERS = 7, TD = 2.4, TH = 1.35, NSEG = 80;
const CROWD = (() => {
  const R = rng(11), pal = ['#e94f37', '#f6c445', '#2f7bd6', '#ffffff', '#ef8fb5', '#2fa36b', '#f08a24', '#7b4fc9', '#e8e2d0', '#35b6c9'];
  const out = [];
  for (let s = 0; s < NSEG; s++) for (let k = 0; k < TIERS; k++) for (let j = 0; j < 4; j++)
    out.push({ s, k, j, col: pal[Math.floor(R() * pal.length)], hat: R() < 0.3, ph: R() * 7, off: R() * 0.25 });
  return out;
})();
function stadium(c, t, opt = {}) {
  const segs = [];
  for (let s = 0; s < NSEG; s++) {
    const a0 = s / NSEG * Math.PI * 2, a1 = (s + 1) / NSEG * Math.PI * 2, am = (a0 + a1) / 2;
    const mid = [Math.sin(am) * (SR + 8), 5, SZ + Math.cos(am) * (SR + 8)];
    const d = depth(c, mid);
    if (d < -12) continue;
    segs.push({ s, a0, a1, d });
  }
  segs.sort((a, b) => b.d - a.d);
  const pt = (r, a, y) => [Math.sin(a) * r, y, SZ + Math.cos(a) * r];
  const byKey = {};
  for (const p of CROWD) (byKey[p.s * 100 + p.k] = byKey[p.s * 100 + p.k] || []).push(p);
  for (const g of segs) {
    const { a0, a1 } = g, rTop = SR + TIERS * TD, yTop = TIERS * TH;
    // back wall with Mexico-68 colour stripes
    const cols = ['#e6338a', '#f39a1f', '#2a9fd8', '#ffd23f'];
    poly3(c, [pt(rTop, a0, yTop), pt(rTop, a1, yTop), pt(rTop, a1, yTop + 3), pt(rTop, a0, yTop + 3)], '#f4efe4');
    poly3(c, [pt(rTop - 0.05, a0, yTop + 0.6), pt(rTop - 0.05, a1, yTop + 0.6), pt(rTop - 0.05, a1, yTop + 1.6), pt(rTop - 0.05, a0, yTop + 1.6)], cols[g.s % 4]);
    if (g.s % 10 === 0) { // flag poles
      const b = pt(rTop - 0.1, a0, yTop + 3), tp = pt(rTop - 0.1, a0, yTop + 9);
      line3(c, b, tp, '#555', 0.12);
      const fl = (g.s / 10) % 4, wv = Math.sin(t * 6 + g.s) * 0.4;
      poly3(c, [tp, pt(rTop - 0.1, a0 + 0.035, yTop + 8.6 + wv), pt(rTop - 0.1, a0 + 0.035, yTop + 7.4 + wv), pt(rTop - 0.1, a0, yTop + 7.6)], cols[(fl + 1) % 4], INK, 1.5);
    }
    if (g.s % 20 === 5) { // floodlight tower
      const b = pt(rTop + 1, a0, 0), tp = pt(rTop + 1, a0, yTop + 22);
      line3(c, b, tp, '#6b6b6b', 0.6);
      const p1 = pt(rTop + 0.5, a0 - 0.05, yTop + 20), p2 = pt(rTop + 0.5, a0 + 0.05, yTop + 20), p3 = pt(rTop + 0.5, a0 + 0.05, yTop + 25), p4 = pt(rTop + 0.5, a0 - 0.05, yTop + 25);
      poly3(c, [p1, p2, p3, p4], '#3d3d3d', INK, 2);
      for (let q = 0; q < 3; q++) for (let w = 0; w < 4; w++) {
        const lp = P(c, pt(rTop + 0.3, a0 - 0.04 + w * 0.027, yTop + 21 + q * 1.5)); if (!lp) continue;
        ctx.fillStyle = '#fff6c9'; ctx.beginPath(); ctx.arc(lp[0], lp[1], Math.max(1, c.f * 0.45 / lp[2]), 0, 7); ctx.fill();
      }
    }
    for (let k = TIERS - 1; k >= 0; k--) {
      const ri = SR + k * TD, ro = ri + TD, yt = (k + 1) * TH, yb = k * TH;
      const shade = 0.9 + 0.1 * Math.cos(g.a0 * 1 + 2);
      poly3(c, [pt(ri, a0, yt), pt(ri, a1, yt), pt(ro, a1, yt), pt(ro, a0, yt)], `rgb(${214 * shade | 0},${205 * shade | 0},${188 * shade | 0})`);
      // crowd on tread
      const grp = byKey[g.s * 100 + k] || [];
      for (const p of grp) {
        const a = lerp(a0, a1, (p.j + 0.5) / 4), r = ri + 0.9 + p.off;
        const hop = opt.cheer ? Math.max(0, Math.sin(t * 9 + p.ph)) * 0.35 : Math.sin(t * 2 + p.ph) * 0.03;
        const pb = P(c, pt(r, a, yt + 0.45 + hop)), ph = P(c, pt(r, a, yt + 1.0 + hop));
        if (!pb || !ph) continue;
        const s = c.f / pb[2];
        if (s * 0.3 < 0.6) continue;
        ctx.fillStyle = p.col; ctx.beginPath(); ctx.ellipse(pb[0], pb[1], s * 0.27, s * 0.34, 0, 0, 7); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(ph[0], ph[1], s * 0.24, 0, 7); ctx.fill();
        if (s > 9) { ctx.strokeStyle = INK; ctx.lineWidth = Math.max(0.8, s * 0.04); ctx.stroke(); }
        if (p.hat && s > 5) { ctx.fillStyle = '#e8cf7a'; ctx.beginPath(); ctx.ellipse(ph[0], ph[1] - s * 0.16, s * 0.34, s * 0.09, 0, 0, 7); ctx.fill(); }
        if (opt.cheer && s > 6 && p.j % 2 === 0) { ctx.strokeStyle = INK; ctx.lineWidth = Math.max(1, s * 0.05); ctx.beginPath(); ctx.moveTo(pb[0] - s * 0.2, pb[1] - s * 0.2); ctx.lineTo(pb[0] - s * 0.4, pb[1] - s * 0.75); ctx.moveTo(pb[0] + s * 0.2, pb[1] - s * 0.2); ctx.lineTo(pb[0] + s * 0.4, pb[1] - s * 0.75); ctx.stroke(); }
      }
      poly3(c, [pt(ri, a0, yb), pt(ri, a1, yb), pt(ri, a1, yt), pt(ri, a0, yt)], `rgb(${150 * shade | 0},${140 * shade | 0},${128 * shade | 0})`);
    }
    // front wall
    poly3(c, [pt(SR - 0.1, a0, 0), pt(SR - 0.1, a1, 0), pt(SR - 0.1, a1, 1.1), pt(SR - 0.1, a0, 1.1)], g.s % 2 ? '#1f5fb0' : '#2468bd');
  }
}
function field(c) {
  const pt = (r, a) => [Math.sin(a) * r, 0, SZ + Math.cos(a) * r];
  const N = 72, ring = (r) => { const a = []; for (let i = 0; i < N; i++) a.push(pt(r, i / N * Math.PI * 2)); return a; };
  poly3(c, ring(SR), '#c9c0ae');
  poly3(c, ring(49.5), '#b8452f');
  poly3(c, ring(43), '#4f9a3c');
  // grass mowing stripes
  for (let i = -5; i < 5; i += 2) poly3(c, [[i * 8, 0, SZ - 40], [i * 8 + 8, 0, SZ - 40], [i * 8 + 8, 0, SZ + 40], [i * 8, 0, SZ + 40]].map(p => { const r = Math.hypot(p[0], p[2] - SZ); return r > 42.5 ? [p[0] * 42.5 / r, 0, SZ + (p[2] - SZ) * 42.5 / r] : p; }), 'rgba(255,255,255,0.05)');
  // lane lines
  for (let l = 0; l <= 6; l++) {
    const r = 43.2 + l * 1.05;
    for (let i = 0; i < N; i++) {
      const a = P(c, pt(r, i / N * Math.PI * 2)), b = P(c, pt(r, (i + 1) / N * Math.PI * 2));
      if (!a || !b) continue;
      ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = Math.max(0.7, c.f * 0.05 / ((a[2] + b[2]) / 2));
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
    }
  }
  // high-jump apron (tartan) with subtle texture
  poly3(c, [[-13, 0, -15], [13, 0, -15], [13, 0, 7], [-13, 0, 7]], '#c4573a');
  for (let i = -6; i <= 6; i++) line3(c, [i * 2, 0.001, -15], [i * 2, 0.001, 7], 'rgba(0,0,0,0.05)', 0.04);
  // take-off marks
  line3(c, [-2.2, 0.002, -1.05], [2.2, 0.002, -1.05], 'rgba(255,255,255,0.6)', 0.04);
}

// ===== high jump apparatus =====
function mat(c, x0 = -2.7, x1 = 2.7, z0 = 0.35, z1 = 3.7, h = 0.72, squash = 0) {
  const hh = h * (1 - squash * 0.25);
  const V = (x, y, z) => [x, y, z];
  const faces = [
    { n: [0, 0, -1], p: [V(x0, 0, z0), V(x1, 0, z0), V(x1, hh, z0), V(x0, hh, z0)], col: '#2556a8' },
    { n: [0, 0, 1], p: [V(x0, 0, z1), V(x1, 0, z1), V(x1, hh, z1), V(x0, hh, z1)], col: '#2556a8' },
    { n: [-1, 0, 0], p: [V(x0, 0, z0), V(x0, 0, z1), V(x0, hh, z1), V(x0, hh, z0)], col: '#1f4a92' },
    { n: [1, 0, 0], p: [V(x1, 0, z0), V(x1, 0, z1), V(x1, hh, z1), V(x1, hh, z0)], col: '#1f4a92' },
  ];
  // contact shadow
  poly3(c, [[x0 - 0.2, 0.002, z0 - 0.2], [x1 + 0.2, 0.002, z0 - 0.2], [x1 + 0.3, 0.002, z1 + 0.3], [x0 - 0.2, 0.002, z1 + 0.3]], 'rgba(0,0,0,0.25)');
  for (const f of faces) {
    const ctr = f.p.reduce((a, b) => [a[0] + b[0] / 4, a[1] + b[1] / 4, a[2] + b[2] / 4], [0, 0, 0]);
    const v = [ctr[0] - c.x, ctr[1] - c.y, ctr[2] - c.z];
    if (v[0] * f.n[0] + v[2] * f.n[2] < 0) poly3(c, f.p, f.col, INK, 3);
  }
  poly3(c, [V(x0, hh, z0), V(x1, hh, z0), V(x1, hh, z1), V(x0, hh, z1)], '#3f86e8', INK, 3);
  // quilting lines
  for (let i = 1; i < 4; i++) line3(c, [lerp(x0, x1, i / 4), hh + 0.002, z0], [lerp(x0, x1, i / 4), hh + 0.002, z1], 'rgba(20,40,90,0.35)', 0.03);
  line3(c, [x0, hh + 0.003, (z0 + z1) / 2], [x1, hh + 0.003, (z0 + z1) / 2], 'rgba(20,40,90,0.35)', 0.03);
  if (squash > 0) { const p = P(c, [0, hh, 1.6]); }
}
function standard(c, x, h = 2.7) {
  poly3(c, [[x - 0.3, 0.003, -0.3], [x + 0.3, 0.003, -0.3], [x + 0.3, 0.003, 0.3], [x - 0.3, 0.003, 0.3]], '#3a3a3a', INK, 2);
  line3(c, [x, 0, 0], [x, h, 0], INK, 0.11, 3);
  line3(c, [x, 0, 0], [x, h, 0], '#d9d9d9', 0.07, 2);
  for (let k = 1; k < 13; k++) { const a = P(c, [x, k * 0.2, 0]); if (a) { ctx.fillStyle = INK; ctx.fillRect(a[0] - 2, a[1] - 1, 4, 2); } }
}
function bar(c, y = 2.0, x0 = -2.2, x1 = 2.2, glow = 0, wob = 0) {
  const n = 10;
  const pt = (u) => [lerp(x0, x1, u), y - Math.sin(u * Math.PI) * wob, 0];
  if (glow > 0) { ctx.save(); ctx.shadowColor = '#ffe14d'; ctx.shadowBlur = 40 * glow; }
  for (let i = 0; i < n; i++) line3(c, pt(i / n), pt((i + 1) / n), INK, 0.075, 3);
  for (let i = 0; i < n; i++) line3(c, pt(i / n), pt((i + 1) / n), i % 2 ? '#ffffff' : '#e23b2e', 0.045, 2);
  if (glow > 0) ctx.restore();
}

// ===== stickman =====
const POSE0 = { tor: -90, arch: 0, head: 0, aL1: 100, aL2: 95, aR1: 80, aR2: 85, lL1: 96, lL2: 92, lR1: 84, lR2: 88, fx: 0 };
function mixPose(a, b, u) { const o = {}; for (const k in POSE0) o[k] = lerp(a[k] ?? POSE0[k], b[k] ?? POSE0[k], u); return o; }
function keyPose(keys, u) { // keys: [[u, pose], ...]
  if (u <= keys[0][0]) return mixPose(keys[0][1], keys[0][1], 0);
  for (let i = 0; i < keys.length - 1; i++) {
    const [ua, pa] = keys[i], [ub, pb] = keys[i + 1];
    if (u <= ub) return mixPose(pa, pb, ease((u - ua) / (ub - ua)));
  }
  return mixPose(keys[keys.length - 1][1], keys[keys.length - 1][1], 0);
}
const FOS = { piping: '#ffffff', top: '#ffffff', shorts: '#1d2f6b', text: 'USA', textCol: '#1d2f6b', stripe: '#d8312a', hair: 'tuft', hairCol: '#8a5a2b', shoe: '#d8312a', sock: true };
const RIV = { top: '#d8312a', shorts: '#ffffff', text: '', stripe: '#ffffff', hair: 'flat', hairCol: '#151515', shoe: '#1b1b1b', sock: false };
const dirV = a => [Math.cos(a * D2R), Math.sin(a * D2R)];
const L = { tor: 92, tw: 74, a1: 54, a2: 52, l1: 70, l2: 70, R: 62 };

function drawMan(x, y, s, pose, look = {}) {
  pose = Object.assign({}, POSE0, pose);
  const o = Object.assign({}, FOS, look);
  ctx.save(); ctx.translate(x, y);
  ctx.scale(s * (o.flip || 1) * (o.dir || 1), s);
  if (o.rot) ctx.rotate(o.rot * D2R);
  const lw = o.lw || 7.5;
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const td = dirV(pose.tor), perp = [-td[1], td[0]];
  const N = [td[0] * L.tor, td[1] * L.tor];
  const C = [N[0] / 2 + perp[0] * pose.arch, N[1] / 2 + perp[1] * pose.arch];
  const bz = u => [2 * (1 - u) * u * C[0] + u * u * N[0], 2 * (1 - u) * u * C[1] + u * u * N[1]];
  const curve = (u0, u1) => { ctx.beginPath(); for (let i = 0; i <= 12; i++) { const p = bz(lerp(u0, u1, i / 12)); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } };
  const sh = bz(0.86), hip = [0, 0];
  const curveOff = (u0, u1, off) => { ctx.beginPath(); for (let i = 0; i <= 14; i++) { const u = lerp(u0, u1, i / 14), p = bz(u), q = bz(u + 0.01), tx = q[0] - p[0], ty = q[1] - p[1], l = Math.hypot(tx, ty) || 1, nx = -ty / l, ny = tx / l; const X = p[0] + nx * off, Y = p[1] + ny * off; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); } };
  const limb = (base, a1, a2, l1, l2, end) => {
    const d1 = dirV(a1), k = [base[0] + d1[0] * l1, base[1] + d1[1] * l1], d2 = dirV(a2), e = [k[0] + d2[0] * l2, k[1] + d2[1] * l2];
    ctx.strokeStyle = INK; ctx.lineWidth = lw + 1;
    ctx.beginPath(); ctx.moveTo(base[0], base[1]); ctx.quadraticCurveTo(k[0], k[1], e[0], e[1]); ctx.stroke();
    if (end === 'foot' && o.sockCol) { const sa = [lerp(k[0], e[0], 0.3), lerp(k[1], e[1], 0.3)]; ctx.strokeStyle = INK; ctx.lineWidth = lw + 9; ctx.beginPath(); ctx.moveTo(sa[0], sa[1]); ctx.lineTo(e[0], e[1]); ctx.stroke(); ctx.strokeStyle = o.sockCol; ctx.lineWidth = lw + 1.5; ctx.stroke(); }
    if (end === 'foot' && o.barefoot) { ctx.save(); ctx.translate(e[0], e[1]); ctx.rotate((o.front ? 0 : a2 - 90) * D2R); ctx.fillStyle = INK; ctx.beginPath(); ctx.ellipse(o.front ? 0 : 6, 2, o.front ? 9 : 12, 6, 0, 0, 7); ctx.fill(); ctx.restore(); }
    else if (end === 'foot') {
      const fa = a2 - 90 * (o.front ? 0 : 1);
      ctx.save(); ctx.translate(e[0], e[1]); ctx.rotate(o.front ? 0 : fa * D2R);
      if (o.sock) { ctx.fillStyle = '#fff'; ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(0, -2, 7, 7, 0, 0, 7); ctx.fill(); ctx.stroke(); }
      ctx.fillStyle = o.shoe; ctx.strokeStyle = INK; ctx.lineWidth = 4.5;
      ctx.beginPath(); ctx.ellipse(o.front ? 0 : 9, 3, o.front ? 12 : 17, 9, 0, 0, 7); ctx.fill(); ctx.stroke();
      ctx.restore();
    } else if (end === 'hand' && o.glove) {
      ctx.fillStyle = o.glove; ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(e[0], e[1], 12, 0, 7); ctx.fill(); ctx.stroke();
    } else if (end === 'hand') {
      ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(e[0], e[1], 8, 0, 7); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(e[0] - 2, e[1] - 2, 2.2, 0, 7); ctx.fill();
    }
    return e;
  };
  // far limbs
  const lo = o.front ? 18 : 6, so = o.front ? L.tw / 2 : 0;
  const shL = [sh[0] - perp[0] * so, sh[1] - perp[1] * so], shR = [sh[0] + perp[0] * so, sh[1] + perp[1] * so];
  limb([hip[0] - perp[0] * lo, hip[1] - perp[1] * lo], pose.lL1, pose.lL2, L.l1, L.l2, 'foot');
  limb([hip[0] + perp[0] * lo, hip[1] + perp[1] * lo], pose.lR1, pose.lR2, L.l1, L.l2, 'foot');
  limb(shL, pose.aL1, pose.aL2, L.a1, L.a2, 'hand');
  // torso capsule
  ctx.strokeStyle = INK; ctx.lineWidth = L.tw + lw * 2; curve(-0.1, 1.0); ctx.stroke();
  ctx.strokeStyle = o.shorts; ctx.lineWidth = L.tw; curve(-0.1, 0.36); ctx.stroke();
  ctx.strokeStyle = o.top; ctx.lineWidth = L.tw; curve(0.34, 1.0); ctx.stroke();
  ctx.lineCap = 'butt';
  ctx.strokeStyle = 'rgba(40,50,90,0.16)'; ctx.lineWidth = L.tw * 0.32; curveOff(0.0, 0.97, -L.tw * 0.31); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 5; curveOff(0.42, 0.92, L.tw * 0.3); ctx.stroke();
  if (o.piping) { ctx.strokeStyle = o.piping; ctx.lineWidth = 4; curveOff(-0.05, 0.33, L.tw * 0.43); ctx.stroke(); curveOff(-0.05, 0.33, -L.tw * 0.43); ctx.stroke(); }
  ctx.lineCap = 'round';
  if (!o.blazer) { const p = bz(0.965), q = bz(0.99), a = Math.atan2(q[1] - p[1], q[0] - p[0]); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(a); ctx.strokeStyle = INK; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(4, -L.tw * 0.3); ctx.quadraticCurveTo(-10, 0, 4, L.tw * 0.3); ctx.stroke(); ctx.restore(); }
  // waistband
  { const p = bz(0.35), q = bz(0.4), a = Math.atan2(q[1] - p[1], q[0] - p[0]); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(a); ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, -L.tw / 2); ctx.lineTo(0, L.tw / 2); ctx.stroke(); ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(6, -L.tw / 2 + 4); ctx.lineTo(6, L.tw / 2 - 4); ctx.stroke(); ctx.restore(); }
  if (o.blazer && !o.back) { const p = bz(0.62), q = bz(0.68), a = Math.atan2(q[1] - p[1], q[0] - p[0]); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(a); ctx.fillStyle = '#fff'; ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(26, -12); ctx.lineTo(-6, 0); ctx.lineTo(26, 12); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#d8312a'; ctx.fillRect(10, -4, 18, 8); ctx.fillStyle = '#ffd23f'; ctx.beginPath(); ctx.arc(-12, -20, 5, 0, 7); ctx.arc(-26, -20, 5, 0, 7); ctx.fill(); ctx.restore(); }
  if (o.band && !o.back) { const p = bz(0.72), q = bz(0.77), a = Math.atan2(q[1] - p[1], q[0] - p[0]); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(a); for (const [dy, cl] of [[-9, '#141414'], [0, '#d8202f'], [9, '#f5c518']]) { ctx.strokeStyle = cl; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(dy, -L.tw / 2 + 2); ctx.lineTo(dy, L.tw / 2 - 2); ctx.stroke(); } ctx.restore(); }
  if (o.num != null && (o.back || o.front)) { const p = bz(o.back ? 0.66 : 0.6); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate((pose.tor + 90) * D2R); if ((o.dir || 1) * (o.flip || 1) < 0) ctx.scale(-1, 1); ctx.font = `900 ${o.back ? 46 : 24}px Inter`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.strokeStyle = INK; ctx.lineWidth = o.back ? 6 : 4; ctx.strokeText(String(o.num), o.back ? 0 : 14, 0); ctx.fillStyle = o.numCol || '#fff'; ctx.fillText(String(o.num), o.back ? 0 : 14, 0); ctx.restore(); }
  if (!o.back) {
    if (o.stripe) { const p = bz(0.8), q = bz(0.85), a = Math.atan2(q[1] - p[1], q[0] - p[0]); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(a); ctx.strokeStyle = o.stripe; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(0, -L.tw / 2 + 3); ctx.lineTo(0, L.tw / 2 - 3); ctx.stroke(); ctx.restore(); }
    if (o.text) { const p = bz(0.6), q = bz(0.66), a = Math.atan2(q[1] - p[1], q[0] - p[0]); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(a + Math.PI / 2); if ((o.dir || 1) * (o.flip || 1) < 0) ctx.scale(-1, 1); ctx.fillStyle = o.textCol; ctx.font = '900 25px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(o.text, 0, 0); ctx.restore(); }
    if (o.medal) { const p = bz(0.62), nk = bz(1); ctx.strokeStyle = '#1f6fd1'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(nk[0] - 20, nk[1]); ctx.lineTo(p[0], p[1]); ctx.lineTo(nk[0] + 20, nk[1]); ctx.stroke(); const g = ctx.createRadialGradient(p[0] - 5, p[1] - 5, 2, p[0], p[1], 20); g.addColorStop(0, '#fff6b0'); g.addColorStop(0.5, '#f2c230'); g.addColorStop(1, '#b8860b'); ctx.fillStyle = g; ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(p[0], p[1] + 8, 19, 0, 7); ctx.fill(); ctx.stroke(); }
  }
  // near leg
  const legBaseR = [hip[0] + perp[0] * lo, hip[1] + perp[1] * lo], legBaseL = [hip[0] - perp[0] * lo, hip[1] - perp[1] * lo];
  // head
  const ha = pose.tor + pose.head, hd = dirV(ha);
  const nk = bz(1), hc = [nk[0] + hd[0] * (L.R + 4), nk[1] + hd[1] * (L.R + 4)];
  ctx.save(); ctx.translate(hc[0], hc[1]); ctx.rotate((ha + 90) * D2R);
  drawHead(o, pose.fx, o.expr || 'smile', o.back);
  ctx.restore();
  // near arm (on top)
  const hand = limb(shR, pose.aR1, pose.aR2, L.a1, L.a2, 'hand');
  if (o.flag) { // official's flag
    ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(hand[0], hand[1] + 14); ctx.lineTo(hand[0], hand[1] - 70); ctx.stroke();
    const wv = Math.sin((o.time || 0) * 9) * 6;
    ctx.fillStyle = o.flag; ctx.lineWidth = 4.5; ctx.beginPath(); ctx.moveTo(hand[0], hand[1] - 70); ctx.quadraticCurveTo(hand[0] + 28, hand[1] - 78 + wv, hand[0] + 56, hand[1] - 70); ctx.lineTo(hand[0] + 56, hand[1] - 30); ctx.quadraticCurveTo(hand[0] + 28, hand[1] - 38 + wv, hand[0], hand[1] - 30); ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  if (o.camera) { // photographer's camera held at face
    const hc = [hand[0] + 4, hand[1] - 6];
    ctx.fillStyle = '#222'; ctx.strokeStyle = INK; ctx.lineWidth = 4; rrect(hc[0] - 30, hc[1] - 22, 60, 40, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#555'; ctx.beginPath(); ctx.arc(hc[0] + 4, hc[1] - 2, 13, 0, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#9fd3ff'; ctx.beginPath(); ctx.arc(hc[0] + 4, hc[1] - 2, 6, 0, 7); ctx.fill();
    if (o.camFlash) { ctx.save(); ctx.globalAlpha = o.camFlash; ctx.fillStyle = '#fffbe0'; ctx.beginPath(); ctx.arc(hc[0] + 20, hc[1] - 30, 45 * o.camFlash, 0, 7); ctx.fill(); ctx.restore(); }
  }
  ctx.restore();
}
function drawHead(o, fx, ex, back) {
  const R = L.R;
  ctx.fillStyle = '#fff'; ctx.strokeStyle = INK; ctx.lineWidth = 7.5;
  ctx.beginPath(); ctx.arc(0, 0, R, 0, 7); ctx.fill();
  // soft shading
  const g = ctx.createRadialGradient(-20, -25, 10, 0, 0, R); g.addColorStop(0.6, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(120,130,150,0.18)');
  ctx.fillStyle = g; ctx.fill(); ctx.stroke();
  const hx = back ? 0 : -fx * 14;
  if (o.hair === 'tuft') {
    ctx.fillStyle = o.hairCol; ctx.strokeStyle = INK; ctx.lineWidth = 5;
    ctx.beginPath();
    if (back) { ctx.arc(0, 0, R, Math.PI * 1.08, Math.PI * 1.92); ctx.quadraticCurveTo(30, -20, 0, -14); ctx.quadraticCurveTo(-30, -20, -R * 0.95, -R * 0.25); }
    else {
      ctx.moveTo(hx - 44, -38); ctx.quadraticCurveTo(hx - 50, -64, hx - 22, -66); ctx.quadraticCurveTo(hx - 18, -84, hx + 4, -72);
      ctx.quadraticCurveTo(hx + 22, -88, hx + 30, -66); ctx.quadraticCurveTo(hx + 54, -60, hx + 46, -36);
      ctx.quadraticCurveTo(hx + 26, -50, hx + 8, -44); ctx.quadraticCurveTo(hx - 14, -54, hx - 22, -42); ctx.quadraticCurveTo(hx - 34, -48, hx - 44, -38);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke();
    if (!back) { ctx.strokeStyle = 'rgba(60,30,10,0.55)'; ctx.lineWidth = 3; for (const [x0, y0, x1, y1] of [[-24, -48, -16, -62], [-2, -50, 2, -66], [18, -48, 24, -60]]) { ctx.beginPath(); ctx.moveTo(hx + x0, y0); ctx.lineTo(hx + x1, y1); ctx.stroke(); } ctx.strokeStyle = 'rgba(255,220,170,0.5)'; ctx.beginPath(); ctx.moveTo(hx - 30, -56); ctx.quadraticCurveTo(hx - 20, -66, hx - 8, -64); ctx.stroke(); }
  } else if (o.hair === 'flat') {
    ctx.fillStyle = o.hairCol; ctx.strokeStyle = INK; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(hx - 46, -38); ctx.lineTo(hx - 42, -70); ctx.lineTo(hx + 42, -70); ctx.lineTo(hx + 46, -38); ctx.quadraticCurveTo(hx, -50, hx - 46, -38); ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  if (o.hat === 'sun') { ctx.fillStyle = o.hatCol || '#e6c76a'; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(0, -46, 92, 18, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-44, -50); ctx.quadraticCurveTo(-42, -96, 0, -96); ctx.quadraticCurveTo(42, -96, 44, -50); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = o.band || '#d8312a'; ctx.fillRect(-43, -64, 86, 11); }
  if (o.swimcap) { ctx.fillStyle = o.swimcap; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, 0, L.R + 2, Math.PI * 1.03, Math.PI * 1.97); ctx.quadraticCurveTo(0, -L.R * 0.42, -L.R - 1, -L.R * 0.2); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = o.capStripe || '#d8312a'; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(0, 0, L.R - 14, Math.PI * 1.25, Math.PI * 1.75); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(-6, -8, L.R - 16, Math.PI * 1.15, Math.PI * 1.35); ctx.stroke(); }
  if (o.hat === 'cap') { ctx.fillStyle = o.hatCol || '#2f7bd6'; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(0, -30, 54, Math.PI * 1.05, Math.PI * 1.95); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.ellipse(36, -36, 40, 10, 0.1, 0, 7); ctx.fill(); ctx.stroke(); }
  if (o.helmet) { const R = L.R;
    ctx.fillStyle = o.helmet; ctx.strokeStyle = INK; ctx.lineWidth = 6.5;
    ctx.beginPath(); ctx.arc(0, -4, R + 9, Math.PI * 1.0, Math.PI * 2.0); ctx.lineTo(R + 9, -R * 0.36); ctx.lineTo(-R - 9, -R * 0.36); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = o.helmetStripe || '#ffd23f'; ctx.lineWidth = 11; ctx.beginPath(); ctx.arc(0, 2, R - 6, Math.PI * 1.18, Math.PI * 1.82); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(-4, 0, R - 2, Math.PI * 1.08, Math.PI * 1.32); ctx.stroke();
    }
  if (back) { if (o.skiGog) { ctx.strokeStyle = INK; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(0, 0, L.R + 1, Math.PI * 0.05, Math.PI * 0.95, false); ctx.stroke(); } return; }
  const ex1 = fx * 22 - 18, ex2 = fx * 22 + 18, ey = -2, mx = fx * 22;
  ctx.strokeStyle = INK; ctx.fillStyle = INK; ctx.lineWidth = 6; ctx.lineCap = 'round';
  const dot = (x, r = 6.5) => { ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(x, ey, r, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x - r * 0.35, ey - r * 0.35, r * 0.3, 0, 7); ctx.fill(); ctx.fillStyle = INK; };
  if (['smile', 'laugh', 'joy', 'wink', 'strain'].includes(ex)) { ctx.fillStyle = 'rgba(255,120,130,0.28)'; ctx.beginPath(); ctx.ellipse(ex1 - 10, 18, 12, 7, 0, 0, 7); ctx.ellipse(ex2 + 10, 18, 12, 7, 0, 0, 7); ctx.fill(); ctx.fillStyle = INK; }
  const closed = x => { ctx.beginPath(); ctx.arc(x, ey + 4, 9, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); };
  const brow = (x, a, b) => { ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(x - 11, ey - 22 + a); ctx.lineTo(x + 11, ey - 22 + b); ctx.stroke(); };
  if (o.glasses) { ctx.fillStyle = '#1b1b1b'; ctx.beginPath(); ctx.ellipse(ex1, ey, 15, 11, 0, 0, 7); ctx.ellipse(ex2, ey, 15, 11, 0, 0, 7); ctx.fill(); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(ex1 + 12, ey - 4); ctx.lineTo(ex2 - 12, ey - 4); ctx.stroke(); }
  switch (ex) {
    case 'focus': if (!o.glasses) { dot(ex1); dot(ex2); } brow(ex1, -4, 4); brow(ex2, 4, -4); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(mx - 10, 26); ctx.lineTo(mx + 10, 25); ctx.stroke(); break;
    case 'laugh': if (!o.glasses) { closed(ex1); closed(ex2); } brow(ex1, -6, -8); brow(ex2, -8, -6);
      ctx.fillStyle = '#2a1010'; ctx.beginPath(); ctx.moveTo(mx - 22, 16); ctx.quadraticCurveTo(mx, 16, mx + 22, 16); ctx.quadraticCurveTo(mx + 18, 46, mx, 46); ctx.quadraticCurveTo(mx - 18, 46, mx - 22, 16); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#e2585b'; ctx.beginPath(); ctx.ellipse(mx, 39, 10, 5, 0, 0, 7); ctx.fill(); break;
    case 'shock': if (!o.glasses) { dot(ex1, 8); dot(ex2, 8); } brow(ex1, -12, -14); brow(ex2, -14, -12); ctx.fillStyle = '#2a1010'; ctx.beginPath(); ctx.ellipse(mx, 30, 9, 12, 0, 0, 7); ctx.fill(); break;
    case 'serious': dot(ex1); dot(ex2); brow(ex1, -2, 6); brow(ex2, 6, -2); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(mx - 12, 30); ctx.quadraticCurveTo(mx, 22, mx + 12, 30); ctx.stroke(); break;
    case 'joy': closed(ex1); closed(ex2); brow(ex1, -8, -10); brow(ex2, -10, -8);
      ctx.fillStyle = '#2a1010'; ctx.beginPath(); ctx.moveTo(mx - 24, 14); ctx.quadraticCurveTo(mx, 18, mx + 24, 14); ctx.quadraticCurveTo(mx + 20, 48, mx, 48); ctx.quadraticCurveTo(mx - 20, 48, mx - 24, 14); ctx.fill(); ctx.stroke(); break;
    case 'wink': dot(ex1); closed(ex2); brow(ex1, -8, -6); brow(ex2, -2, -2); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(mx - 16, 22); ctx.quadraticCurveTo(mx + 4, 34, mx + 20, 16); ctx.stroke(); break;
    case 'strain': closed(ex1); closed(ex2); brow(ex1, -2, 6); brow(ex2, 6, -2); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(mx - 14, 26); ctx.lineTo(mx + 14, 26); ctx.stroke(); break;
    default: // calm half smile
      dot(ex1); dot(ex2); brow(ex1, -2, -4); brow(ex2, -4, 0);
      ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(mx - 14, 22); ctx.quadraticCurveTo(mx + 2, 32, mx + 18, 15); ctx.stroke();
  }
  if (o.skiGog) { const up = o.skiGog === 'up', gy = up ? -44 : ey, x0 = ex1 - 26, x1 = ex2 + 26;
    ctx.strokeStyle = INK; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(-L.R - 1, gy + 4); ctx.lineTo(x0, gy); ctx.moveTo(x1, gy); ctx.lineTo(L.R + 1, gy + 4); ctx.stroke();
    const g = ctx.createLinearGradient(0, gy - 17, 0, gy + 17); g.addColorStop(0, '#ffe27a'); g.addColorStop(0.5, '#ff9a3c'); g.addColorStop(1, '#c2462e');
    ctx.fillStyle = '#222'; rrect(x0 - 5, gy - 21, x1 - x0 + 10, 42, 17); ctx.fill();
    ctx.fillStyle = g; rrect(x0, gy - 16, x1 - x0, 32, 13); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.beginPath(); ctx.ellipse(x0 + 16, gy - 7, 9, 4, -0.3, 0, 7); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x0 + 30, gy - 10); ctx.lineTo(x0 + 22, gy + 10); ctx.stroke(); }
  if (o.goggles || o.gogglesUp) {
    const gy = o.gogglesUp ? -40 : ey;
    ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-L.R + 2, gy - 2); ctx.lineTo(ex1 - 16, gy); ctx.moveTo(ex2 + 16, gy); ctx.lineTo(L.R - 2, gy - 2); ctx.stroke();
    for (const x of [ex1, ex2]) { ctx.fillStyle = o.gogglesUp ? 'rgba(40,120,200,0.85)' : 'rgba(60,150,230,0.35)'; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(x, gy, 16, 12, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.beginPath(); ctx.ellipse(x - 6, gy - 4, 4, 2.5, -0.5, 0, 7); ctx.fill(); }
    ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(ex1 + 16, gy); ctx.lineTo(ex2 - 16, gy); ctx.stroke();
  }
}
// sprite placed in world (hip position), returns screen info
const MPX = 1.95 / 370; // metres per sprite pixel
function manAt(c, p, pose, look, scl = 1) {
  const q = P(c, p); if (!q) return null;
  const s = c.f / q[2] * MPX * scl;
  // ground shadow
  const gy = look.groundY ?? ((Math.abs(p[0]) < 2.7 && p[2] > 0.35 && p[2] < 3.7) ? 0.72 : 0);
  const g = P(c, [p[0], gy, p[2]]);
  if (g) { const a = clamp(1 - (p[1] - gy - 0.8) / 3, 0.25, 1); ctx.fillStyle = `rgba(0,0,0,${0.28 * a})`; ctx.beginPath(); ctx.ellipse(g[0], g[1], 70 * s * (1.4 - a * 0.4), 16 * s, 0, 0, 7); ctx.fill(); }
  drawMan(q[0], q[1], s, pose, look);
  return { x: q[0], y: q[1], s };
}
// run cycle (side view, facing right)
function runPose(ph, lean = -78) {
  const a = Math.sin(ph), b = Math.cos(ph);
  return { tor: lean, arch: 0, head: 4, fx: 0.7,
    lL1: 90 + 50 * a, lL2: 90 + 50 * a + 55 + 35 * b, lR1: 90 - 50 * a, lR2: 90 - 50 * a + 55 - 35 * b,
    aL1: 90 - 60 * a, aL2: 90 - 60 * a - 80, aR1: 90 + 60 * a, aR2: 90 + 60 * a - 80 };
}
function runFront(ph) {
  const a = Math.sin(ph);
  return { tor: -90, head: 0, fx: 0, lL1: 100 + 14 * Math.max(0, a), lL2: 92 + 60 * Math.max(0, a), lR1: 80 - 14 * Math.max(0, -a), lR2: 88 - 60 * Math.max(0, -a),
    aL1: 120 + 30 * a, aL2: 60 + 30 * a, aR1: 60 + 30 * a, aR2: 120 + 30 * a };
}

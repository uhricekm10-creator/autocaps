// ===== indoor 50 m pool, 1988 =====
// pool: x 0..50 (length), z 0..21 (8 lanes of 2.5 m + 0.5 m edges), water y = 0, floor y = -2, deck y = 0.3
const PL = 50, PW = 21, DECK = 0.3, FLOOR = -2.0;
const laneZ = i => 0.5 + 1.25 + 2.5 * i;   // lane centre, i = 0..7
const BLUE = '#1f7fc4', WATER = '#2aa5d8';
const HALL = { x0: -9, x1: 59, zN: -9, zF: 37, top: 16 };
const STANDS = { z0: 25, tiers: 9, d: 1.25, h: 0.9 };

const HCROWD = (() => {
  const R = rng(21), pal = ['#e94f37', '#f6c445', '#2f7bd6', '#ffffff', '#ef8fb5', '#2fa36b', '#f08a24', '#7b4fc9', '#35b6c9', '#e8e2d0'];
  const out = []; for (let k = 0; k < STANDS.tiers; k++) for (let i = 0; i < 64; i++) out.push({ k, x: -4 + i * (62 / 64) + R() * 0.4, col: pal[Math.floor(R() * pal.length)], ph: R() * 7, hat: R() < 0.15 });
  return out;
})();

function hallBG(c, t, opt = {}) {
  // dark ceiling + walls gradient
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2a3550'); g.addColorStop(0.5, '#506785'); g.addColorStop(1, '#8aa3bf');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const { x0, x1, zN, zF, top } = HALL;
  // ceiling
  poly3(c, [[x0, top, zN], [x1, top, zN], [x1, top, zF], [x0, top, zF]], '#3b4660');
  for (let x = x0; x <= x1; x += 6) { line3(c, [x, top - 0.1, zN], [x, top - 0.1, zF], '#25304a', 0.35); line3(c, [x, top - 1.6, zN], [x, top - 1.6, zF], '#5d6b86', 0.12); for (let z = zN; z < zF; z += 2.5) line3(c, [x, top - 0.1, z], [x, top - 1.6, z + 1.25], '#5d6b86', 0.06); }
  // light panels
  for (let x = x0 + 3; x < x1; x += 6) for (let z = zN + 4; z < zF; z += 8) {
    poly3(c, [[x - 1, top - 0.2, z - 0.6], [x + 1, top - 0.2, z - 0.6], [x + 1, top - 0.2, z + 0.6], [x - 1, top - 0.2, z + 0.6]], '#fffbe6');
    const p = P(c, [x, top - 0.3, z]); if (p) { const r = c.f * 3 / p[2]; const rg = ctx.createRadialGradient(p[0], p[1], 1, p[0], p[1], r); rg.addColorStop(0, 'rgba(255,250,220,0.45)'); rg.addColorStop(1, 'rgba(255,250,220,0)'); ctx.fillStyle = rg; ctx.fillRect(p[0] - r, p[1] - r, r * 2, r * 2); }
  }
  // far wall above stands with windows and banners
  const sTop = STANDS.tiers * STANDS.h + 0.3, zW = STANDS.z0 + STANDS.tiers * STANDS.d;
  poly3(c, [[x0, sTop, zW], [x1, sTop, zW], [x1, top, zW], [x0, top, zW]], '#c9cfd8');
  for (let x = x0 + 2; x < x1 - 2; x += 4) poly3(c, [[x, sTop + 3.2, zW - 0.02], [x + 3, sTop + 3.2, zW - 0.02], [x + 3, top - 1.5, zW - 0.02], [x, top - 1.5, zW - 0.02]], '#9fc4e6', '#6d7f99', 2);
  const cols = ['#e6338a', '#f39a1f', '#2a9fd8', '#2fa36b', '#ffd23f'];
  for (let i = 0; i < 10; i++) { const x = x0 + 3 + i * 6.6; poly3(c, [[x, sTop + 0.4, zW - 0.05], [x + 5.6, sTop + 0.4, zW - 0.05], [x + 5.6, sTop + 2.4, zW - 0.05], [x, sTop + 2.4, zW - 0.05]], cols[i % 5], INK, 2);
    const p = P(c, [x + 2.8, sTop + 1.4, zW - 0.1]); if (p) { const s = c.f / p[2]; if (s > 6) { ctx.fillStyle = '#fff'; ctx.font = `italic 900 ${s * 1.2}px Inter`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(i % 2 ? 'SWIM' : '1988', p[0], p[1]); } } }
  // end walls
  poly3(c, [[x1, 0, zN], [x1, 0, zF], [x1, top, zF], [x1, top, zN]], '#b9c2cf');
  poly3(c, [[x0, 0, zN], [x0, 0, zF], [x0, top, zF], [x0, top, zN]], '#b9c2cf');
  // scoreboard on far end wall
  poly3(c, [[x1 - 0.05, 6, 4], [x1 - 0.05, 6, 17], [x1 - 0.05, 11, 17], [x1 - 0.05, 11, 4]], '#111', '#444', 3);
  for (let r = 0; r < 5; r++) line3(c, [x1 - 0.1, 10 - r * 0.9, 5], [x1 - 0.1, 10 - r * 0.9, 5 + 6 + (r * 3.3) % 5], '#ffcf3a', 0.18);
  // stands (far side) with crowd
  for (let k = STANDS.tiers - 1; k >= 0; k--) {
    const z = STANDS.z0 + k * STANDS.d, y = 0.3 + (k + 1) * STANDS.h;
    poly3(c, [[x0, y, z], [x1, y, z], [x1, y, z + STANDS.d], [x0, y, z + STANDS.d]], k % 2 ? '#d3cbbb' : '#cbc2b1');
    for (const p of HCROWD) { if (p.k !== k) continue;
      const hop = opt.cheer ? Math.max(0, Math.sin(t * 9 + p.ph)) * 0.3 : Math.sin(t * 2 + p.ph) * 0.03;
      const pb = P(c, [p.x, y + 0.4 + hop, z + 0.6]), ph = P(c, [p.x, y + 0.95 + hop, z + 0.6]); if (!pb || !ph) continue;
      const s = c.f / pb[2]; if (s < 2) continue;
      ctx.fillStyle = p.col; ctx.beginPath(); ctx.ellipse(pb[0], pb[1], s * 0.25, s * 0.32, 0, 0, 7); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(ph[0], ph[1], s * 0.22, 0, 7); ctx.fill(); if (s > 8) { ctx.strokeStyle = INK; ctx.lineWidth = Math.max(0.8, s * 0.04); ctx.stroke(); }
      if (opt.cheer && s > 6 && p.ph < 3.5) { ctx.strokeStyle = INK; ctx.lineWidth = Math.max(1, s * 0.05); ctx.beginPath(); ctx.moveTo(pb[0] - s * 0.18, pb[1] - s * 0.2); ctx.lineTo(pb[0] - s * 0.35, pb[1] - s * 0.7); ctx.moveTo(pb[0] + s * 0.18, pb[1] - s * 0.2); ctx.lineTo(pb[0] + s * 0.35, pb[1] - s * 0.7); ctx.stroke(); }
    }
    poly3(c, [[x0, y - STANDS.h, z], [x1, y - STANDS.h, z], [x1, y, z], [x0, y, z]], '#8f8778');
  }
  poly3(c, [[x0, 0, STANDS.z0 - 0.02], [x1, 0, STANDS.z0 - 0.02], [x1, 1.2, STANDS.z0 - 0.02], [x0, 1.2, STANDS.z0 - 0.02]], '#1f5fb0');
}
function deck(c) {
  const T = (x0, z0, x1, z1) => poly3(c, [[x0, DECK, z0], [x1, DECK, z0], [x1, DECK, z1], [x0, DECK, z1]], '#ebe6db');
  T(HALL.x0, PW, HALL.x1, STANDS.z0); T(HALL.x0, HALL.zN, 0, PW); T(PL, HALL.zN, HALL.x1, PW); T(0, HALL.zN, PL, 0);
  for (let x = -8; x < 58; x += 1.5) line3(c, [x, DECK + 0.001, PW], [x, DECK + 0.001, STANDS.z0], 'rgba(0,0,0,0.06)', 0.03);
  // gutter edges
  for (const z of [0, PW]) line3(c, [0, DECK, z], [PL, DECK, z], '#5a8fb3', 0.12);
  for (const x of [0, PL]) line3(c, [x, DECK, 0], [x, DECK, PW], '#5a8fb3', 0.12);
}
function clipPool(c) { let vs = clipNear([[0, 0, 0], [PL, 0, 0], [PL, 0, PW], [0, 0, PW]].map(q => toCam(c, q))); if (vs.length >= 3) { vs = vs.map(v => prj(c, v)); ctx.beginPath(); ctx.moveTo(vs[0][0], vs[0][1]); for (const v of vs) ctx.lineTo(v[0], v[1]); ctx.closePath(); ctx.clip(); } }
function poolBasin(c, tint = 0.0) {
  ctx.save();
  if (c.y > 0.05) clipPool(c);
  // floor and inner walls seen from above (through the water)
  poly3(c, [[0, FLOOR, 0], [PL, FLOOR, 0], [PL, FLOOR, PW], [0, FLOOR, PW]], '#7fd0ec');
  for (let i = 0; i < 8; i++) { const z = laneZ(i);
    poly3(c, [[2, FLOOR + 0.002, z - 0.13], [PL - 2, FLOOR + 0.002, z - 0.13], [PL - 2, FLOOR + 0.002, z + 0.13], [2, FLOOR + 0.002, z + 0.13]], '#1b3f7a');
    for (const x of [2, PL - 2]) poly3(c, [[x - 0.5, FLOOR + 0.003, z - 0.5], [x + 0.5, FLOOR + 0.003, z - 0.5], [x + 0.5, FLOOR + 0.003, z + 0.5], [x - 0.5, FLOOR + 0.003, z + 0.5]].map((p, j) => [x + (j % 3 ? 0.13 : -0.13) * 0 + (p[0] - x) * 0.26, p[1], p[2]]), '#1b3f7a');
  }
  // walls
  const wall = (pts, col) => poly3(c, pts, col);
  wall([[0, FLOOR, 0], [PL, FLOOR, 0], [PL, 0, 0], [0, 0, 0]], '#5fbde0');
  wall([[0, FLOOR, PW], [PL, FLOOR, PW], [PL, 0, PW], [0, 0, PW]], '#5fbde0');
  wall([[0, FLOOR, 0], [0, FLOOR, PW], [0, 0, PW], [0, 0, 0]], '#55b4d8');
  wall([[PL, FLOOR, 0], [PL, FLOOR, PW], [PL, 0, PW], [PL, 0, 0]], '#55b4d8');
  ctx.restore();
}
function waterTop(c, t, alpha = 0.62) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, `rgba(30,140,200,${alpha})`); g.addColorStop(1, `rgba(40,170,220,${alpha * 0.8})`);
  poly3(c, [[0, 0, 0], [PL, 0, 0], [PL, 0, PW], [0, 0, PW]], g);
  // shimmering highlights
  const R = rng(9);
  ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineCap = 'round';
  for (let i = 0; i < 160; i++) {
    const x = R() * PL, z = R() * PW, ph = R() * 7, l = 0.4 + R() * 0.8;
    const a = P(c, [x + Math.sin(t * 1.5 + ph) * 0.2, 0.001, z]), b = P(c, [x + l + Math.sin(t * 1.5 + ph) * 0.2, 0.001, z + 0.05]); if (!a || !b) continue;
    ctx.lineWidth = Math.max(1, c.f * 0.04 / a[2]); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
  }
}
function ropes(c, t, under = false) {
  for (let i = 1; i < 8; i++) { const z = 0.5 + 2.5 * i;
    if (Math.abs(z - c.z) < (Math.abs(c.y) < 0.3 ? 2.6 : 1.6) && Math.abs(c.y) < 1.5) continue;
    for (let x = 0; x < PL; x += 1) {
      const end = x < 5 || x >= PL - 5, col = end ? '#e23b2e' : (x % 2 ? '#ffffff' : '#2468bd');
      const y = 0.03 + Math.sin(t * 2 + x * 0.7 + i) * 0.015;
      line3(c, [x + 0.05, y, z], [x + 0.95, y, z], INK, 0.13, 1.5);
      line3(c, [x + 0.05, y, z], [x + 0.95, y, z], col, 0.09, 1);
    }
  }
  for (const z of [0.5, PW - 0.5]) line3(c, [0, 0.02, z], [PL, 0.02, z], '#2468bd', 0.06);
}
function flagsLine(c, t) {
  for (const x of [5, PL - 5]) {
    line3(c, [x, 0, -0.6], [x, 2.2, -0.6], '#777', 0.06); line3(c, [x, 0, PW + 0.6], [x, 2.2, PW + 0.6], '#777', 0.06);
    line3(c, [x, 2.0, -0.6], [x, 2.0, PW + 0.6], '#333', 0.02, 1);
    const cols = ['#e23b2e', '#ffffff', '#2468bd', '#ffd23f'];
    for (let k = 0; k < 28; k++) { const z = -0.4 + k * 0.78, sw = Math.sin(t * 3 + k) * 0.05;
      poly3(c, [[x, 2.0, z], [x, 2.0, z + 0.5], [x + sw, 1.6, z + 0.25]], cols[k % 4], INK, 1.2); }
  }
}
function blocks(c) {
  for (let i = 0; i < 8; i++) { const z = laneZ(i);
    const V = (x, y, zz) => [x, y, zz];
    if (c.x < -0.75) poly3(c, [V(-0.75, DECK, z - 0.3), V(-0.75, 1.0, z - 0.3), V(-0.75, 1.0, z + 0.3), V(-0.75, DECK, z + 0.3)], '#aeb3ba', INK, 2);
    poly3(c, [V(-0.75, DECK, z - 0.3), V(-0.75, 1.0, z - 0.3), V(0.05, 1.0, z - 0.3), V(0.05, DECK, z - 0.3)], '#c8ccd2', INK, 2);
    poly3(c, [V(-0.75, 1.0, z - 0.3), V(0.05, 1.0, z - 0.3), V(0.05, 1.0, z + 0.3), V(-0.75, 1.0, z + 0.3)], '#e9ecef', INK, 2);
    const p = P(c, [-0.35, 1.0, z]); if (p) { const s = c.f / p[2]; if (s > 10) { ctx.fillStyle = INK; ctx.font = `900 ${s * 0.4}px Inter`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(String(i + 1), p[0], p[1] + s * 0.25); } }
    line3(c, [0.0, 0.7, z - 0.25], [0.12, 0.7, z - 0.25], '#888', 0.04); line3(c, [0.0, 0.7, z + 0.25], [0.12, 0.7, z + 0.25], '#888', 0.04);
  }
}
// ---- underwater ----
function underBG(c, t) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#4cc3ec'); g.addColorStop(0.45, '#1f8fc8'); g.addColorStop(1, '#0d4f86');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // surface from below
  poly3(c, [[-2, 0, -2], [PL + 2, 0, -2], [PL + 2, 0, PW + 2], [-2, 0, PW + 2]], 'rgba(170,235,255,0.55)');
  ctx.strokeStyle = 'rgba(255,255,255,0.45)'; const R = rng(4);
  for (let i = 0; i < 120; i++) { const x = R() * PL, z = R() * PW, ph = R() * 6; const a = P(c, [x + Math.sin(t * 2 + ph) * 0.3, -0.01, z]), b = P(c, [x + 0.9 + Math.sin(t * 2 + ph) * 0.3, -0.01, z + 0.3]); if (!a || !b) continue; ctx.lineWidth = Math.max(1, c.f * 0.05 / a[2]); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 6, b[0], b[1]); ctx.stroke(); }
  // floor
  poly3(c, [[-2, FLOOR, -2], [PL + 2, FLOOR, -2], [PL + 2, FLOOR, PW + 2], [-2, FLOOR, PW + 2]], '#69c3e3');
  for (let x = 0; x <= PL; x += 1) line3(c, [x, FLOOR + 0.001, 0], [x, FLOOR + 0.001, PW], 'rgba(20,80,130,0.18)', 0.02);
  for (let z = 0; z <= PW; z += 1) line3(c, [0, FLOOR + 0.001, z], [PL, FLOOR + 0.001, z], 'rgba(20,80,130,0.18)', 0.02);
  for (let i = 0; i < 8; i++) { const z = laneZ(i); poly3(c, [[2, FLOOR + 0.003, z - 0.13], [PL - 2, FLOOR + 0.003, z - 0.13], [PL - 2, FLOOR + 0.003, z + 0.13], [2, FLOOR + 0.003, z + 0.13]], '#173a72'); }
  // caustics
  ctx.strokeStyle = 'rgba(255,255,255,0.22)';
  for (let k = 0; k < 40; k++) { const x0 = (k * 1.37) % PL; ctx.beginPath(); let st = false;
    for (let z = 0; z <= PW; z += 0.7) { const p = P(c, [x0 + Math.sin(z * 1.3 + t * 2 + k) * 0.4, FLOOR + 0.004, z]); if (!p) { st = false; continue; } ctx.lineWidth = Math.max(1, c.f * 0.05 / p[2]); st ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); st = true; } ctx.stroke(); }
  // walls
  poly3(c, [[0, FLOOR, -0.01], [PL, FLOOR, -0.01], [PL, 0, -0.01], [0, 0, -0.01]], '#4aa9d6');
  poly3(c, [[0, FLOOR, PW], [PL, FLOOR, PW], [PL, 0, PW], [0, 0, PW]], '#4aa9d6');
  poly3(c, [[0, FLOOR, 0], [0, FLOOR, PW], [0, 0, PW], [0, 0, 0]], '#3f9fcc');
  // lane rope floats from below
  for (let i = 1; i < 8; i++) { const z = 0.5 + 2.5 * i; for (let x = 0; x < PL; x += 0.5) { const p = P(c, [x, -0.04, z]); if (!p || p[2] < 1.4) continue; const r = c.f * 0.06 / p[2]; if (r < 0.7) continue; const end = x < 5 || x >= PL - 5; ctx.fillStyle = end ? '#e23b2e' : (Math.floor(x) % 2 ? '#f2f2f2' : '#2468bd'); ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, 7); ctx.fill(); } }
}
function lightRays(t, a = 1) {
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 7; i++) { const x = (i * 190 + t * 25) % (W + 400) - 200, w = 60 + (i % 3) * 40;
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, `rgba(180,240,255,${0.18 * a})`); g.addColorStop(1, 'rgba(180,240,255,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + w, 0); ctx.lineTo(x + w + 300, H); ctx.lineTo(x + 300, H); ctx.closePath(); ctx.fill(); }
  ctx.restore();
}
function fog(a = 0.35) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, `rgba(30,130,190,${a * 0.6})`); g.addColorStop(1, `rgba(10,60,110,${a})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function bubbles(c, src, t, seed = 1, n = 14, under = true) {
  const R = rng(seed);
  for (let i = 0; i < n; i++) { const age = ((t * 1.3 + R()) % 1), dx = -age * (0.6 + R()), dy = age * (0.5 + R() * 0.6);
    const p = P(c, [src[0] + dx - R() * 0.3, src[1] + dy, src[2] + (R() - 0.5) * 0.3]); if (!p || src[1] + dy > -0.02) continue;
    const r = c.f * (0.02 + R() * 0.04) / p[2];
    ctx.strokeStyle = `rgba(255,255,255,${0.8 * (1 - age)})`; ctx.lineWidth = Math.max(1, r * 0.25); ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, 7); ctx.stroke();
    ctx.fillStyle = `rgba(255,255,255,${0.5 * (1 - age)})`; ctx.beginPath(); ctx.arc(p[0] - r * 0.3, p[1] - r * 0.3, r * 0.25, 0, 7); ctx.fill(); }
}
// ---- swimmers ----
const BERK = { top: '#f7f7f7', shorts: '#1d2f6b', text: '', stripe: null, hair: 'none', swimcap: '#ffffff', capStripe: '#d8312a', goggles: true, barefoot: true, sock: false, expr: 'focus' };
const SWIM_COLS = [['#e23b2e', '#ffd23f'], ['#2fa36b', '#ffffff'], ['#f6c445', '#1d1d1d'], ['#7b4fc9', '#ffffff'], ['#35b6c9', '#e23b2e'], ['#f08a24', '#1d2f6b'], ['#ef8fb5', '#1d1d1d']];
// dolphin kick on the back (face up, head leading screen-right): used with flip:-1
function dolphin(ph, amp = 1) {
  const w = Math.sin(ph), w2 = Math.sin(ph - 1.1);
  return { tor: -180 + 6 * w * amp, arch: 10 * w2 * amp, head: -4 * w * amp, fx: 0.6,
    aL1: -183 + 3 * w, aL2: -182 + 3 * w, aR1: -177 + 3 * w, aR2: -178 + 3 * w,
    lL1: 0 + 22 * w2 * amp, lL2: 0 + 40 * Math.sin(ph - 2.0) * amp, lR1: 4 + 22 * w2 * amp, lR2: 4 + 40 * Math.sin(ph - 2.0) * amp };
}
// surface backstroke (face up, head leading screen-right, flip:-1): windmill arms
function backstroke(ph) {
  const a = (ph * 180 / Math.PI) % 360;
  return { tor: -182, arch: 4, head: -6, fx: 0.6, aR1: -a, aR2: -a + 8, aL1: -a - 180, aL2: -a - 172,
    lL1: 4 + 10 * Math.sin(ph * 3), lL2: 4 + 18 * Math.sin(ph * 3 - 1), lR1: 2 - 10 * Math.sin(ph * 3), lR2: 2 - 18 * Math.sin(ph * 3 - 1) };
}
// water cover over a surface swimmer's body (cartoon waterline) + splashes
function waterCover(x, y, s, t, seed = 1, splash = 1) {
  ctx.save();
  ctx.fillStyle = 'rgba(42,165,216,0.72)'; ctx.beginPath(); ctx.ellipse(x - 10 * s, y + 30 * s, 210 * s, 34 * s, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 5 * s; ctx.beginPath(); ctx.ellipse(x - 10 * s, y + 30 * s, 210 * s, 34 * s, 0, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
  const R = rng(seed + Math.floor(t * 12));
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  for (let i = 0; i < 10 * splash; i++) { const sx = x - 190 * s + R() * 40 * s, sy = y + 10 * s - R() * 50 * s; ctx.beginPath(); ctx.arc(sx, sy, (4 + R() * 7) * s, 0, 7); ctx.fill(); }
  for (let i = 0; i < 5 * splash; i++) { const sx = x + 120 * s + R() * 60 * s, sy = y - R() * 40 * s; ctx.beginPath(); ctx.arc(sx, sy, (3 + R() * 6) * s, 0, 7); ctx.fill(); }
  ctx.restore();
}

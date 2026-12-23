// ===== football stadium at night =====
// pitch centred at origin: x along length (-52.5..52.5), z across (-34..34), y up
const PL = 52.5, PW = 34;
const STAND = { ex: 59, ez: 41, tiers: 16, td: 1.0, th: 0.72 };

function nightSkyF(c) {
  const hz = P(c, [c.x + 1000 * c.sy, c.y, c.z + 1000 * c.cy]);
  const hy = hz ? hz[1] : H * 0.5;
  const g = ctx.createLinearGradient(0, hy - 1600, 0, hy);
  g.addColorStop(0, '#05081a'); g.addColorStop(0.55, '#0d1840'); g.addColorStop(1, '#25366e');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const R = rng(19);
  for (let i = 0; i < 160; i++) {
    const a = R() * Math.PI * 2, el = 0.12 + R() * 0.9;
    const p = P(c, [c.x + Math.sin(a) * 900 * Math.cos(el), c.y + 900 * Math.sin(el), c.z + Math.cos(a) * 900 * Math.cos(el)]);
    if (!p) continue;
    ctx.fillStyle = `rgba(255,255,255,${0.25 + R() * 0.6})`; ctx.beginPath(); ctx.arc(p[0], p[1], 0.8 + R() * 1.8, 0, 7); ctx.fill();
  }
}

// crowd palettes
const CROWD_PAL = {
  mix: ['#e94f37', '#f6c445', '#2f7bd6', '#ffffff', '#ef8fb5', '#2fa36b', '#f08a24', '#7b4fc9', '#e8e2d0', '#35b6c9'],
  den: ['#d8202f', '#d8202f', '#ffffff', '#d8202f', '#ffffff', '#e8e2d0', '#f6c445', '#2f7bd6'],
  final: ['#d8202f', '#ffffff', '#d8202f', '#111111', '#ffffff', '#f5c518', '#e8e2d0', '#d8202f'],
};
// stand segments: 4 sides
const STAND_SEGS = (() => {
  const segs = [], SL = 4;
  const { ex, ez } = STAND;
  for (let x = -ex; x < ex - 0.01; x += SL) { segs.push({ side: 'N', a: [x, ez], b: [Math.min(x + SL, ex), ez], out: [0, 1] }); segs.push({ side: 'S', a: [x, -ez], b: [Math.min(x + SL, ex), -ez], out: [0, -1] }); }
  for (let z = -ez; z < ez - 0.01; z += SL) { segs.push({ side: 'E', a: [ex, z], b: [ex, Math.min(z + SL, ez)], out: [1, 0] }); segs.push({ side: 'W', a: [-ex, z], b: [-ex, Math.min(z + SL, ez)], out: [-1, 0] }); }
  const R = rng(23);
  for (const s of segs) { s.people = []; for (let k = 0; k < STAND.tiers; k++) for (let j = 0; j < 7; j++) s.people.push({ k, u: (j + 0.3 + R() * 0.4) / 7, ci: R(), ph: R() * 7, flag: R() < 0.03, scarf: R() < 0.12 }); }
  return segs;
})();

function standSeg(c, g, t, opt) {
  const { tiers, td, th } = STAND;
  const pal = CROWD_PAL[opt.crowd || 'mix'];
  const o = g.out;
  const pt = (u, d, y) => [lerp(g.a[0], g.b[0], u) + o[0] * d, y, lerp(g.a[1], g.b[1], u) + o[1] * d];
  const rd = tiers * td, ry = tiers * th + 1.2;
  // back wall + roof
  poly3(c, [pt(0, rd, ry - 1), pt(1, rd, ry - 1), pt(1, rd, ry + 7), pt(0, rd, ry + 7)], '#1b2240');
  poly3(c, [pt(0, rd + 0.5, ry + 7), pt(1, rd + 0.5, ry + 7), pt(1, rd * 0.45, ry + 6.2), pt(0, rd * 0.45, ry + 6.2)], '#2a3358');
  poly3(c, [pt(0, rd * 0.45, ry + 6.2), pt(1, rd * 0.45, ry + 6.2), pt(1, rd * 0.45, ry + 5.7), pt(0, rd * 0.45, ry + 5.7)], '#e9edf7');
  // roof lights strip glow
  const lp = P(c, pt(0.5, rd * 0.47, ry + 5.6));
  if (lp && lp[2] > 4) { const r = c.f * 2.2 / lp[2]; const gg = ctx.createRadialGradient(lp[0], lp[1], 0, lp[0], lp[1], r * 3); gg.addColorStop(0, 'rgba(255,250,220,0.35)'); gg.addColorStop(1, 'rgba(255,250,220,0)'); ctx.fillStyle = gg; ctx.fillRect(lp[0] - r * 3, lp[1] - r * 3, r * 6, r * 6); }
  for (let k = tiers - 1; k >= 0; k--) {
    const d0 = k * td, d1 = d0 + td, yt = 1.2 + (k + 1) * th, yb = 1.2 + k * th;
    const sh = 0.75 + 0.25 * (k / tiers);
    poly3(c, [pt(0, d0, yt), pt(1, d0, yt), pt(1, d1, yt), pt(0, d1, yt)], `rgb(${60 * sh | 0},${66 * sh | 0},${92 * sh | 0})`);
    // people
    for (const p of g.people) {
      if (p.k !== k) continue;
      const col = pal[Math.floor(p.ci * pal.length)];
      const hop = opt.cheer ? Math.max(0, Math.sin(t * 9 + p.ph)) * 0.3 : Math.sin(t * 1.5 + p.ph) * 0.02;
      const pb = P(c, pt(p.u, d0 + 0.55, yt + 0.4 + hop));
      if (!pb) continue;
      const s = c.f / pb[2];
      if (s < 1.2) continue;
      if (s < 5) { ctx.fillStyle = col; ctx.fillRect(pb[0] - s * 0.22, pb[1] - s * 0.55, s * 0.44, s * 0.7); continue; }
      ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(pb[0], pb[1], s * 0.24, s * 0.3, 0, 0, 7); ctx.fill();
      ctx.fillStyle = '#f3efe6'; ctx.beginPath(); ctx.arc(pb[0], pb[1] - s * 0.45, s * 0.19, 0, 7); ctx.fill();
      if (s > 10) { ctx.strokeStyle = INK; ctx.lineWidth = Math.max(0.8, s * 0.035); ctx.stroke(); }
      if (opt.cheer && s > 6 && p.ph > 3.5) { ctx.strokeStyle = col; ctx.lineWidth = Math.max(1, s * 0.07); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(pb[0] - s * 0.18, pb[1] - s * 0.2); ctx.lineTo(pb[0] - s * 0.34, pb[1] - s * 0.72); ctx.moveTo(pb[0] + s * 0.18, pb[1] - s * 0.2); ctx.lineTo(pb[0] + s * 0.34, pb[1] - s * 0.72); ctx.stroke(); }
      if (p.scarf && opt.scarf && s > 5) { ctx.fillStyle = opt.scarf; ctx.fillRect(pb[0] - s * 0.5, pb[1] - s * 0.95 - hop * s * 0.5, s, s * 0.13); }
      if (p.flag && opt.flags && s > 4) { const fl = opt.flags[Math.floor(p.ph) % opt.flags.length]; ctx.save(); ctx.translate(pb[0] + s * 0.2, pb[1] - s * 1.6); const sc = s * 0.9 / 150; ctx.scale(sc, sc * (1 + 0.08 * Math.sin(t * 6 + p.ph))); flagArt(fl); ctx.restore(); }
    }
    poly3(c, [pt(0, d0, yb), pt(1, d0, yb), pt(1, d0, yt), pt(0, d0, yt)], `rgb(${34 * sh | 0},${38 * sh | 0},${56 * sh | 0})`);
  }
  // front wall
  poly3(c, [pt(0, 0, 0), pt(1, 0, 0), pt(1, 0, 1.2), pt(0, 0, 1.2)], '#2b3460');
}

const MASTS = [[-66, -48], [66, -48], [-66, 48], [66, 48]];
function mast(c, m) {
  const [x, z] = m, top = 44;
  line3(c, [x, 0, z], [x, top, z], '#5d6478', 0.9);
  const dx = -Math.sign(x), dz = -Math.sign(z);
  const q = (u, v) => [x + dx * 0.6 + (-dz) * u * 0.7, top + v, z + dz * 0.6 + dx * u * 0.7];
  poly3(c, [q(-5, -2), q(5, -2), q(5, 5), q(-5, 5)], '#2a2f3e', INK, 2);
  const pts = [];
  for (let r = 0; r < 4; r++) for (let k = 0; k < 7; k++) { const p = P(c, q(-4.2 + k * 1.4, -1 + r * 1.6)); if (p) pts.push(p); }
  for (const p of pts) { const s = Math.max(1.5, c.f * 0.55 / p[2]); ctx.fillStyle = '#fffbe6'; ctx.beginPath(); ctx.arc(p[0], p[1], s, 0, 7); ctx.fill(); }
  const cp = P(c, q(0, 1.5));
  if (cp) {
    const r = Math.max(60, c.f * 26 / cp[2]);
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const gg = ctx.createRadialGradient(cp[0], cp[1], 0, cp[0], cp[1], r);
    gg.addColorStop(0, 'rgba(255,250,225,0.75)'); gg.addColorStop(0.2, 'rgba(255,245,210,0.28)'); gg.addColorStop(1, 'rgba(255,240,200,0)');
    ctx.fillStyle = gg; ctx.fillRect(cp[0] - r, cp[1] - r, r * 2, r * 2); ctx.restore();
  }
}

function spot(c, x, z) { const pts = []; for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; pts.push([x + Math.cos(a) * 0.15, 0.012, z + Math.sin(a) * 0.15]); } poly3(c, pts, 'rgba(255,255,255,0.92)'); }
function pitchGround(c, noApron) {
  // surrounding apron
  if (!noApron) poly3(c, [[-STAND.ex, 0, -STAND.ez], [STAND.ex, 0, -STAND.ez], [STAND.ex, 0, STAND.ez], [-STAND.ex, 0, STAND.ez]], '#2f6b34');
  const n = 20, w = 2 * PL / n;
  for (let i = 0; i < n; i++) poly3(c, [[-PL + i * w, 0, -PW - 3], [-PL + (i + 1) * w, 0, -PW - 3], [-PL + (i + 1) * w, 0, PW + 3], [-PL + i * w, 0, PW + 3]], i % 2 ? '#3f9a45' : '#47a84d');
  const Lc = 'rgba(255,255,255,0.92)', lw = 0.12;
  const L3 = (a, b) => line3(c, [a[0], 0.01, a[1]], [b[0], 0.01, b[1]], Lc, lw, 1);
  const rect = (x0, z0, x1, z1) => { L3([x0, z0], [x1, z0]); L3([x1, z0], [x1, z1]); L3([x1, z1], [x0, z1]); L3([x0, z1], [x0, z0]); };
  rect(-PL, -PW, PL, PW); L3([0, -PW], [0, PW]);
  const arc = (cx, cz, r, a0, a1, N = 40) => { for (let i = 0; i < N; i++) { const u0 = lerp(a0, a1, i / N), u1 = lerp(a0, a1, (i + 1) / N); L3([cx + Math.cos(u0) * r, cz + Math.sin(u0) * r], [cx + Math.cos(u1) * r, cz + Math.sin(u1) * r]); } };
  arc(0, 0, 9.15, 0, Math.PI * 2, 56);
  for (const sg of [-1, 1]) {
    rect(sg * PL, -20.16, sg * (PL - 16.5), 20.16); rect(sg * PL, -9.16, sg * (PL - 5.5), 9.16);
    const a = Math.acos(5.5 / 9.15);
    if (sg > 0) arc(PL - 11, 0, 9.15, Math.PI - a, Math.PI + a, 16); else arc(-PL + 11, 0, 9.15, -a, a, 16);
    spot(c, sg * (PL - 11), 0);
  }
  spot(c, 0, 0);
}
// floodlight pools on grass (screen-space soft light)
function grassLight(c) {
  ctx.save(); ctx.globalCompositeOperation = 'soft-light';
  for (const [x, z] of [[-30, 0], [30, 0], [0, 0]]) {
    const p = P(c, [x, 0, z]); if (!p) continue;
    const r = c.f * 40 / p[2];
    const g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], r); g.addColorStop(0, 'rgba(255,255,230,0.35)'); g.addColorStop(1, 'rgba(255,255,230,0)');
    ctx.fillStyle = g; ctx.fillRect(p[0] - r, p[1] - r, r * 2, r * 2);
  }
  ctx.restore();
}

function adBoards(c, opt) {
  const words = opt.boards || ['EURO 92', 'SVERIGE'];
  const cols = opt.boardCols || [['#d8202f', '#fff'], ['#123a8a', '#fff'], ['#f5c518', '#141414'], ['#ffffff', '#123a8a']];
  const items = [];
  const BW = 6, BH = 0.9, BO = opt.bo ?? 4, BE = opt.boe ?? BO;
  for (const sg of [-1, 1]) {
    for (let x = -PL; x < PL; x += BW) items.push({ p: [[x, 0, sg * (PW + BO)], [x + BW, 0, sg * (PW + BO)]], i: Math.round((x + PL) / BW) });
    for (let z = -PW; z < PW; z += BW) if (!(opt.gap && z + BW > -opt.gap && z < opt.gap)) items.push({ p: [[sg * (PL + BE), 0, z], [sg * (PL + BE), 0, z + BW]], i: Math.round((z + PW) / BW) + 3 });
  }
  return items.map(it => ({ d: depth(c, [(it.p[0][0] + it.p[1][0]) / 2, 0.5, (it.p[0][2] + it.p[1][2]) / 2]), draw: () => {
    const [a, b] = it.p, [bg, fg] = cols[it.i % cols.length];
    const q = [a, b, [b[0], BH, b[2]], [a[0], BH, a[2]]];
    poly3(c, q, bg, INK, 1.5);
    const pa = P(c, [a[0], BH / 2, a[2]]), pb = P(c, [b[0], BH / 2, b[2]]), pt = P(c, [(a[0] + b[0]) / 2, BH, (a[2] + b[2]) / 2]), pm = P(c, [(a[0] + b[0]) / 2, BH / 2, (a[2] + b[2]) / 2]);
    if (!pa || !pb || !pt || !pm) return;
    const len = Math.hypot(pb[0] - pa[0], pb[1] - pa[1]), hh = Math.abs(pm[1] - pt[1]) * 2;
    if (len < 30 || hh < 6) return;
    ctx.save(); ctx.translate(pm[0], pm[1]); let ang = Math.atan2(pb[1] - pa[1], pb[0] - pa[0]); if (Math.cos(ang) < 0) ang += Math.PI; ctx.rotate(ang);
    ctx.fillStyle = fg; ctx.font = `italic 900 ${hh * 0.62}px Inter`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const w = ctx.measureText(words[it.i % words.length]).width; const sx = Math.min(1, len * 0.85 / w);
    ctx.scale(sx, 1); ctx.fillText(words[it.i % words.length], 0, hh * 0.04); ctx.restore();
  } }));
}

function goal3(c, sg) {
  const x = sg * PL, gw = 3.66, gh = 2.44, dpt = 2.2;
  const items = [];
  const netC = 'rgba(255,255,255,0.45)';
  const back = sg * (PL + dpt);
  items.push({ d: depth(c, [back, 1.2, 0]) + 0.5, draw: () => {
    // net
    for (let z = -gw; z <= gw + 0.01; z += 0.5) { line3(c, [back, 0, z], [back, gh * 0.75, z], netC, 0.02, 1); line3(c, [back, gh * 0.75, z], [x, gh, z], netC, 0.02, 1); }
    for (let y = 0; y <= gh * 0.75 + 0.01; y += 0.45) line3(c, [back, y, -gw], [back, y, gw], netC, 0.02, 1);
    for (let u = 0; u <= 1.001; u += 0.2) line3(c, [lerp(back, x, u), lerp(gh * 0.75, gh, u), -gw], [lerp(back, x, u), lerp(gh * 0.75, gh, u), gw], netC, 0.02, 1);
    for (const z of [-gw, gw]) { for (let u = 0; u <= 1.001; u += 0.2) line3(c, [lerp(back, x, u), 0, z], [lerp(back, x, u), lerp(gh * 0.75, gh, u), z], netC, 0.02, 1); for (let y = 0; y <= gh; y += 0.45) line3(c, [back, Math.min(y, gh * 0.75), z], [x, y, z], netC, 0.02, 1); }
  } });
  items.push({ d: depth(c, [x, 1.2, 0]), draw: () => {
    for (const z of [-gw, gw]) { line3(c, [x, 0, z], [x, gh, z], INK, 0.2, 2); line3(c, [x, 0, z], [x, gh, z], '#ffffff', 0.13, 1.5); }
    line3(c, [x, gh, -gw - 0.06], [x, gh, gw + 0.06], INK, 0.2, 2); line3(c, [x, gh, -gw], [x, gh, gw], '#ffffff', 0.13, 1.5);
  } });
  return items;
}

// whole stadium. returns nothing; extra = array of {d, draw} to be depth-sorted with world items
function stadiumF(c, t, opt = {}, extra = []) {
  nightSkyF(c);
  // masts behind stands first if far
  const mastItems = MASTS.map(m => ({ d: depth(c, [m[0], 30, m[1]]), m }));
  for (const mi of mastItems) if (mi.d > 0) mast(c, mi.m);
  const segs = STAND_SEGS.map(g => ({ g, d: depth(c, [(g.a[0] + g.b[0]) / 2 + g.out[0] * 7, 5, (g.a[1] + g.b[1]) / 2 + g.out[1] * 7]) })).filter(s => s.d > -20);
  segs.sort((a, b) => b.d - a.d);
  for (const s of segs) standSeg(c, s.g, t, opt);
  pitchGround(c);
  grassLight(c);
  const items = [...adBoards(c, opt), ...goal3(c, -1), ...goal3(c, 1), ...extra];
  items.sort((a, b) => b.d - a.d);
  for (const it of items) if (it.d > NEAR) it.draw();
}

// ===== football players =====
const KITS = {
  den: { top: '#d8202f', shorts: '#ffffff', sockCol: '#d8202f', numCol: '#ffffff', shoe: '#141414', stripe: '#ffffff', piping: '#d8202f' },
  ger: { top: '#ffffff', shorts: '#141414', sockCol: '#ffffff', numCol: '#141414', shoe: '#141414', stripe: '#141414', piping: '#ffffff', band: true },
  ned: { top: '#f47a1f', shorts: '#ffffff', sockCol: '#f47a1f', numCol: '#ffffff', shoe: '#141414', stripe: '#ffffff', piping: '#f47a1f' },
  fra: { top: '#1f3f9a', shorts: '#ffffff', sockCol: '#d8202f', numCol: '#ffffff', shoe: '#141414', stripe: '#ffffff', piping: '#1f3f9a' },
  blue90: { top: '#3a76d1', shorts: '#ffffff', sockCol: '#3a76d1', numCol: '#ffffff', shoe: '#141414', stripe: '#ffffff', piping: '#3a76d1' },
  white90: { top: '#f2f2f2', shorts: '#2a8a3e', sockCol: '#f2f2f2', numCol: '#2a8a3e', shoe: '#141414', stripe: '#2a8a3e', piping: '#f2f2f2' },
  gk90: { top: '#2fa35a', shorts: '#141414', sockCol: '#2fa35a', numCol: '#ffffff', shoe: '#141414', stripe: '#141414', piping: '#2fa35a', glove: '#f4f4f4' },
  schm: { top: '#8a93a6', shorts: '#2c3140', sockCol: '#8a93a6', numCol: '#ffffff', shoe: '#141414', stripe: '#2c3140', piping: '#8a93a6', glove: '#f4f4f4' },
  tch: { top: '#d8202f', shorts: '#ffffff', sockCol: '#2a4fa8', numCol: '#ffffff', shoe: '#141414', collar: '#ffffff' },
  frg: { top: '#ffffff', shorts: '#141414', sockCol: '#ffffff', numCol: '#141414', shoe: '#141414', collar: '#141414' },
  boh: { top: '#2a9a4a', shorts: '#ffffff', sockCol: '#2a9a4a', numCol: '#ffffff', shoe: '#141414', collar: '#ffffff' },
  gkboh: { top: '#f2c230', shorts: '#141414', sockCol: '#141414', numCol: '#141414', shoe: '#141414', glove: '#f4f4f4' },
  gkmaier: { top: '#3d4350', shorts: '#141414', sockCol: '#3d4350', numCol: '#ffffff', shoe: '#141414', glove: '#f4f4f4' },
  gktch: { top: '#f2c230', shorts: '#141414', sockCol: '#141414', numCol: '#141414', shoe: '#141414', glove: '#f4f4f4' },
  fra06: { top: '#22397a', shorts: '#ffffff', sockCol: '#d8202f', numCol: '#ffffff', shoe: '#141414', collar: '#ffffff' },
  ita: { top: '#2a6fd1', shorts: '#ffffff', sockCol: '#2a6fd1', numCol: '#ffffff', shoe: '#141414', collar: '#ffffff' },
  gkita: { top: '#141414', shorts: '#141414', sockCol: '#141414', numCol: '#ffffff', shoe: '#141414', glove: '#f4f4f4' },
  gkeng: { top: '#f2c230', shorts: '#f2c230', sockCol: '#f2c230', numCol: '#141414', shoe: '#141414', glove: '#f4f4f4' },
  ref: { top: '#141414', shorts: '#141414', sockCol: '#141414', numCol: '#fff', shoe: '#141414', stripe: '#ffffff', piping: '#141414' },
};
function kit(id, extra = {}) { return Object.assign({ hair: 'flat', hairCol: '#4a3220', text: '', sock: false, groundY: 0 }, KITS[id], extra); }
function player(c, p, pose, look, scl = 1) { // p = ground position [x,z]
  return manAt(c, [p[0], 0.74 * scl, p[1]], pose, Object.assign({ groundY: 0 }, look), scl);
}
// screen-space ball
function ballAt(x, y, r, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.fillStyle = '#fff'; ctx.strokeStyle = INK; ctx.lineWidth = Math.max(1.5, r * 0.14);
  ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill();
  ctx.save(); ctx.clip();
  ctx.fillStyle = INK;
  const pent = (cx, cy, rr) => { ctx.beginPath(); for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / 5; ctx.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } ctx.closePath(); ctx.fill(); };
  pent(0, 0, r * 0.36);
  for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / 5; pent(Math.cos(a) * r * 0.95, Math.sin(a) * r * 0.95, r * 0.3); }
  ctx.strokeStyle = 'rgba(0,0,0,0.5)'; ctx.lineWidth = Math.max(1, r * 0.06);
  for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / 5 + Math.PI / 5; ctx.beginPath(); ctx.moveTo(Math.cos(a) * r * 0.36, Math.sin(a) * r * 0.36); ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); ctx.stroke(); }
  const g = ctx.createRadialGradient(-r * 0.4, -r * 0.4, r * 0.1, 0, 0, r); g.addColorStop(0, 'rgba(255,255,255,0.5)'); g.addColorStop(0.6, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(40,50,80,0.35)');
  ctx.fillStyle = g; ctx.fillRect(-r, -r, 2 * r, 2 * r);
  ctx.restore();
  ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.stroke();
  ctx.restore();
}
function ball3(c, p, rot = 0) { // p = [x,y,z] centre
  const q = P(c, p); if (!q) return null; const r = c.f * 0.17 / q[2];
  const g = P(c, [p[0], 0, p[2]]);
  if (g) { const a = clamp(1 - p[1] / 4, 0.2, 1); ctx.fillStyle = `rgba(0,0,0,${0.3 * a})`; ctx.beginPath(); ctx.ellipse(g[0], g[1], r * 1.2, r * 0.35, 0, 0, 7); ctx.fill(); }
  ballAt(q[0], q[1], Math.max(3, r), rot); return q;
}

// poses (side view, facing right; dir -1 to face left)
const F_STAND = { tor: -88, head: 0, fx: 0.4, lL1: 96, lL2: 92, lR1: 84, lR2: 88, aL1: 104, aL2: 96, aR1: 76, aR2: 84 };
const F_PASS_BACK = { tor: -84, head: 6, fx: 0.5, lL1: 94, lL2: 94, lR1: 60, lR2: 70, aL1: 140, aL2: 150, aR1: 30, aR2: 40 }; // kick with near leg forward
const F_KICK_WIND = { tor: -80, head: 8, fx: 0.6, lL1: 96, lL2: 92, lR1: 130, lR2: 175, aL1: 40, aL2: 30, aR1: 150, aR2: 160 };
const F_GK_READY = { tor: -80, head: 4, fx: 0.6, lL1: 104, lL2: 80, lR1: 76, lR2: 100, aL1: 60, aL2: 20, aR1: 50, aR2: 10 };
const F_GK_HOLD = { tor: -88, head: 0, fx: 0.6, lL1: 96, lL2: 92, lR1: 84, lR2: 88, aL1: 60, aL2: -20, aR1: 50, aR2: -30 };
const F_ARMS_UP = { tor: -90, head: -6, fx: 0, lL1: 100, lL2: 92, lR1: 80, lR2: 88, aL1: -120, aL2: -110, aR1: -60, aR2: -70 };
const F_ANGRY = { tor: -86, head: 6, fx: 0.5, lL1: 98, lL2: 92, lR1: 82, lR2: 88, aL1: 20, aL2: -40, aR1: -10, aR2: -60 };
const F_GK_PICK = { tor: -45, head: -20, fx: 0.7, lL1: 70, lL2: 120, lR1: 60, lR2: 110, aL1: 75, aL2: 60, aR1: 70, aR2: 50 };
// hand-ish point for a side sprite holding a ball at chest (sprite px from hip, facing right)
const HOLD_PT = [58, -66];

// ===== Panenka penalty shots =====
const buf = document.createElement('canvas'); buf.width = W; buf.height = H; const bctx = buf.getContext('2d');
function blurAll(px, dim = 0) { bctx.filter = `blur(${px}px)`; bctx.clearRect(0, 0, W, H); bctx.drawImage(cv, 0, 0); bctx.filter = 'none'; ctx.drawImage(buf, 0, 0); if (dim) { ctx.fillStyle = `rgba(8,14,40,${dim})`; ctx.fillRect(0, 0, W, H); } }
const T = { s2: 4.95, s3: 7.35, s4: 10.35, s5: 12.05, s6: 14.85, s7: 17.4, s8: 19.7, s9: 20.95, s10: 22.95, s11: 24.45, s12: 27.2, s13: 29.5, s14: 31.7, s15: 33.4, end: 37.4 };
const SPOT = 41.5, GL = PL; // penalty spot x, goal line x
function flagBox(x, y, w, id, rot = 0, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot * D2R); ctx.scale(w / 150, w / 150); ctx.fillStyle = INK; rrect(-81, -56, 162, 112, 10); ctx.fill(); ctx.translate(-75, -50); ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 150, 100); ctx.clip(); flagArt(id); ctx.restore(); ctx.restore(); }
function stamp(x, y, text, k, col = '#e23b2e', rot = -12, size = 64) {
  if (k <= 0) return; const s = 1 + 1.2 * (1 - eOut(k)); ctx.save(); ctx.globalAlpha = clamp(k * 2); ctx.translate(x, y); ctx.rotate(rot * D2R); ctx.scale(s, s);
  ctx.font = `italic 900 ${size}px Inter`; const w = ctx.measureText(text).width + 40, h = size * 1.3;
  ctx.fillStyle = 'rgba(255,255,255,0.88)'; rrect(-w / 2, -h / 2, w, h, 12); ctx.fill();
  ctx.strokeStyle = col; ctx.lineWidth = 9; rrect(-w / 2, -h / 2, w, h, 12); ctx.stroke();
  ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 4); ctx.restore();
}
// name label with a pointer
function nameTag(x, y, text, k, bg = '#ffffff', fg = INK, size = 40) {
  if (k <= 0) return; const s = eBack(k); ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.font = `italic 900 ${size}px Inter`; const w = ctx.measureText(text).width + size * 0.9, h = size * 1.4;
  ctx.fillStyle = bg; ctx.strokeStyle = INK; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(-14, -2); ctx.lineTo(0, 22); ctx.lineTo(14, -2); ctx.closePath(); ctx.fill(); ctx.stroke();
  rrect(-w / 2, -h, w, h, h * 0.3); ctx.fill(); ctx.stroke();
  ctx.fillStyle = bg; ctx.fillRect(-11, -6, 22, 8);
  ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, -h / 2 + 2); ctx.restore();
}
const PCAM = (u, side) => lookCam(lerp(30.4, 31.2, u), 4.5, side * 1.3, 50, 1.0, 0, 1750, H * 0.33);
const scr = (c, p) => P(c, p) || [0, 0, 1];

// ---------- daytime training ground (Bohemians, Prague) ----------
const TREES = (() => { const R = rng(41), a = []; for (let i = 0; i < 70; i++) { const side = i % 4; const u = R(); let x, z; if (side === 0) { x = 64 + R() * 10; z = (u < 0.5 ? -1 : 1) * (38 + R() * 14); } else if (side === 1) { x = -64 - R() * 10; z = lerp(-50, 50, u); } else { x = lerp(-70, 70, u); z = (side === 2 ? 1 : -1) * (46 + R() * 8); } a.push({ x, z, h: 7 + R() * 6, r: 3 + R() * 2.5, k: R() }); } return a; })();
const SKYLINE = (() => { // Prague silhouette far behind the +x end: [z, height] pairs; spires marked
  const R = rng(77), pts = []; let z = -420;
  while (z < 420) { const w = 6 + R() * 12; const h = 9 + R() * 14 + (Math.abs(z + 30) < 120 ? 8 : 0); pts.push([z, h]); pts.push([z + w, h]); z += w; }
  return pts;
})();
function daySky(c, sunset = 0) {
  const hz = P(c, [c.x + 1000 * c.sy, c.y, c.z + 1000 * c.cy]); const hy = hz ? hz[1] : H * 0.5;
  const g = ctx.createLinearGradient(0, hy - 1500, 0, hy);
  const top = mixC('#3d8fd8', '#4a3c8c', sunset), mid = mixC('#7fc0ee', '#e2708a', sunset), bot = mixC('#d6efff', '#ffc27a', sunset);
  g.addColorStop(0, top); g.addColorStop(0.6, mid); g.addColorStop(1, bot);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  if (sunset > 0) { const sp = P(c, [c.x + 900, c.y + 60, c.z + 260]); if (sp) { const gg = ctx.createRadialGradient(sp[0], sp[1], 0, sp[0], sp[1], 420); gg.addColorStop(0, `rgba(255,240,190,${0.9 * sunset})`); gg.addColorStop(0.15, `rgba(255,210,140,${0.5 * sunset})`); gg.addColorStop(1, 'rgba(255,200,140,0)'); ctx.fillStyle = gg; ctx.fillRect(0, 0, W, H); } }
  // clouds
  const R = rng(9);
  for (let i = 0; i < 9; i++) { const a = -1.2 + R() * 2.4, el = 0.12 + R() * 0.35; const p = P(c, [c.x + Math.cos(a) * 800, c.y + 800 * Math.sin(el), c.z + Math.sin(a) * 800]); if (!p) continue; const s = 50 + R() * 50;
    ctx.fillStyle = sunset > 0 ? `rgba(255,${220 - 40 * sunset | 0},${220 - 60 * sunset | 0},0.85)` : 'rgba(255,255,255,0.9)';
    ctx.beginPath(); ctx.ellipse(p[0], p[1], s * 1.8, s * 0.55, 0, 0, 7); ctx.ellipse(p[0] - s * 0.7, p[1] - s * 0.25, s * 0.8, s * 0.55, 0, 0, 7); ctx.ellipse(p[0] + s * 0.5, p[1] - s * 0.4, s, s * 0.7, 0, 0, 7); ctx.fill(); }
  return hy;
}
function mixC(a, b, u) { const pa = [1, 3, 5].map(i => parseInt(a.slice(i, i + 2), 16)), pb = [1, 3, 5].map(i => parseInt(b.slice(i, i + 2), 16)); return `rgb(${pa.map((v, i) => Math.round(lerp(v, pb[i], u))).join(',')})`; }
function pragueSkyline(c, sunset) {
  const X = 300, col = sunset ? '#8a6f9e' : '#bccbdc', col2 = sunset ? '#6e5a86' : '#a5b8cd';
  const pts = SKYLINE.map(([z, h]) => [X, h, z]);
  poly3(c, [[X, -5, -420], ...pts, [X, -5, 420]], col);
  // castle + cathedral spires (Hradčany) slightly left of centre
  const cz = -30, B = (x0, x1, h) => poly3(c, [[X - 2, 0, cz + x0], [X - 2, h, cz + x0], [X - 2, h, cz + x1], [X - 2, 0, cz + x1]], col2);
  B(-90, 70, 30); B(-20, 10, 52);
  for (const [z, h, w] of [[-14, 96, 5], [4, 96, 5], [40, 80, 4], [-60, 62, 3.5]]) poly3(c, [[X - 3, 40, cz + z - w], [X - 3, h, cz + z], [X - 3, 40, cz + z + w]], col2);
  poly3(c, [[X - 3, 50, cz + 55], [X - 3, 74, cz + 60], [X - 3, 50, cz + 65]], col2);
  // distant hill
  poly3(c, [[X + 20, -5, -500], [X + 20, 14, -300], [X + 20, 24, -60], [X + 20, 12, 200], [X + 20, -5, 500]], sunset ? '#9a7aa8' : '#b4c8da');
}
function tree(c, tr) {
  const b = P(c, [tr.x, 0, tr.z]), top = P(c, [tr.x, tr.h, tr.z]); if (!b || !top) return;
  const r = c.f * tr.r / top[2];
  ctx.strokeStyle = '#5a3d24'; ctx.lineWidth = Math.max(2, c.f * 0.5 / b[2]); ctx.beginPath(); ctx.moveTo(b[0], b[1]); ctx.lineTo(top[0], top[1]); ctx.stroke();
  ctx.fillStyle = tr.k < 0.5 ? '#2f7a3a' : '#3a8a45'; ctx.strokeStyle = INK; ctx.lineWidth = Math.max(1.5, r * 0.06);
  ctx.beginPath(); ctx.arc(top[0], top[1], r, 0, 7); ctx.arc(top[0] - r * 0.6, top[1] + r * 0.35, r * 0.75, 0, 7); ctx.arc(top[0] + r * 0.6, top[1] + r * 0.3, r * 0.8, 0, 7); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.beginPath(); ctx.arc(top[0] - r * 0.25, top[1] - r * 0.3, r * 0.45, 0, 7); ctx.fill();
}
function trainingF(c, t, opt = {}, extra = []) {
  const sunset = opt.sunset || 0;
  daySky(c, sunset);
  pragueSkyline(c, sunset);
  const hz = P(c, [c.x + 1000 * c.sy, 0, c.z + 1000 * c.cy]); const hy = hz ? hz[1] : H * 0.5;
  ctx.fillStyle = sunset ? '#3c6a3a' : '#4f9a48'; ctx.fillRect(0, hy - 2, W, H);
  const trs = TREES.map(tr => ({ tr, d: depth(c, [tr.x, 4, tr.z]) })).filter(o => o.d > 1).sort((a, b) => b.d - a.d);
  for (const o of trs) tree(c, o.tr);
  pitchGround(c);
  // fence
  for (const [a, b] of [[[-58, -40], [58, -40]], [[58, -40], [58, 40]], [[58, 40], [-58, 40]], [[-58, 40], [-58, -40]]]) {
    const n = 12; for (let i = 0; i < n; i++) { const p0 = [lerp(a[0], b[0], i / n), lerp(a[1], b[1], i / n)], p1 = [lerp(a[0], b[0], (i + 1) / n), lerp(a[1], b[1], (i + 1) / n)];
      const mid = [(p0[0] + p1[0]) / 2, 0.6, (p0[1] + p1[1]) / 2]; if (depth(c, mid) < 1) continue;
      poly3(c, [[p0[0], 0, p0[1]], [p1[0], 0, p1[1]], [p1[0], 1.1, p1[1]], [p0[0], 1.1, p0[1]]], 'rgba(40,70,50,0.55)', INK, 1.2); }
  }
  if (sunset) { ctx.fillStyle = `rgba(255,140,60,${0.12 * sunset})`; ctx.fillRect(0, 0, W, H); }
  const items = [...goal3(c, 1), ...extra];
  items.sort((a, b) => b.d - a.d);
  for (const it of items) if (it.d > NEAR) it.draw();
}

// ---------- characters in the world ----------
function fig(c, p, pose, look, scl = 1, shadow = 0.25) { // p = [x, y_hip_extra, z] ; hip at 0.74*scl + p[1]
  return { d: depth(c, [p[0], 1, p[2]]), draw: () => {
    const q = P(c, [p[0], 0.74 * scl + p[1], p[2]]); if (!q) return; const sc = c.f / q[2] * MPX * scl;
    const g = P(c, [p[0], 0, p[2]]); if (g && shadow) { const a = clamp(1 - p[1] / 2.5, 0.3, 1); ctx.fillStyle = `rgba(0,0,0,${shadow * a})`; ctx.beginPath(); ctx.ellipse(g[0], g[1], 70 * sc * (1.3 - 0.3 * a), 16 * sc, 0, 0, 7); ctx.fill(); }
    drawMan(q[0], q[1], sc, pose, look);
  } };
}
const PANENKA = { hair: 'flat', hairCol: '#2b1d12', mus: true };
const HRUSKA = { hair: 'curly', hairCol: '#5a3a1e' };
const MAIER = { hair: 'flat', hairCol: '#3a2a1a' };
const HOENESS = { hair: 'flat', hairCol: '#e6c56a' };
const ZIDANE = { hair: 'none' };
const PIRLO = { hair: 'long', beard: true, hairCol: '#3b2a1c' };
const F_GK_DIVE = { tor: -90, head: 0, fx: 0, lL1: 105, lL2: 95, lR1: 75, lR2: 85, aL1: -165, aL2: -170, aR1: -15, aR2: -10 };
const F_GK_SET = { tor: -90, head: 0, fx: 0, lL1: 112, lL2: 82, lR1: 68, lR2: 98, aL1: 150, aL2: 120, aR1: 30, aR2: 60 };
const F_LIE = { tor: -90, head: 0, fx: 0, lL1: 100, lL2: 95, lR1: 80, lR2: 85, aL1: 160, aL2: 150, aR1: 20, aR2: 30 };
const F_JUMP = { tor: -90, head: -8, fx: 0, lL1: 112, lL2: 70, lR1: 68, lR2: 110, aL1: -130, aL2: -115, aR1: -50, aR2: -65 };
const F_ARMS = { tor: -90, head: -4, fx: 0, lL1: 100, lL2: 92, lR1: 80, lR2: 88, aL1: -140, aL2: -125, aR1: -40, aR2: -55 };
const F_SAD = { tor: -86, head: 14, fx: 0, lL1: 96, lL2: 92, lR1: 84, lR2: 88, aL1: 100, aL2: 94, aR1: 80, aR2: 86 };
const F_HANDS_HEAD = { tor: -90, head: 4, fx: 0, lL1: 98, lL2: 92, lR1: 82, lR2: 88, aL1: -150, aL2: 20, aR1: -30, aR2: 160 };
// keeper (front view) with dive. dir: screen side +1 right / -1 left
function keeperF(c, t, cfg) {
  const x = cfg.x ?? 52.1, dv = cfg.diveT != null ? ease(seg(t, cfg.diveT, cfg.diveT + (cfg.diveDur || 0.42))) : 0;
  // which world z is screen-right?
  const a = P(c, [x, 1, 1]), b = P(c, [x, 1, -1]); const zr = a && b && a[0] > b[0] ? 1 : -1;
  const z = (cfg.z || 0) + (cfg.dir || 0) * zr * 2.3 * dv;
  const y = Math.sin(Math.min(1, dv * 1.1) * Math.PI) * 0.55 - dv * 0.2;
  const pose = dv > 0 ? mixPose(F_GK_SET, F_GK_DIVE, Math.min(1, dv * 2)) : (cfg.pose || F_GK_SET);
  const look = Object.assign(kit(cfg.kit || 'gkmaier'), cfg.look || {}, { front: true, expr: (cfg.expr && cfg.expr(t)) || 'focus', rot: 76 * dv * (cfg.dir || 0) });
  if (cfg.gaze) look.gaze = cfg.gaze(t);
  return Object.assign(fig(c, [x, y, z], pose, look, 1.05, 0.3), { pos: [x, y, z], dv });
}
// penalty taker. view: 'back' (camera behind) uses front-facing run cycle drawn from behind
function takerF(c, t, cfg) {
  const { run0, kickT } = cfg, x0 = cfg.x0 ?? SPOT - 2.2, z0 = cfg.z0 ?? -0.7;
  const ku = seg(t, run0, kickT - 0.05);
  const x = t < run0 ? x0 : lerp(x0, SPOT - 0.55, ease(ku) * 0.3 + ku * 0.7), z = lerp(z0, -0.35, ku);
  let pose;
  if (t < run0) pose = cfg.idle || F_STAND;
  else if (t < kickT - 0.12) pose = runFront((t - run0) * (cfg.cad || 13));
  else { const k = seg(t, kickT - 0.12, kickT + 0.12); const soft = cfg.soft ? 0.55 : 1;
    pose = Object.assign({}, runFront(0), { tor: -90 + 4 * k, lR1: lerp(100, lerp(100, 30, soft), k), lR2: lerp(130, lerp(120, 40, soft), k), lL1: 92, lL2: 92, aL1: 140, aL2: 150, aR1: 40, aR2: 30 }); }
  const look = Object.assign(kit(cfg.kit), cfg.look || {}, { back: true, front: true });
  return fig(c, [x, 0, z], pose, look, 1, 0.28);
}
// ball paths
function chipPath(k, apex = 2.2, endX = 53.6, z1 = 0) { const x = lerp(SPOT, endX, k); const y = 0.17 + 4 * apex * k * (1 - k) * 0.92 + k * 0.5; return [x, y, lerp(0, z1, k)]; }
function trail(c, path, k, n = 22) { // dotted trajectory up to k
  for (let i = 1; i < n; i++) { const u = i / n; if (u > k - 0.03) break; const q = P(c, path(u)); if (!q) continue; const r = Math.max(2.5, c.f * 0.05 / q[2]); ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(q[0], q[1], r, 0, 7); ctx.fill(); ctx.stroke(); }
}
function ballItem(c, p, rot) { return { d: depth(c, p) - 0.15, draw: () => ball3(c, p, rot) }; }
// penalty tracker (top) : marks = array of 'o' (scored) / 'x' (missed) / '?' / '' per team
function tracker(x, y, k, teams) {
  if (k <= 0) return; const s = eBack(k); ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; rrect(-300 + 8, -92 + 10, 600, 184, 24); ctx.fill();
  ctx.fillStyle = '#10183a'; ctx.strokeStyle = INK; ctx.lineWidth = 7; rrect(-300, -92, 600, 184, 24); ctx.fill(); ctx.stroke();
  teams.forEach((tm, r) => {
    const yy = -44 + r * 88; flagBox(-240, yy, 56, tm.flag); ctx.fillStyle = '#fff'; ctx.font = 'italic 900 34px Inter'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(tm.name, -200, yy + 2);
    for (let i = 0; i < 5; i++) { const cx = -40 + i * 68, m = tm.marks[i] || ''; ctx.lineWidth = 5; ctx.strokeStyle = INK;
      ctx.fillStyle = m === 'o' ? '#36c46b' : m === 'x' ? '#e23b2e' : m === '?' ? '#ffd23f' : '#2a3560'; ctx.beginPath(); ctx.arc(cx, yy, 25, 0, 7); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath();
      if (m === 'o') { ctx.moveTo(cx - 11, yy); ctx.lineTo(cx - 3, yy + 9); ctx.lineTo(cx + 12, yy - 9); }
      if (m === 'x') { ctx.moveTo(cx - 9, yy - 9); ctx.lineTo(cx + 9, yy + 9); ctx.moveTo(cx + 9, yy - 9); ctx.lineTo(cx - 9, yy + 9); }
      ctx.stroke(); if (m === '?') { ctx.fillStyle = INK; ctx.font = '900 32px Inter'; ctx.textAlign = 'center'; ctx.fillText('?', cx, yy + 2); } }
  });
  ctx.restore();
}
const marks = (n, t, t0, dt) => { const a = []; for (let i = 0; i < n; i++) a.push(t >= t0 + i * dt ? 'o' : ''); return a; };
// 2D props
function beer(x, y, s, foam = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
  ctx.fillStyle = '#f2b632'; ctx.strokeStyle = INK; ctx.lineWidth = 6; rrect(-30, -40, 60, 80, 10); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(32, 0, 18, -1.3, 1.3); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(-20, -30, 8, 60);
  if (foam) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(-18, -42, 14, 0, 7); ctx.arc(0, -46, 16, 0, 7); ctx.arc(18, -42, 14, 0, 7); ctx.fill(); ctx.lineWidth = 5; ctx.stroke(); ctx.fill(); }
  ctx.restore(); }
function choc(x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.fillStyle = '#6b3a1f'; ctx.strokeStyle = INK; ctx.lineWidth = 6; rrect(-46, -26, 92, 52, 6); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#4e2914'; ctx.lineWidth = 3; for (const x of [-15, 15]) { ctx.beginPath(); ctx.moveTo(x, -24); ctx.lineTo(x, 24); ctx.stroke(); } ctx.beginPath(); ctx.moveTo(-44, 0); ctx.lineTo(44, 0); ctx.stroke();
  ctx.fillStyle = '#d8312a'; ctx.strokeStyle = INK; ctx.lineWidth = 5; rrect(-48, -28, 40, 56, 5); ctx.fill(); ctx.stroke();
  ctx.restore(); }
function bulb(x, y, k, t) { if (k <= 0) return; const s = eBack(k); ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const g = ctx.createRadialGradient(0, 0, 10, 0, 0, 150); g.addColorStop(0, 'rgba(255,240,150,0.8)'); g.addColorStop(1, 'rgba(255,240,150,0)'); ctx.fillStyle = g; ctx.fillRect(-150, -150, 300, 300);
  ctx.strokeStyle = '#ffd23f'; ctx.lineWidth = 9; ctx.lineCap = 'round'; for (let i = 0; i < 8; i++) { const a = -Math.PI / 2 + (i - 3.5) * 0.42, r0 = 82 + 6 * Math.sin(t * 12 + i); ctx.beginPath(); ctx.moveTo(Math.cos(a) * r0, Math.sin(a) * r0); ctx.lineTo(Math.cos(a) * (r0 + 30), Math.sin(a) * (r0 + 30)); ctx.stroke(); }
  ctx.fillStyle = '#fff2a8'; ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(0, -10, 50, Math.PI * 0.8, Math.PI * 2.2); ctx.lineTo(20, 50); ctx.lineTo(-20, 50); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#9aa3b5'; rrect(-24, 48, 48, 30, 6); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#e0a020'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-12, 30); ctx.lineTo(-6, 0); ctx.lineTo(0, 14); ctx.lineTo(6, 0); ctx.lineTo(12, 30); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.beginPath(); ctx.ellipse(-22, -28, 9, 16, 0.5, 0, 7); ctx.fill(); ctx.restore(); }

// ---------- S1: Prague, the 1970s – training ground ----------
function shot1(t) {
  const u = ease(seg(t, 0, T.s2));
  const c = lookCam(lerp(37.7, 38.1, u), 1.35, lerp(-4.1, -3.8, u), 45.6, 1.4, 1.3, 1000, H * 0.42);
  const ex = [];
  ex.push(fig(c, [SPOT - 0.55, 0, -0.1], t > 2.0 ? mixPose(F_STAND, { tor: -88, head: -6, fx: 0.5, lL1: 96, lL2: 92, lR1: 70, lR2: 82, aL1: 110, aL2: 100, aR1: 60, aR2: 70 }, 0.5 + 0.5 * Math.sin(t * 3)) : F_STAND, Object.assign(kit('boh'), PANENKA, { dir: 1, expr: 'smile' }), 1));
  ex.push(ballItem(c, [SPOT, 0.17, 0], 0));
  ex.push(keeperF(c, t, { kit: 'gkboh', look: HRUSKA, expr: () => 'smug' }));
  trainingF(c, t, {}, ex);
  tag(540, 230, 'PRAGUE, 1970s', seg(t, 0.2, 0.45), '#ffffff', INK, 70, -4);
  const qp = P(c, [SPOT - 0.55, 2.35, -0.1]), qk = P(c, [52.1, 2.45, 0]);
  if (qp) nameTag(qp[0], qp[1], 'PANENKA', seg(t, 2.1, 2.3), '#ffd23f');
  if (qk) nameTag(qk[0], qk[1], 'HRUŠKA (GK)', seg(t, 3.9, 4.1), '#ffffff', INK, 34);
}
// ---------- S2: penalties against his own keeper – SAVED ----------
function shot2(t) {
  const t0 = T.s2, run0 = 5.25, kickT = 5.85, saveT = 6.18;
  const u = ease(seg(t, t0, T.s3));
  const c = PCAM(u, -1);
  const ex = [];
  const gk = keeperF(c, t, { kit: 'gkboh', look: HRUSKA, dir: 1, diveT: kickT - 0.02, diveDur: 0.33, expr: t => t > saveT + 0.1 ? 'joy' : 'focus' });
  ex.push(gk);
  let bp;
  if (t < kickT) bp = [SPOT, 0.17, 0];
  else if (t < saveT) { const k = seg(t, kickT, saveT); bp = [lerp(SPOT, gk.pos[0] - 0.3, k), lerp(0.17, gk.pos[1] + 1.1, k), lerp(0, gk.pos[2] * 1.05, k)]; }
  else bp = [gk.pos[0] - 0.3, gk.pos[1] + 1.1, gk.pos[2] * 1.05];
  ex.push(ballItem(c, bp, t * 9));
  ex.push(takerF(c, t, { run0, kickT, kit: 'boh', look: PANENKA }));
  trainingF(c, t, {}, ex);
  tag(540, 230, 'SAVED!', seg(t, saveT + 0.02, saveT + 0.2), '#ffd23f', INK, 96, -4);
}
// ---------- S3: the bet – beer & chocolate, and Panenka keeps losing ----------
function shot3(t) {
  const t0 = T.s3, u = ease(seg(t, t0, T.s4));
  const c = lookCam(lerp(44.6, 44.9, u), 1.25, -4.9, 46.6, 1.05, 0.6, 1100, H * 0.5);
  const ex = [];
  const lose = t > 8.8;
  ex.push(fig(c, [45.6, 0, 0.6], lose ? { tor: -88, head: -4, fx: 0.3, lL1: 100, lL2: 92, lR1: 80, lR2: 88, aL1: 120, aL2: 100, aR1: -40, aR2: -70 } : F_STAND,
    Object.assign(kit('gkboh'), HRUSKA, { front: true, expr: lose ? 'joy' : 'smug', holdItem: lose ? (h => beer(h[0] + 4, h[1] - 30, 0.75)) : null }), 1));
  ex.push(fig(c, [47.6, 0, 0.6], lose ? F_SAD : { tor: -90, head: 0, fx: -0.2, lL1: 98, lL2: 92, lR1: 82, lR2: 88, aL1: 105, aL2: 96, aR1: 120, aR2: 170 },
    Object.assign(kit('boh'), PANENKA, { front: true, expr: lose ? 'sad' : 'focus', holdItem: lose ? (h => choc(h[0] - 6, h[1] + 4, 0.55, 0.3)) : null }), 1));
  trainingF(c, t, {}, ex);
  // bet card
  const k = seg(t, 7.45, 7.7); if (k > 0) { const s = eBack(k); ctx.save(); ctx.translate(540, 330); ctx.rotate(-3 * D2R); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; rrect(-330 + 10, -150 + 12, 660, 300, 30); ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.strokeStyle = INK; ctx.lineWidth = 8; rrect(-330, -150, 660, 300, 30); ctx.fill(); ctx.stroke();
    ctx.fillStyle = INK; ctx.font = 'italic 900 56px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('THE BET', 0, -95);
    beer(-150, 30, 1.25 * eBack(seg(t, 7.8, 8.0)) || 0.001); ctx.font = 'italic 900 70px Inter'; ctx.fillText('+', 0, 30); choc(150, 30, 1.2 * eBack(seg(t, 8.2, 8.4)) || 0.001, -0.15);
    ctx.restore(); }
  // tally board
  const k2 = seg(t, 8.8, 9.0);
  if (k2 > 0) { const s = eBack(k2); ctx.save(); ctx.translate(540, 640); ctx.rotate(2 * D2R); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; rrect(-360 + 10, -60 + 12, 720, 120, 24); ctx.fill();
    ctx.fillStyle = '#1d4a2a'; ctx.strokeStyle = INK; ctx.lineWidth = 7; rrect(-360, -60, 720, 120, 24); ctx.fill(); ctx.stroke();
    ctx.font = 'italic 900 40px Inter'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillStyle = '#fff'; ctx.fillText('HRUŠKA', -330, -22); ctx.fillText('PANENKA', -330, 26);
    const n = Math.floor(clamp((t - 9.0) / 1.1) * 13);
    ctx.strokeStyle = '#ffd23f'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    for (let i = 0; i < n; i++) { const g = Math.floor(i / 5), j = i % 5, x = -100 + g * 95 + j * 15; if (j === 4) { ctx.beginPath(); ctx.moveTo(x - 66, -8); ctx.lineTo(x + 4, -38); ctx.stroke(); } else { ctx.beginPath(); ctx.moveTo(x, -40); ctx.lineTo(x, -6); ctx.stroke(); } }
    ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-100, 10); ctx.lineTo(-100, 44); ctx.stroke();
    ctx.restore(); }
}
// ---------- S4: so he tried something crazy (sunset, light bulb) ----------
function shot4(t) {
  const t0 = T.s4, u = ease(seg(t, t0, T.s5));
  const c = lookCam(lerp(36, 36.6, u), 1.0, -3.2, 48, 2.8, 0, 900, H * 0.5);
  trainingF(c, t, { sunset: 1 }, []);
  blurAll(5, 0.05);
  const idea = t > 11.05;
  const s = lerp(2.05, 2.2, u);
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.beginPath(); ctx.ellipse(540, 1215, 150, 26, 0, 0, 7); ctx.fill();
  drawMan(540, 1215 - 0.74 / MPX * s * 0.97, s, idea ? { tor: -90, head: -6, fx: 0.2, lL1: 98, lL2: 92, lR1: 82, lR2: 88, aL1: 120, aL2: 100, aR1: -60, aR2: -100 } : { tor: -90, head: 8, fx: 0.3, lL1: 98, lL2: 92, lR1: 82, lR2: 88, aL1: 115, aL2: 96, aR1: 20, aR2: -120 },
    Object.assign(kit('boh'), PANENKA, { front: true, expr: idea ? 'smug' : 'think', gaze: idea ? [0.2, -0.1] : [0.55, -0.6] }));
  bulb(800, 330, seg(t, 11.05, 11.3), t);
  tag(330, 300, 'CRAZY IDEA', seg(t, 11.15, 11.4), '#ffd23f', INK, 60, -6);
  if (!idea) { ctx.fillStyle = '#fff'; ctx.strokeStyle = INK; ctx.lineWidth = 6; for (const [x, y, r] of [[720, 420, 16], [770, 360, 24], [840, 280, 44]]) { const k = seg(t, 10.45 + (x - 720) / 300, 10.6 + (x - 720) / 300); if (k <= 0) continue; ctx.beginPath(); ctx.arc(x, y, r * eBack(k), 0, 7); ctx.fill(); ctx.stroke(); } const k = seg(t, 10.8, 10.95); if (k > 0) { ctx.fillStyle = INK; ctx.font = '900 54px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('?', 840, 284); } }
}
// ---------- S5: the trick – wait for the dive, chip it down the middle ----------
function shot5(t) {
  const t0 = T.s5, run0 = 12.15, kickT = 13.05, diveT = 12.78, endT = 14.35;
  const u = ease(seg(t, t0, T.s6));
  const c = PCAM(u, -1);
  const ex = [];
  const gk = keeperF(c, t, { kit: 'gkboh', look: HRUSKA, dir: -1, diveT, diveDur: 0.45, expr: t => t > kickT + 0.2 ? 'shock' : 'focus', gaze: t => t > kickT + 0.3 ? [0.4, -0.7] : [0, 0] });
  ex.push(gk);
  const path = k => chipPath(k, 2.0, 53.5);
  const k = seg(t, kickT, endT); const bp = t < kickT ? [SPOT, 0.17, 0] : path(k);
  ex.push(ballItem(c, bp, t * 3));
  ex.push(takerF(c, t, { run0, kickT, kit: 'boh', look: PANENKA, soft: true }));
  trainingF(c, t, {}, ex);
  if (t > kickT) trail(c, path, k);
  tag(300, 250, '1. WAIT…', seg(t, 12.3, 12.5), '#ffffff', INK, 62, -5);
  tag(800, 290, '2. CHIP IT!', seg(t, 13.1, 13.3), '#ffd23f', INK, 62, 4);
  const qa = P(c, [GL, 1.2, 0]); if (qa && t > diveT + 0.25) arrow(qa[0] + 190, qa[1] - 190, qa[0] + 35, qa[1] - 35, seg(t, diveT + 0.25, diveT + 0.5), '#e23b2e', 12, -0.2);
}
// ---------- Belgrade 1976 final ----------
const BEL = { crowd: 'final', boards: ['EURO 76', 'BEOGRAD'], flags: ['tch', 'frg'] };
function shot6(t) {
  const t0 = T.s6, u = ease(seg(t, t0, T.s7));
  const c = lookCam(lerp(-40, -33, u), lerp(19, 16, u), lerp(-34, -29, u), lerp(2, 6, u), 0, 6, 950, H * 0.56);
  stadiumF(c, t, BEL, []);
  tag(540, 240, 'EURO ’76 FINAL', seg(t, t0 + 0.1, t0 + 0.3), '#ffd23f', INK, 84, -4);
  const k = seg(t, 15.75, 15.95); if (k > 0) { tag(600, 400, 'BELGRADE', k, '#ffffff', INK, 54, 3); flagBox(345, 398, 84, 'yug', 3, k); }
  tag(540, 1600, '20 JUNE 1976', seg(t, 16.0, 16.2), '#ffffff', INK, 52, -3);
}
function shot7(t) {
  const t0 = T.s7, u = ease(seg(t, t0, T.s8));
  const c = lookCam(0, 1.2, lerp(-4.9, -4.3, u), 0, 1.15, 0, 1100, H * 0.42);
  const ex = [];
  ex.push(fig(c, [-0.95, 0, 0], F_STAND, Object.assign(kit('tch'), { dir: 1, expr: 'focus' }, PANENKA), 1));
  ex.push(fig(c, [0.95, 0, 0], t > 18.3 ? { tor: -90, head: -6, fx: -0.4, lL1: 100, lL2: 92, lR1: 80, lR2: 88, aL1: 60, aL2: -140, aR1: 50, aR2: -150 } : F_STAND, Object.assign(kit('frg'), { dir: -1, expr: t > 18.3 ? 'smug' : 'focus' }, HOENESS), 1));
  ex.push(ballItem(c, [0, 0.17, 0.25], 0));
  stadiumF(c, t, BEL, ex);
  const k1 = seg(t, t0 + 0.05, t0 + 0.25); if (k1 > 0) { flagBox(290, 330, 150, 'tch', -4, k1); tag(290, 470, 'TCH', k1, '#d8202f', '#fff', 54, -4); }
  const k2 = seg(t, t0 + 0.25, t0 + 0.45); if (k2 > 0) { flagBox(790, 330, 150, 'frg', 4, k2); tag(790, 470, 'FRG', k2, '#ffffff', INK, 54, 4); }
  ctx.save(); ctx.globalAlpha = k1; ctx.fillStyle = '#fff'; ctx.font = 'italic 900 64px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.strokeStyle = INK; ctx.lineWidth = 12; ctx.strokeText('VS', 540, 340); ctx.fillText('VS', 540, 340); ctx.restore();
  tag(790, 1600, 'WORLD CHAMPIONS', seg(t, 18.15, 18.35), '#ffd23f', INK, 50, -3);
  const kt = seg(t, 18.15, 18.35); if (kt > 0) { ctx.save(); ctx.globalAlpha = kt; ctx.font = '900 40px Inter'; ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.strokeText('(1974)', 790, 1680); ctx.fillText('(1974)', 790, 1680); ctx.restore(); }
}
function shot8(t) {
  const t0 = T.s8, u = seg(t, t0, T.s9);
  const c = lookCam(lerp(-6, -4, u), 6, -22, 0, 1, 0, 900, H * 0.5);
  stadiumF(c, t, Object.assign({}, BEL), []);
  blurAll(7, 0.35);
  const k = seg(t, t0 + 0.02, t0 + 0.22); if (k > 0) { const s = eBack(k); ctx.save(); ctx.translate(540, 470); ctx.rotate(-3 * D2R); ctx.scale(s, s);
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; rrect(-400 + 10, -110 + 12, 800, 220, 30); ctx.fill();
    ctx.fillStyle = '#10183a'; ctx.strokeStyle = INK; ctx.lineWidth = 9; rrect(-400, -110, 800, 220, 30); ctx.fill(); ctx.stroke();
    flagBox(-300, -20, 120, 'tch'); flagBox(300, -20, 120, 'frg');
    ctx.font = 'italic 900 40px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#fff'; ctx.fillText('TCH', -300, 70); ctx.fillText('FRG', 300, 70);
    ctx.fillStyle = '#ffd23f'; rrect(-150, -80, 300, 160, 22); ctx.fill(); ctx.stroke();
    ctx.fillStyle = INK; ctx.font = 'italic 900 120px Inter'; ctx.fillText('2–2', 0, 6);
    ctx.font = 'italic 900 34px Inter'; ctx.fillStyle = '#fff'; ctx.fillText('AFTER EXTRA TIME', 0, 140); ctx.restore(); }
  stamp(540, 790, 'PENALTIES!', seg(t, 20.0, 20.15), '#e23b2e', -6, 70);
  tracker(540, 1620, seg(t, 20.1, 20.3), [{ name: 'TCH', flag: 'tch', marks: marks(4, t, 20.3, 0.12) }, { name: 'FRG', flag: 'frg', marks: marks(3, t, 20.36, 0.12) }]);
}
// ---------- S9: Hoeneß blasts it over the bar ----------
function shot9(t) {
  const t0 = T.s9, run0 = 21.0, kickT = 21.55, u = ease(seg(t, t0, T.s10));
  const c = PCAM(u, 1);
  const ex = [];
  ex.push(keeperF(c, t, { kit: 'gktch', look: { hair: 'flat', hairCol: '#4a3220' }, dir: 1, diveT: kickT, diveDur: 0.4, expr: t => t > 22.0 ? 'joy' : 'focus' }));
  const path = k => [lerp(SPOT, 62, k), 0.17 + k * 9.5 - k * k * 2.5, lerp(0, 1.4, k)];
  const k = seg(t, kickT, kickT + 0.9); const bp = t < kickT ? [SPOT, 0.17, 0] : path(k);
  if (k < 0.99) ex.push(ballItem(c, bp, t * 12));
  ex.push(takerF(c, t, { run0, kickT, kit: 'frg', look: HOENESS, cad: 15 }));
  stadiumF(c, t, Object.assign({}, BEL, { cheer: t > kickT + 0.35 }), ex);
  tag(540, 230, 'OVER THE BAR!', seg(t, kickT + 0.3, kickT + 0.5), '#e23b2e', '#fff', 80, -4);
  tracker(540, 1620, 1, [{ name: 'TCH', flag: 'tch', marks: ['o', 'o', 'o', 'o'] }, { name: 'FRG', flag: 'frg', marks: ['o', 'o', 'o', t > kickT + 0.4 ? 'x' : ''] }]);
}
// ---------- S10: Panenka steps up – one kick to win it all ----------
function shot10(t) {
  const t0 = T.s10, u = ease(seg(t, t0, T.s11));
  const c = lookCam(lerp(28.6, 29.4, u), 5.5, -1.4, 48, 0.8, 0, 1900, H * 0.36);
  const ex = [];
  ex.push(keeperF(c, t, { look: MAIER, expr: () => 'focus' }));
  ex.push(ballItem(c, [SPOT, 0.17, 0], 0));
  ex.push(takerF(c, t, { run0: 99, kickT: 100, kit: 'tch', look: PANENKA, x0: SPOT - 2.6, z0: -1.0 }));
  stadiumF(c, t, BEL, ex);
  tracker(540, 260, 1, [{ name: 'TCH', flag: 'tch', marks: ['o', 'o', 'o', 'o', '?'] }, { name: 'FRG', flag: 'frg', marks: ['o', 'o', 'o', 'x'] }]);
  const qp = P(c, [SPOT - 2.6, 2.2, -1.0]), qk = P(c, [52.1, 2.45, 0]);
  if (qp) nameTag(qp[0], qp[1], 'PANENKA', seg(t, t0 + 0.1, t0 + 0.3), '#ffd23f');
  if (qk) nameTag(qk[0], qk[1], 'MAIER', seg(t, t0 + 0.4, t0 + 0.6), '#ffffff', INK, 36);
  stamp(540, 1640, 'SCORE = CHAMPIONS', seg(t, 23.15, 23.3), '#e23b2e', -5, 54);
}
// ---------- S11: the Panenka ----------
function shot11(t) {
  const t0 = T.s11, run0 = 24.5, kickT = 25.38, diveT = 25.3, endT = 26.75;
  const u = ease(seg(t, t0, T.s12));
  const c = lookCam(14, 6, -1.2, 47, 1.0, 0, lerp(4100, 4600, u), 760);
  const ex = [];
  const gk = keeperF(c, t, { look: MAIER, dir: 1, diveT, diveDur: 0.42, expr: t => t > 26.2 ? 'shock' : 'focus', gaze: t => t > 25.95 ? [-0.6, -0.5] : [0, 0] });
  ex.push(gk);
  const path = k => chipPath(k, 1.9, 53.7);
  const kk = seg(t, kickT, endT); const sl = kk; const bp = t < kickT ? [SPOT, 0.17, 0] : (t < endT ? path(sl) : [53.7 + 0.2 * seg(t, endT, endT + 0.3), 0.17 + 0.5 * (1 - seg(t, endT, endT + 0.25)), 0]);
  ex.push(ballItem(c, bp, t * 2.5));
  ex.push(takerF(c, t, { run0, kickT, kit: 'tch', look: Object.assign({}, PANENKA, { expr: t > 26.5 ? 'joy' : 'focus' }), soft: true, x0: SPOT - 2.6, z0: -1.0, cad: 12 }));
  stadiumF(c, t, Object.assign({}, BEL, { cheer: t > endT }), ex);
  if (t > kickT && t < endT + 0.4) trail(c, path, Math.min(1, kk));
  // net ripple flash
  if (t > endT) { const q = P(c, [53.6, 1.0, 0]); if (q) { const k = seg(t, endT, endT + 0.4); ctx.strokeStyle = `rgba(255,255,255,${0.8 * (1 - k)})`; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(q[0], q[1], 30 + k * 160, 0, 7); ctx.stroke(); } }
  tag(540, 240, 'SLOW MOTION', seg(t, kickT + 0.1, kickT + 0.25) * (1 - seg(t, endT - 0.1, endT)), '#ffffff', INK, 48, -3);
  bigText(540, 300, 'GOAL!', seg(t, endT, endT + 0.15), 190, '#ffd23f', -5);
  if (t > endT) confetti(t, endT);
}
// ---------- S12: champions of Europe ----------
function shot12(t) {
  const t0 = T.s12, u = seg(t, t0, T.s13);
  const c = lookCam(lerp(-0.4, 0.4, u), 1.3, -4.8, 0, 1.15, 0, 1100, H * 0.44);
  const ex = [];
  const hop = p => Math.max(0, Math.sin((t - t0) * 8 + p)) * 0.35;
  ex.push(fig(c, [0, hop(0), 0], F_JUMP, Object.assign(kit('tch'), PANENKA, { front: true, expr: 'joy' }), 1));
  ex.push(fig(c, [-1.7, hop(2), 1.3], F_ARMS, Object.assign(kit('tch'), { front: true, expr: 'joy', hair: 'curly', hairCol: '#6a4422' }), 1));
  ex.push(fig(c, [1.7, hop(4), 1.3], F_ARMS, Object.assign(kit('tch'), { front: true, expr: 'joy', hair: 'flat', hairCol: '#c9a24a' }), 1));
  stadiumF(c, t, Object.assign({}, BEL, { cheer: true, scarf: '#d8202f', crowd: 'final' }), ex);
  tag(540, 250, 'CHAMPIONS OF EUROPE', seg(t, t0 + 0.05, t0 + 0.25), '#ffd23f', INK, 64, -4);
  const k = seg(t, 27.6, 27.8); if (k > 0) { flagBox(300, 420, 110, 'tch', -4, k); tag(640, 420, '5–3 ON PENS', k, '#ffffff', INK, 52, -3); }
  confetti(t, t0 - 0.2);
}
// ---------- S13/S14: copycats ----------
function copyHeader(t, t0, flagA, flagB, title, sub) {
  const k = seg(t, t0 + 0.05, t0 + 0.25); if (k <= 0) return; const s = eBack(k);
  ctx.save(); ctx.translate(540, 290); ctx.rotate(-3 * D2R); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; rrect(-420 + 10, -120 + 12, 840, 240, 28); ctx.fill();
  ctx.fillStyle = '#ffffff'; ctx.strokeStyle = INK; ctx.lineWidth = 8; rrect(-420, -120, 840, 240, 28); ctx.fill(); ctx.stroke();
  ctx.fillStyle = INK; ctx.font = 'italic 900 88px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(title, 0, -38);
  flagBox(-300, -38, 90, flagA, -4); flagBox(300, -38, 90, flagB, 4);
  ctx.font = 'italic 900 40px Inter'; ctx.fillStyle = '#d8202f'; ctx.fillText(sub, 0, 60);
  ctx.restore();
}
function shot13(t) { // Zidane 2006 – off the bar and in
  const t0 = T.s13, run0 = 29.6, kickT = 30.2, diveT = 30.15, hitT = 30.85, u = ease(seg(t, t0, T.s14));
  const c = PCAM(u, 1);
  const ex = [];
  ex.push(keeperF(c, t, { kit: 'gkita', look: { hair: 'flat', hairCol: '#3a2a1a' }, dir: 1, diveT, diveDur: 0.4, expr: t => t > hitT + 0.2 ? 'shock' : 'focus' }));
  const p1 = k => [lerp(SPOT, GL - 0.05, k), 0.17 + 4 * 2.9 * k * (1 - k) * 0.7 + k * 1.75, lerp(0, 0.6, k)];
  let bp; if (t < kickT) bp = [SPOT, 0.17, 0]; else if (t < hitT) bp = p1(seg(t, kickT, hitT));
  else if (t < hitT + 0.22) { const k = seg(t, hitT, hitT + 0.22); bp = [lerp(GL - 0.05, GL + 0.55, k), lerp(2.3, 0.17, k), 0.6]; }
  else { const k = seg(t, hitT + 0.22, hitT + 0.75); bp = [lerp(GL + 0.55, GL - 1.5, k), 0.17 + Math.sin(k * Math.PI) * 1.1, lerp(0.6, 0.9, k)]; }
  ex.push(ballItem(c, bp, t * 4));
  ex.push(takerF(c, t, { run0, kickT, kit: 'fra06', look: ZIDANE, soft: true, z0: 0.6 }));
  stadiumF(c, t, { crowd: 'mix', boards: ['BERLIN', 'WORLD CUP 2006'], cheer: t > hitT + 0.3, flags: ['fra', 'ita'] }, ex);
  copyHeader(t, t0, 'fra', 'ita', 'ZIDANE', '2006 WORLD CUP FINAL');
  const qb = P(c, [GL, 2.44, 0.6]); if (qb && t > hitT) { const k = seg(t, hitT, hitT + 0.3); ctx.strokeStyle = `rgba(255,230,120,${1 - k})`; ctx.lineWidth = 7; for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; ctx.beginPath(); ctx.moveTo(qb[0] + Math.cos(a) * (14 + 40 * k), qb[1] + Math.sin(a) * (14 + 40 * k)); ctx.lineTo(qb[0] + Math.cos(a) * (30 + 60 * k), qb[1] + Math.sin(a) * (30 + 60 * k)); ctx.stroke(); } }
  tag(300, 790, 'OFF THE BAR… IN!', seg(t, hitT + 0.3, hitT + 0.45), '#36c46b', '#fff', 48, 4);
}
function shot14(t) { // Pirlo vs England, Euro 2012
  const t0 = T.s14, run0 = 31.75, kickT = 32.3, diveT = 32.2, endT = 33.2, u = ease(seg(t, t0, T.s15));
  const c = PCAM(u, -1);
  const ex = [];
  ex.push(keeperF(c, t, { kit: 'gkeng', look: { hair: 'flat', hairCol: '#8a5a2b' }, dir: -1, diveT, diveDur: 0.4, expr: t => t > 32.8 ? 'shock' : 'focus', gaze: t => t > 32.7 ? [0.6, -0.5] : [0, 0] }));
  const path = k => chipPath(k, 1.8, 53.6);
  const k = seg(t, kickT, endT); ex.push(ballItem(c, t < kickT ? [SPOT, 0.17, 0] : path(k), t * 3));
  ex.push(takerF(c, t, { run0, kickT, kit: 'ita', look: PIRLO, soft: true }));
  stadiumF(c, t, { crowd: 'mix', boards: ['EURO 2012', 'KYIV'], cheer: t > endT, flags: ['ita', 'eng'] }, ex);
  if (t > kickT) trail(c, path, k);
  copyHeader(t, t0, 'ita', 'eng', 'PIRLO', 'EURO 2012 vs ENGLAND');
}
// ---------- S15: today it carries his name ----------
function shot15(t) {
  const t0 = T.s15, u = ease(seg(t, t0, T.end));
  const c = lookCam(lerp(40, 41, u), 2.2, -7, 50, 2.5, 0, 900, H * 0.5);
  stadiumF(c, t, Object.assign({}, BEL, { cheer: true }), []);
  blurAll(8, 0.45);
  const g = ctx.createRadialGradient(540, 880, 50, 540, 880, 620); g.addColorStop(0, 'rgba(255,215,90,0.55)'); g.addColorStop(1, 'rgba(255,215,90,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // rays
  ctx.save(); ctx.translate(540, 880); ctx.rotate(t * 0.25); ctx.fillStyle = 'rgba(255,240,180,0.12)'; for (let i = 0; i < 12; i++) { ctx.rotate(Math.PI / 6); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-60, -900); ctx.lineTo(60, -900); ctx.closePath(); ctx.fill(); } ctx.restore();
  const s = 1.75;
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.ellipse(540, 1190, 140, 24, 0, 0, 7); ctx.fill();
  drawMan(540, 1190 - 0.74 / MPX * s * 0.97, s, { tor: -90, head: -4, fx: 0.15, lL1: 100, lL2: 92, lR1: 78, lR2: 86, aL1: 130, aL2: 70, aR1: -45, aR2: -60 }, Object.assign(kit('tch'), PANENKA, { front: true, expr: t > 34.0 ? 'wink' : 'smug', medal: true }));
  ballAt(640, 1172, 26, 0);
  bigText(540, 225, 'THE', seg(t, 34.85, 35.0), 110, '#ffffff', -4);
  bigText(540, 370, 'PANENKA', seg(t, 34.95, 35.15), 175, '#ffd23f', -4);
  tag(540, 520, 'ANTONÍN PANENKA · 1976', seg(t, 35.5, 35.7), '#ffffff', INK, 40, -3);
  if (t < 34.85) tag(540, 360, 'TODAY…', seg(t, 33.55, 33.75), '#ffffff', INK, 70, -4);
}

const CUTS = [T.s2, T.s3, T.s4, T.s5, T.s6, T.s7, T.s8, T.s9, T.s10, T.s11, T.s12, T.s13, T.s14, T.s15];
const SHOTS = [shot1, shot2, shot3, shot4, shot5, shot6, shot7, shot8, shot9, shot10, shot11, shot12, shot13, shot14, shot15];
function renderAt(t) {
  ctx.save();
  let tc = -1; for (const x of CUTS) if (t >= x) tc = x;
  if (tc > 0) { const z = 1 + 0.07 * (1 - eOut(seg(t, tc, tc + 0.35))); ctx.translate(W / 2, H / 2); ctx.scale(z, z); ctx.translate(-W / 2, -H / 2); }
  const keys = [0, ...CUTS];
  let i = 0; for (let k = 0; k < keys.length; k++) if (t >= keys[k]) i = k;
  SHOTS[i](t);
  ctx.restore();
  vignette(0.3);
  for (const x of CUTS) flash(t, x, 0.08);
  captions(t);
}

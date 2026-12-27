// ===== BLOX: blocky 3D world (plastic bricks), lighting, blocky avatars =====
// ---------- environment / lighting ----------
let ENV = null;
function setEnv(mode, k = 0) { // mode: 'night' | 'dawn' | 'day'
  const night = { amb: [0.2, 0.235, 0.4], key: [0.55, 0.62, 0.9], dir: norm3([0.55, 0.62, 0.42]), fog: [36, 46, 76], sky0: [6, 9, 22], sky1: [24, 34, 64], moon: 1, stars: 1 };
  const dawn = { amb: [0.42, 0.37, 0.42], key: [0.95, 0.62, 0.4], dir: norm3([-0.6, 0.34, 0.7]), fog: [190, 140, 120], sky0: [70, 90, 150], sky1: [250, 170, 120], moon: 0, stars: 0 };
  const day = { amb: [0.48, 0.5, 0.58], key: [0.85, 0.78, 0.66], dir: norm3([-0.5, 0.6, 0.6]), fog: [175, 195, 215], sky0: [95, 150, 220], sky1: [200, 220, 235], moon: 0, stars: 0 };
  const A = { night, dawn, day }[mode], B = k > 0 ? { night: dawn, dawn: day, day }[mode] : A, mix = (a, b) => Array.isArray(a) ? a.map((v, i) => lerp(v, b[i], k)) : lerp(a, b, k);
  ENV = {}; for (const key in A) ENV[key] = mix(A[key], B[key]); ENV.dir = norm3(ENV.dir); ENV.mode = mode;
  FOG = { col: ENV.fog.map(Math.round), near: mode === 'night' ? 8 : 25, far: mode === 'night' ? 85 : 200, max: mode === 'night' ? 0.92 : 0.7 }; }
function norm3(v) { const l = Math.hypot(...v); return v.map(a => a / l); }
let LIGHTS = []; // {p:[x,y,z], col:[r,g,b], r: radius, i: intensity}
function shadeRGB(base, n, p, emis = 0) { const b = hex(base).map(v => v / 255); const nd = Math.max(0, n[0] * ENV.dir[0] + n[1] * ENV.dir[1] + n[2] * ENV.dir[2]);
  const L = [0, 1, 2].map(i => ENV.amb[i] * (0.8 + 0.25 * n[1]) + ENV.key[i] * nd * 0.75);
  for (const l of LIGHTS) { const dx = l.p[0] - p[0], dy = l.p[1] - p[1], dz = l.p[2] - p[2], dd = Math.hypot(dx, dy, dz); if (dd > l.r) continue; const ndl = Math.max(0, (n[0] * dx + n[1] * dy + n[2] * dz) / dd) * 0.75 + 0.25, f = (1 - dd / l.r) ** 2 * l.i * ndl; for (let i = 0; i < 3; i++) L[i] += l.col[i] * f; }
  return b.map((v, i) => Math.min(255, v * 255 * L[i] + emis * 255)); }
function fogK2(d) { const u = clamp((d - FOG.near) / (FOG.far - FOG.near)); return (1 - Math.exp(-u * 2.6)) / (1 - Math.exp(-2.6)) * FOG.max; }
function fogged(rgb3, d) { const k = fogK2(d); return `rgb(${rgb3.map((v, i) => Math.round(lerp(v, FOG.col[i], k))).join(',')})`; }
// ---------- primitives ----------
const EDGE = 'rgba(0,0,0,0.28)';
// axis-aligned block with lighting; col string or {top, side, front, back, left, right}
function blk(c, x0, y0, z0, x1, y1, z1, col, opt = {}) { const cs = typeof col === 'string' ? { top: col, side: col } : col, F = [];
  if (c.y > y1) F.push([[[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], cs.top || cs.side, [0, 1, 0]]);
  if (c.y < y0 && !opt.noBot) F.push([[[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], cs.bot || cs.side, [0, -1, 0]]);
  if (c.z < z0) F.push([[[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], cs.front || cs.side, [0, 0, -1]]);
  if (c.z > z1) F.push([[[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], cs.back || cs.side, [0, 0, 1]]);
  if (c.x < x0) F.push([[[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]], cs.left || cs.side, [-1, 0, 0]]);
  if (c.x > x1) F.push([[[x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0]], cs.right || cs.side, [1, 0, 0]]);
  if (!F.length) return; const mid = [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], d = depth(c, mid) + (opt.bias || 0); if (d < -Math.max(x1 - x0, y1 - y0, z1 - z0)) return;
  if (opt.cull !== false) { const q = P(c, mid); if (q && (q[0] < -1500 || q[0] > W + 1500)) return; }
  dlAdd(d, () => { for (const [p, cc, n] of F) { const fc = [(p[0][0] + p[2][0]) / 2, (p[0][1] + p[2][1]) / 2, (p[0][2] + p[2][2]) / 2]; const s = fogged(shadeRGB(cc, n, fc, opt.emis || 0), d); poly3(c, p, s, opt.edge ?? EDGE, opt.lw ?? 1.4); } if (opt.after) opt.after(); }); }
// oriented box: centre o, axes u,v,w (half-extent vectors), lighting per face; optional decal on +w face (front)
function obox(c, o, u, v, w, col, opt = {}) { const cs = typeof col === 'string' ? { side: col } : col; const C = (a, b, e) => [o[0] + u[0] * a + v[0] * b + w[0] * e, o[1] + u[1] * a + v[1] * b + w[1] * e, o[2] + u[2] * a + v[2] * b + w[2] * e];
  const faces = [[u, [C(1, -1, -1), C(1, 1, -1), C(1, 1, 1), C(1, -1, 1)], cs.right || cs.side], [u.map(a => -a), [C(-1, -1, 1), C(-1, 1, 1), C(-1, 1, -1), C(-1, -1, -1)], cs.left || cs.side],
    [v, [C(-1, 1, -1), C(-1, 1, 1), C(1, 1, 1), C(1, 1, -1)], cs.top || cs.side], [v.map(a => -a), [C(-1, -1, -1), C(1, -1, -1), C(1, -1, 1), C(-1, -1, 1)], cs.bot || cs.side],
    [w, [C(1, -1, 1), C(-1, -1, 1), C(-1, 1, 1), C(1, 1, 1)], cs.front || cs.side, 'F'], [w.map(a => -a), [C(-1, -1, -1), C(1, -1, -1), C(1, 1, -1), C(-1, 1, -1)], cs.back || cs.side, 'B']];
  const d = depth(c, o) + (opt.bias || 0); if (d < NEAR) return; const vis = [];
  for (const f of faces) { const nl = Math.hypot(...f[0]), n = f[0].map(a => a / nl), fc = f[1].reduce((s, p) => [s[0] + p[0] / 4, s[1] + p[1] / 4, s[2] + p[2] / 4], [0, 0, 0]); if ((c.x - fc[0]) * n[0] + (c.y - fc[1]) * n[1] + (c.z - fc[2]) * n[2] <= 0) continue; vis.push([f, n, fc]); }
  dlAdd(d, () => { for (const [f, n, fc] of vis) { const dc = f[3] === 'F' ? opt.decal : f[3] === 'B' ? opt.decalB : null; if (!dc) { poly3(c, f[1], fogged(shadeRGB(f[2], n, fc, opt.emis || 0), d * (opt.fogMul ?? 1)), opt.edge ?? EDGE, opt.lw ?? 1.2); continue; }
    // decal faces: raw colour + decal, then multiply by the light, then emissive pass, then fog
    poly3(c, f[1], f[2], null); decal(c, f[1], dc, d, 'base', f[2]); const lw = shadeRGB('#ffffff', n, fc).map(v => Math.round(Math.min(255, v)));
    ctx.save(); ctx.globalCompositeOperation = 'multiply'; poly3(c, f[1], `rgb(${lw.join(',')})`, null); ctx.restore(); decal(c, f[1], dc, d, 'emis');
    const k = fogK2(d); if (k > 0.01) { ctx.save(); ctx.globalAlpha = k; poly3(c, f[1], `rgb(${FOG.col.join(',')})`, null); ctx.restore(); } poly3(c, f[1], null, opt.edge ?? EDGE, opt.lw ?? 1.2); } }); }
// draw fn(ctx) in a 100x100 box mapped (affinely) onto a projected quad [bl, br, tr, tl]
let DECAL_TEX = null;
function decal(c, q4, fn, d, pass = 'base', bg = null) { if (pass === 'emis' && fn.length === 0) return;
  const [bl, br, tr, tl] = q4, W3 = (x, y) => [0, 1, 2].map(i => tl[i] + (tr[i] - tl[i]) * x / 100 + (bl[i] - tl[i]) * y / 100);
  const zs = q4.map(p => toCam(c, p)[2]); if (Math.max(...zs) < NEAR) return; const behind = Math.min(...zs) < NEAR; const zl = Math.max(NEAR, Math.min(zs[0], zs[3])), zr = Math.max(NEAR, Math.min(zs[1], zs[2])), zt = Math.max(NEAR, Math.min(zs[2], zs[3])), zb = Math.max(NEAR, Math.min(zs[0], zs[1]));
  const zm = q4.map((p, i) => Math.max(NEAR, zs[i])); let nu = Math.min(160, Math.max(1, Math.ceil(Math.max(Math.abs(Math.log(zm[0] / zm[1])), Math.abs(Math.log(zm[3] / zm[2]))) * 80))), nv = Math.min(10, Math.max(1, Math.ceil(Math.max(Math.abs(Math.log(zm[3] / zm[0])), Math.abs(Math.log(zm[2] / zm[1]))) * 60)));
  if (typeof DECAL_FORCE !== "undefined" && DECAL_FORCE) { nu = DECAL_FORCE[0]; nv = DECAL_FORCE[1]; }
  // render the decal once into an offscreen texture, then map that texture per cell (fast, so the mesh can be fine enough to keep straight lines straight)
  const len3 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]), pq = q4.map(p => P(c, p)), sl = (i, j) => pq[i] && pq[j] ? Math.hypot(pq[i][0] - pq[j][0], pq[i][1] - pq[j][1]) : 0, SW = Math.round(clamp(Math.max(len3(tr, tl) * 110, Math.max(sl(3, 2), sl(0, 1)) * 1.5), 64, 2048)), SH = Math.round(clamp(Math.max(len3(bl, tl) * 110, Math.max(sl(3, 0), sl(2, 1)) * 1.5), 64, 2048));
  if (!DECAL_TEX || DECAL_TEX.width < SW || DECAL_TEX.height < SH) { DECAL_TEX = document.createElement('canvas'); DECAL_TEX.width = Math.max(SW, DECAL_TEX ? DECAL_TEX.width : 0); DECAL_TEX.height = Math.max(SH, DECAL_TEX ? DECAL_TEX.height : 0); }
  { const sv = ctx; ctx = DECAL_TEX.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.filter = 'none'; ctx.clearRect(0, 0, SW + 2, SH + 2); if (bg && pass === 'base') { ctx.fillStyle = bg; ctx.fillRect(0, 0, SW + 2, SH + 2); } ctx.scale(SW / 100, SH / 100); try { fn(pass); } finally { ctx = sv; } }
  const paint = () => { ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(DECAL_TEX, 0, 0, SW, SH, 0, 0, 100, 100); }; if (!(nu > 0)) nu = 10; if (!(nv > 0)) nv = 4; if (behind) { nu = Math.max(nu, 60); }
  // cells: affine fit of each small quad (symmetric over its 4 projected corners), clipped to the quad grown by ~0.6 px so neighbours overlap without gaps
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const u0 = i * 100 / nu, u1 = (i + 1) * 100 / nu, v0 = j * 100 / nv, v1 = (j + 1) * 100 / nv;
    const pTL = P(c, W3(u0, v0)), pTR = P(c, W3(u1, v0)), pBL = P(c, W3(u0, v1)), pBR = P(c, W3(u1, v1)); if (!pTL || !pTR || !pBL || !pBR) continue;
    const du = u1 - u0, dv = v1 - v0, Ax = ((pTR[0] - pTL[0]) + (pBR[0] - pBL[0])) / 2 / du, Ay = ((pTR[1] - pTL[1]) + (pBR[1] - pBL[1])) / 2 / du, Cx = ((pBL[0] - pTL[0]) + (pBR[0] - pTR[0])) / 2 / dv, Cy = ((pBL[1] - pTL[1]) + (pBR[1] - pTR[1])) / 2 / dv;
    const mx = (pTL[0] + pTR[0] + pBL[0] + pBR[0]) / 4, my = (pTL[1] + pTR[1] + pBL[1] + pBR[1]) / 4, su = (u0 + u1) / 2, sv = (v0 + v1) / 2;
    const grow = (p, a, b2) => { const ex = norm2(p[0] - a[0], p[1] - a[1]), ey = norm2(p[0] - b2[0], p[1] - b2[1]); return [p[0] + (ex[0] + ey[0]) * 0.6, p[1] + (ex[1] + ey[1]) * 0.6]; };
    const q = [grow(pTL, pTR, pBL), grow(pTR, pTL, pBR), grow(pBR, pBL, pTR), grow(pBL, pBR, pTL)];
    ctx.save(); ctx.beginPath(); ctx.moveTo(q[0][0], q[0][1]); for (let k = 1; k < 4; k++) ctx.lineTo(q[k][0], q[k][1]); ctx.closePath(); ctx.clip();
    ctx.transform(Ax, Ay, Cx, Cy, mx - Ax * su - Cx * sv, my - Ay * su - Cy * sv); paint(); ctx.restore(); } }
const norm2 = (x, y) => { const l = Math.hypot(x, y) || 1; return [x / l, y / l]; };
// rotate vector around axis
function rotY(v, a) { const c = Math.cos(a), s = Math.sin(a); return [v[0] * c + v[2] * s, v[1], -v[0] * s + v[2] * c]; }
function rotX(v, a) { const c = Math.cos(a), s = Math.sin(a); return [v[0], v[1] * c - v[2] * s, v[1] * s + v[2] * c]; }
function rotZ(v, a) { const c = Math.cos(a), s = Math.sin(a); return [v[0] * c - v[1] * s, v[0] * s + v[1] * c, v[2]]; }
const add3 = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], mul3 = (a, k) => a.map(v => v * k);
// ---------- blocky avatar ----------
// look: {shirt, pants, skin, hair, hat, face:'calm'|'scared'|'smile'|'closed'|'laugh'|'old', beard, h (height scale), wide}
// pose: {walk: phase, swing: 0..1, armL/armR: [pitch, roll], head: yaw, lean, grab}
function blox(c, x, z, yaw, look = {}, pose = {}, opt = {}) { const S = (look.h || 1) * 0.7, y0 = opt.y || 0, wd = look.wide || 1;
  const fw = rotY([0, 0, 1], yaw), rt = rotY([1, 0, 0], yaw), up = [0, 1, 0];
  const base = [x, y0, z], sw = pose.walk != null ? Math.sin(pose.walk) * (pose.swing ?? 0.6) : 0, bob = pose.walk != null ? Math.abs(Math.cos(pose.walk)) * 0.05 * S : 0;
  const P0 = (a, b, e) => add3(base, add3(add3(mul3(rt, a * S), mul3(up, b * S + bob)), mul3(fw, e * S)));
  const limb = (pivot, len, th, pitch, roll, col) => { let dv = rotZ(rotX([0, -1, 0], -pitch), roll); const dw = add3(add3(mul3(rt, dv[0]), mul3(up, dv[1])), mul3(fw, dv[2]));
    const vn = mul3(dw, -1); let un = norm3(cross3(vn, fw)); if (!isFinite(un[0]) || Math.hypot(...cross3(vn, fw)) < 0.05) un = rt; const wn = cross3(un, vn);
    const ctr = add3(pivot, mul3(dw, len / 2 * S)); obox(c, ctr, mul3(un, th * S * wd), mul3(vn, len / 2 * S), mul3(wn, th * S), col, {}); return add3(pivot, mul3(dw, len * S)); };
  const ln = pose.lean || 0, tvU = add3(mul3(up, Math.cos(ln)), mul3(fw, Math.sin(ln))), tvF = add3(mul3(fw, Math.cos(ln)), mul3(up, -Math.sin(ln)));
  const hip = P0(0, 1.0, 0), TP = (a, b, e) => add3(hip, add3(add3(mul3(rt, a * S * wd), mul3(tvU, b * S)), mul3(tvF, e * S)));
  limb(P0(-0.19 * wd, 1.0, 0), 1.0, 0.18, sw * 0.7 + (pose.legL || 0), 0, look.pants || '#2b3552'); limb(P0(0.19 * wd, 1.0, 0), 1.0, 0.18, -sw * 0.7 + (pose.legR || 0), 0, look.pants || '#2b3552');
  obox(c, TP(0, 0.5, 0), mul3(rt, 0.4 * S * wd), mul3(tvU, 0.5 * S), mul3(tvF, 0.2 * S), look.shirt || '#c8473a', { decal: look.shirtDecal });
  const aL = pose.armL || [sw * -0.8, -0.05], aR = pose.armR || [sw * 0.8, 0.05], ac = look.arm || look.shirt || '#c8473a';
  const hL = limb(TP(-0.58, 0.95, 0), 1.0, 0.18, aL[0] + ln, aL[1], ac), hR = limb(TP(0.58, 0.95, 0), 1.0, 0.18, aR[0] + ln, aR[1], ac);
  const hy = rotY(fw, pose.head || 0), hr = rotY(rt, pose.head || 0), hc = TP(0, 1.32, 0);
  obox(c, hc, mul3(hr, 0.3 * S), mul3(up, 0.3 * S), mul3(hy, 0.3 * S), look.skin || '#e8b98a', { decal: p => faceDecal(look.face || 'calm', look, p), bias: -0.01 });
  if (look.hair) { obox(c, add3(hc, mul3(up, 0.27 * S)), mul3(hr, 0.32 * S), mul3(up, 0.07 * S), mul3(hy, 0.32 * S), look.hair, { bias: -0.03 }); obox(c, add3(add3(hc, mul3(up, 0.05 * S)), mul3(hy, -0.27 * S)), mul3(hr, 0.32 * S), mul3(up, 0.25 * S), mul3(hy, 0.06 * S), look.hair, { bias: 0.02 }); }
  if (look.beard) obox(c, add3(add3(hc, mul3(up, -0.2 * S)), mul3(hy, 0.27 * S)), mul3(hr, 0.25 * S), mul3(up, 0.12 * S), mul3(hy, 0.05 * S), look.beard, { bias: -0.05 });
  if (look.hat) hatBlox(c, add3(hc, mul3(up, 0.3 * S)), hr, hy, S * (look.hatS || 1), look.hat);
  if (opt.hold) opt.hold(hL, hR, fw, rt, S);
  return { hL, hR, head: hc, fw, rt, S }; }
function rotXw(v, fw, rt, a) { if (!a) return v; return norm3(add3(mul3(v, Math.cos(a)), mul3(fw, v === fw ? -Math.sin(a) : Math.sin(a)))); }
function cross3(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
// llanero hat: wide flat brim + crown (two boxes, brim octagon-ish via two crossed slabs)
function hatBlox(c, p, r, f, S, col) { const up = [0, 1, 0], dk = shadeHex(col, 0.8); obox(c, add3(p, mul3(up, 0.02 * S)), mul3(r, 0.66 * S), mul3(up, 0.03 * S), mul3(f, 0.66 * S), { side: dk, top: col }, { bias: -0.05 });
  obox(c, add3(p, mul3(up, 0.2 * S)), mul3(r, 0.3 * S), mul3(up, 0.16 * S), mul3(f, 0.3 * S), { side: col, top: dk }, { bias: -0.07 }); obox(c, add3(p, mul3(up, 0.37 * S)), mul3(r, 0.22 * S), mul3(up, 0.03 * S), mul3(f, 0.24 * S), dk, { bias: -0.075 });
  obox(c, add3(p, mul3(up, 0.09 * S)), mul3(r, 0.31 * S), mul3(up, 0.045 * S), mul3(f, 0.31 * S), '#3a2416', { bias: -0.08 }); }
function shadeHex(h, k) { return '#' + hex(h).map(v => Math.round(clamp(v * k / 255) * 255).toString(16).padStart(2, '0')).join(''); }
// face decal drawn in 100x100 space (front face of the head)
function faceDecal(kind, look = {}, pass = 'base') { if ((pass === 'emis') !== (kind === 'eyesWhite')) return; ctx.fillStyle = '#141414'; ctx.strokeStyle = '#141414'; ctx.lineCap = 'round';
  const eye = (x, y, r) => { ctx.beginPath(); ctx.ellipse(x, y, r * 0.75, r, 0, 0, 7); ctx.fill(); };
  if (kind === 'closed') { if (look.glasses) glassesD(); ctx.lineWidth = 5; for (const x of [32, 68]) { ctx.beginPath(); ctx.moveTo(x - 9, 42); ctx.quadraticCurveTo(x, 47, x + 9, 42); ctx.stroke(); } ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(40, 70); ctx.lineTo(60, 70); ctx.stroke(); return; }
  if (kind === 'scared') { if (look.glasses) glassesD(); ctx.fillStyle = '#fff'; for (const x of [32, 68]) { ctx.beginPath(); ctx.arc(x, 42, 11, 0, 7); ctx.fill(); } ctx.fillStyle = '#141414'; for (const x of [32, 68]) eye(x, 42, 5); ctx.beginPath(); ctx.ellipse(50, 72, 8, 10, 0, 0, 7); ctx.fill(); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(20, 26); ctx.lineTo(40, 30); ctx.moveTo(80, 26); ctx.lineTo(60, 30); ctx.stroke(); return; }
  if (kind === 'laugh') { for (const x of [32, 68]) { ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x - 9, 44); ctx.quadraticCurveTo(x, 34, x + 9, 44); ctx.stroke(); } ctx.beginPath(); ctx.moveTo(28, 62); ctx.quadraticCurveTo(50, 92, 72, 62); ctx.closePath(); ctx.fill(); return; }
  if (kind === 'eyesWhite') { ctx.fillStyle = '#f4f8ff'; ctx.shadowColor = 'rgba(220,235,255,0.9)'; ctx.shadowBlur = 14; for (const x of [32, 68]) { ctx.beginPath(); ctx.ellipse(x, 44, 9, 5, 0, 0, 7); ctx.fill(); } ctx.shadowBlur = 0; return; }
  eye(34, 42, 7); eye(66, 42, 7); ctx.lineWidth = 5; if (look.glasses) glassesD();
  if (kind === 'smile') { ctx.beginPath(); ctx.moveTo(32, 64); ctx.quadraticCurveTo(50, 80, 68, 64); ctx.stroke(); }
  else if (kind === 'old') { ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(22, 32); ctx.lineTo(44, 28); ctx.moveTo(78, 32); ctx.lineTo(56, 28); ctx.stroke(); ctx.beginPath(); ctx.moveTo(38, 68); ctx.lineTo(62, 68); ctx.stroke(); }
  else if (kind === 'worried') { ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(24, 26); ctx.lineTo(42, 32); ctx.moveTo(76, 26); ctx.lineTo(58, 32); ctx.stroke(); ctx.beginPath(); ctx.moveTo(36, 72); ctx.quadraticCurveTo(50, 64, 64, 72); ctx.stroke(); }
  else { ctx.beginPath(); ctx.moveTo(38, 68); ctx.quadraticCurveTo(50, 74, 62, 68); ctx.stroke(); } }
// ---------- El Silbón (original blocky design): very tall, thin, ragged, wide hat, glowing eyes, bone sack ----------
function silbonBlox(c, x, z, yaw, t, o = {}) { const look = { h: 2.1, wide: 0.62, shirt: '#2a2420', arm: '#231d1a', pants: '#1b1715', skin: '#16120f', face: 'eyesWhite', hat: '#6b5a3a', hatS: 1.25 };
  const r = blox(c, x, z, yaw, look, { walk: o.walk, swing: 0.45, lean: o.lean ?? 0.12, head: o.head || 0, armL: o.armL, armR: o.armR || (o.sackHand ? [0.15, 0.12] : [-0.5, 0.1]) }, { y: o.y || 0, hold: (hL, hR, fw, rt, S) => { if (o.noSack) return;
    // sack over the right shoulder, hanging behind
    const sw2 = o.walk != null ? Math.sin(o.walk * 2) * 0.04 * S : 0, sp = o.sackHand ? add3(hR, [0, -0.38 * S + sw2, 0]) : add3(add3([x, (o.y || 0) + S * 1.75, z], mul3(rt, 0.5 * S)), mul3(fw, -0.42 * S)); obox(c, sp, mul3(rt, 0.3 * S), [0, 0.42 * S, 0], mul3(fw, 0.26 * S), { side: '#5a4630', top: '#6a5438' }, { decal: sackDecal, decalB: sackDecal });
    obox(c, add3(sp, [0, 0.47 * S, 0]), mul3(rt, 0.08 * S), [0, 0.08 * S, 0], mul3(fw, 0.08 * S), '#3b2c1c'); } });
  if (o.eyesGlow !== false && ENV.mode === 'night') { const e = add3(r.head, mul3(r.fw, 0.55)); emis3b(c, add3(e, [0, 0.08, 0]), 0.45, '210,230,255', 0.5 * (o.glow ?? 1)); }
  return r; }
// ---------- dog ----------
function dogBlox(c, x, z, yaw, t, o = {}) { const fw = rotY([0, 0, 1], yaw), rt = rotY([1, 0, 0], yaw), up = [0, 1, 0], b = [x, 0, z], bark = o.bark ? Math.max(0, Math.sin(t * 18)) : 0, P0 = (a, h, e) => add3(b, add3(add3(mul3(rt, a), mul3(up, h)), mul3(fw, e)));
  const col = '#9a6a3c', dk = '#6e4a28', wk = o.walk != null ? Math.sin(o.walk) * 0.15 : 0;
  for (const [a, e, ph] of [[-0.16, 0.32, 1], [0.16, 0.32, -1], [-0.16, -0.32, -1], [0.16, -0.32, 1]]) obox(c, P0(a, 0.2, e + wk * ph), mul3(rt, 0.07), mul3(up, 0.2), mul3(fw, 0.07), dk);
  obox(c, P0(0, 0.52, 0), mul3(rt, 0.22), mul3(up, 0.16), mul3(fw, 0.45), col);
  const hp = P0(0, 0.78 + bark * 0.05, 0.55); obox(c, hp, mul3(rt, 0.18), mul3(up, 0.16), mul3(fw, 0.16), col, { decal: () => { ctx.fillStyle = '#141414'; for (const xx of [30, 70]) { ctx.beginPath(); ctx.arc(xx, 38, 7, 0, 7); ctx.fill(); } } });
  obox(c, add3(hp, add3(mul3(fw, 0.22), mul3(up, -0.05 - bark * 0.04))), mul3(rt, 0.1), mul3(up, 0.07 + bark * 0.04), mul3(fw, 0.1), dk, { decal: () => { ctx.fillStyle = '#141414'; ctx.fillRect(38, 10, 24, 22); if (bark > 0.3) { ctx.fillStyle = '#b03030'; ctx.fillRect(30, 60, 40, 30); } } });
  for (const sd of [-1, 1]) obox(c, add3(hp, add3(mul3(rt, sd * 0.15), mul3(up, 0.2))), mul3(rt, 0.05), mul3(up, 0.08), mul3(fw, 0.05), dk);
  obox(c, P0(0, 0.7, -0.5), mul3(rt, 0.04), mul3(up, 0.14), mul3(fw, 0.04), dk); }
// ---------- emissive glow (additive) ----------
function emis3b(c, p, r, col, a, bias = -0.3) { if (a <= 0.01) return; const d = depth(c, p); if (d < 0.25) return; dlAdd(d + bias, () => { const q = P(c, p); if (!q) return; const rr = c.f * r / q[2]; const g = ctx.createRadialGradient(q[0], q[1], 0, q[0], q[1], rr); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(0.3, `rgba(${col},${a * 0.4})`); g.addColorStop(1, `rgba(${col},0)`); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g; ctx.fillRect(q[0] - rr, q[1] - rr, rr * 2, rr * 2); ctx.restore(); }); }
// ---------- post: bloom ----------
const PB = document.createElement('canvas'); PB.width = 270; PB.height = 480;
function bloom(a = 0.55, thr = 0.6) { const p = PB.getContext('2d'); p.setTransform(1, 0, 0, 1, 0, 0); p.globalCompositeOperation = 'copy'; p.filter = `brightness(${thr}) contrast(5)`; p.drawImage(cv, 0, 0, 270, 480); p.filter = 'blur(5px)'; p.drawImage(PB, 0, 0); p.filter = 'none';
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = a; ctx.filter = 'blur(10px)'; ctx.drawImage(PB, 0, 0, W, H); ctx.globalAlpha = a * 0.6; ctx.filter = 'blur(34px)'; ctx.drawImage(PB, 0, 0, W, H); ctx.restore(); }

function sackDecal() { ctx.strokeStyle = 'rgba(30,20,10,0.6)'; ctx.lineWidth = 3; for (const [a, b, c2, d] of [[20, 30, 45, 40], [55, 60, 80, 52], [30, 75, 60, 82]]) { ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c2, d); ctx.stroke(); }
  ctx.fillStyle = '#e8e0c8'; ctx.fillRect(70, 8, 8, 18); ctx.fillRect(66, 6, 16, 6); }

function glassesD() { ctx.save(); ctx.strokeStyle = '#141414'; ctx.lineWidth = 4.5; ctx.strokeRect(19, 30, 28, 24); ctx.strokeRect(53, 30, 28, 24); ctx.beginPath(); ctx.moveTo(47, 40); ctx.lineTo(53, 40); ctx.stroke(); ctx.fillStyle = 'rgba(190,220,255,0.18)'; ctx.fillRect(19, 30, 28, 24); ctx.fillRect(53, 30, 28, 24); ctx.restore(); }

// emissive light pool on the ground (additive, perspective-correct ellipse via 3 projected points)
function pool3(c, p, r, col, a, bias = 0) { if (a <= 0.01) return; const d = depth(c, p); if (d < 0.5) return; dlAdd(1e6 - 0.8 + d * 1e-7 + bias, () => { const o = P(c, [p[0], 0.17, p[2]]), ax = P(c, [p[0] + r, 0.17, p[2]]), az = P(c, [p[0], 0.17, p[2] + r]); if (!o || !ax || !az) return;
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.transform(ax[0] - o[0], ax[1] - o[1], az[0] - o[0], az[1] - o[1], o[0], o[1]); const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(0.5, `rgba(${col},${a * 0.35})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(-1, -1, 2, 2); ctx.restore(); }); }
// volumetric light cone from an emissive lamp down to the ground (fades with depth fog)
function cone3(c, p, r, col, a) { const d = depth(c, p); if (d < 0.6) return; dlAdd(d - 0.35, () => { const top = P(c, p), N = 10, pts = []; if (!top) return; for (let i = 0; i < N; i++) { const t = i / N * Math.PI * 2, q = P(c, [p[0] + Math.cos(t) * r, 0.15, p[2] + Math.sin(t) * r]); if (q) pts.push(q); } if (pts.length < 3) return;
  let mx = Infinity, Mx = -Infinity, my = -Infinity; for (const q of pts) { mx = Math.min(mx, q[0]); Mx = Math.max(Mx, q[0]); my = Math.max(my, q[1]); } const k = 1 - fogK2(d);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createLinearGradient(0, top[1], 0, my); g.addColorStop(0, `rgba(${col},${a * k})`); g.addColorStop(1, `rgba(${col},${a * 0.25 * k})`); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(top[0] - 4, top[1]); ctx.lineTo(top[0] + 4, top[1]); ctx.lineTo(Mx, my - (my - top[1]) * 0.02); ctx.lineTo(mx, my - (my - top[1]) * 0.02); ctx.closePath(); ctx.filter = 'blur(6px)'; ctx.fill(); ctx.restore(); }); }

// Studio line-up of 5 original blocky avatars (own designs): plastic shading, studio lights, clean backdrop.
window.PLASTIC = true;
const rgbS = a => `rgb(${a.map(v => Math.round(clamp(v, 0, 255))).join(',')})`;
// smooth-plastic face: soft vertical gradient + Blinn specular + faint rim, then decal * light
function plasticFace(c, f, d, opt) { const pts = f.p.map(p => P(c, p)); if (pts.some(p => !p)) return; let y0 = 1e9, y1 = -1e9, x0 = 1e9, x1 = -1e9; for (const p of pts) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); }
  const base = shadeRGB(f.col, f.n, f.fc, opt.emis || 0), vd = norm3(sub3([c.x, c.y, c.z], f.fc)), hv = norm3(add3(ENV.dir, vd)), nh = Math.max(0, dot3(f.n, hv)), spec = Math.pow(nh, 28) * 0.55 + Math.pow(nh, 6) * 0.1, rim = Math.pow(1 - Math.max(0, dot3(f.n, vd)), 3) * 0.25;
  const path = () => { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.closePath(); };
  ctx.save(); path(); const g = ctx.createLinearGradient(0, y0, 0, y1 + 0.01); g.addColorStop(0, rgbS(base.map(v => v * 1.07 + 6))); g.addColorStop(1, rgbS(base.map(v => v * 0.9))); ctx.fillStyle = g; ctx.fill();
  if (f.decal) { ctx.restore(); const lw = shadeRGB('#ffffff', f.n, f.fc).map(v => Math.round(Math.min(255, Math.max(v, (opt.lift || 0) * 255)))); decal(c, f.p, f.decal, d, 'base'); ctx.save(); ctx.globalCompositeOperation = 'multiply'; path(); ctx.fillStyle = `rgb(${lw.join(',')})`; ctx.fill(); ctx.restore(); decal(c, f.p, f.decal, d, 'emis'); ctx.save(); path(); }
  ctx.clip(); const sg = ctx.createLinearGradient(x0, y0, x1 * 0.3 + x0 * 0.7, y1); sg.addColorStop(0, `rgba(255,255,255,${(spec + rim).toFixed(3)})`); sg.addColorStop(1, `rgba(255,255,255,${(spec * 0.25 + rim * 0.5).toFixed(3)})`); ctx.fillStyle = sg; ctx.fillRect(x0 - 2, y0 - 2, x1 - x0 + 4, y1 - y0 + 4); ctx.restore();
  ctx.save(); path(); ctx.strokeStyle = 'rgba(20,24,40,0.16)'; ctx.lineWidth = 1.4; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore(); }
const dot3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

// --- extra expressive faces ---
const _faceDecal = faceDecal;
faceDecal = function (kind, look = {}, pass = 'base') { const NEW = ['grin', 'wink', 'cool', 'joy', 'sweet']; if (!NEW.includes(kind)) return _faceDecal(kind, look, pass); if (pass === 'emis') return;
  const ink = '#1a1420'; ctx.save(); ctx.fillStyle = ink; ctx.strokeStyle = ink; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const eyeO = (x, y, rx, ry) => { ctx.fillStyle = ink; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x - rx * 0.3, y - ry * 0.4, rx * 0.38, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(x + rx * 0.3, y + ry * 0.35, rx * 0.16, 0, 7); ctx.fill(); ctx.fillStyle = ink; };
  const blush = () => { ctx.fillStyle = 'rgba(255,110,130,0.35)'; for (const x of [22, 78]) { ctx.beginPath(); ctx.ellipse(x, 60, 8, 4.5, 0, 0, 7); ctx.fill(); } ctx.fillStyle = ink; };
  const brow = (x, y, a) => { ctx.lineWidth = 4.5; ctx.beginPath(); ctx.moveTo(x - 9, y + a); ctx.quadraticCurveTo(x, y - 3, x + 9, y - a); ctx.stroke(); };
  if (kind === 'grin') { brow(32, 24, 2); brow(68, 24, -2); eyeO(33, 41, 7, 10); eyeO(67, 41, 7, 10); ctx.beginPath(); ctx.moveTo(26, 60); ctx.quadraticCurveTo(50, 63, 74, 60); ctx.quadraticCurveTo(72, 88, 50, 89); ctx.quadraticCurveTo(28, 88, 26, 60); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(29, 62); ctx.quadraticCurveTo(50, 65, 71, 62); ctx.lineTo(70, 69); ctx.quadraticCurveTo(50, 72, 30, 69); ctx.fill(); ctx.fillStyle = '#e8506a'; ctx.beginPath(); ctx.ellipse(50, 83, 11, 5, 0, 0, 7); ctx.fill(); }
  if (kind === 'wink') { brow(32, 25, 1); brow(68, 22, -3); ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(24, 43); ctx.quadraticCurveTo(33, 35, 42, 43); ctx.stroke(); eyeO(67, 41, 7, 10); blush();
    ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(32, 63); ctx.quadraticCurveTo(52, 80, 70, 60); ctx.stroke(); ctx.fillStyle = '#e8506a'; ctx.beginPath(); ctx.ellipse(57, 72, 6, 5, 0.3, 0, Math.PI); ctx.fill(); }
  if (kind === 'cool') { ctx.fillStyle = '#121218'; const lens = x => { ctx.beginPath(); ctx.moveTo(x - 17, 32); ctx.lineTo(x + 17, 32); ctx.quadraticCurveTo(x + 16, 52, x, 52); ctx.quadraticCurveTo(x - 16, 52, x - 17, 32); ctx.fill(); }; lens(31); lens(69); ctx.fillRect(14, 30, 72, 5);
    ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 3; for (const x of [24, 62]) { ctx.beginPath(); ctx.moveTo(x, 38); ctx.lineTo(x + 7, 36); ctx.stroke(); } ctx.strokeStyle = ink; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(36, 68); ctx.quadraticCurveTo(54, 76, 68, 63); ctx.stroke(); }
  if (kind === 'joy') { ctx.lineWidth = 5; for (const x of [33, 67]) { ctx.beginPath(); ctx.moveTo(x - 9, 45); ctx.quadraticCurveTo(x, 33, x + 9, 45); ctx.stroke(); } blush(); ctx.beginPath(); ctx.moveTo(32, 60); ctx.quadraticCurveTo(50, 64, 68, 60); ctx.quadraticCurveTo(64, 84, 50, 84); ctx.quadraticCurveTo(36, 84, 32, 60); ctx.fill(); ctx.fillStyle = '#e8506a'; ctx.beginPath(); ctx.ellipse(50, 78, 8, 4.5, 0, 0, 7); ctx.fill(); }
  if (kind === 'sweet') { ctx.lineWidth = 3; for (const x of [33, 67]) { ctx.beginPath(); ctx.moveTo(x - 10, 33); ctx.lineTo(x - 13, 30); ctx.moveTo(x - 5, 31); ctx.lineTo(x - 6, 27); ctx.stroke(); } eyeO(34, 42, 8, 10); eyeO(66, 42, 8, 10); blush(); ctx.lineWidth = 4.5; ctx.beginPath(); ctx.moveTo(40, 66); ctx.quadraticCurveTo(50, 74, 60, 66); ctx.stroke(); }
  ctx.restore(); };

// --- accessories (procedural) ---
const G = '#f4c430', Gd = '#c9961a';
function headphones(c, H, hr, hu, hy, q, col, glow) { const B = (a, b, e, sa, sb, se, cl, k = 0.45, bias = -0.06, o = {}) => cbox(c, H(a, b, e), hr, hu, hy, sa * q, sb * q, se * q, k, cl, Object.assign({ bias }, o));
  B(0, 0.86, 0, 0.5, 0.07, 0.12, col); B(-0.56, 0.72, 0, 0.12, 0.12, 0.12, col); B(0.56, 0.72, 0, 0.12, 0.12, 0.12, col);
  for (const s of [-1, 1]) { B(s * 0.68, 0.05, 0, 0.09, 0.3, 0.3, col, 0.5, -0.07); B(s * 0.78, 0.05, 0, 0.03, 0.2, 0.2, glow, 0.5, -0.08, { emis: 0.9 }); emis3b(c, H(s * 0.83, 0.05, 0), 0.12, '120,255,240', 0.35, -0.1); } }
function crown(c, H, hr, hu, hy, q) { const B = (a, b, e, sa, sb, se, cl, k = 0.25, bias = -0.06, o = {}) => cbox(c, H(a, b, e), hr, hu, hy, sa * q, sb * q, se * q, k, cl, Object.assign({ bias }, o));
  B(0, 0.98, 0, 0.5, 0.13, 0.5, { side: G, top: Gd }); for (const [a, e] of [[-0.38, 0.38], [0.38, 0.38], [-0.38, -0.38], [0.38, -0.38], [0, 0.44], [0, -0.44], [-0.44, 0], [0.44, 0]]) B(a, 1.2, e, 0.07, 0.11, 0.07, G, 0.3);
  B(0, 0.98, 0.51, 0.07, 0.07, 0.02, '#e0204a', 0.4, -0.07); B(-0.28, 0.98, 0.51, 0.05, 0.05, 0.02, '#2a7ae8', 0.4, -0.07); B(0.28, 0.98, 0.51, 0.05, 0.05, 0.02, '#2ac06a', 0.4, -0.07); }
function wizardHat(c, H, hr, hu, hy, q) { const col = '#4b2a9a'; cbox(c, H(0, 0.66, 0), hr, hu, hy, 1.05 * q, 0.05 * q, 1.05 * q, 0.5, { side: '#3a2080', top: col }, { bias: -0.06 });
  const segs = [[0.66, 0.6, 0, 0], [1.1, 0.46, 0.02, -0.04], [1.5, 0.3, 0.08, -0.12], [1.8, 0.16, 0.2, -0.24], [1.98, 0.04, 0.36, -0.36]]; for (let i = 0; i + 1 < segs.length; i++) { const [y0, r0, x0, z0] = segs[i], [y1, r1, x1, z1] = segs[i + 1]; tube(c, H(x0, y0, z0), H(x1, y1, z1), r0 * q, r1 * q, col, { n: 10, bias: -0.07 }); }
  tube(c, H(0, 0.68, 0), H(0, 0.8, 0), 0.62 * q, 0.6 * q, G, { n: 10, bias: -0.075, capA: false, capB: false });
  for (const [x, y, z] of [[0.32, 1.05, 0.38], [-0.3, 1.3, 0.3], [0.15, 1.6, 0.15]]) emis3b(c, H(x, y, z), 0.05, '255,230,120', 0.9, -0.12); }
function cape(c, TP, rt, tvU, tvF, q, col) { cbox(c, TP(0, 0.55, -0.62), rt, tvU, tvF, 1.18 * q, 1.5 * q, 0.06 * q, 0.15, { side: col, top: shadeHex(col, 1.1) }, { bias: 0.05 }); cbox(c, TP(0, 1.92, -0.2), rt, tvU, tvF, 1.1 * q, 0.1 * q, 0.5 * q, 0.4, '#f2ede0', { bias: -0.03 }); }
function skateboard(c, p, rt, fw, q) { const up = [0, 1, 0], ctr = add3(p, add3(mul3(up, -0.95 * q), mul3(rt, 0.0)));
  const ctr2 = add3(ctr, mul3(fw, 0.62 * q)); cbox(c, ctr2, rt, up, fw, 0.4 * q, 1.12 * q, 0.05 * q, 0.6, '#ff4f7b', { bias: -0.04, decal: p => boardDecal(p) }); for (const s of [-1, 1]) for (const t of [-1, 1]) cbox(c, add3(ctr2, add3(add3(mul3(up, s * 0.82 * q), mul3(rt, t * 0.26 * q)), mul3(fw, -0.13 * q))), rt, up, fw, 0.1 * q, 0.1 * q, 0.08 * q, 0.6, '#f4f4f4', { bias: 0.02 }); }
function boardDecal(p) { if (p === 'emis') return; ctx.fillStyle = '#ffd23f'; ctx.beginPath(); ctx.moveTo(50, 20); ctx.lineTo(62, 50); ctx.lineTo(50, 80); ctx.lineTo(38, 50); ctx.fill(); ctx.fillStyle = '#2b7de9'; ctx.fillRect(0, 6, 100, 5); ctx.fillRect(0, 89, 100, 5); }
function staff(c, p, q, t) { const top = add3(p, [0.02, 1.35 * q, 0.05]), bot = [p[0], 0.02, p[2] + 0.05]; tube(c, bot, top, 0.07 * q, 0.08 * q, '#7a4a2a', { n: 7, bias: -0.02 });
  const orb = add3(top, [0, 0.32 * q, 0]); tube(c, add3(top, [0, -0.08, 0]), add3(top, [0, 0.06, 0]), 0.14 * q, 0.16 * q, G, { n: 8, bias: -0.03 }); { const d = depth(c, orb); dlAdd(d - 0.06, () => { const o = P(c, orb), r = 0.26 * q * c.f / o[2]; const g = ctx.createRadialGradient(o[0] - r * 0.35, o[1] - r * 0.35, r * 0.05, o[0], o[1], r); g.addColorStop(0, '#ffffff'); g.addColorStop(0.35, '#b8fbff'); g.addColorStop(0.85, '#38c8f0'); g.addColorStop(1, '#1a7ab8'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(o[0], o[1], r, 0, 7); ctx.fill(); }); }
  emis3b(c, orb, 0.3, '120,240,255', 0.45, -0.1); emit3(c, t, { seed: 11, at: orb, shape: 'sphere', r: 0.22, rate: 20, life: [0.8, 1.4], speed: [0.1, 0.3], dir: [0, 1, 0], spread: 2.5, drag: 1, wobble: 0.05, size: [[0, 0.02], [1, 0.006]], alpha: [[0, 0], [0.15, 1], [1, 0]], col: '170,250,255', add: 1, kind: 'spark' }); }
function mapRoll(c, p, q) { tube(c, add3(p, [-0.28 * q, 0.02, 0.12]), add3(p, [0.3 * q, 0.1, 0.12]), 0.12 * q, 0.12 * q, '#f0e2b8', { n: 8, bias: -0.03 }); tube(c, add3(p, [-0.02, 0.04, 0.12]), add3(p, [0.06, 0.06, 0.12]), 0.125 * q, 0.125 * q, '#c0303a', { n: 8, bias: -0.035, capA: false, capB: false }); }

const CAST = [
  { name: 'NEON', x: -3.5, z: -0.35, yaw: 0.3, look: { skin: '#f1c9a5', hair: '#2fd2ff', hairStyle: 'spiky', shirt: '#22243a', top: 'hoodie', sleeve: 'long', pants: '#3b3f5c', shoes: '#7cff4f', face: 'grin' }, pose: { armR: [0.3, 0.62], armL: [0.12, -0.08], head: 0.08 },
    acc: { headAcc: (H, hr, hu, hy, q) => headphones(c0, H, hr, hu, hy, q, '#16161e', '#55ffe8'), bodyAcc: (TP, rt, tvU, tvF, q) => { cbox(c0, TP(0, 1.0, 0.52), rt, tvU, tvF, 0.6 * q, 0.06 * q, 0.02 * q, 0.2, '#7cff4f', { bias: -0.05, emis: 0.6 }); cbox(c0, TP(0, 1.4, 0.52), rt, tvU, tvF, 0.6 * q, 0.06 * q, 0.02 * q, 0.2, '#2fd2ff', { bias: -0.05, emis: 0.6 }); } } },
  { name: 'SKYE', x: -1.75, z: 0.05, yaw: 0.14, look: { skin: '#e8b98a', hair: '#ff6fb5', hairStyle: 'long', hat: { type: 'cap', col: '#ffd23f', back: true }, shirt: '#ffffff', top: 'stripes', top2: '#ff6fb5', sleeve: 'short', pants: '#2b7de9', shoes: '#f4f4f4', face: 'wink' }, pose: { armR: [0.35, 0.18], armL: [-0.1, -0.12], head: -0.12 },
    acc: { hold: (hL, hR, fw, rt, S) => skateboard(c0, hR, rt, fw, S * 2.62 / 5.2) } },
  { name: 'REX', x: 0, z: 0.25, yaw: 0, look: { skin: '#c99a6a', hair: '#5a3a22', hairStyle: 'side', hat: { type: 'bandana', col: '#d9342b' }, shirt: '#3a8a4a', top: 'plaid', sleeve: 'short', pants: '#c8a86a', shoes: '#5a3a22', scarf: '#ffcc33', pack: '#e0782a', face: 'joy' }, pose: { armR: [0.2, 0.12], armL: [0.45, -0.1], head: 0.05 },
    acc: { bodyAcc: (TP, rt, tvU, tvF, q) => { for (const a of [-0.17, 0.17]) cbox(c0, TP(a, 1.25, 0.62), rt, tvU, tvF, 0.15 * q, 0.2 * q, 0.13 * q, 0.5, '#2a2a30', { bias: -0.06 }); cbox(c0, TP(0, 1.3, 0.62), rt, tvU, tvF, 0.08 * q, 0.06 * q, 0.1 * q, 0.3, '#2a2a30', { bias: -0.06 }); } } },
  { name: 'NOVA', x: 1.75, z: 0.05, yaw: -0.14, look: { skin: '#f4d4b4', hair: '#d8e0ff', hairStyle: 'long', shirt: '#6a3ab0', top: 'dress', sleeve: 'long', arm: '#5a2aa0', pants: '#5a2aa0', shoes: '#2a1a40', face: 'sweet' }, pose: { armL: [0.55, -0.12], armR: [0.1, 0.1], head: 0.1 },
    acc: { headAcc: (H, hr, hu, hy, q) => wizardHat(c0, H, hr, hu, hy, q), hold: (hL, hR, fw, rt, S) => staff(c0, hL, S * 2.62 / 5.2, 2.0) } },
  { name: 'KING BO', x: 3.5, z: -0.35, yaw: -0.3, look: { skin: '#8a5a3a', hair: '#141414', hairStyle: 'afro', shirt: '#c0203a', top: 'buttons', sleeve: 'long', pants: '#f2ede0', shoes: '#1c1c22', face: 'cool' }, pose: { armL: [0.25, -0.2], armR: [0.25, 0.2], head: -0.06 },
    acc: { headAcc: (H, hr, hu, hy, q) => crown(c0, (a, b, e) => H(a, b + 0.32, e - 0.06), hr, hu, hy, q), bodyAcc: (TP, rt, tvU, tvF, q) => { cape(c0, TP, rt, tvU, tvF, q, '#2a3ab0'); for (let i = 0; i < 5; i++) cbox(c0, TP(0.0 + Math.sin(i * 0.8 - 1.6) * 0.42, 1.55 - Math.cos(i * 0.8 - 1.6) * 0.28 - 0.25, 0.53), rt, tvU, tvF, 0.07 * q, 0.07 * q, 0.03 * q, 0.4, G, { bias: -0.05 }); } } },
];
let c0 = null;
function studio() { ENV = { amb: [0.58, 0.58, 0.64], key: [0.78, 0.74, 0.7], dir: norm3([-0.42, 0.72, 0.58]), fog: [230, 234, 242], sky0: [0, 0, 0], sky1: [0, 0, 0], moon: 0, stars: 0, mode: 'studio' }; FOG = { col: [230, 234, 242], near: 1e4, far: 1e5, max: 0 }; }
function castScene() { studio(); CURT = 2.0; const c = C3([0, 1.15, 7.4], [0, 0.98, 0], 2350); c0 = c; lastCam = c;
  LIGHTS = [{ p: [5, 4, -3], col: [0.55, 0.65, 1.0], r: 9, i: 0.8 }, { p: [-6, 3, -2], col: [1.0, 0.7, 0.55], r: 9, i: 0.55 }, { p: [0, 2.5, 6], col: [1, 1, 1], r: 9, i: 0.25 }];
  // backdrop: seamless studio sweep
  ctx.setTransform(1, 0, 0, 1, 0, 0); const bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#dfe6f2'); bg.addColorStop(0.62, '#f3f5fa'); bg.addColorStop(1, '#e2e6ee'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  const sp = ctx.createRadialGradient(W / 2, H * 0.45, 50, W / 2, H * 0.5, W * 0.62); sp.addColorStop(0, 'rgba(255,255,255,0.85)'); sp.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = sp; ctx.fillRect(0, 0, W, H);
  dlReset();
  for (const ch of CAST) { const sh = P(c, [ch.x, 0, ch.z]), sx = P(c, [ch.x + 0.95, 0, ch.z]), sz = P(c, [ch.x, 0, ch.z + 0.5]); dlAdd(1e7, () => { ctx.save(); ctx.translate(sh[0], sh[1]); ctx.scale(sx[0] - sh[0], Math.abs(sz[1] - sh[1]) + 4); const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, 'rgba(40,50,80,0.34)'); g.addColorStop(0.6, 'rgba(40,50,80,0.14)'); g.addColorStop(1, 'rgba(40,50,80,0)'); ctx.fillStyle = g; ctx.fillRect(-1, -1, 2, 2); ctx.restore(); });
    blox(c, ch.x, ch.z, ch.yaw, ch.look, ch.pose, Object.assign({ dust: false }, ch.acc)); }
  dlFlush();
  // name tags
  ctx.setTransform(1, 0, 0, 1, 0, 0); for (const ch of CAST) { const p = [P(c, [ch.x, 0, ch.z])[0], P(c, [0, 0, 0.95])[1]]; ctx.font = '400 54px Anton'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const w = ctx.measureText(ch.name).width + 44; ctx.fillStyle = 'rgba(25,30,48,0.88)'; ctx.beginPath(); ctx.roundRect(p[0] - w / 2, p[1] + 10, w, 72, 36); ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillText(ch.name, p[0], p[1] + 48); } }

// detailed procedural hairstyles (layered strands / spikes / curls) on top of the base cap of hair
const _hairBlox = hairBlox;
hairBlox = function (c, look, H, hr, hu, hy, q) { const hs = look.hairStyle, col = look.hair; if (hs === 'afro') { const R = rng(5), puff = (a, b, e, r) => cbox(c, H(a, b, e), hr, hu, hy, r * q, r * q, r * q, 0.65, shadeHex(col, 0.85 + R() * 0.35), { bias: -0.015 + (e > 0.3 ? -0.01 : 0.02) });
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; puff(Math.sin(a) * 0.62, 0.52, Math.cos(a) * 0.6 - 0.08, 0.27); } for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2 + 0.3; puff(Math.sin(a) * 0.42, 0.86, Math.cos(a) * 0.4 - 0.08, 0.27); } puff(0, 1.02, -0.08, 0.3); return; }
  _hairBlox(c, look, H, hr, hu, hy, q); const hl = shadeHex(col, 1.18), dk = shadeHex(col, 0.82), T = (a, b, r0, r1, cl, bias = -0.03) => tube(c, H(...a), H(...b), r0 * q, r1 * q, cl, { n: 6, bias });
  if (hs === 'spiky') { for (const [a, e, dx, dz, h] of [[-0.4, 0.35, -0.35, 0.25, 0.5], [0, 0.4, 0, 0.35, 0.55], [0.4, 0.35, 0.35, 0.25, 0.5], [-0.42, -0.1, -0.4, -0.1, 0.5], [0.42, -0.1, 0.4, -0.1, 0.5], [-0.2, -0.45, -0.15, -0.4, 0.5], [0.2, -0.45, 0.15, -0.4, 0.5], [0, 0, 0, 0, 0.62]])
      T([a, 0.68, e], [a + dx, 0.68 + h, e + dz], 0.2, 0.02, (a + e) > 0 ? hl : col); }
  if (hs === 'long') {
    for (const a of [-0.45, -0.15, 0.15, 0.45]) T([a, 0.1, -0.66], [a * 1.15, -1.15, -0.62], 0.2, 0.08, a > 0 ? col : dk, 0.05);
    for (const s of [-1, 1]) T([s * 0.68, 0.2, 0.15], [s * 0.74, -0.95, 0.2], 0.17, 0.08, hl, 0.0); }
  if (hs === 'side' && !look.hat) { T([-0.5, 0.66, 0.5], [0.45, 0.5, 0.66], 0.13, 0.06, hl, -0.045); T([-0.55, 0.62, 0.3], [-0.68, 0.2, 0.5], 0.12, 0.05, col, -0.04); for (const a of [-0.3, 0.1, 0.4]) T([a, 0.68, -0.2], [a + 0.05, 0.82, -0.45], 0.14, 0.04, col); } };

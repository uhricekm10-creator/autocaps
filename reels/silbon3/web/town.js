// ===== the town: blocky llanos village (street along +z, church at the end) =====
const sstep = (a, b, x) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
function hash2(x, z) { const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453; return s - Math.floor(s); }
function vn(x, z) { const xi = Math.floor(x), zi = Math.floor(z), fx = x - xi, fz = z - zi, u = fx * fx * (3 - 2 * fx), v = fz * fz * (3 - 2 * fz);
  return lerp(lerp(hash2(xi, zi), hash2(xi + 1, zi), u), lerp(hash2(xi, zi + 1), hash2(xi + 1, zi + 1), u), v); }
let CURT = 0, SKIP = null;
// ---------- houses ----------
const WALLC = ['#efe6d2', '#e9c98f', '#b9d3df', '#e7b7a6', '#f2eee4', '#cfe0b8', '#e8d7a8', '#d9c3df'];
const BASEC = ['#3f6f8c', '#8c3b2f', '#3a6b4a', '#6a4a8a', '#2f5a7a', '#9a5a2a'];
const HOUSES = (() => { const R = rng(41), L = []; for (const side of [-1, 1]) { let z = -26; let k = 0;
  while (z < 118) { const w = 7 + Math.floor(R() * 4); const h = { side, z0: z, z1: z + w, h: 3.8 + R() * 1.4, wall: WALLC[Math.floor(R() * WALLC.length)], base: BASEC[Math.floor(R() * BASEC.length)], roof: R() < 0.7 ? '#b2502e' : '#8f4a32', id: side + ':' + k, seed: Math.floor(R() * 1e6), win: [], door: 0 };
    h.door = 0.25 + R() * 0.5; const nw = w > 8 ? 2 : 1; for (let i = 0; i < nw; i++) h.win.push(nw === 1 ? (h.door < 0.5 ? 0.75 : 0.25) : (i === 0 ? Math.min(0.2, h.door - 0.18) : Math.max(0.8, h.door + 0.18)));
    L.push(h); z += w + 1 + Math.floor(R() * 2); k++; } } return L; })();
// special houses: hero (left, z~38), Pedro (right, opposite), poster wall (left, z~22)
const HERO_H = HOUSES.reduce((b, h) => h.side < 0 && Math.abs((h.z0 + h.z1) / 2 - 40) < Math.abs((b.z0 + b.z1) / 2 - 40) ? h : b, HOUSES[0]);
Object.assign(HERO_H, { z0: 34, z1: 46, h: 4.4, wall: '#efe6d2', base: '#3f6f8c', id: 'hero', door: (37.0 - 34) / 12, win: [(41.4 - 34) / 12], ww: 160, wh: 150 });
const PEDRO_H = HOUSES.reduce((b, h) => h.side > 0 && Math.abs((h.z0 + h.z1) / 2 - 41) < Math.abs((b.z0 + b.z1) / 2 - 41) ? h : b, HOUSES.find(h => h.side > 0));
Object.assign(PEDRO_H, { z0: 35, z1: 46, h: 4.2, wall: '#e9c98f', base: '#3a6b4a', id: 'pedro', door: 0.5, win: [0.2, 0.8], porch: true });
const POST_H = HOUSES.reduce((b, h) => h.side < 0 && Math.abs((h.z0 + h.z1) / 2 - 23) < Math.abs((b.z0 + b.z1) / 2 - 23) ? h : b, HOUSES[0]);
Object.assign(POST_H, { z0: 17, z1: 29, h: 4.6, wall: '#f2eee4', base: '#8c3b2f', id: 'posters', door: 0.88, win: [], posters: true });
// remove overlaps created by the overrides
for (const sp of [HERO_H, PEDRO_H, POST_H]) for (const h of HOUSES) if (h !== sp && h.side === sp.side && h.z1 > sp.z0 - 1 && h.z0 < sp.z1 + 1) { if ((h.z0 + h.z1) / 2 < (sp.z0 + sp.z1) / 2) h.z1 = sp.z0 - 1; else h.z0 = sp.z1 + 1; if (h.z1 - h.z0 < 4) h.dead = true; }
const HX0 = 5.6, HD = 6; // front wall at |x|=HX0, depth HD
const doorZ = h => lerp(h.z0, h.z1, h.door), winZ = (h, i) => lerp(h.z0, h.z1, h.win[i]);
let WINOPEN = () => 0, DOOROPEN = () => 0; // per-shot overrides (house, index) -> 0..1
function houseLit(h) { return (h.seed % 3) !== 0; } // window light behind shutters
function bhouse3(c, h) { if (h.dead || h.id === SKIP) return; const sd = h.side, cx = sd * (HX0 + HD / 2), zc = (h.z0 + h.z1) / 2, wl = h.z1 - h.z0;
  const w = [-sd * HD / 2, 0, 0], u = [0, 0, sd * wl / 2], v = [0, h.h / 2, 0];
  if (Math.abs(zc - c.z) > 170) return;
  obox(c, [cx, h.h / 2, zc], u, v, w, { side: h.wall, top: '#a89a86' }, { bias: 4, decal: p => houseDecal(h, wl * 100, h.h * 100, p), edge: 'rgba(0,0,0,0.3)' });
  // roof: tiles in 3 steps sloping to the street + eave overhang
  for (let i = 0; i < 3; i++) { const x0 = sd * (HX0 - 0.6 + i * 1.1), x1 = sd * (HX0 + HD + 0.4), y = h.h + i * 0.32;
    blk(c, Math.min(x0, x1), y, h.z0 - 0.35, Math.max(x0, x1), y + 0.34, h.z1 + 0.35, { top: h.roof, side: shadeHex(h.roof, 0.82), bot: '#6a4a32' }, { bias: 3.6 - i * 0.05 }); }
  // window glow on the street (warm light leaking from shutter slats)
  if (ENV.mode === 'night' && houseLit(h)) for (let i = 0; i < h.win.length; i++) { const o = WINOPEN(h, i); emis3b(c, [sd * (HX0 - 0.05), 1.7, winZ(h, i)], 1.4 + o * 1.2, '255,170,90', 0.16 + 0.35 * o, -0.1); pool3(c, [sd * (HX0 - 1.2), 0, winZ(h, i)], 1.6 + o, '255,160,80', 0.12 + 0.2 * o); }
  if (h.porch) porch3(c, h); }
// front-face decal in cm (0,0 = top-left as seen from the street)
function houseDecal(h, Wc, Hc, pass) { if (pass === 'emis') return houseEmis(h, Wc, Hc); const R = rng(h.seed); ctx.save(); ctx.scale(100 / Wc, 100 / Hc); const sd = h.side, X = f => sd > 0 ? (1 - f) * Wc : f * Wc; // decal x runs along -z on the right side, +z on the left
  // plaster blotches + skirting band
  ctx.globalAlpha = 0.12; for (let i = 0; i < 18; i++) { ctx.fillStyle = R() < 0.5 ? '#000' : '#fff'; ctx.fillRect(R() * Wc, R() * Hc * 0.8, 40 + R() * 120, 20 + R() * 50); } ctx.globalAlpha = 1;
  ctx.fillStyle = h.base; ctx.fillRect(0, Hc - 70, Wc, 70); ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(0, Hc - 72, Wc, 5);
  ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fillRect(0, 0, Wc, 14);
  if (h.posters) postersDecal(h, Wc, Hc);
  // door (wood planks) with painted white cross above
  if (h.door != null) { const dx = X(h.door), dw = 120, dh = 230, op = DOOROPEN(h); ctx.fillStyle = '#3b2a1c'; ctx.fillRect(dx - dw / 2 - 12, Hc - dh - 12, dw + 24, dh + 12);
    if (op > 0) { ctx.fillStyle = '#07060a'; ctx.fillRect(dx - dw / 2, Hc - dh, dw, dh); ctx.fillStyle = '#6b4a2e'; ctx.fillRect(dx - dw / 2, Hc - dh, dw * (1 - op), dh); }
    else { ctx.fillStyle = '#6b4a2e'; ctx.fillRect(dx - dw / 2, Hc - dh, dw, dh); ctx.fillStyle = 'rgba(0,0,0,0.25)'; for (let i = 1; i < 4; i++) ctx.fillRect(dx - dw / 2 + i * dw / 4 - 2, Hc - dh, 4, dh); ctx.fillStyle = '#d9b35a'; ctx.fillRect(dx + (sd > 0 ? 38 : -46), Hc - 120, 8, 14); }
    // white cross (painted, slightly rough)
    ctx.fillStyle = '#f6f3ea'; ctx.fillRect(dx - 6, Hc - dh - 92, 12, 70); ctx.fillRect(dx - 26, Hc - dh - 74, 52, 12); }
  // windows: wooden shutters (closed) with light through slats when lit; iron bars
  for (let i = 0; i < h.win.length; i++) { const wx = X(h.win[i]), ww = h.ww || 110, wh = h.wh || 140, wy = Hc - 110 - wh, o = WINOPEN(h, i), lit = houseLit(h) && ENV.mode === 'night';
    ctx.fillStyle = '#2b1f16'; ctx.fillRect(wx - ww / 2 - 10, wy - 10, ww + 20, wh + 22); ctx.fillStyle = '#120e0c'; ctx.fillRect(wx - ww / 2, wy, ww, wh);
    const sw = ww / 2 * (1 - o); ctx.fillStyle = h.base; ctx.fillRect(wx - ww / 2, wy, sw, wh); ctx.fillRect(wx + ww / 2 - sw, wy, sw, wh);
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; for (let y = wy + 8; y < wy + wh; y += 14) { ctx.fillRect(wx - ww / 2, y, sw, 4); ctx.fillRect(wx + ww / 2 - sw, y, sw, 4); }
    ctx.fillStyle = '#1a1410'; ctx.fillRect(wx - 2, wy, 4, wh); ctx.fillStyle = '#3b2a1c'; ctx.fillRect(wx - ww / 2 - 16, wy + wh + 4, ww + 32, 10); }
  ctx.restore(); }
function houseEmis(h, Wc, Hc) { if (ENV.mode !== 'night' || !houseLit(h)) return; ctx.save(); ctx.scale(100 / Wc, 100 / Hc); const sd = h.side, X = f => sd > 0 ? (1 - f) * Wc : f * Wc;
  for (let i = 0; i < h.win.length; i++) { const wx = X(h.win[i]), ww = h.ww || 110, wh = h.wh || 140, wy = Hc - 110 - wh, o = WINOPEN(h, i), sw = ww / 2 * (1 - o);
    ctx.fillStyle = 'rgba(255,170,80,0.9)'; if (o > 0.02) ctx.fillRect(wx - ww / 2 + sw, wy, ww - 2 * sw, wh); ctx.fillStyle = 'rgba(255,180,100,0.55)'; for (let y = wy + 12; y < wy + wh; y += 14) { ctx.fillRect(wx - ww / 2 + 3, y, sw - 6, 2); ctx.fillRect(wx + ww / 2 - sw + 3, y, sw - 6, 2); } }
  if (h.id === 'hero') { } ctx.restore(); }
// ---------- missing posters ----------
const PEOPLE = [['#d2a06e', '#2a1c14', '#3c7ac0'], ['#e8b98a', '#5a3a22', '#c04a3a'], ['#c99a6a', '#141414', '#5aa05a'], ['#f0c8a0', '#b88a3a', '#8a4ab0'], ['#a87850', '#141414', '#d0a030'], ['#e0b080', '#3a2a1e', '#3aa0a0'], ['#d8a878', '#202020', '#e07a2a'], ['#bf8f62', '#6a4a2a', '#4a5ab0']];
const HERO_LOOK = { shirt: '#e07a2a', top: 'hoodie', sleeve: 'long', pants: '#2f3a5a', shoes: '#e8e8ec', skin: '#e8b98a', hair: '#3a2a1e', hairStyle: 'side', glasses: true, pack: '#3a5a2a', face: 'calm' };
let NEWPOSTER = 0, PEDROPOST = 0; // 0..1 visibility of the hero's poster
function posterArt(look, fresh, R, name) { // 60 x 80 cm poster drawn at origin
  ctx.fillStyle = fresh ? '#fbfaf4' : ['#efe2c0', '#e8d8b0', '#f0e6cc'][Math.floor(R() * 3)]; ctx.fillRect(0, 0, 60, 80);
  if (!fresh) { ctx.fillStyle = 'rgba(120,90,40,0.18)'; ctx.fillRect(R() * 30, R() * 50, 20 + R() * 20, 15 + R() * 20); }
  ctx.fillStyle = '#c0201a'; ctx.font = '900 11px Anton, Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('MISSING', 30, 9);
  ctx.fillStyle = look.bg || '#c9cdd6'; ctx.fillRect(10, 17, 40, 38); // photo
  ctx.save(); ctx.beginPath(); ctx.rect(10, 17, 40, 38); ctx.clip(); ctx.fillStyle = look.shirt; ctx.fillRect(12, 46, 36, 12); ctx.fillStyle = look.skin; ctx.fillRect(18, 22, 24, 24);
  ctx.fillStyle = look.hair; ctx.fillRect(17, 19, 26, 6); ctx.translate(18, 22); ctx.scale(0.24, 0.24); faceDecal(look.face || 'calm', look); ctx.restore();
  ctx.fillStyle = '#2a2a2a'; ctx.font = '700 6px Inter'; ctx.fillText(name, 30, 62); ctx.fillStyle = 'rgba(40,40,40,0.55)'; ctx.fillRect(12, 67, 36, 2); ctx.fillRect(16, 72, 28, 2);
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(27, -2, 6, 5); }
const NAMES = ['ANA R.', 'LUIS M.', 'CARLOS P.', 'ROSA V.', 'JOSÉ G.', 'MARÍA T.', 'PABLO D.', 'ELENA S.', 'JUAN C.', 'LUCÍA F.', 'DIEGO A.', 'INÉS B.', 'PEDRO L.'];
const PSLOT = { pedro: [1, 9], hero: [2, 6] }, PW = 76, PH = 92, PX0 = 50, PY0 = 36;
function postersDecal(h, Wc, Hc) { const R = rng(77);
  for (let row = 0; row < 4; row++) for (let col = 0; col < 14; col++) { const px = PX0 + col * PW + (R() - 0.5) * 10, py = PY0 + row * PH + (R() - 0.5) * 8, rot = (R() - 0.5) * 0.1, skip = R() < 0.1;
    const pl = PEOPLE[Math.floor(R() * PEOPLE.length)], look = { skin: pl[0], hair: pl[1], shirt: pl[2], face: R() < 0.5 ? 'calm' : 'smile' }, nm = NAMES[Math.floor(R() * NAMES.length)], rr = rng(row * 31 + col);
    if (px > Wc - 200) continue; const isP = row === PSLOT.pedro[0] && col === PSLOT.pedro[1], isH = row === PSLOT.hero[0] && col === PSLOT.hero[1];
    if (isH || (skip && !isP)) continue; if (isP && PEDROPOST <= 0) continue;
    ctx.save(); ctx.translate(px, py); ctx.rotate(rot); if (isP) ctx.globalAlpha *= PEDROPOST; posterArt(isP ? { skin: '#d2a06e', hair: '#2a1c14', shirt: '#3c9a5a', face: 'smile' } : look, isP, rr, isP ? 'PEDRO L.' : nm); ctx.restore(); }
  if (NEWPOSTER > 0) { ctx.save(); ctx.globalAlpha *= NEWPOSTER; ctx.translate(PNEW[0], PNEW[1]); ctx.rotate(0.02); posterArt(Object.assign({ bg: '#d6dde8' }, HERO_LOOK), true, rng(5), 'THE TRAVELER'); ctx.restore(); } }
const PNEW = [PX0 + PSLOT.hero[1] * PW, PY0 + PSLOT.hero[0] * PH]; // cm on the poster wall
// world position of the new poster centre (poster wall is on the left: decal x mirrored)
function newPosterPos() { const h = POST_H, wl = (h.z1 - h.z0) * 100, fx = (PNEW[0] + 30) / wl, fy = (PNEW[1] + 40) / (h.h * 100); return [-HX0 + 0.02, h.h * (1 - fy), lerp(h.z0, h.z1, fx)]; }
// ---------- porch (Pedro) ----------
let PORCH_HAT = false;
function porch3(c, h) { const sd = h.side, x0 = sd * (HX0 - 2.2), x1 = sd * HX0, z0 = h.z0 + 1, z1 = h.z1 - 1, X0 = Math.min(x0, x1), X1 = Math.max(x0, x1);
  blk(c, X0, 0, z0, X1, 0.3, z1, { top: '#7a5638', side: '#5a3e28' }, { bias: 2 });
  for (const zz of [z0 + 0.2, z1 - 0.2]) blk(c, sd * (HX0 - 2.05) - 0.12, 0.3, zz - 0.12, sd * (HX0 - 2.05) + 0.12, 3.2, zz + 0.12, '#5a3e28', { bias: 0.5 });
  blk(c, X0 - 0.2, 3.2, z0 - 0.2, X1, 3.45, z1 + 0.2, { top: '#b2502e', side: '#8a3a22' }, { bias: 0.4 });
  // porch lantern
  const lp = [sd * (HX0 - 0.35), 2.55, doorZ(h) + 1.0]; blk(c, lp[0] - 0.14, lp[1] - 0.2, lp[2] - 0.14, lp[0] + 0.14, lp[1] + 0.2, lp[2] + 0.14, '#ffcf7a', { emis: ENV.mode === 'night' && !h.dark ? 0.6 : 0.1, bias: -0.1 });
  if (ENV.mode === 'night' && !h.dark) { emis3b(c, lp, 1.3, '255,180,90', 0.55); pool3(c, [lp[0] - sd * 1.2, 0, lp[2]], 2.6, '255,170,90', 0.25); }
  // a rocking chair
  const cz = z0 + 1.4, cxx = sd * (HX0 - 1.2); blk(c, cxx - 0.35, 0.3, cz - 0.3, cxx + 0.35, 0.75, cz + 0.3, '#4a3320', { bias: 0.2 }); blk(c, cxx + sd * 0.25 - 0.08, 0.75, cz - 0.3, cxx + sd * 0.25 + 0.08, 1.5, cz + 0.3, '#4a3320', { bias: 0.25 });
  if (PORCH_HAT) { const hp = [sd * (HX0 - 0.9), 0.33, doorZ(h) - 0.9]; hatBlox(c, hp, norm3([1, 0, 0.3]), norm3([-0.3, 0, 1]), 0.7, '#d9b86a'); } }
// ---------- street furniture ----------
const LAMPS = []; for (let z = -20; z < 125; z += 17) { LAMPS.push([-4.75, z + 14]); LAMPS.push([4.75, z]); }
let LAMPOFF = () => 1; // per-shot flicker (lamp index) -> 0..1
function lamp3(c, i) { const [x, z] = LAMPS[i], on = LAMPOFF(i) * (ENV.mode === 'night' ? 1 : 0); if (Math.abs(z - c.z) > 150) return;
  blk(c, x - 0.1, 0, z - 0.1, x + 0.1, 3.6, z + 0.1, '#2a2a30', { edge: 'rgba(0,0,0,0.4)' }); const ax = x > 0 ? -0.55 : 0.55;
  blk(c, Math.min(x, x + ax) - 0.05, 3.5, z - 0.06, Math.max(x, x + ax) + 0.05, 3.62, z + 0.06, '#2a2a30');
  blk(c, x + ax - 0.22, 3.0, z - 0.22, x + ax + 0.22, 3.5, z + 0.22, { side: on > 0.1 ? '#ffe2a0' : '#6a6a6a', top: '#2a2a30' }, { emis: on * 0.8, bias: -0.05 });
  if (on > 0.05) { emis3b(c, [x + ax, 3.25, z], 2.2, '255,190,110', 0.55 * on); pool3(c, [x + ax, 0, z], 3.4, '255,170,90', 0.3 * on); if (Math.abs(z - c.z) < 45) cone3(c, [x + ax, 3.0, z], 1.6, '255,190,120', 0.07 * on);
    if (!SKIP) emit3(c, CURT, { seed: 91 + i * 17, at: [x + ax, 3.15, z], shape: 'sphere', r: 0.55, rate: 5 * on, life: [1.5, 2.6], speed: [0.2, 0.5], dir: [0, 1, 0], spread: 3, drag: 1.6, wobble: 0.3, wfreq: 2.2, size: 0.028, alpha: [[0, 0], [0.2, 0.95], [0.8, 0.95], [1, 0]], col: '255,225,170', add: 1, kind: 'spark', cull: 24 }); } }
function palm3(c, x, z, s = 1) { for (let i = 0; i < 6; i++) { const y = i * 1.1 * s, ox = Math.sin(i * 0.5) * 0.25 * s; blk(c, x + ox - 0.22 * s, y, z - 0.22 * s, x + ox + 0.22 * s, y + 1.12 * s, z + 0.22 * s, i % 2 ? '#7a5a3a' : '#6a4c30'); }
  const tx = x + Math.sin(3) * 0.25 * s, ty = 6.6 * s, sw = Math.sin(CURT * 1.3 + x) * 0.04;
  for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2 + 0.3, dx = Math.cos(a), dz = Math.sin(a); obox(c, [tx + dx * 1.3 * s, ty - 0.3 * s, z + dz * 1.3 * s], mul3(norm3([dx, -0.35 - sw, dz]), 1.35 * s), [0, 0.05 * s, 0], mul3([-dz, 0, dx], 0.42 * s), { side: k % 2 ? '#3d7a3a' : '#326a32', top: '#4a8c44' }); }
  blk(c, tx - 0.3 * s, ty - 0.2 * s, z - 0.3 * s, tx + 0.3 * s, ty + 0.25 * s, z + 0.3 * s, '#4a7a34'); }
const PALMS = [[-4.9, 3], [4.9, 27], [-4.9, 52], [4.9, 66], [-4.9, 88], [4.9, 102]];
function tree3(c, x, z, s) { blk(c, x - 0.3 * s, 0, z - 0.3 * s, x + 0.3 * s, 2.2 * s, z + 0.3 * s, '#5a3e28', { bias: 6 }); blk(c, x - 1.5 * s, 2.0 * s, z - 1.5 * s, x + 1.5 * s, 4.2 * s, z + 1.5 * s, { side: '#2f5a2c', top: '#3a6a34' }, { bias: 5.8 }); blk(c, x - 0.9 * s, 4.2 * s, z - 0.9 * s, x + 0.9 * s, 5.3 * s, z + 0.9 * s, { side: '#335f2e', top: '#3f7236' }, { bias: 5.7 }); }
const TREES = (() => { const R = rng(9), L = []; for (let i = 0; i < 90; i++) { const sd = R() < 0.5 ? -1 : 1, x = sd * (14 + R() * 50), z = -40 + R() * 220; L.push([x, z, 0.8 + R() * 0.9]); } return L; })();
function church3(c) { const z0 = 128, x0 = -8, x1 = 8; obox(c, [0, 4.5, z0 + 6], [-x1, 0, 0], [0, 4.5, 0], [0, 0, -6], { side: '#efe9da', top: '#b2502e' }, { bias: 3, decal: churchDecal });
  for (let i = 0; i < 4; i++) blk(c, -8.6 + i * 0.6, 9 + i * 0.8, z0 - 0.4, 8.6 - i * 0.6, 9.8 + i * 0.8, z0 + 12.4, { top: '#b2502e', side: '#8f4a32' }, { bias: 2.8 });
  // bell tower (left)
  obox(c, [-10.5, 8, z0 + 2.5], [-2.3, 0, 0], [0, 8, 0], [0, 0, -2.3], '#e8e1d0', { bias: 2.5, decal: towerDecal }); blk(c, -13.1, 16, z0 - 0.1, -7.9, 16.6, z0 + 5.1, '#d8d0bc', { bias: 2.4 });
  blk(c, -12.4, 16.6, z0 + 0.6, -8.6, 19.4, z0 + 4.4, { side: '#e8e1d0' }, { bias: 2.3, after: () => {} }); blk(c, -11.0, 19.4, z0 + 2.0, -10.0, 20.4, z0 + 3.0, '#b2502e', { bias: 2.2 });
  blk(c, -10.6, 20.4, z0 + 2.4, -10.4, 22.2, z0 + 2.6, '#f2eee4', { bias: 2.1 }); blk(c, -11.1, 21.3, z0 + 2.4, -9.9, 21.5, z0 + 2.6, '#f2eee4', { bias: 2.05 });
  if (ENV.mode === 'night') emis3b(c, [0, 7.4, z0 - 0.1], 2.4, '255,170,90', 0.3); }
function churchDecal() { ctx.fillStyle = '#5a3a22'; ctx.beginPath(); ctx.moveTo(40, 100); ctx.lineTo(40, 70); ctx.arc(50, 70, 10, Math.PI, 0); ctx.lineTo(60, 100); ctx.fill(); ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(49.4, 62, 1.2, 38);
  ctx.fillStyle = '#7a8aa0'; ctx.beginPath(); ctx.arc(50, 30, 7, 0, 7); ctx.fill(); ctx.strokeStyle = '#5a3a22'; ctx.lineWidth = 1.2; for (let a = 0; a < 6; a++) { ctx.beginPath(); ctx.moveTo(50, 30); ctx.lineTo(50 + Math.cos(a) * 7, 30 + Math.sin(a) * 7); ctx.stroke(); }
  ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fillRect(0, 92, 100, 8); for (const x of [14, 86]) { ctx.fillStyle = '#3a2a1c'; ctx.fillRect(x - 4, 50, 8, 18); } }
function towerDecal() { ctx.fillStyle = '#2a1f18'; ctx.fillRect(38, 8, 24, 12); ctx.fillStyle = '#3a2a1c'; ctx.fillRect(42, 40, 16, 10); ctx.fillStyle = 'rgba(0,0,0,0.1)'; ctx.fillRect(0, 94, 100, 6); }
// ---------- ground ----------
function ground3(c, opt = {}) { const R = 160, z0 = Math.floor((c.z - 40) / 2) * 2, z1 = c.z + R; const near = (x, z) => Math.hypot(x - c.x, z - c.z);
  for (let z = Math.max(-60, z0); z < Math.min(150, z1); z += 2) for (let x = -14; x < 14; x += 2) { const xc = x + 1, zc = z + 1, d = depth(c, [xc, 0, zc]); if (d < -3 || d > 190) continue;
      const ax = Math.abs(xc); let col; if (ax < 4) { const n = hash2(x, z); col = n < 0.5 ? '#8b7556' : n < 0.8 ? '#82694c' : '#937d5c'; } else if (ax < HX0) col = (Math.floor(x / 2) + Math.floor(z / 2)) % 2 ? '#a19a8e' : '#968f84'; else { const n = hash2(x + 3, z); col = n < 0.6 ? '#4f6a36' : '#587540'; }
      const y = ax >= 4 && ax < HX0 ? 0.14 : 0; const p = [[x, y, z], [x + 2, y, z], [x + 2, y, z + 2], [x, y, z + 2]];
      if (ax < 4 && d < 24) { cobbles(c, x, z, d); continue; }
      dlAdd(1e6 + d, () => poly3(c, p, fogged(shadeRGB(col, [0, 1, 0], [xc, 0, zc]), d), d < 30 ? 'rgba(0,0,0,0.12)' : null, 1)); }
  // curbs
  for (const sd of [-1, 1]) { const x = sd * 4; const d = depth(c, [x, 0.07, c.z + 20]); dlAdd(1e6 - 0.5 + Math.max(0, d) * 1e-6, () => { for (let z = Math.max(-60, z0); z < Math.min(150, z1); z += 2) { const dd = depth(c, [x, 0, z + 1]); if (dd < -2 || dd > 190) continue; if ((c.x - x) * sd < 0) continue; poly3(c, [[x, 0, z], [x, 0, z + 2], [x, 0.14, z + 2], [x, 0.14, z]], fogged(shadeRGB('#7d776c', [-sd, 0, 0], [x, 0.07, z + 1]), dd), null); } }); }
  // far fields (big flat quads)
  for (let z = -60; z < 400; z += 30) for (let x = -300; x < 300; x += 30) { if (Math.abs(x + 15) < 15 && z < 150) continue; if (x > -30 && x < 30 && z < 150 && z > -60 && Math.abs(x + 15) < 30) continue; const d = depth(c, [x + 15, 0, z + 15]); if (d < -40 || d > 420) continue;
    const col = hash2(x * 0.1, z * 0.1) < 0.5 ? '#4b6634' : '#526d3a'; dlAdd(1e6 + 500 + d, () => poly3(c, [[x, -0.02, z], [x + 30, -0.02, z], [x + 30, -0.02, z + 30], [x, -0.02, z + 30]], fogged(shadeRGB(col, [0, 1, 0], [x + 15, 0, z + 15]), d), null)); } }
// procedural cobblestones: jittered grid of rounded stones on a dark mortar bed (2 m tile)
function cobbles(c, x, z, d) { dlAdd(1e6 + d, () => { const R = rng(Math.floor(x * 131 + z * 7919) >>> 0), lit = shadeRGB('#5e5040', [0, 1, 0], [x + 1, 0, z + 1]); poly3(c, [[x, 0, z], [x + 2, 0, z], [x + 2, 0, z + 2], [x, 0, z + 2]], fogged(lit, d), null);
  const n = d < 12 ? 8 : 6; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const s = 2 / n, cx = x + (i + 0.5) * s + (j % 2 ? s * 0.3 : 0) + (R() - 0.5) * 0.03, cz = z + (j + 0.5) * s + (R() - 0.5) * 0.03, r = s * (0.44 + R() * 0.04), k = 0.92 + R() * 0.16; if (cx + r > x + 2.05) continue;
    const pts = []; for (let a = 0; a < 6; a++) { const th = a / 6 * Math.PI * 2 + R() * 0.3, rr = r * (0.85 + R() * 0.2); pts.push([cx + Math.cos(th) * rr, 0.02, Math.min(z + 2, cz + Math.sin(th) * rr)]); }
    const base = hex(['#8b7556', '#82694c', '#937d5c', '#7a6a58'][Math.floor(R() * 4)]).map(v => v * k), col = '#' + base.map(v => Math.round(Math.min(255, v)).toString(16).padStart(2, '0')).join('');
    poly3(c, pts, fogged(shadeRGB(col, [0, 1, 0], [cx, 0, cz]), d), null); } }); }
// blob shadow under a figure
function blob3(c, x, z, r = 0.55, a = 0.35) { const d = depth(c, [x, 0, z]); if (d < 0.3) return; dlAdd(1e6 - 1 + d * 1e-6, () => { ctx.save(); ctx.globalAlpha = a; poly3(c, [[x - r, 0.16, z - r], [x + r, 0.16, z - r], [x + r, 0.16, z + r], [x - r, 0.16, z + r]], '#000', null); ctx.restore(); }); }
// ---------- sky ----------
function sky3(c, t, opt = {}) { const hy = horizonY(c); const g = ctx.createLinearGradient(0, hy - 1400, 0, hy + 40); g.addColorStop(0, `rgb(${ENV.sky0.map(Math.round)})`); g.addColorStop(1, `rgb(${ENV.sky1.map(Math.round)})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  if (ENV.stars > 0.05) { const R = rng(3); for (let i = 0; i < 240; i++) { const az = R() * Math.PI * 2, el = 0.05 + R() * 1.2, p = P(c, [c.x + Math.sin(az) * 1000, c.y + Math.tan(el) * 1000 * 0.6, c.z + Math.cos(az) * 1000]); if (!p || p[1] > hy) continue; const s = R() < 0.1 ? 4 : 2.5, tw = 0.5 + 0.5 * Math.sin(t * 3 + i); ctx.fillStyle = `rgba(230,235,255,${(0.35 + 0.5 * R()) * tw * ENV.stars})`; ctx.fillRect(p[0], p[1], s, s); } }
  if (ENV.moon > 0.05) { const mp = P(c, [c.x + 260, c.y + 330, c.z + 600]); if (mp) { const r = c.f * 26 / mp[2] * (opt.moonK || 1); const gl = ctx.createRadialGradient(mp[0], mp[1], r * 0.8, mp[0], mp[1], r * 5); gl.addColorStop(0, 'rgba(190,210,255,0.35)'); gl.addColorStop(1, 'rgba(190,210,255,0)'); ctx.fillStyle = gl; ctx.fillRect(mp[0] - r * 5, mp[1] - r * 5, r * 10, r * 10);
      ctx.fillStyle = '#eef2ff'; ctx.beginPath(); ctx.arc(mp[0], mp[1], r, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(160,170,200,0.35)'; for (const [a, b, rr] of [[-0.3, -0.2, 0.22], [0.35, 0.1, 0.15], [-0.05, 0.4, 0.18]]) { ctx.beginPath(); ctx.arc(mp[0] + a * r, mp[1] + b * r, rr * r, 0, 7); ctx.fill(); } } }
  // blocky clouds
  const R = rng(12); for (let i = 0; i < 9; i++) { const x = (R() - 0.5) * 900 + t * 1.5, z = 350 + R() * 300, y = 90 + R() * 60, w = 40 + R() * 70; const a = P(c, [x - w, y, z]), b = P(c, [x + w, y + 10, z]); if (!a || !b) continue; ctx.fillStyle = ENV.mode === 'night' ? 'rgba(40,50,80,0.55)' : 'rgba(255,220,200,0.5)'; ctx.fillRect(Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])); } }
// ---------- ground fog (screen-space banks + sprites) ----------
function fogLayer(c, t, a = 0.5) { const R = rng(21); for (let i = 0; i < 26; i++) { const x = (R() - 0.5) * 24 + Math.sin(t * 0.1 + i) * 2, z = c.z + 6 + R() * 90, p = P(c, [x, 0.4, z]); if (!p) continue; const r = c.f * (3 + R() * 4) / p[2];
    const g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], r); const col = FOG.col.map(v => Math.min(255, v + 40)).join(','); g.addColorStop(0, `rgba(${col},${a * 0.35})`); g.addColorStop(1, `rgba(${col},0)`); ctx.save(); ctx.translate(p[0], p[1]); ctx.scale(2.6, 0.5); ctx.translate(-p[0], -p[1]); ctx.fillStyle = g; ctx.fillRect(p[0] - r, p[1] - r, r * 2, r * 2); ctx.restore(); } }
// ---------- bus ----------
function bus3(c, z, lights = 1) { const x0 = 0.6, x1 = 3.4, z0 = z, z1 = z + 10.5; blk(c, x0, 0.5, z0, x1, 3.3, z1, { side: '#e8c23a', top: '#d0d0d0', front: '#e8c23a', back: '#e8c23a' }, { emis: 0, after: () => {} });
  const bw = p => { if (p !== 'emis') return; ctx.fillStyle = lights ? 'rgba(255,216,138,0.9)' : '#334'; for (let i = 0; i < 6; i++) ctx.fillRect(4 + i * 16, 8, 13, 84); }; obox(c, [(x0 + x1) / 2, 2.25, (z0 + z1) / 2], [0, 0, 5.1], [0, 0.55, 0], [-(x1 - x0) / 2 - 0.02, 0, 0], '#1a2030', { decal: bw, decalB: bw, bias: -0.05 });
  blk(c, x0 + 0.3, 1.6, z0 - 0.03, x1 - 0.3, 2.9, z0, '#1a2030', { emis: 0.15 * lights, bias: -0.06 });
  blk(c, x0 - 0.02, 0.9, z0, x1 + 0.02, 1.2, z1, '#2a5aa0'); for (const zz of [z0 + 1.8, z1 - 2]) for (const xx of [x0 - 0.1, x1 - 0.3]) blk(c, xx, 0, zz - 0.55, xx + 0.4, 1.0, zz + 0.55, '#151515');
  for (const xx of [x0 + 0.4, x1 - 0.4]) { blk(c, xx - 0.25, 1.0, z0 - 0.06, xx + 0.25, 1.3, z0, '#ff3a2a', { emis: 0.8 }); emis3b(c, [xx, 1.15, z0 - 0.2], 1.0, '255,60,40', 0.6 * lights); } }
// ---------- world ----------
function town3(c, t, opt = {}) { SKIP = opt.skip || null; sky3(c, t, opt); ground3(c, opt);
  for (const h of HOUSES) bhouse3(c, h); for (let i = 0; i < LAMPS.length; i++) lamp3(c, i); for (const [x, z] of PALMS) if (Math.abs(z - c.z) < 150) palm3(c, x, z, 0.85);
  for (const [x, z, s] of TREES) { if (Math.abs(z - c.z) > 200) continue; tree3(c, x, z, s); } church3(c); nature3(c, t); strings3(c, t); lanterns3(c, t); if (!SKIP) fireflies3(c, t);
  if (!SKIP) ambientVFX(c, t); if (opt.people) opt.people(c); dlFlush(); if (opt.fog !== false) fogLayer(c, t, opt.fogA ?? 0.55); }
// ground mist (night) / floating sun dust (dawn): world-anchored emitters on a grid near the camera (distance culled)
function ambientVFX(c, t) { const z0 = Math.floor(c.z / 8) * 8;
  if (ENV.mode === 'night') for (let zz = z0 - 8; zz <= z0 + 48; zz += 8) emit3(c, t, { seed: 300 + zz, at: [0, 0.12, zz], shape: 'box', ext: [5.2, 0.05, 4], rate: 0.9, life: [7, 10], speed: [0.08, 0.2], dir: [1, 0.05, 0.3], spread: 0.8, size: [[0, 0.9], [1, 2.0]], squash: 0.6, alpha: [[0, 0], [0.35, 0.15], [1, 0]], col: '120,140,190', kind: 'smoke' });
  else for (let zz = z0 - 8; zz <= z0 + 24; zz += 8) emit3(c, t, { seed: 600 + zz, at: [c.x * 0.3, 1.5, zz], shape: 'box', ext: [4, 1.3, 4], rate: 16, life: [4, 6], speed: [0.02, 0.06], dir: [0.3, 1, 0.2], spread: 1.2, wobble: 0.16, wfreq: 0.6, size: 0.011, alpha: [[0, 0], [0.3, 0.6], [0.7, 0.6], [1, 0]], col: '255,228,185', add: 1, kind: 'spark', cull: 22 }); }
// lights for a camera: lamps within range + extras
function setLights(c, extra = []) { LIGHTS = []; if (ENV.mode === 'night') { for (let i = 0; i < LAMPS.length; i++) { const [x, z] = LAMPS[i], on = LAMPOFF(i); if (on < 0.05 || Math.abs(z - c.z) > 70) continue; LIGHTS.push({ p: [x + (x > 0 ? -0.55 : 0.55), 3.2, z], col: [1.0, 0.68, 0.36], r: 11, i: 1.25 * on }); } }
  if (ENV.mode === 'night') for (const s of STRINGS) { if (Math.abs(s.z - c.z) > 40) continue; LIGHTS.push({ p: catPt(s, 0.5), col: [1, 0.66, 0.38], r: 7, i: 0.45 }); }
  if (ENV.mode === 'night') for (const h of HOUSES) { if (h.dead || h.id === SKIP || !houseLit(h)) continue; for (let i = 0; i < h.win.length; i++) { const wz = winZ(h, i); if (Math.abs(wz - c.z) > 30) continue; LIGHTS.push({ p: [h.side * (HX0 - 0.4), 1.8, wz], col: [1, 0.62, 0.3], r: 3.5, i: 0.45 + 0.6 * WINOPEN(h, i) }); } }
  if (ENV.mode === 'night' && !PEDRO_H.dark && Math.abs(c.z - 41) < 40) LIGHTS.push({ p: [HX0 - 0.35, 2.55, doorZ(PEDRO_H) + 1.0], col: [1, 0.66, 0.36], r: 7, i: 1.3 });
  for (const e of extra) LIGHTS.push(e); }

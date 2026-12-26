const buf = document.createElement('canvas'); buf.width = W; buf.height = H; const bctx = buf.getContext('2d');
// ===== NIGHTMARE series: shared art (9:16) =====
const HERO = { top: '#34405e', shorts: '#232a3d', text: '', stripe: '#34405e', hair: 'curly', hairCol: '#2a1c14', shoe: '#e8e8ec', sock: false, piping: '#34405e', sleeve: 'long', sleeveCol: '#34405e' };
const PJ = Object.assign({}, HERO, { top: '#5b7fb8', shorts: '#5b7fb8', sleeveCol: '#5b7fb8', piping: '#5b7fb8', stripe: '#5b7fb8', shoe: '#d9dbe6' });
const OLD = { top: '#c9b48a', shorts: '#4a3b2a', text: '', stripe: '#c9b48a', hair: 'buzz', hairCol: '#cfcfcf', shoe: '#3a2a1a', sock: false, piping: '#c9b48a', sleeve: 'long', sleeveCol: '#c9b48a', mus: true, wrinkles: true, skin: '#f1ece4' };
const P_STAND = { tor: -90, head: 2, fx: 0.4, lL1: 96, lL2: 92, lR1: 84, lR2: 88, aL1: 100, aL2: 94, aR1: 80, aR2: 86 };
const P_FRONT = { tor: -90, head: 0, fx: 0, lL1: 97, lL2: 92, lR1: 83, lR2: 88, aL1: 112, aL2: 98, aR1: 68, aR2: 82 };
const P_AIM = { tor: -88, head: -4, fx: 0.7, lL1: 104, lL2: 92, lR1: 76, lR2: 88, aL1: 130, aL2: 60, aR1: -150, aR2: -60 };
const P_THROW = { tor: -80, head: -2, fx: 0.7, lL1: 108, lL2: 96, lR1: 70, lR2: 84, aL1: 150, aL2: 110, aR1: -20, aR2: -10 };
const P_SITG = { tor: -70, head: 10, fx: 0.5, lL1: 4, lL2: 0, lR1: 10, lR2: 4, aL1: 150, aL2: 100, aR1: 120, aR2: 80 };
const P_TENSE = { tor: -88, head: -6, fx: 0.6, lL1: 104, lL2: 90, lR1: 76, lR2: 90, aL1: 140, aL2: 60, aR1: 40, aR2: 120 };
const P_ROCK = { tor: -96, head: 8, fx: 0.5, lL1: 0, lL2: 90, lR1: 8, lR2: 96, aL1: 70, aL2: 10, aR1: 60, aR2: 0 };
const P_GRAB = { tor: -86, head: 4, fx: 0.7, lL1: 0, lL2: 90, lR1: 8, lR2: 96, aL1: 70, aL2: 10, aR1: 6, aR2: -4 };
const hip = (footY, s) => footY - 132 * s;

// ---------- sky / night ----------
function nightSky(top = '#060a18', mid = '#0f1a33', bot = '#22304a', y1 = H) { const g = ctx.createLinearGradient(0, 0, 0, y1); g.addColorStop(0, top); g.addColorStop(0.6, mid); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.fillRect(0, 0, W, y1); }
function stars(t, seed = 5, n = 160, y1 = 1100, a = 1) { const R = rng(seed); for (let i = 0; i < n; i++) { const x = R() * W, y = R() * y1, r = 0.8 + R() * 2.2, tw = 0.55 + 0.45 * Math.sin(t * (1 + R() * 2) + i); ctx.fillStyle = `rgba(220,230,255,${a * tw * (0.35 + 0.65 * R())})`; ctx.fillRect(x, y, r, r); } }
function moon(x, y, r, glow = 1) {
  const g = ctx.createRadialGradient(x, y, r * 0.6, x, y, r * 4.2); g.addColorStop(0, `rgba(210,225,255,${0.35 * glow})`); g.addColorStop(1, 'rgba(210,225,255,0)'); ctx.fillStyle = g; ctx.fillRect(x - r * 5, y - r * 5, r * 10, r * 10);
  ctx.fillStyle = '#e9eef8'; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  ctx.fillStyle = 'rgba(150,165,195,0.35)'; const R = rng(9); for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.arc(x + (R() - 0.5) * r * 1.3, y + (R() - 0.5) * r * 1.3, r * (0.07 + R() * 0.13), 0, 7); ctx.fill(); }
  const s = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.2, x, y, r); s.addColorStop(0.6, 'rgba(0,0,0,0)'); s.addColorStop(1, 'rgba(40,50,80,0.35)'); ctx.fillStyle = s; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
}
function fog(t, y, h, a = 0.35, seed = 2, col = '170,190,220') { const R = rng(seed); for (let i = 0; i < 9; i++) { const w = 500 + R() * 700, x = ((R() * W * 1.6 + t * (12 + R() * 20)) % (W + w)) - w / 2, yy = y + R() * h; const g = ctx.createRadialGradient(x, yy, 0, x, yy, w / 2); g.addColorStop(0, `rgba(${col},${a * (0.5 + 0.5 * R())})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.save(); ctx.translate(x, yy); ctx.scale(1, 0.25); ctx.translate(-x, -yy); ctx.fillRect(x - w / 2, yy - w / 2, w, w); ctx.restore(); } }
// rows of swaying grass, far to near
function grassField(t, horizon, opt = {}) {
  const wind = opt.wind ?? 1, still = opt.still || 0;
  const g = ctx.createLinearGradient(0, horizon, 0, H); g.addColorStop(0, opt.far || '#1b2b2a'); g.addColorStop(1, opt.near || '#0b1512'); ctx.fillStyle = g; ctx.fillRect(0, horizon, W, H - horizon);
  const rows = opt.rows || 14; const R = rng(opt.seed || 11);
  for (let r = 0; r < rows; r++) { const u = r / (rows - 1), y = horizon + Math.pow(u, 1.8) * (H - horizon) + 6, hgt = 8 + 120 * Math.pow(u, 1.6), n = Math.round(90 - 40 * u), lw = 1 + 4.5 * u;
    const lum = 30 + 45 * u; ctx.strokeStyle = `rgb(${lum * 0.55},${lum * 0.85},${lum * 0.75})`; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.beginPath();
    for (let i = 0; i < n; i++) { const x = (i + R()) / n * (W + 80) - 40, h0 = hgt * (0.6 + 0.6 * R()), sw = (1 - still) * wind * Math.sin(t * 1.4 + x * 0.004 + r) * (6 + 18 * u) + (R() - 0.5) * 10 * u;
      ctx.moveTo(x, y); ctx.quadraticCurveTo(x + sw * 0.4, y - h0 * 0.6, x + sw, y - h0); }
    ctx.stroke();
    if (opt.moonlit && u > 0.3) { ctx.strokeStyle = `rgba(170,200,230,${0.12 * u})`; ctx.lineWidth = lw * 0.5; ctx.stroke(); } }
}
function horizonTrees(y, seed = 4, col = '#0c1514') { const R = rng(seed); ctx.fillStyle = col; for (let i = 0; i < 7; i++) { const x = R() * W, s = 0.5 + R() * 0.9; ctx.beginPath(); ctx.ellipse(x, y - 34 * s, 46 * s, 30 * s, 0, 0, 7); ctx.ellipse(x + 30 * s, y - 26 * s, 30 * s, 22 * s, 0, 0, 7); ctx.fill(); ctx.fillRect(x - 3, y - 20 * s, 6, 20 * s); }
  // palms (moriche) typical of the llanos
  for (let i = 0; i < 4; i++) { const x = R() * W, s = 0.6 + R() * 0.6; ctx.strokeStyle = col; ctx.lineWidth = 5 * s; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 6 * s, y - 60 * s, x + 2 * s, y - 120 * s); ctx.stroke(); ctx.lineWidth = 4 * s; for (let k = 0; k < 7; k++) { const a = -Math.PI + k * Math.PI / 6; ctx.beginPath(); ctx.moveTo(x + 2 * s, y - 120 * s); ctx.quadraticCurveTo(x + Math.cos(a) * 30 * s, y - 135 * s + Math.sin(a) * 10 * s, x + Math.cos(a) * 55 * s, y - 112 * s - Math.sin(a) * 8 * s); ctx.stroke(); } } }
// farmhouse (hato) far away or close
function farmhouse(x, y, s, lit = 1, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#141a20'; ctx.fillRect(-160, -150, 320, 150);
  ctx.fillStyle = '#0e1216'; ctx.beginPath(); ctx.moveTo(-200, -140); ctx.lineTo(0, -250); ctx.lineTo(200, -140); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#20262e'; for (let i = -190; i < 200; i += 26) { ctx.beginPath(); ctx.moveTo(i, -140 - (i < 0 ? (i + 200) * 0.55 : (200 - i) * 0.55) * 0.98); ctx.lineTo(i + 3, -140); ctx.lineTo(i + 5, -140); ctx.lineTo(i + 2, -140 - (i < 0 ? (i + 200) * 0.55 : (200 - i) * 0.55) * 0.98); ctx.fill(); }
  ctx.fillStyle = '#0a0d10'; ctx.fillRect(-160, -6, 320, 6); ctx.fillRect(-190, -140, 8, 140); ctx.fillRect(182, -140, 8, 140);
  const fl = 0.85 + 0.15 * Math.sin(t * 9) * Math.sin(t * 3.7);
  if (lit > 0) { const g = ctx.createRadialGradient(-70, -80, 5, -70, -80, 260); g.addColorStop(0, `rgba(255,170,70,${0.45 * lit * fl})`); g.addColorStop(1, 'rgba(255,170,70,0)'); ctx.fillStyle = g; ctx.fillRect(-340, -340, 540, 520); }
  ctx.fillStyle = lit > 0 ? `rgba(255,${180 + 30 * fl},90,${0.25 + 0.75 * lit})` : '#1a1f25'; ctx.fillRect(-100, -110, 60, 54);
  ctx.strokeStyle = '#0a0d10'; ctx.lineWidth = 6; ctx.strokeRect(-100, -110, 60, 54); ctx.beginPath(); ctx.moveTo(-70, -110); ctx.lineTo(-70, -56); ctx.moveTo(-100, -83); ctx.lineTo(-40, -83); ctx.stroke();
  ctx.fillStyle = '#07090b'; ctx.fillRect(30, -120, 64, 120);
  ctx.restore();
}
// ---------- the world map + dart ----------
function mapProj(lon, lat, box) { return [box.x + (lon + 180) / 360 * box.w, box.y + (90 - lat) / 180 * box.h]; }
function drawWorld(box, opt = {}) {
  ctx.save(); ctx.beginPath(); ctx.rect(box.x, box.y, box.w, box.h); ctx.clip();
  const g = ctx.createLinearGradient(box.x, box.y, box.x, box.y + box.h); g.addColorStop(0, opt.sea0 || '#d9cfb4'); g.addColorStop(1, opt.sea1 || '#cbbf9f'); ctx.fillStyle = g; ctx.fillRect(box.x, box.y, box.w, box.h);
  ctx.strokeStyle = 'rgba(90,70,40,0.18)'; ctx.lineWidth = Math.max(1, box.w / 900);
  for (let lo = -180; lo <= 180; lo += 30) { const a = mapProj(lo, 90, box), b = mapProj(lo, -90, box); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  for (let la = -60; la <= 60; la += 30) { const a = mapProj(-180, la, box), b = mapProj(180, la, box); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  const ring = r => { ctx.beginPath(); r.forEach(([lo, la], i) => { const p = mapProj(lo, la, box); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.closePath(); };
  ctx.fillStyle = opt.land || '#7d8f5e'; ctx.strokeStyle = 'rgba(50,40,20,0.55)'; ctx.lineWidth = Math.max(1.2, box.w / 700);
  for (const r of LAND) { ring(r); ctx.fill(); ctx.stroke(); }
  if (opt.ven > 0 || opt.jp > 0) { const a = opt.ven || opt.jp; for (const r of LAND) { let cx = 0, cy = 0; for (const [lo, la] of r) { cx += lo; cy += la; } cx /= r.length; cy /= r.length; if (cx > 128 && cx < 147 && cy > 30 && cy < 46) { ring(r); ctx.fillStyle = `rgba(200,30,30,${a})`; ctx.fill(); ctx.lineWidth = Math.max(2, box.w / 300); ctx.strokeStyle = `rgba(90,0,0,${a})`; ctx.stroke(); } } }
  // paper texture
  const R = rng(3); ctx.fillStyle = 'rgba(80,60,30,0.05)'; for (let i = 0; i < 260; i++) ctx.fillRect(box.x + R() * box.w, box.y + R() * box.h, 2 + R() * 6, 2 + R() * 6);
  ctx.restore();
  ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = Math.max(4, box.w / 90); ctx.strokeRect(box.x, box.y, box.w, box.h);
}
const VEN = [-66.2, 7.6]; // dart lands in the llanos, Venezuela
function dart(x, y, s, rot, wob = 0) { // tip at (x,y), pointing along rot (radians), body extends backwards
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot + wob); ctx.scale(s, s);
  ctx.fillStyle = '#c9ccd4'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-26, -4); ctx.lineTo(-26, 4); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#2b2f3a'; ctx.fillRect(-70, -7, 46, 14); ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.fillRect(-68, -5, 42, 3);
  ctx.fillStyle = '#d8312a'; ctx.fillRect(-100, -3, 32, 6);
  ctx.fillStyle = '#d8312a'; ctx.strokeStyle = INK; ctx.lineWidth = 2; for (const sg of [-1, 1]) { ctx.beginPath(); ctx.moveTo(-96, 0); ctx.lineTo(-136, sg * 26); ctx.lineTo(-150, sg * 24); ctx.lineTo(-128, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  ctx.restore();
}
// ---------- bedroom ----------
function bedroom(t, opt = {}) {
  const lamp = opt.lamp ?? 1, day = opt.day || 0;
  const wall = ctx.createLinearGradient(0, 0, 0, 1350); wall.addColorStop(0, mixC('#1a2036', '#c9b79a', day)); wall.addColorStop(1, mixC('#141a2c', '#b5a283', day)); ctx.fillStyle = wall; ctx.fillRect(-600, -1500, W + 1200, 2850);
  // wallpaper stripes
  ctx.fillStyle = `rgba(255,255,255,${0.025 + 0.03 * day})`; for (let x = -540; x < W + 600; x += 90) ctx.fillRect(x, -1500, 40, 2850);
  // window with moon / sun
  ctx.save(); const wx = 760, wy = 250; ctx.fillStyle = day ? mixC('#0b1430', '#f5d9a8', day) : '#0b1430'; ctx.fillRect(wx, wy, 250, 330); ctx.beginPath(); ctx.rect(wx, wy, 250, 330); ctx.clip();
  if (!day) { stars(t, 8, 30, 600, 0.8); moon(wx + 170, wy + 90, 34, 0.6); } else { ctx.fillStyle = `rgba(255,240,200,${day})`; ctx.beginPath(); ctx.arc(wx + 80, wy + 260, 60, 0, 7); ctx.fill(); }
  if (opt.window) opt.window(wx, wy);
  ctx.restore(); ctx.strokeStyle = '#2a2018'; ctx.lineWidth = 16; ctx.strokeRect(wx, wy, 250, 330); ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(wx + 125, wy); ctx.lineTo(wx + 125, wy + 330); ctx.moveTo(wx, wy + 165); ctx.lineTo(wx + 250, wy + 165); ctx.stroke();
  // curtain
  ctx.fillStyle = mixC('#3a1f2a', '#8a4a4a', day); ctx.beginPath(); ctx.moveTo(735, 220); ctx.quadraticCurveTo(700, 450, 740, 620); ctx.lineTo(780, 620); ctx.quadraticCurveTo(760, 420, 790, 220); ctx.closePath(); ctx.fill();
  // floor
  const fl = ctx.createLinearGradient(0, 1350, 0, H); fl.addColorStop(0, mixC('#2a1d16', '#7a5a3e', day)); fl.addColorStop(1, mixC('#120c09', '#5a3f2a', day)); ctx.fillStyle = fl; ctx.fillRect(0, 1350, W, H - 1350);
  ctx.strokeStyle = 'rgba(0,0,0,0.3)'; ctx.lineWidth = 3; for (let i = 0; i < 9; i++) { const y = 1350 + Math.pow(i / 8, 1.6) * 570; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(0, 1340, W, 14);
  // the map on the wall (always the same spot)
  const box = opt.mapBox || { x: 90, y: 200, w: 600, h: 300 };
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(box.x + 12, box.y + 14, box.w, box.h);
  drawWorld(box, { ven: opt.ven || 0 });
  // pins: earlier darts? none yet (episode 1)
  // bed
  ctx.fillStyle = '#3a2618'; rrect(60, 1180, 760, 60, 14); ctx.fill(); ctx.fillRect(60, 1000, 34, 420); ctx.fillRect(786, 1100, 34, 320);
  ctx.fillStyle = mixC('#2d3d63', '#5b7fb8', day * 0.6); rrect(90, 1110, 720, 110, 30); ctx.fill();
  ctx.fillStyle = '#e8e6f0'; rrect(110, 1060, 190, 80, 34); ctx.fill();
  // nightstand + lamp
  ctx.fillStyle = '#2e1f15'; ctx.fillRect(860, 1150, 160, 200); ctx.fillStyle = '#3c2a1d'; ctx.fillRect(850, 1140, 180, 20);
  ctx.fillStyle = '#c9b48a'; ctx.beginPath(); ctx.moveTo(900, 1000); ctx.lineTo(980, 1000); ctx.lineTo(1000, 1070); ctx.lineTo(880, 1070); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#20160f'; ctx.fillRect(935, 1070, 10, 70);
  if (lamp > 0) { const g = ctx.createRadialGradient(940, 1060, 10, 940, 1060, 900); g.addColorStop(0, `rgba(255,190,110,${0.38 * lamp})`); g.addColorStop(0.5, `rgba(255,170,90,${0.12 * lamp})`); g.addColorStop(1, 'rgba(255,170,90,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
  ctx.fillStyle = `rgba(4,6,16,${0.35 * (1 - lamp) * (1 - day)})`; ctx.fillRect(0, 0, W, H);
  return box;
}
function blanket(day = 0, x0 = 360) { ctx.fillStyle = mixC('#2d3d63', '#5b7fb8', day * 0.6); ctx.beginPath(); ctx.moveTo(x0, 1060); ctx.quadraticCurveTo(520, 1020, 800, 1080); ctx.lineTo(810, 1220); ctx.lineTo(x0 + 10, 1220); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(330, 1090); ctx.quadraticCurveTo(450, 1130, 600, 1080); ctx.stroke(); }
function mixC(a, b, u) { const p = s => [1, 3, 5].map(i => parseInt(s.substr(i, 2), 16)); const A = p(a), B = p(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], clamp(u)))).join(',')})`; }
// ---------- characters ----------
function hero(x, footY, s, pose, look = {}) { drawMan(x, hip(footY, s), s, pose, Object.assign({}, HERO, look)); }
// sombrero llanero (wide straw brim, dark band)
function llaneroHat(x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.fillStyle = '#b89a5e'; ctx.strokeStyle = INK; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.ellipse(0, 0, 112, 22, 0, 0, 7); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-52, -2); ctx.quadraticCurveTo(-50, -66, 0, -70); ctx.quadraticCurveTo(50, -66, 52, -2); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#3a2412'; ctx.fillRect(-52, -20, 104, 14); ctx.strokeStyle = 'rgba(80,60,20,0.35)'; ctx.lineWidth = 2; for (let i = -100; i < 110; i += 14) { ctx.beginPath(); ctx.moveTo(i, -6); ctx.lineTo(i + 6, 8); ctx.stroke(); } ctx.restore(); }
function oldMan(x, footY, s, pose, look = {}, hatRot = 0) { const hy = hip(footY, s); drawMan(x, hy, s, pose, Object.assign({}, OLD, look)); }
// El Silbón: very tall, thin, tattered pale clothes, wide hat, face always in shadow, sack of bones over the shoulder
function silbon(x, footY, s, t, opt = {}) {
  const sway = Math.sin(t * 1.1) * 0.025 * (opt.sway ?? 1), walk = opt.walk || 0, ph = t * 2.2;
  ctx.save(); ctx.translate(x, footY); ctx.scale(s * (opt.flip || 1), s); ctx.rotate(sway);
  const hipY = -560, shY = -1020, headY = -1110;
  const legA = walk * Math.sin(ph) * 0.22, legB = -legA;
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const leg = (dx, a) => { ctx.save(); ctx.translate(dx, hipY); ctx.rotate(a); ctx.strokeStyle = '#05060a'; ctx.lineWidth = 46; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 560); ctx.stroke(); ctx.strokeStyle = opt.cloth || '#8f8a7c'; ctx.lineWidth = 34; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(4, 470); ctx.stroke();
    // ragged trouser hem
    ctx.fillStyle = opt.cloth || '#8f8a7c'; ctx.beginPath(); ctx.moveTo(-20, 440); for (let i = 0; i <= 6; i++) ctx.lineTo(-20 + i * 7, 470 + (i % 2) * 26); ctx.lineTo(22, 440); ctx.fill(); ctx.strokeStyle = '#05060a'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(2, 500); ctx.lineTo(0, 560); ctx.lineTo(24, 562); ctx.stroke(); ctx.restore(); };
  leg(-26, legA); leg(26, legB);
  // sack behind (over right shoulder)
  if (opt.sack !== false) { ctx.save(); ctx.translate(120, shY + 60); ctx.rotate(0.15 + sway * 2); ctx.fillStyle = '#5a4a32'; ctx.strokeStyle = '#05060a'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-40, -60); ctx.quadraticCurveTo(140, -40, 150, 180); ctx.quadraticCurveTo(120, 330, 10, 320); ctx.quadraticCurveTo(-90, 300, -70, 120); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(0,0,0,0.3)'; ctx.lineWidth = 5; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-50 + i * 40, 0); ctx.quadraticCurveTo(-30 + i * 40, 150, -40 + i * 40, 300); ctx.stroke(); }
    // bones poking out
    ctx.fillStyle = '#ddd6c4'; ctx.strokeStyle = '#05060a'; ctx.lineWidth = 5; for (const [bx, by, br] of [[-30, -80, -0.6], [10, -95, -0.2], [50, -70, 0.4]]) { ctx.save(); ctx.translate(bx, by); ctx.rotate(br); ctx.fillRect(-6, -50, 12, 60); ctx.strokeRect(-6, -50, 12, 60); ctx.beginPath(); ctx.arc(-7, -52, 9, 0, 7); ctx.arc(7, -52, 9, 0, 7); ctx.fill(); ctx.restore(); }
    ctx.restore(); }
  // torso: tattered shirt, long and thin
  ctx.fillStyle = opt.shirt || '#bdb6a3'; ctx.strokeStyle = '#05060a'; ctx.lineWidth = 12;
  ctx.beginPath(); ctx.moveTo(-70, shY); ctx.lineTo(70, shY); ctx.lineTo(56, hipY + 40);
  for (let i = 0; i <= 8; i++) ctx.lineTo(56 - i * 14, hipY + 40 + (i % 2 ? 34 : 4) + (i % 3) * 8); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 6; for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * 22, shY + 30); ctx.lineTo(i * 18, hipY + 20); ctx.stroke(); }
  // stains
  ctx.fillStyle = 'rgba(70,55,40,0.35)'; ctx.beginPath(); ctx.ellipse(-20, -800, 30, 50, 0.3, 0, 7); ctx.ellipse(30, -650, 22, 30, -0.4, 0, 7); ctx.fill();
  // arms: long, almost to the knees
  const arm = (sx, a1, a2, len = 330) => { ctx.save(); ctx.translate(sx, shY + 20); ctx.rotate(a1); ctx.strokeStyle = '#05060a'; ctx.lineWidth = 30; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, len); ctx.stroke(); ctx.strokeStyle = opt.shirt || '#bdb6a3'; ctx.lineWidth = 20; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, len * 0.8); ctx.stroke();
    ctx.translate(0, len); ctx.rotate(a2); ctx.strokeStyle = '#05060a'; ctx.lineWidth = 18; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, len * 0.85); ctx.stroke();
    // long fingers
    ctx.translate(0, len * 0.85); ctx.lineWidth = 7; for (let f = -2; f <= 2; f++) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(f * 8, 40, f * 12, 82 - Math.abs(f) * 10); ctx.stroke(); } ctx.restore(); };
  arm(-66, opt.aL1 ?? 0.08 + Math.sin(t * 0.9) * 0.03, opt.aL2 ?? -0.05);
  arm(66, opt.aR1 ?? -0.35, opt.aR2 ?? 2.85, 280); // holding the sack
  // neck + head in shadow
  ctx.fillStyle = '#05060a'; ctx.fillRect(-16, shY - 70, 32, 80);
  ctx.beginPath(); ctx.ellipse(0, headY, 58, 72, 0, 0, 7); ctx.fill();
  // hat (wide brim), tilted
  ctx.save(); ctx.translate(0, headY - 48); ctx.rotate(opt.hatRot ?? -0.05); ctx.fillStyle = '#1b1712'; ctx.strokeStyle = '#05060a'; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.ellipse(0, 0, 190, 34, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-80, -4); ctx.quadraticCurveTo(-76, -120, 0, -126); ctx.quadraticCurveTo(76, -120, 80, -4); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.beginPath(); ctx.ellipse(-60, -4, 90, 10, 0, 0, 7); ctx.fill(); ctx.restore();
  // faint eyes only when asked (never a full face)
  if (opt.eyes) { ctx.fillStyle = `rgba(230,235,255,${opt.eyes})`; ctx.beginPath(); ctx.ellipse(-18, headY + 4, 7, 4, 0, 0, 7); ctx.ellipse(18, headY + 4, 7, 4, 0, 0, 7); ctx.fill(); }
  ctx.restore();
}
function silhouette(fn, col = 'brightness(0)') { ctx.save(); ctx.filter = col; fn(); ctx.restore(); }
// dog (perro llanero), lying or barking
function dog(x, y, s, mode, t, dir = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const bark = mode === 'bark', lie = mode === 'lie', jump = bark ? Math.abs(Math.sin(t * 9)) * 14 : 0;
  ctx.translate(0, -jump);
  const C = '#6b4a2b', D = '#3e2a17';
  ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.fillStyle = C;
  if (!lie) { for (const lx of [-50, -30, 36, 54]) { ctx.strokeStyle = INK; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(lx, -40); ctx.lineTo(lx + (bark ? Math.sin(t * 18 + lx) * 4 : 0), 0); ctx.stroke(); ctx.strokeStyle = C; ctx.lineWidth = 8; ctx.stroke(); } }
  ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(0, lie ? -22 : -58, 78, lie ? 24 : 30, 0, 0, 7); ctx.fill(); ctx.stroke();
  // tail
  ctx.lineWidth = 9; ctx.strokeStyle = INK; ctx.beginPath(); ctx.moveTo(-74, lie ? -26 : -66); ctx.quadraticCurveTo(-110, lie ? -30 : -100 - Math.sin(t * 12) * 10 * (bark ? 1 : 0), -100, lie ? -10 : -118); ctx.stroke(); ctx.strokeStyle = C; ctx.lineWidth = 5; ctx.stroke();
  // head
  ctx.save(); ctx.translate(lie ? 82 : 82, lie ? -34 : -92); ctx.rotate(bark ? -0.25 + Math.sin(t * 9) * 0.08 : lie ? 0.1 : 0);
  ctx.fillStyle = C; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(0, 0, 36, 30, 0, 0, 7); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(36, 10, 26, 15, 0, 0, 7); ctx.fill(); ctx.stroke();
  if (bark) { const o = 6 + 8 * Math.abs(Math.sin(t * 9)); ctx.fillStyle = '#3a1414'; ctx.beginPath(); ctx.moveTo(18, 16); ctx.lineTo(62, 14 + o); ctx.lineTo(30, 24 + o); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(60, 4, 6, 0, 7); ctx.fill();
  if (lie && mode !== 'alert') { ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(8, -2, 7, 0.2, Math.PI - 0.2); ctx.stroke(); } else { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(10, -4, 8, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(13, -4, 4, 0, 7); ctx.fill(); }
  ctx.fillStyle = D; ctx.beginPath(); ctx.moveTo(-14, -20); ctx.quadraticCurveTo(-30, 10, -18, 30); ctx.quadraticCurveTo(-6, 6, -2, -24); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.restore(); ctx.restore();
}
// musical whistle notes drifting (rising scale)
function notes(t, t0, x0, y0, dx, dy, scale, a = 1, n = 7, gap = 0.34) { for (let i = 0; i < n; i++) { const k = t - t0 - i * gap; if (k < 0) continue; const al = a * clamp(k / 0.15) * clamp(1 - (k - 1.6) / 0.8); if (al <= 0) continue; const x = x0 + dx * i + Math.sin(k * 3 + i) * 14, y = y0 + dy * i - k * 40;
  ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale); ctx.globalAlpha = al; ctx.fillStyle = '#dfe9ff'; ctx.shadowColor = 'rgba(160,200,255,0.9)'; ctx.shadowBlur = 20; ctx.beginPath(); ctx.ellipse(0, 0, 16, 12, -0.4, 0, 7); ctx.fill(); ctx.fillRect(12, -64, 5, 64); ctx.beginPath(); ctx.moveTo(17, -64); ctx.quadraticCurveTo(40, -44, 30, -20); ctx.lineTo(28, -26); ctx.quadraticCurveTo(32, -44, 17, -52); ctx.fill(); ctx.restore(); } }
// ---------- text ----------
function T(s, x, y, size, col = '#fff', o = {}) { ctx.save(); ctx.font = `${o.w || 900} ${size}px ${o.f || 'Inter'}`; ctx.textAlign = o.al || 'center'; ctx.textBaseline = 'middle'; if (o.track) ctx.letterSpacing = o.track + 'px'; ctx.globalAlpha *= o.a ?? 1;
  if (o.glow) { ctx.shadowColor = o.glow; ctx.shadowBlur = o.gb || 30; } if (o.stroke) { ctx.lineJoin = 'round'; ctx.lineWidth = size * 0.14; ctx.strokeStyle = o.stroke; ctx.strokeText(s, x, y); } ctx.fillStyle = col; ctx.fillText(s, x, y); ctx.restore(); }
// word-synced caption (karaoke-lite): shows the current line, highlights the spoken word
function caption(t, ids, y = 1560, opt = {}) {
  for (const id of ids) { const L = LINES[id]; if (!L || t < L.t0 - 0.05 || t > L.t1 + 0.35) continue;
    const ws = L.words, old = L.voice === 'em_alex'; // split long lines into chunks of <= 4 words
    const chunks = []; let cur = []; for (const w of ws) { cur.push(w); if (cur.length >= 3 || /[.,?!…]$/.test(w[0])) { chunks.push(cur); cur = []; } } if (cur.length) chunks.push(cur);
    let ch = chunks.find(c => t < c[c.length - 1][2] + 0.12) || chunks[chunks.length - 1];
    if (t > L.t1 + 0.25) return; const a = clamp((t - ch[0][1] + 0.08) / 0.1);
    ctx.save(); ctx.font = `900 ${opt.size || 78}px Inter`; const sp = ctx.measureText(' ').width; const wds = ch.map(w => w[0].toUpperCase()); const tw = wds.reduce((s, w) => s + ctx.measureText(w).width, 0) + sp * (wds.length - 1);
    const fit = Math.min(1, 940 / tw); let x = W / 2 - tw / 2; const pop = eBack(clamp((t - ch[0][1]) / 0.18));
    ctx.translate(W / 2, y); ctx.scale((0.85 + 0.15 * pop) * fit, (0.85 + 0.15 * pop) * fit); ctx.translate(-W / 2, -y);
    ch.forEach((w, i) => { const on = t >= w[1] - 0.03; const ww = ctx.measureText(wds[i]).width; T(wds[i], x + ww / 2, y, opt.size || 78, on ? ({ bf_emma: '#9fd6ff', af_sky: '#ffc2d6', af_nicole: '#ff4a4a' }[L.voice] || '#ffffff') : 'rgba(255,255,255,0.45)', { stroke: '#05060a', a }); x += ww + sp; });
    ctx.restore(); }
}

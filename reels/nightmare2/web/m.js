// ===== NIGHTMARE #2 · KUCHISAKE-ONNA (one episode) =====
const LT = id => LINES[id].t0, LE = id => LINES[id].t1;
function WD(id, pre, n = 0) { const ws = LINES[id].words.filter(w => w[0].toLowerCase().replace(/[^a-z0-9]/g, '').startsWith(pre)); if (!ws.length) throw new Error('WD ' + id + ' ' + pre); return ws[Math.min(n, ws.length - 1)][1]; }
const M = (() => { const throwT = WD('a1', 'throw') + 0.15, hitT = throwT + 0.32, jpT = WD('a3', 'japan'), gifuT = WD('a3', 'gifu'), sleepT = LE('a3') + 0.2, titleT = sleepT + 0.65, wakeT = LT('b1') - 0.3, droneT = WD('b1', 'the') - 0.25,
  kidsT = LT('b2') - 0.15, teachT = LT('b3') - 0.15, candyT = LT('b4') - 0.15, emptyT = LT('c1') - 0.25, waterT = LT('c2') - 0.2, ladyT = WD('c2', 'woman'), turnT = WD('c3', 'turn') - 0.1, nobodyT = WD('c3', 'nobody'), backT = WD('c4', 'back') - 0.15, frontT = WD('c4', 'front'),
  prettyT = LT('d1') - 0.15, sayT = LT('d2') - 0.15, yesT = WD('d2', 'yes'), maskT = LT('d3') - 0.15, pullT = WD('d3', 'pull'), evenT = LT('d4') - 0.1, smileT = LT('d5') - 0.1, rulesT = LT('d6') - 0.15, avgT = LT('d7') - 0.25, frozeT = LT('d8') - 0.1, ranT = WD('d8', 'ran'),
  runT = ranT + 0.35, lookT = LT('e2') - 0.15, candyThrow = WD('e2', 'threw'), stopT = LT('e3') - 0.15, doorT = LT('e4') - 0.15, flashT = LE('e4') + 0.2, bedT = LT('f1') - 0.45, maskS = WD('f2', 'white'), endT = LE('f2') + 0.7, DUR = endT + 5.4;
  return { throwT, hitT, jpT, gifuT, sleepT, titleT, wakeT, droneT, kidsT, teachT, candyT, emptyT, waterT, ladyT, turnT, nobodyT, backT, frontT, prettyT, sayT, yesT, maskT, pullT, evenT, smileT, rulesT, avgT, frozeT, ranT, runT, lookT, candyThrow, stopT, doorT, flashT, bedT, maskS, endT, DUR }; })();
const DUR = M.DUR;
const CUTS = [M.hitT + 0.3, M.sleepT, M.titleT, M.wakeT, M.droneT, M.kidsT, M.teachT, M.candyT, M.emptyT, M.waterT, M.turnT, M.prettyT, M.sayT, M.maskT, M.rulesT, M.avgT, M.frozeT, M.runT, M.lookT, M.stopT, M.doorT, M.bedT, M.endT];
const CAP_IDS = Object.keys(LINES);
// ---------- cast ----------
const KID = (top, extra = {}) => Object.assign({}, HERO, { top, sleeveCol: top, piping: top, stripe: top, shorts: '#22305a', cap: '#f2c62a', hair: 'flat', hairCol: '#1a1410', shoe: '#e8e8ec', sleeve: 'short' }, extra);
const KIDS = [KID('#f4f4f0'), KID('#e8a0b4', { hair: 'long' }), KID('#9cc8e8'), KID('#f4f4f0', { shorts: '#7a1c24' }), KID('#f0d070'), KID('#a8d8a0', { hair: 'long', shorts: '#7a1c24' })];
const GIRL = KID('#e8a0b4', { hair: 'long', shorts: '#7a1c24', expr: 'serious' });
const TEACH = Object.assign({}, HERO, { top: '#7d6a8e', sleeveCol: '#7d6a8e', piping: '#7d6a8e', stripe: '#7d6a8e', shorts: '#2e2e3c', hair: 'long', hairCol: '#1c1612', glasses: true, shoe: '#2a2220', sleeve: 'long' });
const P_WALKF = ph => ({ tor: -90, head: 0, fx: 0, lL1: 97 + 5 * Math.sin(ph), lL2: 92, lR1: 83 - 5 * Math.sin(ph), lR2: 88, aL1: 104 + 10 * Math.sin(ph), aL2: 96, aR1: 76 + 10 * Math.sin(ph), aR2: 84 });
const P_POINT = { tor: -90, head: 2, fx: 0.2, lL1: 97, lL2: 92, lR1: 83, lR2: 88, aL1: 110, aL2: 98, aR1: -20, aR2: -10 };
const P_NERV = { tor: -88, head: 6, fx: 0, lL1: 100, lL2: 94, lR1: 80, lR2: 86, aL1: 150, aL2: 60, aR1: 30, aR2: 120 };
const PIER = { x0: -3.0, x1: -1.6, z0: 19.7, z1: 29.2, y: 0.55 };
const HEROP = [-2.3, 27.9];
function manL(c, x, z, pose, look = {}, opt = {}) { const k = opt.k || 1, y0 = opt.y ?? (x > PIER.x0 - 0.1 && x < PIER.x1 + 0.1 && z > PIER.z0 && z < PIER.z1 ? PIER.y : Hf(x, z)), hip = [x, y0 + 0.72 * k, z], d = depth(c, hip); if (d < NEAR) return;
  dlAdd(d + (opt.bias || 0), () => { const q = P(c, hip); if (!q) return; const s = c.f / q[2] * MPX_M * k;
    if (opt.shadow !== false && !REFL) { const g = P(c, [x, y0 + 0.01, z]); if (g) { ctx.fillStyle = `rgba(0,0,0,${0.22 + 0.15 * sunVis(x, z)})`; ctx.beginPath(); ctx.ellipse(g[0], g[1], 60 * s, 13 * s, 0, 0, 7); ctx.fill(); } }
    ctx.save(); ctx.filter = opt.filter || charFilter(x, z, d); if (opt.alpha != null) ctx.globalAlpha = opt.alpha; drawMan(q[0], q[1], s, pose, look);
    if (opt.pack) { const dir = look.dir || 1; ctx.fillStyle = opt.pack; ctx.strokeStyle = INK; ctx.lineWidth = 4 * s; const bx = look.back ? q[0] - 26 * s : q[0] - dir * 46 * s - 14 * s; if (!look.front || look.back) { rrect(bx, q[1] - 108 * s, 46 * s, 54 * s, 8 * s); ctx.fill(); ctx.stroke(); } }
    ctx.restore(); if (opt.after) opt.after(q, s); }); }
// ---------- Kuchisake-onna ----------
const KMPX = 1.8 / 480;
function kuchi(x, y, s, t, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const run = o.run ?? null, kneel = o.kneel || 0, bob = run != null ? -Math.abs(Math.sin(run)) * 12 : Math.sin(t * 1.3) * 1.5, tilt = o.tilt || 0; ctx.translate(0, kneel * 175 + bob); ctx.rotate(tilt);
  const wind = o.wind || 0, sw = Math.sin(t * 3) * 4 * (1 + wind);
  // long hair (behind)
  ctx.fillStyle = '#0b090c'; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-56, -440); ctx.quadraticCurveTo(-78 - wind * 20, -330, -64 - wind * 40 + sw, -236); ctx.lineTo(64 + wind * 10 + sw, -236); ctx.quadraticCurveTo(78, -330, 56, -440); ctx.closePath(); ctx.fill(); ctx.stroke();
  // legs (black stockings, dark red shoes)
  if (kneel < 0.5) for (const sd of [-1, 1]) { const ph = run != null ? Math.sin(run + (sd > 0 ? Math.PI : 0)) : 0, lift = Math.max(0, ph) * 44, kx = sd * (22 + ph * 8);
    ctx.strokeStyle = INK; ctx.lineWidth = 19; ctx.beginPath(); ctx.moveTo(sd * 20, -150); ctx.lineTo(kx, -80 - lift * 0.6); ctx.lineTo(sd * 22, -lift); ctx.stroke(); ctx.strokeStyle = '#1e1a22'; ctx.lineWidth = 12; ctx.stroke();
    ctx.fillStyle = '#4a0a0e'; ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(sd * 24, -lift + 3, 17, 9, 0, 0, 7); ctx.fill(); ctx.stroke(); }
  // arms helper (shoulder -> hand target)
  const arm = (sd, hx, hy, behind) => { const S = [sd * 46, -334], E = [(S[0] + hx) / 2 + sd * 26, (S[1] + hy) / 2 + 12], Hn = [hx, hy];
    ctx.strokeStyle = INK; ctx.lineWidth = 34; ctx.beginPath(); ctx.moveTo(S[0], S[1]); ctx.quadraticCurveTo(E[0], E[1], lerp(E[0], Hn[0], 0.75), lerp(E[1], Hn[1], 0.75)); ctx.stroke(); ctx.strokeStyle = '#a8121b'; ctx.lineWidth = 25; ctx.stroke();
    ctx.fillStyle = '#efe6df'; ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(Hn[0], Hn[1], 11, 13, 0, 0, 7); ctx.fill(); ctx.stroke(); };
  const handR = o.handR || (run != null ? [62, -232 + 34 * Math.sin(run)] : [60, -205]), handL = o.handL || (run != null ? [-62, -232 - 34 * Math.sin(run)] : [-60, -205]);
  // coat
  const hem = (o.flap || 0) * Math.sin(t * 14) * 10, cg = ctx.createLinearGradient(-80, 0, 80, 0); cg.addColorStop(0, '#6e0910'); cg.addColorStop(0.45, '#bd131d'); cg.addColorStop(1, '#7c0a12');
  ctx.fillStyle = cg; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-48, -346); ctx.quadraticCurveTo(-62, -260, -82 - hem, -138); ctx.quadraticCurveTo(0, -128, 82 + hem, -138); ctx.quadraticCurveTo(62, -260, 48, -346); ctx.quadraticCurveTo(0, -362, -48, -346); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#58060c'; ctx.fillRect(-62, -264, 124, 16); ctx.lineWidth = 3; ctx.strokeRect(-62, -264, 124, 16); ctx.fillStyle = '#c8b060'; ctx.fillRect(-9, -263, 18, 14);
  ctx.fillStyle = '#9c1018'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-26, -352); ctx.lineTo(0, -296); ctx.lineTo(26, -352); ctx.lineTo(12, -354); ctx.lineTo(0, -318); ctx.lineTo(-12, -354); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#2a0306'; for (const by of [-292, -226, -186]) for (const bx of [-15, 15]) { ctx.beginPath(); ctx.arc(bx, by, 4.5, 0, 7); ctx.fill(); }
  ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, -296); ctx.lineTo(0, -140); ctx.stroke(); ctx.strokeStyle = 'rgba(255,120,120,0.18)'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-30, -330); ctx.quadraticCurveTo(-40, -250, -55, -150); ctx.stroke();
  arm(-1, handL[0], handL[1]);
  // neck + head
  ctx.fillStyle = '#e6dcd4'; ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.fillRect(-12, -366, 24, 20); ctx.strokeRect(-12, -366, 24, 20);
  const hx = 0, hy = -412; ctx.fillStyle = '#f1e9e2'; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(hx, hy, 44, 54, 0, 0, 7); ctx.fill(); ctx.stroke();
  const fg = ctx.createRadialGradient(-12, -430, 10, 0, -410, 58); fg.addColorStop(0.5, 'rgba(0,0,0,0)'); fg.addColorStop(1, 'rgba(70,60,80,0.3)'); ctx.fillStyle = fg; ctx.beginPath(); ctx.ellipse(hx, hy, 44, 54, 0, 0, 7); ctx.fill();
  // slit mouth from ear to ear (under the mask), with stitches; open = how wide the smile gapes
  const mk = o.mask ?? 1, op = o.open || 0;
  if (mk < 0.98) { const curve = (k, off) => { ctx.beginPath(); ctx.moveTo(-44, -402 + off * 0.3); ctx.bezierCurveTo(-30, -378 + off, 30, -378 + off, 44, -402 + off * 0.3); };
    if (op > 0.02) { ctx.fillStyle = '#1c0306'; curve(0, 0); ctx.bezierCurveTo(30, -374 + 22 * op, -30, -374 + 22 * op, -44, -402); ctx.fill(); ctx.fillStyle = '#efe8dc'; for (let i = -5; i <= 5; i++) { const xx = i * 7, yy = -385 + Math.abs(i) * 1.6 * (i * i > 9 ? 1.4 : 1); ctx.fillRect(xx - 3, yy, 6, 6 * op + 2); } }
    ctx.strokeStyle = '#3a0408'; ctx.lineWidth = 5; curve(0, 0); ctx.stroke(); ctx.strokeStyle = '#a3141c'; ctx.lineWidth = 2; curve(0, 1.5); ctx.stroke();
    ctx.strokeStyle = '#2a1414'; ctx.lineWidth = 1.8; for (let i = 0; i <= 10; i++) { const u = i / 10, bx = lerp(-40, 40, u), by = -402 + 24 * Math.sin(u * Math.PI) * 0.92 + (Math.abs(u - 0.5) > 0.38 ? -2 : 0); ctx.beginPath(); ctx.moveTo(bx - 2, by - 5); ctx.lineTo(bx + 2, by + 5); ctx.stroke(); } }
  // eyes
  const wide = o.eyes === 'wide', eh = wide ? 9.5 : 6.5; for (const sd of [-1, 1]) { const ex = sd * 18, ey = -424; ctx.fillStyle = '#fbf8f4'; ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(ex, ey, 12, eh, 0, 0, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#0a0608'; ctx.beginPath(); ctx.arc(ex + (o.gaze || 0) * 3, ey + 1, wide ? 3.2 : 5.5, 0, 7); ctx.fill(); if (wide) { ctx.strokeStyle = 'rgba(190,30,40,0.55)'; ctx.lineWidth = 1; for (const a of [0.3, 2.6, 3.6, 5.8]) { ctx.beginPath(); ctx.moveTo(ex + Math.cos(a) * 11, ey + Math.sin(a) * 6); ctx.lineTo(ex + Math.cos(a) * 6, ey + Math.sin(a) * 3.5); ctx.stroke(); } } if (!wide) { ctx.fillStyle = 'rgba(40,10,30,0.35)'; ctx.beginPath(); ctx.ellipse(ex, ey - 4, 15, 9, 0, Math.PI, 0); ctx.fill(); } 
    ctx.strokeStyle = INK; ctx.lineWidth = 4.5; ctx.beginPath(); ctx.moveTo(ex - 13, ey - eh * 0.6); ctx.quadraticCurveTo(ex, ey - eh - 3, ex + 13, ey - eh * 0.5 + (wide ? 0 : 2)); ctx.stroke();
    ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(ex - 10 * sd * -1 - (sd > 0 ? 0 : 0), ey - 20); ctx.lineTo(ex + 10 * sd, ey - 22 + (wide ? -3 : 1)); ctx.stroke(); ctx.fillStyle = 'rgba(60,40,60,0.25)'; ctx.beginPath(); ctx.ellipse(ex, ey + eh + 4, 10, 3, 0, 0, 7); ctx.fill(); }
  // surgical mask (pulled down to the chin as mk -> 0)
  if (mk > 0.01) { const my = (1 - mk) * 40, mh = 46 - (1 - mk) * 16, top = -406 + my; ctx.fillStyle = '#f7f7f4'; ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-42, top + 4); ctx.quadraticCurveTo(0, top - 6, 42, top + 4); ctx.lineTo(38, top + mh - 6); ctx.quadraticCurveTo(0, top + mh + 6, -38, top + mh - 6); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(120,130,150,0.55)'; ctx.lineWidth = 2; for (let i = 1; i <= 3; i++) { const yy = top + i * mh / 4; ctx.beginPath(); ctx.moveTo(-38, yy); ctx.quadraticCurveTo(0, yy - 4, 38, yy); ctx.stroke(); }
    ctx.strokeStyle = '#d8d8d2'; ctx.lineWidth = 2.5; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sd * 41, top + 4); ctx.quadraticCurveTo(sd * 52, top - 10 - my * 0.3, sd * 44, -420); ctx.moveTo(sd * 39, top + mh - 6); ctx.quadraticCurveTo(sd * 54, top + mh - 20, sd * 44, -416); ctx.stroke(); } }
  // fringe (hime cut) + side locks
  ctx.fillStyle = '#0b090c'; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-47, -420); ctx.quadraticCurveTo(-50, -470, 0, -472); ctx.quadraticCurveTo(50, -470, 47, -420); ctx.lineTo(42, -438); ctx.lineTo(-42, -438); ctx.closePath(); ctx.fill(); ctx.stroke();
  for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sd * 46, -438); ctx.lineTo(sd * 34, -436); ctx.quadraticCurveTo(sd * 32, -380, sd * (38 + (sd > 0 ? sw * 0.3 : 0)), -330); ctx.lineTo(sd * 52, -330); ctx.quadraticCurveTo(sd * 54, -390, sd * 46, -438); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(160,160,200,0.18)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-30, -464); ctx.quadraticCurveTo(-10, -470, 14, -466); ctx.stroke();
  // right arm in front + scissors
  arm(1, handR[0], handR[1]);
  if (o.scis > 0.01) { ctx.save(); ctx.translate(handR[0], handR[1]); ctx.rotate(-1.25 + (1 - o.scis) * 1.2 + (o.snip ? Math.sin(t * 22) * 0.06 : 0)); const op2 = o.snip ? 0.12 + 0.1 * Math.sin(t * 22) : 0.1;
    for (const sd of [-1, 1]) { ctx.save(); ctx.rotate(sd * op2); ctx.fillStyle = '#d8dde4'; ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, -4 * sd); ctx.lineTo(150, -2 * sd); ctx.lineTo(150, 0); ctx.lineTo(0, 6 * sd); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }
    ctx.strokeStyle = INK; ctx.lineWidth = 9; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.ellipse(-22, sd * 12, 14, 9, 0, 0, 7); ctx.stroke(); } ctx.strokeStyle = '#7a0c12'; ctx.lineWidth = 5; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.ellipse(-22, sd * 12, 14, 9, 0, 0, 7); ctx.stroke(); }
    ctx.fillStyle = '#555'; ctx.beginPath(); ctx.arc(0, 0, 5, 0, 7); ctx.fill(); ctx.restore(); }
  if (o.candy) candy2(handR[0], handR[1] - 4, 0.7);
  ctx.restore(); }
function kuchi3(c, x, z, t, o = {}) { if (o.reflOnly && !REFL) return; if (o.noRefl && REFL) return; const y0 = o.y ?? (x > PIER.x0 - 0.1 && x < PIER.x1 + 0.1 && z > PIER.z0 && z < PIER.z1 ? PIER.y : Hf(x, z)), ft = [x, y0, z], d = depth(c, [x, y0 + 1.2, z]); if (d < NEAR) return;
  dlAdd(d + (o.bias || 0), () => { const q = P(c, ft); if (!q) return; const s = c.f / q[2] * KMPX * (o.k || 1); if (!REFL && o.shadow !== false) { ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.ellipse(q[0], q[1], 70 * s, 14 * s, 0, 0, 7); ctx.fill(); }
    ctx.save(); ctx.filter = o.filter || charFilter(x, z, d); if (o.alpha != null) ctx.globalAlpha = o.alpha; kuchi(q[0], q[1], s, t, o); ctx.restore(); }); }
function candy2(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = 'rgba(240,240,255,0.55)'; ctx.strokeStyle = 'rgba(40,40,60,0.6)'; ctx.lineWidth = 2;
  for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sd * 16, 0); ctx.lineTo(sd * 34, -12); ctx.lineTo(sd * 36, 12); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  const g = ctx.createRadialGradient(-5, -5, 2, 0, 0, 19); g.addColorStop(0, '#ffe0a0'); g.addColorStop(0.5, '#e8a030'); g.addColorStop(1, '#9a5410'); ctx.fillStyle = g; ctx.strokeStyle = '#4a2408'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(0, 0, 19, 15, 0, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.beginPath(); ctx.ellipse(-7, -6, 6, 3, -0.5, 0, 7); ctx.fill(); ctx.restore(); }
CLEAR_R.push([PIER.x0 - 0.5, PIER.x1 + 0.5, PIER.z0 - 0.6, PIER.z1 + 0.5]);
// paper andon lanterns on the pier (emissive + bloom, reflected in the lake)
const PLANT = [[PIER.x1 - 0.08, PIER.z0 + 1.3], [PIER.x0 + 0.08, PIER.z1 - 3.6]];
function pierLanterns(c, t) { const on = 0.55 + 0.45 * clamp(ENV.night + ENV.u * 0.6), fl = 0.92 + 0.08 * Math.sin(t * 7.3) * Math.sin(t * 3.1 + 1);
  for (const [x, z] of PLANT) { const y0 = PIER.y; box3(c, x - 0.045, y0, z - 0.045, x + 0.045, y0 + 0.95, z + 0.045, litc('#4a3524', x, z), { bias: 0.1 });
    spr3(c, [x, y0 + 0.95, z], (sx, sy, kk) => { const s = kk * 0.0042; ctx.save(); ctx.translate(sx, sy); ctx.scale(s, s);
      ctx.fillStyle = '#2a1c12'; ctx.fillRect(-36, -8, 72, 10); ctx.fillRect(-30, -86, 60, 8); ctx.beginPath(); ctx.moveTo(-42, -86); ctx.lineTo(0, -112); ctx.lineTo(42, -86); ctx.closePath(); ctx.fill();
      const g = ctx.createLinearGradient(0, -80, 0, -8); g.addColorStop(0, `rgba(255,226,160,${on * fl})`); g.addColorStop(1, `rgba(255,170,80,${on * fl})`); ctx.fillStyle = g; ctx.fillRect(-28, -78, 56, 70);
      ctx.strokeStyle = 'rgba(60,35,20,0.7)'; ctx.lineWidth = 3; ctx.strokeRect(-28, -78, 56, 70); ctx.beginPath(); ctx.moveTo(0, -78); ctx.lineTo(0, -8); ctx.moveTo(-28, -43); ctx.lineTo(28, -43); ctx.stroke(); ctx.restore(); }, -0.05);
    emis3(c, [x, y0 + 1.1, z], 1.6, '255,180,90', 0.55 * on * fl, -0.2); emis3(c, [x, y0 + 1.1, z], 0.45, '255,230,170', 0.8 * on * fl, -0.25);
    if (!REFL) { const d = depth(c, [x - 0.6, y0, z]); if (d > 0.5) dlAdd(d + 0.3, () => { const q = P(c, [x - 0.6, y0 + 0.01, z]); if (!q) return; const r = c.f * 1.3 / q[2]; ctx.save(); ctx.translate(q[0], q[1]); ctx.scale(1, 0.35); const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r); g.addColorStop(0, `rgba(255,170,80,${0.4 * on})`); g.addColorStop(1, 'rgba(255,170,80,0)'); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g; ctx.fillRect(-r, -r, 2 * r, 2 * r); ctx.restore(); }); } } }
function pier3(c) { pierLanterns(c, (typeof CURT !== 'undefined') ? CURT : 0); const col = litc('#6a5038', -2.3, 24), dk = litc('#3e2c1c', -2.3, 24);
  for (let z = PIER.z0; z < PIER.z1; z += 0.5) { const d = depth(c, [-2.3, PIER.y, z + 0.25]); if (d < -1) continue; dlAdd(d + 0.4, () => { poly3(c, [[PIER.x0, PIER.y, z], [PIER.x1, PIER.y, z], [PIER.x1, PIER.y, z + 0.47], [PIER.x0, PIER.y, z + 0.47]], col, dk, 1.5); }); }
  for (let z = PIER.z0 + 1; z <= PIER.z1; z += 2.2) for (const x of [PIER.x0 + 0.05, PIER.x1 - 0.15]) box3(c, x, -1.5, z - 0.08, x + 0.1, PIER.y - 0.02, z + 0.08, dk, { bias: 0.3 }); }
// ---------- shots ----------
const JP = [137.0, 35.6];
const TIPUV = mapUV(JP[0], JP[1]), TIPW = mapW(TIPUV[0], TIPUV[1]);
function sBedroom(t) { const mv = t >= M.hitT + 0.3 ? 1 : 0, jz = ease(seg(t, M.jpT - 0.7, M.jpT + 0.4));
  const pos0 = [lerp(1.35, 1.1, seg(t, 0, M.hitT)), 1.75, lerp(-0.9, -0.3, ease(seg(t, 0, M.hitT)))], tg0 = [-0.6, 1.8, 5.2];
  const pos1 = [TIPW[0], TIPW[1], lerp(3.3, 3.6, seg(t, M.hitT + 0.3, M.jpT - 0.7)) + (4.82 - 3.6) * jz], tg1 = [TIPW[0], TIPW[1], 5.2], sh = t > M.hitT ? Math.max(0, 1 - (t - M.hitT) / 0.25) * 0.012 : 0;
  const c = C3(camLerp(pos0, pos1, mv), camLerp(tg0, tg1, mv), 1150, sh, t), k2 = seg(t, M.throwT, M.throwT + 0.25);
  const pose = t < M.throwT ? keyPose([[0, P_STAND], [1, P_AIM]], ease(seg(t, 0.2, 0.9))) : mixPose(P_AIM, P_THROW, ease(k2)), hand = [0.42, 1.9, 2.45];
  bedroom3(c, t, { lamp: 1, ven: jz, patch: mv > 0.6 ? [TIPUV[0], TIPUV[1], 0.1, 0.1] : null, people: () => { man3(c, 0.15, 2.4, pose, Object.assign({}, HERO, { back: true, front: false })); if (t < M.throwT) spr3(c, hand, () => dart3(c, hand, [0.06, -0.08, -0.25], Math.sin(t * 2) * 0.03), -0.2); } });
  if (t >= M.throwT && t < M.hitT) { const u = seg(t, M.throwT, M.hitT), p = [lerp(hand[0], TIPW[0], u), lerp(hand[1], TIPW[1], u) + Math.sin(u * Math.PI) * 0.25, lerp(hand[2], TIPW[2], u)]; dart3(c, p, [(hand[0] - TIPW[0]) * 0.09, (hand[1] - TIPW[1]) * 0.09 - 0.02, -0.25]); }
  if (t >= M.hitT) { const wob = Math.sin((t - M.hitT) * 40) * 0.25 * Math.exp(-(t - M.hitT) * 5); dart3(c, TIPW, [0.05, -0.06, -0.24], wob); const r = t - M.hitT, q = P3(c, TIPW); if (r < 0.5 && q) { ctx.strokeStyle = `rgba(255,255,255,${0.8 * (1 - r / 0.5)})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(q[0], q[1], 10 + r * 160, 0, 7); ctx.stroke(); } }
  vign(0.45);
  const la = ease(seg(t, M.jpT - 0.1, M.jpT + 0.3)); if (la > 0) { const s = eBack(seg(t, M.jpT - 0.1, M.jpT + 0.35)); ctx.save(); ctx.translate(540, 1240); ctx.scale(s, s); ctx.fillStyle = 'rgba(5,6,10,0.85)'; rrect(-260, -70, 520, 140, 24); ctx.fill(); ctx.strokeStyle = '#c81e1e'; ctx.lineWidth = 6; ctx.stroke(); T('JAPAN', 0, 4, 104, '#ffffff', { track: 10 }); ctx.restore();
    const lb = ease(seg(t, M.gifuT - 0.05, M.gifuT + 0.3)); T('GIFU PREFECTURE', 540, 1372, 46, '#f0c27b', { track: 10, a: lb, w: 800, stroke: '#05060a' }); } }
function sSleep(t) { const u = seg(t, M.sleepT, M.titleT), off = seg(t, M.sleepT + 0.35, M.sleepT + 0.42); const c = C3([0.7, 1.45, lerp(3.2, 3.5, u)], [-1.7, 0.75, 3.9], 1150);
  bedroom3(c, t, { lamp: 1 - off, ven: 1, people: () => man3(c, -1.72, 3.85, { tor: 0, head: 0, fx: 0, lL1: 180, lL2: 180, lR1: 178, lR2: 178, aL1: 172, aL2: 176, aR1: 186, aR2: 182 }, Object.assign({}, PJ, { expr: 'strain' }), { y: 0.05, shadow: false }) }); vign(0.55); }
function sTitle(t) { const k = t - M.titleT; ctx.fillStyle = '#050304'; ctx.fillRect(0, 0, W, H); const a = ease(seg(k, 0, 0.25)) * (1 - seg(t, M.wakeT - 0.15, M.wakeT));
  T('NIGHTMARE #2', 540, 860, 132, '#d01818', { f: 'Anton', w: 400, a, glow: 'rgba(200,20,20,0.6)' }); T('KUCHISAKE-ONNA', 540, 990, 74, '#f2ede0', { f: 'Anton', w: 400, a: a * ease(seg(k, 0.2, 0.45)), track: 4 }); T('THE SLIT-MOUTHED WOMAN', 540, 1070, 34, '#9a8f7a', { a: a * ease(seg(k, 0.35, 0.6)), track: 8, w: 700 }); }
// --- lake valley shots ---
function sWake(t) { setTOD(0.0); const k = t - M.wakeT, sit = ease(seg(k, 0.9, 1.9)), lid = k < 0.5 ? seg(k, 0.05, 0.5) * 0.35 : k < 0.75 ? lerp(0.35, 0.05, seg(k, 0.5, 0.7)) : ease(seg(k, 0.75, 1.3));
  const pos = [lerp(-6.2, -6.0, sit), lerp(0.42, 1.25, sit), lerp(20.6, 20.4, sit)], tg = camLerp([-9, 0.9, 32], [-40, 6, 110], ease(seg(k, 0.8, 2.6))); const c = C3(pos, tg, 1050);
  const wl = c => world3(c, t, { frad: 22, minD: 0.5 }); renderWater(c, t, wl, { amp: 0.025 }); wl(c);
  blurAll(lerp(14, 0, ease(seg(k, 0.2, 1.6)))); eyelids(lid); }
function sDrone(t) { setTOD(0.06); const u = seg(t, M.droneT, M.kidsT); const c = C3([lerp(92, 70, ease(u)), lerp(52, 40, u), lerp(-36, -18, ease(u))], [lerp(-40, -48, u), 26, 140], 1000);
  const wl = c => world3(c, t, { flora: false, mist: 1.2 }); renderWater(c, t, wl, { amp: 0.012 }); wl(c); }
const KIDX = t => lerp(-3.5, 3.5, seg(t, M.kidsT, M.candyT + 2.5));
function kidsPeople(c, t, x0, teach = true, opt = {}) { const ph = t * 7.5;
  KIDS.forEach((L, i) => { const row = i % 2, col = Math.floor(i / 2), x = x0 - col * 1.25 - row * 0.4, z = 15.4 + row * 1.0 + (i === 1 ? 0.15 : 0); if (opt.skip && opt.skip(i)) return;
    manL(c, x, z, Object.assign(runCyc(ph + i * 1.7, 0), { fx: 0.6 }), Object.assign({}, L, { dir: 1, expr: i % 3 === 0 ? 'smile' : 'serious' }), { k: 0.72, pack: i % 2 ? '#b81c22' : '#1c1c22' }); });
  if (teach) manL(c, x0 + 1.6, 15.9, Object.assign(runCyc(ph * 0.8, 0), { fx: 0.6 }), Object.assign({}, TEACH, { dir: 1 }), { after: (q, s) => { } }); }
function sKids(t) { setTOD(0.12); const k = t - M.kidsT, x0 = KIDX(t); const c = C3([x0 + lerp(5.2, 4.4, seg(k, 0, 4.4)), 1.15, 12.2], [x0 - 2.5, 0.95, 19.0], 1100);
  const wl = c => world3(c, t, { people: c => kidsPeople(c, t, x0) }); renderWater(c, t, wl, { amp: 0.02 }); wl(c);
  // teacher counting: numbers pop over each child
  const cnt = WD('b2', 'counted'); for (let i = 0; i < 6; i++) { const tt = cnt + 0.12 + i * 0.22, a = ease(seg(t, tt, tt + 0.12)) * (1 - seg(t, LE('b2') + 0.2, LE('b2') + 0.5)); if (a <= 0) continue; const row = i % 2, col = Math.floor(i / 2), q = P(c, [x0 - col * 1.25 - row * 0.4, 1.35, 15.4 + row]); if (!q) continue; const s = eBack(seg(t, tt, tt + 0.25));
    ctx.save(); ctx.translate(q[0], q[1] - 30); ctx.scale(s, s); ctx.fillStyle = 'rgba(255,255,255,0.92)'; ctx.beginPath(); ctx.arc(0, 0, 30, 0, 7); ctx.fill(); T(String(i + 1), 0, 2, 40, '#1a1a22', { a: 1 }); ctx.restore(); } }
function sTeacher(t) { setTOD(0.16); const k = t - M.teachT, x0 = KIDX(t), tx = x0 + 1.6; const c = C3([tx + 2.6 - 0.2 * k, 1.45, 12.0], [tx - 0.4, 1.35, 16.2], 1250);
  const wl = c => world3(c, t, { frad: 18, people: c => { kidsPeople(c, t, x0, false); manL(c, tx, 15.9, k < 0.6 ? Object.assign(runCyc(t * 6, 0), { fx: 0.3 }) : P_POINT, Object.assign({}, TEACH, { front: k > 0.5, expr: 'serious', gaze: [0.3, 0] }), {}); } });
  renderWater(c, t, wl, { amp: 0.02 }); wl(c); }
function sCandy(t) { setTOD(0.22); const k = t - M.candyT, give = ease(seg(t, WD('b4', 'pressed') - 0.2, WD('b4', 'candy') + 0.1)), say = t > LT('b5') - 0.1, x0 = KIDX(t), gx = -1.0;
  const c = C3([lerp(-0.2, -0.25, k), lerp(1.42, 1.38, say ? 1 : 0), 13.9], [gx + 0.1, lerp(0.75, 0.95, say ? 1 : 0), lerp(15.9, 15.7, say ? 1 : 0)], lerp(1150, 1350, ease(seg(t, LT('b5') - 0.2, LT('b5') + 0.6))));
  const leave = ease(seg(t, LE('b5') + 0.15, LE('b5') + 1.0));
  const wl = c => world3(c, t, { frad: 14, people: c => { kidsPeople(c, t, x0 + 3, false, { skip: i => i === 1 }); manL(c, gx + leave * 2.5, lerp(15.6, 15.9, leave), leave > 0 ? Object.assign(runCyc(t * 9, 0.4), { fx: 0.6 }) : Object.assign({}, P_FRONT, { aR1: lerp(68, -30, give * (1 - seg(t, WD('b4', 'hand'), WD('b4', 'hand') + 0.35))), aR2: lerp(82, -30, give) }), Object.assign({}, GIRL, { front: leave === 0, dir: 1, expr: say ? 'serious' : 'smile', gaze: [0, -0.6] }), { k: 0.72, pack: '#b81c22' }); } });
  renderWater(c, t, wl, { amp: 0.02 }); wl(c);
  // POV hand receives the candy
  const hr = ease(seg(t, WD('b4', 'candy') - 0.3, WD('b4', 'candy') + 0.2)), hold = ease(seg(t, WD('b4', 'hand') - 0.1, WD('b4', 'hand') + 0.3)); const hx = lerp(860, 620, hr), hy = lerp(2150, lerp(1500, 1650, hold), hr);
  if (hr > 0.01) { povArm(1020, H + 140, hx, hy, '#34405e', { r: 58 }); if (hold > 0.3) candy2(hx - 8, hy - 58, 1.6); }
  if (give > 0.1 && hold < 0.3) { const q = P(c, [gx + 0.3, 1.0, 15.6]); if (q) candy2(q[0], q[1], 1.6); } }
function emptyPeople(c, t, opt = {}) { const hz = opt.hz ?? HEROP[1]; manL(c, HEROP[0], hz, opt.pose || P_STAND, Object.assign({}, HERO, { back: opt.back ?? true, front: false, expr: opt.expr || 'serious' }), { bias: -0.2 }); }
function sEmpty(t) { const u = seg(t, M.emptyT, M.waterT); setTOD(lerp(0.32, 0.62, u)); const c = C3([lerp(-0.4, -0.9, u), lerp(1.75, 1.6, u), lerp(20.4, 21.6, ease(u))], [-6, 4.5, 70], 1100);
  const amp = lerp(0.02, 0.0012, ease(seg(t, WD('c1', 'still') - 0.3, WD('c1', 'mirror') + 0.2)));
  const wl = c => world3(c, t, { wind: 1 - u, clear: (x, z) => x > -5 && x < 1.5 && z < 24, people: c => { pier3(c); emptyPeople(c, t, { hz: lerp(25.5, HEROP[1], ease(seg(t, M.emptyT, LT('c1') + 1.8))), pose: t < LT('c1') + 1.8 ? Object.assign(runCyc(t * 6.5, 0), { fx: 0.4 }) : P_STAND }); } });
  renderWater(c, t, wl, { amp }); wl(c); }
function sWater(t) { setTOD(0.66); const k = t - M.waterT, show = ease(seg(t, M.ladyT - 0.3, M.ladyT + 0.25)), c = C3([HEROP[0] + 0.04 * Math.sin(k * 0.7), PIER.y + 1.5, PIER.z1 + 0.05], [HEROP[0] + 0.1, 0, PIER.z1 + lerp(0.85, 0.7, k / 4)], lerp(1000, 1100, ease(seg(k, 0, 4))));
  const wl = c => world3(c, t, { flora: false, mist: 0.6, people: c => { pier3(c); if (false) { manL(c, HEROP[0], HEROP[1] + 1.25, Object.assign({}, P_FRONT, { head: -2 }), Object.assign({}, HERO, { front: true, expr: show > 0.5 ? 'shock' : 'serious', gaze: [0, 1] }), { y: PIER.y, shadow: false, filter: 'brightness(0.8) sepia(0.2)' });
      if (show > 0.01) kuchi3(c, HEROP[0] + 0.55, HEROP[1] + 2.3, t, { y: PIER.y, reflOnly: true, alpha: show, filter: 'brightness(0.78) sepia(0.15)', eyes: 'calm', shadow: false }); } } });
  renderWater(c, t, c2 => world3(c2, t, { skyOnly: true }), { amp: lerp(0.0015, 0.004, show), deep: 0.55, rings: [[HEROP[0] + 0.3, HEROP[1] + 2.9, M.ladyT + 0.2]] }); reflFaces(t, show); wl(c); }
const FIG = document.createElement('canvas'); FIG.width = W; FIG.height = H;
function reflFaces(t, show) { const sv = ctx; ctx = FIG.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H);
  // the woman over his shoulder (further = smaller, higher in the water)
  if (show > 0.01) { ctx.save(); ctx.globalAlpha = show; kuchi(720, 1420, 2.0, t, { eyes: 'calm', gaze: -0.6 }); ctx.restore(); }
  // his own face looking down into the water
  ctx.save(); ctx.translate(420, 980); ctx.scale(2.5, 2.5); chibiHead(Object.assign({}, HERO, { expr: show > 0.5 ? 'shock' : 'serious', gaze: [0.3, -0.2] }), 0.15, show > 0.5 ? 'shock' : 'serious', false); ctx.restore();
  ctx.fillStyle = '#34405e'; ctx.strokeStyle = INK; ctx.lineWidth = 12; ctx.beginPath(); ctx.ellipse(420, 1280, 165, 115, 0, Math.PI, 0); ctx.fill(); ctx.stroke();
  ctx = sv; const wc = WB.getContext('2d'); wc.save(); wc.globalAlpha = 0.72; wc.filter = 'brightness(0.62) saturate(0.8) blur(1px)';
  for (let y = 300; y < H; y += 4) { const ox = Math.sin(y * 0.045 + t * 2.6) * 3 + Math.sin(y * 0.013 - t * 1.3) * 4 * (1 + show); wc.drawImage(FIG, 0, y, W, 4, ox, y, W, 4); } wc.restore();
  // reflected sunset glow, caustic shimmer streaks and floating momiji leaves on the surface
  wc.save(); const sg = wc.createLinearGradient(0, 0, W, H * 0.6); sg.addColorStop(0, 'rgba(255,140,110,0.35)'); sg.addColorStop(0.5, 'rgba(160,90,140,0.12)'); sg.addColorStop(1, 'rgba(0,0,0,0)'); wc.fillStyle = sg; wc.fillRect(0, 0, W, H);
  wc.globalCompositeOperation = 'lighter'; for (let i = 0; i < 60; i++) { const yy = (i * 37 + t * 14) % H, xx = (Math.sin(i * 12.9) * 0.5 + 0.5) * W, l = 30 + 50 * Math.abs(Math.sin(i * 3.1)); wc.fillStyle = `rgba(200,210,255,${0.05 + 0.05 * Math.sin(t * 3 + i)})`; wc.fillRect(xx, yy, l, 2); } wc.globalCompositeOperation = 'source-over';
  for (let i = 0; i < 9; i++) { const lx = ((Math.sin(i * 7.7) * 0.5 + 0.5) * W * 1.1 - 40 + t * (6 + i)) % (W + 60) - 30, ly = 380 + ((i * 211) % 1300) + Math.sin(t * 0.8 + i) * 6, rot = i + t * 0.15 * (i % 2 ? 1 : -1), s = 38 + (i % 3) * 9;
    wc.save(); wc.translate(lx, ly); wc.rotate(rot); wc.scale(1, 0.8); wc.fillStyle = 'rgba(0,0,0,0.25)'; wc.beginPath(); for (let p = 0; p < 7; p++) { const pa = -Math.PI / 2 + (p - 3) * 0.55, rr = p % 2 ? s * 0.45 : s; wc.lineTo(Math.cos(pa) * rr + 4, Math.sin(pa) * rr + 6); } wc.lineTo(4, s * 0.4 + 6); wc.fill();
    wc.fillStyle = ['#d8261a', '#ef5a1c', '#b8141a'][i % 3]; wc.beginPath(); for (let p = 0; p < 7; p++) { const pa = -Math.PI / 2 + (p - 3) * 0.55, rr = p % 2 ? s * 0.45 : s; wc.lineTo(Math.cos(pa) * rr, Math.sin(pa) * rr); } wc.lineTo(0, s * 0.4); wc.fill(); wc.strokeStyle = 'rgba(90,10,10,0.6)'; wc.lineWidth = 1.5; wc.beginPath(); wc.moveTo(0, s * 0.4); wc.lineTo(0, -s * 0.8); wc.stroke(); wc.restore(); }
  wc.restore(); }
function sTurn(t) { setTOD(0.7); const k = t - M.turnT, back = t >= M.backT, sw = back ? ease(seg(t, M.backT, M.backT + 0.35)) : ease(seg(t, M.turnT, M.turnT + 0.4));
  const yaw0 = back ? Math.PI : 0, yaw1 = back ? 0 : Math.PI, yaw = lerp(yaw0, yaw1, sw), e = [HEROP[0], PIER.y + 1.45, HEROP[1]];
  const c = C3(e, [e[0] + Math.sin(yaw) * 10, e[1] - (back ? lerp(0.6, 0.2, sw) : 0.5), e[2] + Math.cos(yaw) * 10], back ? lerp(1050, 1200, ease(seg(t, M.frontT - 0.1, M.frontT + 0.3))) : 1050, back && t > M.frontT ? 0.004 * Math.exp(-(t - M.frontT) * 3) : 0, t);
  const her = back && t >= M.frontT - 0.12;
  const wl = c => world3(c, t, { frad: 16, mist: 0.6, people: c => { pier3(c); if (her) kuchi3(c, HEROP[0] + 0.05, HEROP[1] + 1.05, t, { eyes: 'calm', noRefl: false }); } });
  renderWater(c, t, wl, { amp: 0.003 }); wl(c); const mb = Math.sin(sw * Math.PI); if (sw > 0.02 && sw < 0.98) { snap(); ctx.save(); for (let i = 1; i <= 8; i++) { ctx.globalAlpha = 0.22; ctx.drawImage(FXC, (back ? -1 : 1) * i * 14 * mb, 0); } ctx.restore(); ctx.fillStyle = `rgba(8,6,12,${0.35 * mb})`; ctx.fillRect(0, 0, W, H); } }
function sPretty(t) { setTOD(0.72); const k = t - M.prettyT, e = [HEROP[0], PIER.y + 1.45, HEROP[1]]; const c = C3([e[0] - 0.05 * k, e[1] - 0.02 * k, e[2] + 0.05 * k], [HEROP[0] + 0.05, PIER.y + 1.5, HEROP[1] + 1.0], lerp(1300, 1500, ease(seg(k, 0, 2.6))));
  const wl = c => world3(c, t, { frad: 12, mist: 0.6, people: c => { pier3(c); kuchi3(c, HEROP[0] + 0.05, HEROP[1] + 1.05, t, { eyes: 'calm', tilt: lerp(0, 0.12, ease(seg(t, LT('d1'), LE('d1')))) }); } });
  renderWater(c, t, wl, { amp: 0.003 }); wl(c); }
function sTwoShot(t) { setTOD(0.74); const k = t - M.sayT, nod = t > M.yesT ? Math.sin(seg(t, M.yesT, M.yesT + 0.6) * Math.PI * 2) * 8 : 0; const c = C3([lerp(1.5, 1.2, seg(k, 0, 2.8)), 1.45, 28.4], [-3.4, 1.3, 28.4], 1250);
  const wl = c => world3(c, t, { frad: 12, people: c => { pier3(c); manL(c, HEROP[0], HEROP[1], Object.assign({}, P_NERV, { head: 6 + nod, fx: 0.6 }), Object.assign({}, HERO, { dir: 1, expr: 'shock', gaze: [1, -0.3] }), {}); kuchi3(c, HEROP[0] + 0.05, HEROP[1] + 1.05, t, { eyes: 'calm', gaze: -1 }); } });
  renderWater(c, t, wl, { amp: 0.003 }); wl(c); }
function sMask(t) { setTOD(0.78); const k = t - M.maskT, pull = ease(seg(t, M.pullT, M.pullT + 0.9)), rev = t >= M.evenT, op = ease(seg(t, M.smileT + 0.2, M.smileT + 1.4)) * 0.75, push = ease(seg(t, M.smileT - 0.2, M.rulesT));
  const e = [HEROP[0], PIER.y + 1.45, HEROP[1]], c = C3([e[0], e[1] - 0.05 * push, e[2] + 0.1 * push], [HEROP[0] + 0.05, PIER.y + 1.48 - 0.06 * push, HEROP[1] + 1.0], lerp(1400, 2300, push) + 120 * ease(seg(t, M.evenT, M.evenT + 0.3)), rev && t < M.evenT + 0.5 ? 0.004 : 0, t);
  const hand = pull < 1 ? [lerp(50, 34, ease(seg(t, M.pullT - 0.5, M.pullT))), lerp(-205, -372 + pull * 34, ease(seg(t, M.pullT - 0.5, M.pullT)))] : [lerp(34, 60, seg(t, M.pullT + 0.9, M.pullT + 1.4)), lerp(-338, -205, seg(t, M.pullT + 0.9, M.pullT + 1.4))];
  const wl = c => world3(c, t, { frad: 10, mist: 0.6, people: c => { pier3(c); kuchi3(c, HEROP[0] + 0.05, HEROP[1] + 1.05, t, { eyes: rev ? 'wide' : 'calm', mask: 1 - pull, handR: hand, open: op, scis: ease(seg(t, M.smileT + 0.6, M.smileT + 1.3)), snip: t > M.smileT + 1.3, tilt: rev ? 0.1 * Math.sin(seg(t, M.evenT, LE('d4')) * Math.PI) : 0 }); } });
  renderWater(c, t, wl, { amp: 0.003 }); wl(c); if (rev) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = `rgba(255,${Math.round(lerp(255, 120, ease(seg(t, M.evenT, M.evenT + 0.4))))},${Math.round(lerp(255, 120, ease(seg(t, M.evenT, M.evenT + 0.4))))},1)`; ctx.fillRect(0, 0, W, H); ctx.restore(); } }
function sRules(t) { setTOD(0.8); const k = t - M.rulesT; const c = C3([HEROP[0] + 0.05, PIER.y + 1.62, HEROP[1] + 1.0], [HEROP[0], PIER.y + 1.25, HEROP[1] - 1], lerp(1500, 1650, k / 3));
  const wl = c => world3(c, t, { frad: 10, people: c => { pier3(c); manL(c, HEROP[0], HEROP[1], Object.assign({}, P_NERV, { head: Math.sin(t * 30) * 1.5 }), Object.assign({}, HERO, { front: true, expr: 'shock', gaze: [0, -0.4] }), {}); } });
  wl(c); ctx.fillStyle = 'rgba(10,0,0,0.35)'; ctx.fillRect(0, 0, W, H);
  const a1 = eBack(seg(t, WD('d6', 'yes') - 0.1, WD('d6', 'yes') + 0.25)), a2 = eBack(seg(t, WD('d6', 'no') - 0.1, WD('d6', 'no') + 0.25));
  const card = (x, y, s, head, sub, col) => { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = 'rgba(8,6,8,0.88)'; rrect(-230, -110, 460, 220, 26); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.stroke(); T(head, 0, -36, 78, col, { f: 'Anton', w: 400 }); T(sub, 0, 46, 38, '#f2ede0', { w: 800 }); ctx.restore(); };
  card(290, 420, a1, '"YES"', 'SHE CUTS YOU', '#ff9a3a'); card(790, 420, a2, '"NO"', 'YOU DIE', '#ff3a3a'); }
function sAverage(t) { setTOD(0.8); const k = t - M.avgT; const c = C3([HEROP[0] + 0.05, PIER.y + 1.55, HEROP[1] + 1.0], [HEROP[0], PIER.y + 1.4, HEROP[1] - 1], lerp(1900, 2100, k / 1.6));
  const wl = c => world3(c, t, { frad: 10, people: c => { pier3(c); manL(c, HEROP[0], HEROP[1], Object.assign({}, P_NERV, { head: 0 }), Object.assign({}, HERO, { front: true, expr: t > WD('d7', 'average') ? 'grim' : 'shock', gaze: [0, -0.2] }), {}); } });
  wl(c); const sw = beat(t, 2.2); ctx.fillStyle = `rgba(0,0,0,${0.12 + 0.08 * sw})`; ctx.fillRect(0, 0, W, H); }
function sFroze(t) { setTOD(0.82); const k = t - M.frozeT, run = t > M.ranT - 0.05, sw = ease(seg(t, M.ranT - 0.05, M.ranT + 0.3)), e = [HEROP[0], PIER.y + 1.45, HEROP[1]], yaw = lerp(0, Math.PI, sw);
  const c = C3(e, [e[0] + Math.sin(yaw) * 10 + 0.05, e[1] - 0.1, e[2] + Math.cos(yaw) * 10], 1350); const frozenT = Math.min(t, M.frozeT + 0.25);
  const wl = c => world3(c, frozenT, { frad: 12, mist: 0.6, wind: 0, people: c => { pier3(c); kuchi3(c, HEROP[0] + 0.05, HEROP[1] + 1.05, frozenT, { eyes: 'wide', mask: 0, open: 0.75, scis: 1, handR: [60, -205] }); } });
  renderWater(c, frozenT, wl, { amp: 0.0005 }); wl(c); if (!run) { ctx.save(); ctx.globalCompositeOperation = 'saturation'; ctx.fillStyle = 'rgba(128,128,128,0.85)'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  if (sw > 0.02 && sw < 0.98) { snap(); ctx.save(); ctx.globalAlpha = 0.5; for (let i = 1; i <= 4; i++) ctx.drawImage(FXC, i * 40 * Math.sin(sw * Math.PI), 0); ctx.restore(); } }
// chase along the road toward the village
const RUNX = t => lerp(-1.5, 46, seg(t, M.runT, M.stopT + 0.3));
function sRun(t) { setTOD(lerp(0.9, 1.0, seg(t, M.runT, M.lookT))); const k = t - M.runT, x = RUNX(t), ph = t * 10.5, e = [x, 1.42 + Math.abs(Math.sin(ph)) * 0.07, 16.0 + Math.sin(ph * 0.5) * 0.06];
  const c = C3(e, [x + 10, 1.3 + Math.sin(ph) * 0.05, 15.4], 1000, 0.004, t); world3(c, t, { frad: 18, mist: 1.4, minD: 0.6 });
  // HUD: 100 m / 6 s
  const a = ease(seg(t, WD('e1', 'hundred') - 0.1, WD('e1', 'hundred') + 0.2)) * (1 - seg(t, LE('e1') + 0.2, LE('e1') + 0.5)); if (a > 0) { ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(5,4,6,0.8)'; rrect(300, 250, 480, 150, 22); ctx.fill(); ctx.strokeStyle = '#d01818'; ctx.lineWidth = 5; ctx.stroke(); const sec = clamp((t - WD('e1', 'hundred')) / 1.6) * 6; T('100 M', 420, 325, 64, '#f2ede0', { f: 'Anton', w: 400 }); T(sec.toFixed(1) + ' S', 650, 325, 64, '#ff3a3a', { f: 'Anton', w: 400 }); ctx.restore(); }
  povArm(lerp(80, 120, Math.sin(ph)), H + 160, 210 + 60 * Math.sin(ph), 1760 - 90 * Math.max(0, Math.sin(ph)), '#34405e', { r: 56, fist: true }); povArm(lerp(1000, 960, Math.sin(ph)), H + 160, 870 + 60 * Math.sin(ph), 1760 - 90 * Math.max(0, -Math.sin(ph)), '#34405e', { r: 56, fist: true }); }
function sLookBack(t) { setTOD(1.0); const k = t - M.lookT, x = RUNX(t), ph = t * 10.5, e = [x, 1.4 + Math.abs(Math.sin(ph)) * 0.06, 16.0], yaw = lerp(Math.PI / 2, -Math.PI / 2 + 0.15, ease(seg(k, 0, 0.35)));
  const c = C3(e, [x + Math.sin(yaw) * 10, 1.15, 16.0 + Math.cos(yaw) * 10], 1150, 0.004, t); const herX = x - lerp(4.2, 2.2, seg(t, M.lookT, M.candyThrow + 0.3)), thrown = seg(t, M.candyThrow, M.candyThrow + 0.6);
  world3(c, t, { frad: 16, mist: 1.4, minD: 0.6, people: c => { kuchi3(c, herX, 15.9, t, { run: t * 13, eyes: 'wide', mask: 0, open: 0.6, scis: 1, flap: 1, wind: 1, handR: [70, -300], handL: [-62, -232 - 34 * Math.sin(t * 13)] });
    if (thrown > 0 && thrown < 1) { const p = [lerp(x - 0.4, herX + 0.8, thrown), 1.3 + Math.sin(thrown * Math.PI) * 1.2 - thrown * 0.9, lerp(16.1, 15.9, thrown)]; spr3(c, p, (sx, sy, kk) => candy2(sx, sy, kk * 0.006), -0.1); } } });
  if (t > M.candyThrow - 0.3) { const u = ease(seg(t, M.candyThrow - 0.3, M.candyThrow + 0.15)); povArm(1000, H + 160, lerp(860, 520, u), lerp(1700, 1220, u), '#34405e', { r: 58 }); if (u < 0.5) candy2(lerp(860, 520, u), lerp(1640, 1160, u), 1.5); } }
function sPick(t) { setTOD(1.05); const k = t - M.stopT, cx = RUNX(M.candyThrow) - 2.2 + 0.8, kneel = ease(seg(t, WD('e3', 'picked') - 0.6, WD('e3', 'picked'))); const c = C3([cx - 2.3, 0.8, 14.0], [cx + 0.5, 0.75, 16.1], 1250);
  world3(c, t, { frad: 14, mist: 1.5, people: c => { kuchi3(c, cx, 15.9, t, { run: k < 0.4 ? t * 13 * (1 - seg(k, 0, 0.4)) : null, eyes: 'calm', mask: 0, open: 0.2, kneel, handR: kneel > 0.3 ? [lerp(60, 40, kneel), lerp(-205, -60, kneel)] : [60, -205], candy: kneel > 0.9 && t > WD('e3', 'picked') + 0.2, scis: 0, gaze: 0 });
    if (!(t > WD('e3', 'picked') + 0.2)) spr3(c, [cx + 0.15, 0.08, 15.85], (sx, sy, kk) => candy2(sx, sy, kk * 0.005), 0.1);
    manL(c, RUNX(t) + 4, 16.2, Object.assign(runCyc(t * 10, 1), {}), Object.assign({}, HERO, { dir: 1 }), {}); } });
  emis3(c, [cx + 0.3, 6.2, 12.0], 4, '255,170,80', 0.4); }
function sDoor(t) { setTOD(1.1); const k = t - M.doorT, bang = WD('e4', 'banged'), hit = i => { const tt = bang + i * 0.28; return Math.exp(-Math.max(0, t - tt) * 10) * (t > tt ? 1 : 0); }; const sh = (hit(0) + hit(1) + hit(2) + hit(3)) * 0.01;
  const c = C3([49.8, 1.48, 7.6 + 0.3 * (1 - seg(k, 0, 0.6))], [49.8, 1.25, 4], 1100, sh, t); world3(c, t, { frad: 6, flora: false, mist: 0.6 });
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(540, 980, 50, 540, 980, 700); g.addColorStop(0, `rgba(255,190,110,${0.35 + 0.15 * Math.sin(t * 9)})`); g.addColorStop(1, 'rgba(255,190,110,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore();
  for (let i = 0; i < 2; i++) { const a = [hit(0), hit(1), hit(2), hit(3)].reduce((s, v, j) => s + (j % 2 === i ? v : 0), 0); povArm(i ? 1020 : 60, H + 140, i ? 760 : 320, 1280 - 120 * a + (i ? 20 : 0), '#34405e', { r: 60, fist: true }); }
  const fl = seg(t, M.flashT - 0.25, M.flashT); if (fl > 0) { ctx.fillStyle = `rgba(255,245,230,${fl})`; ctx.fillRect(0, 0, W, H); } }
function sBed(t) { const k = t - M.bedT, blink = Math.max(0, 1 - Math.abs(k - 0.75) / 0.12), lid = ease(seg(k, 0.05, 0.6)) * (1 - 0.95 * blink), sit = 0.35 + 0.65 * ease(seg(k, 0.6, 1.6)), turn = ease(seg(t, WD('f2', 'saw') - 0.3, WD('f2', 'pillow') + 0.1)), sting = t > M.maskS;
  const PIL = [-1.78, 0.62, 4.62], pos = camLerp([-1.75, 0.92, 4.6], [-1.25, 1.36, 3.05], sit), tg = camLerp(camLerp([-1.2, 2.75, 2.6], [-0.2, 1.4, 5.18], sit), PIL, turn);
  const c = C3(pos, tg, lerp(1100, sting ? 1900 : 1500, ease(seg(t, WD('f2', 'pillow'), M.maskS + 0.4))), sting ? 0.003 * Math.exp(-(t - M.maskS) * 3) : 0, t);
  bedroom3(c, t, { lamp: 0, day: 0.8, ven: 1, blanket: false, people: () => { spr3(c, TIPW, () => dart3(c, TIPW, [0.05, -0.06, -0.24], 0), -0.5); if (false) spr3(c, PIL, (sx, sy, kk) => { const s = kk * 0.0021; ctx.save(); ctx.translate(sx, sy); ctx.scale(s, s); ctx.rotate(-0.15); ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.beginPath(); ctx.ellipse(8, 34, 70, 18, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#f6f6f2'; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-60, -20); ctx.quadraticCurveTo(0, -36, 60, -20); ctx.lineTo(54, 26); ctx.quadraticCurveTo(0, 42, -54, 26); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.strokeStyle = 'rgba(120,130,150,0.6)'; ctx.lineWidth = 3; for (let i = 1; i <= 3; i++) { const yy = -20 + i * 12; ctx.beginPath(); ctx.moveTo(-54, yy); ctx.quadraticCurveTo(0, yy - 6, 54, yy); ctx.stroke(); } ctx.strokeStyle = '#ddd'; ctx.lineWidth = 3; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sd * 60, -20); ctx.quadraticCurveTo(sd * 100, -10, sd * 92, 20); ctx.quadraticCurveTo(sd * 80, 30, sd * 54, 26); ctx.stroke(); } ctx.fillStyle = 'rgba(150,10,20,0.7)'; ctx.beginPath(); ctx.ellipse(10, 22, 7, 3, 0.2, 0, 7); ctx.fill(); ctx.restore(); }, -0.3);
    PFX.dust(c, t, [-0.6, 0.4, 3.2, 2.4, 2.5, 5.1], { seed: 61, rate: 26, col: '255,240,210', alpha: 0.7 }); } });
  const q = P(c, PIL); if (q && turn > 0.3) { const s = c.f / Math.max(0.3, depth(c, PIL)) * 0.0036; ctx.save(); ctx.translate(q[0], q[1]); ctx.scale(s, s); ctx.rotate(-0.12); ctx.fillStyle = 'rgba(0,0,0,0.2)'; ctx.beginPath(); ctx.ellipse(8, 36, 74, 18, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#f6f6f2'; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-60, -20); ctx.quadraticCurveTo(0, -36, 60, -20); ctx.lineTo(54, 26); ctx.quadraticCurveTo(0, 42, -54, 26); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.strokeStyle = 'rgba(120,130,150,0.6)'; ctx.lineWidth = 3; for (let i = 1; i <= 3; i++) { const yy = -20 + i * 12; ctx.beginPath(); ctx.moveTo(-54, yy); ctx.quadraticCurveTo(0, yy - 6, 54, yy); ctx.stroke(); } ctx.strokeStyle = '#ccc'; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sd * 60, -20); ctx.quadraticCurveTo(sd * 100, -10, sd * 92, 20); ctx.quadraticCurveTo(sd * 80, 30, sd * 54, 26); ctx.stroke(); } ctx.fillStyle = 'rgba(150,10,20,0.75)'; ctx.beginPath(); ctx.ellipse(10, 22, 8, 3.5, 0.2, 0, 7); ctx.fill(); ctx.restore(); }
  eyelids(lid); }
function sEnd(t) { setTOD(1.35); const k = t - M.endT; const c = C3([70, 34, -30], [-10, 18, 120], 1000); const wl = c => world3(c, t, { flora: false, mist: 1.3 }); renderWater(c, t, wl, { amp: 0.01 }); wl(c);
  ctx.fillStyle = `rgba(3,3,6,${0.45 * ease(seg(k, 0, 0.6))})`; ctx.fillRect(0, 0, W, H);
  const a1 = ease(seg(k, 0.2, 0.6)) * (1 - seg(k, 3.0, 3.4)); T('1979 · GIFU, JAPAN', 540, 700, 60, '#f0c27b', { f: 'Anton', w: 400, a: a1, track: 6 }); T('SCHOOLS WALKED KIDS HOME', 540, 820, 58, '#f2ede0', { a: a1 * ease(seg(k, 0.5, 0.9)), w: 900 }); T('IN GROUPS...', 540, 900, 58, '#f2ede0', { a: a1 * ease(seg(k, 0.8, 1.2)), w: 900 }); T('BECAUSE OF HER.', 540, 1020, 84, '#ff3a3a', { f: 'Anton', w: 400, a: a1 * ease(seg(k, 1.5, 1.9)), glow: 'rgba(200,20,20,0.6)' });
  const a2 = ease(seg(k, 3.4, 3.8)); T('NIGHTMARE #3', 540, 640, 120, '#d01818', { f: 'Anton', w: 400, a: a2, glow: 'rgba(200,20,20,0.5)' }); T('WHERE SHOULD THE DART LAND?', 540, 1330, 52, '#f2ede0', { a: a2, w: 900 }); T('COMMENT A COUNTRY 👇', 540, 1410, 40, '#f0c27b', { a: a2 * ease(seg(k, 3.7, 4.1)), w: 800, track: 4 });
  if (a2 > 0) { ctx.save(); ctx.globalAlpha = a2; const box = { x: 90, y: 780, w: 900, h: 450 }; ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.fillRect(box.x - 10, box.y - 10, box.w + 20, box.h + 20); drawWorld(box, { jp: 1 }); const p = mapProj(JP[0], JP[1], box); ctx.fillStyle = '#d01818'; ctx.beginPath(); ctx.arc(p[0], p[1], 8 + 3 * Math.sin(t * 6), 0, 7); ctx.fill(); ctx.restore(); } }
function vign(a) { const v = ctx.createRadialGradient(540, 900, 400, 540, 960, 1150); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, `rgba(0,0,0,${a})`); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H); }
const SHOTS = [[0, sBedroom], [M.sleepT, sSleep], [M.titleT, sTitle], [M.wakeT, sWake], [M.droneT, sDrone], [M.kidsT, sKids], [M.teachT, sTeacher], [M.candyT, sCandy], [M.emptyT, sEmpty], [M.waterT, sWater], [M.turnT, sTurn], [M.prettyT, sPretty], [M.sayT, sTwoShot], [M.maskT, sMask], [M.rulesT, sRules], [M.avgT, sAverage], [M.frozeT, sFroze], [M.runT, sRun], [M.lookT, sLookBack], [M.stopT, sPick], [M.doorT, sDoor], [M.bedT, sBed], [M.endT, sEnd]];
let CUR = null, CURT = 0;
function scene(t) { let f = SHOTS[0][1]; for (const [t0, fn] of SHOTS) if (t >= t0) f = fn; CUR = f; CURT = t; dlReset(); f(t); }
function post(t) { const outdoor = ![sBedroom, sSleep, sTitle, sBed].includes(CUR);
  if (outdoor && ENV) { if ([sWake, sDrone, sKids, sTeacher, sCandy, sEmpty, sTwoShot].includes(CUR)) godRays(lastCam, CUR === sKids || CUR === sDrone ? 0.55 : 0.4); bloom(CUR === sDoor ? 0.7 : ENV.u > 0.85 ? 0.65 : 0.4); }
  const warm = outdoor ? clamp(1 - ENV.u * 0.9) : 0.3; grade(warm, outdoor ? 0.22 : 0.18); snap(); ctx.save(); ctx.globalCompositeOperation = 'copy'; ctx.filter = outdoor ? 'contrast(1.16) saturate(1.28)' : 'contrast(1.08) saturate(1.12)'; ctx.drawImage(FXC, 0, 0); ctx.restore();
  for (const c of CUTS) { const d = t - c; if (d >= 0 && d < 0.2) { zoomBlur((1 - d / 0.2) * 0.05); chroma((1 - d / 0.2) * 5); } }
  for (const [s, amt] of [[M.frontT, 12], [M.evenT, 14], [M.maskS, 10], [M.ladyT, 6], [M.hitT, 4]]) { const d = t - s; if (d >= 0 && d < 0.5) chroma(amt * Math.exp(-d * 7)); }
  for (const s of [M.frontT, M.evenT, M.maskS, M.frozeT + 0.05]) { const d = t - s; if (d >= 0 && d < 0.25) glitch(t, 1 - d / 0.25); }
  if (CUR === sMask || CUR === sPretty || CUR === sAverage) pulseZoom(1 + 0.012 * beat(t, CUR === sMask ? 2 : 1.6));
  if (CUR === sEnd) { const k = t - M.endT; if (k > 3.2 && k < 3.4) { ctx.fillStyle = `rgba(0,0,0,${Math.sin(seg(k, 3.2, 3.4) * Math.PI)})`; ctx.fillRect(0, 0, W, H); } }
}
// remember the last outdoor camera for god rays
let lastCam = null; const _C3 = C3; C3 = function (...a) { const c = _C3(...a); lastCam = c; return c; };
function overlay(t) { if (t > M.prettyT + 0.3 && t < M.sayT + 1.2) bossTag(t, M.prettyT + 0.3, 'KUCHISAKE-ONNA', 'THE SLIT-MOUTHED WOMAN · JAPAN', 330); }

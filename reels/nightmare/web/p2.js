// ===== NIGHTMARE #1 · EL SILBÓN · PART 2 =====
const LT = id => LINES[id].t0, LE = id => LINES[id].t1;
function WD(id, pre, n = 0) { const ws = LINES[id].words.filter(w => w[0].toLowerCase().replace(/[^a-z0-9]/g, '').startsWith(pre)); if (!ws.length) throw new Error('WD ' + id + ' ' + pre); return ws[Math.min(n, ws.length - 1)][1]; }
const P2 = (() => { const vanishT = 0.55, runT = LT('d2') - 0.1, fireT = LT('e1') - 0.15, killT = WD('e2', 'killed'), curseT = WD('e2', 'grand'), sackT = WD('e3', 'carry'), doorT = LT('f1') - 0.15, thudT = WD('f2', 'sack') + 0.25, countT = LT('f3') - 0.1, n1 = WD('f3', 'one'), n2 = WD('f3', 'two'), n3 = WD('f3', 'three'), whisperT = LT('f4') - 0.1, barkT = LT('g1') - 0.1, barkS = WD('g1', 'bark'), stopT = LT('g2') - 0.35, wakeT = LT('h1') - 0.15, farT = WD('h2', 'far'), whistleT = WD('h2', 'whistle'), stingT = LE('h2') + 0.35, endT = stingT + 1.5, DUR = endT + 3.4;
  return { vanishT, runT, fireT, killT, curseT, sackT, doorT, thudT, countT, n1, n2, n3, whisperT, barkT, barkS, stopT, wakeT, farT, whistleT, stingT, endT, DUR }; })();
const DUR = P2.DUR;
const CUTS = [P2.runT, P2.fireT, P2.doorT, P2.countT, P2.whisperT, P2.barkT, P2.wakeT, P2.stingT, P2.endT];
function zoomAt(cx, cy, z, tx = W / 2, ty = H / 2) { ctx.translate(tx, ty); ctx.scale(z, z); ctx.translate(-cx, -cy); }
function vign(a) { const v = ctx.createRadialGradient(540, 960, 380, 540, 960, 1250); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, `rgba(0,0,0,${a})`); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H); }

// ---------- 3D scenes ----------
const TIPUV = mapUV(VEN[0], VEN[1]), TIPW = mapW(TIPUV[0], TIPUV[1]);
const LIE = { tor: 0, head: 0, fx: 0, lL1: 180, lL2: 180, lR1: 178, lR2: 178, aL1: 172, aL2: 176, aR1: 186, aR2: 182 };
const P_EARS = { tor: -92, head: -6, fx: 0.6, lL1: 100, lL2: 92, lR1: 80, lR2: 88, aL1: -150, aL2: 40, aR1: -30, aR2: 140 };
const P_SIT = { tor: -92, head: 6, fx: 0.6, lL1: 0, lL2: 90, lR1: 8, lR2: 96, aL1: 70, aL2: 20, aR1: 60, aR2: 10 };
// 1 · cold open: he is right there, then gone; the whistle is LOUD
function sLoud(t) {
  const P = P2, gone = t > P.vanishT, k = t - P.vanishT, sh = gone ? Math.max(0, 1 - k / 1.6) * 0.03 : 0;
  const c = C3([0, 0.3, 4.4], [0.1, 2.55, 7.7], 1000, sh, t);
  llanos3(c, t, { hx: 2.5, hz: 60, wind: gone ? 2.2 : 0.3, people: () => {
    const a = gone ? Math.max(0, 1 - k / 0.25) : 1; if (a > 0) silbon3(c, 0.7, 7.8, t, { k: 1.15, flip: -1, eyes: 0.5, alpha: a });
    man3(c, -0.75, 7.6, gone ? P_EARS : { tor: -92, head: -24, fx: 0.8, aL1: 150, aL2: 110, aR1: 30, aR2: 70 }, Object.assign({}, HERO, { expr: gone ? 'strain' : 'shock', gaze: [0.7, -0.8] }));
    PFX.notes(c, t, P.vanishT, [0.7, 3.1, 7.8]); PFX.seeds(c, t, [0, 0, 8], { rate: gone ? 70 : 25 });
  } });
  if (gone) notes3(c, t, P.vanishT, [0.7, 3.2, 7.8], [-0.32, 0.12, -0.5], 0.8, 1, 8, 0.2);
  if (gone) for (let i = 0; i < 4; i++) { const r = ((k * 1.4 + i / 4) % 1), q = P3(c, [0.7, 3.4, 7.8]); if (!q) break; ctx.strokeStyle = `rgba(200,220,255,${0.35 * (1 - r)})`; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(q[0], q[1], 80 + r * 800, 0, 7); ctx.stroke(); }
  if (gone && k < 0.12) { ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.fillRect(0, 0, W, H); }
  vign(0.8);
}
// 2 · tracking shot: he sprints to the farmhouse, a tiny tall figure on the horizon
function sRun(t) {
  const P = P2, k = t - P.runT, u = seg(k, 0, 2.6), hz = lerp(10, 24.5, u), hx = pathX(hz);
  const c = C3([hx - 2.2, 1.5, hz - 4.6], [hx + 1.2, 1.3, hz + 8], 1150);
  llanos3(c, t, { hx: 2.5, hz: 30, people: () => {
    silbon3(c, -6, 60, t, { sil: true, sway: 0 });
    man3(c, hx, hz, Object.assign({}, runCyc(k * 13, 1), { tor: -82 }), Object.assign({}, HERO, { back: true, front: false }));
    PFX.seeds(c, t, [hx, 0, hz], { seed: 71, rate: 60, vel: R => [-0.4 - R() * 0.4, 0.05, -1.5 - R()] });
  } });
  vign(0.6);
}
// shadow-play panel texture
function legendPanel(t) { const P = P2, f = flick(t); return offCanvas(940, 700, (w, h) => {
  const wg = ctx.createRadialGradient(470, 580, 50, 470, 380, 700); wg.addColorStop(0, `rgba(255,170,80,${0.9 * f})`); wg.addColorStop(1, 'rgba(120,50,15,0.0)'); ctx.fillStyle = wg; ctx.fillRect(0, 0, w, h);
  ctx.translate(470, 640); ctx.scale(0.74, 0.74); ctx.translate(-470, -640); ctx.translate(-70, -180); ctx.filter = 'brightness(0) blur(2px)'; ctx.globalAlpha = 0.85;
  const st = t < P.killT - 0.2 ? 0 : t < P.curseT - 0.15 ? 1 : t < P.sackT - 0.15 ? 2 : 3;
  if (st === 0) silbon(540, 860, 0.56, t, {});
  if (st === 1) { const u = ease(seg(t, P.killT, P.killT + 0.6)); drawMan(340, 860 - 132 * 1.6, 1.6, P_TENSE, Object.assign({}, HERO, { dir: 1 })); ctx.save(); ctx.translate(680, 860); ctx.rotate(u * 1.35); ctx.translate(-680, -860); drawMan(680, 860 - 132 * 1.6, 1.6, P_STAND, Object.assign({}, OLD, { dir: -1 })); ctx.restore(); }
  if (st === 2) { const u = ease(seg(t, P.curseT, P.curseT + 0.4)); drawMan(300, 860 - 132 * 1.7, 1.7, mixPose(P_STAND, { tor: -88, head: 4, fx: 0.7, aL1: 100, aL2: 94, aR1: -5, aR2: -10 }, u), Object.assign({}, OLD, { hair: 'none' })); drawMan(720, 860 - 132 * 1.4, 1.4, { tor: -60, head: 30, fx: 0.5, lL1: 60, lL2: 130, lR1: 80, lR2: 140, aL1: 150, aL2: 110, aR1: 160, aR2: 120 }, Object.assign({}, HERO, { dir: -1 })); }
  if (st === 3) { const u2 = seg(t, P.sackT, LE('e3') + 0.5); silbon(lerp(260, 820, u2), 860, 0.5, t, { walk: 1 }); }
}); }
// 3 · the legend by the fire
function sLegend(t) {
  const P = P2, k = t - P.fireT, u = seg(k, 0, P.doorT - P.fireT);
  const c = C3([lerp(-2.5, -2.3, u), 1.6, 2.75], [3, 1.5, 2.75 + lerp(0.08, -0.08, u)], 1050);
  interior3(c, t, { panel: legendPanel(t), people: () => {
    chairW(c, 0.62, 3.95, 'z+', { bh: 1.05 }); chairW(c, 0.62, 1.55, 'z-', { bh: 1.05 });
    table3(c, 1.15, 2.75, 0.62, 0.9, 0.62, t, { items: [['candle', 0.05, -0.1], ['cup', -0.15, 0.25], ['bottle', 0.12, 0.28], ['plate', -0.12, -0.28]] });
    man3(c, 0.6, 3.85, Object.assign({}, P_SIT, { fx: 0.5 }), Object.assign({}, OLD, { expr: 'grim', gaze: [0.8, 0] }), { y: -0.27, hat: true });
    man3(c, 0.6, 1.65, Object.assign({}, P_SIT, { fx: -0.5 }), Object.assign({}, HERO, { dir: -1, expr: 'shock', gaze: [-0.8, -0.2] }), { y: -0.27 });
    dog3(c, -0.35, 2.75, 'lie', t, 1);
    PFX.embers(c, t, [-2.15, 0.25, 4.5]); PFX.smoke(c, t, [-2.2, 0.6, 4.5]); PFX.dust(c, t, [-2.5, 0.3, 0.5, 2.5, 2.4, 5.5], { rate: 22 });
  } });
  { const q = P3(c, [-2.18, 0.4, 4.5]); if (q) rays(q[0], q[1], 0.07 * flick(t), '255,160,80', 7, t, 1400); }

}
// 4 · midnight: something at the door
function sDoor(t) {
  const P = P2, k = t - P.doorT, thud = spike(t, P.thudT, 0.35), u = ease(seg(k, 0, P.countT - P.doorT)), br = Math.sin(t * 2.1);
  // first person: I stare at the door, breathing; the old man beside me
  const c = C3([1.22 + 0.012 * br, 1.36 + 0.018 * Math.sin(t * 1.05) - 0.05 * u, lerp(2.2, 2.85, u)], [1.45, 1.0 - 0.12 * u, 6], lerp(1100, 1380, u), thud * 0.05, t);
  const fa = ease(seg(k, 0.4, 1.0));
  interior3(c, t, { fire: 0.5, gap: '#8aa0c0', feet: fa, people: () => {
    man3(c, 2.3, 3.95, P_STAND, Object.assign({}, OLD, { back: true, front: false }), { hat: true });
    PFX.dust(c, t, [0.2, 0.2, 2.8, 2.6, 2.3, 5.9], { seed: 31, rate: 20, col: '200,215,240' });
    PFX.mist(c, t, P.doorT + 0.6, [1.45, 0.02, 5.94], [0, 0.02, -0.32], { seed: 32, rate: 10, size: [0.12, 0.25], alpha: 0.16 });
    PFX.burst(c, t, P.thudT, [1.45, 2.12, 5.9], { seed: 33, rate: 300, vel: R => [(R() - 0.5) * 1.2, -0.2 - R() * 0.4, -R() * 0.4], g: [0, -2.5, 0], size: [0.01, 0.03], col: '170,150,120', alpha: 0.6 });
    PFX.burst(c, t, P.thudT, [1.45, 0.03, 5.85], { seed: 34 });
  } });
  const tr = Math.sin(t * 37) * 3 * (0.4 + u);
  povArm(60, H + 120, 200 + tr, 1820, HERO.sleeveCol, { fist: true, bend: -30, r: 58 });
  povArm(1020, H + 120, 880 - tr, 1830, HERO.sleeveCol, { fist: true, bend: 30, r: 58 });
  vign(0.5 + 0.25 * u);
  if (thud > 0.02) { ctx.fillStyle = `rgba(0,0,0,${0.35 * thud})`; ctx.fillRect(0, 0, W, H); }
}
// 6 · the old man whispers (close-up by the fire)
function sWhisper(t) {
  const P = P2, k = t - P.whisperT;
  const c = C3([-1.0 + 0.04 * k, 1.36, lerp(2.2, 2.42, seg(k, 0, 3.3))], [-1.05, 1.1, 3.9], 1150);
  interior3(c, t, { people: () => {
    chairW(c, -1.05, 4.02, 'z+', { bh: 1.45, w: 0.62 });
    table3(c, -1.05, 3.52, 1.0, 0.42, 0.72, t, { items: [['candle', -0.34, -0.06], ['cup', 0.32, -0.02], ['rosary', 0.02, -0.1]] });
    PFX.smoke(c, t, [-1.39, 0.98, 3.46], { seed: 21, rate: 3, size: [0.02, 0.04], grow: 3, vel: R => [0.02, 0.25, 0], alpha: 0.22, col: '120,110,100' }); PFX.embers(c, t, [-2.15, 0.25, 4.5], { seed: 22 }); PFX.dust(c, t, [-2.2, 0.6, 2.8, 0.2, 2.2, 4.6], { seed: 23, rate: 14 });
    man3(c, -1.05, 3.9, Object.assign({}, P_SIT, { fx: 0, aL1: 112, aL2: 98, aR1: 68, aR2: 82 }), Object.assign({}, OLD, { front: true, expr: 'grim', gaze: [0, 0] }), { y: -0.27, hat: true });
  } });
  { const g = ctx.createRadialGradient(470, 900, 120, 540, 950, 1000); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.72)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
  { const q = P3(c, [-1.39, 0.92, 3.46]); if (q) flare(q[0], q[1], 0.55 * flick(t), 460); }
  const a = ease(seg(k, 0.3, 0.6)); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(5,6,10,0.85)'; rrect(340, 230, 400, 92, 46); ctx.fill(); T('DAWN IN 4H 12M', 540, 277, 40, '#e0b26b', { f: 'Anton', w: 400, track: 3 }); ctx.globalAlpha = 1;
}
// 7 · the dog
function sBark(t) {
  const P = P2, barking = t > P.barkS - 0.1, stop = t > P.stopT, gone = t > P.stopT + 0.3, k = t - P.barkT;
  // first person from my chair at the table
  const sh = barking && !stop ? 0.01 : 0, br = Math.sin(t * 2), look = ease(seg(t, P.barkS - 0.3, P.barkS + 0.3)), dz = ease(seg(t, LT('g3'), LE('g3') + 0.3));
  const c = C3([0.62 + 0.45 * dz + 0.01 * br, 1.08 + 0.014 * Math.sin(t * 1.1), 1.55 + 0.25 * dz], [lerp(lerp(1.0, 1.25, look), 1.45, dz), lerp(0.95, 0.85, look) + 0.2 * dz, 5.9], lerp(1100, 1450, dz), sh, t);
  interior3(c, t, { fire: 0.6, gap: '#8aa0c0', feet: gone ? 0 : 1, ajar: ease(seg(t, LT('g3'), LT('g3') + 1.4)) * 0.55, noLantern: true, people: () => {
    table3(c, 1.55, 2.6, 0.62, 0.9, 0.62, t, { items: [['candle', 0.05, -0.1], ['cup', -0.15, 0.25], ['bottle', 0.12, 0.28], ['plate', -0.12, -0.28]] });
    PFX.dust(c, t, [-0.5, 0.3, 2.6, 2.6, 2.3, 5.8], { seed: 51, rate: 18 });
    PFX.mist(c, t, LT('g3') + 0.3, [1.25, 0.05, 5.85], [0.05, 0.03, -0.55], { seed: 52, rate: 26, size: [0.22, 0.4], alpha: 0.24 });
    PFX.burst(c, t, LT('g3') + 0.2, [1.0, 1.0, 5.9], { seed: 53, rate: 220, pos: R => [0.9 + R() * 0.1, R() * 2.1, 5.9], vel: R => [(R() - 0.3) * 0.6, (R() - 0.5) * 0.3, -0.3 - R() * 0.5], g: [0, -0.4, 0], size: [0.006, 0.014], col: '190,200,220', alpha: 0.7, shape: 'dot' });
    man3(c, lerp(0.1, -1.1, ease(seg(t, LT('g3') + 0.1, LT('g3') + 1.0))), 4.4, P_TENSE, Object.assign({}, OLD, { back: true, front: false }), { hat: true });
    { const bk = ease(seg(t, LT('g3') + 0.1, LT('g3') + 0.8)); dog3(c, lerp(1.25, 3.6, bk), lerp(4.9, 4.3, bk), barking && !stop ? 'bark' : 'alert', t, -1); }
  } });
  const cq = P3(c, [1.6, 0.86, 2.5]); if (cq) flare(cq[0], cq[1], 0.45 * flick(t) * (1 - dz * 0.6), 380);
  if (barking && !stop) { const q = P3(c, [1.1, 0.6, 5.0]); if (q) { for (let i = 0; i < 3; i++) { const r = ((t * 2.2 + i / 3) % 1); ctx.strokeStyle = `rgba(255,230,190,${0.6 * (1 - r)})`; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(q[0], q[1], 40 + r * 160, -2.4, -0.7); ctx.stroke(); } T('WOOF!', q[0], q[1] - 230, 64, '#f2ede0', { f: 'Anton', w: 400, stroke: '#05060a', a: 0.9 }); } }
  const tr = Math.sin(t * 41) * 2.5;
  povArm(120, H + 120, 250 + tr, 1830, HERO.sleeveCol, { fist: true, bend: -20, r: 56 });
  povArm(960, H + 120, 830 - tr, 1840, HERO.sleeveCol, { fist: true, bend: 20, r: 56 });
  vign(0.55);
  if (t > LE('g2') + 0.1) { const u = ease(seg(t, LE('g2') + 0.1, LE('g2') + 0.6)) * (1 - 0.55 * ease(seg(t, LT('g3') - 0.1, LT('g3') + 0.4))) + ease(seg(t, LE('g3') - 0.2, LE('g3') + 0.5)) * 0.6; ctx.fillStyle = `rgba(0,0,0,${Math.min(0.96, 0.85 * u)})`; ctx.fillRect(0, 0, W, H); }
}
// 8 · wake up at home, morning
function sWake(t) {
  const P = P2, k = t - P.wakeT, blink = Math.max(0, 1 - Math.abs(k - 1.05) / 0.12), open = ease(seg(k, 0.1, 0.75)) * (1 - 0.95 * blink);
  const sit = ease(seg(k, 1.3, 2.3)), freeze = ease(seg(t, P.whistleT - 0.2, P.whistleT + 0.2)), turn = ease(seg(t, P.farT - 0.3, P.whistleT + 0.2)), push = ease(seg(t, P.whistleT, P.stingT));
  // first person: on the pillow looking up, then sitting on the edge of the bed
  const br = Math.sin(t * 1.7) * 0.01;
  const pos = camLerp([-1.75, 0.92, 4.6], [-1.25, 1.36, 3.05], sit), tg = camLerp(camLerp([-1.2, 2.75, 2.6], [-0.2, 1.4, 5.18], sit), [1.6, 1.78, 5.18], turn);
  pos[1] += br; const c = C3(pos, tg, lerp(1100, 1750, push), freeze * 0.006, t);
  const winFn = (w, h) => { if (t > P.whistleT - 0.2) { ctx.globalAlpha = ease(seg(t, P.whistleT - 0.2, P.whistleT + 0.6)); ctx.filter = 'brightness(0)'; silbon(w * 0.62, h * 0.92, 0.3, t, { sway: 0.3 }); ctx.filter = 'none'; ctx.globalAlpha = 1; } };
  bedroom3(c, t, { lamp: 0, day: 0.8, ven: 1, window: winFn, blanket: false, people: () => {
    spr3(c, TIPW, () => dart3(c, TIPW, [0.05, -0.06, -0.24], t > P.whistleT ? Math.sin(t * 50) * 0.05 : 0), -0.5);
    PFX.dust(c, t, [-0.6, 0.4, 3.2, 2.4, 2.5, 5.1], { seed: 61, rate: 26, col: '255,240,210', alpha: 0.7 });
  } });
  notes3(c, t, P.whistleT, [1.75, 2.25, 5.15], [-0.05, 0.03, -0.02], 0.5, 0.6, 7, 0.3);
  // my blanket + hands gripping it
  const by = lerp(H + 260, H - 150, sit) + Math.sin(t * 1.7) * 6; ctx.fillStyle = '#5b7fb8'; ctx.strokeStyle = '#121014'; ctx.lineWidth = 10;
  ctx.beginPath(); ctx.moveTo(-20, by + 40); ctx.quadraticCurveTo(300, by - 40, 560, by + 10); ctx.quadraticCurveTo(820, by + 50, W + 20, by - 10); ctx.lineTo(W + 20, H + 40); ctx.lineTo(-20, H + 40); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = 'rgba(20,30,60,0.35)'; ctx.lineWidth = 8; for (const x of [260, 520, 780]) { ctx.beginPath(); ctx.moveTo(x, by + 30); ctx.quadraticCurveTo(x + 30, by + 120, x - 10, H + 20); ctx.stroke(); }
  if (sit > 0.05) { const gr = freeze * Math.sin(t * 45) * 3; povArm(150, H + 160, 290 + gr, by + 40, PJ.sleeveCol, { fist: true, bend: -20, r: 54 }); povArm(930, H + 160, 800 - gr, by + 30, PJ.sleeveCol, { fist: true, bend: 20, r: 54 }); }
  vign(0.35 + 0.35 * freeze);
  blurAll(lerp(16, 0, ease(seg(k, 0.15, 1.3))) + 6 * blink);
  eyelids(open);
}
// 10 · end: where next?
function sEnd(t) {
  const P = P2, k = t - P.endT;
  const c = C3([-0.8 + Math.sin(k * 0.6) * 0.15, 1.95, lerp(2.55, 2.75, seg(k, 0, 3.4))], [-0.8, 1.95, 5.2], 1150);
  bedroom3(c, t, { lamp: 0.5, ven: 1, people: () => spr3(c, TIPW, () => dart3(c, TIPW, [0.05, -0.06, -0.24]), -0.5) });
  const hp = [-0.8 + Math.sin(k * 1.7) * 0.7, 1.95 + Math.cos(k * 2.3) * 0.3, 4.75]; dart3(c, hp, [0.05, -0.08, -0.25], Math.sin(k * 3) * 0.1, 1.2);
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(3,4,8,0.92)'); g.addColorStop(0.28, 'rgba(3,4,8,0.15)'); g.addColorStop(0.62, 'rgba(3,4,8,0.15)'); g.addColorStop(0.8, 'rgba(3,4,8,0.9)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  T('NIGHTMARE #2', 540, 300, 120, '#d01818', { f: 'Anton', w: 400, a: ease(seg(k, 0.1, 0.4)), glow: 'rgba(255,0,0,0.5)', gb: 30, track: 6 });
  T('WHERE SHOULD THE DART LAND?', 540, 1560, 66, '#f2ede0', { f: 'Anton', w: 400, a: ease(seg(k, 0.4, 0.7)), stroke: '#05060a' });
  T('COMMENT A COUNTRY 👇', 540, 1670, 54, '#e0b26b', { f: 'Anton', w: 400, a: ease(seg(k, 0.6, 0.9)), stroke: '#05060a' });
}
// 5 · counting the bones (outside the door, through the crack)
function sCount(t) {
  const P = P2, k = t - P.countT, ns = [P.n1, P.n2, P.n3], placed = ns.filter(n => t > n).length;
  const c = C3([-2.25 + 0.02 * Math.sin(t * 1.3), 0.95, 10.15], [-2.2, 0.45, 8.0], 1150);
  porch3(c, t, { noWall: true, people: () => {
    silbon3(c, -2.9, 7.95, t, { k: 1.15, sack: false, sway: 0.4 });
    spr3(c, [-1.45, 0.25, 8.6], (sx, sy, kk) => { const m = kk / 100; ctx.fillStyle = '#5a4a32'; ctx.strokeStyle = '#05060a'; ctx.lineWidth = Math.max(2, 2 * m); ctx.beginPath(); ctx.ellipse(sx, sy - 18 * m, 34 * m, 20 * m, 0.2, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#ddd6c4'; for (const [dx, r] of [[-10, -0.5], [6, 0.3]]) { ctx.save(); ctx.translate(sx + dx * m, sy - 34 * m); ctx.rotate(r); ctx.fillRect(-2.5 * m, -14 * m, 5 * m, 16 * m); ctx.restore(); } }, -0.2);
    ns.forEach((n, i) => PFX.burst(c, t, n, [-2.02 - i * 0.14, 0.26, 9.45], { seed: 40 + i, rate: 200, size: [0.012, 0.03], vel: R => [(R() - 0.5) * 0.8, 0.15 + R() * 0.4, (R() - 0.5) * 0.4], col: '190,175,150' }));
    PFX.mist(c, t, -5, [-2.4, 0.3, 6.5], [0.12, 0, 0.05], { seed: 45, rate: 6, pos: R => [-4 + R() * 3, 0.25 + R() * 0.6, 6 + R() * 2], size: [0.4, 0.8], alpha: 0.12, col: '120,135,160' });
    for (let i = 0; i < placed; i++) { const p = [-2.02 - i * 0.14, 0.255, 9.45]; spr3(c, p, (sx, sy, kk) => { const m = kk / 190; ctx.save(); ctx.translate(sx, sy); ctx.scale(1, 0.5); ctx.rotate(-0.1 + i * 0.12); ctx.fillStyle = '#ddd6c4'; ctx.strokeStyle = '#05060a'; ctx.lineWidth = 1.6 * m; ctx.fillRect(-3 * m, -22 * m, 6 * m, 44 * m); ctx.strokeRect(-3 * m, -22 * m, 6 * m, 44 * m); for (const yy of [-22, 22]) { ctx.beginPath(); ctx.arc(-3.5 * m, yy * m, 4.5 * m, 0, 7); ctx.arc(3.5 * m, yy * m, 4.5 * m, 0, 7); ctx.fill(); ctx.stroke(); } ctx.restore(); }, -0.3); }
  } });
  // the long hand coming down to place each bone
  const cur = placed < 3 ? ns[placed] : ns[2] + 1, dn = placed < 3 ? ease(seg(t, cur - 0.45, cur)) : 1 - ease(seg(t, P.n3 + 0.1, P.n3 + 0.6)), bi = Math.min(placed, 2), q = P3(c, [-2.02 - bi * 0.14, 0.3, 9.45]);
  if (q) { ctx.save(); ctx.translate(q[0], lerp(-200, q[1] - 40, dn)); ctx.strokeStyle = '#05060a'; ctx.lineCap = 'round'; ctx.lineWidth = 46; ctx.beginPath(); ctx.moveTo(30, -1400); ctx.lineTo(0, 0); ctx.stroke(); ctx.lineWidth = 14; for (let f = -2; f <= 2; f++) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(f * 18, 80, f * 26, 170 - Math.abs(f) * 22); ctx.stroke(); } ctx.restore(); }
  // the crack in the door: dark wood either side
  const wood = (x0, x1, j) => { ctx.fillStyle = '#120c07'; ctx.beginPath(); ctx.moveTo(x0, 0); ctx.lineTo(x1, 0); for (let y = 0; y <= H; y += 120) ctx.lineTo(x1 + Math.sin(y * 0.03 + j) * 14, y); ctx.lineTo(x0, H); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(90,60,30,0.35)'; ctx.lineWidth = 3; for (let i = 1; i < 5; i++) { const x = lerp(x0, x1, i / 5); ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + 8, H); ctx.stroke(); } };
  wood(0, 170, 1); ctx.save(); ctx.translate(W, 0); ctx.scale(-1, 1); wood(0, 170, 2); ctx.restore();
  ns.forEach((n, i) => { const d = t - n; if (d < 0) return; const s2 = eBack(seg(d, 0, 0.2)), a = i === placed - 1 ? 1 : 0.25; ctx.save(); ctx.translate(790, 1380); ctx.scale(s2, s2); T(String(i + 1), 0, 0, 200, `rgba(235,230,215,${a})`, { f: 'Anton', w: 400, glow: 'rgba(0,0,0,0.9)', gb: 30, stroke: '#05060a' }); ctx.restore(); });
  vign(0.7);
}
// 9 · sting: the rule, white on black
function sSting(t) {
  const P = P2, k = t - P.stingT;
  ctx.save(); sWake(P.stingT - 0.02 + k * 0.05); ctx.restore(); ctx.fillStyle = 'rgba(2,2,4,0.86)'; ctx.fillRect(0, 0, W, H);
  T('IF IT SOUNDS FAR…', 540, 860, 92, '#e9e2d0', { f: 'Anton', w: 400, a: ease(seg(k, 0, 0.15)) });
  T('HE IS CLOSE.', 540, 1010, 140, '#d01818', { f: 'Anton', w: 400, a: ease(seg(k, 0.5, 0.6)), glow: 'rgba(255,0,0,0.6)', gb: 40 });
}
function scene(t) {
  const P = P2;
  if (t < P.runT) sLoud(t); else if (t < P.fireT) sRun(t); else if (t < P.doorT) sLegend(t); else if (t < P.countT) sDoor(t); else if (t < P.whisperT) sCount(t); else if (t < P.barkT) sWhisper(t); else if (t < P.wakeT) sBark(t); else if (t < P.stingT) sWake(t); else if (t < P.endT) sSting(t); else sEnd(t);
}
const CAP_IDS = ['d1', 'd2', 'e1', 'e2', 'e3', 'f1', 'f2', 'f4', 'g1', 'g2', 'g3', 'h1', 'h2'];
function post(t) {
  const P = P2, G = t < P.fireT ? [0.15, 0.3] : t < P.wakeT ? (t >= P.countT && t < P.whisperT ? [0.2, 0.3] : [0.85, 0.3]) : t < P.endT ? [0.55, 0.25] : [0.3, 0.25];
  grade(G[0], G[1]);
  if (t >= P.doorT && t < P.countT) pulseZoom(1 + 0.012 * beat(t, 1.7) * (0.5 + seg(t, P.doorT, P.countT)));
  if (t >= P.whisperT && t < P.barkT) pulseZoom(1 + 0.008 * beat(t, 1.4));
  let ca = 16 * spike(t, P.vanishT, 0.5) + 12 * spike(t, P.thudT, 0.3) + 9 * (spike(t, P.n1, 0.2) + spike(t, P.n2, 0.2) + spike(t, P.n3, 0.2)) + 6 * spike(t, P.barkS, 0.25) + 10 * spike(t, WD('g3', 'open'), 0.6) + 12 * spike(t, P.whistleT, 0.5) + 14 * spike(t, P.stingT + 0.5, 0.45);
  for (const cu of CUTS) { const d = t - cu; if (d >= 0 && d < 0.22) { zoomBlur(1 - d / 0.22); ca += 6 * (1 - d / 0.22); } }
  chroma(ca);
  const gl = spike(t, P.vanishT, 0.25) + spike(t, P.whistleT, 0.3) * 0.8 + spike(t, P.stingT + 0.5, 0.3) + spike(t, P.thudT, 0.15) * 0.6;
  glitch(t, Math.min(1, gl));
}
function overlay(t) { if (t > P2.fireT && t < LE('e1') + 0.3) bossTag(t, LT('e1') + 0.2, 'EL SILBÓN', 'THE WHISTLER · VENEZUELA', 300);
  if (t < P2.stingT) T('NIGHTMARE #1 · PART 2', 70, 110, 34, 'rgba(208,24,24,0.85)', { al: 'left', f: 'Anton', w: 400, track: 6 }); }

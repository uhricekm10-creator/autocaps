// ===== Euro 92 / back-pass shots =====
const buf = document.createElement('canvas'); buf.width = W; buf.height = H; const bctx = buf.getContext('2d');
function blurAll(px, dim = 0) { bctx.filter = `blur(${px}px)`; bctx.clearRect(0, 0, W, H); bctx.drawImage(cv, 0, 0); bctx.filter = 'none'; ctx.drawImage(buf, 0, 0); if (dim) { ctx.fillStyle = `rgba(8,14,40,${dim})`; ctx.fillRect(0, 0, W, H); } }
const T = { s2: 3.2, s3: 6.95, s4: 9.65, s5: 13.9, s6: 15.75, s7: 20.92, s8: 22.42, s9: 26.77, s10: 27.92, s11: 30.02, s12: 32.47, s13: 34.02, s14: 37.97, end: 42.7 };
// near-hand screen position of a drawMan sprite (front or side view)
function handR(x, y, s, pose, look) { pose = Object.assign({}, POSE0, pose); const d = (look.dir || 1) * (look.flip || 1); const so = look.front ? 37 : 0; const sx = so * Math.cos((pose.tor + 90) * D2R), sy = so * Math.sin((pose.tor + 90) * D2R); const shx = Math.cos(pose.tor * D2R) * 79 + sx, shy = Math.sin(pose.tor * D2R) * 79 + sy; const hx = shx + Math.cos(pose.aR1 * D2R) * 54 + Math.cos(pose.aR2 * D2R) * 52, hy = shy + Math.sin(pose.aR1 * D2R) * 54 + Math.sin(pose.aR2 * D2R) * 52; return [x + hx * s * d, y + hy * s]; }

function flagBox(x, y, w, id, rot = 0, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot * D2R); ctx.scale(w / 150, w / 150); ctx.fillStyle = INK; rrect(-81, -56, 162, 112, 10); ctx.fill(); ctx.translate(-75, -50); ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 150, 100); ctx.clip(); flagArt(id); ctx.restore(); ctx.restore(); }
// TV score bug (top-left)
function scoreBug(t, a, b, sa, sb, clock, k = 1) {
  if (k <= 0) return;
  ctx.save(); ctx.globalAlpha = clamp(k); ctx.translate(lerp(-300, 0, eOut(k)), 0);
  const x = 40, y = 150, h = 74;
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; rrect(x + 6, y + 8, 520, h, 14); ctx.fill();
  ctx.fillStyle = '#10183a'; ctx.strokeStyle = INK; ctx.lineWidth = 6; rrect(x, y, 520, h, 14); ctx.fill(); ctx.stroke();
  flagBox(x + 46, y + h / 2, 52, a.flag); flagBox(x + 286, y + h / 2, 52, b.flag);
  ctx.fillStyle = '#fff'; ctx.font = '900 34px Inter'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText(a.name, x + 80, y + h / 2 + 2); ctx.fillText(b.name, x + 320, y + h / 2 + 2);
  ctx.fillStyle = '#ffd23f'; rrect(x + 176, y + 10, 76, h - 20, 10); ctx.fill();
  ctx.fillStyle = INK; ctx.textAlign = 'center'; ctx.fillText(`${sa}–${sb}`, x + 214, y + h / 2 + 2);
  if (clock != null) { ctx.fillStyle = '#ffffff'; rrect(x + 400, y + 12, 108, h - 24, 10); ctx.fill(); ctx.fillStyle = INK; ctx.font = '800 32px "JetBrains Mono"'; const m = Math.floor(clock), s = Math.floor((clock - m) * 60); ctx.fillText(`${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`, x + 454, y + h / 2 + 2); }
  ctx.restore();
}

// caption band guard: true when a screen point would sit under the captions
const inCap = (x, y) => x > 230 && x < 850 && y > 1150 && y < 1470;
// ---------- S1: 1990 World Cup, the most boring one ----------
const S1C = u => lookCam(lerp(-44, -36, u), lerp(20, 17, u), lerp(-36, -30, u), lerp(2, 6, u), 0, 6, 950, H * 0.56);
const S1P = (() => {
  const blue = [[-40, -8], [-28, 12], [-20, -20], [-8, 4], [-35, 22], [-14, 26], [5, -14], [12, 10], [-30, -26], [20, -2]];
  const white = [[-24, 0], [-10, -12], [-2, 16], [8, -24], [15, 20], [26, 6], [-44, 0], [30, -16], [2, 2], [-16, 12]];
  const out = [];
  for (const [arr, k] of [[blue, 'blue90'], [white, 'white90']]) for (const [x, z] of arr) out.push({ x, z, k });
  return out;
})();
function shot1(t) {
  const u = ease(seg(t, 0, T.s2)), c = S1C(u), cm = S1C(0.5);
  const ex = [];
  for (const p of S1P) { const q = P(cm, [p.x, 1.3, p.z]); if (q && inCap(q[0], q[1])) continue;
    ex.push({ d: depth(c, [p.x, 1, p.z]), draw: () => { const r = player(c, [p.x + Math.sin(t * 0.5 + p.x) * 0.3, p.z], F_STAND, kit(p.k, { dir: p.x < -10 ? 1 : -1, expr: 'serious' }), 1.5); if (r && t > 1.9 && (p.x * 7 + p.z) % 3 === 0) { const k = seg(t, 1.9 + (p.x % 5 + 5) * 0.05, 2.2 + (p.x % 5 + 5) * 0.05); ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = '#fff'; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.font = `italic 900 ${Math.max(20, r.s * 70)}px Inter`; ctx.textAlign = 'center'; const yy = r.y - r.s * 260 - (t - 1.9) * 30; ctx.strokeText('z', r.x + r.s * 40, yy); ctx.fillText('z', r.x + r.s * 40, yy); ctx.strokeText('Z', r.x + r.s * 75, yy - r.s * 60); ctx.fillText('Z', r.x + r.s * 75, yy - r.s * 60); ctx.restore(); } } });
  }
  ex.push({ d: depth(c, [-49, 1, 0]), draw: () => player(c, [-49, 0], F_STAND, kit('gk90', { expr: 'serious' }), 1.5) });
  ex.push({ d: depth(c, [-6, 0.1, 6]), draw: () => ball3(c, [-6.8, 0.2, 4]) });
  stadiumF(c, t, { crowd: 'mix', boards: ['ITALIA 90', 'WORLD CUP'] }, ex);
  scoreBug(t, { name: 'BLU', flag: 'ita' }, { name: 'WHT', flag: 'ita' }, 0, 0, null, 0);
  tag(540, 360, 'ITALIA 90', seg(t, 0.3, 0.5), '#ffffff', INK, 80, -4);
  tag(540, 520, 'WORLD CUP', seg(t, 0.55, 0.75), '#ffd23f', INK, 64, 3);
  tag(540, 1620, 'BORING…', seg(t, 2.05, 2.25), '#8fa3c7', INK, 72, -3);
}
// keeper holding ball (side sprite) + ball at the hands
function keeperHold(c, gp, look, scl, pose = F_GK_HOLD) {
  const r = player(c, gp, pose, look, scl); if (!r) return null;
  const d = (look.dir || 1);
  ballAt(r.x + HOLD_PT[0] * r.s * d, r.y + HOLD_PT[1] * r.s, 34 * r.s, 0.3);
  return r;
}
// ---------- back-pass scene (used for 1990 and for Denmark 92) ----------
function backPass(t, cf) {
  const t0 = cf.t0, kick = cf.kick, arrive = cf.arrive, waitT = cf.wait;
  const defX = -36.5, gkX = -48.6;
  const fol = t < kick ? defX - 0.4 : lerp(defX - 0.4, gkX + 0.9, ease(seg(t, kick + 0.05, arrive + 0.15)));
  const zin = ease(seg(t, waitT, cf.t1));
  const c = lookCam(fol + 0.2, 1.05, lerp(-4.4, -3.4, zin), fol, 1.0, 0, 1150, H * 0.42);
  const ex = [];
  const dp = t < kick - 0.25 ? F_STAND : t < kick ? mixPose(F_STAND, F_KICK_WIND, seg(t, kick - 0.25, kick)) : mixPose(F_KICK_WIND, F_PASS_BACK, seg(t, kick, kick + 0.1));
  ex.push({ d: depth(c, [defX, 1, 0.6]), draw: () => player(c, [defX, 0.6], dp, kit(cf.def, Object.assign({ dir: -1, expr: t < kick + 0.6 ? 'focus' : 'smile' }, cf.defLook || {})), 1) });
  const angry = t > waitT + 0.05;
  ex.push({ d: depth(c, [-40.5, 1, 2.6]), draw: () => player(c, [-40.5 + (angry ? Math.sin(t * 14) * 0.05 : 0), 2.6], angry ? F_ANGRY : F_STAND, kit(cf.opp, Object.assign({ dir: -1, expr: angry ? 'serious' : 'focus' }, cf.oppLook || {})), 1) });
  const pick = seg(t, arrive - 0.1, arrive + 0.25), rise = seg(t, arrive + 0.35, arrive + 0.7);
  const gp = rise > 0 ? mixPose(F_GK_PICK, F_GK_HOLD, ease(rise)) : mixPose(F_GK_READY, F_GK_PICK, ease(pick));
  const holding = t > arrive + 0.25;
  ex.push({ d: depth(c, [gkX, 1, 0]), draw: () => {
    const look = kit(cf.gk, Object.assign({ dir: 1, expr: t > waitT ? 'smile' : 'focus' }, cf.gkLook || {}));
    if (holding && rise > 0.6) keeperHold(c, [gkX, 0], look, 1, gp); else player(c, [gkX, 0], gp, look, 1);
  } });
  if (!holding || rise <= 0.6) {
    let bx, by = 0.17;
    if (t < kick) bx = defX - 0.6 + (cf.dribble ? 0.35 * Math.sin((t - t0) * 5) * (1 - seg(t, kick - 0.5, kick - 0.2)) : 0); else { const k = seg(t, kick, arrive); bx = lerp(defX - 0.6, gkX + 0.75, eOut(k)); }
    if (holding) { const k = ease(seg(t, arrive + 0.25, arrive + 0.7)); bx = gkX + 0.6; by = lerp(0.2, 1.25, k); }
    ex.push({ d: depth(c, [bx, by, 0.3]) - 0.3, draw: () => ball3(c, [bx, by, 0.3], -t * 12) });
  }
  stadiumF(c, t, cf.stadium, ex);
  return c;
}
// ---------- S2: a defender passes back, keeper picks it up and waits (1990) ----------
function shot2(t) {
  const t0 = T.s2;
  backPass(t, { t0, t1: T.s3, kick: 3.55, arrive: 4.55, wait: 5.85, def: 'blue90', defLook: { num: 5 }, opp: 'white90', gk: 'gk90', gkLook: { hair: 'tuft', hairCol: '#6b4a2b' }, stadium: { crowd: 'mix', boards: ['ITALIA 90', 'WORLD CUP'] } });
  const clk = 88 + 7 / 60 + (t < 5.85 ? (t - t0) * 0.02 : (5.85 - t0) * 0.02 + (t - 5.85) * 1.4);
  scoreBug(t, { name: 'BLU', flag: 'ita' }, { name: 'WHT', flag: 'ita' }, 0, 0, Math.min(clk, 90), seg(t, t0, t0 + 0.3));
  tag(540, 390, 'BACK PASS', seg(t, 3.7, 3.9) * (1 - seg(t, 4.7, 4.8)), '#ffd23f', INK, 66, -3);
  tag(540, 390, 'HANDS!', seg(t, 4.85, 5.05) * (1 - seg(t, 5.8, 5.9)), '#ffffff', INK, 72, 3);
  tag(540, 390, 'TICK… TOCK…', seg(t, 5.95, 6.15), '#8fa3c7', INK, 66, -3);
  stopwatch(540, 1690, 150, Math.max(0, t - 5.1) * 7, seg(t, 5.15, 5.4));
}
function stopwatch(x, y, r, ang, k) { if (k <= 0) return; const s = eBack(k); ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.arc(8, 10, r, 0, 7); ctx.fill();
  ctx.fillStyle = INK; rrect(-r * 0.18, -r * 1.32, r * 0.36, r * 0.3, 6); ctx.fill(); ctx.fillRect(-r * 0.08, -r * 1.08, r * 0.16, r * 0.14);
  ctx.fillStyle = '#ffffff'; ctx.strokeStyle = INK; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill(); ctx.stroke();
  ctx.lineWidth = 5; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; ctx.beginPath(); ctx.moveTo(Math.sin(a) * r * 0.78, -Math.cos(a) * r * 0.78); ctx.lineTo(Math.sin(a) * r * 0.9, -Math.cos(a) * r * 0.9); ctx.stroke(); }
  ctx.fillStyle = 'rgba(226,59,46,0.25)'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r * 0.75, -Math.PI / 2, -Math.PI / 2 + ang); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#e23b2e'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(ang) * r * 0.72, -Math.cos(ang) * r * 0.72); ctx.stroke();
  ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(0, 0, 11, 0, 7); ctx.fill(); ctx.restore(); }
// ---------- S3: fewest goals per game in World Cup history ----------
const GPG = [['1982', 2.81], ['1986', 2.54], ['1990', 2.21], ['1994', 2.71]];
function shot3(t) {
  const t0 = T.s3;
  shot1(1.6 + (t - t0) * 0.1); blurAll(14, 0.55);
  ctx.save(); ctx.translate(0, 0);
  tag(540, 330, 'WORLD CUP GOALS PER GAME', seg(t, t0 + 0.05, t0 + 0.25), '#ffffff', INK, 52, -3);
  const base = 1040, bw = 170, gap = 64, x0 = 540 - (4 * bw + 3 * gap) / 2, sc = 190;
  GPG.forEach(([yr, v], i) => {
    const k = eOut(seg(t, t0 + 0.2 + i * 0.12, t0 + 0.7 + i * 0.12)), x = x0 + i * (bw + gap), h = v * sc * k;
    const hi = yr === '1990', pulse = hi ? seg(t, 7.6, 7.9) : 0;
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; rrect(x + 10, base - h + 12, bw, h, 14); ctx.fill();
    ctx.fillStyle = hi ? '#e23b2e' : '#8fa3c7'; ctx.strokeStyle = INK; ctx.lineWidth = 8; rrect(x, base - h, bw, h, 14); ctx.fill(); ctx.stroke();
    if (hi && pulse > 0) { ctx.save(); ctx.globalAlpha = 0.5 * pulse; ctx.strokeStyle = '#ffd23f'; ctx.lineWidth = 16; rrect(x - 10, base - h - 10, bw + 20, h + 20, 20); ctx.stroke(); ctx.restore(); }
    ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(x + 16, base - h + 16, 16, Math.max(0, h - 32));
    ctx.font = 'italic 900 52px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
    ctx.strokeStyle = INK; ctx.lineWidth = 12; ctx.strokeText(yr, x + bw / 2, base + 50); ctx.fillStyle = hi ? '#ffd23f' : '#fff'; ctx.fillText(yr, x + bw / 2, base + 50);
    if (k > 0.95) { const vk = hi ? 1 + 0.25 * eBack(pulse) : 1; ctx.save(); ctx.translate(x + bw / 2, base - h - 52); ctx.scale(vk, vk); ctx.font = 'italic 900 58px Inter'; ctx.strokeText(v.toFixed(2), 0, 0); ctx.fillStyle = hi ? '#ffd23f' : '#fff'; ctx.fillText(v.toFixed(2), 0, 0); ctx.restore(); }
  });
  ctx.restore();
  tag(540, 1650, 'FEWEST EVER', seg(t, 7.6, 7.8), '#e23b2e', '#fff', 80, -3);
}
// ---------- Euro 92 board (S4 + S5) ----------
const SWE_CAM = u => lookCam(lerp(-30, -24, u), 14, lerp(-30, -26, u), 10, 2, 10, 950, H * 0.5);
function sweStadium(t, u, opt = {}) { stadiumF(SWE_CAM(u), t, Object.assign({ crowd: 'mix', boards: ['EURO 92', 'SVERIGE'] }, opt), []); }
const GROUPS92 = [[['swe', 'SWE'], ['fra', 'FRA'], ['eng', 'ENG'], ['yug', 'YUG']], [['ned', 'NED'], ['ger', 'GER'], ['sco', 'SCO'], ['cis', 'CIS']]];
function teamCard(x, y, id, name, k, rot = 0, a = 1) {
  if (k <= 0 || a <= 0) return; const s = eBack(k); ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(rot * D2R); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; rrect(-95 + 8, -100 + 10, 190, 200, 18); ctx.fill();
  ctx.fillStyle = '#ffffff'; ctx.strokeStyle = INK; ctx.lineWidth = 7; rrect(-95, -100, 190, 200, 18); ctx.fill(); ctx.stroke();
  flagBox(0, -30, 150, id);
  ctx.fillStyle = INK; ctx.font = 'italic 900 46px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(name, 0, 62);
  ctx.restore();
}
function stamp(x, y, text, k, col = '#e23b2e', rot = -12, size = 64) {
  if (k <= 0) return; const s = 1 + 1.2 * (1 - eOut(k)); ctx.save(); ctx.globalAlpha = clamp(k * 2); ctx.translate(x, y); ctx.rotate(rot * D2R); ctx.scale(s, s);
  ctx.font = `italic 900 ${size}px Inter`; const w = ctx.measureText(text).width + 40, h = size * 1.3;
  ctx.fillStyle = 'rgba(255,255,255,0.85)'; rrect(-w / 2, -h / 2, w, h, 12); ctx.fill();
  ctx.strokeStyle = col; ctx.lineWidth = 9; rrect(-w / 2, -h / 2, w, h, 12); ctx.stroke();
  ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 4); ctx.restore();
}
const SLOT = (g, i) => [540 + (i - 1.5) * 232, g ? 900 : 610];
function euroBoard(t, t0, yugOut = 0, denIn = 0) {
  tag(540, 260, "EURO '92", seg(t, t0 + 0.05, t0 + 0.25), '#ffd23f', INK, 90, -4);
  const k0 = seg(t, t0 + 0.2, t0 + 0.4); if (k0 > 0) { tag(600, 395, 'SWEDEN', k0, '#ffffff', INK, 56, 3); flagBox(395, 392, 92, 'swe', 3, k0); }
  ctx.font = 'italic 900 34px Inter'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  GROUPS92.forEach((g, gi) => g.forEach(([id, nm], i) => {
    const [x, y] = SLOT(gi, i); const k = seg(t, t0 + 0.35 + (gi * 4 + i) * 0.06, t0 + 0.6 + (gi * 4 + i) * 0.06);
    if (id === 'yug' && yugOut > 0) { const f = eIn(seg(yugOut, 0.45, 1)); teamCard(x + f * 700, y - Math.sin(f * Math.PI) * 120, id, nm, k, f * 40, 1); if (yugOut > 0.05) stamp(x + f * 700, y - Math.sin(f * Math.PI) * 120, 'BANNED', seg(yugOut, 0.05, 0.22), '#e23b2e', -14, 48); }
    else teamCard(x, y, id, nm, k);
  }));
  if (denIn > 0) { const [x, y] = SLOT(0, 3), k = eOut(denIn); teamCard(lerp(1300, x, k), y, 'den', 'DEN', 1, lerp(20, 0, k)); }
}
// ---------- S4: two years later: Euro 92. Denmark didn't even qualify ----------
function shot4(t) {
  const t0 = T.s4; sweStadium(t, seg(t, t0, T.s5)); blurAll(10, 0.5);
  euroBoard(t, t0);
  // Denmark: outside, at the bottom
  const k = seg(t, 12.0, 12.25);
  if (k > 0) { teamCard(540, 1700, 'den', 'DEN', k, 4); stamp(560, 1690, 'NOT QUALIFIED', seg(t, 12.7, 12.9), '#e23b2e', -10, 50); }
}
// ---------- S5: Yugoslavia gets banned -> Denmark in ----------
function shot5(t) {
  const t0 = T.s5; sweStadium(t, 1 + seg(t, t0, T.s6) * 0.3); blurAll(10, 0.5);
  euroBoard(t, t0 - 3, seg(t, 14.15, 15.0), seg(t, 15.05, 15.45));
  if (t < 15.05) teamCard(540 + eIn(seg(t, 14.8, 15.05)) * 760, 1700, 'den', 'DEN', 1, 4);
  tag(540, 1680, 'DENMARK IN!', seg(t, 15.4, 15.6), '#e23b2e', '#fff', 70, -3);
}
// ---------- S6: the call, two weeks before kickoff; kitchen ----------
function kitchen(t) {
  // wall: left part old yellow, right part freshly painted mint
  ctx.fillStyle = '#e9d7a0'; ctx.fillRect(0, 0, W, H);
  const pw = 520; ctx.fillStyle = '#a9dcc9'; ctx.beginPath(); ctx.moveTo(W, 0); ctx.lineTo(W - pw, 0); for (let y = 0; y <= 1250; y += 50) ctx.lineTo(W - pw + Math.sin(y * 0.05) * 18 + (y % 100 ? 10 : -6), y); ctx.lineTo(W, 1250); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,0.05)'; for (let x = 0; x < W; x += 90) ctx.fillRect(x, 0, 4, 1250);
  // window
  ctx.fillStyle = '#1b2a5a'; ctx.strokeStyle = INK; ctx.lineWidth = 10; rrect(90, 300, 330, 380, 14); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#f3efe0'; ctx.beginPath(); ctx.arc(330, 380, 30, 0, 7); ctx.fill();
  ctx.strokeStyle = '#e9e4d8'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(255, 300); ctx.lineTo(255, 680); ctx.moveTo(90, 490); ctx.lineTo(420, 490); ctx.stroke();
  ctx.strokeStyle = INK; ctx.lineWidth = 10; rrect(90, 300, 330, 380, 14); ctx.stroke();
  // calendar
  ctx.fillStyle = '#fff'; rrect(520, 300, 250, 300, 12); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#e23b2e'; rrect(520, 300, 250, 70, 12); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#fff'; ctx.font = 'italic 900 32px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('JUNE 1992', 645, 337);
  ctx.fillStyle = INK; ctx.font = '700 22px Inter';
  for (let i = 0; i < 30; i++) { const cx = 548 + (i % 7) * 32, cy = 400 + Math.floor(i / 7) * 40; ctx.fillText(String(i + 1), cx, cy); }
  const ck = seg(t, 17.15, 17.45); if (ck > 0) { ctx.strokeStyle = '#e23b2e'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(548 + 2 * 32, 400 + 40 - 7, 19, -Math.PI / 2, -Math.PI / 2 + ck * Math.PI * 2); ctx.stroke(); }
}
function counterFG() {
  // counter + cabinets
  ctx.fillStyle = '#c8a27a'; ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.fillRect(-10, 1180, W + 20, 760); ctx.strokeRect(-10, 1180, W + 20, 760);
  ctx.fillStyle = '#efe9dc'; ctx.fillRect(-10, 1160, W + 20, 40); ctx.strokeRect(-10, 1160, W + 20, 40);
  for (let x = 30; x < W; x += 260) { ctx.fillStyle = '#d8b48b'; rrect(x, 1240, 230, 600, 12); ctx.fill(); ctx.stroke(); ctx.fillStyle = INK; rrect(x + 180, 1500, 18, 70, 8); ctx.fill(); }
  // drop sheet on counter
  // paint tray + can on the counter
  ctx.fillStyle = '#7f8794'; ctx.beginPath(); ctx.moveTo(620, 1160); ctx.lineTo(860, 1160); ctx.lineTo(830, 1120); ctx.lineTo(650, 1120); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#a9dcc9'; ctx.fillRect(660, 1126, 160, 18);
  ctx.fillStyle = '#c9ced8'; rrect(880, 1030, 130, 135, 10); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#a9dcc9'; ctx.fillRect(884, 1070, 122, 50);
  ctx.fillStyle = INK; ctx.font = '900 26px Inter'; ctx.textAlign = 'center'; ctx.fillText('PAINT', 945, 1100);
}
function phone(x, y, ring, off) {
  ctx.save(); ctx.translate(x + (ring ? Math.sin(ring * 90) * 6 : 0), y);
  ctx.fillStyle = '#d8312a'; ctx.strokeStyle = INK; ctx.lineWidth = 7; rrect(-70, -110, 140, 220, 22); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#f4f0e6'; rrect(-48, -20, 96, 110, 10); ctx.fill(); ctx.stroke();
  ctx.fillStyle = INK; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.arc(-26 + (i % 3) * 26, 8 + Math.floor(i / 3) * 28, 8, 0, 7); ctx.fill(); }
  if (!off) { ctx.fillStyle = '#d8312a'; rrect(-86, -150, 172, 52, 24); ctx.fill(); ctx.stroke(); }
  ctx.restore();
}
function shot6(t) {
  const t0 = T.s6;
  const zoom = 1 + 0.06 * ease(seg(t, t0, T.s7));
  ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(zoom, zoom); ctx.translate(-W / 2, -H / 2);
  kitchen(t);
  const ans = 16.55, ring = t < ans ? t - t0 : 0;
  phone(250, 860, ring, t >= ans);
  // ladder
  ctx.strokeStyle = '#9a7a4e'; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(700, 1160); ctx.lineTo(780, 560); ctx.moveTo(900, 1160); ctx.lineTo(820, 560); ctx.stroke();
  ctx.lineWidth = 10; for (let k = 1; k < 6; k++) { const u = k / 6; ctx.beginPath(); ctx.moveTo(lerp(700, 780, u), lerp(1160, 560, u)); ctx.lineTo(lerp(900, 820, u), lerp(1160, 560, u)); ctx.stroke(); }
  // coach
  const look = { top: '#f4f1ea', shorts: '#3d5a8a', piping: '', stripe: '', text: '', hair: 'flat', hairCol: '#8c8c8c', shoe: '#5a3b22', sock: false, expr: t < ans ? 'calm' : t < 17.0 ? 'shock' : t < 18.6 ? 'joy' : 'laugh', dir: -1 };
  let pose;
  if (t < ans - 0.3) pose = { tor: -90, head: 0, fx: 0, lL1: 96, lL2: 92, lR1: 84, lR2: 88, aL1: 100, aL2: 95, aR1: -40 + Math.sin(t * 9) * 20, aR2: -70 + Math.sin(t * 9) * 20 };
  else pose = { tor: -90, head: -6, fx: 0, lL1: 98, lL2: 92, lR1: 82, lR2: 88, aL1: 110, aL2: 100, aR1: 80, aR2: 90 };
  const cx = lerp(640, 440, ease(seg(t, ans - 0.45, ans))), cy = 1040, sc = 1.25;
  look.front = true; look.dir = 1;
  drawMan(cx, cy, sc, pose, look);
  const hp = handR(cx, cy, sc, pose, look);
  if (t < ans - 0.3) { // paint roller
    ctx.strokeStyle = INK; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(hp[0], hp[1]); ctx.lineTo(hp[0] + 10, hp[1] - 70); ctx.lineTo(hp[0] + 40, hp[1] - 80); ctx.stroke();
    ctx.fillStyle = '#a9dcc9'; ctx.lineWidth = 6; rrect(hp[0] + 30, hp[1] - 135, 34, 110, 12); ctx.fill(); ctx.stroke();
  } else { // handset at ear + cord
    const ex = cx - 70 * sc, ey = cy - 190 * sc;
    ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(250, 760); for (let i = 0; i <= 30; i++) { const u = i / 30; ctx.lineTo(lerp(250, ex, u) + Math.sin(u * 60) * 10, lerp(760, ey + 40, u) + 60 * Math.sin(u * Math.PI)); } ctx.stroke();
    ctx.save(); ctx.translate(ex, ey); ctx.rotate(-0.3); ctx.fillStyle = '#d8312a'; ctx.lineWidth = 7; rrect(-24, -60, 48, 130, 22); ctx.fill(); ctx.stroke(); ctx.restore();
  }
  counterFG();
  ctx.restore();
  if (t < ans) { for (const [x, y, r] of [[96, 1030, -14], [440, 760, 12]]) bigText(x, y, 'RING!', Math.sin(t * 22) > -0.2 ? 1 : 0, 52, '#ffd23f', r); }
  tag(540, 200, 'UEFA CALLING', seg(t, 15.85, 16.05) * (1 - seg(t, 16.6, 16.7)), '#ffffff', INK, 62, -3);
  tag(540, 200, "YOU'RE IN!", seg(t, 16.65, 16.85), '#e23b2e', '#fff', 72, -3);
  tag(540, 1640, 'KICKOFF: 10 JUNE', seg(t, 17.1, 17.3) * (1 - seg(t, 18.6, 18.7)), '#ffd23f', INK, 62, 3);
  tag(540, 1640, 'NEW KITCHEN…', seg(t, 18.8, 19.0) * (1 - seg(t, 19.85, 19.95)), '#a9dcc9', INK, 66, -3);
  tag(540, 1640, 'KITCHEN? LATER.', seg(t, 19.95, 20.15), '#ffffff', INK, 66, 3);
}
// ---------- S7: nobody believes in them ----------
function shot7(t) {
  const t0 = T.s7, u = ease(seg(t, t0, T.s8));
  const c = lookCam(0, 1.2, lerp(-4.4, -3.9, u), 0, 1.0, 0, 1150, H * 0.36);
  const ex = [];
  const team = [[-1.65, 0.3, 3, 'flat', '#3a2a1a'], [-0.55, 0.1, 6, 'tuft', '#d8b25a'], [0.55, 0.0, 10, 'flat', '#6b4a2b'], [1.65, 0.25, 14, 'tuft', '#3a2a1a']];
  for (const [x, z, n, hr, hc] of team) ex.push({ d: depth(c, [x, 1, z]), draw: () => player(c, [x, z], { tor: -90, head: 0, fx: 0, lL1: 98, lL2: 92, lR1: 82, lR2: 88, aL1: 102, aL2: 96, aR1: 78, aR2: 84 }, kit('den', { front: true, num: n, hair: hr, hairCol: hc, expr: t > 21.7 ? 'focus' : 'serious' }), 1) });
  stadiumF(c, t, { crowd: 'mix', boards: ['EURO 92', 'SVERIGE'] }, ex);
  flagBox(540, 150, 120, 'den', -3, seg(t, t0 + 0.05, t0 + 0.25));
  stamp(300, 300, 'NO CHANCE', seg(t, 21.15, 21.3), '#e23b2e', -12, 52);
  stamp(790, 270, 'TOO LATE', seg(t, 21.4, 21.55), '#e23b2e', 10, 52);
  tag(540, 1640, 'UNDERDOGS', seg(t, 21.75, 21.95), '#ffffff', INK, 84, -3);
}
// ---------- S8: so they play the boring way: pass it back, keeper grabs it, clock runs ----------
function shot8(t) {
  const t0 = T.s8;
  backPass(t, { t0, t1: T.s9, dribble: true, kick: 24.15, arrive: 24.85, wait: 25.75, def: 'den', defLook: { num: 4, hair: 'tuft', hairCol: '#d8b25a' }, opp: 'ger', gk: 'schm', gkLook: { num: 1, hair: 'tuft', hairCol: '#e2c46a' }, stadium: { crowd: 'den', boards: ['EURO 92', 'SVERIGE'], scarf: '#d8202f' } });
  tag(540, 390, 'THE BORING WAY', seg(t, 22.55, 22.75) * (1 - seg(t, 24.0, 24.1)), '#8fa3c7', INK, 62, -3);
  tag(540, 390, 'PASS IT BACK', seg(t, 24.1, 24.3) * (1 - seg(t, 24.8, 24.9)), '#ffd23f', INK, 66, -3);
  tag(540, 390, 'GRAB!', seg(t, 24.9, 25.1) * (1 - seg(t, 25.7, 25.8)), '#ffffff', INK, 72, 3);
  tag(540, 390, 'CLOCK RUNS…', seg(t, 25.8, 26.0), '#e23b2e', '#fff', 66, -3);
  stopwatch(540, 1690, 150, Math.max(0, t - 25.2) * 7, seg(t, 25.25, 25.5));
  const dk = seg(t, t0 + 0.05, t0 + 0.3); if (dk > 0) { flagBox(110, 190, 90, 'den', 0, dk); ctx.save(); ctx.globalAlpha = dk; ctx.font = 'italic 900 44px Inter'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.strokeStyle = INK; ctx.lineWidth = 10; ctx.strokeText("EURO '92", 175, 192); ctx.fillStyle = '#fff'; ctx.fillText("EURO '92", 175, 192); ctx.restore(); }
}
// big result card
function resultCard(x, y, a, b, sa, sb, k, sub) {
  if (k <= 0) return; const s = eBack(k); ctx.save(); ctx.translate(x, y); ctx.rotate(-3 * D2R); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; rrect(-400 + 10, -110 + 12, 800, 220, 30); ctx.fill();
  ctx.fillStyle = '#10183a'; ctx.strokeStyle = INK; ctx.lineWidth = 9; rrect(-400, -110, 800, 220, 30); ctx.fill(); ctx.stroke();
  flagBox(-300, -20, 120, a.flag); flagBox(300, -20, 120, b.flag);
  ctx.font = 'italic 900 40px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#fff';
  ctx.fillText(a.name, -300, 70); ctx.fillText(b.name, 300, 70);
  ctx.fillStyle = '#ffd23f'; rrect(-150, -80, 300, 160, 22); ctx.fill(); ctx.stroke();
  ctx.fillStyle = INK; ctx.font = 'italic 900 120px Inter'; ctx.fillText(`${sa}–${sb}`, 0, 6);
  if (sub) { ctx.font = 'italic 900 34px Inter'; ctx.fillStyle = '#fff'; ctx.fillText(sub, 0, 135); }
  ctx.restore();
}
const F_JUMP = { tor: -90, head: -8, fx: 0, lL1: 110, lL2: 70, lR1: 70, lR2: 110, aL1: -130, aL2: -115, aR1: -50, aR2: -65 };
// ---------- S9: they beat France ----------
function shot9(t) {
  const t0 = T.s9, u = seg(t, t0, T.s10);
  const c = lookCam(lerp(-0.4, 0.4, u), 1.3, -4.6, 0, 1.15, 0, 1100, H * 0.42);
  const ex = [];
  const hop = Math.max(0, Math.sin((t - t0) * 9)) * 0.35;
  ex.push({ d: depth(c, [0, 1, 0]), draw: () => { const q = P(c, [0, 0.74 + hop, 0]); if (!q) return; const sc = c.f / q[2] * MPX; ctx.fillStyle = 'rgba(0,0,0,0.25)'; const g = P(c, [0, 0, 0]); ctx.beginPath(); ctx.ellipse(g[0], g[1], 70 * sc, 16 * sc, 0, 0, 7); ctx.fill(); drawMan(q[0], q[1], sc, F_JUMP, kit('den', { front: true, num: 9, hair: 'tuft', hairCol: '#3a2a1a', expr: 'joy' })); } });
  ex.push({ d: depth(c, [-1.8, 1, 1.5]), draw: () => player(c, [-1.9, 1.6], F_ANGRY, kit('fra', { dir: 1, expr: 'serious' }), 1) });
  stadiumF(c, t, { crowd: 'den', boards: ['EURO 92', 'SVERIGE'], cheer: true, scarf: '#d8202f', flags: ['den'] }, ex);
  resultCard(540, 400, { name: 'DEN', flag: 'den' }, { name: 'FRA', flag: 'fra' }, 2, 1, seg(t, t0 + 0.05, t0 + 0.3), 'GROUP STAGE');
  confetti(t, t0 + 0.1);
}
// ---------- S10: they knock out the Dutch on penalties ----------
function shot10(t) {
  const t0 = T.s10, run0 = 28.05, kickT = 28.5, saveT = 28.78;
  const c = lookCam(27, 7.4, -0.8, 50, 0.9, 0, 2300, H * 0.34);
  const ex = [];
  // keeper (front view), dives to his left (our right) = +z
  const dv = ease(seg(t, kickT - 0.05, saveT)), back = seg(t, saveT + 0.35, saveT + 0.9);
  const gz = -2.6 * dv, gy = 0.74 * 1.35 + Math.sin(dv * Math.PI) * 0.5 - dv * 0.35 * (1 - back * 0);
  const gkPose = dv > 0 ? { tor: -90, head: 0, fx: 0, lL1: 105, lL2: 95, lR1: 75, lR2: 85, aL1: -160, aL2: -170, aR1: -20, aR2: -10 } : F_GK_READY;
  ex.push({ d: depth(c, [51.8, 1, gz]), draw: () => { const q = P(c, [51.8, gy, gz]); if (!q) return; const sc = c.f / q[2] * MPX * 1.35; const g = P(c, [51.8, 0, gz]); ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.beginPath(); ctx.ellipse(g[0], g[1], 70 * sc, 16 * sc, 0, 0, 7); ctx.fill(); drawMan(q[0], q[1], sc, gkPose, kit('schm', { front: true, num: 1, hair: 'tuft', hairCol: '#e2c46a', expr: t > saveT ? 'joy' : 'focus', rot: 72 * dv })); } });
  // ball
  let bp;
  if (t < kickT) bp = [41.5, 0.17, 0];
  else if (t < saveT) { const k = seg(t, kickT, saveT); bp = [lerp(41.5, 51.6, k), lerp(0.17, 1.0, k) + Math.sin(k * Math.PI) * 0.3, lerp(0, -2.9, k)]; }
  else { const k = seg(t, saveT, saveT + 0.8); bp = [lerp(51.6, 47.5, k), 1.0 + Math.sin(k * Math.PI) * 2.2 - k * 0.8, lerp(-2.9, -6.5, k)]; }
  ex.push({ d: depth(c, bp) - 0.2, draw: () => ball3(c, bp, t * 10) });
  // taker (back view)
  const rx = t < run0 ? 39.9 : lerp(39.9, 41.1, ease(seg(t, run0, kickT)));
  const tp = t < kickT - 0.15 ? runFront(t < run0 ? 0 : (t - run0) * 14) : mixPose(F_KICK_WIND, F_PASS_BACK, seg(t, kickT - 0.05, kickT + 0.1));
  ex.push({ d: depth(c, [rx, 1, -0.35]), draw: () => { const q = P(c, [rx, 0.74, -0.35]); if (!q) return; const sc = c.f / q[2] * MPX; const g = P(c, [rx, 0, -0.35]); ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.beginPath(); ctx.ellipse(g[0], g[1], 70 * sc, 16 * sc, 0, 0, 7); ctx.fill(); drawMan(q[0], q[1], sc, t < kickT - 0.15 ? tp : Object.assign({}, runFront(0), { lR1: lerp(80, 40, seg(t, kickT - 0.1, kickT)), lR2: lerp(88, 50, seg(t, kickT - 0.1, kickT)) }), kit('ned', { back: true, front: true, num: 9, hair: 'flat', hairCol: '#3a2a1a' })); } });
  stadiumF(c, t, { crowd: 'mix', boards: ['EURO 92', 'SVERIGE'], cheer: t > saveT, flags: ['den', 'ned'] }, ex);
  tag(540, 200, 'SEMI-FINAL: PENALTIES', seg(t, t0 + 0.05, t0 + 0.25) * (1 - seg(t, saveT, saveT + 0.08)), '#f47a1f', '#fff', 54, -3);
  tag(540, 200, 'SAVED!', seg(t, saveT + 0.02, saveT + 0.2), '#ffd23f', INK, 90, -4);
  stamp(540, 1680, 'DEN WIN 5–4 ON PENS', seg(t, 29.25, 29.4), '#d8202f', -6, 50);
}
// ---------- S11: final: Germany, the world champions ----------
function shot11(t) {
  const t0 = T.s11, u = ease(seg(t, t0, T.s12));
  const c = lookCam(0, 1.15, lerp(-4.8, -4.2, u), 0, 1.1, 0, 1100, H * 0.4);
  const ex = [];
  ex.push({ d: depth(c, [-0.95, 1, 0]), draw: () => player(c, [-0.95, 0], t > 31.1 ? { tor: -92, head: -6, fx: 0.6, lL1: 100, lL2: 92, lR1: 80, lR2: 88, aL1: 50, aL2: -150, aR1: 40, aR2: -160 } : F_STAND, kit('ger', { dir: 1, expr: t > 31.1 ? 'smile' : 'serious', hair: 'flat', hairCol: '#c9a24a' }), 1) });
  ex.push({ d: depth(c, [0.95, 1, 0]), draw: () => player(c, [0.95, 0], F_STAND, kit('den', { dir: -1, expr: 'focus', hair: 'tuft', hairCol: '#3a2a1a' }), 1) });
  ex.push({ d: depth(c, [0, 0.2, 0.2]), draw: () => ball3(c, [0, 0.17, 0.2]) });
  stadiumF(c, t, { crowd: 'final', boards: ['EURO 92', 'SVERIGE'], flags: ['den', 'ger'] }, ex);
  tag(540, 230, 'THE FINAL', seg(t, t0 + 0.05, t0 + 0.25), '#ffd23f', INK, 90, -4);
  const k = seg(t, 30.55, 30.75); if (k > 0) { tag(610, 380, 'GOTHENBURG', k, '#ffffff', INK, 50, 3); flagBox(370, 376, 80, 'swe', 3, k); }
  const g = seg(t, 31.15, 31.35); if (g > 0) { flagBox(300, 1640, 120, 'ger', -4, g); tag(640, 1645, 'WORLD CHAMPIONS', g, '#ffffff', INK, 54, -4); }
}
// ---------- Henri Delaunay trophy (original 1960 version: silver cup on a dark marble plinth) ----------
function trophy(x, y, s, glow = 0) { // (x,y) = bottom centre
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (glow > 0) { const g = ctx.createRadialGradient(0, -200, 10, 0, -200, 260); g.addColorStop(0, `rgba(255,250,220,${0.55 * glow})`); g.addColorStop(1, 'rgba(255,250,220,0)'); ctx.fillStyle = g; ctx.fillRect(-260, -460, 520, 520); }
  ctx.lineJoin = 'round'; ctx.strokeStyle = INK; ctx.lineWidth = 6;
  // marble plinth (two tiers)
  const mg = ctx.createLinearGradient(-60, 0, 60, 0); mg.addColorStop(0, '#1b1d22'); mg.addColorStop(0.45, '#3a3d46'); mg.addColorStop(1, '#141519');
  ctx.fillStyle = mg; ctx.fillRect(-62, -46, 124, 46); ctx.strokeRect(-62, -46, 124, 46);
  ctx.fillRect(-50, -74, 100, 28); ctx.strokeRect(-50, -74, 100, 28);
  ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-40, -36); ctx.quadraticCurveTo(-10, -20, 30, -40); ctx.moveTo(-30, -66); ctx.lineTo(20, -52); ctx.stroke();
  ctx.strokeStyle = INK; ctx.lineWidth = 6;
  const sil = ctx.createLinearGradient(-80, 0, 80, 0); sil.addColorStop(0, '#8d949e'); sil.addColorStop(0.3, '#f4f6f8'); sil.addColorStop(0.5, '#c9ced6'); sil.addColorStop(0.75, '#eef1f4'); sil.addColorStop(1, '#7d838d');
  ctx.fillStyle = sil;
  // round silver foot + stem
  ctx.beginPath(); ctx.ellipse(0, -80, 44, 10, 0, 0, 7); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-40, -82); ctx.quadraticCurveTo(-16, -96, -13, -130); ctx.lineTo(13, -130); ctx.quadraticCurveTo(16, -96, 40, -82); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, -132, 22, 7, 0, 0, 7); ctx.fill(); ctx.stroke();
  // tall cup body, narrow at the base, flaring to the rim
  ctx.beginPath(); ctx.moveTo(-16, -136); ctx.bezierCurveTo(-46, -170, -44, -250, -62, -330); ctx.lineTo(62, -330); ctx.bezierCurveTo(44, -250, 46, -170, 16, -136); ctx.closePath(); ctx.fill(); ctx.stroke();
  // rim
  ctx.beginPath(); ctx.ellipse(0, -330, 62, 12, 0, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#5d636d'; ctx.beginPath(); ctx.ellipse(0, -330, 50, 8, 0, 0, 7); ctx.fill();
  // moulded bands + highlight
  ctx.strokeStyle = 'rgba(60,66,76,0.55)'; ctx.lineWidth = 4; for (const yy of [-176, -290]) { const w = yy < -250 ? 52 : 36; ctx.beginPath(); ctx.ellipse(0, yy, w, 6, 0, 0, Math.PI); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-26, -160); ctx.quadraticCurveTo(-34, -240, -44, -316); ctx.stroke();
  // sparkle
  const sp = (sx, sy, r) => { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(sx, sy - r); ctx.lineTo(sx + r * 0.25, sy - r * 0.25); ctx.lineTo(sx + r, sy); ctx.lineTo(sx + r * 0.25, sy + r * 0.25); ctx.lineTo(sx, sy + r); ctx.lineTo(sx - r * 0.25, sy + r * 0.25); ctx.lineTo(sx - r, sy); ctx.lineTo(sx - r * 0.25, sy - r * 0.25); ctx.closePath(); ctx.fill(); };
  if (glow > 0) { sp(40, -300, 18 * glow); sp(-30, -200, 12 * glow); }
  ctx.restore();
}
// ---------- S12: Denmark wins 2-0 ----------
function shot12(t) {
  const t0 = T.s12, g1 = 32.75, g2 = 33.4;
  const c = lookCam(41.5, 2.0, -7.5, 52.5, 1.1, 0.4, 1250, H * 0.38);
  const ex = [];
  const shot = t < g2 - 0.3 ? g1 : g2, k = seg(t, shot - 0.3, shot), from = shot === g1 ? [44, 0.4, -4] : [45, 0.3, 4];
  const to = shot === g1 ? [53.6, 1.6, 2.4] : [53.6, 0.6, -2.6];
  const bp = k < 1 ? [lerp(from[0], to[0], k), lerp(from[1], to[1], k) + Math.sin(k * Math.PI) * 0.4, lerp(from[2], to[2], k)] : [to[0] + 0.5, Math.max(0.17, to[1] - (t - shot) * 3), to[2]];
  const dv = seg(t, shot - 0.15, shot + 0.1), dz = shot === g1 ? 1 : -1;
  ex.push({ d: depth(c, [51.8, 1, 0]), draw: () => { const q = P(c, [51.8, 0.95 - dv * 0.3, dz * 1.6 * dv]); if (!q) return; const sc = c.f / q[2] * MPX * 1.25; drawMan(q[0], q[1], sc, dv > 0 ? { tor: -90, head: 0, fx: 0, lL1: 105, lL2: 95, lR1: 75, lR2: 85, aL1: -160, aL2: -170, aR1: -20, aR2: -10 } : F_GK_READY, kit('gk90', { front: true, expr: dv > 0.5 ? 'shock' : 'focus', rot: -dz * 60 * dv, hair: 'flat', hairCol: '#3a2a1a' })); } });
  ex.push({ d: depth(c, bp) - 0.2, draw: () => ball3(c, bp, t * 12) });
  stadiumF(c, t, { crowd: 'final', boards: ['EURO 92', 'SVERIGE'], cheer: t > g1, scarf: '#d8202f', flags: ['den', 'den', 'ger'] }, ex);
  const sc = t < g1 ? 0 : t < g2 ? 1 : 2, clk = t < g2 - 0.3 ? 18 + 12 / 60 : 78 + 30 / 60;
  scoreBug(t, { name: 'DEN', flag: 'den' }, { name: 'GER', flag: 'ger' }, sc, 0, clk, 1);
  bigText(540, 470, 'GOAL!', seg(t, g1, g1 + 0.12) * (1 - seg(t, g2 - 0.35, g2 - 0.3)), 170, '#ffd23f', -5);
  bigText(540, 470, '2–0!', seg(t, g2, g2 + 0.12), 200, '#ffd23f', -5);
  tag(540, 1660, t < g2 - 0.3 ? "JENSEN 18'" : "VILFORT 78'", seg(t, g1 + 0.05, g1 + 0.2), '#d8202f', '#fff', 60, 3);
  confetti(t, g2);
}
// ---------- S13: weeks later the rule changes: no more picking up back passes ----------
const F_REF = { tor: -90, head: -4, fx: 0.6, lL1: 98, lL2: 92, lR1: 82, lR2: 88, aL1: 110, aL2: 100, aR1: -150, aR2: -110 };
function shot13(t) {
  const t0 = T.s13, kick = 34.35, arrive = 35.05, stop = 35.15, boot = 36.95;
  const defX = -38.2, gkX = -48.6;
  const fol = t < kick ? defX - 0.4 : lerp(defX - 0.4, gkX + 1.1, ease(seg(t, kick + 0.05, arrive + 0.1)));
  const c = lookCam(fol + 0.2, 1.05, -4.6, fol, 1.0, 0.6, 1100, H * 0.42);
  const ex = [];
  const dp = t < kick - 0.25 ? F_STAND : t < kick ? mixPose(F_STAND, F_KICK_WIND, seg(t, kick - 0.25, kick)) : mixPose(F_KICK_WIND, F_PASS_BACK, seg(t, kick, kick + 0.1));
  ex.push({ d: depth(c, [defX, 1, 0.6]), draw: () => player(c, [defX, 0.6], dp, kit('den', { dir: -1, expr: 'focus', num: 4, hair: 'tuft', hairCol: '#d8b25a' }), 1) });
  // keeper: reaches down, freezes at the whistle, stands, then has to boot it
  let gp; const reach = seg(t, arrive - 0.35, arrive), up = seg(t, 35.9, 36.3);
  if (t < boot - 0.3) gp = mixPose(mixPose(F_GK_READY, F_GK_PICK, ease(reach)), F_STAND, ease(up));
  else gp = mixPose(F_KICK_WIND, F_PASS_BACK, seg(t, boot - 0.1, boot + 0.05));
  const gLook = kit('schm', { dir: 1, num: 1, hair: 'tuft', hairCol: '#e2c46a', expr: t < stop ? 'focus' : t < boot ? 'shock' : 'strain' });
  ex.push({ d: depth(c, [gkX, 1, 0]), draw: () => { const r = player(c, [gkX, 0], gp, gLook, 1); if (r && t > stop && t < 35.95) { // red cross over the hands
      const hx = r.x + 70 * r.s, hy = r.y + 30 * r.s, kk = eBack(seg(t, stop + 0.05, stop + 0.25)), R = 95 * r.s * kk;
      ctx.lineCap = 'round'; for (const [w, col] of [[30 * r.s, INK], [20 * r.s, '#e23b2e']]) { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(hx - R, hy - R); ctx.lineTo(hx + R, hy + R); ctx.moveTo(hx + R, hy - R); ctx.lineTo(hx - R, hy + R); ctx.stroke(); } } } });
  // referee
  ex.push({ d: depth(c, [-46.2, 1, 3.4]), draw: () => player(c, [-46.2, 3.4], t > stop ? F_REF : F_STAND, kit('ref', { dir: 1, expr: t > stop ? 'serious' : 'calm', hair: 'flat', hairCol: '#2a2a2a' }), 1) });
  // ball
  let bp;
  if (t < kick) bp = [defX - 0.6, 0.17, 0.3];
  else if (t < arrive) bp = [lerp(defX - 0.6, gkX + 0.75, eOut(seg(t, kick, arrive))), 0.17, 0.3];
  else if (t < boot) bp = [gkX + 0.75, 0.17, 0.3];
  else { const k = seg(t, boot, boot + 0.8); bp = [lerp(gkX + 0.75, gkX + 14, k), 0.17 + Math.sin(k * Math.PI) * 4, 0.3]; }
  ex.push({ d: depth(c, bp) - 0.3, draw: () => ball3(c, bp, t < boot ? -t * 4 : t * 14) });
  stadiumF(c, t, { crowd: 'mix', boards: ['NEW RULE', '1992'] }, ex);
  tag(540, 260, '1992: NEW RULE', seg(t, t0 + 0.05, t0 + 0.25), '#ffffff', INK, 70, -3);
  if (t > stop && t < 35.6) { const k = seg(t, stop, stop + 0.08); bigText(800, 520, 'PHWEET!', k, 80, '#ffffff', 8); }
  tag(540, 1650, 'NO HANDS!', seg(t, 36.0, 36.2), '#e23b2e', '#fff', 84, -3);
  tag(540, 420, 'FEET ONLY', seg(t, 37.1, 37.3), '#ffd23f', INK, 70, 3);
}
// ---------- S14: the team that wasn't invited won the last tournament of the old football ----------
function shot14(t) {
  const t0 = T.s14, u = ease(seg(t, t0, T.end));
  const c = lookCam(0, 1.2, lerp(-5.8, -4.0, u), 0, 1.4, 0, 1100, H * 0.42);
  const ex = [];
  const mates = [[-1.9, 0.9, 7, 'tuft', '#d8b25a', 0], [1.9, 0.9, 6, 'flat', '#3a2a1a', 1.3], [-1.05, 0.5, 11, 'flat', '#6b4a2b', 2.1], [1.05, 0.5, 1, 'tuft', '#e2c46a', 0.7]];
  for (const [x, z, n, hr, hc, ph] of mates) ex.push({ d: depth(c, [x, 1, z]), draw: () => { const hop = Math.max(0, Math.sin((t - t0) * 8 + ph)) * 0.3; const q = P(c, [x, 0.74 + hop, z]); if (!q) return; const sc = c.f / q[2] * MPX; const g = P(c, [x, 0, z]); ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.beginPath(); ctx.ellipse(g[0], g[1], 70 * sc, 16 * sc, 0, 0, 7); ctx.fill(); drawMan(q[0], q[1], sc, F_JUMP, n === 1 ? kit('schm', { front: true, num: 1, hair: hr, hairCol: hc, expr: 'joy' }) : kit('den', { front: true, num: n, hair: hr, hairCol: hc, expr: 'joy' })); } });
  // captain with trophy (longer arms for the lift)
  ex.push({ d: depth(c, [0, 1, 0]) - 0.01, draw: () => { const lift = ease(seg(t, t0 + 0.1, t0 + 0.6)); const q = P(c, [0, 0.74, 0]); if (!q) return; const sc = c.f / q[2] * MPX;
    const pose = { tor: -90, head: -6, fx: 0, lL1: 100, lL2: 92, lR1: 80, lR2: 88, aL1: lerp(-30, -110, lift), aL2: lerp(-40, -85, lift), aR1: lerp(-150, -70, lift), aR2: lerp(-140, -95, lift) };
    const g = P(c, [0, 0, 0]); ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.beginPath(); ctx.ellipse(g[0], g[1], 70 * sc, 16 * sc, 0, 0, 7); ctx.fill();
    const la1 = L.a1, la2 = L.a2; L.a1 = 95; L.a2 = 95;
    const look = kit('den', { front: true, num: 3, hair: 'flat', hairCol: '#3a2a1a', expr: 'joy' });
    const hp = handR(q[0], q[1], sc, pose, look);
    trophy(q[0], hp[1] + 14 * sc, sc * 0.95, seg(t, t0 + 0.4, t0 + 0.8));
    drawMan(q[0], q[1], sc, pose, look); L.a1 = la1; L.a2 = la2; } });
  stadiumF(c, t, { crowd: 'final', boards: ['EURO 92', 'SVERIGE'], cheer: true, scarf: '#d8202f', flags: ['den', 'den', 'den'] }, ex);
  confetti(t, t0);
  tag(540, 150, "EURO '92 CHAMPIONS", seg(t, t0 + 0.1, t0 + 0.3), '#d8202f', '#fff', 64, -3);
  stamp(540, 1640, 'NOT EVEN INVITED', seg(t, 38.25, 38.4) * (1 - seg(t, 39.6, 39.7)), '#e23b2e', -6, 60);
  tag(540, 1640, 'LAST ONE BEFORE THE RULE', seg(t, 39.8, 40.0), '#ffd23f', INK, 64, 3);
}
// ---------- master ----------
const CUTS = [T.s2, T.s3, T.s4, T.s5, T.s6, T.s7, T.s8, T.s9, T.s10, T.s11, T.s12, T.s13, T.s14];
const SHAKES = [];
const SHOTS = [shot1, shot2, shot3, shot4, shot5, shot6, shot7, shot8, shot9, shot10, shot11, shot12, shot13, shot14];
function renderAt(t) {
  ctx.save();
  let tc = -1; for (const x of CUTS) if (t >= x) tc = x;
  if (tc > 0) { const z = 1 + 0.07 * (1 - eOut(seg(t, tc, tc + 0.35))); ctx.translate(W / 2, H / 2); ctx.scale(z, z); ctx.translate(-W / 2, -H / 2); }
  for (const [te, A] of SHAKES) { const d = t - te; if (d >= 0 && d < 0.6) { const a = A * Math.exp(-d * 7); ctx.translate(Math.sin(d * 83) * a, Math.cos(d * 71) * a); } }
  const keys = [0, T.s2, T.s3, T.s4, T.s5, T.s6, T.s7, T.s8, T.s9, T.s10, T.s11, T.s12, T.s13, T.s14];
  let i = 0; for (let k = 0; k < keys.length; k++) if (t >= keys[k]) i = k;
  const fn = SHOTS[i] || shot1; fn(t);
  ctx.restore();
  vignette(0.3);
  for (const x of CUTS) flash(t, x, 0.08);
  captions(t);
}

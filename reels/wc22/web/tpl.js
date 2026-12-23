// ===== landscape templates: timing, camera hook, photo cards, chapter cards, quotes, scoreboards =====
const LT = id => LINES[id].t0, LE = id => LINES[id].t1;
const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/gi, '').toLowerCase();
function WD(id, pre, n = 0) { let c = 0; for (const w of LINES[id].words) if (norm(w[0]).startsWith(norm(pre)) && c++ === n) return w[1]; throw new Error('WD ' + id + ' ' + pre); }
function WE(id, pre, n = 0) { let c = 0; for (const w of LINES[id].words) if (norm(w[0]).startsWith(norm(pre)) && c++ === n) return w[2]; throw new Error('WE ' + id + ' ' + pre); }
const buf2 = document.createElement('canvas'); buf2.width = W; buf2.height = H; const b2 = buf2.getContext('2d');

// camera hook: orbit / dolly / zoom any scene's lookCam around its target (used for replays and landscape re-framing)
let CAMX = null;
const _lookCam = lookCam;
lookCam = function (px, py, pz, tx, ty, tz, f = 1150, oy) {
  if (CAMX) { const o = CAMX; let dx = px - tx, dz = pz - tz; const a = o.a || 0, ca = Math.cos(a), sa = Math.sin(a); [dx, dz] = [dx * ca - dz * sa, dx * sa + dz * ca];
    const d = o.d || 1; px = tx + dx * d + (o.px || 0); pz = tz + dz * d + (o.pz || 0); py = ty + (py - ty) * (o.dy ?? d) + (o.py || 0); tx += o.px || 0; tz += o.pz || 0; f = f * (o.f || 1); if (o.oy != null) oy = H * o.oy; else if (oy != null) oy = H / 2 + (oy - H / 2) * (o.oyk ?? 0.6); }
  return _lookCam(px, py, pz, tx, ty, tz, f, oy);
};
// portrait overlay coordinates (old 1080x1920 shots) -> landscape
const yMap = y => y > 1200 ? H - 150 + (y - 1580) * 0.6 : y < 700 ? 120 + (y - 300) * 0.55 : H / 2 + (y - 960) * 0.56;
function tagP(x, y, txt, k, bg, fg, size = 64, rot) { tag(W / 2 + (x - 540) * 1.4, yMap(y), txt, k, bg, fg, size * 0.85, rot); }
function stampP(x, y, txt, k, col, rot, size = 64) { stamp(W / 2 + (x - 540) * 1.4, yMap(y), txt, k, col, rot, size * 0.95); }
function bigTextP(x, y, txt, k, size = 150, col, rot) { bigText(W / 2 + (x - 540) * 1.4, yMap(y), txt, k, size * 0.8, col, rot); }

// ---------- photos ----------
function coverDraw(g, img, cx, cy, w, h, zoom = 1, fx = 0.5, fy = 0.5) { // draw img covering box (cx,cy centre, w,h) with zoom about focus
  const iw = img.naturalWidth, ih = img.naturalHeight; if (!iw) return; const s = Math.max(w / iw, h / ih) * zoom;
  const dw = iw * s, dh = ih * s; let x = cx - w / 2 - (dw - w) * fx, y = cy - h / 2 - (dh - h) * fy;
  g.drawImage(img, x, y, dw, dh);
}
function photoBG(key, t, dim = 0.55, blur = 26) {
  const img = PHI[key]; ctx.save(); ctx.filter = `blur(${blur}px) saturate(1.1)`; coverDraw(ctx, img, W / 2, H / 2, W + 120, H + 120, 1.08 + 0.01 * Math.sin(t * 0.3), 0.5, 0.5); ctx.restore();
  ctx.fillStyle = `rgba(8,10,20,${dim})`; ctx.fillRect(0, 0, W, H);
}
// framed photo with a slow Ken Burns push. o: { z0, z1, fx0, fy0, fx1, fy1, cap, sub, capCol, rot, x, y, hgt, full }
function photoCard(t, t0, t1, key, o = {}) {
  const img = PHI[key]; if (!img.naturalWidth) return;
  const u = seg(t, t0, t1), kin = seg(t, t0, t0 + 0.35);
  if (!o.noBG) photoBG(key, t);
  const ar = img.naturalWidth / img.naturalHeight;
  let hgt = o.hgt || H * 0.8, wid = hgt * ar; if (wid > W * 0.86) { wid = W * 0.86; hgt = wid / ar; }
  const cx = o.x ?? W / 2, cy = (o.y ?? H / 2 - 10), rot = (o.rot ?? -1.5) * D2R, s = 0.9 + 0.1 * eOut(kin);
  ctx.save(); ctx.globalAlpha = clamp(kin * 2.5); ctx.translate(cx, cy); ctx.rotate(rot); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillRect(-wid / 2 + 16, -hgt / 2 + 20, wid + 20, hgt + 20);
  ctx.fillStyle = '#f7f4ec'; ctx.fillRect(-wid / 2 - 12, -hgt / 2 - 12, wid + 24, hgt + 24);
  ctx.beginPath(); ctx.rect(-wid / 2, -hgt / 2, wid, hgt); ctx.clip();
  coverDraw(ctx, img, 0, 0, wid, hgt, lerp(o.z0 || 1.02, o.z1 || 1.14, ease(u)), lerp(o.fx0 ?? 0.5, o.fx1 ?? o.fx0 ?? 0.5, ease(u)), lerp(o.fy0 ?? 0.45, o.fy1 ?? o.fy0 ?? 0.45, ease(u)));
  const g = ctx.createLinearGradient(0, -hgt / 2, 0, hgt / 2); g.addColorStop(0.6, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.35)'); ctx.fillStyle = g; ctx.fillRect(-wid / 2, -hgt / 2, wid, hgt);
  ctx.restore();
  if (o.cap) lowerThird(t, t0 + 0.3, t1, o.cap, o.sub, o.capCol);
}
// ---------- lower third (landscape broadcast style) ----------
function lowerThird(t, t0, t1, title, sub, col = '#e23b2e', x = 90, y = H - 175) {
  const k = seg(t, t0, t0 + 0.3), out = seg(t, t1 - 0.25, t1); if (k <= 0 || out >= 1) return;
  const sl = eOut(k) * (1 - eIn(out));
  ctx.save(); ctx.globalAlpha = sl; ctx.translate(x - 60 * (1 - sl), y); ctx.transform(1, 0, -0.18, 1, 0, 0);
  ctx.textAlign = 'left'; ctx.font = 'italic 900 58px Inter'; const w1 = ctx.measureText(title).width + 60;
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(10, 12, w1, 82);
  ctx.fillStyle = col; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.fillRect(0, 0, w1, 82); ctx.strokeRect(0, 0, w1, 82);
  ctx.fillStyle = '#fff'; ctx.textBaseline = 'middle'; ctx.fillText(title, 30, 44);
  if (sub) { ctx.font = 'italic 800 34px Inter'; const w2 = ctx.measureText(sub).width + 44; ctx.fillStyle = '#ffffff'; ctx.fillRect(26, 82, w2, 54); ctx.strokeRect(26, 82, w2, 54); ctx.fillStyle = INK; ctx.fillText(sub, 48, 110); }
  ctx.restore();
}
// big slanted ribbon text (thumbnail style)
function ribbon(x, y, text, k, bg = '#e23b2e', fg = '#fff', size = 90, rot = -4, alignL = false) {
  if (k <= 0) return; const s = eBack(k);
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot * D2R); ctx.scale(s, s); ctx.font = `italic 900 ${size}px Inter`;
  const w = ctx.measureText(text).width + size * 0.9, h = size * 1.25, ox = alignL ? 0 : -w / 2;
  ctx.transform(1, 0, -0.2, 1, 0, 0);
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(ox + 12, -h / 2 + 12, w, h);
  ctx.fillStyle = bg; ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.fillRect(ox, -h / 2, w, h); ctx.strokeRect(ox, -h / 2, w, h);
  ctx.transform(1, 0, 0.2, 1, 0, 0);
  ctx.fillStyle = fg; ctx.textAlign = alignL ? 'left' : 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, alignL ? size * 0.45 : 0, size * 0.04);
  ctx.restore();
}
// ---------- chapter card: 3D stadium behind, huge rank number, the two clubs and the date ----------
function chapterCard(t, t0, o) {
  const u = t - t0;
  CAMX = null; o.bg(t, u);
  const g = ctx.createLinearGradient(0, 0, W, 0); g.addColorStop(0, 'rgba(6,8,18,0.92)'); g.addColorStop(0.55, 'rgba(6,8,18,0.55)'); g.addColorStop(1, 'rgba(6,8,18,0.15)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // rank
  const kn = seg(u, 0.05, 0.45); if (kn > 0) { const s = eBack(kn); ctx.save(); ctx.translate(330, 470); ctx.rotate(-6 * D2R); ctx.scale(s, s);
    ctx.font = 'italic 900 520px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.strokeStyle = INK; ctx.lineWidth = 40; ctx.strokeText('#' + o.num, 0, 0);
    ctx.fillStyle = '#ffd23f'; ctx.fillText('#' + o.num, 0, 0); ctx.restore(); }
  // clubs
  const ka = seg(u, 0.45, 0.75), kb = seg(u, 0.7, 1.0), kv = seg(u, 0.6, 0.85);
  ctx.font = 'italic 900 100px Inter'; const fa = Math.min(100, 100 * 1050 / ctx.measureText(o.a).width), fb = Math.min(100, 100 * 1050 / ctx.measureText(o.b).width), fs = Math.min(fa, fb);
  ribbon(700, 330, o.a, ka, o.colA[0], o.colA[1], fs, -4, true);
  bigText(980, 470, 'VS', kv, 80, '#ffffff', -4);
  ribbon(700, 610, o.b, kb, o.colB[0], o.colB[1], fs, -4, true);
  // facts
  const kf = seg(u, 1.1, 1.4); if (kf > 0) { ctx.save(); ctx.globalAlpha = kf; ctx.font = 'italic 800 46px Inter'; ctx.fillStyle = '#fff'; ctx.textBaseline = 'middle'; ctx.fillText(o.comp, 720, 790); ctx.fillStyle = '#9fd0ff'; ctx.fillText(o.date, 720, 860); ctx.restore(); }
  if (o.story) ribbon(720, 965, o.story, seg(u, 1.5, 1.8), '#ffffff', INK, 44, -2, true);
}
// ---------- quote card: speaker chibi on the left, the quote typed on as it's spoken ----------
function wrapLines(text, maxW, font) { ctx.font = font; const out = []; let cur = ''; for (const w of text.split(' ')) { const tt = cur ? cur + ' ' + w : w; if (ctx.measureText(tt).width > maxW && cur) { out.push(cur); cur = w; } else cur = tt; } if (cur) out.push(cur); return out; }
function quoteCard(t, t0, o) { // o: look, name, role, text, words: [lineId, firstWordPrefix] for word-sync, bg
  const u = t - t0;
  if (o.bg) o.bg(t); else redBG(t);
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(0, 0, W, H);
  // speaker
  const kp = seg(u, 0, 0.4); ctx.save(); ctx.globalAlpha = clamp(kp * 2); ctx.translate(-120 * (1 - eOut(kp)), 0);
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.ellipse(400, 945, 230, 40, 0, 0, 7); ctx.fill();
  const talk = o.talk && t > o.talk[0] && t < o.talk[1];
  drawMan(400, 680, 2.0, mixPose(F_STAND, o.pose || F_PRESENT, 0.6 + 0.4 * Math.sin(u * 2)), Object.assign({}, o.look, { front: true, expr: talk ? (Math.sin(t * 20) > 0 ? 'talk' : 'focus') : (o.expr || 'focus') }));
  ctx.restore();
  lowerThird(t, t0 + 0.3, 1e9, o.name, o.role, o.col || '#e23b2e', 150, H - 170);
  // bubble
  const kb = seg(u, 0.25, 0.6); if (kb <= 0) return;
  const font = `italic 900 ${o.size || 64}px Inter`, lines = wrapLines(o.text, 960, font), lh = (o.size || 64) * 1.25;
  const bw = 1100, bh = lines.length * lh + 120, bx = 760, by = H / 2 - 40 - bh / 2; const s = eBack(kb);
  ctx.save(); ctx.translate(bx + bw / 2, by + bh / 2); ctx.scale(s, s); ctx.translate(-bx - bw / 2, -by - bh / 2);
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; rrect(bx + 14, by + 16, bw, bh, 40); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.strokeStyle = INK; ctx.lineWidth = 8; rrect(bx, by, bw, bh, 40); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(bx + 4, by + bh * 0.55); ctx.lineTo(bx - 90, by + bh * 0.75); ctx.lineTo(bx + 4, by + bh * 0.72); ctx.fill(); ctx.stroke(); ctx.fillRect(bx + 2, by + bh * 0.55 + 4, 10, bh * 0.17 - 8);
  ctx.font = `900 150px Inter`; ctx.fillStyle = '#e23b2e'; ctx.fillText('“', bx + 26, by + 110);
  // word sync
  let wt = null; if (o.words) { const ws = LINES[o.words[0]].words; let i0 = -1, cnt = 0; ws.forEach((w, i) => { if (i0 < 0 && norm(w[0]).startsWith(norm(o.words[1])) && cnt++ === (o.words[2] || 0)) i0 = i; }); wt = ws.slice(i0).map(w => w[1]); }
  ctx.font = font; ctx.textBaseline = 'middle'; let wi = 0;
  lines.forEach((ln, i) => { let x = bx + 90; const y = by + 70 + lh * (i + 0.5);
    for (const w of ln.split(' ')) { const on = !wt || (wt[wi] != null ? t >= wt[wi] - 0.05 : true); ctx.fillStyle = on ? INK : 'rgba(20,20,20,0.18)'; ctx.fillText(w, x, y); x += ctx.measureText(w + ' ').width; wi++; } });
  ctx.restore();
}
// ---------- aggregate board ----------
function aggBoard(t, t0, o) { // o: rows [[label, a, sa, sb, b, kAppear(t)]], agg: [txt, k], title
  const u = t - t0; const k = seg(u, 0, 0.35); if (k <= 0) return; const s = eBack(k);
  ctx.save(); ctx.translate(W / 2, H / 2 - 20); ctx.scale(s, s);
  const bw = 1180, rh = 130, bh = 150 + o.rows.length * rh + (o.agg ? 150 : 0);
  ctx.fillStyle = 'rgba(0,0,0,0.4)'; rrect(-bw / 2 + 16, -bh / 2 + 18, bw, bh, 30); ctx.fill();
  ctx.fillStyle = 'rgba(10,14,30,0.95)'; ctx.strokeStyle = INK; ctx.lineWidth = 8; rrect(-bw / 2, -bh / 2, bw, bh, 30); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#ffd23f'; rrect(-bw / 2, -bh / 2, bw, 110, 30); ctx.fill(); ctx.fillRect(-bw / 2, -bh / 2 + 60, bw, 50); ctx.stroke();
  ctx.fillStyle = INK; ctx.font = 'italic 900 58px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(o.title, 0, -bh / 2 + 56);
  o.rows.forEach((r, i) => { const [lab, a, sa, sb, b, kr] = r; const kk = kr == null ? 1 : kr; const y = -bh / 2 + 110 + rh * (i + 0.5) + 20;
    ctx.globalAlpha = clamp(kk * 2); ctx.font = '800 34px Inter'; ctx.fillStyle = '#9fd0ff'; ctx.textAlign = 'left'; ctx.fillText(lab, -bw / 2 + 50, y);
    ctx.font = 'italic 900 58px Inter'; ctx.fillStyle = '#fff'; ctx.textAlign = 'right'; ctx.fillText(a, 60, y); ctx.textAlign = 'left'; ctx.fillText(b, 280, y);
    ctx.fillStyle = '#ffd23f'; rrect(80, y - 42, 180, 84, 14); ctx.fill(); ctx.fillStyle = INK; ctx.textAlign = 'center'; ctx.fillText(`${sa}–${sb}`, 170, y + 3); ctx.globalAlpha = 1; });
  if (o.agg) { const [txt, ka] = o.agg; if (ka > 0) { const y = bh / 2 - 85; ctx.save(); ctx.translate(0, y); ctx.scale(eBack(ka), eBack(ka)); ctx.font = 'italic 900 64px Inter'; let fz = 64; while (ctx.measureText(txt).width > 1040 && fz > 30) { fz -= 2; ctx.font = `italic 900 ${fz}px Inter`; } const pw = Math.max(860, ctx.measureText(txt).width + 80); ctx.fillStyle = o.aggCol || '#e23b2e'; rrect(-pw / 2, -55, pw, 110, 20); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.fillText(txt, 0, 4); ctx.restore(); } }
  ctx.restore();
}
// ---------- replay bug + broadcast frame ----------
function replayBug(t, k) { if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k * 2); ctx.translate(W - 70, 70); ctx.transform(1, 0, -0.18, 1, 0, 0);
  ctx.font = 'italic 900 44px Inter'; const w = ctx.measureText('REPLAY').width + 50; ctx.fillStyle = '#ffd23f'; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.fillRect(-w, 0, w, 66); ctx.strokeRect(-w, 0, w, 66);
  ctx.fillStyle = INK; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('REPLAY', -w / 2, 35); ctx.restore();
  ctx.fillStyle = 'rgba(255,210,63,0.9)'; ctx.fillRect(0, 0, W, 6); ctx.fillRect(0, H - 6, W, 6); }
// rank chip in the corner during a chapter
function rankChip(t, num, txt, k = 1) { if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k); ctx.translate(W - 60, H - 70); ctx.transform(1, 0, -0.18, 1, 0, 0);
  ctx.font = 'italic 900 34px Inter'; const w = ctx.measureText(txt).width + 40; ctx.fillStyle = 'rgba(10,14,30,0.85)'; ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.fillRect(-w, -26, w, 52); ctx.strokeRect(-w, -26, w, 52);
  ctx.fillStyle = '#ffd23f'; ctx.fillRect(-w - 70, -26, 70, 52); ctx.strokeRect(-w - 70, -26, 70, 52); ctx.fillStyle = INK; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('#' + num, -w - 35, 2);
  ctx.fillStyle = '#fff'; ctx.fillText(txt, -w / 2, 2); ctx.restore(); }
// slow-mo time mapping for a replay of a play [p0,p1] shown in [t0,t1]
const slow = (t, t0, t1, p0, p1) => lerp(p0, p1, clamp((t - t0) / (t1 - t0)));
// letterbox-free "TV" vignette for 3D scenes
function tvGrade() { vignette(0.35); }

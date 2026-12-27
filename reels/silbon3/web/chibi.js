// ===== chibi character style: big round head, big sclera eyes, short tube shirt, thin black limbs =====
Object.assign(L, { tor: 100, tw: 70, a1: 47, a2: 45, l1: 68, l2: 68, R: 66 });
function drawMan(x, y, s, pose, look = {}) {
  pose = Object.assign({}, POSE0, pose);
  const o = Object.assign({}, FOS, look);
  ctx.save(); ctx.translate(x, y);
  ctx.scale(s * (o.flip || 1) * (o.dir || 1), s);
  if (o.rot) ctx.rotate(o.rot * D2R);
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const LW = 7; // limb thickness
  const td = dirV(pose.tor), perp = [-td[1], td[0]];
  const N = [td[0] * L.tor, td[1] * L.tor];
  const C = [N[0] / 2 + perp[0] * pose.arch, N[1] / 2 + perp[1] * pose.arch];
  const bz = u => [2 * (1 - u) * u * C[0] + u * u * N[0], 2 * (1 - u) * u * C[1] + u * u * N[1]];
  const path = (u0, u1, off = 0) => { ctx.beginPath(); for (let i = 0; i <= 14; i++) { const u = lerp(u0, u1, i / 14), p = bz(u), q = bz(u + 0.01), tx = q[0] - p[0], ty = q[1] - p[1], l = Math.hypot(tx, ty) || 1; const X = p[0] - ty / l * off, Y = p[1] + tx / l * off; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); } };
  const limb = (base, a1, a2, l1, l2, end, band) => {
    const d1 = dirV(a1), k = [base[0] + d1[0] * l1, base[1] + d1[1] * l1], d2 = dirV(a2), e = [k[0] + d2[0] * l2, k[1] + d2[1] * l2];
    ctx.strokeStyle = INK; ctx.lineWidth = LW;
    ctx.beginPath(); ctx.moveTo(base[0], base[1]); ctx.lineTo(k[0], k[1]); ctx.lineTo(e[0], e[1]); ctx.stroke();
    if (o.sleeve && end === 'hand') { const sb = [lerp(base[0], k[0], 0.62), lerp(base[1], k[1], 0.62)]; ctx.lineWidth = 19; ctx.beginPath(); ctx.moveTo(base[0], base[1]); ctx.lineTo(sb[0], sb[1]); if (o.sleeve === 'long') ctx.lineTo(k[0], k[1]), ctx.lineTo(lerp(k[0], e[0], 0.8), lerp(k[1], e[1], 0.8)); ctx.stroke(); ctx.strokeStyle = o.sleeveCol || o.top; ctx.lineWidth = 11; ctx.stroke(); }
    if (band) { const b0 = [lerp(base[0], k[0], 0.3), lerp(base[1], k[1], 0.3)], b1 = [lerp(base[0], k[0], 0.6), lerp(base[1], k[1], 0.6)]; ctx.lineCap = 'butt'; ctx.strokeStyle = INK; ctx.lineWidth = 22; ctx.beginPath(); ctx.moveTo(b0[0], b0[1]); ctx.lineTo(b1[0], b1[1]); ctx.stroke(); ctx.strokeStyle = band; ctx.lineWidth = 15; ctx.stroke(); ctx.lineCap = 'round'; }
    if (end === 'foot') {
      if (o.sockCol) { const sa = [lerp(k[0], e[0], 0.25), lerp(k[1], e[1], 0.25)], sb = [lerp(k[0], e[0], 0.9), lerp(k[1], e[1], 0.9)];
        ctx.strokeStyle = INK; ctx.lineWidth = 17; ctx.beginPath(); ctx.moveTo(sa[0], sa[1]); ctx.lineTo(sb[0], sb[1]); ctx.stroke();
        ctx.strokeStyle = o.sockCol; ctx.lineWidth = 9; ctx.stroke(); }
      ctx.save(); ctx.translate(e[0], e[1]); ctx.rotate(o.front ? 0 : (a2 - 90) * D2R);
      ctx.fillStyle = o.shoe || INK; ctx.strokeStyle = INK; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(o.front ? 0 : 8, 2, o.front ? 13 : 17, 8.5, 0, 0, 7); ctx.fill(); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.28)'; ctx.beginPath(); ctx.ellipse(o.front ? -3 : 6, -1, o.front ? 6 : 8, 2.5, 0, 0, 7); ctx.fill();
      ctx.restore();
    } else if (end === 'hand') {
      if (o.glove) { ctx.fillStyle = o.glove; ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(e[0], e[1], 12, 0, 7); ctx.fill(); ctx.stroke(); }
      else { ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(e[0], e[1], 6.5, 0, 7); ctx.fill(); }
    }
    return e;
  };
  const lo = o.front ? 17 : 6, so = o.front ? L.tw / 2 - 5 : 0;
  const sh = bz(0.8);
  const shL = [sh[0] - perp[0] * so, sh[1] - perp[1] * so], shR = [sh[0] + perp[0] * so, sh[1] + perp[1] * so];
  const hipB = bz(0.1);
  limb([hipB[0] - perp[0] * lo, hipB[1] - perp[1] * lo], pose.lL1, pose.lL2, L.l1, L.l2, 'foot');
  limb([hipB[0] + perp[0] * lo, hipB[1] + perp[1] * lo], pose.lR1, pose.lR2, L.l1, L.l2, 'foot');
  if (!o.front || o.back) limb(shL, pose.aL1, pose.aL2, L.a1, L.a2, 'hand');
  // shirt tube (rounded capsule)
  const u0 = 0.02, u1 = 0.97, cap = L.tw / 2;
  ctx.lineCap = 'round';
  ctx.strokeStyle = INK; ctx.lineWidth = L.tw + 12; path(u0 + cap / L.tor * 0.55, u1 - cap / L.tor * 0.6); ctx.stroke();
  ctx.strokeStyle = o.top; ctx.lineWidth = L.tw; ctx.stroke();
  if (o.stripes) { ctx.lineCap = 'butt'; for (const off of (o.back || o.front ? [-24, 0, 24] : [-12, 12])) { ctx.strokeStyle = o.stripes; ctx.lineWidth = o.back || o.front ? 11 : 13; path(0.12, 0.97, off); ctx.stroke(); } ctx.lineCap = 'round'; }
  if (o.hoops) { ctx.lineCap = 'butt'; ctx.strokeStyle = o.hoops; ctx.lineWidth = L.tw; for (const [a0, a1] of [[0.36, 0.47], [0.58, 0.69], [0.8, 0.91]]) { path(a0, a1); ctx.stroke(); } ctx.lineCap = 'round'; }
  if (o.cband) { ctx.lineCap = 'butt'; ctx.strokeStyle = o.cband; ctx.lineWidth = o.back || o.front ? L.tw * 0.42 : L.tw * 0.3; path(0.12, 0.97, 0); ctx.stroke(); ctx.lineCap = 'round'; }
  if (o.hband) { ctx.lineCap = 'butt'; ctx.strokeStyle = o.hband; ctx.lineWidth = L.tw; path(0.6, 0.74); ctx.stroke(); if (o.hband2) { ctx.strokeStyle = o.hband2; path(0.64, 0.7); ctx.stroke(); } ctx.lineCap = 'round'; }
  if (o.yoke) { ctx.lineCap = 'butt'; ctx.strokeStyle = o.yoke; ctx.lineWidth = L.tw; path(0.8, 0.975); ctx.stroke(); ctx.lineCap = 'round'; }
  if (o.shirtText && o.front && !o.back) { const p = bz(0.62); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate((pose.tor + 90) * D2R); if ((o.dir || 1) * (o.flip || 1) < 0) ctx.scale(-1, 1); ctx.fillStyle = o.shirtTextCol || '#fff'; ctx.font = 'italic 900 15px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; o.shirtText.split('\n').forEach((ln, i, a) => ctx.fillText(ln, 0, (i - (a.length - 1) / 2) * 16)); ctx.restore(); }
  // shorts band (bottom of the tube)
  ctx.save(); ctx.beginPath(); { const a = bz(0.3), b = bz(0.34), ang = Math.atan2(b[1] - a[1], b[0] - a[0]); ctx.translate(a[0], a[1]); ctx.rotate(ang); ctx.rect(-400, -400, 400, 800); ctx.rotate(-ang); ctx.translate(-a[0], -a[1]); }
  ctx.clip(); ctx.strokeStyle = o.shorts; ctx.lineWidth = L.tw; path(u0 + cap / L.tor * 0.55, u1 - cap / L.tor * 0.6); ctx.stroke(); ctx.restore();
  { const a = bz(0.3), b = bz(0.34), ang = Math.atan2(b[1] - a[1], b[0] - a[0]); ctx.save(); ctx.translate(a[0], a[1]); ctx.rotate(ang); ctx.strokeStyle = INK; ctx.lineWidth = 4.5; ctx.lineCap = 'butt'; ctx.beginPath(); ctx.moveTo(0, -L.tw / 2); ctx.lineTo(0, L.tw / 2); ctx.stroke(); ctx.restore(); }
  // side shading + highlight
  ctx.lineCap = 'round';
  ctx.strokeStyle = 'rgba(20,30,60,0.2)'; ctx.lineWidth = L.tw * 0.26; path(0.2, 0.83, -L.tw * 0.34); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.32)'; ctx.lineWidth = 6; path(0.45, 0.8, L.tw * 0.26); ctx.stroke();
  // collar / trim
  if (o.collar) { const p = bz(0.93); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate((pose.tor + 90) * D2R); ctx.fillStyle = o.collar; ctx.strokeStyle = INK; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(-22, -8); ctx.quadraticCurveTo(0, 14, 22, -8); ctx.lineTo(14, -12); ctx.quadraticCurveTo(0, 2, -14, -12); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }
  if (o.tie && !o.back) { const p = bz(0.95); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate((pose.tor + 90) * D2R); if ((o.dir || 1) * (o.flip || 1) < 0) ctx.scale(-1, 1); const fx0 = o.front ? 0 : 16;
    ctx.fillStyle = o.shirt || '#ffffff'; ctx.strokeStyle = INK; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(fx0 - 22, -8); ctx.lineTo(fx0 + 22, -8); ctx.lineTo(fx0, 46); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = o.tie; ctx.beginPath(); ctx.moveTo(fx0 - 5, 0); ctx.lineTo(fx0 + 5, 0); ctx.lineTo(fx0 + 7, 26); ctx.lineTo(fx0, 36); ctx.lineTo(fx0 - 7, 26); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(fx0 - 20, -4); ctx.lineTo(fx0 - 4, 44); ctx.moveTo(fx0 + 20, -4); ctx.lineTo(fx0 + 4, 44); ctx.stroke(); ctx.restore(); }
  if (o.num != null && (o.back || o.front)) { const p = bz(o.back ? 0.62 : 0.6); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate((pose.tor + 90) * D2R); if ((o.dir || 1) * (o.flip || 1) < 0) ctx.scale(-1, 1); ctx.font = `900 ${o.back ? 44 : 24}px Inter`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.strokeStyle = INK; ctx.lineWidth = o.back ? 6 : 4; ctx.strokeText(String(o.num), o.back ? 0 : 14, 0); ctx.fillStyle = o.numCol || '#fff'; ctx.fillText(String(o.num), o.back ? 0 : 14, 0); ctx.restore(); }
  if (o.medal && !o.back) { const p = bz(0.6), nk = bz(0.95); ctx.strokeStyle = o.medalCol || '#1f6fd1'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(nk[0] - 18, nk[1]); ctx.lineTo(p[0], p[1]); ctx.lineTo(nk[0] + 18, nk[1]); ctx.stroke(); ctx.fillStyle = '#f2c230'; ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(p[0], p[1] + 8, 15, 0, 7); ctx.fill(); ctx.stroke(); }
  if (o.front && !o.back) limb(shL, pose.aL1, pose.aL2, L.a1, L.a2, 'hand');
  // head
  const ha = pose.tor + pose.head, hd = dirV(ha);
  const nk = bz(0.98), hc = [nk[0] + hd[0] * (L.R * 0.82), nk[1] + hd[1] * (L.R * 0.82)];
  ctx.save(); ctx.translate(hc[0], hc[1]); ctx.rotate((ha + 90) * D2R);
  chibiHead(o, pose.fx, o.expr || 'smile', o.back);
  ctx.restore();
  const hand = limb(shR, pose.aR1, pose.aR2, L.a1, L.a2, 'hand', o.armband);
  if (o.holdItem) o.holdItem(hand);
  ctx.restore();
}
function chibiHead(o, fx, ex, back) {
  const R = L.R;
  if (o.cap) { chibiHead(Object.assign({}, o, { cap: null, hair: o.hair === 'none' ? 'none' : 'flat' }), fx, ex, back);
    ctx.save(); ctx.fillStyle = o.cap; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, -R * 0.28, R * 0.98, Math.PI * 1.06, Math.PI * 1.94); ctx.closePath(); ctx.fill(); ctx.stroke();
    if (!back) { ctx.beginPath(); ctx.ellipse(fx * 18, -R * 0.33, R * 0.95, R * 0.17, 0, 0, Math.PI); ctx.fill(); ctx.stroke(); } ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.beginPath(); ctx.ellipse(-R * 0.3, -R * 0.75, R * 0.3, R * 0.1, -0.4, 0, 7); ctx.fill(); ctx.restore(); return; }
  if (o.hair === 'mane') { // big curly mane behind the head
    const bl = []; for (let i = 0; i <= 14; i++) { const a = (150 + i * 240 / 14) * D2R, rr = R * (0.9 + 0.06 * Math.sin(i * 2.3)); bl.push([Math.cos(a) * rr, Math.sin(a) * rr + (Math.sin(a) > 0 ? R * 0.1 : 0), R * (0.34 + 0.05 * Math.cos(i * 1.7))]); }
    ctx.fillStyle = INK; ctx.beginPath(); for (const [x, y, r] of bl) { ctx.moveTo(x + r + 6, y); ctx.arc(x, y, r + 6, 0, 7); } ctx.fill();
    ctx.fillStyle = o.hairCol || '#1c1612'; ctx.beginPath(); for (const [x, y, r] of bl) { ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, 7); } ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.lineWidth = 4; for (const [x, y, r] of bl) { ctx.beginPath(); ctx.arc(x, y, r * 0.6, 3.6, 4.8); ctx.stroke(); }
  }
  if (o.hair === 'spiky') { // spikes above the crown, behind the head circle
    const sp = []; for (let i = 0; i < 8; i++) { const a = (-148 + i * 16 + (i % 2) * 3) * D2R, len = R * (1.06 + 0.06 * ((i * 7) % 3)); sp.push([Math.cos(a - 0.13) * R * 0.85, Math.sin(a - 0.13) * R * 0.85, Math.cos(a + 0.05) * len, Math.sin(a + 0.05) * len, Math.cos(a + 0.2) * R * 0.85, Math.sin(a + 0.2) * R * 0.85]); }
    for (const [w, col] of [[7, INK], [0, o.hairCol || '#8a6a40']]) { ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineJoin = 'round'; ctx.beginPath(); for (const q of sp) { ctx.moveTo(q[0], q[1]); ctx.lineTo(q[2], q[3]); ctx.lineTo(q[4], q[5]); ctx.closePath(); } ctx.fill(); if (w) ctx.stroke(); }
  }
  if (o.hair === 'slick' || o.hair === 'blond' || (o.hair === 'swept' && back)) { // volume on top
    const v = o.hair === 'slick' ? 0.07 : o.hair === 'swept' ? 0.1 : 0.08, sx = 0;
    ctx.fillStyle = INK; ctx.beginPath(); ctx.ellipse(sx, -R * 0.42, R * 0.86 + 6, R * (0.58 + v) + 6, 0, Math.PI, 0); ctx.fill();
    ctx.fillStyle = o.hairCol || '#222'; ctx.beginPath(); ctx.ellipse(sx, -R * 0.42, R * 0.86, R * (0.58 + v), 0, Math.PI, 0); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 4; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.ellipse(sx, -R * 0.42, R * (0.3 + i * 0.13), R * (0.3 + v + i * 0.06), 0, Math.PI * 1.15, Math.PI * 1.6); ctx.stroke(); }
  }
  ctx.fillStyle = o.skin || '#fbfbfb'; ctx.strokeStyle = INK; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.arc(0, 0, R, 0, 7); ctx.fill();
  const g = ctx.createRadialGradient(-R * 0.35, -R * 0.4, R * 0.2, 0, 0, R); g.addColorStop(0.55, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(110,120,140,0.26)');
  ctx.fillStyle = g; ctx.fill(); ctx.stroke();
  const hx = back ? 0 : -fx * 10;
  // hair
  if (o.hair === 'none' || o.bald) { ctx.fillStyle = 'rgba(255,255,255,0.32)'; ctx.beginPath(); ctx.ellipse(-R * 0.3, -R * 0.62, R * 0.24, R * 0.1, -0.5, 0, 7); ctx.fill(); }
  if (o.hair && o.hair !== 'none') {
    ctx.save(); ctx.beginPath(); ctx.arc(0, 0, R - 2, 0, 7); ctx.clip();
    ctx.fillStyle = o.hairCol || '#3a2a1a';
    ctx.beginPath();
    if (back) { if (o.hair === 'long' || o.hair === 'mane') ctx.rect(-R, -R, 2 * R, 2 * R); else { ctx.moveTo(-R, -R); ctx.lineTo(R, -R); ctx.lineTo(R, -R * 0.12); ctx.quadraticCurveTo(0, R * 0.12, -R, -R * 0.12); ctx.closePath(); } }
    else if (o.hair === 'long') { ctx.moveTo(-R, R * 0.7); ctx.lineTo(-R, -R); ctx.lineTo(R, -R); ctx.lineTo(R, R * 0.7); ctx.lineTo(R * 0.72, R * 0.7); ctx.quadraticCurveTo(R * 0.78, -R * 0.2, hx + R * 0.35, -R * 0.52); ctx.quadraticCurveTo(hx, -R * 0.38, hx - R * 0.4, -R * 0.52); ctx.quadraticCurveTo(-R * 0.78, -R * 0.2, -R * 0.72, R * 0.7); ctx.closePath(); }
    else if (o.hair === 'curly' || o.hair === 'mane') { for (let i = -3; i <= 3; i++) { ctx.moveTo(hx + i * 19 + 15, -R * 0.55); ctx.arc(hx + i * 19, -R * 0.55 - (3 - Math.abs(i)) * 2, 15, 0, 7); } ctx.rect(-R, -R, 2 * R, R * 0.4); }
    else if (o.hair === 'buzz') { ctx.moveTo(-R, -R * 0.05); ctx.quadraticCurveTo(-R * 0.82, -R * 0.5, -R * 0.4, -R * 0.56); ctx.quadraticCurveTo(0, -R * 0.66, R * 0.4, -R * 0.56); ctx.quadraticCurveTo(R * 0.82, -R * 0.5, R, -R * 0.05); ctx.lineTo(R, -R); ctx.lineTo(-R, -R); ctx.closePath(); }
    else if (o.hair === 'none') {}
    else if (o.hair === 'swept') { ctx.moveTo(-R, R * 0.05); ctx.quadraticCurveTo(-R * 0.86, -R * 0.35, -R * 0.62, -R * 0.5); ctx.quadraticCurveTo(-R * 0.35, -R * 0.5, -R * 0.2, -R * 0.62); ctx.quadraticCurveTo(R * 0.1, -R * 0.7, R * 0.25, -R * 0.62); ctx.quadraticCurveTo(R * 0.4, -R * 0.5, R * 0.62, -R * 0.5); ctx.quadraticCurveTo(R * 0.86, -R * 0.4, R, R * 0.05); ctx.lineTo(R, -R); ctx.lineTo(-R, -R); ctx.closePath(); }
    else if (o.hair === 'slick') { ctx.moveTo(-R, -R * 0.05); ctx.quadraticCurveTo(-R * 0.85, -R * 0.45, -R * 0.45, -R * 0.55); ctx.quadraticCurveTo(hx - R * 0.05, -R * 0.62, hx + R * 0.2, -R * 0.7); ctx.quadraticCurveTo(hx + R * 0.55, -R * 0.55, R * 0.8, -R * 0.45); ctx.quadraticCurveTo(R * 0.95, -R * 0.3, R, -R * 0.05); ctx.lineTo(R, -R); ctx.lineTo(-R, -R); ctx.closePath(); }
    else if (o.hair === 'spiky') { ctx.moveTo(-R, -R * 0.15); ctx.lineTo(-R * 0.78, -R * 0.5); ctx.lineTo(-R * 0.6, -R * 0.42); ctx.lineTo(-R * 0.45, -R * 0.62); ctx.lineTo(hx - R * 0.2, -R * 0.45); ctx.lineTo(hx, -R * 0.66); ctx.lineTo(hx + R * 0.2, -R * 0.46); ctx.lineTo(R * 0.45, -R * 0.62); ctx.lineTo(R * 0.6, -R * 0.42); ctx.lineTo(R * 0.78, -R * 0.5); ctx.lineTo(R, -R * 0.15); ctx.lineTo(R, -R); ctx.lineTo(-R, -R); ctx.closePath(); }
    else { ctx.moveTo(-R, -R * 0.25); ctx.quadraticCurveTo(-R * 0.75, -R * 0.55, hx - R * 0.3, -R * 0.5); ctx.quadraticCurveTo(hx + R * 0.05, -R * 0.62, hx + R * 0.15, -R * 0.42); ctx.quadraticCurveTo(hx + R * 0.45, -R * 0.62, R, -R * 0.3); ctx.lineTo(R, -R); ctx.lineTo(-R, -R); ctx.closePath(); }
    ctx.fill();
    if (o.hair === 'buzz') { ctx.fillStyle = 'rgba(255,255,255,0.13)'; for (let i = 0; i < 70; i++) { const a = Math.PI * (1.05 + 0.9 * ((i * 0.7549) % 1)), r = R * (0.6 + 0.38 * ((i * 0.5698) % 1)); ctx.fillRect(Math.cos(a) * r, Math.sin(a) * r, 2.5, 2.5); } }
    if (o.hair === 'swept' && !back) { ctx.strokeStyle = 'rgba(0,0,0,0.18)'; ctx.lineWidth = 3; for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(i * 14, -R * 0.6 + Math.abs(i) * 3); ctx.quadraticCurveTo(i * 18, -R * 0.9, i * 22 + 6, -R); ctx.stroke(); } }
    if (o.hair === 'slick' && !back) { ctx.strokeStyle = 'rgba(255,255,255,0.2)'; ctx.lineWidth = 3; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(hx + R * 0.2 - i * 14, -R * 0.68 + i * 3); ctx.quadraticCurveTo(hx - R * 0.3 - i * 10, -R * 0.85, -R * 0.9, -R * 0.4 - i * 6); ctx.stroke(); } }
    if (o.hair === 'spiky' && !back) { ctx.strokeStyle = 'rgba(0,0,0,0.2)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-R * 0.97, -R * 0.15); ctx.lineTo(-R * 0.78, -R * 0.5); ctx.lineTo(-R * 0.6, -R * 0.42); ctx.lineTo(-R * 0.45, -R * 0.62); ctx.lineTo(hx - R * 0.2, -R * 0.45); ctx.lineTo(hx, -R * 0.66); ctx.lineTo(hx + R * 0.2, -R * 0.46); ctx.lineTo(R * 0.45, -R * 0.62); ctx.lineTo(R * 0.6, -R * 0.42); ctx.lineTo(R * 0.78, -R * 0.5); ctx.lineTo(R * 0.97, -R * 0.15); ctx.stroke(); }
    ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(0, 0, R - 9, Math.PI * 1.2, Math.PI * 1.45); ctx.stroke();
    ctx.restore();
    ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(0, 0, R, 0, 7); ctx.stroke();
    if (!back) { ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath();
      if (o.hair === 'long') { ctx.moveTo(R * 0.72, R * 0.7); ctx.quadraticCurveTo(R * 0.78, -R * 0.2, hx + R * 0.35, -R * 0.52); ctx.quadraticCurveTo(hx, -R * 0.38, hx - R * 0.4, -R * 0.52); ctx.quadraticCurveTo(-R * 0.78, -R * 0.2, -R * 0.72, R * 0.7); }
      else if (!['curly', 'mane', 'buzz', 'none', 'swept', 'slick', 'spiky'].includes(o.hair)) { ctx.moveTo(-R * 0.97, -R * 0.27); ctx.quadraticCurveTo(-R * 0.75, -R * 0.55, hx - R * 0.3, -R * 0.5); ctx.quadraticCurveTo(hx + R * 0.05, -R * 0.62, hx + R * 0.15, -R * 0.42); ctx.quadraticCurveTo(hx + R * 0.45, -R * 0.62, R * 0.96, -R * 0.32); }
      ctx.stroke(); }
  }
  if (back) return;
  const mx = fx * 20, eyx = fx * 20, ey = 2, er = 17.5, ed = 20.5;
  const E1 = eyx - ed, E2 = eyx + ed;
  const gz = o.gaze || [fx * 0.55, 0];
  // blush
  if (['smile', 'joy', 'laugh', 'wink', 'proud'].includes(ex)) { ctx.fillStyle = 'rgba(255,120,130,0.26)'; ctx.beginPath(); ctx.ellipse(E1 - 16, 30, 11, 6, 0, 0, 7); ctx.ellipse(E2 + 16, 30, 11, 6, 0, 0, 7); ctx.fill(); }
  ctx.strokeStyle = INK; ctx.lineCap = 'round';
  const eye = (x, pr = 7.5, lid = 0) => {
    ctx.fillStyle = '#fff'; ctx.strokeStyle = INK; ctx.lineWidth = 4.5; ctx.beginPath(); ctx.arc(x, ey, er, 0, 7); ctx.fill(); ctx.stroke();
    const px = x + gz[0] * (er - pr - 3), py = ey + gz[1] * (er - pr - 3) + 1;
    ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(px, py, pr, 0, 7); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(px - pr * 0.35, py - pr * 0.38, pr * 0.32, 0, 7); ctx.fill();
    if (lid > 0) { ctx.save(); ctx.beginPath(); ctx.arc(x, ey, er, 0, 7); ctx.clip(); ctx.fillStyle = o.skin || '#f3f3f6'; ctx.fillRect(x - er - 2, ey - er - 2, er * 2 + 4, er * 2 * lid + 2); ctx.restore(); ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); const yy = ey - er + er * 2 * lid, hw = Math.sqrt(Math.max(0, er * er - (yy - ey) ** 2)); ctx.moveTo(x - hw, yy); ctx.lineTo(x + hw, yy); ctx.stroke(); }
  };
  const closed = (x, up = true) => { ctx.strokeStyle = INK; ctx.lineWidth = 5.5; ctx.beginPath(); if (up) ctx.arc(x, ey + 6, 11, Math.PI * 1.15, Math.PI * 1.85); else ctx.arc(x, ey - 4, 11, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke(); };
  const brow = (x, a, b, bend = -3) => { ctx.strokeStyle = o.browCol || INK; ctx.lineWidth = 7.5; ctx.beginPath(); ctx.moveTo(x - 13, ey - 30 + a); ctx.quadraticCurveTo(x, ey - 30 + (a + b) / 2 + bend, x + 13, ey - 30 + b); ctx.stroke(); };
  const mouthLine = (w, y0, curve) => { ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(mx - w, y0); ctx.quadraticCurveTo(mx, y0 + curve, mx + w, y0); ctx.stroke(); };
  const openMouth = (w, h, y0) => { ctx.fillStyle = '#3a1414'; ctx.strokeStyle = INK; ctx.lineWidth = 4.5; ctx.beginPath(); ctx.moveTo(mx - w, y0); ctx.quadraticCurveTo(mx, y0 + 4, mx + w, y0); ctx.quadraticCurveTo(mx + w * 0.8, y0 + h, mx, y0 + h); ctx.quadraticCurveTo(mx - w * 0.8, y0 + h, mx - w, y0); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#e2585b'; ctx.beginPath(); ctx.ellipse(mx, y0 + h * 0.72, w * 0.45, h * 0.2, 0, 0, 7); ctx.fill(); };
  const oMouth = (r, y0) => { ctx.fillStyle = '#3a1414'; ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(mx, y0, r * 0.8, r, 0, 0, 7); ctx.fill(); ctx.stroke(); };
  if (o.stubble) { ctx.save(); ctx.beginPath(); ctx.arc(0, 0, R - 4, 0, 7); ctx.clip(); ctx.fillStyle = o.stubble; for (let i = 0; i < 160; i++) { const a = Math.PI * (0.06 + 0.88 * ((i * 0.7549) % 1)), r = R * (0.6 + 0.38 * Math.sqrt((i * 0.5698) % 1)); const x = Math.cos(a) * r, y = Math.sin(a) * r + 6; if (y < 16 || Math.abs(x - mx) < 20 && y < 46 && y > 26) continue; ctx.fillRect(x, y, 2.6, 2.6); } ctx.restore(); }
  if (o.beard === 'thin' || o.beard === 'short') { ctx.save(); ctx.beginPath(); ctx.arc(0, 0, R - 3, 0, 7); ctx.clip(); ctx.fillStyle = o.beardCol || o.hairCol || '#222';
    const th = o.beard === 'thin'; ctx.beginPath();
    if (th) { ctx.moveTo(-R + 5, -6); ctx.quadraticCurveTo(-R + 14, 50, mx, 54); ctx.quadraticCurveTo(R - 14, 50, R - 5, -6); }
    else { ctx.moveTo(-R + 3, -8); ctx.quadraticCurveTo(-R + 12, 24, mx - 26, 28); ctx.quadraticCurveTo(mx, 18, mx + 26, 28); ctx.quadraticCurveTo(R - 12, 24, R - 3, -8); }
    ctx.lineTo(R, -8); ctx.lineTo(R, R); ctx.lineTo(-R, R); ctx.lineTo(-R, -8); ctx.closePath(); ctx.fill();
    if (th) { ctx.beginPath(); ctx.ellipse(mx, 52, 10, 8, 0, 0, 7); ctx.fill(); ctx.fillRect(mx - 14, 27, 28, 4); }
    else { ctx.fillStyle = o.skin || '#fbfbfb'; ctx.beginPath(); ctx.ellipse(mx, 38, 19, 9, 0, 0, 7); ctx.fill(); }
    ctx.restore(); ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(0, 0, R, 0, 7); ctx.stroke(); }
  if (o.wrinkles) { ctx.strokeStyle = 'rgba(60,30,20,0.35)'; ctx.lineWidth = 2.5; for (const sx of [-1, 1]) { const ex0 = sx < 0 ? E1 - er - 4 : E2 + er + 4; for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(ex0, ey + i * 7); ctx.lineTo(ex0 + sx * 8, ey + i * 9); ctx.stroke(); } } ctx.beginPath(); ctx.moveTo(mx - 28, 22); ctx.quadraticCurveTo(mx - 32, 34, mx - 24, 44); ctx.moveTo(mx + 28, 22); ctx.quadraticCurveTo(mx + 32, 34, mx + 24, 44); ctx.stroke(); ctx.beginPath(); ctx.moveTo(eyx - 14, -R * 0.55); ctx.lineTo(eyx + 14, -R * 0.55); ctx.stroke(); }
  if (o.beard === true || o.beard === 'full') { ctx.save(); ctx.beginPath(); ctx.arc(0, 0, R - 3, 0, 7); ctx.clip(); ctx.fillStyle = o.hairCol || '#3a2a1a';
    ctx.beginPath(); ctx.moveTo(-R, -4); ctx.quadraticCurveTo(-R * 0.55, 30, mx - 22, 26); ctx.quadraticCurveTo(mx, 20, mx + 22, 26); ctx.quadraticCurveTo(R * 0.55, 30, R, -4); ctx.lineTo(R, R); ctx.lineTo(-R, R); ctx.closePath(); ctx.fill();
    ctx.restore(); ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(0, 0, R, 0, 7); ctx.stroke(); }
  switch (ex) {
    case 'joy': case 'laugh': closed(E1); closed(E2); brow(E1, -6, -8); brow(E2, -8, -6); openMouth(17, 22, 30); break;
    case 'shock': eye(E1, 5); eye(E2, 5); brow(E1, -10, -13); brow(E2, -13, -10); oMouth(9, 40); break;
    case 'sad': eye(E1, 7.5, 0.2); eye(E2, 7.5, 0.2); brow(E1, 2, -7, 2); brow(E2, -7, 2, 2); mouthLine(11, 42, -9); break;
    case 'focus': case 'serious': eye(E1, 7.5, 0.28); eye(E2, 7.5, 0.28); brow(E1, -7, 3, 1); brow(E2, 3, -7, 1); mouthLine(10, 40, 0); break;
    case 'grim': eye(E1, 6.5, 0.12); eye(E2, 6.5, 0.12); brow(E1, 3, -9, 2); brow(E2, -9, 3, 2); ctx.fillStyle = '#3a1414'; ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(mx - 10, 46); ctx.quadraticCurveTo(mx, 34 - (o.mo || 0) * 6, mx + 10, 46); ctx.quadraticCurveTo(mx, 50, mx - 10, 46); ctx.fill(); ctx.stroke(); break;
    case 'talk': eye(E1, 7.5, 0.28); eye(E2, 7.5, 0.28); brow(E1, -6, 2, 1); brow(E2, 2, -6, 1); openMouth(11, 13, 40); break;
    case 'strain': closed(E1, false); closed(E2, false); brow(E1, -6, 4, 1); brow(E2, 4, -6, 1); mouthLine(12, 40, 0); break;
    case 'smug': eye(E1, 7.5, 0.35); eye(E2, 7.5, 0.35); brow(E1, -4, -8); brow(E2, -2, -2); ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(mx - 12, 38); ctx.quadraticCurveTo(mx + 4, 46, mx + 15, 32); ctx.stroke(); break;
    case 'think': eye(E1, 7.5); eye(E2, 7.5); brow(E1, -10, -6); brow(E2, -3, -3); ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(mx - 8, 40); ctx.lineTo(mx + 9, 38); ctx.stroke(); break;
    case 'wink': eye(E1); closed(E2); brow(E1, -7, -9); brow(E2, -5, -5); mouthLine(13, 34, 12); break;
    case 'proud': closed(E1); closed(E2); brow(E1, -6, -8); brow(E2, -8, -6); mouthLine(14, 34, 12); break;
    default: eye(E1); eye(E2); brow(E1, -4, -6); brow(E2, -6, -4); mouthLine(13, 34, 11);
  }
  if (o.glasses) { ctx.strokeStyle = INK; ctx.lineWidth = 4.5; ctx.fillStyle = 'rgba(200,230,255,0.18)'; for (const ex of [E1, E2]) { rrect(ex - 21, ey - 17, 42, 34, 9); ctx.fill(); ctx.stroke(); } ctx.beginPath(); ctx.moveTo(E1 + 21, ey - 6); ctx.lineTo(E2 - 21, ey - 6); ctx.moveTo(E1 - 21, ey - 6); ctx.lineTo(-R + 4, ey - 10); ctx.moveTo(E2 + 21, ey - 6); ctx.lineTo(R - 4, ey - 10); ctx.stroke(); }
  if (o.mus) { ctx.fillStyle = o.hairCol || '#3a2a1a'; ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(mx, 27); ctx.quadraticCurveTo(mx - 14, 22, mx - 24, 32); ctx.quadraticCurveTo(mx - 12, 33, mx, 30); ctx.quadraticCurveTo(mx + 12, 33, mx + 24, 32); ctx.quadraticCurveTo(mx + 14, 22, mx, 27); ctx.closePath(); ctx.fill(); ctx.stroke(); }

}

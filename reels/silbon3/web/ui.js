// ===== 2D overlays =====
function rrect(x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
function tag(x, y, text, k, bg = '#ffd23f', fg = INK, size = 64, rot = -4) {
  if (k <= 0) return;
  const s = eBack(k);
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot * D2R); ctx.scale(s, s);
  ctx.font = `italic 900 ${size}px Inter`;
  const w = ctx.measureText(text).width + size * 0.8, h = size * 1.35;
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; rrect(-w / 2 + 8, -h / 2 + 10, w, h, h * 0.28); ctx.fill();
  ctx.fillStyle = bg; ctx.strokeStyle = INK; ctx.lineWidth = 8; rrect(-w / 2, -h / 2, w, h, h * 0.28); ctx.fill(); ctx.stroke();
  ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, size * 0.04);
  ctx.restore();
}
function bigText(x, y, text, k, size = 150, col = '#fff', rot = -3) {
  if (k <= 0) return;
  const s = eBack(k);
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot * D2R); ctx.scale(s, s);
  ctx.font = `italic 900 ${size}px Inter`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round'; ctx.strokeStyle = INK; ctx.lineWidth = size * 0.16; ctx.strokeText(text, 0, 0);
  ctx.fillStyle = col; ctx.fillText(text, 0, 0);
  ctx.restore();
}
function arrow(x0, y0, x1, y1, k, col = '#e23b2e', w = 16, bend = 0) {
  if (k <= 0) return;
  const mx = (x0 + x1) / 2 - (y1 - y0) * bend, my = (y0 + y1) / 2 + (x1 - x0) * bend;
  const pt = u => [(1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * mx + u * u * x1, (1 - u) * (1 - u) * y0 + 2 * (1 - u) * u * my + u * u * y1];
  const K = eOut(k); const n = 24;
  for (const pass of [0, 1]) {
    ctx.strokeStyle = pass ? col : INK; ctx.lineWidth = pass ? w : w + 10; ctx.lineCap = 'round';
    ctx.beginPath(); for (let i = 0; i <= n; i++) { const p = pt(K * i / n); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.stroke();
  }
  const e = pt(K), e0 = pt(Math.max(0, K - 0.05)), a = Math.atan2(e[1] - e0[1], e[0] - e0[0]);
  ctx.save(); ctx.translate(e[0], e[1]); ctx.rotate(a);
  ctx.fillStyle = col; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(w * 2.2, 0); ctx.lineTo(-w * 0.8, -w * 1.8); ctx.lineTo(-w * 0.8, w * 1.8); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.restore();
}
function vignette(a = 0.45) {
  const g = ctx.createRadialGradient(W / 2, H * 0.48, H * 0.3, W / 2, H * 0.48, H * 0.75);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${a})`);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}
function flash(t, t0, d = 0.12) { const k = seg(t, t0, t0 + d); if (t >= t0 && k < 1) { ctx.fillStyle = `rgba(255,255,255,${0.85 * (1 - k)})`; ctx.fillRect(0, 0, W, H); } }
function speedLines(k, cx = W / 2, cy = H / 2, seed = 1) {
  if (k <= 0) return; const R = rng(seed + Math.floor(k * 20));
  ctx.strokeStyle = `rgba(255,255,255,${0.5 * k})`; ctx.lineCap = 'round';
  for (let i = 0; i < 28; i++) { const a = R() * Math.PI * 2, r0 = 560 + R() * 300, r1 = r0 + 200 + R() * 400; ctx.lineWidth = 3 + R() * 6; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); ctx.stroke(); }
}
function confetti(t, t0) {
  const k = t - t0; if (k < 0) return; const R = rng(5);
  const cols = ['#e6338a', '#f39a1f', '#2a9fd8', '#ffd23f', '#ffffff', '#2fa36b'];
  for (let i = 0; i < 90; i++) {
    const x = R() * W, vy = 380 + R() * 420, y = -40 + vy * k - 300 * R(), r = t * (2 + R() * 4) + R() * 6;
    if (y > H + 40) continue;
    ctx.save(); ctx.translate(x + Math.sin(t * 3 + i) * 30, y); ctx.rotate(r); ctx.fillStyle = cols[i % cols.length]; ctx.fillRect(-10, -5, 20, 10 * Math.abs(Math.cos(r))); ctx.restore();
  }
}
// ===== captions (word groups, max 2 words) =====
const GROUPS = (() => {
  const g = [];
  for (const ln of Object.values(LINES)) {
    const w = ln.words; let i = 0;
    while (i < w.length) {
      const n = (w[i][0].length + (w[i + 1] ? w[i + 1][0].length : 0) > 13) ? 1 : 2;
      const part = w.slice(i, i + n); g.push({ text: part.map(x => x[0]).join(' '), t0: part[0][1], t1: part[part.length - 1][2] }); i += n;
    }
  }
  for (let i = 0; i < g.length - 1; i++) g[i].t1 = Math.min(Math.max(g[i].t1, g[i + 1].t0 - 0.25), g[i + 1].t0);
  return g;
})();
function captions(t) {
  const g = GROUPS.find(x => t >= x.t0 - 0.03 && t < x.t1 + 0.12); if (!g) return;
  const k = seg(t, g.t0 - 0.03, g.t0 + 0.1), s = 0.82 + 0.18 * eBack(k);
  const num = /[0-9]/.test(g.text);
  ctx.save(); ctx.translate(W / 2, 1310); ctx.scale(s, s);
  ctx.font = 'italic 900 104px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  ctx.strokeStyle = INK; ctx.lineWidth = 22; ctx.strokeText(g.text, 0, 0);
  ctx.fillStyle = num ? '#ffd23f' : '#ffffff'; ctx.fillText(g.text, 0, 0);
  ctx.restore();
}

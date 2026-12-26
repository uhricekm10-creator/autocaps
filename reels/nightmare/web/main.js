// shared frame wrapper: scene + captions + grain
function grain(t) { const R = rng(Math.floor(t * 30) * 7 + 1); ctx.fillStyle = 'rgba(255,255,255,0.035)'; for (let i = 0; i < 900; i++) ctx.fillRect(R() * W, R() * H, 2, 2); ctx.fillStyle = 'rgba(0,0,0,0.05)'; for (let i = 0; i < 900; i++) ctx.fillRect(R() * W, R() * H, 2, 2); }
function bossTag(t, t0, name, sub, y = 360) { const k = t - t0; if (k < 0) return; const a = ease(seg(k, 0, 0.2)), x = lerp(-600, 0, eOut(seg(k, 0, 0.35)));
  ctx.save(); ctx.translate(x, 0); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(5,6,10,0.88)'; ctx.fillRect(60, y - 92, 640, 190); ctx.fillStyle = '#d01818'; ctx.fillRect(60, y - 92, 14, 190);
  T('NIGHTMARE', 104, y - 52, 40, '#d01818', { al: 'left', track: 8, f: 'Anton', w: 400 }); T(name, 104, y + 12, 84, '#f2ede0', { al: 'left', f: 'Anton', w: 400 }); T(sub, 104, y + 70, 30, '#9a8f7a', { al: 'left', track: 4, w: 700 }); ctx.restore(); }
function renderAt(t) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.filter = 'none'; ctx.globalAlpha = 1; ctx.clearRect(0, 0, W, H); scene(t); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.filter = 'none'; if (typeof overlay === 'function') overlay(t); caption(t, CAP_IDS); grain(t);
  // cut flash-to-black for 2 frames on hard cuts
  for (const c of CUTS) { const d = t - c; if (d >= 0 && d < 0.05) { ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.fillRect(0, 0, W, H); } } }

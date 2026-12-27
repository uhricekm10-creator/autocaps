// ===== classic block avatar (big head, 2x2 torso, 1x2 arms/legs) + accessories, and a realistic 3D El Silbón =====
// generic convex prism from a list of local vertices (rings) — faces: quads between rings + caps
function shadeFace(n, fc, col, d, emis = 0) { return fogged(shadeRGB(col, n, fc, emis), d); }
function drawFaces(c, faces, d, opt = {}) { const pl = window.PLASTIC || PLAST_ON; dlAdd(d + (opt.bias || 0), () => { for (const f of faces) { if (f.vis === false) continue; if (pl) { plasticFace(c, f, d, opt); continue; } poly3(c, f.p, shadeFace(f.n, f.fc, f.col, d * (opt.fogMul ?? 1), opt.emis || 0), opt.edge === undefined ? 'rgba(0,0,0,0.22)' : opt.edge, opt.lw ?? 1.1); if (f.decal) { const lw = shadeRGB('#ffffff', f.n, f.fc).map(v => Math.round(Math.min(255, Math.max(v, (opt.lift || 0) * 255)))); decal(c, f.p, f.decal, d, 'base'); ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = 0.999; poly3(c, f.p, `rgb(${lw.join(',')})`, null); ctx.restore(); decal(c, f.p, f.decal, d, 'emis'); poly3(c, f.p, null, 'rgba(0,0,0,0.22)', 1.1); } } }); }
function faceOf(c, p, col, ctr) { const fc = p.reduce((s, q) => [s[0] + q[0] / p.length, s[1] + q[1] / p.length, s[2] + q[2] / p.length], [0, 0, 0]); let n = norm3(cross3(sub3(p[1], p[0]), sub3(p[2], p[0]))); if (ctr) { const o = sub3(fc, ctr); if (o[0] * n[0] + o[1] * n[1] + o[2] * n[2] < 0) n = n.map(v => -v); } const vis = (c.x - fc[0]) * n[0] + (c.y - fc[1]) * n[1] + (c.z - fc[2]) * n[2] > 0; return { p, n, fc, col, vis }; }
const sub3 = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
let PLAST_ON = false;
const rgbS = a => `rgb(${a.map(v => Math.round(clamp(v, 0, 255))).join(',')})`;
// smooth-plastic face: soft vertical gradient + Blinn specular + faint rim, then decal * light
function plasticFace(c, f, d, opt) { const pts = f.p.map(p => P(c, p)); if (pts.some(p => !p)) return; let y0 = 1e9, y1 = -1e9, x0 = 1e9, x1 = -1e9; for (const p of pts) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); }
  const base = shadeRGB(f.col, f.n, f.fc, opt.emis || 0), vd = norm3(sub3([c.x, c.y, c.z], f.fc)), hv = norm3(add3(ENV.dir, vd)), nh = Math.max(0, dot3(f.n, hv)), spec = Math.pow(nh, 28) * 0.55 + Math.pow(nh, 6) * 0.1, rim = Math.pow(1 - Math.max(0, dot3(f.n, vd)), 3) * 0.25;
  const path = () => { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.closePath(); };
  ctx.save(); path(); const g = ctx.createLinearGradient(0, y0, 0, y1 + 0.01); g.addColorStop(0, rgbS(base.map(v => v * 1.07 + 6))); g.addColorStop(1, rgbS(base.map(v => v * 0.9))); ctx.fillStyle = g; ctx.fill();
  if (f.decal) { ctx.restore(); const lw = shadeRGB('#ffffff', f.n, f.fc).map(v => Math.round(Math.min(255, Math.max(v, (opt.lift || 0) * 255)))); decal(c, f.p, f.decal, d, 'base'); ctx.save(); ctx.globalCompositeOperation = 'multiply'; path(); ctx.fillStyle = `rgb(${lw.join(',')})`; ctx.fill(); ctx.restore(); decal(c, f.p, f.decal, d, 'emis'); ctx.save(); path(); }
  ctx.clip(); const sg = ctx.createLinearGradient(x0, y0, x1 * 0.3 + x0 * 0.7, y1); sg.addColorStop(0, `rgba(255,255,255,${(spec + rim).toFixed(3)})`); sg.addColorStop(1, `rgba(255,255,255,${(spec * 0.25 + rim * 0.5).toFixed(3)})`); ctx.fillStyle = sg; ctx.fillRect(x0 - 2, y0 - 2, x1 - x0 + 4, y1 - y0 + 4); ctx.restore();
  if (opt.noStroke) return; ctx.save(); path(); ctx.strokeStyle = 'rgba(20,24,40,0.16)'; ctx.lineWidth = 1.4; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore(); }
const dot3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

// chamfered box: centre o, axes u (right), v (up), w (front) as unit vectors, half sizes a,b,e, chamfer k (fraction of the smaller of a/e) on the 4 vertical edges
function cbox(c, o, u, v, w, a, b, e, k, col, opt = {}) { const cs = typeof col === 'string' ? { side: col } : col; const ch = Math.min(a, e) * k; const ring = [[a - ch, e], [-(a - ch), e], [-a, e - ch], [-a, -(e - ch)], [-(a - ch), -e], [a - ch, -e], [a, -(e - ch)], [a, e - ch]];
  const Pt = (x, y, z) => [o[0] + u[0] * x + v[0] * y + w[0] * z, o[1] + u[1] * x + v[1] * y + w[1] * z, o[2] + u[2] * x + v[2] * y + w[2] * z]; const faces = [];
  for (let i = 0; i < 8; i++) { const [x0, z0] = ring[i], [x1, z1] = ring[(i + 1) % 8]; const f = faceOf(c, [Pt(x0, -b, z0), Pt(x1, -b, z1), Pt(x1, b, z1), Pt(x0, b, z0)].reverse(), i === 0 ? (cs.front || cs.side) : i === 4 ? (cs.back || cs.side) : cs.side, o);
    if (i === 0 && opt.decal) { f.decal = opt.decal; f.p = [Pt(a - ch, -b, e), Pt(-(a - ch), -b, e), Pt(-(a - ch), b, e), Pt(a - ch, b, e)]; } faces.push(f); }
  faces.push(faceOf(c, ring.map(([x, z]) => Pt(x, b, z)), cs.top || cs.side, o)); faces.push(faceOf(c, ring.map(([x, z]) => Pt(x, -b, z)).reverse(), cs.bot || cs.side, o));
  const d = depth(c, o); if (d < NEAR) return; drawFaces(c, faces.filter(f => f.vis), d, opt); }
// tapered n-gon tube from a (radius ra) to b (radius rb)
function tube(c, a, b, ra, rb, col, opt = {}) { const n = opt.n || 7, ax = norm3(sub3(b, a)); let r1 = norm3(cross3(ax, Math.abs(ax[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0])), r2 = cross3(ax, r1); const R1 = [], R2 = [];
  for (let i = 0; i < n; i++) { const t = i / n * Math.PI * 2 + (opt.rot || 0), dv = add3(mul3(r1, Math.cos(t)), mul3(r2, Math.sin(t))); R1.push(add3(a, mul3(dv, ra))); R2.push(add3(b, mul3(dv, rb))); }
  const m = mul3(add3(a, b), 0.5), faces = []; for (let i = 0; i < n; i++) { const j = (i + 1) % n; faces.push(faceOf(c, [R1[i], R1[j], R2[j], R2[i]], col, m)); } if (opt.capA !== false) faces.push(faceOf(c, R1.slice().reverse(), col, m)); if (opt.capB !== false) faces.push(faceOf(c, R2.slice(), col, m));
  const d = depth(c, m); if (d < NEAR) return; drawFaces(c, faces.filter(f => f.vis), d, Object.assign({ edge: null }, opt)); }
// ---------- classic avatar ----------
// look: skin, shirt, sleeve ('short'|'long'|'none'), pants, shoes, hair {style, col}, hat {type, col}, beard, mustache, glasses, top (decal kind), pack, skirt, h
function blox(c, x, z, yaw, look = {}, pose = {}, opt = {}) { PLAST_ON = true; try { return bloxI(c, x, z, yaw, look, pose, opt); } finally { PLAST_ON = false; } }
function bloxI(c, x, z, yaw, look = {}, pose = {}, opt = {}) { const q = (look.h || 1) * 0.7 * 2.62 / 5.2, tI = typeof CURT === 'number' ? CURT : 0, ph = hashR((look.shirt || '').length * 3.1 + (look.skin || '').charCodeAt(2), (look.hair || '').charCodeAt(3) || 1) * 6.28;
  const ww = pose.walk != null ? (pose.walkW ?? 1) : 0, idle = 1 - ww * 0.7;   // Idle track sits under Movement/Action tracks
  if (pose.lookAt) pose = Object.assign({}, pose, { head: (pose.head || 0) + lookYaw(x, z, yaw, pose.lookAt, pose.lookLim || 1.1, pose.lookW ?? 1) });
  pose = Object.assign({}, pose, { head: (pose.head || 0) + idle * 0.05 * Math.sin(tI * 0.55 + ph) });
  const y0 = (opt.y || 0) + idle * 0.012 * q * Math.sin(tI * 2.3 + ph);
  if (pose.walk != null && ww > 0.25 && opt.dust !== false) footDust(c, tI, x, z, yaw, pose.walk, pose.wr || 8, { seed: Math.floor(ph * 50), half: 0.5 * q, col: ENV.mode === 'night' ? '88,92,112' : '190,165,130', a: ENV.mode === 'night' ? 0.3 : 0.22 });
  const fw = rotY([0, 0, 1], yaw), rt = rotY([1, 0, 0], yaw), up = [0, 1, 0];
  const sw = pose.walk != null ? Math.sin(pose.walk) * (pose.swing ?? 0.6) * ww : 0, bob = pose.walk != null ? Math.abs(Math.cos(pose.walk)) * 0.08 * q * ww : 0;
  const base = [x, y0 + bob, z], P0 = (a, b, e) => add3(base, add3(add3(mul3(rt, a * q), mul3(up, b * q)), mul3(fw, e * q)));
  const ln = pose.lean || 0, tvU = add3(mul3(up, Math.cos(ln)), mul3(fw, Math.sin(ln))), tvF = add3(mul3(fw, Math.cos(ln)), mul3(up, -Math.sin(ln)));
  const hip = P0(0, 2, 0), TP = (a, b, e) => add3(hip, add3(add3(mul3(rt, a * q), mul3(tvU, b * q)), mul3(tvF, e * q)));
  // limb: pivot, pitch/roll, segments [[len, colour]] from the pivot down; top extends `top` above pivot
  const limb = (pivot, pitch, roll, segs, top, deco) => { const dv = rotZ(rotX([0, -1, 0], -pitch), roll), dw = add3(add3(mul3(rt, dv[0]), mul3(up, dv[1])), mul3(fw, dv[2])), vn = mul3(dw, -1);
    let un = cross3(vn, fw); un = Math.hypot(...un) < 0.05 ? rt : norm3(un); const wn = cross3(un, vn); let s0 = -top, end = pivot;
    for (const [len, col] of segs) { const ctr = add3(pivot, mul3(dw, (s0 + len / 2) * q)); cbox(c, ctr, un, vn, wn, 0.5 * q, len / 2 * q, 0.5 * q, 0.12, col); s0 += len; } return add3(pivot, mul3(dw, s0 * q)); };
  const pants = look.pants || '#2b3552', shoes = look.shoes || '#2a2a2a', skin = look.skin || '#e8b98a', shirt = look.shirt || '#c8473a';
  const legSegs = [[1.68, pants], [0.32, shoes]]; limb(P0(-0.5, 2, 0), sw * 0.75 + (pose.legL || 0), 0, legSegs, 0, 0); limb(P0(0.5, 2, 0), -sw * 0.75 + (pose.legR || 0), 0, legSegs, 0, 0);
  if (look.skirt) { const sc = TP(0, 0.35, 0); cbox(c, sc, rt, tvU, tvF, 1.12 * q, 0.55 * q, 0.62 * q, 0.3, look.skirt); }
  cbox(c, TP(0, 1, 0), rt, tvU, tvF, 1.0 * q, 1.0 * q, 0.5 * q, 0.1, { side: shirt, top: shirt }, { decal: look.top ? p => topDecal(look, p) : null });
  const iA = idle * 0.035 * Math.sin(tI * 2.3 + ph + 0.6), dL = [sw * -0.8 + iA, -0.04 - iA * 0.5], dR = [sw * 0.8 + iA, 0.04 + iA * 0.5], aL = pose.armL ? mixA(dL, pose.armL, pose.armLW ?? 1) : dL, aR = pose.armR ? mixA(dR, pose.armR, pose.armRW ?? 1) : dR, slv = look.sleeve || 'short', sc2 = look.arm || shirt;
  const armSegs = slv === 'long' ? [[1.8, sc2], [0.45, skin]] : slv === 'none' ? [[2.25, skin]] : [[0.85, sc2], [1.4, skin]];
  const hL = limb(TP(-1.5, 1.75, 0), aL[0] + ln, aL[1], armSegs, 0.25), hR = limb(TP(1.5, 1.75, 0), aR[0] + ln, aR[1], armSegs, 0.25);
  // head (rounded block) with face
  const hy = norm3(add3(mul3(rotY(fw, pose.head || 0), Math.cos(ln * 0.5)), mul3(up, -Math.sin(ln * 0.5)))), hr = rotY(rt, pose.head || 0), hu = norm3(cross3(hy, hr)), hc = TP(0, 2.62, 0);
  headCyl(c, hc, hr, hu, hy, q, skin, p => faceDecal(look.face || 'calm', look, p), { bias: -0.01, emis: 0.07, lift: 0.5 });
  const H = (a, b, e) => add3(hc, add3(add3(mul3(hr, a * q), mul3(hu, b * q)), mul3(hy, e * q)));
  hairBlox(c, look, H, hr, hu, hy, q); if (look.hat) hatBlox2(c, look.hat, H, hr, hu, hy, q);
  if (look.beard) cbox(c, H(0, -0.48, 0.6), hr, hu, hy, 0.42 * q, 0.16 * q, 0.07 * q, 0.3, look.beard, { bias: -0.03 });
  if (look.mustache) cbox(c, H(0, -0.2, 0.64), hr, hu, hy, 0.24 * q, 0.06 * q, 0.04 * q, 0.3, look.mustache, { bias: -0.04 });
  if (look.pack) { cbox(c, TP(0, 1.05, -0.78), rt, tvU, tvF, 0.78 * q, 0.85 * q, 0.3 * q, 0.25, { side: look.pack, top: shadeHex(look.pack, 1.1) }); }
  if (look.scarf) cbox(c, TP(0, 1.92, 0), rt, tvU, tvF, 0.72 * q, 0.14 * q, 0.62 * q, 0.4, look.scarf, { bias: -0.02 });
  if (look.poncho) { cbox(c, TP(0, 1.25, 0), rt, tvU, tvF, 1.6 * q, 0.85 * q, 0.62 * q, 0.35, { side: look.poncho, top: look.poncho }, { decal: p => ponchoDecal(p), bias: -0.02 }); }
  if (opt.headAcc) opt.headAcc(H, hr, hu, hy, q); if (opt.bodyAcc) opt.bodyAcc(TP, rt, tvU, tvF, q, hL, hR);
  if (opt.hold) opt.hold(hL, hR, fw, rt, q * 5.2 / 2.62);
  return { hL, hR, head: hc, fw, rt, S: q * 5.2 / 2.62 }; }
// classic avatar head: rounded cylinder (bevelled rims), face decal wrapped across the front facets
function headCyl(c, hc, hr, hu, hy, q, col, fn, opt = {}) { const N = 22, TM = 1.2, ys = [-0.6, -0.5, 0.5, 0.6], rs = [0.5, 0.62, 0.62, 0.5];
  const Pt = (th, y, r) => add3(hc, add3(add3(mul3(hr, Math.sin(th) * r * q), mul3(hu, y * q)), mul3(hy, Math.cos(th) * r * q))), faces = [], uF = th => 50 - 50 * Math.sin(th) / Math.sin(TM);
  for (let i = 0; i < N; i++) { const t0 = (i - N / 2) / N * Math.PI * 2, t1 = (i + 1 - N / 2) / N * Math.PI * 2;
    for (let b = 0; b < 3; b++) { const f = faceOf(c, [Pt(t0, ys[b], rs[b]), Pt(t1, ys[b], rs[b]), Pt(t1, ys[b + 1], rs[b + 1]), Pt(t0, ys[b + 1], rs[b + 1])], col, hc);
      if (b === 1 && fn && Math.abs((t0 + t1) / 2) < TM) { const u0 = uF(t1), u1 = uF(t0); f.p = [Pt(t1, ys[1], rs[1]), Pt(t0, ys[1], rs[1]), Pt(t0, ys[2], rs[2]), Pt(t1, ys[2], rs[2])];
        f.decal = p => { ctx.save(); ctx.scale(100 / (u1 - u0), 100 / 83.3); ctx.translate(-u0, -8.35); fn(p); ctx.restore(); }; } faces.push(f); } }
  const cap = (y, r) => { const pts = []; for (let i = 0; i < N; i++) pts.push(Pt((i - N / 2) / N * Math.PI * 2, y, r)); return pts; };
  faces.push(faceOf(c, cap(0.6, 0.5), col, hc)); faces.push(faceOf(c, cap(-0.6, 0.5).reverse(), col, hc));
  const d = depth(c, hc); if (d < NEAR) return; drawFaces(c, faces.filter(f => f.vis), d, Object.assign({ edge: 'rgba(0,0,0,0.05)', noStroke: true }, opt)); }
function hairBlox(c, look, H, hr, hu, hy, q) { const hs = look.hairStyle || (look.hair ? 'flat' : null), col = look.hair; if (!hs || look.hat && look.hat.type !== 'cap' && hs !== 'long') return;
  const B = (a, b, e, sa, sb, se, k = 0.35, bias = -0.02) => cbox(c, H(a, b, e), hr, hu, hy, sa * q, sb * q, se * q, k, col, { bias });
  if (hs === 'flat' || hs === 'side' || hs === 'long' || hs === 'bun') { B(0, 0.62, -0.04, 0.66, 0.12, 0.68); B(0, 0.1, -0.6, 0.66, 0.56, 0.1, 0.3, 0.03); B(-0.62, 0.25, -0.1, 0.06, 0.4, 0.55, 0.3, 0.01); B(0.62, 0.25, -0.1, 0.06, 0.4, 0.55, 0.3, 0.01); }
  if (hs === 'side') { B(-0.18, 0.5, 0.62, 0.48, 0.1, 0.06, 0.3, -0.03); }
  if (hs === 'long') { B(0, -0.55, -0.62, 0.66, 0.6, 0.1, 0.3, 0.04); B(-0.66, -0.3, -0.1, 0.07, 0.6, 0.55, 0.3, 0.02); B(0.66, -0.3, -0.1, 0.07, 0.6, 0.55, 0.3, 0.02); B(0, 0.5, 0.63, 0.58, 0.1, 0.05, 0.3, -0.03); }
  if (hs === 'bun') B(0, 0.85, -0.35, 0.28, 0.2, 0.28, 0.5, -0.03);
  if (hs === 'spiky') { B(0, 0.62, 0, 0.64, 0.1, 0.64); for (const [a, e] of [[-0.35, 0.3], [0.1, 0.35], [0.4, -0.05], [-0.25, -0.3], [0.15, -0.35]]) B(a, 0.82, e, 0.16, 0.16, 0.16, 0.2, -0.03); }
  if (hs === 'afro') B(0, 0.55, -0.1, 0.82, 0.38, 0.8, 0.5); }
function hatBlox2(c, hat, H, hr, hu, hy, q) { const col = hat.col, dk = shadeHex(col, 0.78), B = (a, b, e, sa, sb, se, cl, k = 0.4, bias = -0.04) => cbox(c, H(a, b, e), hr, hu, hy, sa * q, sb * q, se * q, k, cl, { bias });
  if (hat.type === 'cap') { B(0, 0.66, -0.02, 0.66, 0.16, 0.68, { side: col, top: dk }); B(0, 0.56, hat.back ? -0.9 : 0.9, 0.5, 0.04, 0.32, dk, 0.3, -0.05); }
  else if (hat.type === 'beanie') { B(0, 0.62, -0.02, 0.68, 0.24, 0.7, { side: col, top: dk }, 0.5); B(0, 0.42, 0, 0.7, 0.08, 0.72, dk, 0.45, -0.045); }
  else if (hat.type === 'straw') { B(0, 0.64, 0, 1.25, 0.05, 1.25, { side: dk, top: col }, 0.45, -0.05); B(0, 0.92, 0, 0.62, 0.26, 0.62, { side: col, top: dk }, 0.45, -0.06); B(0, 0.72, 0, 0.64, 0.07, 0.64, '#3a2416', 0.45, -0.065); }
  else if (hat.type === 'bandana') { B(0, 0.55, -0.02, 0.66, 0.16, 0.68, col, 0.4); } }
function topDecal(look, pass) { if (pass === 'emis') return; const k = look.top; ctx.save();
  if (k === 'hoodie') { ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fillRect(22, 58, 56, 26); ctx.strokeStyle = '#f2ede0'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(40, 4); ctx.lineTo(38, 34); ctx.moveTo(60, 4); ctx.lineTo(62, 34); ctx.stroke(); ctx.fillStyle = 'rgba(0,0,0,0.22)'; ctx.fillRect(30, 0, 40, 8); }
  else if (k === 'stripes') { ctx.fillStyle = look.top2 || 'rgba(255,255,255,0.7)'; for (let y = 8; y < 100; y += 22) ctx.fillRect(0, y, 100, 9); }
  else if (k === 'plaid') { ctx.fillStyle = 'rgba(0,0,0,0.25)'; for (let i = 0; i < 100; i += 20) { ctx.fillRect(i, 0, 7, 100); ctx.fillRect(0, i, 100, 7); } }
  else if (k === 'buttons') { ctx.fillStyle = 'rgba(0,0,0,0.2)'; ctx.fillRect(48, 0, 4, 100); ctx.fillStyle = '#f2ede0'; for (let y = 16; y < 100; y += 20) { ctx.beginPath(); ctx.arc(50, y, 3, 0, 7); ctx.fill(); } ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.beginPath(); ctx.moveTo(30, 0); ctx.lineTo(50, 18); ctx.lineTo(70, 0); ctx.fill(); }
  else if (k === 'overalls') { ctx.fillStyle = look.top2 || '#3a5a8a'; ctx.fillRect(18, 40, 64, 60); ctx.fillRect(22, 0, 10, 42); ctx.fillRect(68, 0, 10, 42); ctx.fillStyle = '#d9b35a'; ctx.fillRect(24, 38, 6, 6); ctx.fillRect(70, 38, 6, 6); }
  else if (k === 'dress') { ctx.fillStyle = 'rgba(255,255,255,0.75)'; for (let i = 0; i < 9; i++) for (let j = 0; j < 5; j++) { ctx.beginPath(); ctx.arc(10 + i * 11 + (j % 2) * 5, 15 + j * 20, 2.5, 0, 7); ctx.fill(); } ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(0, 70, 100, 6); }
  ctx.restore(); }
function ponchoDecal(pass) { if (pass === 'emis') return; const cols = ['#8c3b2f', '#3a5a3a', '#e8d7a8', '#2f3a5a']; for (let i = 0; i < 4; i++) { ctx.fillStyle = cols[i]; ctx.fillRect(0, 60 + i * 9, 100, 5); } ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(38, 0, 24, 14); }
// ---------- El Silbón: tall, emaciated, ragged coat, skull-like face, wide drooping hat, bone sack ----------
const SB = { hip: 1.95, thigh: 1.0, shin: 0.95, spine: 1.05, neck: 0.2, upA: 0.78, foA: 0.78 };
function silbonBlox(c, x, z, yaw, t, o = {}) { const fw = rotY([0, 0, 1], yaw), rt = rotY([1, 0, 0], yaw), up = [0, 1, 0], y0 = o.y || 0;
  const wk = o.walk, wW = o.walkW ?? 1, sw = wk != null ? Math.sin(wk) * 0.42 * wW : 0, bob = wk != null ? Math.abs(Math.cos(wk)) * 0.06 * wW : 0, br = Math.sin(t * 1.7) * 0.015;
  const L = (p, a, b, e) => add3(p, add3(add3(mul3(rt, a), mul3(up, b)), mul3(fw, e)));
  const skin = '#8a8478', bone = '#d8d0bc', coat = '#2a2622', coat2 = '#1e1b18', pantsC = '#25211d';
  const hip = [x, y0 + SB.hip + bob, z];
  // legs: thigh + shin with knee bend
  const leg = (side, ph) => { const th = ph * 0.9, kn = Math.max(0, -ph) * 1.1 + 0.08; const hp = L(hip, side * 0.13, 0, 0); const kd = add3(mul3(up, -Math.cos(th)), mul3(fw, Math.sin(th))), knee = add3(hp, mul3(kd, SB.thigh));
    const sd = add3(mul3(up, -Math.cos(th - kn)), mul3(fw, Math.sin(th - kn))), ank = add3(knee, mul3(sd, SB.shin)); tube(c, hp, knee, 0.075, 0.055, pantsC); tube(c, knee, ank, 0.055, 0.04, pantsC);
    tube(c, ank, add3(add3(ank, mul3(fw, 0.26)), [0, -0.02, 0]), 0.05, 0.035, '#1a1612', { n: 5 }); return knee; };
  leg(-1, sw); leg(1, -sw);
  // torso (leaning / hunched)
  const ln = (o.lean ?? 0.12) + 0.18, tu = add3(mul3(up, Math.cos(ln)), mul3(fw, Math.sin(ln))), chest = add3(hip, mul3(tu, SB.spine + br)), tf = add3(mul3(fw, Math.cos(ln)), mul3(up, -Math.sin(ln)));
  tube(c, hip, chest, 0.13, 0.17, coat2, { n: 6 });
  const sh = (s) => add3(add3(chest, mul3(rt, s * 0.27)), mul3(tu, -0.04));
  // ragged coat: strips around the body from the shoulders to below the knees
  const R = rng(91), NS = 14; for (let i = 0; i < NS; i++) { const a0 = i / NS * Math.PI * 2, a1 = (i + 1) / NS * Math.PI * 2, len = 1.75 + R() * 0.45 - (Math.cos(a0) > 0.6 ? 0.25 : 0), fl = 0.36 + R() * 0.08;
    const ring = (a, rr, dy, swing) => add3(add3(add3(chest, mul3(tu, -dy)), add3(mul3(rt, Math.sin(a) * rr), mul3(tf, Math.cos(a) * rr * 0.75))), mul3(fw, swing));
    const swg = Math.sin(t * 2.2 + i) * 0.04 - sw * 0.25 * Math.cos(a0) - (wk != null ? 0.12 : 0);
    const p = [ring(a0, 0.2, -0.02, 0), ring(a1, 0.2, -0.02, 0), ring(a1, fl, len, swg), ring((a0 + a1) / 2, fl, len + 0.12 + R() * 0.2, swg), ring(a0, fl, len, swg)];
    const f = faceOf(c, p, i % 3 ? coat : '#332e28'); const d = depth(c, f.fc); if (d < NEAR) continue; const dbl = !f.vis; if (dbl) f.n = f.n.map(v => -v);
    dlAdd(d, () => poly3(c, p, shadeFace(f.n, f.fc, f.col, d) , 'rgba(0,0,0,0.35)', 1)); }
  // arms: long, thin, hanging to the knees; long bony fingers
  const arm = (side, pr) => { const s = sh(side); const pitch = pr ? pr[0] : -sw * side * 0.5, roll = pr ? pr[1] * side : 0.08 * side;
    const d1 = norm3(add3(add3(mul3(tu, -Math.cos(pitch)), mul3(tf, Math.sin(pitch))), mul3(rt, Math.sin(roll)))), el = add3(s, mul3(d1, SB.upA));
    const d2 = norm3(add3(d1, mul3(tf, 0.25 + (pr ? 0.2 : 0)))), wr = add3(el, mul3(d2, SB.foA)); tube(c, s, el, 0.07, 0.055, coat); tube(c, el, wr, 0.05, 0.035, coat2);
    const hd = add3(wr, mul3(d2, 0.14)); tube(c, wr, hd, 0.045, 0.05, skin, { n: 5 }); for (const k of [-1, 0, 1]) tube(c, hd, add3(add3(hd, mul3(d2, 0.24)), mul3(rt, k * 0.035)), 0.012, 0.008, skin, { n: 4 }); return hd; };
  const hL = arm(-1, o.armL), hR = arm(1, o.armR || (o.sackHand ? [0.1, 0.1] : [-0.55, 0.2]));
  // neck + head (gaunt skull face)
  const hcy = o.head || 0, hf = norm3(add3(rotY(tf, hcy), [0, 0, 0])), hrt = rotY(rt, hcy), nk = add3(chest, mul3(tu, SB.neck)); tube(c, add3(chest, mul3(tu, -0.04)), nk, 0.05, 0.045, skin, { n: 5 });
  const hu = norm3(cross3(hrt, hf)).map(v => -v), hc = add3(nk, mul3(hu, 0.2));
  const HP = (a, b, e) => add3(hc, add3(add3(mul3(hrt, a), mul3(hu, b)), mul3(hf, e)));
  tube(c, HP(0, -0.2, 0.02), HP(0, 0.2, -0.01), 0.075, 0.13, skin, { n: 8 });
  // face plate (skull-like) with sockets: drawn as a decal quad on the front
  const fq = [HP(0.11, -0.2, 0.1), HP(-0.11, -0.2, 0.1), HP(-0.13, 0.17, 0.125), HP(0.13, 0.17, 0.125)], ff = faceOf(c, fq, '#a49c8c'); if (ff.vis) { const d = depth(c, hc); dlAdd(d - 0.05, () => { const lw = shadeRGB('#ffffff', ff.n, ff.fc).map(v => Math.round(Math.min(255, v * 1.1))); poly3(c, fq, shadeFace(ff.n, ff.fc, '#a49c8c', d), null); decal(c, fq, skullDecal, d, 'base'); ctx.save(); ctx.globalCompositeOperation = 'multiply'; poly3(c, fq, `rgb(${lw.join(',')})`, null); ctx.restore(); decal(c, fq, p => skullDecal(p, o.glow ?? 1), d, 'emis'); }); }
  // hat: drooping wide brim (ring) + crown
  const hb = HP(0, 0.2, -0.01), hatC = '#4a3e2c', hatD = '#3a3022', NB = 16, br2 = []; for (let i = 0; i <= NB; i++) { const a = i / NB * Math.PI * 2, rr = 0.5 + 0.035 * Math.sin(a * 3 + 1); br2.push([a, rr]); }
  for (let i = 0; i < NB; i++) { const [a0, r0] = br2[i], [a1, r1] = br2[i + 1], P1 = (a, r, dy) => add3(hb, add3(add3(mul3(hrt, Math.sin(a) * r), mul3(hf, Math.cos(a) * r)), mul3(hu, dy)));
    const droop = a => -0.07 - 0.06 * Math.max(0, Math.cos(a)); const p = [P1(a0, 0.15, 0.01), P1(a1, 0.15, 0.01), P1(a1, r1, droop(a1)), P1(a0, r0, droop(a0))]; const f = faceOf(c, p, hatC); const d = depth(c, f.fc); if (d < NEAR) continue; if (!f.vis) { f.n = f.n.map(v => -v); f.col = hatD; } dlAdd(d - 0.08, () => poly3(c, p, shadeFace(f.n, f.fc, f.col, d), 'rgba(0,0,0,0.3)', 1)); }
  tube(c, HP(0, 0.18, -0.01), HP(0, 0.42, -0.02), 0.19, 0.15, hatC, { n: 9, bias: -0.1 }); tube(c, HP(0, 0.2, -0.01), HP(0, 0.25, -0.01), 0.195, 0.195, '#1c1610', { n: 9, bias: -0.11, capA: false, capB: false });
  // bone sack (over the shoulder or in the hand)
  if (!o.noSack) { const top = o.sackHand ? add3(hR, [0, -0.05, 0]) : add3(add3(sh(1), mul3(tf, -0.25)), mul3(tu, 0.1)), dn = o.sackHand ? [0, -1, 0] : mul3(tu, -1), sway = o.sackHand && wk != null ? Math.sin(wk) * 0.06 : 0;
    const s1 = add3(top, mul3(dn, 0.12)), s2 = add3(add3(top, mul3(dn, 0.5)), [sway, 0, 0]), s3 = add3(add3(top, mul3(dn, 0.82)), [sway * 1.5, 0, 0]);
    tube(c, top, s1, 0.05, 0.06, '#3b2c1c', { n: 6 }); tube(c, s1, s2, 0.1, 0.27, '#5a4630', { n: 8, capA: false }); tube(c, s2, s3, 0.27, 0.16, '#4e3c28', { n: 8, capB: true });
    for (const [a, b] of [[0.12, 0.25], [-0.1, 0.3]]) tube(c, add3(s1, add3(mul3(rt, a), mul3(fw, -0.05))), add3(add3(s1, add3(mul3(rt, a * 1.6), mul3(fw, 0.05))), mul3(dn, -b)), 0.022, 0.02, bone, { n: 5 }); }
  if (ENV.mode === 'night' && (o.glow ?? 1) > 0) for (const s of [-1, 1]) emis3b(c, HP(s * 0.055, 0.04, 0.14), 0.16 * (o.glow ?? 1), '220,235,255', 0.55, -0.2);
  // --- VFX on the rig ---
  if (wk != null && wW > 0.25) footDust(c, t, x, z, yaw, wk, o.wr || 6, { seed: 977, half: 0.2, k: 1.5, n: 7, a: 0.34, col: '70,72,88', ahead: 0.25 });
  if (o.smoke !== false) emit3(c, t, { seed: 4242, at: [x, y0 + 0.55, z], locked: true, shape: 'disc', r: 0.38, rate: 9, life: [1.6, 2.6], speed: [0.05, 0.16], dir: [0, 1, 0], spread: 0.7, acc: [0, 0.14, 0], drag: 0.6, wobble: 0.12, wfreq: 0.7, size: [[0, 0.16], [1, 0.55]], alpha: [[0, 0], [0.3, 0.5], [1, 0]], col: '12,12,18', kind: 'smoke', rot: [-0.4, 0.4], cull: 40 });
  if (ENV.mode === 'night' && (o.glow ?? 1) > 0) { const ep = HP(0, 0.04, 0.15); emit3(c, t, { seed: 515, at: ep, locked: true, rate: 3.5, life: [1.0, 1.7], speed: [0.05, 0.16], dir: [0, 1, 0], spread: 1.3, acc: [0, 0.06, 0], drag: 0.8, wobble: 0.05, size: [[0, 0.016], [1, 0.006]], alpha: [[0, 0], [0.15, 0.9], [1, 0]], col: '170,205,255', add: 1, kind: 'spark', cull: 35 });
    if (o.trail) trail3(c, tt => { const q2 = o.trail(tt); return q2 ? [q2[0] + (ep[0] - x), ep[1], q2[1] + (ep[2] - z)] : null; }, t, 0.55, 0.05, '190,220,255', 0.55); }
  return { hL, hR, head: hc, fw, rt }; }
function skullDecal(pass, glow = 1) { if (pass === 'emis') { ctx.fillStyle = '#f2f7ff'; ctx.shadowColor = 'rgba(200,225,255,1)'; ctx.shadowBlur = 10; for (const x of [30, 70]) { ctx.beginPath(); ctx.arc(x, 43, 4.5 * glow, 0, 7); ctx.fill(); } ctx.shadowBlur = 0; return; }
  const g = ctx.createRadialGradient(50, 45, 10, 50, 50, 70); g.addColorStop(0, '#c4bcac'); g.addColorStop(1, '#6e665a'); ctx.fillStyle = g; ctx.fillRect(0, 0, 100, 100);
  ctx.fillStyle = '#0a0806'; for (const x of [30, 70]) { ctx.beginPath(); ctx.ellipse(x, 43, 14, 12, x < 50 ? 0.25 : -0.25, 0, 7); ctx.fill(); } // sockets
  ctx.fillStyle = 'rgba(30,20,15,0.6)'; ctx.beginPath(); ctx.moveTo(50, 52); ctx.lineTo(44, 66); ctx.lineTo(56, 66); ctx.fill(); // nose cavity
  ctx.fillStyle = 'rgba(40,30,25,0.45)'; ctx.fillRect(10, 58, 14, 26); ctx.fillRect(76, 58, 14, 26); // hollow cheeks
  ctx.fillStyle = '#1a120e'; ctx.fillRect(28, 76, 44, 12); ctx.fillStyle = '#d8ceb4'; for (let i = 0; i < 7; i++) { ctx.fillRect(30 + i * 6, 76, 4, 5); ctx.fillRect(30 + i * 6, 83, 4, 5); }
  ctx.strokeStyle = 'rgba(30,20,15,0.5)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(62, 8); ctx.lineTo(58, 22); ctx.lineTo(64, 30); ctx.moveTo(20, 20); ctx.lineTo(26, 30); ctx.stroke(); }

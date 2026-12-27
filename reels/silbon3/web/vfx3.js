// VFX + animation layer, modelled on the Roblox VFX / Animation workflows:
//   ParticleEmitter (Rate, Lifetime, Speed, SpreadAngle, Acceleration, Drag, Size/Transparency sequences,
//   LightEmission, LockedToPart, Emit() bursts, flipbook smoke, distance culling), Beam, Trail,
//   Animator-style track blending (fade weights), Idle/Action priorities, LookAt IK with joint limits,
//   and footstep "markers" that fire one-shot bursts.
// Everything is a pure function of time t, so parallel frame workers render identical particles.

const SPR = {};
function sprite(kind, col, fr = 0) { const key = kind + '|' + col + '|' + fr; if (SPR[key]) return SPR[key]; const S = 64, cv = document.createElement('canvas'); cv.width = cv.height = S; const g = cv.getContext('2d');
  if (kind === 'smoke') { const R = rng(97 + fr * 31); for (let i = 0; i < 10; i++) { const x = 32 + (R() - 0.5) * 24, y = 32 + (R() - 0.5) * 24, r = 9 + R() * 14, gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, `rgba(${col},0.32)`); gr.addColorStop(1, `rgba(${col},0)`); g.fillStyle = gr; g.fillRect(0, 0, S, S); } }
  else { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32), h = kind === 'spark' ? [[0, 1], [0.2, 0.85], [0.45, 0.18], [1, 0]] : [[0, 1], [0.4, 0.42], [1, 0]]; for (const [o, a] of h) gr.addColorStop(o, `rgba(${col},${a})`); g.fillStyle = gr; g.fillRect(0, 0, S, S); }
  return SPR[key] = cv; }
// NumberSequence / ColorSequence lookup: number or [[u, v], ...]
const seqAt = (s, u) => { if (typeof s === 'number') return s; for (let i = 1; i < s.length; i++) if (u <= s[i][0]) { const [a, va] = s[i - 1], [b, vb] = s[i]; return va + (vb - va) * (u - a) / Math.max(1e-6, b - a); } return s[s.length - 1][1]; };
const hashR = (a, b) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
const VFXQ = { scale: 1 };   // quality knob (emitter rate multiplier)

// ParticleEmitter
// cfg: seed, at: [x,y,z] | fn(time) (emitter position; with locked=true particles follow it, else they stay where spawned)
//      shape: 'point'|'box'|'sphere'|'disc'|fn(R)->offset, ext: [ex,ey,ez] (box half sizes) / r (sphere, disc radius)
//      rate (per s), t0/t1 (Enabled window), bursts: [[time, count], ...] (Emit), life: [min,max]
//      speed: [min,max], dir: [x,y,z], spread (rad, cone half angle), acc: [x,y,z], drag, wobble (m), wfreq
//      size: seq (m, radius), alpha: seq, col: 'r,g,b', add: 1 = LightEmission (additive), kind: 'soft'|'spark'|'smoke'
//      squash: 0..1 (flatten, like ParticleEmitter.Squash), rot: [min,max] rad/s RotSpeed (smoke), streak: s (VelocityParallel streak length in seconds), cull: max distance, bias
function emit3(c, t, cfg) { const at0 = typeof cfg.at === 'function' ? cfg.at(t) : cfg.at; const dE = depth(c, at0); if (cfg.cull && Math.hypot(at0[0] - c.x, at0[2] - c.z) > cfg.cull) return; if (dE < -6) return;
  const L0 = cfg.life[0], L1 = cfg.life[1] ?? cfg.life[0], seed = cfg.seed || 1, list = [];
  const spawn = (ts, id) => { const R = k => hashR(seed * 13.37 + id * 1.618, k), life = L0 + (L1 - L0) * R(1), age = t - ts; if (age >= 0 && age <= life) list.push([ts, age, life, R]); };
  if (cfg.rate) { const rate = cfg.rate * VFXQ.scale, a = Math.max(cfg.t0 ?? -1e9, t - L1), b = Math.min(cfg.t1 ?? 1e9, t), dt = 1 / rate; for (let n = Math.ceil(a / dt); n * dt <= b; n++) spawn(n * dt, n); }
  if (cfg.bursts) cfg.bursts.forEach(([bt, cnt], j) => { for (let i = 0; i < cnt; i++) spawn(bt, 100003 + j * 997 + i); });
  const dir = norm3(cfg.dir || [0, 1, 0]), ax = Math.abs(dir[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0], e1 = norm3(cross3(dir, ax)), e2 = cross3(dir, e1), acc = cfg.acc || [0, 0, 0], dr = cfg.drag || 0;
  for (const [ts, age, life, R] of list) { const base = typeof cfg.at === 'function' ? (cfg.locked ? at0 : cfg.at(ts)) : cfg.at;
    let off = [0, 0, 0]; const sh = cfg.shape || 'point';
    if (typeof sh === 'function') off = sh(R); else if (sh === 'box') { const e = cfg.ext; off = [(R(2) * 2 - 1) * e[0], (R(3) * 2 - 1) * e[1], (R(4) * 2 - 1) * e[2]]; }
    else if (sh === 'sphere') { const th = R(2) * 6.2832, ph = Math.acos(R(3) * 2 - 1), rr = cfg.r * Math.cbrt(R(4)); off = [Math.sin(ph) * Math.cos(th) * rr, Math.cos(ph) * rr, Math.sin(ph) * Math.sin(th) * rr]; }
    else if (sh === 'disc') { const th = R(2) * 6.2832, rr = cfg.r * Math.sqrt(R(4)); off = [Math.cos(th) * rr, 0, Math.sin(th) * rr]; }
    const sa = (cfg.spread || 0) * Math.sqrt(R(5)), sb = R(6) * 6.2832, vd = add3(mul3(dir, Math.cos(sa)), add3(mul3(e1, Math.sin(sa) * Math.cos(sb)), mul3(e2, Math.sin(sa) * Math.sin(sb))));
    const sp = cfg.speed ? cfg.speed[0] + (cfg.speed[1] - cfg.speed[0]) * R(7) : 0, v0 = mul3(vd, sp);
    const f = dr > 0 ? (1 - Math.exp(-dr * age)) / dr : age, g = dr > 0 ? (age - f) / dr : 0.5 * age * age;
    let p = add3(add3(base, off), add3(mul3(v0, f), mul3(acc, g)));
    if (cfg.wobble) { const w = cfg.wobble, q = cfg.wfreq || 1; p = add3(p, [Math.sin(age * 1.7 * q + R(8) * 6.3) * w, Math.sin(age * 1.3 * q + R(9) * 6.3) * w * 0.6, Math.cos(age * 1.5 * q + R(10) * 6.3) * w]); }
    const u = age / life, d = depth(c, p); if (d < 0.25) continue; const fogA = 1 - (typeof fogK2 === 'function' ? fogK2(d) : 0);
    const a = seqAt(cfg.alpha ?? [[0, 0], [0.15, 1], [0.8, 1], [1, 0]], u) * fogA, s = seqAt(cfg.size ?? 0.05, u); if (a < 0.004) continue;
    const vel = cfg.streak ? add3(mul3(v0, dr > 0 ? Math.exp(-dr * age) : 1), mul3(acc, dr > 0 ? (1 - Math.exp(-dr * age)) / dr : age)) : null;
    const rot = cfg.rot ? (R(11) * 6.2832 + (cfg.rot[0] + (cfg.rot[1] - cfg.rot[0]) * R(12)) * age) : 0, fr = cfg.kind === 'smoke' ? Math.floor(R(13) * 4 + age * (cfg.fps || 2)) % 4 : 0;
    dlAdd(d + (cfg.bias || 0), () => { const q = P(c, p); if (!q) return; const px = s * c.f / q[2]; if (px < 0.35 || q[0] < -px || q[0] > W + px || q[1] < -px || q[1] > H + px) return;
      ctx.save(); ctx.globalCompositeOperation = cfg.add ? 'lighter' : 'source-over'; ctx.globalAlpha = Math.min(1, a);
      if (vel) { const q2 = P(c, sub3(p, mul3(vel, cfg.streak))); if (q2) { ctx.strokeStyle = `rgba(${cfg.col},1)`; ctx.lineCap = 'round'; ctx.lineWidth = Math.max(1, px * 0.9); ctx.beginPath(); ctx.moveTo(q2[0], q2[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); } }
      const img = sprite(cfg.kind || 'soft', cfg.col, fr); ctx.translate(q[0], q[1]); if (rot) ctx.rotate(rot); if (cfg.squash) ctx.scale(1, 1 - cfg.squash); ctx.drawImage(img, -px, -px, px * 2, px * 2); ctx.restore(); }); } }

// Beam: camera-facing ribbon between two world points (width w0 -> w1), additive, with scrolling "texture" (TextureSpeed)
function beam3(c, a, b, w0, w1, col, alpha, opt = {}) { const N = opt.segs || 8, pts = [], dv = sub3(b, a); for (let i = 0; i <= N; i++) { const s = i / N, p = add3(a, mul3(dv, s)), view = norm3(sub3([c.x, c.y, c.z], p)), side = norm3(cross3(dv, view)), w = lerp(w0, w1, s) / 2; pts.push([add3(p, mul3(side, w)), add3(p, mul3(side, -w)), s, p]); }
  const dm = depth(c, mul3(add3(a, b), 0.5)); if (dm < 0.3) return;
  dlAdd(dm + (opt.bias || 0), () => { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < N; i++) { const [l0, r0, s0, m0] = pts[i], [l1, r1, s1] = pts[i + 1], A = P(c, l0), B = P(c, r0), C = P(c, r1), D = P(c, l1); if (!A || !B || !C || !D) continue;
      const tex = opt.t != null ? 0.65 + 0.35 * Math.sin((s0 * (opt.rep || 3) - opt.t * (opt.speed || 0.3)) * 6.2832) : 1, fa = 1 - (typeof fogK2 === 'function' ? fogK2(depth(c, m0)) : 0);
      const env = Math.sin(Math.PI * Math.min(1, (s0 + s1) / 2 * (opt.fadeIn || 1))) ** 0.5 * (opt.tail ? 1 - (s0 + s1) / 2 * 0.8 : 1);
      ctx.fillStyle = `rgba(${col},${(alpha * tex * env * fa).toFixed(4)})`; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.lineTo(C[0], C[1]); ctx.lineTo(D[0], D[1]); ctx.closePath(); ctx.fill(); } ctx.restore(); }); }

// Trail: ribbon swept behind a moving point; pathFn(time) -> world pos, sampled back over `len` seconds (Lifetime), tapering width + transparency
function trail3(c, pathFn, t, len, width, col, alpha, n = 14, bias = -0.3) { const pts = []; for (let i = 0; i <= n; i++) { const tt = t - len * i / n, p = pathFn(tt); if (p) pts.push([p, i / n]); } if (pts.length < 2) return; const d0 = depth(c, pts[0][0]); if (d0 < 0.3) return;
  dlAdd(d0 + bias, () => { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round'; for (let i = 0; i + 1 < pts.length; i++) { const A = P(c, pts[i][0]), B = P(c, pts[i + 1][0]); if (!A || !B) continue; const u = pts[i][1], w = width * c.f / A[2] * (1 - u * 0.85);
      ctx.strokeStyle = `rgba(${col},${(alpha * (1 - u) ** 1.5).toFixed(4)})`; ctx.lineWidth = Math.max(0.6, w); ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.stroke(); } ctx.restore(); }); }

// ---------- animation helpers (Animator-style) ----------
// track weight with fadeTime in/out (track:Play(fade) ... track:Stop(fade)) instead of hard cuts
const trackW = (t, t0, t1 = 1e9, fin = 0.25, fout = 0.25) => ease(seg(t, t0, t0 + fin)) * (1 - ease(seg(t, t1, t1 + fout)));
// blend two arm poses / numbers by weight
const mixA = (a, b, w) => [lerp(a[0], b[0], w), lerp(a[1], b[1], w)];
// LookAt IK: head yaw towards a world target relative to body yaw, clamped like a neck joint limit, weighted
function lookYaw(x, z, yaw, tgt, lim = 1.1, w = 1) { const a = Math.atan2(tgt[0] - x, tgt[2] - z); let d = a - yaw; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return clamp(d, -lim, lim) * w; }
// footstep markers: one-shot dust bursts at each foot plant of a walk cycle (walk phase w, phase rate wr rad/s)
function footDust(c, t, x, z, yaw, w, wr, opt = {}) { if (w == null) return; const fw = rotY([0, 0, 1], yaw), rt = rotY([1, 0, 0], yaw), life = opt.life || 0.9, half = opt.half ?? 0.18, n0 = Math.floor((w - Math.PI / 2) / Math.PI);
  for (let n = n0; n > n0 - 3; n--) { const wp = Math.PI / 2 + n * Math.PI, age = (w - wp) / wr; if (age < 0 || age > life) continue; const side = (n & 1) ? 1 : -1, pos = add3([x, 0.04, z], add3(mul3(rt, side * half), mul3(fw, (opt.ahead ?? 0.12))));
    emit3(c, t, { seed: 701 + n * 7 + (opt.seed || 0), at: pos, bursts: [[t - age, opt.n || 5]], life: [life * 0.7, life], speed: [0.25, 0.6], dir: [0, 0.35, 0], spread: 1.45, drag: 3.2, acc: [0, 0.05, 0], size: [[0, 0.04 * (opt.k || 1)], [1, 0.16 * (opt.k || 1)]], alpha: [[0, 0], [0.12, opt.a || 0.28], [1, 0]], col: opt.col || '140,125,105', kind: 'smoke', rot: [-1, 1] }); } }

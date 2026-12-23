const SC = [], SFX = []; function S(t0, fn) { SC.push({ t0, fn }); } const CH = [];
S(0, t => { const c = lookCam(PL - 26, 9, 14, PL - 8, 0.6, -1, 1400, H * 0.5); const ex = [];
  xtra(c, t, [[0, PL - 14, 2]], ARG(MESSI22), [PL, 0], ex); xtra(c, t, [[0, PL - 12, -1]], FRA(MBAPPE), [PL, 0], ex); xtra(c, t, [[0, PL - 10, 3]], ARG(DIMA22), [PL, 0], ex);
  xtra(c, t, [[0, PL - 11, 5]], FRA(KOLO), [PL-20, 0], ex); keeper(c, t, { x: PL - 0.6, set: [[0, 0]], look: EMI() }, ex); lusF(c, t, {}, ex); });
S(1, t => { const c = orbitCam(t, 0, 0, 60, 18, -1.2, 0.1, 1100, 4); lusF(c, t, {}); });
S(2, t => { redBG(t); wcTrophy(W / 2 - 300, H - 90, 2.2, 1, 0.8); wcTrophy(W / 2 + 400, H - 200, 1.0, 1); });
const DUR = 3;
SC.sort((a, b) => a.t0 - b.t0);
function renderAt(t) { ctx.setTransform(1, 0, 0, 1, 0, 0); let i = SC.length - 1; while (i > 0 && SC[i].t0 > t) i--; SC[i].fn(t); }

// cinematic thumbnail: lake + mountains at sunset, the woman on the pier
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
(async () => { const br = await chromium.launch(); const pg = await br.newPage({ viewport: { width: 1080, height: 1920 } });
  pg.on('pageerror', e => console.error('PAGEERR', e.message));
  await pg.goto('file://' + path.resolve(__dirname, 'web/m.html')); await pg.evaluate(async () => { await document.fonts.load('40px Anton'); await new Promise(r => setTimeout(r, 300)); });
  const V = JSON.parse(process.argv[2] || '{}');
  const url = await pg.evaluate(V => { const t = 30.5; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H); dlReset(); CUR = sEmpty; CURT = t; setTOD(V.tod ?? 0.6);
    const c = C3(V.pos || [-0.6, 1.0, 19.6], V.tg || [-3.4, 4.2, 60], V.f || 1000); lastCam = c;
    const wl = c => world3(c, t, { wind: 0.4, clear: (x, z) => x > -5 && x < 1.5 && z < 24, people: c => { pier3(c); kuchi3(c, HEROP[0] + 0.1, V.wz ?? 26.6, t, { eyes: 'calm', y: PIER.y }); } });
    renderWater(c, t, wl, { amp: 0.0012 }); wl(c);
    godRays(c, 0.6); bloom(0.55); grade(0.85, 0.24); snap(); ctx.save(); ctx.globalCompositeOperation = 'copy'; ctx.filter = 'contrast(1.18) saturate(1.3)'; ctx.drawImage(FXC, 0, 0); ctx.restore();
    // letterbox-ish vignette
    const v = ctx.createRadialGradient(540, 960, 420, 540, 960, 1200); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.55)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
    const g = ctx.createLinearGradient(0, 0, 0, 700); g.addColorStop(0, 'rgba(0,0,0,0.55)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 700);
    // minimal text
    T('AM I PRETTY?', 540, 330, 150, '#e8141c', { f: 'Anton', w: 400, glow: 'rgba(220,20,20,0.55)' });
    T('NIGHTMARE #2 · JAPAN', 540, 450, 44, '#f2ede0', { f: 'Anton', w: 400, track: 8, a: 0.9 });
    grain(t); return document.getElementById('c').toDataURL('image/jpeg', 0.95); }, V);
  fs.writeFileSync(path.resolve(__dirname, 'thumb/thumb.jpg'), Buffer.from(url.split(',')[1], 'base64')); await br.close(); })();

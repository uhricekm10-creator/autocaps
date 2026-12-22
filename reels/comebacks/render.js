// usage: node render.js stills 1,2.5,...   |  node render.js frames <worker> <nworkers> <fps> <dur>
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
(async () => {
  const [mode, a, b, c, d] = process.argv.slice(2);
  const br = await chromium.launch(); const pg = await br.newPage({ viewport: { width: 1920, height: 1080 } });
  pg.on('pageerror', e => console.error('PAGEERR', e.message)); pg.on('console', m => { if (m.type() === 'error') console.error('CONSOLE', m.text()); });
  await pg.goto('file://' + path.resolve(__dirname, process.env.PAGE||'web/index.html'));
  await pg.evaluate(() => document.fonts.ready); await pg.evaluate(() => Promise.all(Object.values(PHI).map(i => i.decode())));
  await pg.evaluate(async () => { await document.fonts.load('900 40px Inter'); await document.fonts.load('italic 900 40px Inter'); await document.fonts.load('800 40px "JetBrains Mono"'); });
  const grab = async t => Buffer.from((await pg.evaluate(t => { renderAt(t); return document.getElementById('c').toDataURL('image/jpeg', 0.93); }, t)).split(',')[1], 'base64');
  if (mode === 'stills') { fs.mkdirSync('stills', { recursive: true }); for (const t of a.split(',')) fs.writeFileSync(`stills/s_${t}.jpg`, await grab(+t)); }
  else { const w = +a, n = +b, fps = +c, N = Math.round(+d * fps); fs.mkdirSync('frames', { recursive: true });
    const F0 = Math.round((+process.env.FROM || 0) * fps), F1 = process.env.TO ? Math.round(+process.env.TO * fps) : N; for (let i = w; i < N; i += n) if (i >= F0 && i < F1) fs.writeFileSync(`frames/f_${String(i).padStart(5, '0')}.jpg`, await grab(i / fps)); }
  await br.close();
})();

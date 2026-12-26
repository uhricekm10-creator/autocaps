const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
(async () => { const [mode, a, b, c, d] = process.argv.slice(2);
  const br = await chromium.launch(); const pg = await br.newPage({ viewport: { width: 1080, height: 1920 } });
  pg.on('pageerror', e => console.error('PAGEERR', e.message));
  await pg.goto(`file://${path.resolve(__dirname, 'web/' + process.env.P + '.html')}`); await pg.evaluate(async () => { await document.fonts.load('40px Anton'); await new Promise(r => setTimeout(r, 300)); });
  const grab = async t => Buffer.from((await pg.evaluate(t => { renderAt(t); return document.getElementById('c').toDataURL('image/jpeg', 0.93); }, t)).split(',')[1], 'base64');
  if (mode === 'stills') { fs.mkdirSync('stills', { recursive: true }); for (const t of a.split(',')) fs.writeFileSync(`stills/${process.env.P}_${t}.jpg`, await grab(+t)); }
  else { const w = +a, n = +b, fps = +c, N = Math.round(+d * fps); fs.mkdirSync('frames_'+process.env.P, { recursive: true }); for (let i = w; i < N; i += n) fs.writeFileSync(`frames_${process.env.P}/f_${String(i).padStart(5, '0')}.jpg`, await grab(i / fps)); }
  await br.close(); })();

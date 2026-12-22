const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
(async () => { const br = await chromium.launch(); const pg = await br.newPage({ viewport: { width: 1920, height: 1080 } });
  pg.on('pageerror', e => console.error('ERR', e.message));
  await pg.goto('file://' + path.resolve(__dirname, 'web/index.html')); await pg.evaluate(() => Promise.all(Object.values(PHI).map(i => i.decode())));
  await pg.evaluate(async () => { await document.fonts.load('italic 900 40px Inter'); await document.fonts.load('900 40px Inter'); });
  const cr = {}; for (const [k, f] of [['LIV', 'photos/crest_LIV.png'], ['BAR', 'photos/crest_BAR.png']]) cr[k] = 'data:image/' + (f.endsWith('png') ? 'png' : 'jpeg') + ';base64,' + fs.readFileSync(path.resolve(__dirname, f)).toString('base64');
  await pg.evaluate(async cr => { window.CREST = {}; for (const k in cr) { const i = new Image(); i.src = cr[k]; await i.decode(); CREST[k] = i; } }, cr);
  for (const k of (process.argv[2] || 'A,B,C,D').split(',')) {
    const d = await pg.evaluate(k => { renderThumb(THUMBS[k]); const c2 = document.createElement('canvas'); c2.width = 1280; c2.height = 720; c2.getContext('2d').drawImage(document.getElementById('c'), 0, 0, 1280, 720); return c2.toDataURL('image/jpeg', 0.93); }, k);
    fs.writeFileSync(`thumb_${k}.jpg`, Buffer.from(d.split(',')[1], 'base64')); }
  await br.close(); })();

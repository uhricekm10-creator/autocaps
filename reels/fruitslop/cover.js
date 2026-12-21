const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
(async () => { const br = await chromium.launch(); const pg = await br.newPage({ viewport: { width: 1080, height: 1920 } });
  pg.on('pageerror', e => console.error('ERR', e.message));
  await pg.goto('file://' + path.resolve(__dirname, 'web/cover.html')); await pg.evaluate(async () => { await document.fonts.load('italic 900 40px Inter'); await document.fonts.load('900 40px Inter'); });
  const d = await pg.evaluate(() => { renderCover(); return document.getElementById('c').toDataURL('image/jpeg', 0.95); });
  fs.writeFileSync('thumb.jpg', Buffer.from(d.split(',')[1], 'base64')); await br.close(); })();

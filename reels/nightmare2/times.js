const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
(async () => { const br = await chromium.launch(); for (const p of ['m']) { const pg = await br.newPage(); await pg.goto('file://' + path.resolve(__dirname, 'web/' + p + '.html'));
  const o = await pg.evaluate(p => JSON.stringify(M), p); fs.writeFileSync('audio/times_' + p + '.json', o); console.log(p, o); } await br.close(); })();

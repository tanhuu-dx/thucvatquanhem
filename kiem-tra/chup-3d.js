// Chụp cảnh 3D. Chạy: node kiem-tra/chup-3d.js <cảnh> [rộng]x[cao] ['{"nang":0}' ...]  hoặc thêm "chot:<mã>" để bay tới một chốt
const { chromium } = require('playwright'), path = require('path'), fs = require('fs');
const may = require('./may-chu.js');
(async () => {
  const [canh, co = '1366x768', ...tt] = process.argv.slice(2), [w, h] = co.split('x').map(Number);
  const m = await may(), b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), ra = path.join(__dirname, 'anh-tam'); fs.mkdirSync(ra, { recursive: true });
  const t = await b.newPage({ viewport: { width: w, height: h }, reducedMotion: 'reduce', serviceWorkers: 'block' });
  t.on('console', x => ['error', 'warning'].includes(x.type()) && !/GPU stall|GL Driver|Service Worker|404/.test(x.text()) && console.log(x.type(), x.text())); t.on('pageerror', e => console.log('LỖI', e.stack));
  await t.goto(`${m.url}?kiem#/kham-pha/${canh}`); await t.waitForFunction(() => document.querySelector('.khong3d') || (window.__may && document.querySelector('.cho3d')?.hidden), null, { timeout: 40000 }); if (await t.locator('.khong3d').count()) { console.log('KHÔNG DỰNG ĐƯỢC', canh); process.exit(1); };
  for (const [i, x] of (tt.length ? tt : ['{}']).entries()) {
    const [c, g] = x.split('@');
    if (c.startsWith('chot:')) { await t.locator('.chip', { hasText: '' }).nth(+c.slice(5)).click(); await t.waitForTimeout(700); }
    else if (c.startsWith('lam:')) { const [, ten, giay, tt2 = '{}'] = c.split('|')[0].split(':').concat(c.split('|')[1] ?? []); await t.evaluate(([ten, giay, o]) => { __may.chup(JSON.parse(o), 0.1); __may.lam(ten); __may.chup({}, +giay); }, [ten, giay, tt2]); }
    else await t.evaluate(([s, g]) => { const o = JSON.parse(s); __may.chup(o, 3, g ? JSON.parse(g) : undefined); }, [c, g]);
    const p = `${ra}/3d-${canh}-${w}-${i}.jpg`; await t.screenshot({ path: p, quality: 82 }); console.log(p);
  }
  await b.close(); m.dong();
})();

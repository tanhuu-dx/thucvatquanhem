// Chụp ảnh 3D cho cây trong sổ tay. Chạy: node cong-cu/chup-cay.js [mã cây ...]   Ra tranh/cay/<mã>.webp (cả rễ) và <mã>-vuon.webp (trên mặt đất).
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const may = require('../kiem-tra/may-chu.js'), goc = path.resolve(__dirname, '..');
(async () => {
  const chon = process.argv.slice(2), ds = fs.readdirSync(path.join(goc, 'noi-dung/cay')).map(f => f.slice(0, -5)).filter(x => !chon.length || chon.includes(x)), m = await may();
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  await Promise.all([0, 1, 2, 3].map(async () => { const t = await b.newPage(); t.on('pageerror', e => console.log('LỖI', e.message)); await t.goto(m.url + 'manifest.json');
    while (ds.length) { const id = ds.shift();
      const a = await t.evaluate(async ({ url, id }) => (await import(`${url}cong-cu/may-anh.js`)).chupCay(id), { url: m.url, id }).catch(e => console.log('LỖI', id, e.message.split('\n')[0])); if (a) ['', '-vuon'].forEach((x, i) => fs.writeFileSync(path.join(goc, `tranh/cay/${id}${x}.webp`), Buffer.from(a[i].split(',')[1], 'base64'))); } }));
  await b.close(); m.dong();
})();

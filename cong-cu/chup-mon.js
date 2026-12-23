// Tạo hình nhỏ tranh/mon/<mã>.webp: chụp từ hình 3D trong mon-3d.js.
// Chạy: node cong-cu/chup-mon.js [mã ...]   Bỏ trống là làm hết.
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const may = require('../kiem-tra/may-chu.js'), goc = path.resolve(__dirname, '..');
(async () => {
  const chon = process.argv.slice(2), m = await may(), b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const mo = async () => { const t = await b.newPage(); await t.goto(m.url + 'manifest.json'); return t; };
  const dau = await mo(), ds = (await dau.evaluate(async u => Object.keys((await import(u + 'cong-cu/mon-3d.js')).MON), m.url)).filter(x => !chon.length || chon.includes(x));
  fs.mkdirSync(path.join(goc, 'tranh/mon'), { recursive: true });
  await Promise.all([dau, ...await Promise.all([mo(), mo(), mo()])].map(async t => {
    while (ds.length) {
      const id = ds.shift(), a = await t.evaluate(async ({ u, id }) => (await import(u + 'cong-cu/may-anh.js')).chupMon(id), { u: m.url, id }).catch(e => console.log('LỖI', id, e.message.split('\n').slice(0, 2).join(' ')));
      if (a) fs.writeFileSync(path.join(goc, `tranh/mon/${id}.webp`), Buffer.from(a.split(',')[1], 'base64'));
    }
  }));
  await b.close(); m.dong();
})();

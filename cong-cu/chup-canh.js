// Chụp tranh mở đầu các trạm, chân dung nhân vật, chậu đậu và nơi sống từ cảnh 3D. Chạy: node cong-cu/chup-canh.js [mã trạm ...]   Bỏ trống là chụp hết. Ra tranh/canh/<mã>.webp hoặc tranh/<mã>.webp.
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const may = require('../kiem-tra/may-chu.js'), goc = path.resolve(__dirname, '..'), LUONG = 4;
(async () => {
  const m = await may(), b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const mo = async () => { const t = await b.newPage(); t.on('pageerror', e => console.log('LỖI', e.message)); await t.goto(m.url + 'manifest.json'); return t; };
  const t0 = await mo(), het = await t0.evaluate(async u => { const { CANH, RIENG } = await import(u + 'cong-cu/canh-3d-2.js'); return [...Object.entries(CANH).map(([id, c]) => [id, c.co]), ...Object.keys(RIENG).map(id => [id, null, 1])]; }, m.url), chon = process.argv.slice(2), ds = het.filter(([id]) => !chon.length || chon.includes(id)); await t0.close();
  await Promise.all(Array.from({ length: LUONG }, async () => { const t = await mo(); while (ds.length) { const [id, co, rieng] = ds.shift(), a = await t.evaluate(async ({ u, id, co, rieng }) => { const x = await import(u + 'cong-cu/may-anh.js'); return rieng ? x.chupRieng(id) : x.chupCanh(id, ...(co ?? [])); }, { u: m.url, id, co, rieng }).catch(e => console.log('LỖI', id, e.message.split('\n').slice(0, 2).join(' '))); if (a) { const f = path.join(goc, rieng || id === 'vuon' ? `tranh/${id}.webp` : `tranh/canh/${id}.webp`); fs.writeFileSync(f, Buffer.from(a.split(',')[1], 'base64')); console.log(id, Math.round(fs.statSync(f).size / 1024), 'KB'); } } }));
  await b.close(); m.dong();
})();

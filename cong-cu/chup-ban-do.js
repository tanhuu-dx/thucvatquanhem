// Chụp khu vườn lớn ở trang chủ: tranh/ban-do-ngang.webp, tranh/ban-do-doc.webp, và ghi chỗ từng vùng vào noi-dung/ban-do-cho.json. Chạy: node cong-cu/chup-ban-do.js [ngang|doc]
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const may = require('../kiem-tra/may-chu.js'), goc = path.resolve(__dirname, '..'), tepCho = path.join(goc, 'noi-dung/ban-do-cho.json');
(async () => {
  const m = await may(), b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), cho = fs.existsSync(tepCho) ? JSON.parse(fs.readFileSync(tepCho)) : {};
  await Promise.all((process.argv.length > 2 ? process.argv.slice(2) : ['ngang', 'doc']).map(async kieu => {
    const t = await b.newPage(); t.on('pageerror', e => console.log('LỖI', e.message)); await t.goto(m.url + 'manifest.json');
    const x = await t.evaluate(async ({ u, kieu }) => (await import(u + 'cong-cu/ban-do-3d.js')).chupBanDo(kieu), { u: m.url, kieu }), f = path.join(goc, `tranh/ban-do-${kieu}.webp`);
    fs.writeFileSync(f, Buffer.from(x.anh.split(',')[1], 'base64')); cho[kieu] = { cho: x.cho, duong: x.duong }; console.log(kieu, Math.round(fs.statSync(f).size / 1024), 'KB', JSON.stringify(x.cho));
  }));
  fs.writeFileSync(tepCho, JSON.stringify(cho)); await b.close(); m.dong();
})();

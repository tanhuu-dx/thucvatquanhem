// Chụp lại ảnh từ các cảnh 3D: ảnh bìa mỗi chủ đề khám phá và bảy tranh vùng trên bản đồ.
// Chạy: node cong-cu/chup-tranh.js [mã cảnh hoặc vung-<số> ...]   Bỏ trống là chụp hết. Cần Playwright.
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const may = require('../kiem-tra/may-chu.js'), goc = path.resolve(__dirname, '..');
const BIA = { 'mot-cay': { noi: 0 }, 'phong-la': { phong: 0.105 }, 'phong-hoa': { phong: 0.03 }, 'phong-than': { phong: 0.31 }, 'phong-qua': { phong: 0.23 }, 'phong-moc': { phong: 0.36 }, 'phong-re': { phong: 0.09 }, cay: { dong: 0 }, la: { nang: 0.95, nuoc: 1 }, 'te-bao': { nuoc: 1 }, 'luc-lap': { mau: 0 }, 'than-go': { tuoi: 0.65 }, re: { nuoc: 1, long: 1 }, hoa: { tg: 0.36 }, 'vong-doi': { cay: 1, tg: 0.8 }, 'xuong-rong': { nuoc: 1, dem: 0 }, 'cay-doc': {}, 'nap-am': { mua: 0 }, 'trinh-nu': { toi: 0 }, 'hat-di': { cach: 0, gio: 0.7 } };
(async () => {
  const chon = process.argv.slice(2), muon = x => !chon.length || chon.includes(x), m = await may();
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const viec = [...Object.keys(BIA).filter(muon).map(c => ({ canh: c, w: c === 'cay' ? 1280 : 640, h: c === 'cay' ? 720 : 440, ra: `tranh/kham-pha/${c}.webp` })), ...[1, 2, 3, 4, 5, 6, 7].filter(i => muon(`vung-${i}`)).map(i => ({ vung: i, w: 800, h: 450, ra: `tranh/vung-${i}.webp` }))];
  const lam = async v => {
    const t = await b.newPage({ viewport: { width: v.w, height: v.h }, deviceScaleFactor: 1.5, reducedMotion: 'reduce', serviceWorkers: 'block' }); t.on('pageerror', e => console.log('LỖI', v.ra, e.message));
    await t.goto(m.url + 'manifest.json'); await t.setContent('<div id="s" style="position:fixed;inset:0"></div>');
    const url = await t.evaluate(async ({ v, tt, goc }) => {
      const { dungMay } = await import(`${goc}js/khong-gian/may-dung.js`), s = document.getElementById('s'); let d = { diem: [], s: {}, tinh: true }, mo, nen;
      if (v.vung) { const x = await import(`${goc}cong-cu/vung-3d.js`); mo = x.canhVung(v.vung); nen = x.VUNG[v.vung].nen; } else { d = { ...(await (await fetch(`${goc}noi-dung/kham-pha/${v.canh}.json`)).json()), s: tt, tinh: true }; nen = d.nen; mo = (await import(`${goc}js/khong-gian/canh/${v.canh}.js`)).default; }
      const may = dungMay(s, mo, { tt: d, khiChon() {} }); await new Promise(r => setTimeout(r, 200)); may.chup(tt, 3); if (v.canh === 'hat-di') { may.lam('tha'); may.chup(tt, 2.6, { nhin: [-2.6, 0.5, 0], huong: [0.12, 0.2, 1], r: 2.9 }); } const vai = s.querySelector('canvas'), c = document.createElement('canvas'); c.width = v.w; c.height = v.h; const g = c.getContext('2d');
      const n = g.createRadialGradient(v.w / 2, v.h * 0.38, 0, v.w / 2, v.h * 0.38, v.w * 0.72); n.addColorStop(0, nen[0]); n.addColorStop(1, nen[1]); g.fillStyle = n; g.fillRect(0, 0, v.w, v.h); g.drawImage(vai, 0, 0, v.w, v.h); return c.toDataURL('image/webp', 0.86);
    }, { v, tt: BIA[v.canh] ?? {}, goc: m.url });
    fs.writeFileSync(path.join(goc, v.ra), Buffer.from(url.split(',')[1], 'base64')); console.log(v.ra, Math.round(fs.statSync(path.join(goc, v.ra)).size / 1024), 'KB'); await t.close();
  };
  await Promise.all([0, 1, 2, 3].map(async () => { while (viec.length) await lam(viec.shift()); })); await b.close(); m.dong();
})();

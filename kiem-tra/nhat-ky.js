// Chạy: node kiem-tra/nhat-ky.js  (nhật ký cây thật: thêm cây, ghi hai ngày, nhập sai, tải lại trang, chữ lạ không chạy thành mã)
const { chromium } = require('playwright'), path = require('path');
const may = require('./may-chu.js');
(async () => {
  const m = await may(), b = await chromium.launch(); let loi = 0; const bao = (...x) => { loi++; console.log(...x); };
  for (const [w, h] of [[360, 640], [1366, 768]]) {
    const t = may.nhip(await (await b.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce' })).newPage()); t.on('pageerror', e => bao(w, e.message)); t.on('console', c => c.type() === 'error' && bao(w, c.text()));
    const chup = x => t.screenshot({ path: path.join(__dirname, `anh-tam/nhat-ky-${x}-${w}.jpg`), type: 'jpeg', fullPage: true }), thay = async (x, ten) => { if (!await t.locator(`text=${x}`).count()) bao(w, 'thiếu', ten ?? x); };
    await t.clock.install({ time: new Date('2026-03-01T09:00:00') }); await t.goto(`${m.url}#/nhat-ky`); await t.waitForSelector('#ten-cay'); await chup('trong');
    await t.click('button:has-text("Thêm cây")'); await thay('Em đặt tên cho cây trước');
    await t.fill('#ten-cay', '<img src=x onerror=alert(1)>Đậu'); await t.click('button:has-text("Thêm cây")'); if (await t.locator('.cay-that h2 img').count()) bao(w, 'chữ bé gõ chạy thành mã');
    const o = t.locator('.cay-that .o-so'); await o.nth(0).fill('abc'); await t.click('text=Lưu lại'); await thay('chỉ ghi số');
    await o.nth(0).fill('2,5'); await t.click('[aria-label^="Thêm, Có mấy"]'); await t.click('[aria-label^="Thêm, Có mấy"]'); await t.click('button:has-text("Có sâu")'); await thay('gọi người lớn'); await chup('ghi'); await t.click('text=Lưu lại'); await thay('cao 2,5 cm, 2 lá, có sâu', 'dòng ghi đầu');
    await t.clock.setFixedTime(new Date('2026-03-04T09:00:00')); await t.reload(); await t.waitForSelector('.cay-that'); await t.click('.ghi-moi summary'); await o.nth(0).fill('7'); await o.nth(1).fill('4'); await t.fill('[id$=-loi]', 'Lá non có lông'); await t.click('text=Lưu lại'); await thay('Cây cao thêm 4,5 cm');
    if (await t.locator('.cac-lan li').count() !== 2) bao(w, 'thiếu lần ghi'); await t.reload(); await t.waitForSelector('.hinh-lon svg'); await chup('hai-lan');
    if (await t.evaluate(() => document.documentElement.scrollWidth > innerWidth)) bao(w, 'tràn ngang');
    await t.click('.ghi-moi summary'); for (const n of await t.locator('main button:visible, main a:visible, main summary:visible, main input:visible').all()) { const k = await n.boundingBox(); if (k && (k.height < 47 || k.width < 47)) bao(w, 'nút nhỏ', await n.textContent(), Math.round(k.width), Math.round(k.height)); }
    t.on('dialog', d => d.accept()); await t.click('text=Bỏ cây này'); if (await t.locator('.cay-that').count()) bao(w, 'không bỏ được cây');
    await t.evaluate(() => { const d = JSON.parse(localStorage.getItem('cay-quanh-em')); d.nhatKy = [null, { ten: 5 }, { ma: 1, ten: 'Lạ', ghi: [null, { ngay: '<b>', cao: 1 }, { ngay: '2026-01-02', cao: '<svg>', la: 3, thay: 'x' }] }]; localStorage.setItem('cay-quanh-em', JSON.stringify(d)); }); await t.reload(); await t.waitForSelector('.cay-that'); if (await t.locator('.cac-lan li').count() !== 1) bao(w, 'mã hỏng chưa được lọc');
    await t.goto(`${m.url}#/vuon`); await t.click('text=Mở nhật ký cây'); await t.waitForSelector('.nhat-ky');
  }
  await b.close(); console.log('Số lỗi:', loi); process.exit(loi ? 1 : 0);
})();

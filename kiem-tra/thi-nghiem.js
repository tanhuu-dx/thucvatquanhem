// Chạy: node kiem-tra/thi-nghiem.js   (góc Thí nghiệm ở nhà và trò Thật hay đùa, ở cỡ điện thoại và máy tính; ảnh ở kiem-tra/anh-tam)
const { chromium } = require('playwright'), may = require('./may-chu.js'), path = require('path'), fs = require('fs');
const goc = path.resolve(__dirname, '..'), doc = p => JSON.parse(fs.readFileSync(path.join(goc, 'noi-dung', p), 'utf8')), tn = doc('thi-nghiem.json'), td = doc('that-dua.json');
(async () => {
  const m = await may(), b = await chromium.launch(); let loi = 0; const can = (d, c) => { if (!d) { loi++; console.log('LỖI:', c); } };
  fs.mkdirSync(path.join(__dirname, 'anh-tam'), { recursive: true });
  for (const [w, h] of [[360, 660], [390, 664], [1366, 768]]) {
    const t = await b.newPage({ viewport: { width: w, height: h }, hasTouch: w < 500 }); t.on('pageerror', e => can(0, `${w}: ${e.message}`)); t.on('requestfailed', r => can(0, `${w}: không tải được ${r.url()}`)); t.on('response', r => r.status() >= 400 && can(0, `${w}: ${r.status()} ${r.url()}`));
    const bam = async x => { await t.waitForTimeout(430); await (typeof x === 'string' ? t.locator(x) : x).first().click(); }; // trang bỏ qua cú chạm đúp dưới 400 ms
    const chup = async ten => { await t.waitForTimeout(120); await t.screenshot({ path: path.join(__dirname, `anh-tam/tn-${ten}-${w}.jpg`), type: 'jpeg', quality: 70 }); };
    const kho = async ten => { const r = await t.evaluate(() => ({ ngang: document.documentElement.scrollWidth - innerWidth, be: [...document.querySelectorAll('#man-hinh a.nut, #man-hinh button')].filter(x => x.offsetParent && x.getBoundingClientRect().height < 47.5).map(x => x.textContent.slice(0, 30)), hong: [...document.images].filter(i => i.complete && !i.naturalWidth).map(i => i.src) })); can(r.ngang <= 0, `${w} ${ten}: tràn ngang ${r.ngang}px`); can(!r.be.length, `${w} ${ten}: nút nhỏ ${r.be}`); can(!r.hong.length, `${w} ${ten}: hỏng ảnh ${r.hong}`); };
    const mo = async u => { await t.goto(`${m.url}#/${u}`); await t.reload(); await t.waitForSelector('#man-hinh h1'); await t.waitForTimeout(250); };
    const trongMan = async (sel, ten) => can(await t.locator(sel).evaluateAll((ds) => ds.every(x => x.getBoundingClientRect().bottom <= innerHeight + 1)), `${w} ${ten}: phải cuộn mới thấy nút`);
    await mo(''); can(await t.locator('.ds-moi a[href^="#/that-dua/"]').count() === 1 && await t.locator('.ds-moi a[href="#/thi-nghiem"]').count() === 1, `${w}: trang chủ thiếu lối vào`); await t.locator('.ds-moi').scrollIntoViewIfNeeded(); await chup('trang-chu'); await kho('trang chủ');
    await mo('thi-nghiem'); can(await t.locator('.ds-tn a').count() === tn.bai.length, 'thiếu bài'); await chup('ds'); await kho('danh sách');
    for (const x of tn.bai) {
      await mo(`thi-nghiem/${x.id}`); await chup(`${x.id}-1`); await kho(x.id); await trongMan('.khung-chuyen + .hang .nut', x.id);
      await t.locator('.khung-chuyen + .hang button', { hasText: x.chon[(x.dung + 1) % x.chon.length] }).first().click(); await bam('text=Xem trước kết quả');
      for (let i = 2; i < x.moc.length; i++) await bam('text=Xem tiếp'); await chup(`${x.id}-2`); await bam('text=Vì sao thế?'); await chup(`${x.id}-3`); await bam('text=Em đã làm xong'); await kho(`${x.id} xong`);
    }
    await mo('thi-nghiem'); can(await t.locator('.ds-tn .nhan').count() === tn.bai.length, `${w}: không nhớ bài đã làm`);
    await mo('that-dua');
    for (const [i, c] of td.cau.entries()) { can((await t.locator('.cau-chuyen').textContent()).includes(c.cau), `${w}: sai thứ tự câu ${i}`); if (i < 9) await chup(`dua-${i}`); if (!i) { await trongMan('.nut-that', 'thật đùa'); await kho('thật đùa'); }
      await bam(i % 2 ? '.nut-that' : '.nut-dua'); if (i === 5) await chup('dua-giai'); if (i + 1 < td.cau.length) await bam('text=Chuyện khác'); }
    can(await t.locator('text=Em đã gỡ hết').count() === 1, `${w}: chưa kết`); await t.close();
  }
  await b.close(); m.dong(); console.log('Số lỗi:', loi); process.exit(loi ? 1 : 0);
})();

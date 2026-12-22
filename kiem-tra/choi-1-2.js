// Chơi trọn trạm 1.2 ở 3 cỡ màn hình: node kiem-tra/choi-1-2.js
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const may = require('./may-chu.js');
(async () => {
  const m = await may(), ra = path.join(__dirname, 'anh-tam'); fs.mkdirSync(ra, { recursive: true });
  const b = await chromium.launch(); let loi = 0; const bao = (...x) => { loi++; console.log(...x); };
  const choi = async ([w, h, muc]) => {
    const t = await b.newPage({ viewport: { width: w, height: h }, hasTouch: w < 1000 });
    t.setDefaultTimeout(9000); may.nhip(t);
    t.on('console', c => c.type() === 'error' && bao(w, 'console:', c.text())); t.on('pageerror', e => bao(w, e.message));
    t.on('request', r => r.url().startsWith(m.url) || r.url().startsWith('data:') || bao('ra ngoài', r.url()));
    const chup = async ten => {
      const tran = await t.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (tran > 0) bao(w, ten, 'tràn', tran);
      const nho = await t.evaluate(() => [...document.querySelectorAll('#man-hinh button:not([disabled]),#man-hinh a.nut')].filter(e => e.offsetParent && (e.offsetHeight < 47 || e.offsetWidth < 47)).map(e => `${e.className}|${e.textContent}|${e.offsetWidth}x${e.offsetHeight}`)); if (nho.length) bao(w, ten, 'nút nhỏ', nho.join('; '));
      await t.screenshot({ path: `${ra}/1-2-${ten}-${w}.jpg`, quality: 80 });
    };
    const bam = s => t.locator(s).first().click();
    await t.addInitScript(x => { if (!localStorage.getItem('cay-quanh-em')) localStorage.setItem('cay-quanh-em', JSON.stringify({ v: 1, muc: x, tieng: true, tram: {}, the: [], vuon: [] })); }, muc);
    await t.goto(m.url + '#/tram/1-2'); await t.waitForSelector('.canh-tram'); await t.evaluate(() => document.fonts.ready); await t.waitForTimeout(500);
    await chup('1-to-mo'); await bam('.nut.chinh'); await t.waitForSelector('.o-chon'); await t.waitForTimeout(450); await chup('2-doan'); await bam('.o-chon');
    await t.waitForSelector('.san-cay'); await t.waitForTimeout(450);
    const lap = async (v, d) => { await bam(`[data-vat=${v}]`); await bam(`[data-dich=${d}]`); };
    const keo = async (v, d) => { const p = async s => { const o = await t.locator(s).boundingBox(); return [o.x + o.width / 2, o.y + o.height / 2]; }; const a = await p(`[data-vat=${v}]`), c = await p(`[data-dich=${d}]`); await t.mouse.move(...a); await t.mouse.down(); await t.mouse.move(...c, { steps: 6 }); await t.mouse.up(); };
    await chup('3a-kham-pha');
    await keo('la', 'canh'); await t.waitForTimeout(500); await chup('3b-lap-sai');
    await lap('la', 'la'); if (!/rơi/.test(await t.textContent('.kham-pha .loi-thoai'))) bao(w, 'lá không rơi khi thiếu thân');
    await t.waitForTimeout(2300); await keo('re', 'dat'); await lap('than', 'than'); await lap('la', 'la'); await lap('hoa', 'canh'); await lap('qua', 'canh');
    await t.waitForTimeout(1900); await chup('3c-lap-xong');
    for (let i = 0; i < 5; i++) await t.locator('.duoi-cay .mon').nth(i).click();
    await t.waitForTimeout(400); await chup('3d-hoi-viec'); await bam('.sang-gio');
    await t.locator('.nut-gio button').nth(1).click(); await t.waitForTimeout(1500); await chup('3e-cay-do'); await t.waitForTimeout(600);
    await t.locator('.nut-gio button').nth(0).click(); await t.waitForSelector('.cho-tiep .nut'); await t.waitForTimeout(200); await chup('3f-xong');
    await bam('.cho-tiep .nut'); await t.waitForSelector('.ngan'); await t.waitForTimeout(450); await bam('.ngan summary'); await chup('4-vo-le');
    await t.locator('.ngan summary').nth(1).click(); await t.locator('.ngan').nth(1).scrollIntoViewIfNeeded(); await chup('4b-dao-sau');
    await t.locator('.nhip > p .nut.chinh').click(); await t.waitForSelector('.tro-choi .mon'); await t.waitForTimeout(450);
    const de = await t.evaluate(async x => { const d = await (await fetch('noi-dung/tram/1-2.json')).json(); return (x === 'be' ? d.choi.deBe : d.choi.deLon).mon; }, muc);
    await bam('.tro-choi .mon'); await t.locator(`.gio:not([data-dich=${de[0].gio[0]}])`).first().click(); await t.waitForTimeout(450); await chup('5-choi-sai');
    for (const x of de) { await t.locator('.tro-choi .mon', { hasText: x.ten }).focus(); await t.keyboard.press('Enter'); await t.locator(`.gio[data-dich=${x.gio[0]}]`).focus(); await t.keyboard.press('Enter'); }
    await t.waitForSelector('.cho-tiep .nut'); await chup('5b-choi-xong'); await bam('.cho-tiep .nut'); await t.waitForSelector('.an-toan'); await t.waitForTimeout(450); await chup('6-ngoai-doi');
    await bam('.nut.chinh'); await t.waitForSelector('.the-qua'); await t.waitForTimeout(900); await chup('7-qua');
    if (await t.locator('.sao.sang').count() !== 3) bao(w, 'chưa đủ 3 sao');
    await bam('.nut.chinh'); await t.waitForSelector('.cay-vuon'); await t.waitForTimeout(500);
    await t.locator('.cay-vuon').focus(); await t.keyboard.press('ArrowRight'); await chup('8-vuon');
    await t.goto(m.url + '#/so-tay'); await t.waitForSelector('.the-cay'); await t.waitForTimeout(400); await chup('9-so-tay');
    await t.reload(); await t.waitForSelector('.the-cay'); await t.close();
  };
  await Promise.all([[360, 640, 'be'], [768, 1024, 'be'], [1366, 768, 'lon']].map(c => choi(c).catch(e => bao(c[0], e.message.slice(0, 500)))));
  await b.close(); m.dong(); console.log('Số lỗi:', loi); process.exit(loi ? 1 : 0);
})();

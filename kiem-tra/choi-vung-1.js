// Chơi trọn trạm 1.1, 1.3, 1.4, 1.5 ở 3 cỡ màn hình, rồi lễ mừng: node kiem-tra/choi-vung-1.js
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const may = require('./may-chu.js');
const goc = path.resolve(__dirname, '..'), docTram = id => JSON.parse(fs.readFileSync(`${goc}/noi-dung/tram/${id}.json`));
const luu = muc => ({ v: 1, muc, tieng: true, tram: { '1-2': { khamPha: true, choi: true } }, the: [], vuon: [] });

// Cách chơi từng hoạt động và trò chơi
const KHAM = {
  async '1-1-di-dao'(t, c, chup) {
    for (const [i, k] of c.cay.entries()) {
      await t.locator('.cay-suong').nth(i).click();
      if (i === 0) { await chup('3b-soi'); await t.locator('.buoc-ta button').nth((k.lon + 1) % 3).click(); }
      await t.locator('.buoc-ta button').nth(k.lon).click(); if (i === 3) await chup('3c-hoi'); await t.locator('.buoc-ta button').nth(k.hoi.dung).click();
    }
  },
  async '1-3-mon-qua'(t, c, chup) {
    for (const m of c.xep.mon) for (const g of m.gio) { await t.locator('.kham-pha .mon', { hasText: m.ten }).click(); await t.click(`.gio[data-dich=${g}]`); }
    await t.click('.kham-pha .nut.chinh');
    for (const [i, v] of c.nhoGiup.viec.entries()) {
      const sai = c.xep.mon.find(m => !v.duoc[m.id]), dung = c.xep.mon.find(m => v.duoc[m.id]);
      await t.locator('.kham-pha .mon', { hasText: sai.ten }).click(); if (!i) await chup('3b-nho-giup'); await t.locator('.kham-pha .mon', { hasText: dung.ten }).click(); if (!i) await chup('3c-giup-xong');
      if (i < c.nhoGiup.viec.length - 1) await t.click('.kham-pha .nut.chinh');
    }
  },
  async '1-4-cham-chau'(t, c, chup, bao) {
    const tuan = async f => { for (let i = 0; i < 7; i++) await t.locator('.nut-tuoi button').nth(1 + f(i)).click(); };
    await tuan(() => 0); if (await t.locator('.lich .heo').count() < 2) bao('không tưới mà cây không héo'); await chup('3b-kho');
    const mauLa = () => t.evaluate(() => getComputedStyle(document.querySelector('.than-chau path[fill^="#"]')).fill.match(/\d+/g).map(Number));
    await t.click('text=Chăm lại cách khác'); const xanh = await mauLa(); if (xanh[1] < 120 || xanh[0] > xanh[1]) bao('lá khỏe không xanh', xanh);
    await tuan(() => 2); const vang = await mauLa(); if (vang[0] < 170) bao('lá úng không vàng', vang); if (await t.locator('.lich .ung').count() < 3) bao('tưới thừa mà cây không úng'); await chup('3c-ung');
    await t.click('text=Chăm lại cách khác');
    for (let i = 0; i < 7; i++) { await t.click('text=Sờ đất'); const kho = /khô/.test(await t.textContent('.kham-pha .loi-thoai')); await t.locator('.nut-tuoi button').nth(kho || i % 1 === 0 && [0, 1, 2, 4, 5].includes(i) ? 2 : 1).click(); }
    if (await t.locator('.lich .khoe').count() !== 7) bao('tưới vừa đủ mà cây vẫn ốm'); await chup('3d-khoe');
  },
  async '1-5-dung-lai'(t, c, chup) {
    for (let i = 0; i < c.gap.length; i++) {
      if (i % 2) { await t.click('text=Đưa tay lại gần'); await t.waitForTimeout(650); if (i === 3) await chup('3b-gan'); await t.click('text=Đưa tay lại gần'); await t.waitForTimeout(100); if (i === 3) await chup('3c-cham'); await t.click('text=Gọi ông tới'); }
      else await t.click('text=Dừng lại, hỏi ông');
      if (i < c.gap.length - 1) await t.click('text=Đi tiếp trên lối');
    }
  },
};
const CHOI = {
  async 'doan-cay'(t, d, chup) {
    for (const [i, x] of d.do.entries()) {
      const ten = id => d.cay.find(c => c.id === id).ten, sai = d.cay.find(c => c.id !== x.dap).ten;
      await t.locator('.tro-choi .mon', { hasText: sai }).click(); if (!i) await chup('5b-sai'); await t.locator('.tro-choi .mon', { hasText: ten(x.dap) }).click(); if (i < d.do.length - 1) await t.click('text=Câu đố nữa');
    }
  },
  async 'lat-the'(t, d, chup) {
    const c = await t.locator('.la-bai').evaluateAll(l => l.map(x => x.dataset.cap)); const khac = c.findIndex(x => x !== c[0]);
    await t.locator('.la-bai').nth(0).click(); await t.locator('.la-bai').nth(khac).click(); await t.waitForTimeout(350); await chup('5b-sai'); await t.waitForTimeout(1100);
    for (let i = 0; i < d.cap.length; i++) for (const [k, x] of c.entries()) if (x === String(i)) await t.locator('.la-bai').nth(k).click();
  },
  async 'sap-thu-tu'(t, d, chup) {
    await t.locator('.tro-choi .mon', { hasText: d.buoc.at(-1).ten }).click(); await t.locator('.o-buoc').nth(0).click(); await t.waitForTimeout(450); await chup('5b-sai');
    for (const [i, b] of d.buoc.entries()) { await t.locator('.tro-choi .mon', { hasText: b.ten }).click(); await t.locator('.o-buoc').nth(i).click(); }
  },
  async 'tinh-huong'(t, d, chup) {
    for (const [i, x] of d.canh.entries()) { for (const [k, c] of x.chon.entries()) if (!c.tot) await t.locator('.tro-choi .o-chon').nth(k).click(); if (!i) await chup('5b-sai'); await t.locator('.tro-choi .o-chon').nth(x.chon.findIndex(c => c.tot)).click(); if (i < d.canh.length - 1) await t.click('text=Chuyện tiếp theo'); }
  },
};
(async () => {
  const m = await may(), ra = path.join(__dirname, 'anh-tam'); fs.mkdirSync(ra, { recursive: true });
  const b = await chromium.launch(); let loi = 0;
  const choi = async ([w, h, muc]) => {
    const t = await b.newPage({ viewport: { width: w, height: h } }); t.setDefaultTimeout(7000);
    let id = ''; const bao = (...x) => { loi++; console.log(w, id, ...x); };
    t.on('console', c => c.type() === 'error' && bao('console:', c.text())); t.on('pageerror', e => bao(e.message));
    t.on('request', r => r.url().startsWith(m.url) || r.url().startsWith('data:') || bao('ra ngoài', r.url()));
    const chup = async ten => {
      await t.waitForTimeout(420);
      const tran = await t.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (tran > 0) bao(ten, 'tràn', tran);
      const nho = await t.evaluate(() => [...document.querySelectorAll('#man-hinh button:not([disabled]),#man-hinh a.nut')].filter(e => e.offsetParent && (e.offsetHeight < 47 || e.offsetWidth < 47)).map(e => `${e.className}|${e.textContent}|${e.offsetWidth}x${e.offsetHeight}`)); if (nho.length) bao(ten, 'nút nhỏ', nho.join('; '));
      await t.screenshot({ path: `${ra}/${id}-${ten}-${w}.jpg`, quality: 80 });
    };
    await t.addInitScript(x => { if (!localStorage.getItem('cay-quanh-em')) localStorage.setItem('cay-quanh-em', JSON.stringify(x)); }, luu(muc));
    for (id of ['1-1', '1-3', '1-4', '1-5']) try {
      const d = docTram(id);
      await t.goto(`${m.url}#/tram/${id}`); await t.waitForSelector(`.canh-tram[src*="${id}"]`); await t.evaluate(() => document.fonts.ready); await chup('1-to-mo');
      await t.click('.nhip .nut.chinh'); await t.locator('.o-chon').first().click(); await t.waitForSelector('.kham-pha > *'); await chup('3a-kham-pha');
      await KHAM[d.khamPha.module](t, d.khamPha.thamSo, chup, bao);
      await t.waitForSelector('.cho-tiep .nut'); await chup('3z-xong'); await t.click('.cho-tiep .nut'); await t.waitForSelector('.nhin-lai'); await chup('4-vo-le');
      await t.click('.nhip > p .nut.chinh'); await t.waitForSelector('.tro-choi > *'); await chup('5a-choi');
      await CHOI[d.choi.loai](t, { ...d.choi, ...(muc === 'be' ? d.choi.deBe : d.choi.deLon) }, chup);
      await t.click('.cho-tiep .nut'); await t.click('text=Em làm rồi'); await t.waitForSelector('.the-qua'); await chup('7-qua');
    } catch (e) { bao(e.message.slice(0, 400)); await chup('LOI'); }
    id = 'vung-1';
    for (const [d, s] of [['mung/1', '.giay-khen'], ['vuon', '.cay-vuon'], ['so-tay', '.the-cay'], ['vung/1', '.tram']]) { await t.goto(`${m.url}#/${d}`); await t.waitForSelector(s).catch(() => bao('thiếu', d)); if (d === 'mung/1') await t.fill('#ten-be', 'Nguyễn Khuê').catch(() => {}); await chup(d.replace('/', '-')); }
    await t.close();
  };
  await Promise.all([[360, 640, 'be'], [768, 1024, 'be'], [1366, 768, 'lon']].map(choi));
  await b.close(); m.dong(); console.log('Số lỗi:', loi); process.exit(loi ? 1 : 0);
})();

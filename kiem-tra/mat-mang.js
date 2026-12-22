// Chạy: node kiem-tra/mat-mang.js  (dung lượng lần mở đầu; tắt mạng rồi vẫn mở được trang và mọi trạm; huy hiệu)
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const may = require('./may-chu.js');
(async () => {
  const m = await may(), b = await chromium.launch(), nc = await b.newContext({ viewport: { width: 360, height: 640 } }); let loi = 0; const bao = (...x) => { loi++; console.log(...x); };
  const dau = await (await b.newContext({ serviceWorkers: 'block' })).newPage(); const ds = []; dau.on('response', r => ds.push(r));
  await dau.goto(m.url); await dau.waitForLoadState('networkidle'); const byte = (await Promise.all(ds.map(r => r.body().catch(() => '')))).reduce((a, x) => a + x.length, 0); console.log('Lần mở đầu:', Math.round(byte / 1024), 'KB'); if (byte > 1.5e6) bao('quá 1,5 MB');
  const t = await nc.newPage(); t.on('pageerror', e => bao(e.message)); await t.goto(m.url); await t.evaluate(() => navigator.serviceWorker.ready); await t.reload(); await t.waitForSelector('.ban-do');
  const co = await t.evaluate(async () => { const ds = await (await fetch('danh-sach-tep.json')).json(), k = await caches.open((await caches.keys())[0]); const c = await Promise.all(ds.map(x => k.match(x))); return ds.filter((_, i) => !c[i]); }); if (co.length) bao('chưa lưu', co.length, co.slice(0, 3));
  m.dong(); await nc.setOffline(true); await t.reload(); await t.waitForSelector('.ban-do').catch(() => bao('mất mạng không mở được bản đồ'));
  const vung = JSON.parse(fs.readFileSync(path.join(__dirname, '../noi-dung/ban-do.json'))).vung;
  for (const v of vung) for (const x of v.tram) { await t.goto(`${m.url}#/tram/${x.id}`); await t.waitForSelector(`.canh-tram[src*="${x.id}"]`, { timeout: 4000 }).catch(() => bao('mất mạng', x.id)); await t.click('.nhip .nut.chinh'); await t.locator('.o-chon').first().click(); await t.waitForSelector('.kham-pha > *', { timeout: 4000 }).catch(() => bao('mất mạng, khám phá', x.id)); }
  await t.goto(`${m.url}#/so-tay`); await t.click('.the.ngan summary'); if (!await t.locator('.ds-huy .co', { hasText: 'Nhà tiên đoán' }).count()) bao('thiếu huy hiệu đoán'); await t.screenshot({ path: path.join(__dirname, 'anh-tam/huy-hieu-360.jpg'), fullPage: true });
  await t.goto(`${m.url}#/vuon`); await t.click('text=Hôm nay em đã chăm cây thật'); await t.screenshot({ path: path.join(__dirname, 'anh-tam/cham-cay-360.jpg'), fullPage: true });
  await b.close(); console.log('Số lỗi:', loi); process.exit(loi ? 1 : 0);
})();

// Chơi trọn các trạm của một vùng ở 3 cỡ màn hình, rồi lễ mừng: node kiem-tra/choi-vung.js <vùng> [trạm...]
// (trạm 1.2 có bài riêng: choi-1-2.js). NGANG=1 để chơi ở cỡ điện thoại xoay ngang
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const may = require('./may-chu.js');
const goc = path.resolve(__dirname, '..'), docTram = id => JSON.parse(fs.readFileSync(`${goc}/noi-dung/tram/${id}.json`));
const VUNG = process.argv[2] || '1';
const TRAM = process.argv.length > 3 ? process.argv.slice(3) : JSON.parse(fs.readFileSync(`${goc}/noi-dung/ban-do.json`)).vung.find(v => String(v.id) === VUNG).tram.filter(t => t.sanSang && t.id !== '1-2').map(t => t.id);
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
    const mauLa = () => t.evaluate(() => document.querySelector('.than-chau path[fill^="#"]').getAttribute('fill').match(/[0-9a-f]{2}/g).map(x => parseInt(x, 16)));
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
  async '2-1-dua-ve-nha'(t, c, chup, bao) {
    const dat = async (k, d) => { await t.click(`.khay [data-vat=${k.id}]`); await t.click(`[data-dich=${d}]`); };
    for (const [i, k] of c.cay.entries()) { if (Object.keys(k.sai).length !== 5) bao('thiếu lời sai', k.id); await dat(k, Object.keys(k.sai)[i % 5]); await t.waitForTimeout(i ? 100 : 1200); if (!i) await chup('3b-nham-nha'); await dat(k, k.nha); }
    await t.waitForTimeout(2700); await chup('3c-du-nha'); await dat(c.cay[1], 'doi'); await t.waitForTimeout(1200); await chup('3d-doi-nha');
  },
  async '2-2-ong-khi'(t, c, chup) {
    for (const [i, k] of c.cuong.entries()) { await t.locator('.ca-hang button', { hasText: k.ten }).click(); await t.click('text=Cắt ngang >> nth=0'); await t.click('.nut-gio button:has-text("Thổi hơi vào")'); await t.waitForTimeout(700); if (i < 2) await chup(`3b-${k.id}`); }
    await t.click(`text=${c.nutAo}`); await t.waitForTimeout(600); await chup('3c-ao'); for (const v of ['1', '2', '3']) await t.fill('.thanh-keo input', v); await chup('3d-ngap');
  },
  async '2-3-nang-lau'(t, c, chup, bao) {
    await t.fill('.thanh-keo input', '7'); await chup('3b-ngay-7'); await t.fill('.thanh-keo input', '14'); await chup('3c-ngay-14'); await t.click(`text=${c.nutCat}`); await chup('3d-cat-la'); await t.click(`text=${c.nutGhep}`);
    const ghep = async ds => { for (const x of ds) await t.locator('.phan-ghep button', { hasText: x }).click(); await t.click('.nut-gio .chinh'); await t.waitForTimeout(2300); };
    await ghep(['To và mỏng', 'Không có áo', 'Ngắn']); await chup('3e-heo'); if (await t.locator('.cho-tiep .nut').count()) bao('cây yếu mà vẫn sống');
    await ghep(['Dày', 'Lớp sáp', 'Lan rộng']); await chup('3f-tuoi');
  },
  async '2-4-may-thoi-gian'(t, c, chup) {
    for (let i = 1; i < c.doi.length; i++) { await t.fill('.thanh-keo input', String(i)); if (i > 1) await chup(`3b-doi-${i}`); }
    await t.click(`text=${c.nutCuu}`); const nhan = x => t.locator('.viec-cuu', { hasText: x }).click(), sau = () => t.click('.nut-gio .chinh');
    for (const x of ['phượng', 'Trồng đước', 'tường']) await nhan(x); await sau(); await chup('3c-sai'); await nhan('phượng'); await nhan('tường'); await nhan('Mở bờ'); await nhan('Dọn rác'); await sau(); await t.waitForTimeout(900); await chup('3d-rung-ve');
  },
  async '2-5-tham-hiem'(t, c, chup) {
    await timHet(t, c.tim, chup); await t.click(`text=${c.nutGhi}`); await chup('3c-phieu');
    for (const d of c.ghi.dong) { const s = d.chon.find(x => x.sai), o = x => t.locator('.nut-gio button', { hasText: x.chu }).click(); await o(s); await o(d.chon.find(x => !x.sai)); }
  },
  async '3-1-dao-re'(t, c, chup) {
    for (const [i, k] of c.cay.entries()) {
      if (!i) await chup('3a2-dat'); for (let n = 0; n < 4; n++) await t.locator('.mang-dat').nth(n).click(); await t.waitForTimeout(500); if (i !== 1) await chup(`3b-${k.id}`);
      const o = x => t.locator('.nut-gio button', { hasText: c.kieu.find(x).chu }).click(); await o(x => x.id !== k.kieu); await o(x => x.id === k.kieu); await t.click('.nut-gio .chinh');
    }
    for (const v of ['1', '2', '3', '4']) { await t.fill('.thanh-keo input', v); if (v === '2') { await t.waitForTimeout(700); await chup('3c-gio'); } }
  },
  async '3-2-hoa-mau'(t, c, chup) {
    await t.locator('.nut-gio button').nth(1).click(); await t.fill('.thanh-keo input', '6'); await chup('3b-leo'); await t.fill('.thanh-keo input', '24'); await chup('3c-doi-mau'); await t.click(`text=${c.nutCheDoi}`);
    await t.locator('.nut-gio button').nth(0).click(); await chup('3d-doan'); await t.locator('.nut-gio button').nth(1).click(); await t.fill('.thanh-keo input', '24'); await chup('3e-hai-mau');
  },
  async '3-3-xep-la'(t, c, chup) {
    for (const [i, k] of c.cach.entries()) {
      await t.locator('.nut-gio button', { hasText: k.ten }).click();
      for (const l of c.la) { await t.locator('.kham-pha button.mon', { hasText: l.ten }).click(); await t.click(`.gio[data-dich=${l[k.id]}]`); }
      if (i < 2) { await chup(`3b-${k.id}`); await t.click('.kham-pha .nut.chinh'); }
    }
  },
  async '3-4-bo-qua'(t, c, chup) {
    for (const [i, q] of c.qua.entries()) {
      await t.click('.nut-gio .chinh'); if (i === 1) await chup('3b-bo'); await t.click('.nut-gio .chinh'); const o = f => t.locator('.nut-gio button', { hasText: c.cach.find(f).chu }).click();
      await o(k => k.id !== q.cach); if (!i) { await t.waitForTimeout(700); await chup('3c-sai'); } await o(k => k.id === q.cach); await t.waitForTimeout(1100); await chup(`3d-${q.id}`); if (i < c.qua.length - 1) await t.click('.nut-gio .chinh');
    }
  },
  async '3-5-trong-nha'(t, c, chup) {
    await t.locator(`[data-tim="${c.tim.mon.length}"]`).click();
    for (const [i, m] of c.tim.mon.entries()) { await t.locator(`[data-tim="${i}"]`).click(); if (!i) await chup('3b-hoi'); for (const x of [m.chon.find(x => x.sai), m.chon.find(x => !x.sai)]) await t.locator('.truy-nguoc button').nth(m.chon.indexOf(x)).click(); }
  },
  async '4-1-hai-chau'(t, c, chup, bao) {
    const bo = y => t.locator('.yeu-to', { hasText: y.nut }).click(), chay = () => t.click(`text=${c.nutChay}`);
    await chay(); await bo(c.yeuTo[0]); await bo(c.yeuTo[1]); await chay(); await t.waitForTimeout(900); await chup('3b-hai-thu'); await bo(c.yeuTo[1]);
    for (const [i, y] of c.yeuTo.entries()) { await chay(); await t.waitForTimeout(900); await chup(`3c-${y.id}`); if (await t.locator('.ds-tim .co').count() !== i + 1) bao('sổ thí nghiệm sai', y.id); await bo(y); if (c.yeuTo[i + 1]) await bo(c.yeuTo[i + 1]); }
  },
  async '4-2-nha-bep'(t, c, chup) {
    const k = (id, n) => t.fill(`[data-nl=${id}]`, String(n));
    await k('nuoc', 2); await k('khi', 1); await chup('3b-thieu-nang'); await k('nang', 1); await t.click('.nut-gio .chinh');
    await k('nang', 3); await k('nuoc', 3); await k('khi', 3); await chup('3c-day'); await t.click('.nut-gio .chinh'); await k('nuoc', 3); await k('khi', 3); await chup('3d-dem'); await t.click('.nut-gio .chinh');
  },
  async '4-3-dong-khi'(t, c, chup) {
    const gio = h => t.fill('.thanh-keo input', String(h)), chot = () => t.click('text=Chốt giờ này');
    await gio(7); await chot(); await gio(12); await chup('3b-trua'); await chot(); await gio(22); await chup('3c-dem'); await chot(); await chot(); await t.click('text=Không có giờ nào');
  },
  async '4-4-bac-si'(t, c, chup, bao) {
    for (const [i, b] of c.benh.entries()) {
      if (!await t.locator('.tum .chinh').isDisabled()) bao('chưa khám đã cho chữa'); for (const x of c.cachKham) await t.locator('.tum button', { hasText: x.chu }).click(); await chup(`3b-${b.id}`); await t.click('.tum .chinh');
      for (const x of c.cachChua) if (x.id !== b.chua) { if (!b.sai[x.id]) bao('thiếu lời sai', b.id, x.id); await t.locator('.tum button', { hasText: x.chu }).click(); }
      if (!i) await chup('3c-chua'); await t.locator('.tum button', { hasText: c.cachChua.find(x => x.id === b.chua).chu }).click(); if (i < c.benh.length - 1) await t.click('.tum .chinh');
    }
  },
  async '4-5-dong-co'(t, c, chup) {
    const o = m => t.locator('.tum button', { hasText: new RegExp(`${m.ten}$`) }).click();
    await o(c.chuoi[3]); await chup('3b-sai'); for (const m of c.chuoi.slice(1)) await o(m); await chup('3c-chuoi'); await t.click('.tum .chinh');
    for (const m of c.chuoi) { await t.locator('.tum button', { hasText: `Cất ${m.ten.toLowerCase()} đi` }).click(); await t.waitForTimeout(3000); await chup(`3d-${m.id}`); }
  },
  async '5-1-soi-nam'(t, c, chup) {
    for (const i of c.boPhan.keys()) await t.locator('.cham-soi').nth(i).click(); await chup('3b-soi'); await t.click('.tum .chinh'); await chup('3c-hoi-toi'); await t.locator('.tum button').first().click(); await chup('3d-toi'); await t.click('.tum .chinh');
    await t.click('.cham-soi'); await t.waitForTimeout(900); await chup('3e-bao-tu'); await t.click('.tum .chinh'); for (const i of [0, 1, 2]) await t.locator('.o-noi-dap').nth(i).click(); for (const g of [1, 2, 3]) { await t.fill('.thanh-keo input', String(g)); await chup(`3f-${g}`); }
  },
  async '5-2-nam-la'(t, c, chup) {
    for (const i of [0, 1, 2]) { await t.locator('.tum button').nth(i % 2).click(); await chup(`3b-phieu-${i}`); await t.click('.tum .chinh'); } for (const x of c.chon) await t.locator('.tum button', { hasText: x.chu }).click(); await t.click('.tum .chinh');
    for (const [i, d] of c.loiDon.entries()) { const k = c.bangChung.findIndex(b => b.id === d.pha); await t.locator('.bang-chung').nth((k + 1) % 4).click(); if (!i) await chup('3c-sai'); await t.locator('.bang-chung').nth(k).click(); await chup(`3d-don-${i}`); if (i < c.loiDon.length - 1) await t.click('.tum .chinh'); }
  },
  async '5-3-lo-men'(t, c, chup, bao) {
    const cho = async ten => { await t.click('.kham-pha .nut.chinh'); await t.waitForTimeout(1500); await chup(ten); }, n = i => t.locator('.tum button', { hasText: c.nhiet[i].ten }).click();
    await cho('3b-lanh'); await n(1); await t.click('text=Có đường'); await cho('3c-doi'); await t.click('text=Không đường'); await cho('3d-am'); await n(2); if (await t.locator('.cho-tiep .nut').count()) bao('xong quá sớm'); await t.click('.kham-pha .nut.chinh'); await t.click(`text=${c.nutThuc}`); await t.waitForTimeout(1500); await chup('3e-thuc');
  },
  async '5-4-banh-moc'(t, c, chup) {
    for (const d of [3, 5, 8]) { await t.fill('.thanh-keo input', String(d)); await chup(`3b-ngay-${d}`); } await t.click(`text=${c.nutHoi}`);
    await t.click(`text=${c.chon[0].chu}`); await chup('3c-soi'); await t.click(`text=${c.chon[1].chu}`);
  },
  async '6-1-tach-hoa'(t, c, chup) {
    const n = x => t.locator('.tum button', { hasText: x }).click(); await n('Nhụy'); await chup('3b-sai');
    for (const [i, p] of c.phan.entries()) { await n(p.ten); await t.waitForTimeout(700); if (i !== 2) await chup(`3c-${p.id}`); } await n(c.nutHoi);
    for (const p of c.phan) { await n(`Bỏ ${p.ten.toLowerCase()}`); if (p.id === 'canh') { await t.waitForTimeout(600); await chup('3d-bo-canh'); } }
  },
  async '6-2-soi-hoa'(t, c, chup) {
    for (const [i, h] of c.hoa.entries()) { const k = c.loai.findIndex(l => l.id === h.loai); await t.locator('.tum button').nth((k + 1) % 3).click(); await chup(`3b-${i}`); await t.locator('.tum button').nth(k).click(); await t.click('.tum .chinh'); }
    for (const x of c.mua.chon) { await t.locator('.tum button', { hasText: x.chu }).click(); await chup(`3c-${x.anh}`); }
  },
  async '6-3-lai-ong'(t, c, chup, bao) {
    const o = i => t.locator('.bong-hoa').nth(i).click(); await o(3); await o(0); await o(1); await t.waitForTimeout(900); await chup('3b-khac'); await o(0); await o(2); if (await t.locator('.bong-hoa.dau').count() !== 1) bao('đếm hoa đào sai');
    await o(4); await o(3); await t.waitForTimeout(900); await chup('3c-bi'); await t.click('.tum .chinh'); for (const [i, x] of c.ngo.chon.entries()) { await t.locator('.tum button', { hasText: x.chu }).click(); await t.waitForTimeout(3600); await chup(`3d-ngo-${i}`); }
  },
  async '6-4-thanh-qua'(t, c, chup, bao) {
    const k = async v => { await t.fill('.thanh-keo input', String(v)); await t.waitForTimeout(1200); await chup(`3b-${v}`); };
    await k(7); if (await t.inputValue('.thanh-keo input') !== '3') bao('không dừng ở câu hỏi'); await k(1); await k(2); await k(3);
    for (const [i, q] of c.hoi.entries()) { for (const x of [...q.chon].sort((a, b) => !!a.tot - !!b.tot)) await t.locator('.tum button', { hasText: x.chu }).click(); if (!i) { await k(4); await k(5); } } await k(6); await k(7);
  },
  async '6-5-tach-hat'(t, c, chup) {
    await t.click('.tum .chinh'); await t.waitForTimeout(800); await chup('3b-vo'); await t.click('.tum .chinh'); await t.waitForTimeout(800); await chup('3c-mo'); for (const i of c.phan.keys()) await t.locator('.cham-soi').nth(i).click();
    await t.click('.tum .chinh'); await t.locator('.tum button', { hasText: 'Lá' }).click(); for (const d of [2, 4, 6, 8]) { await t.fill('.thanh-keo input', String(d)); await t.waitForTimeout(800); await chup(`3d-${d}`); }
  },
  async '6-6-trong-cay'(t, c, chup) {
    const keo = async ten => { for (const g of [1, 2, 3]) await t.fill('.thanh-keo input', String(g)); await chup(ten); }, hai = async (a, b) => { await t.locator('.o-mau').nth(a).click(); await t.locator('.o-mau').nth(b).click(); await t.click('.tum .chinh'); };
    await hai(0, 2); await keo('3b-deu-khong'); await t.click('.tum .chinh'); await hai(0, 1); await keo('3c-khac'); await t.click('.tum .chinh'); await chup('3d-khoai'); await t.locator('.o-mau').nth(0).click(); await keo('3e-khong'); await t.click('.tum .chinh'); await t.locator('.o-mau').nth(1).click(); await keo('3f-moc'); await t.click('.tum .chinh');
    await t.click('text=Không mọc được'); await chup('3g-khoai-lang'); await t.click('.tum .chinh'); await t.click('text=Mọc được'); await t.waitForTimeout(800); await chup('3h-la-bong');
  },
  async '7-1-lac-dat'(t, c, chup) {
    await t.click('.tum .chinh'); await t.locator('.tum button').nth(1).click(); for (const m of [1, 2, 3, 4]) { await t.fill('.thanh-keo input', String(m)); await chup(`3b-${m}`); }
    await t.click('.tum .chinh'); await chup('3c-bot'); await t.click('.tum .chinh'); for (const i of c.bay.keys()) await t.locator('.o-dat-soi').nth(i).click(); await chup('3d-soi');
  },
  async '7-2-mua-doi'(t, c, chup) {
    await t.locator('.tum button').nth(2).click(); await chup('3b-mua'); await t.click('.tum .chinh'); for (const x of c.cach) { await t.locator('.tum button', { hasText: x.ten }).click(); await chup(`3c-${x.id}`); }
  },
  async '7-3-cuu-dat'(t, c, chup, bao) {
    for (const tot of [false, true]) { for (const [i, m] of c.mua.entries()) { const x = m.chon.find(x => x.d > 0 === tot); await t.locator('.tum button', { hasText: x.chu }).click(); await chup(`3${tot ? 'c' : 'b'}-${i}`); await t.click('.tum .chinh'); } if (!tot) { if (await t.locator('.cho-tiep .nut').count()) bao('đất yếu mà vẫn xong'); await t.click('.tum .chinh'); } }
  },
  async '7-4-loi-hua'(t, c, chup, bao) {
    const n = x => t.locator('.viec-ap button', { hasText: x }).click(), tiep = () => t.click('.ban-ap .nut.chinh'); if (!await t.locator('.ban-ap .nut.chinh').isDisabled()) bao('chưa chọn đã cho tiếp');
    await n(c.mau[2].ten); for (const i of [0, 3, 5, 1]) await n(c.tranh[i].ten); await chup('3b-tranh'); await tiep(); await n(c.khau[1]); await t.fill('#khau-rieng', 'Lớp em yêu cây'); await chup('3c-khau'); await tiep(); for (const i of [0, 2, 4]) await n(c.hua[i]); await chup('3d-hua'); await tiep();
    await t.evaluate(() => { window.print = () => {}; }); await t.click('text=In áp phích'); await t.emulateMedia({ media: 'print' }); await t.screenshot({ path: path.join(__dirname, `anh-tam/7-4-in-${await t.evaluate(() => innerWidth)}.jpg`) }); await t.emulateMedia({ media: 'screen' }); await t.evaluate(() => dispatchEvent(new Event('afterprint')));
  },
  // Trạm mở rộng (đợt 5)
  async '1-6-do-cay'(t, c, chup) {
    const n = x => t.locator('.tum button', { hasText: x }).click();
    await n('Vừa bằng'); for (const [i, k] of c.cay.entries()) { for (let j = 0; j < k.que; j++) await n('Thêm một que'); if (i === 2) await chup('3b-cau'); await n('Vừa bằng'); }
    await n(c.nutOm); for (const [i, o] of c.om.entries()) { for (let j = 0; j < o.ban; j++) await n('Thêm một bạn'); await chup(`3c-om-${i}`); await t.click('.tum .chinh'); } await traLoi(t, c.hoi);
  },
  async '1-7-cha-la'(t, c, chup) {
    for (const [i, l] of c.la.entries()) {
      const o = await t.locator('.giay-cha').boundingBox(), y = o.y + o.height / 2; await t.mouse.move(o.x + 20, y); await t.mouse.down(); await t.mouse.move(o.x + o.width - 20, y, { steps: 8 }); await t.mouse.up(); if (!i) await chup('3b-cha');
      for (let j = 0; j < 4 && await t.locator('.tum button', { hasText: c.nutGiup }).count(); j++) await t.click(`text=${c.nutGiup}`); await chup(`3c-${l.id}`);
      await t.locator('.tum button', { hasText: c.la[(i + 1) % 3].ten }).click(); await t.locator('.tum button', { hasText: l.ten }).click(); if (i < 2) await t.click('.tum .chinh');
    }
  },
  async '1-8-nha-cay'(t, c, chup) {
    for (const b of c.buoi) { await t.locator('.cho-keo button', { hasText: b.ten }).click(); for (const x of c.cho) if (await t.locator('.tum button', { hasText: x.ten }).count()) await t.locator('.tum button', { hasText: x.ten }).click(); await chup(`3b-${b.id}`); }
    await t.click('.tum .chinh'); await chup('3c-mat'); await traLoi(t, c.hoi); await chup('3d-trong');
  },
  async '1-9-bong-nang'(t, c, chup, bao) {
    for (const [i, l] of c.luot.entries()) { const o = f => t.locator('.tum button', { hasText: c.cho.find(f).chu }).click(); await o(x => x.id !== l.dung); await chup(`3b-sai-${i}`); await o(x => x.id === l.dung); await chup(`3c-${l.gio}`); await t.click('.tum .chinh'); }
    for (const h of [7, 12, 17]) { await t.fill('.thanh-keo input', String(h)); await chup(`3d-${h}`); } if (await t.locator('.cho-tiep .nut').count()) bao('xong quá sớm'); await t.click(`text=${c.nutCau}`); await chup('3e-cau');
  },
  async '2-6-dung-tren-bun'(t, c, chup) {
    for (const r of c.re) { await t.locator('.tum button', { hasText: r.chu }).click(); await t.click(`text=${c.nutSong}`); await t.waitForTimeout(1700); await chup(`3b-${r.id}`); }
    await t.click('.tum .chinh'); await chup('3c-ngat'); await t.click(`text=${c.tho.nut}`); for (const v of ['0', '1', '3', '0']) { await t.fill('.thanh-keo input', v); await chup(`3d-${v}`); } await t.click('.tum .chinh'); await traLoi(t, c.hoi);
  },
  async '2-7-beo-noi'(t, c, chup) {
    for (const b of c.cay) { await t.locator('.cho-keo button', { hasText: b.ten }).click(); await t.click('text=Ấn xuống nước'); await t.waitForTimeout(450); await chup(`3b-an-${b.id}`); await t.waitForTimeout(500); await t.click('text=Thổi gió'); await t.waitForTimeout(1050); await chup(`3c-gio-${b.id}`); await t.click('text=Soi rễ'); await chup(`3d-re-${b.id}`); }
    await t.click('.tum .chinh'); await traLoi(t, c.hoi);
  },
  async '2-8-san-truong'(t, c, chup, bao) {
    const dat = async (y, x) => { await t.locator('.cho-keo button', { hasText: y.ten }).click(); await t.locator('.tum:not(.tren) button', { hasText: x.ten }).click(); }, cho = id => c.cho.find(x => x.id === id);
    for (const [i, y] of c.cay.entries()) { if (Object.keys(y.sai).length !== 3) bao('thiếu lời sai', y.id); await dat(y, cho(c.cay[(i + 1) % 4].cho)); } await t.click(`text=${c.nutCho}`); await chup('3b-heo'); if (await t.locator('.cho-tiep .nut').count()) bao('đặt nhầm mà vẫn xong');
    for (const y of c.cay) await dat(y, cho(y.cho)); await t.click(`text=${c.nutCho}`); await chup('3c-tuoi');
  },
  async '2-9-lan-o-nho'(t, c, chup) {
    for (const x of c.cho) { await t.locator('.tum button', { hasText: x.chu }).click(); await chup(`3b-${x.id}`); } await t.click('.tum .chinh');
    for (const v of ['0', '2', '4']) { await t.fill('.thanh-keo input', v); await chup(`3c-${v}`); } await t.click('.tum .chinh'); await chup('3d-so'); await traLoi(t, c.hoi);
  },
  async '3-6-day-leo'(t, c, chup) {
    for (const d of c.day) for (const g of [...c.gia].sort((a, b) => !!d.kq[a.id].tot - !!d.kq[b.id].tot)) { await t.locator('.cho-keo button', { hasText: d.ten }).click(); await t.locator('.tum:not(.tren) button', { hasText: g.ten }).click(); await t.locator('.tum:not(.tren) .chinh').click(); await t.waitForTimeout(1400); await chup(`3b-${d.id}-${g.id}`); }
    await t.click('.tum .chinh'); await traLoi(t, c.hoi);
  },
  async '3-7-lon-len'(t, c, chup) {
    await t.locator('.tum button').first().click(); for (const v of ['2', '6', '10']) { await t.fill('.thanh-keo input', v); await chup(`3b-${v}`); }
    await t.click(`text=${c.nutNoi}`); await chup('3c-noi'); await t.click(`text=${c.nutVong}`); await chup('3d-vong'); await traLoi(t, c.hoiVong); await traLoi(t, c.hoiCao);
  },
  async '3-8-tai-giay'(t, c, chup) {
    for (const [i, b] of c.buoc.entries()) { const n = x => t.locator('.tum button', { hasText: x.chu }).click(); if (i < 4) await n(c.buoc[i + 1]); await n(b); await chup(`3b-${i}`); }
    await t.click('.tum .chinh'); for (const v of ['0', '3', '6']) { await t.fill('.thanh-keo input', v); await chup(`3c-${v}`); } await t.click(`text=${c.soi.nut}`); await chup('3d-them'); await traLoi(t, c.hoi);
  },
  async '3-9-dong-ho-hoa'(t, c, chup) {
    const gio = async h => { await t.fill('.thanh-keo input', String(h)); }; const moi = () => t.click('.tum .chinh');
    for (const [i, [sai, dung]] of [[15, 7], [10, 12], [22, 17], [12, 23]].entries()) { await gio(sai); await moi(); await gio(dung); await chup(`3b-${i}`); await moi(); } await t.click(`text=${c.nutMua}`); await chup('3c-mua');
  },
  async '4-6-tui-trum'(t, c, chup, bao) {
    for (const [l, g] of [['10 lá', 'Ngoài nắng'], ['10 lá', 'Trong râm'], ['4 lá', 'Trong râm'], ['Không lá', 'Ngoài nắng']]) { await t.locator('.cho-keo button', { hasText: l }).click(); await t.locator('.tum:not(.tren) button', { hasText: g }).click(); await t.locator('.tum:not(.tren) .chinh').click(); await t.waitForTimeout(1300); await chup(`3b-${l}-${g}`.replace(/ /g, '')); }
    if (await t.locator('.ds-tim .co').count() !== 4) bao('sổ ghi sai'); await t.click('.tum .chinh'); await traLoi(t, c.hoi[0]); await traLoi(t, c.hoi[1]);
  },
  async '4-7-tim-sang'(t, c, chup, bao) {
    for (const d of c.den) { await t.locator('.tum button', { hasText: d.chu }).click(); await t.waitForTimeout(1000); await chup(`3b-${d.id || 'x'}`); } await t.click('.tum .chinh');
    const vach = (i, x) => t.locator('.cho-keo .hang').nth(i).locator('button', { hasText: x }).click(); await vach(0, 'Bịt kín'); await t.click('.tum .chinh'); await t.waitForTimeout(1600); await chup('3c-kin'); if (await t.locator('text=' + c.nutMu).count()) bao('bịt kín mà vẫn ra');
    await vach(0, 'Lỗ trái'); await vach(1, 'Lỗ phải'); await t.click('.tum .chinh'); await t.waitForTimeout(1600); await chup('3d-ra'); await t.click(`text=${c.nutMu}`); await t.locator('.tum button').nth(1).click(); await t.waitForTimeout(1200); await chup('3e-mu'); await t.click('.tum .chinh'); await traLoi(t, c.hoi);
  },
  async '5-5-la-rung'(t, c, chup) {
    for (const v of ['3', '6', '12']) { await t.fill('.thanh-keo input', v); await chup(`3b-${v}`); } await t.click(`text=${c.nutBo}`); await t.fill('.thanh-keo input', '12'); await chup('3c-khong-nam'); await t.click('.tum .chinh'); await traLoi(t, c.hoi); await chup('3d-nam-so');
  },
  async '6-7-thiet-ke-hoa'(t, c, chup) {
    const chon = async (n, id) => { await t.locator('.cho-keo .hang').nth(c.nhom.indexOf(n)).locator('button', { hasText: n.chon.find(x => x.id === id).chu }).click(); };
    for (const k of c.khach) { for (const n of c.nhom) await chon(n, n.chon.find(x => !k.hop[n.id]?.includes(x.id)).id); for (const n of c.nhom) { if (!k.hop[n.id]) continue; await t.click('.tum .chinh'); await t.waitForTimeout(900); await chon(n, k.hop[n.id][0]); } await t.click('.tum .chinh'); await t.waitForTimeout(1000); await chup(`3b-${k.id}`); await t.click('.tum .chinh'); }
    await traLoi(t, c.hoi);
  },
  async '1-10-canh-mai'(t, c, chup) {
    for (const [v, cac] of [[0, [8, 27, 19]], [1, [22, 15]]]) for (const n of cac) { await t.fill('.thanh-keo input', String(n)); await chup(`3b-${v}-${n}`); await t.click('.tum .chinh'); await t.waitForSelector('.tum .chinh', { timeout: 9000 }); await chup(`3c-${v}-${n}`); await t.click('.tum .chinh'); }
    await traLoi(t, c.hoiSao); await t.click('.tum .chinh'); await chup('3d-la'); await traLoi(t, c.hoiLa);
  },
  async '2-10-ruong-lua'(t, c, chup) {
    for (const [i, d] of c.dot.entries()) { const n = x => t.locator('.tum button', { hasText: x }).click(); await n(d.can === 'vao' ? c.nutRa : c.nutVao); await chup(`3b-${i}`); await n(d.can === 'vao' ? c.nutVao : c.nutRa); await t.waitForSelector('.tum .chinh'); await chup(`3c-${i}`); await t.click('.tum .chinh'); }
    for (const i of c.hat.keys()) { await chup(`3d-${i}`); await t.click('.tum .chinh'); } await traLoi(t, c.hoi);
  },
  async '3-10-dia-rau'(t, c, chup) {
    for (const [i, m] of c.mon.entries()) { const n = p => t.locator('.tum button', { hasText: p.ten }).click(); await n(c.phan.find(p => p.id !== m.la)); await n(c.phan.find(p => p.id === m.la)); await chup(`3b-${i}`); await t.click('.tum .chinh'); } await traLoi(t, c.hoi);
  },
  async '4-8-doi-mau'(t, c, chup) {
    for (const l of ['v', 'd']) { for (const v of ['0', '5', '10']) { await t.fill('.thanh-keo input', v); await chup(`3b-${l}${v}`); } await t.click('.tum .chinh'); }
    await chup('3c-cuong'); await t.click('.tum .chinh'); await t.waitForSelector('.tum .chinh'); await chup('3d-roi'); await t.click('.tum .chinh'); await traLoi(t, c.hoi);
  },
  async '6-8-bao-tu'(t, c, chup) {
    const tiep = async ten => { await t.waitForSelector('.tum .chinh'); if (ten) await chup(ten); await t.click('.tum .chinh'); };
    await tiep(); await tiep('3b-lat'); await tiep('3c-bung'); for (const x of [...c.cho].sort((a, b) => !!a.tot - !!b.tot)) { await t.locator('.tum button', { hasText: x.ten }).click(); await chup(`3d-${x.id}`); }
    await tiep('3e-tim'); await tiep(); await traLoi(t, c.hoiMua); await tiep('3f-con'); await tiep('3g-lon'); await traLoi(t, c.hoi);
  },
  async '7-5-u-rac'(t, c, chup, bao) {
    const n = x => t.locator('.tum button', { hasText: x }).click(), V = c.viecLam; await n(c.nutTuan); await chup('3b-hoi'); await n(V.nau.chu); await n(V.nuoc.chu);
    for (let i = 0; i < 8 && await t.locator('.tum button', { hasText: c.nutTuan }).count(); i++) { if (i % 2 === 0) await n(V.dao.chu); if (i) await n(V.nuoc.chu); await n(c.nutTuan); if (i === 2) await chup('3c-giua'); } await chup('3d-chin'); if (!await t.locator('.tum button', { hasText: c.nutHoi }).count()) bao('chăm đúng mà không chín'); await n(c.nutHoi); await traLoi(t, c.hoi);
  },
};
// Câu hỏi chốt: bấm hết các câu lệch rồi tới câu đúng
async function traLoi(t, h) { for (const x of [...h.chon].sort((a, b) => !!a.tot - !!b.tot)) await t.locator('.tum button', { hasText: x.chu }).first().click(); }
async function timHet(t, d, chup) {
  await t.locator(`[data-tim="${d.mon.length}"]`).click(); await chup('3b-nham');
  for (const i of d.mon.keys()) await t.locator(`[data-tim="${i}"]`).click();
}
const CHOI = {
  async 'phan-loai'(t, d, chup) {
    for (const [i, m] of d.mon.entries()) for (const g of d.nhieuGio ? m.gio : m.gio.slice(0, 1)) { const v = t.locator('.tro-choi .mon', { hasText: new RegExp(`${m.ten}(Còn 1 chỗ)?$`) }); if (!i) { await v.click(); await t.click(`.gio[data-dich=${d.gio.find(x => !m.gio.includes(x.id)).id}]`); await chup('5b-sai'); } await v.click(); await t.click(`.gio[data-dich=${g}]`); }
  },
  async 'noi-cap'(t, d, chup) {
    for (const i of d.cap.keys()) { const v = t.locator(`.tro-choi [data-vat="${i}"]`); if (!i) { await v.click(); await t.click('.o-noi[data-dich="1"]'); await chup('5b-sai'); } await v.click(); await t.click(`.o-noi[data-dich="${i}"]`); }
  },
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
    const t = await b.newPage({ viewport: { width: w, height: h } }); t.setDefaultTimeout(9000); may.nhip(t);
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
    for (id of TRAM) try {
      const d = docTram(id);
      await t.goto(`${m.url}#/tram/${id}`); await t.waitForSelector(`.canh-tram[src*="${id}"]`); await t.evaluate(() => document.fonts.ready); await chup('1-to-mo');
      await t.locator('.o-chon').nth(id.length % 3).click(); if (await t.evaluate(() => [...document.querySelectorAll('.ba-hinh img')].some(i => i.complete && !i.naturalWidth))) bao(id, 'hình đoán hỏng'); await t.waitForTimeout(350); await chup('2-doan'); await t.click('text=Mình thử xem!'); await t.waitForSelector('.kham-pha > *'); await chup('3a-kham-pha');
      await KHAM[d.khamPha.module](t, d.khamPha.thamSo, chup, bao);
      await t.waitForSelector('.cho-tiep .nut'); await chup('3z-xong'); await t.click('.cho-tiep .nut'); await t.waitForSelector('.nhin-lai'); await chup('4-vo-le');
      await t.click('.nhip > p .nut.chinh'); await t.waitForSelector('.tro-choi > *'); await chup('5a-choi');
      await CHOI[d.choi.loai](t, { ...d.choi, ...(muc === 'be' ? d.choi.deBe : d.choi.deLon) }, chup);
      await t.click('.cho-tiep .nut'); await t.click('text=Em làm rồi'); await t.waitForSelector('.the-qua'); await chup('7-qua');
    } catch (e) { bao(e.message.slice(0, 400)); await chup('LOI'); }
    id = `vung-${VUNG}`; if (process.argv.length > 3) return t.close();
    for (const [d, s] of [[`mung/${VUNG}`, '.giay-khen'], ['vuon', '.cay-vuon'], ['so-tay', '.the-cay'], [`vung/${VUNG}`, '.tram']]) { await t.goto(`${m.url}#/${d}`); await t.waitForSelector(s).catch(() => bao('thiếu', d)); if (d.startsWith('mung')) await t.fill('#ten-be', 'Nguyễn Khuê').catch(() => {}); await chup(d.replace('/', '-')); }
    await t.close();
  };
  await Promise.all((process.env.NGANG ? [[740, 360, 'be']] : [[360, 640, 'be'], [768, 1024, 'be'], [1366, 768, 'lon']]).map(choi));
  await b.close(); m.dong(); console.log('Số lỗi:', loi); process.exit(loi ? 1 : 0);
})();

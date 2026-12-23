// Chạy: node kiem-tra/tham-hiem.js [mã chuyến...] [--anh] [--dong]  Đi hết từng chuyến thám hiểm như bé chơi: làm sai một lần, xem gợi ý, rồi làm đúng. --dong: bật chuyển động.
const { chromium } = require('playwright'), path = require('path'), fs = require('fs'), may = require('./may-chu.js');
const { chuyen } = require('../noi-dung/kham-pha/tham-hiem.json'), CO = [[360, 640], [740, 360], [768, 1024], [1366, 768]];
(async () => {
  const anh = process.argv.includes('--anh'), chon = process.argv.slice(2).filter(x => !x.startsWith('--')), m = await may(); let loi = 0; const bao = (...x) => { loi++; console.log('LỖI', ...x); };
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), ra = path.join(__dirname, 'anh-tam'); fs.mkdirSync(ra, { recursive: true });
  // Mỗi chuyến đi ở một cỡ màn; chạy hết các chuyến thì đủ cả bốn cỡ
  const viec = chuyen.map((c, i) => [c, ...CO[i % 4]]).filter(([c]) => !chon.length || chon.includes(c.id));
  const di = async ([c, w, h]) => {
    const t = await b.newPage({ viewport: { width: w, height: h }, reducedMotion: process.argv.includes('--dong') ? 'no-preference' : 'reduce', serviceWorkers: 'block' }), o = `${c.id} ${w}x${h}:`; t.setDefaultTimeout(20000);
    t.on('pageerror', e => bao(o, e.message)); t.on('console', x => x.type() === 'error' && bao(o, x.text()));
    await t.goto(`${m.url}?kiem#/kham-pha/chuyen-${c.id}`); const san = () => t.waitForFunction(() => window.__may && document.querySelector('.cho3d')?.hidden, null, { timeout: 45000 });
    await san(); if (anh) await t.screenshot({ path: `${ra}/th-${c.id}-mo.jpg`, quality: 80 }); await t.click('.the-chang .nut.chinh');
    for (const [k, x] of c.buoc.entries()) {
      const q = `${o} chặng ${k + 1}`; await t.waitForFunction(v => document.querySelector('.viec3d')?.textContent === v, x.viec); await san();
      if (anh) { await t.waitForTimeout(400); await t.screenshot({ path: `${ra}/th-${c.id}-${k + 1}.jpg`, quality: 80 }); }
      const kq = await t.evaluate(async ([can, dong]) => {
        const ra = [], $ = s => document.querySelector(s), cho = k => new Promise(r => setTimeout(r, k));
        if (document.documentElement.scrollWidth > innerWidth) ra.push('tràn ngang');
        for (const n of document.querySelectorAll('.the-chang button, .the-chang a')) { const r = n.getBoundingClientRect(); if (r.width && (r.height < 47.5 || r.width < 47.5)) ra.push(`nút nhỏ ${n.textContent}`); }
        if (dong !== 1) { await cho(120); const v = $('.viec3d').getBoundingClientRect(); if (v.top < 0 || v.top > innerHeight) ra.push('việc cần làm nằm ngoài màn'); }
        if (/undefined|NaN|\[object/.test($('.man3d').textContent)) ra.push('chữ lỗi');
        const chot = id => [...document.querySelectorAll('.chot')].find(b => b.dataset.id === id);
        if (can.cham) {
          const sai = [...document.querySelectorAll('.chot')].find(b => b.dataset.id !== can.cham && !b.classList.contains('mat')); sai?.click(); if (sai && !/tìm tiếp/.test($('.nhac3d')?.textContent)) ra.push('chạm sai không được nhắc');
          [...document.querySelectorAll('.the-chang button')].find(b => b.textContent === 'Gợi ý').click(); if (!$('.nhac3d').textContent) ra.push('không có gợi ý');
          __may.tinhNgay(); if (chot(can.cham).classList.contains('mat')) { __may.veLai(); __may.tinhNgay(); if (!dong && chot(can.cham).classList.contains('mat')) ra.push(`chốt ${can.cham} không thấy trên hình`); } chot(can.cham).click();
        } else if (can.doan) { const n = [...document.querySelectorAll('.doan-to')], dung = b => b.textContent === can.doan[can.dung]; n.find(b => !dung(b)).click(); if (!/Chưa phải/.test($('.nhac3d').textContent)) ra.push('đoán sai không được nhắc'); n.find(dung).click(); }
        else {
          for (const k in can.khi ?? {}) { const n = document.querySelectorAll(`.the-chang [data-dk="${k}"] .doan3d button`)[can.khi[k]]; n ? n.click() : ra.push(`thiếu nút ${k} trong thẻ`); }
          const d = $(`.the-chang [data-dk="${can.dat ?? can.lam}"]`); if (!d) return [...ra, 'thiếu nút điều khiển trong thẻ'];
          const r = d.querySelector('input'); if (r) { r.value = (can.tu + can.den) / 2; r.dispatchEvent(new Event('input')); } else if (can.dat) d.querySelectorAll('.doan3d button')[can.den].click(); else d.querySelector('button').click();
        }
        for (let i = 0; i < 40 && !$('.duoc3d'); i++) await cho(100); if (!$('.duoc3d')) return [...ra, 'làm đúng mà chưa qua chặng'];
        if (document.activeElement !== $('.the-chang .nut.chinh')) ra.push('tiêu điểm không ở nút Đi tiếp'); $('.the-chang .nut.chinh').click(); return ra;
      }, [x.can, process.argv.includes('--dong')]);
      kq.forEach(e => bao(q, e)); if (kq.some(e => /chưa qua|thiếu nút điều/.test(e))) return t.close();
    }
    await t.waitForSelector('.con-dau'); if (anh) await t.screenshot({ path: `${ra}/th-${c.id}-ket.jpg`, quality: 80 });
    if (!await t.evaluate(id => JSON.parse(localStorage['cay-quanh-em']).thoiQuen.thamHiem?.includes(id), c.id)) bao(o, 'chưa ghi nhớ chuyến đã đi');
    await t.evaluate(() => { location.hash = '#/kham-pha'; }); await t.waitForSelector('.ds-chuyen'); if (await t.locator('.vai').count()) bao(o, 'chưa dọn cảnh'); await t.close();
  };
  await Promise.all([0, 1, 2, 3].map(async () => { while (viec.length) { const v = viec.shift(); await di(v).catch(e => bao(v[0].id, v[1], e.message.split('\n').slice(0, 3).join(' '))); } }));
  await b.close(); m.dong(); console.log('Số lỗi:', loi); process.exit(loi ? 1 : 0);
})();

// Chạy: node kiem-tra/kham-pha.js [cảnh...]  Mở từng cảnh 3D ở 4 cỡ màn, chạm hết các phần, thử hết nút và thanh kéo, báo lỗi. Cảnh nặng trên máy không có GPU: LUONG=1 để mở từng trang một.
const { chromium } = require('playwright'), path = require('path'), fs = require('fs'), may = require('./may-chu.js');
const DS = require('../noi-dung/kham-pha/danh-sach.json').canh.map(c => c.id);
(async () => {
  const chon = process.argv.slice(2), ds = chon.length ? chon : DS, m = await may(); let loi = 0; const bao = (...x) => { loi++; console.log('LỖI', ...x); };
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), ra = path.join(__dirname, 'anh-tam'); fs.mkdirSync(ra, { recursive: true });
  const viec = ds.flatMap(c => [[360, 640], [740, 360], [768, 1024], [1366, 768]].map(k => [c, ...k]));
  const lam = async ([c, w, h]) => {
    const t = await b.newPage({ viewport: { width: w, height: h }, reducedMotion: 'reduce', serviceWorkers: 'block' }), o = `${c} ${w}x${h}:`;
    t.on('pageerror', e => bao(o, e.message)); t.on('console', x => x.type() === 'error' && bao(o, x.text())); t.on('request', r => { if (!r.url().startsWith(m.url) && !/^(data|blob):/.test(r.url())) bao(o, 'ra ngoài', r.url()); });
    await t.goto(`${m.url}?kiem#/kham-pha/${c}`); await t.waitForFunction(() => document.querySelector('.khong3d') || (window.__may && document.querySelector('.cho3d')?.hidden), null, { timeout: 45000 }).catch(() => bao(o, 'quá lâu'));
    if (await t.locator('.khong3d').count()) { bao(o, 'không dựng được 3D'); return t.close(); }
    await t.waitForTimeout(300); await t.screenshot({ path: `${ra}/kp-${c}-${w}.jpg`, quality: 80 });
    const kq = await t.evaluate(async () => {
      const ra = [], cho = k => new Promise(r => setTimeout(r, k)), chips = [...document.querySelectorAll('.chip')];
      if (document.documentElement.scrollWidth > innerWidth) ra.push('tràn ngang');
      for (const n of document.querySelectorAll('.man3d button:not(.chot), .man3d a.nut')) { const r = n.getBoundingClientRect(); if (r.width && (r.height < 47.5 || r.width < 47.5)) ra.push(`nút nhỏ ${n.textContent || n.ariaLabel} ${r.width | 0}x${r.height | 0}`); }
      const thu = async ten => { for (const x of chips) { x.click(); __may.tinhNgay(); const id = x.textContent; if (x.getAttribute('aria-pressed') !== 'true' || document.querySelector('.doc3d h2')?.textContent !== id) ra.push(`${ten} chạm "${id}" không mở lời`); if (/undefined|NaN|\[object/.test(document.querySelector('.man3d').textContent)) ra.push(`${ten} chữ lỗi ở "${id}"`); const c = document.querySelector('.chot.chon'); if (!c || c.classList.contains('mat')) ra.push(`${ten} chốt "${id}" không hiện trên hình`); } };
      await thu('đầu');
      for (const r of document.querySelectorAll('.dk3d input')) for (const v of [0, 0.5, 1]) { r.value = v; r.dispatchEvent(new Event('input')); __may.tinhNgay(); }
      for (const d of document.querySelectorAll('.dk3d .doan3d .nut')) { d.click(); __may.tinhNgay(); await thu(d.textContent); }
      for (const d of document.querySelectorAll('.dk3d > .nut')) { d.click(); __may.tinhNgay(); }
      for (const d of document.querySelectorAll('.dung-cu .nut')) { d.click(); __may.tinhNgay(); }
      for (const d of document.querySelectorAll('.do-em')) { for (const b of [...d.querySelectorAll('.doan3d button')]) if (!b.disabled) b.click(); if (/undefined/.test(d.textContent) || d.querySelector('.giai').textContent.length < 20 || !d.querySelector('.nut.dung')) ra.push('câu Đố em không trả lời được'); d.querySelector(':scope > .nut')?.click(); __may.tinhNgay(); }
      if (!/đủ/.test(document.querySelector('.dau3d .phu').textContent)) ra.push('đếm phần đã xem sai');
      const tin = document.querySelector('.tin3d'); if (tin && tin.hidden && document.querySelector('.dk3d input, .dk3d > .nut')) ra.push('không có lời kết quả');
      location.hash = '#/kham-pha'; await cho(300); if (!document.querySelector('.ds-kp')) ra.push('không về được màn chọn'); if (document.querySelector('.vai')) ra.push('chưa dọn cảnh'); return ra;
    });
    kq.forEach(x => bao(o, x)); await t.close();
  };
  await Promise.all(Array.from({ length: +process.env.LUONG || 4 }, async () => { while (viec.length) { const v = viec.shift(); await lam(v).catch(e => bao(v.join(' '), e.message.split('\n')[0])); } }));
  await b.close(); m.dong(); console.log('Số lỗi:', loi); process.exit(loi ? 1 : 0);
})();

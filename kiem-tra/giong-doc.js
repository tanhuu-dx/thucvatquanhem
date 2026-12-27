// Chạy: node kiem-tra/giong-doc.js  (nút Nghe: có giọng thu thì hiện và tải đúng tệp, câu ghép phát nối, chưa thu thì ẩn, tệp hỏng không làm lỗi trang)
const { chromium } = require('playwright'), { execFileSync } = require('child_process'), path = require('path'), fs = require('fs'); const may = require('./may-chu.js');
const goc = path.resolve(__dirname, '..');
(async () => {
  let loi = 0; const bao = (...x) => { loi++; console.log('LỖI:', ...x); };
  const m = await may(), b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  // Mã câu tính bằng Python và bằng JS phải giống nhau trên mọi câu
  const cau = JSON.parse(execFileSync('python3', ['-c', 'import json,sys;sys.path.insert(0,"cong-cu");from loi_chung import *;print(json.dumps([(ai,c,ma_doc(ai,c)) for _,_,ai,c in cau_doc()]))'], { cwd: goc, maxBuffer: 1e8 }));
  const t = await b.newPage({ serviceWorkers: 'block' }); t.on('pageerror', e => bao(e.message));
  const am = execFileSync('ffmpeg', ['-v', 'error', '-f', 'lavfi', '-i', 'sine=440:d=0.4', '-b:a', '32k', '-f', 'mp3', '-']);
  const t1 = JSON.parse(fs.readFileSync(`${goc}/noi-dung/tram/1-4.json`)), xin = []; const co = cau.filter(c => c[1] === t1.toMo.loi[0].cau || c[1] === 'Bạn đưa vào giỏ nào?').map(c => `${c[0]}-${c[2]}`); let hong = false;
  await t.route('**/am-thanh/**', r => { const u = r.request().url(); if (u.endsWith('danh-sach.json')) return r.fulfill({ json: co }); xin.push(u.split('am-thanh/')[1]); return hong ? r.fulfill({ status: 404 }) : r.fulfill({ body: am, contentType: 'audio/mpeg' }); });
  await t.goto(`${m.url}#/tram/1-4`); await t.waitForSelector('.nhip .loi-thoai');
  const lech = await t.evaluate(async ds => { const { maDoc } = await import('./js/loi/giong-doc.js'); return ds.filter(([a, c, k]) => maDoc(a, c) !== k).length; }, cau); if (lech) bao(lech, 'câu lệch mã giữa Python và JS');
  if (await t.locator('.loi-thoai .loa[data-thu]').count() !== 1) bao('phải có đúng một nút Nghe có giọng thu'); if (!await t.locator('.loi-thoai .loa[data-thu]').isVisible()) bao('nút Nghe đã thu mà không hiện');
  if (await t.locator('.loi-thoai .loa:not([data-thu])').isVisible()) bao('câu chưa thu mà nút vẫn hiện trên máy không có giọng Việt');
  await t.click('.loa[data-thu]'); await t.waitForTimeout(300); if (xin.join() !== `${co.find(c => c === `mam-${cau.find(x => x[1] === t1.toMo.loi[0].cau)[2]}`).replace('-', '/')}.mp3`) bao('tải sai tệp', xin);
  const ghep = await t.evaluate(async () => (await import('./js/loi/giong-doc.js')).tepDoc('mam', 'Bèo cái. Bạn đưa vào giỏ nào?').length); if (ghep !== 1) bao('câu ghép không tìm ra mẩu đã thu');
  if (await t.evaluate(async () => (await import('./js/loi/giong-doc.js')).tepDoc('mam', 'Đây là một câu rất dài chưa hề được thu lần nào cả nhé. Bạn đưa vào giỏ nào?').length)) bao('thu thiếu quá nhiều mà vẫn phát');
  // Phim chờ giọng thu đọc xong mới sang cảnh
  const noi = await t.evaluate(async () => { const g = await import('./js/loi/giong-doc.js'), a = await import('./js/loi/am-thanh.js'), n = ms => new Promise(r => setTimeout(r, ms)); const p = a.doc('Bạn đưa vào giỏ nào?', 'mam'); await p; const dang = a.dangDoc(); await n(900); const het = a.dangDoc(); a.doc('Bạn đưa vào giỏ nào?', 'mam'); a.dung(); return [dang, het, a.dangDoc(), g.dangPhat()]; }); if (noi.join() !== 'true,false,false,false') bao('dangDoc sai với giọng thu', noi);
  hong = true; await t.click('.loa[data-thu]'); await t.waitForTimeout(300);
  await b.close(); m.dong(); console.log(`${cau.length} câu. Số lỗi: ${loi}`); process.exit(loi ? 1 : 0);
})();

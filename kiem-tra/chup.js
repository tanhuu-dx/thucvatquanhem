// Chạy: node kiem-tra/chup.js  (tự mở máy chủ tĩnh, chụp 3 cỡ màn, báo lỗi console, tràn ngang, yêu cầu ra ngoài)
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const goc = path.resolve(__dirname, '..');
const KIEU = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const may = http.createServer((q, r) => {
  const p = path.join(goc, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html'));
  if (!p.startsWith(goc) || !fs.existsSync(p)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': KIEU[path.extname(p)] || 'application/octet-stream' });
  fs.createReadStream(p).pipe(r);
});
may.listen(0, async () => {
  const url = `http://localhost:${may.address().port}/`;
  const ra = path.join(__dirname, 'anh-tam'); fs.mkdirSync(ra, { recursive: true });
  const b = await chromium.launch();
  let loi = 0;
  for (const [w, h] of [[360, 640], [768, 1024], [1366, 768]]) {
    const t = await b.newPage({ viewport: { width: w, height: h } });
    t.on('console', m => { if (m.type() === 'error') { loi++; console.log(w, 'console:', m.text()); } });
    t.on('pageerror', e => { loi++; console.log(w, e.message); });
    t.on('request', r => { if (!r.url().startsWith(url)) { loi++; console.log('ra ngoài:', r.url()); } });
    for (const d of ['', 'vung/1', 'kham-pha', 'tram/1-2', 'vuon', 'so-tay', 'goc-thay-co', 'tac-gia', 'cai-dat']) {
      await t.goto(url + '#/' + d); await t.waitForSelector('#man-hinh h1'); await t.waitForLoadState('networkidle');
      await t.evaluate(() => document.fonts.ready); await t.waitForTimeout(450);
      const tran = await t.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      if (tran > 0) { loi++; console.log(w, d, 'tràn ngang', tran); }
      await t.screenshot({ path: `${ra}/${d.replace('/', '-') || 'ban-do'}-${w}.jpg`, fullPage: true, quality: 70 });
    }
    await t.close();
  }
  await b.close(); may.close();
  console.log('Số lỗi:', loi); process.exit(loi ? 1 : 0);
});

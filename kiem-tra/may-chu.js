// Máy chủ tĩnh nhỏ dùng chung cho các bài kiểm
const http = require('http'), fs = require('fs'), path = require('path');
const goc = path.resolve(__dirname, '..');
const KIEU = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.webp': 'image/webp', '.mp3': 'audio/mpeg' };
module.exports = () => new Promise(xong => {
  const may = http.createServer((q, r) => {
    const p = path.join(goc, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html'));
    if (!p.startsWith(goc) || !fs.existsSync(p)) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { 'content-type': KIEU[path.extname(p)] || 'application/octet-stream' });
    fs.createReadStream(p).pipe(r);
  });
  may.listen(0, () => xong({ url: `http://localhost:${may.address().port}/`, dong: () => may.close() }));
});

// Bấm theo nhịp người thật: hai lần bấm cách nhau trên 400 ms (trang bỏ qua cú chạm đúp lên nút vừa đổi)
module.exports.nhip = t => {
  const P = Object.getPrototypeOf(t.locator('body')); if (!P.goc) { P.goc = P.click; P.click = async function (o) { const p = this.page(), cho = 420 - (Date.now() - (p.lanCuoi ?? 0)); if (cho > 0) await p.waitForTimeout(cho); await P.goc.call(this, o); p.lanCuoi = Date.now(); }; }
  t.click = (s, o) => t.locator(s).first().click(o); return t;
};

// Tạo mã QR ngay trên máy (chế độ byte, sửa lỗi mức M, cỡ 1 đến 10), theo chuẩn ISO/IEC 18004. Trả về bảng ô đen trắng.
const SUA = [10, 16, 26, 18, 24, 16, 18, 22, 22, 26], KHOI = [1, 1, 1, 2, 2, 4, 4, 4, 5, 5]; // số byte sửa lỗi mỗi khối, số khối
const nhan = (x, y) => { let z = 0; for (let i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11d); z ^= ((y >>> i) & 1) * x; } return z; };
function soO(v) { let n = (16 * v + 128) * v + 64; if (v >= 2) { const a = Math.floor(v / 7) + 2; n -= (25 * a - 10) * a - 55; if (v >= 7) n -= 36; } return n; }
function heSo(bac) { const r = Array(bac).fill(0); r[bac - 1] = 1; let g = 1; for (let i = 0; i < bac; i++) { for (let j = 0; j < bac; j++) { r[j] = nhan(r[j], g); if (j + 1 < bac) r[j] ^= r[j + 1]; } g = nhan(g, 2); } return r; }
function du(ds, h) { const r = Array(h.length).fill(0); for (const b of ds) { const f = b ^ r.shift(); r.push(0); h.forEach((c, i) => { r[i] ^= nhan(c, f); }); } return r; }

export function maQR(chu) {
  const byte = [...new TextEncoder().encode(chu)]; let v = 1;
  const chua = k => Math.floor(soO(k) / 8) - SUA[k - 1] * KHOI[k - 1], dai = k => k < 10 ? 8 : 16;
  while (4 + dai(v) + byte.length * 8 > chua(v) * 8) if (++v > 10) throw new Error('Mã quá dài');
  // Dòng bit: chế độ, độ dài, dữ liệu, rồi đệm cho đủ
  const bit = [], them = (x, n) => { for (let i = n - 1; i >= 0; i--) bit.push((x >>> i) & 1); }, can = chua(v) * 8;
  them(4, 4); them(byte.length, dai(v)); byte.forEach(b => them(b, 8)); them(0, Math.min(4, can - bit.length)); them(0, (8 - bit.length % 8) % 8);
  for (let p = 0xec; bit.length < can; p ^= 0xec ^ 0x11) them(p, 8);
  const dl = Array.from({ length: can / 8 }, (_, i) => bit.slice(i * 8, i * 8 + 8).reduce((a, b) => a * 2 + b, 0));
  // Chia khối, tính byte sửa lỗi, trộn xen kẽ
  const nk = KHOI[v - 1], sl = SUA[v - 1], tong = Math.floor(soO(v) / 8), ngan = nk - tong % nk, dn = Math.floor(tong / nk), h = heSo(sl), khoi = [];
  for (let i = 0, k = 0; i < nk; i++) { const d = dl.slice(k, k + dn - sl + (i < ngan ? 0 : 1)); k += d.length; const e = du(d, h); if (i < ngan) d.push(null); khoi.push([...d, ...e]); }
  const ra = []; for (let i = 0; i < khoi[0].length; i++) for (const b of khoi) if (b[i] !== null) ra.push(b[i]);
  // Vẽ các ô cố định
  const n = v * 4 + 17, o = Array.from({ length: n }, () => Array(n).fill(false)), giu = o.map(r => [...r]), dat = (x, y, d) => { o[y][x] = d; giu[y][x] = true; };
  for (let i = 0; i < n; i++) { dat(6, i, i % 2 === 0); dat(i, 6, i % 2 === 0); }
  for (const [cx, cy] of [[3, 3], [n - 4, 3], [3, n - 4]]) for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) { const k = Math.max(Math.abs(x), Math.abs(y)); if (o[cy + y]?.[cx + x] !== undefined) dat(cx + x, cy + y, k !== 2 && k !== 4); }
  if (v > 1) { const a = Math.floor(v / 7) + 2, b = Math.ceil((v * 4 + 4) / (a * 2 - 2)) * 2, vt = [6]; for (let p = n - 7; vt.length < a; p -= b) vt.splice(1, 0, p);
    vt.forEach((cx, i) => vt.forEach((cy, j) => { if ((!i && !j) || (!i && j === a - 1) || (i === a - 1 && !j)) return; for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) dat(cx + x, cy + y, Math.max(Math.abs(x), Math.abs(y)) !== 1); })); }
  const dang = mat => { let r = mat; for (let i = 0; i < 10; i++) r = (r << 1) ^ ((r >>> 9) * 0x537); const b = (mat << 10 | r) ^ 0x5412, g = i => ((b >>> i) & 1) === 1; // mức M có hai bit đầu bằng 00
    for (let i = 0; i <= 5; i++) dat(8, i, g(i)); dat(8, 7, g(6)); dat(8, 8, g(7)); dat(7, 8, g(8)); for (let i = 9; i < 15; i++) dat(14 - i, 8, g(i)); for (let i = 0; i < 8; i++) dat(n - 1 - i, 8, g(i)); for (let i = 8; i < 15; i++) dat(8, n - 15 + i, g(i)); dat(8, n - 8, true); };
  dang(0);
  if (v >= 7) { let r = v; for (let i = 0; i < 12; i++) r = (r << 1) ^ ((r >>> 11) * 0x1f25); const b = v << 12 | r; for (let i = 0; i < 18; i++) { const c = ((b >>> i) & 1) === 1, x = n - 11 + i % 3, y = Math.floor(i / 3); dat(x, y, c); dat(y, x, c); } }
  // Rải dữ liệu theo đường zích zắc
  let i = 0; for (let p = n - 1; p >= 1; p -= 2) { if (p === 6) p = 5; for (let d = 0; d < n; d++) for (let j = 0; j < 2; j++) { const x = p - j, y = ((p + 1) & 2) === 0 ? n - 1 - d : d; if (!giu[y][x] && i < ra.length * 8) { o[y][x] = ((ra[i >>> 3] >>> (7 - (i & 7))) & 1) === 1; i++; } } }
  // Chọn mặt nạ ít điểm phạt nhất cho máy ảnh dễ đọc
  const MAT = [(x, y) => (x + y) % 2, (x, y) => y % 2, x => x % 3, (x, y) => (x + y) % 3, (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2, (x, y) => x * y % 2 + x * y % 3, (x, y) => (x * y % 2 + x * y % 3) % 2, (x, y) => ((x + y) % 2 + x * y % 3) % 2];
  const phu = m => { for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!giu[y][x] && MAT[m](x, y) === 0) o[y][x] = !o[y][x]; };
  const phat = () => { let p = 0; const cot = o.map((_, x) => o.map(r => r[x])); for (const r of [...o, ...cot]) { const s = r.map(Number).join(''); for (const m of s.match(/0{5,}|1{5,}/g) ?? []) p += m.length - 2; for (const m of ['10111010000', '00001011101']) for (let k = s.indexOf(m); k >= 0; k = s.indexOf(m, k + 1)) p += 40; }
    let den = 0; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { den += o[y][x]; if (x && y && o[y][x] === o[y - 1][x] && o[y][x] === o[y][x - 1] && o[y][x] === o[y - 1][x - 1]) p += 3; } return p + Math.floor(Math.abs(den / n / n - 0.5) * 20) * 10; };
  let tot = 0, it = Infinity; for (let m = 0; m < 8; m++) { phu(m); dang(m); const p = phat(); if (p < it) { it = p; tot = m; } phu(m); }
  phu(tot); dang(tot); return o;
}
export function hinhQR(chu) { const o = maQR(chu), n = o.length + 8; return `<svg viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges" aria-hidden="true"><rect width="${n}" height="${n}" fill="#fff"/><path fill="#000" d="${o.flatMap((r, y) => r.map((d, x) => d ? `M${x + 4} ${y + 4}h1v1h-1z` : '')).join('')}"/></svg>`; }

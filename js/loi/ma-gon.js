// Mã tiến độ gọn để đưa vào mã QR: mỗi trạm 5 bit (khám phá, chơi, ngoài đời, ý đã đoán). Thẻ cây và vườn suy lại từ các trạm đã xong. Không chứa tên hay lời bé viết.
import { lay, sua } from './luu-tru.js';
import { trao } from './phan-thuong.js';
const CHU = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_', HUE = ['pha', 'ru-cha', 'thanh-tra', 'ru-cat'], MUC = ['be', 'lon', 'nguoi-lon'];
const tong = ds => ds.reduce((a, b, i) => (a + b * (i % 7 + 1)) % 64, 7); // số kiểm tra: gõ sai một chữ là biết

export function xuatGon() {
  const d = lay(), bit = [], them = (x, n) => { for (let i = n - 1; i >= 0; i--) bit.push((x >> i) & 1); };
  them(1, 3); them(Math.max(0, MUC.indexOf(d.muc)), 2); them(d.lop ?? 0, 3); HUE.forEach(h => them(d.hue?.includes(h) ? 1 : 0, 1));
  for (let v = 1; v <= 7; v++) { const so = Object.keys(d.tram).filter(k => k.startsWith(`${v}-`)).map(k => Number(k.slice(2))).filter(k => k > 0 && k < 16), n = Math.max(0, ...so); them(n, 4);
    for (let k = 1; k <= n; k++) { const t = d.tram[`${v}-${k}`] ?? {}; them(t.khamPha ? 1 : 0, 1); them(t.choi ? 1 : 0, 1); them(t.ngoaiDoi ? 1 : 0, 1); them(Number.isInteger(t.doan) && t.doan < 3 ? t.doan + 1 : 0, 2); } }
  while (bit.length % 6) bit.push(0);
  const so = Array.from({ length: bit.length / 6 }, (_, i) => bit.slice(i * 6, i * 6 + 6).reduce((a, b) => a * 2 + b, 0));
  return [...so, tong(so)].map(x => CHU[x]).join('');
}
// Trả về { muc, lop, hue, tram } hoặc null nếu mã sai
export function docGon(ma) {
  const so = [...(ma ?? '')].map(c => CHU.indexOf(c)); if (so.length < 8 || so.includes(-1) || so.pop() !== tong(so)) return null;
  const bit = so.flatMap(x => [5, 4, 3, 2, 1, 0].map(i => (x >> i) & 1)); let i = 0; const lay1 = n => { let x = 0; while (n--) x = x * 2 + (bit[i++] ?? 0); return x; };
  if (lay1(3) !== 1) return null;
  const muc = MUC[lay1(2)] ?? 'be', lop = Math.min(5, lay1(3)), hue = HUE.filter(() => lay1(1)), tram = {};
  for (let v = 1; v <= 7; v++) { const n = lay1(4); for (let k = 1; k <= n; k++) { const t = {}; if (lay1(1)) t.khamPha = true; if (lay1(1)) t.choi = true; if (lay1(1)) t.ngoaiDoi = true; const d = lay1(2); if (d) t.doan = d - 1; if (Object.keys(t).length) tram[`${v}-${k}`] = t; } }
  return i > bit.length ? null : { muc, lop, hue, tram };
}
// Gộp vào máy này: không xóa những gì bé đã có
export async function gop(d, vung) {
  const co = vung.flatMap(v => v.tram).filter(t => t.sanSang && d.tram[t.id]);
  const qua = await Promise.all(co.map(async t => [t.id, (await (await fetch(`noi-dung/tram/${t.id}.json`)).json()).qua]));
  sua(s => { s.muc = d.muc; s.lop = d.lop; s.daXemMo = true; s.hue = [...new Set([...(s.hue ?? []), ...d.hue])]; for (const t of co) s.tram[t.id] = { ...d.tram[t.id], ...s.tram[t.id] }; });
  for (const [id, q] of qua) if (d.tram[id].choi) trao(id, q);
}

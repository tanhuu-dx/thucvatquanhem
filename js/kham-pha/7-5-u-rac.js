// Trạm 7.5: trông một thùng ủ qua nhiều tuần. Giữ đủ nâu và xanh, vừa ẩm, đủ khí thì rác bếp hóa đất.
import { ngau } from './ngau-nhien.js';
import { lam, nut, nutChinh, hoi, nen, nhan } from './chung-kp.js';
import { keng, ngo, vui } from '../loi/am-thanh.js';

export default function uRac(khung, { thamSo: c, xong }) {
  const k = lam(khung, { moDau: c.moDau, dau: c.viec }); let xanh = 2, nau = 2, am = 2, khi = 2, chin = 0, tuan = 0, mui = '';
  const muc = (x, ten, v, max, mau, tot) => `<g><rect x="${x}" y="30" width="26" height="150" rx="10" fill="#fffdf7"/><rect x="${x + 3}" y="${177 - Math.min(1, v / max) * 144}" width="20" height="${Math.min(1, v / max) * 144}" rx="7" fill="${tot ? mau : '#d8463a'}"/></g>${nhan(x + 13, 208, ten, 18)}`;
  const tiLe = () => nau / xanh, on = { tl: () => tiLe() >= 1.5 && tiLe() <= 4, am: () => am >= 1 && am <= 2, khi: () => khi >= 1 };
  function ve() {
    const r = ngau(5), u = chin / 100, n = 58;
    k.ve(`Tuần ${tuan}, rác đã hóa đất ${chin} phần trăm`, nen('#d9ecd6', '#8cc06a', 296) + `<path d="M190 96H450L434 312H206z" fill="#8a5a34"/><path d="M208 112H432L418 298H222z" fill="${u > 0.7 ? '#4a3020' : '#7a5a3c'}"/>` + Array.from({ length: n }, (_, i) => { const x = 226 + r() * 184, y = 124 + r() * 164, q = r() * 180, la = i / n < nau / (nau + xanh); return i / n < u * 0.96 ? `<circle cx="${x}" cy="${y}" r="${4 + r() * 5}" fill="${i % 2 ? '#3a2418' : '#5b3d2a'}"/>` : la ? `<path d="M0 0q-12 -14 0 -30 12 16 0 30z" transform="translate(${x} ${y}) rotate(${q})" fill="${i % 2 ? '#c9853f' : '#dba55a'}"/>` : `<path d="M0 0q10 -20 24 -8 -6 16 -24 8z" transform="translate(${x} ${y}) rotate(${q})" fill="${i % 3 ? '#6bab4c' : '#e8743b'}"/>`; }).join('') + [0, 1, 2].map(i => `<path d="M${206 + i * 4} ${160 + i * 48}H${434 - i * 4}" stroke="#a9713f" stroke-width="9" fill="none"/>`).join('') + (mui ? [250, 320, 390].map(x => `<path d="M${x} 90q-14 -16 0 -32t0 -32" stroke="#93a04c" stroke-width="7" fill="none"/>`).join('') : '') + muc(36, 'Ẩm', am, 4, '#4fa9dc', on.am()) + muc(112, 'Khí', khi, 3, '#7fc8d8', on.khi()) + nhan(544, 60, `Tuần ${tuan}`, 24) + nhan(544, 110, `Nâu ${nau} rổ`, 20) + nhan(544, 150, `Xanh ${xanh} rổ`, 20) + nhan(544, 200, `Thành đất ${chin}%`, 20));
  }
  const lamViec = (f, noi) => () => { f(); keng(500, 0.12); mui = ''; k.noi(noi); ve(); };
  const V = c.viecLam, qua = nutChinh(c.nutTuan, () => {
    tuan++; const loi = !on.tl() ? (tiLe() < 1.5 ? 'nhieuXanh' : 'nhieuNau') : !on.khi() ? 'thieuKhi' : am > 2 ? 'uot' : am < 1 ? 'kho' : '';
    chin = Math.min(100, chin + (loi ? 5 : 25)); mui = ['nhieuXanh', 'thieuKhi', 'uot'].includes(loi) ? loi : ''; am = Math.max(0, am - 1); khi = Math.max(0, khi - 1); ve();
    if (loi) ngo(); else keng(740, 0.25);
    if (chin < 100) { k.noi(loi ? c.loi[loi] : c.tot[Math.min(c.tot.length - 1, Math.floor(chin / 30))]); return; }
    vui(); k.noi(c.chin); k.viec(''); k.bay(nutChinh(c.nutHoi, () => hoi(k, c.hoi, xong)));
  });
  k.bay(nut(V.nau.chu, lamViec(() => { nau += 1; }, V.nau.noi)), nut(V.xanh.chu, lamViec(() => { xanh += 1; }, V.xanh.noi)), nut(V.nuoc.chu, lamViec(() => { am = Math.min(4, am + 1); }, V.nuoc.noi)), nut(V.dao.chu, lamViec(() => { khi = 3; }, V.dao.noi)), qua);
  ve();
}

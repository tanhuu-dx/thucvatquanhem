// Trạm 3.7: buộc ruy băng ngang tầm vai, kéo mười năm xem ruy băng lên cao hay đứng yên, rồi cưa ngang xem vòng gỗ.
import { lam, nut, nutChinh, thanhKeo, hoi, nen, nhan, nguoi } from './chung-kp.js';
import { keng, vui } from '../loi/am-thanh.js';

export default function lonLen(khung, { thamSo: c, xong }) {
  const k = lam(khung, { moDau: c.moDau, dau: c.viec }); let nam = 0, noi = false, tinh = 0;
  function ve() {
    const cao = 96 + nam * 15, w = 12 + nam * 4.6, y0 = 300, yr = y0 - 60, r = 34 + nam * 6.4, chat = nam > 4 && !noi;
    k.ve(`Năm thứ ${nam}: cây cao hơn, ruy băng vẫn ở chỗ cũ${chat ? ', đang siết thân' : ''}`, nen('#bfe6f7', '#8cc06a', 296) + nguoi('mam', 150, 304, 78) + `<path d="M${320 - w / 2 - 5} ${y0}L${320 - w / 2} ${y0 - cao}H${320 + w / 2}L${320 + w / 2 + 5} ${y0}z" fill="#8a6a4c"/>${[[-0.75, 0, 0.8], [0.75, 0, 0.8], [0, -0.55, 1], [0, 0.25, 0.8]].map(([a, b, s]) => `<ellipse cx="${320 + a * r}" cy="${y0 - cao + b * r}" rx="${r * s}" ry="${r * s * 0.7}" fill="#4f9a4a"/>`).join('')}<path d="M${320 - w / 2 - (chat ? 0 : 3)} ${yr}h${w + (chat ? 0 : 6)}" stroke="#e2342f" stroke-width="${chat ? 7 : 10}"/><path d="M${320 + w / 2} ${yr}l18 -9v18z" fill="#e2342f"/>${chat ? `<ellipse cx="320" cy="${yr - 10}" rx="${w / 2 + 6}" ry="7" fill="#a07a56"/>` : ''}<path d="M440 ${y0}V${yr}M430 ${yr}h20M430 ${y0}h20" stroke="#2f2a20" stroke-width="3"/>${nhan(505, yr + 34, '1 mét', 22)}${nhan(560, 40, `Năm ${nam}`, 24)}`);
  }
  ve();
  k.bay(c.doan.map((x, i) => nut(x, () => { tinh = i; keng(520, 0.1); k.noi(c.keoDi); k.viec(`Em đoán: ${x.toLowerCase()}`); keoNam(); })));
  function keoNam() {
    let da = false; k.bay();
    k.keo(thanhKeo('Số năm', { max: 10, chu: v => `Năm ${v}`, khi: v => {
      nam = v; ve(); keng(260 + v * 30, 0.08);
      const l = c.nam.findLast(x => v >= x.tu); k.noi(l.noi);
      if (v === 10 && !da) { da = true; k.noi(`${tinh === c.dung ? c.trung : c.lech} ${c.siet}`); k.bay(nutChinh(c.nutNoi, () => { noi = true; vui(); ve(); k.noi(c.daNoi); k.keo(); k.bay(nutChinh(c.nutVong, vong)); })); }
    } }));
  }
  function vong() {
    const V = Array.from({ length: 10 }, (_, i) => [148, 137, 121, 110, 96, 84, 66, 52, 40, 22][i]);
    k.ve('Mặt cắt ngang thân gỗ có mười vòng', `<rect width="640" height="340" fill="#e6efda"/><circle cx="320" cy="170" r="160" fill="#6f543c"/>${V.map((r, i) => `<circle cx="320" cy="170" r="${r}" fill="${i % 2 ? '#e3bf8a' : '#f0d6a8'}" stroke="#a87a48" stroke-width="4"/>`).join('')}<circle cx="320" cy="170" r="5" fill="#8a5a34"/>${nhan(560, 60, 'Vỏ', 22)}<path d="M536 66L466 110" stroke="#2f2a20" stroke-width="3"/>`);
    hoi(k, c.hoiVong, () => hoi(k, c.hoiCao, xong));
  }
}

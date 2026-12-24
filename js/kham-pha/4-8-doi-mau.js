// Trạm 4.8: kéo cho ngày trôi, soi hạt màu trong lá: xanh tan đi, vàng có sẵn lộ ra; ở loài khác thì hạt đỏ mới sinh ra. Sau đó xem lớp ngăn ở cuống lá.
import { lam, nutChinh, thanhKeo, hoi, chay, nhan } from './chung-kp.js';
import { ngau } from './ngau-nhien.js';
import { keng, vui } from '../loi/am-thanh.js';

const HAT = (() => { const r = ngau(11), ds = []; for (let t = 0; t < 4000 && ds.length < 58; t++) { const a = r() * 6.283, d = Math.sqrt(r()) * 104, x = Math.cos(a) * d, y = Math.sin(a) * d; if (ds.every(q => Math.hypot(q[0] - x, q[1] - y) > 19)) ds.push([x, y]); } return ds; })();
const pha = (a, b, p) => { const x = i => parseInt(a.slice(1 + i * 2, 3 + i * 2), 16), y = i => parseInt(b.slice(1 + i * 2, 3 + i * 2), 16); return `rgb(${[0, 1, 2].map(i => Math.round(x(i) + (y(i) - x(i)) * p)).join()})`; };
const LA = 'M0 0C-74 -26 -92 -120 0 -206 92 -120 74 -26 0 0z';

export default function doiMau(khung, { thamSo: c, xong }) {
  const k = lam(khung, { moDau: c.moDau, dau: c.viec }); let t = 0, do_ = false;
  const xanh = i => i % 3 !== 0 && (i * 7) % 40 >= t * 4, vang = i => i % 3 === 0, hatDo = i => do_ && i % 3 !== 0 && !xanh(i) && (i * 7) % 40 < (t - 3) * 6;
  const mau = () => { const p = Math.min(1, Math.max(0, (t - 1) / 8)), v = pha('#4f9a45', '#f2c230', p); return do_ && t > 3 ? pha('#a8a23a', '#d8352a', Math.min(1, (t - 3) / 6)) : v; };
  const la = (x, y, g = 0, s = 1) => `<g transform="translate(${x} ${y}) rotate(${g}) scale(${s})"><path d="${LA}" fill="${mau()}"/><path d="M0 26V-190M0 -40l-48 -30M0 -40l48 -30M0 -86l-52 -32M0 -86l52 -32M0 -130l-36 -26M0 -130l36 -26" stroke="#fff6d0" stroke-width="5" stroke-linecap="round" fill="none" opacity=".75"/></g>`;
  function ve() {
    const n = [HAT.filter((_, i) => xanh(i)).length, HAT.filter((_, i) => hatDo(i)).length];
    k.ve(`Ngày thứ ${t * 3}: ${n[0] > 20 ? 'nhiều hạt xanh' : n[0] ? 'ít hạt xanh' : 'hết hạt xanh'}, hạt vàng vẫn còn${n[1] ? ', có hạt đỏ' : ''}`, `<rect width="640" height="340" fill="#dff0f8"/>${la(160, 268)}<path d="M236 170L352 110M236 180L352 236" stroke="#7a5230" stroke-width="3" stroke-dasharray="7 7"/><circle cx="474" cy="170" r="128" fill="#fbfbe6" stroke="#7a5230" stroke-width="13"/>${HAT.map(([x, y], i) => { const m = vang(i) ? '#f2b705' : xanh(i) ? '#3f9444' : hatDo(i) ? '#d42a2a' : null; return m ? `<circle cx="${474 + x}" cy="${170 + y}" r="9.5" fill="${m}"/>` : ''; }).join('')}${nhan(160, 322, `Ngày ${t * 3}`, 22)}`);
  }
  const keo = (loi, roi) => { let da = false; return thanhKeo('Số ngày', { max: 10, value: 0, chu: v => `Ngày ${v * 3}`, khi: v => { t = v; ve(); keng(620 - v * 28, 0.07); k.noi(loi.findLast(x => v >= x.tu).noi); if (v === 10 && !da) { da = true; vui(); roi(); } } }); };
  ve(); k.keo(keo(c.ngay, () => k.bay(nutChinh(c.nutDo, () => { do_ = true; t = 0; ve(); k.bay(); k.noi(c.do[0].noi); k.keo(keo(c.do, () => k.bay(nutChinh(c.nutCuong, cuong)))); }))));
  function veCuong(roi) {
    k.ve(roi > 0 ? 'Chiếc lá rời khỏi cành, vết cuống đã kín' : 'Cuống lá phóng to, có một lớp ngăn sẫm màu', `<rect width="640" height="340" fill="#dff0f8"/><path d="M0 60H640V128H0z" fill="#8a6a4c"/><path d="M0 82H640M0 108H640" stroke="#6f543c" stroke-width="4"/><path d="M290 126h60l-4 34h-52z" fill="#8a6a4c"/><g transform="translate(${roi * 90} ${roi * 210}) rotate(${roi * 40} 320 160)"><path d="M294 164h52l-10 60h-32z" fill="${mau()}"/>${la(320, 214, 180, 0.62)}</g><path d="M290 158h60v9h-60z" fill="#4a2f1d"/>${nhan(470, 176, 'Lớp ngăn', 21)}<path d="M412 170L356 163" stroke="#2f2a20" stroke-width="3"/>`);
  }
  function cuong() { k.keo(); k.viec(''); k.noi(c.cuong); veCuong(0); k.bay(nutChinh(c.nutRoi, () => { k.bay(); keng(420, 0.15); chay(k, 14, 60, veCuong, () => { k.noi(c.roi); k.bay(nutChinh('Đố một câu', () => hoi(k, c.hoi, xong))); }); })); }
}

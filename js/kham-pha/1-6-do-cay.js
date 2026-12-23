// Trạm 1.6: chồng que đo xem cây cao mấy que, rồi rủ bạn nắm tay ôm thân cây xem thân to mấy vòng tay.
import { lam, nut, nutChinh, hoi, cay, nen, nhan } from './chung-kp.js';
import { keng, ngo, vui } from '../loi/am-thanh.js';

const P = 32, X = [110, 290, 500], MAU = ['#e8743b', '#f3c13a'], AO = ['#e8743b', '#3f8fc4', '#e2579a', '#8a63c9', '#4aa35a'];
export default function doCay(khung, { thamSo: c, xong }) {
  const k = lam(khung, { moDau: c.moDau });
  let i = 0, n = 0; const da = [];
  const que = (x, so) => Array.from({ length: so }, (_, j) => `<rect x="${x - 8}" y="${300 - (j + 1) * P + 1}" width="16" height="${P - 2}" rx="5" fill="${MAU[j % 2]}"/>`).join('');
  function ve() {
    k.ve(`${c.cay[i].ten}, đã chồng ${n} que`, nen('#bfe6f7', '#8cc06a', 300) + c.cay.map((t, j) => `<g opacity="${j === i || j in da ? 1 : 0.55}">${cay(t.id, X[j], 304, t.que * P / t.day)}</g>` + (j in da ? que(X[j] + 46, da[j]) : j === i ? que(X[j] + 46, n) : '') + nhan(X[j], 326, j in da ? `${t.ten}: ${da[j]} que` : t.ten, 20)).join(''));
  }
  function doCao() {
    n = 0; ve(); k.viec(c.cay[i].viec);
    k.bay(nut('Thêm một que', () => { if (n < 9) { n++; keng(340 + n * 45, 0.1); ve(); } }), nut('Bớt một que', () => { if (n) { n--; keng(300, 0.08); ve(); } }), nutChinh('Vừa bằng cây rồi', () => {
      const t = c.cay[i];
      if (n !== t.que) { ngo(); k.noi(n < t.que ? c.thieu : c.thua); return; }
      da[i] = n; ve(); keng(740, 0.25); k.noi(t.noi);
      if (++i < c.cay.length) { doCao(); k.noi(`${t.noi} ${c.cayNua}`); } else { i = 2; k.viec(''); k.bay(nutChinh(c.nutOm, () => { i = 0; om(); })); }
    }));
  }
  // Nhìn từ trên xuống: thân cây là hình tròn, mỗi bạn ôm được một phần vòng
  function om() {
    let b = 0; const t = c.om[i];
    const veOm = () => {
      const goc = Math.min(1, b / t.ban) * 360, r = t.r, R = r + 9;
      const vong = Array.from({ length: b }, (_, j) => { const f = 360 / t.ban, a0 = (j * f - 90 + 4) * Math.PI / 180, a1 = ((j + 1) * f - 90 - 4) * Math.PI / 180, g = (a0 + a1) / 2, d = (x, q) => `${320 + Math.cos(q) * x} ${165 + Math.sin(q) * x}`; return `<path d="M${d(R, a0)}A${R} ${R} 0 0 1 ${d(R, g)}A${R} ${R} 0 0 1 ${d(R, a1)}" fill="none" stroke="#f0bf98" stroke-width="11" stroke-linecap="round"/><circle cx="${320 + Math.cos(g) * (R + 20)}" cy="${165 + Math.sin(g) * (R + 20)}" r="21" fill="${AO[j]}"/><circle cx="${320 + Math.cos(g) * (R + 16)}" cy="${165 + Math.sin(g) * (R + 16)}" r="13" fill="#3a2a20"/>`; }).join('');
      k.ve(`Nhìn từ trên xuống: thân ${t.ten}, ${b} bạn đang ôm`, `<rect width="640" height="340" fill="#a5d07c"/><circle cx="320" cy="165" r="${r}" fill="#8a6a4c"/><circle cx="320" cy="165" r="${r * 0.8}" fill="#a98662"/>${vong}${nhan(110, 40, t.ten, 26)}${nhan(320, 320, goc >= 360 ? `Khép vòng rồi: ${b} bạn` : `${b} bạn`, 24)}`);
    };
    veOm(); k.viec(t.viec); k.noi(t.moi);
    k.bay(nutChinh('Thêm một bạn', () => {
      b++; keng(420 + b * 80, 0.15); veOm();
      if (b < t.ban) { k.noi(t.chua); return; }
      k.noi(t.du); vui(); k.viec('');
      k.bay(nutChinh(i + 1 < c.om.length ? 'Sang cây kia' : 'So hai cây', () => { if (++i < c.om.length) om(); else hoi(k, c.hoi, xong); }));
    }));
  }
  doCao();
}

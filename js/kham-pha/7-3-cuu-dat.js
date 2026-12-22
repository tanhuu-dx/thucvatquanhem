// Trạm 7.3: bốn mùa chăm mảnh đất ốm. Mỗi việc làm đổi sức khỏe của đất; chưa khỏe thì làm lại từ đầu.
import { tao, bongThoai, veCanh } from '../man-hinh/chung.js';
import { keng, ngo, vui } from '../loi/am-thanh.js';

function dat(k) {
  const p = k / 100, mau = [201, 154, 99].map((v, i) => Math.round(v + ([84, 52, 32][i] - v) * p)), nut = k < 45, cay = Math.max(0, Math.round((k - 10) / 15)), giun = k >= 70 ? 3 : k >= 50 ? 1 : 0;
  return `<svg viewBox="0 0 400 230" role="img" aria-label="Đất ${k < 30 ? 'nứt nẻ, bạc màu' : k < 60 ? 'đang khá lên' : k < 85 ? 'nâu hơn, có cây xanh' : 'nâu sẫm, tơi xốp, nhiều cây xanh và giun'}"><rect width="400" height="230" fill="#dff0f6"/><rect y="110" width="400" height="120" fill="rgb(${mau})"/>${nut ? '<path d="M30 112l22 34 -10 40M120 112l-12 26 20 30M210 112l18 40 -14 44M300 112l-16 30 22 36M364 112l10 40" stroke="#6d4429" stroke-width="5" fill="none"/>' : ''}
    ${Array.from({ length: Math.round(p * 34) }, (_, i) => `<circle cx="${10 + (i * 71) % 384}" cy="${126 + (i * 37) % 96}" r="${3 + i % 3}" fill="#2f1d12"/>`).join('')}
    ${Array.from({ length: 6 }, (_, i) => { const x = 40 + i * 64, s = i < cay ? 0.6 + p * 0.7 : 0; return s ? `<g transform="translate(${x} 112) scale(${s})"><path d="M0 0V-56" stroke="#5d9a4c" stroke-width="6"/><path d="M0 -20C-20 -20 -32 -32 -34 -46 -16 -46 -4 -38 0 -20zM0 -34C20 -34 32 -46 34 -60 16 -60 4 -52 0 -34z" fill="#4f9a48"/><path d="M0 0l-14 26M0 0v32M0 0l14 26" stroke="#e8d3ad" stroke-width="4" fill="none"/></g>` : `<path d="M${x} 112q2 -18 -8 -26" stroke="#b39a4a" stroke-width="4" fill="none"/>`; }).join('')}
    ${Array.from({ length: giun }, (_, i) => `<path d="M${70 + i * 124} 190q12 -18 24 0t24 0" stroke="#e39a9a" stroke-width="9" fill="none" stroke-linecap="round"/>`).join('')}</svg>`;
}
export default function cuuDat(khung, { thamSo: c, xong }) {
  const mam = bongThoai('mam', 'Mầm', c.moDau), san = tao('div', { class: 'nha-bep' }), nut = tao('div', { class: 'tum' });
  const vach = tao('span', {}), chu = tao('strong', {}), do_ = tao('div', { class: 'suc-dat' }, chu, tao('div', { class: 'ong-do' }, vach));
  khung.append(mam.el, san, do_, nut); let k = c.dau;
  const ve = () => { san.innerHTML = dat(k); vach.style.width = `${k}%`; chu.textContent = `Sức khỏe của đất: ${k}/100`; };
  const chinh = (t, viec) => { nut.replaceChildren(tao('button', { class: 'nut chinh to', type: 'button', onclick: viec }, t)); nut.firstChild.focus({ preventScroll: true }); };
  function mua(i) {
    const m = c.mua[i]; if (i) mam.noi(m.ke);
    nut.replaceChildren(...m.chon.map(x => tao('button', { class: 'nut to', type: 'button', onclick: () => {
      k = Math.max(5, Math.min(100, k + x.d)); ve(); veCanh(khung); mam.noi(x.kq); x.d > 0 ? keng(700, 0.2) : ngo();
      chinh(i + 1 < c.mua.length ? 'Sang mùa sau' : 'Xem đất ra sao', () => i + 1 < c.mua.length ? mua(i + 1) : ket());
    } }, x.chu)));
  }
  function ket() {
    if (k >= c.dich) { vui(); mam.noi(c.khoe); nut.replaceChildren(); xong(); return; }
    ngo(); mam.noi(c.chua); chinh('Làm lại bốn mùa', () => { k = c.dau; ve(); mam.noi(c.moDau); mua(0); });
  }
  ve(); mua(0);
}

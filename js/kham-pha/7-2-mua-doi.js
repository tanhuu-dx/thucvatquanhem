// Trạm 7.2: cùng một cơn mưa trên đồi trọc và đồi có cây; rồi tìm cách giữ đất cho đồi trọc.
import { tao, bongThoai, veCanh } from '../man-hinh/chung.js';
import { hinh } from '../loi/to-khoi.js';
import { keng, ngo, vui } from '../loi/am-thanh.js';

const cay = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0q-10 12 -16 22M0 0v26M0 0q10 12 16 22" fill="none" stroke="#c99a63" stroke-width="3"/><image href="tranh/cay/xoai-vuon.webp" x="-38" y="-70" width="76" height="76" preserveAspectRatio="xMidYMax meet"/></g>`;
// mat: phần đất bị cuốn đi (0..1); lop: troc | cay | rom | co | bac
function doi(lop, mua, mat) {
  const h = mat * 34, dinh = 64 + h, duong = lop === 'bac' ? `M0 ${dinh}H70V${dinh + 34}H120V${dinh + 68}H170V${dinh + 102}H214V220H0z` : `M0 ${dinh}Q70 ${dinh - 14} 120 ${dinh + 52}T226 206V220H0z`;
  const phu = { cay: cay(26, 66, 0.9) + cay(74, 72, 1) + cay(122, 116, 0.95) + cay(168, 160, 0.8), rom: Array.from({ length: 26 }, (_, i) => `<path d="M${4 + i * 8} ${64 + (i > 8 ? (i - 8) * 8 : 0) + (i % 3) * 5}l12 ${(i % 3) * 4 - 4}" stroke="#e8c45a" stroke-width="5" stroke-linecap="round"/>`).join(''), co: [30, 84, 128, 170].map((x, i) => `<g transform="translate(${x} ${[66, 84, 124, 160][i]})">${[-12, -5, 0, 5, 12].map(d => `<path d="M0 0Q${d} -18 ${d * 1.6} -30" stroke="#3f8a3c" stroke-width="4" fill="none"/>`).join('')}${[-6, 0, 6].map(d => `<path d="M0 0L${d} 44" stroke="#c99a63" stroke-width="3"/>`).join('')}</g>`).join(''), bac: [[8, 0], [30, 0], [52, 0], [82, 34], [104, 34], [132, 68], [156, 68], [184, 102], [204, 102]].map(([x, y]) => `<path d="M${x} ${dinh + y}v-14M${x} ${dinh + y}q-5 -6 -7 -12M${x} ${dinh + y}q5 -6 7 -12" stroke="#3f8a3c" stroke-width="3" fill="none"/>`).join('') }[lop] ?? '';
  const ranh = mat > 0.5 ? `<path d="M40 ${dinh}Q56 130 44 220M96 ${dinh + 22}Q104 150 96 220M150 152Q150 190 158 220" stroke="#c99a63" stroke-width="9" fill="none" stroke-linecap="round"/>` : '';
  const nuoc = mua ? `rgb(${[207, 234, 245].map((v, i) => Math.round(v + ([128, 84, 50][i] - v) * mat))})` : '#eef8fb';
  return `<svg viewBox="0 0 320 240" role="img" aria-label="${mua ? `Nước chảy xuống ${mat > 0.6 ? 'đục ngầu' : mat > 0.25 ? 'hơi đục' : 'gần như trong'}` : 'Ngọn đồi chưa có mưa'}"><rect width="320" height="240" fill="${mua ? '#b9cad4' : '#dff0f6'}"/><path d="${duong}" fill="${lop === 'cay' ? '#8f6a44' : '#8a5a3b'}"/>${ranh}${phu}<path d="M236 160h70v66a8 8 0 0 1 -8 8h-54a8 8 0 0 1 -8 -8z" fill="#fff"/>${mua ? `<path d="M240 178h62v48a6 6 0 0 1 -6 6h-50a6 6 0 0 1 -6 -6z" fill="${nuoc}"/><rect x="240" y="${230 - mat * 24}" width="62" height="${mat * 24}" fill="#5b3a24"/>` : ''}<path d="M236 160v66a8 8 0 0 0 8 8h54a8 8 0 0 0 8 -8v-66" fill="none" stroke="#5d6b72" stroke-width="4"/>${mua ? Array.from({ length: 20 }, (_, i) => `<path class="hat-mua" style="animation-delay:${(i * 0.17) % 0.9}s" d="M${(i * 41) % 316} ${8 + (i * 29) % 60}l-5 16" stroke="#4f86a8" stroke-width="3" stroke-linecap="round"/>`).join('') : ''}</svg>`;
}
export default function muaDoi(khung, { thamSo: c, xong }) {
  const mam = bongThoai('mam', 'Mầm', c.moDau), san = tao('div', { class: 'hai-doi' }), nut = tao('div', { class: 'tum' });
  khung.append(mam.el, san, nut);
  const o = (ten, svg) => { const d = tao('div', { class: 'o-doi' }), v = tao('div', {}); v.innerHTML = svg; d.append(tao('strong', {}, ten), v); return d; };
  const bay = (mua, a, b) => san.replaceChildren(o('Đồi trọc', doi('troc', mua, a)), o('Đồi có cây', doi('cay', mua, b)));
  bay(false, 0, 0);
  nut.append(...c.doan.map((x, i) => tao('button', { class: 'nut to', type: 'button', onclick: () => {
    veCanh(khung); bay(true, 0.95, 0.08); mam.noi(`${i === c.dung ? c.trung : c.lech} ${c.ketMua}`); keng(360, 0.4);
    nut.replaceChildren(tao('button', { class: 'nut chinh to', type: 'button', onclick: cuu }, c.nutCuu)); nut.firstChild.focus({ preventScroll: true });
  } }, x)));
  function cuu() {
    const da = new Set(); mam.noi(c.cuu); san.className = 'hai-doi mot'; san.replaceChildren(o('Đồi trọc của ông', doi('troc', false, 0.3)));
    const so = tao('ul', { class: 'ds-tim', 'aria-label': 'Đất bị cuốn trôi' }, c.cach.map(x => tao('li', { 'data-c': x.id }, `${x.ten}: ?`)));
    nut.replaceChildren(...c.cach.map(x => tao('button', { class: 'nut to', type: 'button', onclick: e => {
      veCanh(khung); san.replaceChildren(o(x.ten, doi(x.id, true, x.mat))); mam.noi(x.kq); x.mat > 0.5 ? ngo() : keng(700, 0.2);
      const li = so.querySelector(`[data-c=${x.id}]`); li.textContent = `${x.ten}: ${x.muc}`; li.classList.add('co'); e.currentTarget.classList.add('da-thu'); da.add(x.id);
      if (da.size === c.cach.length) { vui(); nut.replaceChildren(); mam.noi(`${x.kq} ${c.het}`); xong(); }
    } }, x.ten))); nut.after(so);
  }
}

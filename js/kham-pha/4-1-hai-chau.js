// Trạm 4.1: phòng thí nghiệm hai chậu. Chỉ khi hai chậu khác nhau đúng một điều thì mới rút ra được kết luận.
import { tao, bongThoai } from '../man-hinh/chung.js';
import { keng, ngo } from '../loi/am-thanh.js';

export default function haiChau(khung, { thamSo: c, xong }) {
  const mam = bongThoai('mam', 'Mầm', c.moDau), co = new Set(c.yeuTo.map(y => y.id)), thay = new Set();
  const hinh = ten => tao('img', { src: 'tranh/chau/non.webp', alt: `${ten}: cây đậu non` });
  const anhA = hinh('Chậu A'), anhB = hinh('Chậu B');
  const kyHieu = tao('div', { class: 'ky-hieu' }), kyHieuA = tao('div', { class: 'ky-hieu' });
  const bieu = (y, mat) => tao('img', { src: `tranh/mon/${y.anh}.webp`, alt: `${mat ? 'không có' : 'có'} ${y.ten.toLowerCase()}`, class: mat ? 'mat' : '' });
  kyHieuA.append(...c.yeuTo.map(y => bieu(y, false)));
  const san = tao('div', { class: 'ban-tn' },
    tao('div', { class: 'o-tn' }, tao('strong', {}, 'Chậu A'), kyHieuA, anhA),
    tao('div', { class: 'o-tn' }, tao('strong', {}, 'Chậu B'), kyHieu, anhB));
  const nut = c.yeuTo.map(y => tao('button', { class: 'nut yeu-to', type: 'button', 'aria-pressed': 'false', onclick: e => {
    co.has(y.id) ? co.delete(y.id) : co.add(y.id); e.currentTarget.setAttribute('aria-pressed', String(!co.has(y.id)));
    keng(co.has(y.id) ? 560 : 400, 0.1); non(); mam.noi(co.has(y.id) ? `Chậu B lại có ${y.ten.toLowerCase()} rồi.` : y.bo);
  } }, y.nut));
  const so = tao('ul', { class: 'ds-tim', 'aria-label': 'Sổ thí nghiệm' }, c.yeuTo.map(y => tao('li', { 'data-yeu-to': y.id }, y.ten)));
  const chay = tao('button', { class: 'nut chinh to', type: 'button', onclick: cho }, c.nutChay);
  khung.append(mam.el, san, tao('p', { class: 'giua phu' }, 'Chậu A có đủ cả. Chậu B thì em bỏ bớt:'), tao('div', { class: 'tum' }, nut), tao('p', { class: 'giua' }, chay), tao('p', { class: 'giua phu' }, 'Sổ thí nghiệm:'), so);
  function ve() { kyHieu.replaceChildren(...c.yeuTo.map(y => bieu(y, !co.has(y.id)))); }
  function non() { for (const [a, t] of [[anhA, 'A'], [anhB, 'B']]) { a.src = 'tranh/chau/non.webp'; a.alt = `Chậu ${t}: cây đậu non`; } ve(); }
  function cho() {
    const thieu = c.yeuTo.filter(y => !co.has(y.id)), y = thieu[0];
    anhA.src = 'tranh/chau/khoe.webp'; anhA.alt = 'Chậu A: cây xanh tốt';
    anhB.src = `tranh/chau/${!y ? 'khoe' : thieu.length > 1 ? 'yeu' : y.kq}.webp`; anhB.alt = !y ? 'Chậu B: cây xanh tốt' : thieu.length > 1 ? 'Chậu B: cây rất yếu' : `Chậu B: ${y.ta}`;
    san.classList.remove('lon-len'); void san.offsetWidth; san.classList.add('lon-len');
    if (khung.getBoundingClientRect().top < 0) khung.scrollIntoView({ block: 'start' });
    if (thieu.length !== 1) { ngo(); mam.noi(y ? c.nhieu.replace('{x}', thieu.map(t => t.ten.toLowerCase()).join(' hay thiếu ')) : c.giong); return; }
    keng(740, 0.25); thay.add(y.id); so.querySelector(`[data-yeu-to="${y.id}"]`).classList.add('co');
    mam.noi(`${y.thay} ${thay.size === 3 ? c.du : thay.size < 3 ? c.nua : ''}`.trim());
    if (thay.size >= 3) xong();
  }
  ve();
}

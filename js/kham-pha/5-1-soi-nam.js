// Trạm 5.1: soi bốn bộ phận của cây nấm rơm, so nấm với cây xanh, rồi xem bào tử bay đi mọc nấm mới.
import { tao, bongThoai } from '../man-hinh/chung.js';
import { keng, ngo } from '../loi/am-thanh.js';

export default function soiNam(khung, { thamSo: c, xong }) {
  const mam = bongThoai('mam', 'Mầm', c.moDau), san = tao('div', { class: 'san-nam' }), nut = tao('div', { class: 'tum' });
  const anh = tao('img', { src: 'tranh/cay/nam-rom.svg', alt: 'Nấm rơm mọc trên rơm, dưới rơm có nhiều sợi trắng' });
  const thay = new Set();
  const cham = c.boPhan.map((b, i) => tao('button', { class: 'cham-soi', type: 'button', style: `left:${b.x}%;top:${b.y}%`, 'aria-label': b.ten, onclick: e => {
    keng(520 + i * 60, 0.15); mam.noi(b.noi); thay.add(i); e.currentTarget.classList.add('thay'); e.currentTarget.textContent = '✓';
    if (thay.size === c.boPhan.length && !nut.firstChild) nut.append(tao('button', { class: 'nut chinh to', type: 'button', onclick: () => so(0) }, 'So nấm với cây xanh'));
  } }, String(i + 1)));
  san.append(anh, ...cham); khung.append(mam.el, san, nut);
  function so(i) {
    const q = c.so[i]; mam.noi(q.hoi);
    san.className = 'cap-so'; san.replaceChildren(...[['mon/m-namrom.svg', 'Nấm rơm'], ['cay/ca-chua.svg#vuon', 'Cây cà chua']].map(([s, t]) => tao('div', { class: 'the' }, tao('img', { src: `tranh/${s}`, alt: '' }), tao('strong', {}, t))));
    nut.replaceChildren(...[['nam', 'Nấm'], ['cay', 'Cây cà chua'], ['ca', 'Cả hai']].map(([id, chu]) => tao('button', { class: 'nut to', type: 'button', onclick: () => {
      if (id !== q.dap) { ngo(); mam.noi(q.goiY); return; }
      keng(740, 0.25); mam.noi(q.dung);
      nut.replaceChildren(tao('button', { class: 'nut chinh to', type: 'button', onclick: () => i + 1 < c.so.length ? so(i + 1) : baoTu() }, i + 1 < c.so.length ? 'Câu nữa' : c.nutBaoTu)); nut.firstChild.focus({ preventScroll: true });
    } }, chu)));
  }
  function baoTu() {
    mam.noi(c.baoTu.moDau); san.className = 'san-nam bay';
    san.replaceChildren(anh, ...Array.from({ length: 22 }, (_, i) => tao('span', { class: 'bao-tu', style: `--n:${i};--x:${(i * 37) % 100};--y:${(i * 53) % 60}` })));
    const con = tao('img', { class: 'nam-con', src: 'tranh/mon/m-namrom.svg', alt: 'Một cây nấm rơm mới mọc' });
    nut.replaceChildren(tao('button', { class: 'nut chinh to', type: 'button', onclick: e => { e.currentTarget.remove(); keng(700, 0.3); san.classList.remove('bay'); san.append(con); mam.noi(c.baoTu.ket); xong(); } }, 'Chờ vài ngày'));
  }
}

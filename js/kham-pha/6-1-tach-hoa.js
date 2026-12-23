// Trạm 6.1: tách bông hoa từ ngoài vào trong, rồi đoán xem thiếu phần nào thì chắc chắn không có quả.
import { tao, bongThoai } from '../man-hinh/chung.js';
import { keng, ngo, vui } from '../loi/am-thanh.js';

const LOP = ['cuong', 'canh', 'nhi', 'nhuy', 'dai'];
export default function tachHoa(khung, { thamSo: c, xong }) {
  const mam = bongThoai('mam', 'Mầm', c.moDau), nut = tao('div', { class: 'tum' });
  const lop = Object.fromEntries(LOP.map(id => [id, tao('img', { src: `tranh/hoa/${id}.webp`, alt: '', class: `lop-${id}` })]));
  const hoa = tao('div', { class: 'hoa-lop', role: 'img', 'aria-label': 'Bông hoa bổ dọc, thấy được từng lớp' }, LOP.map(id => lop[id]));
  const khay = tao('div', { class: 'khay-lop' }, c.phan.map(p => tao('div', { class: 'o-lop', 'data-o': p.id }, tao('span', {}, '?'))));
  khung.append(mam.el, tao('div', { class: 'ban-hoa' }, hoa, khay), nut);
  let da = 0;
  const thuTu = c.phan.map(p => p.id);
  nut.append(...[2, 0, 3, 1].map(i => c.phan[i]).map(p => tao('button', { class: 'nut to', type: 'button', onclick: e => {
    if (p.id !== thuTu[da]) { ngo(); mam.noi(c.trong.replace('{x}', p.ten.toLowerCase())); lop[p.id].classList.remove('lac'); void lop[p.id].offsetWidth; lop[p.id].classList.add('lac'); return; }
    keng(480 + da * 70, 0.18); lop[p.id].classList.add('roi');
    khay.querySelector(`[data-o=${p.id}]`).replaceChildren(tao('img', { src: `tranh/hoa/${p.id}.webp`, alt: '' }), tao('strong', {}, p.ten));
    mam.noi(p.noi); da++; const truoc = e.currentTarget.nextElementSibling ?? e.currentTarget.previousElementSibling; e.currentTarget.remove(); truoc?.focus({ preventScroll: true });
    if (da === c.phan.length) { nut.append(tao('button', { class: 'nut chinh to', type: 'button', onclick: hoi }, c.nutHoi)); nut.firstChild.focus({ preventScroll: true }); }
  } }, p.ten)));
  function hoi() {
    keng(600, 0.15); LOP.forEach(id => lop[id].classList.remove('roi', 'lac')); khay.remove(); mam.noi(c.hoi);
    nut.replaceChildren(...c.phan.map(p => tao('button', { class: 'nut to', type: 'button', onclick: e => {
      LOP.forEach(id => lop[id].classList.toggle('roi', id === p.id)); mam.noi(p.thieu);
      if (p.id !== 'nhuy') { ngo(); e.currentTarget.classList.add('da-thu'); return; }
      vui(); nut.replaceChildren(); xong();
    } }, `Bỏ ${p.ten.toLowerCase()}`)));
  }
}

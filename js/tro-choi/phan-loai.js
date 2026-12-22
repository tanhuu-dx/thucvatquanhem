// Trò phân loại: đưa từng món vào đúng giỏ. Một món có thể hợp nhiều giỏ (gio là mảng).
import { tao, bongThoai } from '../man-hinh/chung.js';
import { keoTha } from '../loi/keo-tha.js';
import { keng, ngo } from '../loi/am-thanh.js';

export default function phanLoai(khung, { loiMo, gio, mon, xong }) {
  const mam = bongThoai('mam', 'Mầm', loiMo);
  let con = mon.length;
  const khay = tao('div', { class: 'khay', role: 'group', 'aria-label': 'Các món' }, mon.map((m, i) =>
    tao('button', { class: 'mon', type: 'button', 'data-vat': i, 'aria-pressed': 'false' }, tao('img', { src: `tranh/mon/${m.id}.svg`, alt: '', draggable: 'false' }), m.ten)));
  const cacGio = tao('div', { class: 'cac-gio' }, gio.map(g =>
    tao('button', { class: 'gio', type: 'button', 'data-dich': g.id }, tao('span', { class: 'ten-gio' }, g.ten), tao('span', { class: 'trong-gio' }))));
  khung.append(mam.el, khay, cacGio);
  keoTha({
    khung,
    khiChon(vat) { keng(500, 0.08); mam.noi(`${mon[vat.dataset.vat].ten}. Bạn đưa vào giỏ nào?`); },
    khiTha(vat, dich) {
      const m = mon[vat.dataset.vat];
      if (!m.gio.includes(dich.dataset.dich)) {
        ngo(); mam.noi(m.goiY);
        vat.classList.remove('lac'); void vat.offsetWidth; vat.classList.add('lac');
        return;
      }
      keng(720, 0.2); mam.noi(m.dung);
      dich.querySelector('.trong-gio').append(tao('img', { src: `tranh/mon/${m.id}.svg`, alt: m.ten }));
      const ke = vat.nextElementSibling ?? vat.previousElementSibling;
      vat.remove(); ke?.focus({ preventScroll: true });
      if (!--con) { khay.remove(); xong(); }
    },
  });
}

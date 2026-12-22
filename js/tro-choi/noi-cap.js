// Trò nối cặp: kéo (hoặc chạm chọn) từng bạn bên trên tới đúng ô bên dưới. cap: [{ a:{anh,ten}, b, dung, goiY }]
import { tao, bongThoai } from '../man-hinh/chung.js';
import { keoTha } from '../loi/keo-tha.js';
import { keng, ngo } from '../loi/am-thanh.js';

export default function noiCap(khung, { loiMo, cap, xong }) {
  const mam = bongThoai('mam', 'Mầm', loiMo), n = cap.length;
  const tron = cap.map((_, i) => i).sort((a, b) => ((a * 5 + 2) % (n + 1)) - ((b * 5 + 2) % (n + 1)) || b - a);
  let con = n;
  const khay = tao('div', { class: 'khay', role: 'group', 'aria-label': 'Các bạn cần nối' }, cap.map((c, i) =>
    tao('button', { class: 'mon', type: 'button', 'data-vat': i, 'aria-pressed': 'false' }, tao('img', { src: `tranh/${c.a.anh}`, alt: '', draggable: 'false' }), c.a.ten)));
  khung.append(mam.el, khay, tao('div', { class: 'cac-noi' }, tron.map(i =>
    tao('button', { class: 'gio o-noi', type: 'button', 'data-dich': i }, tao('span', { class: 'trong-gio' }), tao('span', {}, cap[i].b)))));
  keoTha({
    khung,
    khiChon(vat) { keng(500, 0.08); mam.noi(`${cap[vat.dataset.vat].a.ten}. Bạn nối với ô nào?`); },
    khiTha(vat, dich) {
      const c = cap[vat.dataset.vat];
      if (dich.classList.contains('da-hoi')) { mam.noi('Ô này có bạn rồi. Tìm ô khác nhé!'); return; }
      if (vat.dataset.vat !== dich.dataset.dich) { ngo(); mam.noi(c.goiY); vat.classList.remove('lac'); void vat.offsetWidth; vat.classList.add('lac'); return; }
      keng(720, 0.2); mam.noi(c.dung);
      dich.classList.add('da-hoi'); dich.querySelector('.trong-gio').append(tao('img', { src: `tranh/${c.a.anh}`, alt: c.a.ten }));
      const ke = vat.nextElementSibling ?? vat.previousElementSibling; vat.remove(); ke?.focus({ preventScroll: true });
      if (!--con) { khay.remove(); xong(); }
    },
  });
}

// Trò sắp thứ tự: đặt từng bước vào đúng ô số. Kéo thả hoặc chạm chọn rồi chạm ô.
import { tao, bongThoai } from '../man-hinh/chung.js';
import { keoTha } from '../loi/keo-tha.js';
import { keng, ngo } from '../loi/am-thanh.js';

export default function sapThuTu(khung, { loiMo, buoc, xong }) {
  const mam = bongThoai('mam', 'Mầm', loiMo);
  const n = buoc.length, tron = buoc.map((_, i) => i).sort((a, b) => ((a * 7 + 3) % (n + 1)) - ((b * 7 + 3) % (n + 1)) || b - a);
  let ke = 0;
  khung.append(mam.el,
    tao('div', { class: `day-buoc ${n === 4 ? 'bon' : ''}` }, buoc.map((_, i) => tao('button', { class: 'gio o-buoc', type: 'button', 'data-dich': i }, tao('span', { class: 'ten-gio' }, `Bước ${i + 1}`), tao('span', { class: 'trong-gio' })))),
    tao('div', { class: 'khay' }, tron.map(i => tao('button', { class: 'mon', type: 'button', 'data-vat': i, 'aria-pressed': 'false' }, tao('img', { src: `tranh/mon/${buoc[i].id}.webp`, alt: '', draggable: 'false' }), buoc[i].ten))));
  keoTha({ khung, khiTha(vat, dich) {
    const v = +vat.dataset.vat, d = +dich.dataset.dich, b = buoc[v];
    if (v !== d) { ngo(); mam.noi(v < d ? b.quaMuon : b.quaSom); vat.classList.remove('lac'); void vat.offsetWidth; vat.classList.add('lac'); return; }
    keng(720, 0.2); mam.noi(b.dung);
    dich.querySelector('.trong-gio').append(tao('img', { src: `tranh/mon/${b.id}.webp`, alt: '' }), b.ten); dich.classList.add('da-hoi');
    const tiep = vat.nextElementSibling ?? vat.previousElementSibling; vat.remove(); tiep?.focus({ preventScroll: true });
    if (++ke === n) xong();
  } });
}

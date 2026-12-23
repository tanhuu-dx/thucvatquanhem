// Trò phân loại: đưa từng món vào đúng giỏ. caRe: hiện cả phần rễ của cây. gio là mảng; khi nhieuGio, món phải vào đủ mọi giỏ của nó.
import { tao, bongThoai } from '../man-hinh/chung.js';
import { keoTha } from '../loi/keo-tha.js';
import { keng, ngo } from '../loi/am-thanh.js';

export default function phanLoai(khung, { loiMo, gio, mon, xong, thuMuc = 'mon', nhieuGio = false, caRe = false }) {
  const mam = bongThoai('mam', 'Mầm', loiMo);
  let con = mon.length;
  const anh = (m, alt = '') => tao('img', { src: thuMuc === 'cay' ? `tranh/cay/${m.id}${caRe ? '' : '-vuon'}.webp` : `tranh/${thuMuc}/${m.id}.webp`, alt, draggable: 'false' });
  const da = {};
  const khay = tao('div', { class: 'khay', role: 'group', 'aria-label': 'Các món' }, mon.map((m, i) =>
    tao('button', { class: 'mon', type: 'button', 'data-vat': i, 'aria-pressed': 'false' }, anh(m), m.ten)));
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
      const g = dich.dataset.dich, daVao = da[m.id] ??= new Set();
      if (daVao.has(g)) { mam.noi('Bạn ấy ở giỏ này rồi. Còn chỗ khác nữa!'); return; }
      daVao.add(g); keng(720, 0.2);
      mam.noi(typeof m.dung === 'object' ? m.dung[g] : m.dung);
      dich.querySelector('.trong-gio').append(anh(m, m.ten));
      if (nhieuGio && daVao.size < m.gio.length) { vat.append(tao('span', { class: 'con-nua' }, 'Còn 1 chỗ')); return; }
      const ke = vat.nextElementSibling ?? vat.previousElementSibling;
      vat.remove(); ke?.focus({ preventScroll: true });
      if (!--con) { khay.remove(); xong(); }
    },
  });
}

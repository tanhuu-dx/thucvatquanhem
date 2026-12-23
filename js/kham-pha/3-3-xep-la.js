// Trạm 3.3: bé tự chọn cách chia, xếp sáu chiếc lá; đổi cách chia thì nhóm cũng đổi.
import { tao, bongThoai } from '../man-hinh/chung.js';
import phanLoai from '../tro-choi/phan-loai.js';
import { keng } from '../loi/am-thanh.js';

export default function xepLa(khung, { thamSo: c, xong }) {
  const da = new Map(), mot = tao('div'); khung.append(mot);
  function chon() {
    const dom = bongThoai('dom', 'Đốm', da.size ? c.nua : c.moDau);
    const bo = tao('div', { class: 'khay bo-la', 'aria-hidden': 'true' }, c.la.map(l => tao('span', { class: 'mon' }, tao('img', { src: `tranh/mon/${l.id}.webp`, alt: '' }), l.ten)));
    const nut = tao('div', { class: 'nut-gio hai' }, c.cach.map(k => tao('button', { class: 'nut to', type: 'button', onclick: () => { keng(560, 0.12); xep(k); } }, `${da.has(k.id) ? '✓ ' : ''}${k.ten}`)));
    mot.replaceChildren(dom.el, bo, nut, nhom());
    if (da.size) nut.querySelector('button').focus({ preventScroll: true });
  }
  // Bảng ghi lại mỗi cách chia đã cho ra những nhóm nào
  function nhom() {
    return tao('div', { class: 'bang-nhom' }, [...da.values()].map(k => tao('div', { class: 'the' }, tao('strong', {}, k.ten), k.gio.map(g => tao('p', {}, `${g.ten}: `, c.la.filter(l => l[k.id] === g.id).map(l => tao('img', { src: `tranh/mon/${l.id}.webp`, alt: l.ten })))))));
  }
  function xep(k) {
    const cho = tao('div'); mot.replaceChildren(cho);
    phanLoai(cho, { loiMo: k.hoi, gio: k.gio, mon: c.la.map(l => ({ id: l.id, ten: l.ten, gio: [l[k.id]], dung: k.dung[l[k.id]], goiY: k.goiY })), xong() {
      da.set(k.id, k);
      const nut = tao('button', { class: 'nut chinh to', type: 'button', onclick: chon }, da.size < c.cach.length ? 'Chia cách khác xem' : 'Xem các nhóm');
      cho.append(tao('p', { class: 'giua' }, nut)); nut.focus({ preventScroll: true });
      if (da.size >= 2) { cho.append(nhom()); xong(); }
    } });
  }
  chon();
}

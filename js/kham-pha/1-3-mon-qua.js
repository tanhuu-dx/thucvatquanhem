// Trạm 1.3: đưa cây về các khu theo món quà (một cây có thể thuộc nhiều khu), rồi chọn cây giúp Ông khi cần.
import { tao, bongThoai } from '../man-hinh/chung.js';
import { keng, ngo } from '../loi/am-thanh.js';
import phanLoai from '../tro-choi/phan-loai.js';

export default function monQua(khung, { thamSo: c, xong }) {
  const mot = tao('div');
  khung.append(mot);
  phanLoai(mot, { ...c.xep, thuMuc: 'cay', nhieuGio: true, xong() {
    const ong = bongThoai('ong', 'Ông', c.nhoGiup.mo);
    const nut = tao('button', { class: 'nut chinh to', type: 'button', onclick: () => lan(0) }, c.nhoGiup.nut);
    const cho = tao('div', { class: 'giua' }, nut);
    mot.append(ong.el, cho); ong.el.scrollIntoView({ block: 'nearest' });
    function lan(i) {
      const v = c.nhoGiup.viec[i];
      mot.replaceChildren(ong.el, tao('div', { class: 'canh-viec', role: 'img', 'aria-label': v.ta }, tao('img', { src: 'tranh/ong.webp', alt: '' }), tao('img', { class: 'qua-cho trong', src: `tranh/cay/${c.xep.mon[0].id}-vuon.webp`, alt: '' })), cho);
      ong.noi(v.ke);
      cho.replaceChildren(tao('div', { class: 'khay' }, c.xep.mon.map(m => tao('button', { class: 'mon', type: 'button', onclick: e => {
        const kq = v.duoc[m.id];
        if (!kq) { ngo(); ong.noi(v.chua[m.id] ?? v.chuaChung); e.currentTarget.classList.add('lac'); const b = e.currentTarget; setTimeout(() => b.classList.remove('lac'), 400); return; }
        keng(760, 0.25); ong.noi(kq);
        const q = mot.querySelector('.qua-cho'); q.src = `tranh/cay/${m.id}-vuon.webp`; q.classList.replace('trong', 'moc');
        cho.replaceChildren();
        if (i + 1 < c.nhoGiup.viec.length) cho.append(tao('button', { class: 'nut chinh to', type: 'button', onclick: () => lan(i + 1) }, 'Giúp ông việc nữa'));
        else xong();
        cho.querySelector('button')?.focus({ preventScroll: true });
      } }, tao('img', { src: `tranh/cay/${m.id}-vuon.webp`, alt: '' }), m.ten))));
    }
  } });
}

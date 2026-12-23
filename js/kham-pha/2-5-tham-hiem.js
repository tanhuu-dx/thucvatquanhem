// Trạm 2.5: tập quan sát trên cây bàng trong sân trường, ghi thành phiếu, rồi in phiếu trống mang ra ngoài.
import { tao, bongThoai } from '../man-hinh/chung.js';
import timTranh from '../tro-choi/tim-tranh.js';
import { keng, ngo } from '../loi/am-thanh.js';

export default function thamHiem(khung, { thamSo: c, xong }) {
  const mot = tao('div'); khung.append(mot);
  timTranh(mot, { ...c.tim, xong() {
    const tiep = tao('button', { class: 'nut chinh to', type: 'button', onclick: ghi }, c.nutGhi);
    mot.append(tao('p', { class: 'giua' }, tiep)); tiep.focus({ preventScroll: true });
  } });
  function ghi() {
    const mam = bongThoai('mam', 'Mầm', c.ghi.dong[0].hoi), nut = tao('div', { class: 'nut-gio hai' });
    const o = c.ghi.dong.map(d => tao('dd', {}, '…'));
    const phieu = tao('dl', { class: 'the phieu-mau' }, tao('img', { src: 'tranh/cay/bang-vuon.webp', alt: '' }), tao('div', {}, c.ghi.dong.flatMap((d, i) => [tao('dt', {}, d.ten), o[i]])));
    mot.replaceChildren(mam.el, phieu, nut);
    function dong(i) {
      const d = c.ghi.dong[i]; if (i) mam.noi(`${c.ghi.dong[i - 1].dung} ${d.hoi}`);
      nut.replaceChildren(...d.chon.map(x => tao('button', { class: 'nut', type: 'button', onclick: () => {
        if (x.sai) { ngo(); mam.noi(x.sai); return; }
        keng(700, 0.2); o[i].textContent = x.chu; o[i].className = 'co';
        if (i + 1 < c.ghi.dong.length) { dong(i + 1); nut.firstChild.focus({ preventScroll: true }); return; }
        mam.noi(c.ghi.ket);
        nut.replaceChildren(tao('a', { class: 'nut to ca-hang', href: '#/phieu/tham-hiem' }, 'Xem phiếu để in'));
        xong();
      } }, x.chu)));
    }
    dong(0); nut.firstChild.focus({ preventScroll: true });
  }
}

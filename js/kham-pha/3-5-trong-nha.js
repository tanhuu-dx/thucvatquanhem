// Trạm 3.5: tìm đồ vật làm từ cây trong nhà, mỗi món truy ngược về bộ phận của cây.
import { tao } from '../man-hinh/chung.js';
import timTranh from '../tro-choi/tim-tranh.js';
import { keng, ngo } from '../loi/am-thanh.js';

export default function trongNha(khung, { thamSo: c, xong }) {
  const nut = tao('div', { class: 'truy-nguoc' });
  timTranh(khung, { ...c.tim, xong, khiThay(m, tiep, dom) {
    dom.noi(m.hoi); const tranh = khung.querySelector('.san-tim'); tranh.hidden = true;
    nut.replaceChildren(tao('img', { src: m.anh ? `tranh/${m.anh}` : `tranh/cay/${m.cay}-vuon.webp`, alt: m.anh ? m.ten : `Cây ${m.tenCay}` }), tao('div', { class: 'nut-gio' }, m.chon.map(x => tao('button', { class: 'nut', type: 'button', onclick: () => {
      if (x.sai) { ngo(); dom.noi(x.sai); return; }
      keng(740, 0.25); nut.replaceChildren(); tranh.hidden = false; tiep(m.dung);
    } }, x.chu))));
    nut.querySelector('button').focus({ preventScroll: true });
  } });
  khung.insertBefore(nut, khung.lastElementChild);
}

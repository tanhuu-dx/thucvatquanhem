// Trạm 6.6: đoán mỗi mẩu là thân, rễ hay lá rồi trồng xuống đất, không cần hạt.
import { tao, bongThoai } from '../man-hinh/chung.js';
import { keng, ngo, vui } from '../loi/am-thanh.js';

export default function trongCay(khung, { thamSo: c, xong }) {
  const mam = bongThoai('mam', 'Mầm', c.moDau), san = tao('div', { class: 'san-trong' }), nut = tao('div', { class: 'tum' });
  const so = tao('ul', { class: 'ds-tim', 'aria-label': 'Đã trồng' }, c.mau.map(m => tao('li', {}, m.ngan)));
  const anh = tao('img', {}); san.append(anh); khung.append(mam.el, san, nut, so);
  const chinh = (chu, viec) => { nut.replaceChildren(tao('button', { class: 'nut chinh to', type: 'button', onclick: viec }, chu)); nut.firstChild.focus({ preventScroll: true }); };
  function mau(i) {
    const m = c.mau[i]; anh.src = `tranh/mon/v-${m.id}.svg`; anh.alt = m.ten; anh.classList.remove('hien-ra'); if (i) mam.noi(m.hoi);
    nut.replaceChildren(...c.phan.map(p => tao('button', { class: 'nut to', type: 'button', onclick: () => {
      if (p.id !== m.phan) { ngo(); mam.noi(m.goiY); return; }
      keng(700, 0.2); mam.noi(m.dung); chinh('Trồng xuống đất', () => {
        anh.src = `tranh/mon/w-${m.id}.svg`; anh.alt = `${m.ten} đã mọc thành cây mới`; void anh.offsetWidth; anh.classList.add('hien-ra'); so.children[i].classList.add('co'); mam.noi(m.moc);
        if (i + 1 < c.mau.length) { keng(620, 0.2); chinh('Mẩu nữa', () => mau(i + 1)); } else { vui(); nut.replaceChildren(); xong(); }
      });
    } }, p.ten)));
  }
  mau(0);
}

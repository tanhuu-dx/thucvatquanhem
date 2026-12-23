// Trò tình huống: mỗi cách làm đều có chuyện xảy ra; bé xem kết quả rồi chọn lại nếu muốn.
import { tao, bongThoai } from '../man-hinh/chung.js';
import { keng, ngo } from '../loi/am-thanh.js';

export default function tinhHuong(khung, { canh, xong }) {
  const mam = bongThoai('mam', 'Mầm', '');
  const san = tao('div', { class: 'the giua tinh-huong' }), nut = tao('div', { class: 'lua-chon' });
  khung.append(mam.el, san, nut);
  function ve(i) {
    const t = canh[i];
    mam.noi(t.ke); san.replaceChildren(tao('img', { src: `tranh/mon/${t.anh}.webp`, alt: '' }));
    nut.replaceChildren(...t.chon.map(c => tao('button', { class: 'the o-chon', type: 'button', onclick: e => {
      mam.noi(c.kq);
      if (!c.tot) { ngo(); e.currentTarget.classList.add('da-thu'); return; }
      keng(740, 0.25); nut.replaceChildren();
      if (i + 1 < canh.length) { nut.append(tao('button', { class: 'nut chinh to', type: 'button', onclick: () => ve(i + 1) }, 'Chuyện tiếp theo')); nut.firstChild.focus({ preventScroll: true }); } else xong();
    } }, c.chu)));
  }
  ve(0);
}

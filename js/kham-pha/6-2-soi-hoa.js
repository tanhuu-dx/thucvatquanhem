// Trạm 6.2: soi giữa bông hoa xem có nhị hay nhụy, rồi giúp hoa mướp cái có phấn khi vắng ong.
import { tao, bongThoai } from '../man-hinh/chung.js';
import { keng, ngo, vui } from '../loi/am-thanh.js';

export default function soiHoa(khung, { thamSo: c, xong }) {
  const mam = bongThoai('mam', 'Mầm', c.moDau), san = tao('div', { class: 'cap-so mot' }), nut = tao('div', { class: 'tum' });
  const so = tao('ul', { class: 'ds-tim', 'aria-label': 'Đã soi' }, c.hoa.map(h => tao('li', {}, h.ten)));
  khung.append(mam.el, san, nut, so);
  const the = (anh, ten, alt) => tao('div', { class: 'the' }, tao('img', { src: `tranh/mon/${anh}.webp`, alt }), tao('strong', {}, ten));
  function soi(i) {
    const h = c.hoa[i]; if (i) mam.noi(h.hoi); san.replaceChildren(the(h.anh, h.ten, h.ta));
    nut.replaceChildren(...c.loai.map(l => tao('button', { class: 'nut to', type: 'button', onclick: () => {
      if (l.id !== h.loai) { ngo(); mam.noi(h.goiY); return; }
      keng(720, 0.22); mam.noi(h.dung); so.children[i].classList.add('co');
      const cuoi = i + 1 === c.hoa.length;
      nut.replaceChildren(tao('button', { class: 'nut chinh to', type: 'button', onclick: () => cuoi ? mua() : soi(i + 1) }, cuoi ? c.nutMua : 'Bông nữa')); nut.firstChild.focus({ preventScroll: true });
    } }, l.ten)));
  }
  function mua() {
    so.remove(); mam.noi(c.mua.hoi); san.className = 'cap-so mot'; san.replaceChildren(the('h-muopcai', 'Hoa mướp cái đang chờ phấn', 'Hoa mướp cái, dưới hoa có quả non bé xíu'));
    nut.replaceChildren(...c.mua.chon.map(x => tao('button', { class: 'nut co-anh', type: 'button', onclick: e => {
      mam.noi(x.kq); if (!x.tot) { ngo(); e.currentTarget.classList.add('da-thu'); return; }
      vui(); san.replaceChildren(tao('div', { class: 'the' }, tao('img', { class: 'hien-ra', src: 'tranh/cay/muop-vuon.webp', alt: 'Giàn mướp có nhiều quả dài' }), tao('strong', {}, 'Mấy tuần sau'))); nut.replaceChildren(); xong();
    } }, tao('img', { src: `tranh/mon/${x.anh}.webp`, alt: '' }), x.chu)));
  }
  soi(0);
}

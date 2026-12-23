// Trạm 4.4: làm bác sĩ cây. Khám ít nhất hai cách rồi mới chọn cách chữa.
import { tao, bongThoai } from '../man-hinh/chung.js';
import { keng, ngo } from '../loi/am-thanh.js';

export default function bacSi(khung, { thamSo: c, xong }) {
  const mam = bongThoai('mam', 'Mầm', ''), anh = tao('img', { class: 'benh-nhan' }), so = tao('ul', { class: 'so-kham', 'aria-label': 'Sổ khám' }), nut = tao('div', { class: 'tum' });
  khung.append(mam.el, tao('div', { class: 'phong-kham' }, anh, tao('div', { class: 'the' }, tao('strong', {}, 'Sổ khám'), so)), nut);
  let i = 0;
  function kham() {
    const b = c.benh[i], da = new Set();
    mam.noi(b.moi); anh.src = `tranh/chau/${b.id}.webp`; anh.alt = b.ta; so.replaceChildren();
    const chua = tao('button', { class: 'nut chinh to', type: 'button', disabled: true, onclick: () => chon(b) }, 'Khám xong, chọn cách chữa');
    nut.replaceChildren(...c.cachKham.map(k => tao('button', { class: 'nut', type: 'button', onclick: e => {
      if (da.has(k.id)) return; da.add(k.id); keng(560, 0.12); e.currentTarget.classList.add('da-thu');
      so.append(tao('li', {}, b.kham[k.id])); mam.noi(b.kham[k.id]); chua.disabled = da.size < 2;
    } }, k.chu)), chua);
  }
  function chon(b) {
    mam.noi(b.hoi);
    nut.replaceChildren(...c.cachChua.map(x => tao('button', { class: 'nut to', type: 'button', onclick: () => {
      if (x.id !== b.chua) { ngo(); mam.noi(b.sai[x.id]); return; }
      keng(740, 0.25); anh.src = 'tranh/chau/khoe.webp'; anh.alt = 'Cây đã khỏe, lá xanh'; anh.classList.remove('hien-ra'); void anh.offsetWidth; anh.classList.add('hien-ra'); mam.noi(b.dung); i++;
      if (i === c.benh.length) { nut.replaceChildren(); xong(); return; }
      nut.replaceChildren(tao('button', { class: 'nut chinh to', type: 'button', onclick: kham }, 'Mời cây tiếp theo')); nut.firstChild.focus({ preventScroll: true });
    } }, x.chu)));
  }
  kham();
}

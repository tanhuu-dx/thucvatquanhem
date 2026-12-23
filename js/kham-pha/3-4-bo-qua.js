// Trạm 3.4: bổ quả tìm hạt, rồi đoán hạt đi xa bằng cách nào. Mỗi cách thử có chuyện xảy ra riêng.
import { tao, bongThoai } from '../man-hinh/chung.js';
import { keng, ngo } from '../loi/am-thanh.js';

export default function boQua(khung, { thamSo: c, xong }) {
  const mam = bongThoai('mam', 'Mầm', ''), san = tao('div', { class: 'san-qua' }), nut = tao('div', { class: 'nut-gio hai' });
  const dai = tao('ol', { class: 'ds-tim', 'aria-label': 'Hạt đã đi xa' }, c.qua.map(() => tao('li', { 'aria-label': 'chưa xong' }, '?')));
  khung.append(mam.el, san, nut, dai);
  let i = 0;
  const hinh = (id, lop = '') => tao('img', { class: lop, src: `tranh/mon/${id}.webp`, alt: '' });
  function moi() {
    const q = c.qua[i]; mam.noi(q.moi); san.className = 'san-qua'; san.replaceChildren(hinh(`q-${q.id}`, 'moc qua-to'));
    nut.replaceChildren(tao('button', { class: 'nut chinh to ca-hang', type: 'button', onclick: () => {
      keng(420, 0.15); mam.noi(q.hat); san.replaceChildren(hinh(`c-${q.id}`, 'moc qua-to'));
      nut.replaceChildren(tao('button', { class: 'nut chinh to ca-hang', type: 'button', onclick: hoi }, 'Hạt đi xa cách nào?')); nut.firstChild.focus({ preventScroll: true });
    } }, q.nut));
    if (i) nut.firstChild.focus({ preventScroll: true });
  }
  function hoi() {
    const q = c.qua[i]; mam.noi(q.hoi);
    nut.replaceChildren(...c.cach.map(k => tao('button', { class: 'nut to', type: 'button', onclick: () => {
      const dung = k.id === q.cach;
      san.className = `san-qua di-${k.id} ${dung ? 'duoc' : 'hong'}`;
      const bay = Array.from({ length: q.so }, (_, n) => { const h = hinh(`h-${q.id}`, 'hat-bay'); h.style.setProperty('--n', n); return h; });
      san.replaceChildren(...bay, k.id === 'vat' ? hinh('chim-an', 'chim-toi') : '');
      if (!dung) { ngo(); mam.noi(q.sai[k.id]); return; }
      keng(740, 0.3); mam.noi(q.dung); const li = dai.children[i]; li.textContent = `${q.ten}: ${k.ngan}`; li.className = 'co'; li.removeAttribute('aria-label');
      if (++i === c.qua.length) { nut.replaceChildren(); xong(); return; }
      nut.replaceChildren(tao('button', { class: 'nut chinh to ca-hang', type: 'button', onclick: moi }, 'Quả tiếp theo')); nut.firstChild.focus({ preventScroll: true });
    } }, k.chu)));
  }
  moi();
}

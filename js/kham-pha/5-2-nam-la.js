// Trạm 5.2: không ai đoán được nấm độc bằng mắt. Mọi lần đoán đều dẫn tới "không biết chắc"; rồi gỡ từng lời đồn.
import { tao, bongThoai } from '../man-hinh/chung.js';
import { keng, ngo } from '../loi/am-thanh.js';

export default function namLa(khung, { thamSo: c, xong }) {
  const mam = bongThoai('dom', 'Đốm', c.moDau), san = tao('div', { class: 'cap-so' }), nut = tao('div', { class: 'tum' });
  khung.append(mam.el, san, nut);
  const n = (chu, lam, chinh) => tao('button', { class: `nut to ${chinh ? 'chinh' : ''}`, type: 'button', onclick: lam }, chu);
  san.append(...['m-la1', 'm-la2'].map((a, i) => tao('div', { class: 'the' }, tao('img', { src: `tranh/mon/${a}.svg`, alt: 'Một cây nấm mũ nâu nhạt' }), tao('strong', {}, `Cây số ${i + 1}`))));
  nut.append(n('Cây số 1 độc', () => { ngo(); mam.noi(c.doan1); }), n('Cây số 2 độc', () => { ngo(); mam.noi(c.doan2); }), n('Không biết chắc', () => {
    keng(740, 0.25); mam.noi(c.dung); nut.replaceChildren(n('Nghe thử mấy lời đồn', () => don(0), true)); nut.firstChild.focus({ preventScroll: true });
  }));
  function don(i) {
    const d = c.loiDon[i]; mam.noi(c.hoiDon);
    san.className = 'loi-don'; san.replaceChildren(tao('p', { class: 'the' }, `“${d.chu}”`));
    nut.replaceChildren(n('Tin được', () => { ngo(); mam.noi(d.tin); }), n('Không tin', () => {
      keng(740, 0.25); mam.noi(d.that); san.firstChild.classList.add('gach');
      if (i + 1 === c.loiDon.length) { nut.replaceChildren(); xong(); return; }
      nut.replaceChildren(n('Lời đồn nữa', () => don(i + 1), true)); nut.firstChild.focus({ preventScroll: true });
    }));
  }
}

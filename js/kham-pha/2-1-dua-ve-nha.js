// Trạm 2.1: lát cắt từ đồi ra biển. Đưa từng cây về nơi sống; cây ở sai chỗ thì héo, ngập hoặc bị mặn. Rồi thử đổi nhà một bạn.
import { tao, bongThoai } from '../man-hinh/chung.js';
import { keoTha } from '../loi/keo-tha.js';
import { keng, ngo } from '../loi/am-thanh.js';

export default function duaVeNha(khung, { thamSo: c, xong }) {
  const mam = bongThoai('mam', 'Mầm', c.moDau), ten = id => c.noi.find(n => n.id === id).ten;
  let con = c.cay.length, thu = false;
  const anh = (k, lop = '') => tao('img', { class: `cay-noi ${lop}`, src: `tranh/cay/${k.id}${k.caRe ? '' : '-vuon'}.webp`, alt: '', draggable: 'false' });
  const mon = k => tao('button', { class: 'mon', type: 'button', 'data-vat': k.id, 'aria-pressed': 'false' }, tao('img', { src: `tranh/cay/${k.id}-vuon.webp`, alt: '', draggable: 'false' }), k.ten);
  const khay = tao('div', { class: 'khay nho', role: 'group', 'aria-label': 'Các bạn cây' }, c.cay.map(mon));
  const dai = tao('div', { class: 'lat-cat' }, c.noi.map(n => tao('button', { class: `noi-song noi-${n.id}`, type: 'button', 'data-dich': n.id },
    tao('img', { class: 'nen-noi', src: `tranh/noi/${n.id}.webp`, alt: '', draggable: 'false' }), tao('span', { class: 'cho-cay' }), tao('span', { class: 'ten-noi' }, n.ten))));
  khung.append(mam.el, dai, khay);
  const khoc = (k, dich) => {
    const [vi, loi] = k.sai[dich.dataset.dich], cho = dich.querySelector('.cho-cay');
    ngo(); mam.noi(`${k.ten}: ${loi}`);
    cho.querySelector('.thu')?.remove();
    const a = anh(k, `thu bi-${vi}`); cho.classList.add('ban'); cho.append(a);
    setTimeout(() => { a.remove(); cho.classList.remove('ban'); }, 2600);
  };
  keoTha({
    khung,
    khiChon(v) { keng(500, 0.08); const k = c.cay.find(x => x.id === v.dataset.vat); mam.noi(thu ? `Gửi ${k.ten.toLowerCase()} đi đâu thử nhỉ?` : `${k.ten}: ${k.gioiThieu}`); },
    khiTha(v, dich) {
      const k = c.cay.find(x => x.id === v.dataset.vat), d = dich.dataset.dich;
      if (thu) {
        if (d === k.nha) { mam.noi(`${ten(d)} là nhà của bạn ấy rồi. Thử chỗ khác xem!`); return; }
        khoc(k, dich); xong(); return;
      }
      if (d !== k.nha) { khoc(k, dich); v.classList.add('lac'); setTimeout(() => v.classList.remove('lac'), 400); return; }
      keng(720, 0.2); mam.noi(`${k.ten}: ${k.dung}`);
      dich.querySelector('.cho-cay').append(anh(k, 'moc')); dich.classList.add('co-cay'); dich.setAttribute('aria-label', `${ten(d)}, có ${k.ten.toLowerCase()}`);
      const ke = v.nextElementSibling ?? v.previousElementSibling; v.remove(); ke?.focus({ preventScroll: true });
      if (!--con) { thu = true; khay.append(...c.cay.map(mon)); setTimeout(() => mam.noi(c.doiNha), 1800); }
    },
  });
}

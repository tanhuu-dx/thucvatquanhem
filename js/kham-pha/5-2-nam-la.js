// Trạm 5.2: đoán rồi mở phiếu xét nghiệm để thấy nhìn không thể biết; sau đó tìm bằng chứng phá từng lời đồn.
// Hai cây nấm trong tranh giống hệt nhau, và không phiếu nào ghi "ăn được": không dạy dấu hiệu phân biệt.
import { tao, bongThoai } from '../man-hinh/chung.js';
import { keng, ngo, vui } from '../loi/am-thanh.js';

export default function namLa(khung, { thamSo: c, xong }) {
  const mam = bongThoai('dom', 'Đốm', c.moDau), san = tao('div', { class: 'cap-so' }), nut = tao('div', { class: 'tum' });
  khung.append(mam.el, san, nut);
  const n = (chu, lam, chinh) => tao('button', { class: `nut to ${chinh ? 'chinh' : ''}`, type: 'button', onclick: lam }, chu);
  const mot = (chu, viec) => { nut.replaceChildren(n(chu, viec, true)); };
  function luot(i) {
    const l = c.phieu[i]; if (i) mam.noi(l.hoi);
    const o = [0, 1].map(k => tao('div', { class: 'the' }, tao('img', { src: 'tranh/mon/m-la1.webp', alt: 'Một chiếc nấm lạ' }), tao('strong', {}, `Nấm số ${k + 1}`), tao('span', { class: 'phieu-xn' }, 'Phiếu còn dán kín')));
    san.replaceChildren(...o);
    const mo = doan => { keng(560, 0.2); o.forEach((x, k) => { const p = x.querySelector('.phieu-xn'); p.textContent = l.kq[k] ? 'Phiếu: RẤT ĐỘC' : 'Phiếu: CHƯA RÕ, có thể độc'; p.classList.add(l.kq[k] ? 'doc' : 'ro'); });
      mam.noi(l.kq[doan] && !l.kq[1 - doan] ? l.trung : l.truot); mot(i + 1 < c.phieu.length ? 'Cặp nấm khác' : 'Vậy là sao nhỉ?', () => i + 1 < c.phieu.length ? luot(i + 1) : hoi()); };
    nut.replaceChildren(...[0, 1].map(k => n(`${i ? 'Mở phiếu' : 'Nấm'} số ${k + 1}`, () => mo(k))));
  }
  function hoi() {
    mam.noi(c.hoi); nut.replaceChildren(...c.chon.map(x => n(x.chu, () => { mam.noi(x.kq); if (!x.tot) { ngo(); return; } keng(740, 0.25); mot('Đi phá lời đồn', () => don(0)); })));
  }
  function don(i) {
    const d = c.loiDon[i]; mam.noi(i ? c.hoiDon : c.moDon); san.className = 'loi-don'; san.replaceChildren(tao('p', { class: 'the' }, `“${d.chu}”`));
    nut.replaceChildren(...c.bangChung.map(b => tao('button', { class: 'nut bang-chung', type: 'button', onclick: e => {
      if (b.id !== d.pha) { ngo(); mam.noi(d.goiY); e.currentTarget.classList.add('da-thu'); return; }
      keng(740, 0.25); mam.noi(d.that); san.firstChild.classList.add('gach');
      if (i + 1 === c.loiDon.length) { vui(); nut.replaceChildren(); xong(); return; }
      mot('Lời đồn nữa', () => don(i + 1));
    } }, tao('img', { src: `tranh/mon/${b.anh}.webp`, alt: '' }), b.chu)));
  }
  luot(0);
}

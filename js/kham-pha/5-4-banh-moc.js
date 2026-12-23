// Trạm 5.4: bốn lát bánh để bốn nơi, kéo ngày trôi xem lát nào mốc; rồi soi sợi nấm ăn sâu trong ruột bánh.
import { tao, bongThoai } from '../man-hinh/chung.js';
import { keng, ngo } from '../loi/am-thanh.js';

export default function banhMoc(khung, { thamSo: c, xong }) {
  const mam = bongThoai('mam', 'Mầm', c.moDau), san = tao('div', { class: 'bon-lat' }), nut = tao('div', {});
  const anh = c.noi.map(n => tao('img', { src: 'tranh/mon/m-moc0.webp', alt: 'Lát bánh sạch' }));
  san.append(...c.noi.map((n, i) => tao('div', { class: `o-banh noi-${n.id}` }, anh[i], tao('strong', {}, n.ten))));
  const ngay = tao('strong', {}, 'Ngày 0'), keo = tao('input', { type: 'range', min: '0', max: '8', step: '1', value: '0', 'aria-label': 'Số ngày', oninput: () => {
    const d = +keo.value; ngay.textContent = `Ngày ${d}`; keo.setAttribute('aria-valuetext', `Ngày ${d}`); keng(560 - d * 30, 0.08);
    c.noi.forEach((n, i) => { const m = n.moc[d]; anh[i].src = `tranh/mon/m-moc${m}.webp`; anh[i].alt = m ? `Lát bánh có ${['', 'một đốm mốc', 'vài đốm mốc', 'nhiều đốm mốc', 'mốc gần kín'][m]}` : 'Lát bánh chưa thấy mốc'; });
    mam.noi(c.loi.filter(l => l.tu <= d).at(-1).noi);
    if (d === 8 && nut.children.length === 1) nut.append(tao('p', { class: 'giua' }, tao('button', { class: 'nut chinh to', type: 'button', onclick: hoi }, c.nutHoi)));
  } });
  nut.append(tao('label', { class: 'thanh-keo' }, ngay, keo)); khung.append(mam.el, san, nut);
  function hoi() {
    mam.noi(c.hoi); san.className = 'cap-so mot'; const hinh = tao('img', { src: 'tranh/mon/m-moc1.webp', alt: 'Lát bánh có một đốm mốc nhỏ' }); san.replaceChildren(tao('div', { class: 'the' }, hinh));
    const soi = () => { hinh.src = 'tranh/mon/m-soi.webp'; hinh.alt = 'Dưới đốm mốc, những sợi nấm dài ăn sâu vào ruột bánh'; };
    nut.className = 'tum'; nut.replaceChildren(...c.chon.map(x => tao('button', { class: 'nut to', type: 'button', onclick: () => { soi(); mam.noi(x.kq); if (x.tot) { keng(740, 0.25); nut.replaceChildren(); xong(); } else ngo(); } }, x.chu)));
  }
}

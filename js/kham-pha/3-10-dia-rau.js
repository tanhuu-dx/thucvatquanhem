// Trạm 3.10: nhìn từng món rau củ, chỉ xem đó là phần nào của cây; phần được chọn sáng lên trên hình cây.
import { lam, nut, nutChinh, hoi, nhan, hinh } from './chung-kp.js';
import { keng, ngo, vui } from '../loi/am-thanh.js';

const LA = (x, y, g, s = 1) => `<path d="M0 0C-16 -20 -14 -58 0 -78 14 -58 16 -20 0 0z" transform="translate(${x} ${y}) rotate(${g}) scale(${s})"/>`;
const PHAN = {
  re: ['#d9a866', `<path d="M470 236q-6 40 0 88M470 250q-34 14 -52 48M470 250q34 14 52 48M468 270q-22 18 -26 44M472 270q22 18 26 44" fill="none" stroke-width="9" stroke-linecap="round"/>`],
  than: ['#7fb04a', `<path d="M470 236Q462 160 470 70M468 150Q500 130 522 104M468 170Q438 150 420 122" fill="none" stroke-width="12" stroke-linecap="round"/>`],
  la: ['#4f9a45', LA(468, 214, -68) + LA(470, 200, 66) + LA(467, 160, -50, 0.7) + LA(470, 140, 58, 0.7)],
  hoa: ['#ff7fa8', [0, 72, 144, 216, 288].map(g => `<ellipse cx="470" cy="38" rx="13" ry="18" transform="rotate(${g} 470 56)"/>`).join('') + '<circle cx="470" cy="56" r="10" fill="#ffd24a"/>'],
  qua: ['#e8492f', '<circle cx="526" cy="122" r="24"/>'],
  hat: ['#8a5a2a', '<path d="M396 118a25 25 0 1 1 50 0 25 25 0 0 1 -50 0" fill="#ffd9a0"/><ellipse cx="413" cy="114" rx="5" ry="8"/><ellipse cx="428" cy="114" rx="5" ry="8"/><ellipse cx="421" cy="128" rx="5" ry="8"/>'],
};
export default function diaRau(khung, { thamSo: c, xong }) {
  const k = lam(khung, { moDau: c.moDau, dau: c.viec }); let i = 0;
  function ve(sang) {
    const m = c.mon[i];
    k.ve(`${m.ten} và hình một cây đủ rễ, thân, lá, hoa, quả, hạt${sang ? `, phần ${c.phan.find(p => p.id === sang).ten.toLowerCase()} đang sáng lên` : ''}`, `<rect width="640" height="340" fill="#fbeed3"/><rect x="330" width="310" height="238" fill="#cfeaf6"/><rect x="330" y="238" width="310" height="102" fill="#8a5f3e"/><ellipse cx="160" cy="262" rx="130" ry="26" fill="#fffdf7" stroke="#d9c8a4" stroke-width="4"/>${hinh(m.anh, 160, 160, 210)}${nhan(160, 318, m.ten, 24)}`
      + ['re', 'than', 'la', 'hoa', 'qua', 'hat'].map(id => `<g fill="${id === 'than' || id === 're' ? 'none' : PHAN[id][0]}" stroke="${id === 'than' || id === 're' ? PHAN[id][0] : 'none'}" opacity="${sang && sang !== id ? 0.28 : 1}">${PHAN[id][1]}</g>`).join('') + (sang ? nhan(410, 40, c.phan.find(p => p.id === sang).ten, 24, '#ffe27a') : ''));
  }
  function mon() {
    ve(); k.viec(`${c.viec} (${i + 1}/${c.mon.length})`); const m = c.mon[i];
    k.bay(c.phan.map(p => nut(p.ten, e => {
      ve(p.id);
      if (p.id !== m.la) { ngo(); k.noi(m.goiY); e.currentTarget.classList.add('da-thu'); return; }
      vui(); k.noi(m.dung); i++;
      k.bay(nutChinh(i < c.mon.length ? 'Món tiếp theo' : 'Xong cả mâm rồi!', () => { keng(560, 0.1); if (i < c.mon.length) { k.noi(`${c.mon[i].ten} đây! Bạn thử xem.`); mon(); } else { i--; k.noi(c.cuoi); hoi(k, { ...c.hoi, cau: `${c.cuoi} ${c.hoi.cau}` }, xong); } }));
    })));
  }
  mon();
}

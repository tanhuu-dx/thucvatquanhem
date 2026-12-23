// Trạm 2.7: thử ấn, thổi gió, soi rễ ba cây dưới ao để biết cây nào trôi, cây nào bám bùn và nhờ đâu mà nổi.
import { lam, nut, nhomChon, hoi, chay, cay, nhan } from './chung-kp.js';
import { keng, vui } from '../loi/am-thanh.js';

export default function beoNoi(khung, { thamSo: c, xong }) {
  const k = lam(khung, { moDau: c.moDau, dau: c.viec }), da = new Set(); let b = c.cay[0], ban = false;
  function ve({ chim = 0, troi = 0, soi = false } = {}) {
    const sen = b.id === 'sen', re = sen ? '<path d="M320 214Q330 262 320 300M320 300q-40 -4 -70 14M320 300q40 -4 70 14" stroke="#c9a56a" stroke-width="9" fill="none"/>' : Array.from({ length: 15 }, (_, i) => `<path d="M${320 + troi + (i - 7) * 5} ${170 + chim}q${(i - 7) * 2} 26 ${(i - 7) * 4} ${46 + (i % 3) * 9}" stroke="#e6dcb4" stroke-width="3.5" fill="none"/>`).join('');
    k.ve(`${b.ten} trên ao${chim > 5 ? ', đang bị ấn xuống' : ''}${troi > 20 ? ', đã trôi đi' : ''}`, `<rect width="640" height="180" fill="#cdeaf6"/><rect y="168" width="640" height="150" fill="#5fb4d4"/><rect y="300" width="640" height="40" fill="#6b4a34"/>${soi || sen ? re : ''}${cay(b.id, 320 + (sen ? 0 : troi), (sen ? 216 : b.day) + chim, sen ? 190 : 128)}<rect y="172" width="640" height="130" fill="#3f9cc4" opacity="${soi ? 0.18 : 0.42}" data-phang=""/>${chim > 5 && !sen ? [0, 1, 2, 3].map(i => `<circle cx="${270 + i * 34}" cy="${204 - i * 7}" r="${7 + i % 2 * 3}" fill="#e6f8ff"/>`).join('') : ''}${soi ? '<circle cx="320" cy="226" r="82" fill="none" stroke="#8a5a34" stroke-width="9"/>' : ''}${nhan(92, 36, b.ten, 24)}${nhan(548, 36, `Đã thử ${da.size}/9`, 20)}`);
  }
  const xet = v => { da.add(`${b.id}-${v}`); k.noi(b[v]); if (da.size === 9) { vui(); k.keo(); k.bay(nut(c.nutHoi, () => hoi(k, c.hoi, xong), 'chinh to')); } };
  const lamViec = f => () => { if (!ban) { ban = true; f(() => { ban = false; }); } };
  const o = document.createElement('div'); o.className = 'hang giua';
  o.append(...nhomChon(c.cay, x => { if (ban) return; b = x; keng(480, 0.1); k.noi(x.chao); ve(); }, 0)); k.keo(o);
  k.bay(
    nut('Ấn xuống nước', lamViec(het => { keng(260, 0.2); chay(k, 16, 55, u => ve({ chim: Math.sin(u * Math.PI) * (b.id === 'sen' ? 14 : 46) }), () => { xet('an'); ve(); het(); }); })),
    nut('Thổi gió', lamViec(het => { keng(420, 0.3); chay(k, 16, 55, u => ve({ troi: u * 170 }), () => { xet('gio'); ve({ troi: 170 }); het(); }); })),
    nut('Soi rễ', lamViec(het => { keng(600, 0.15); xet('re'); ve({ soi: true }); het(); })));
  ve();
}

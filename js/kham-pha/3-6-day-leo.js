// Trạm 3.6: ba dây leo, ba chỗ bám. Cho leo thử để tìm ra ai cuốn tua, ai quấn thân, ai bám rễ.
import { tao } from '../man-hinh/chung.js';
import { lam, nutChinh, nhomChon, hoi, chay, nen, nhan } from './chung-kp.js';
import { keng, ngo, vui } from '../loi/am-thanh.js';

const GIA = {
  luoi: '<g stroke="#b98a5a" stroke-width="4" fill="none"><path d="M250 30V284M290 30V284M330 30V284M370 30V284M410 30V284M236 60H424M236 110H424M236 160H424M236 210H424"/></g>',
  coc: '<path d="M330 24V290" stroke="#c99a5a" stroke-width="16" fill="none"/>',
  tuong: '<rect x="236" y="24" width="190" height="262" rx="6" fill="#d98a66"/>' + Array.from({ length: 9 }, (_, i) => `<path d="M236 ${52 + i * 29}H426${[60, 125, 190].map(x => `M${236 + x - (i % 2) * 34} ${52 + i * 29}v-29`).join('')}" stroke="#f0c3a4" stroke-width="3"/>`).join(''),
};
const MAU = { muop: '#5a9a3c', 'bim-bim': '#4f8f5a', 'trau-khong': '#2f8a3c' };
export default function dayLeo(khung, { thamSo: c, xong }) {
  const k = lam(khung, { moDau: c.moDau, dau: c.viec }), da = new Set(); let day = c.day[0], gia = c.gia[0], ban = false;
  // Đường leo của dây: u là phần đã leo (0..1); quan: thân có vòng quanh cọc không
  function ve(u = 0.12, nga = 0) {
    const n = Math.round(4 + u * 46), quan = day.id === 'bim-bim' && gia.id !== 'tuong', P = Array.from({ length: n }, (_, i) => { const v = i / 50; return [330 + (quan ? Math.sin(v * 34) * 15 : Math.sin(v * 9) * (gia.id === 'coc' ? 9 : 44)), 288 - v * 262]; });
    const la = P.filter((_, i) => i % 4 === 2).map(([x, y], i) => { const b = i % 2 ? 1 : -1; return `<path d="M${x} ${y}q${b * 8} -20 ${b * 30} -12q${-b * 32} 20 ${-b * 30} 12z" fill="${MAU[day.id]}"/>` + (day.id === 'muop' ? `<path d="M${x} ${y}q${-b * 16} -6 ${-b * 20} -16q-1 -8 ${b * 6} -6q5 4 -1 8" stroke="#8fbf4a" stroke-width="3" fill="none"/>` : day.id === 'trau-khong' ? `<path d="M${x} ${y}l${-b * 11} 6M${x} ${y}l${-b * 12} -2" stroke="#d9b27a" stroke-width="3"/>` : ''); }).join('');
    k.ve(`${day.ten} leo ${gia.ten.toLowerCase()}${nga ? ', bị tuột xuống' : ''}`, nen() + GIA[gia.id] + `<g transform="rotate(${nga} 330 288)"><path d="M${P.map(p => p.join(' ')).join('L')}" stroke="${MAU[day.id]}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${la}</g>` + nhan(110, 40, day.ten, 24) + nhan(110, 312, `Đã khớp: ${da.size}/3`, 20));
  }
  const cacDay = nhomChon(c.day, x => { if (ban) return; day = x; keng(480, 0.1); k.noi(x.chao); ve(); }, 0), cacGia = nhomChon(c.gia, x => { if (ban) return; gia = x; keng(420, 0.1); ve(); }, 0);
  const leo = nutChinh('Cho leo', () => {
    if (ban) return; ban = true; const r = day.kq[gia.id];
    chay(k, 20, 55, u => ve(r.tot ? u : u < 0.6 ? u * 0.7 : 0.42, r.tot || u < 0.6 ? 0 : (u - 0.6) * 170), () => {
      ban = false; k.noi(r.noi); if (!r.tot) { ngo(); return; }
      keng(740, 0.25); da.add(day.id); ve(1);
      if (da.size === 3) { vui(); k.keo(); k.bay(nutChinh(c.nutHoi, () => hoi(k, c.hoi, xong))); }
    });
  });
  k.keo(tao('div', { class: 'tum tren' }, cacDay)); k.bay(cacGia, leo); ve();
}

// Trạm 6.8: lật lá dương xỉ, chạm ổ túi cho bào tử bay, chọn chỗ rơi, xem nguyên tản hình tim rồi cây con.
import { lam, nut, nutChinh, hoi, chay, nen, nhan, nguoi, hinh, cay, mua } from './chung-kp.js';
import { ngau } from './ngau-nhien.js';
import { keng, ngo, vui } from '../loi/am-thanh.js';

const chetLa = (x, y, L, b, sau) => `<g transform="translate(${x} ${y}) rotate(${b * 74})"><path d="M0 0C-15 ${-L * 0.25} -13 ${-L * 0.8} 0 ${-L} 13 ${-L * 0.8} 15 ${-L * 0.25} 0 0z" fill="${sau ? '#8fc56a' : '#4f9a45'}"/><path d="M0 0V${-L * 0.9}" stroke="${sau ? '#6fa548' : '#8fcb6a'}" stroke-width="3"/>${sau ? Array.from({ length: Math.floor(L / 26) }, (_, i) => [-6, 6].map(d => `<circle cx="${d}" cy="${-20 - i * 23}" r="5.5" fill="#8a4a1e"/>`).join('')).join('') : ''}</g>`;
const la = sau => `<path d="M320 336Q314 180 320 18" stroke="#7a9a4a" stroke-width="9" fill="none"/>${Array.from({ length: 8 }, (_, i) => { const y = 306 - i * 36, L = [120, 165, 180, 172, 150, 122, 88, 52][i]; return chetLa(320, y, L, 1, sau) + chetLa(320, y, L, -1, sau); }).join('')}`;

export default function baoTu(khung, { thamSo: c, xong }) {
  const k = lam(khung, { moDau: c.moDau });
  const r = ngau(8), bui = Array.from({ length: 60 }, () => [90 + r() * 460, 60 + r() * 230, r()]);
  const veLa = (sau, p = 0) => k.ve(sau ? `Mặt dưới lá dương xỉ có hai hàng chấm nâu${p ? ', bào tử đang bay ra' : ''}` : 'Mặt trên lá dương xỉ xanh trơn', `<rect width="640" height="340" fill="#dff0e6"/>${la(sau)}${p ? bui.map(([x, y, s]) => `<circle cx="${x + p * (60 + s * 170)}" cy="${y - Math.sin(p * 3) * 46 * s + p * 40}" r="${2.4 + s * 2.4}" fill="#9a5a20" opacity="${1 - p * 0.45}"/>`).join('') : ''}${nhan(92, 40, sau ? 'Mặt dưới' : 'Mặt trên', 21)}`);
  const CHO = { da: ['#ffe9b8', '#b9b2a6'], nuoc: ['#cfe3ee', '#8d9196'], am: ['#a9cdb4', '#5d4431'] };
  function veCho(id, p) {
    const [a, b] = CHO[id], tim = id === 'am' ? p : 0;
    k.ve(`${c.cho.find(x => x.id === id).ten}${tim ? ', một bản xanh hình tim mọc lên' : ''}`, nen(a, b, 220) + (id === 'da' ? hinh('y-nang', 90, 70, 110) + '<ellipse cx="330" cy="250" rx="170" ry="60" fill="#9d978c"/><path d="M230 240l60 18 40 -20" stroke="#7f796f" stroke-width="5" fill="none"/>' : id === 'nuoc' ? '<path d="M60 284h90M230 284h90M400 284h90M560 284h80" stroke="#f5f2e6" stroke-width="11"/>' : `<path d="M0 220Q160 204 320 222T640 214V244H0z" fill="#4a7a3c"/>${cay('duong-xi', 110, 262, 150)}${cay('duong-xi', 560, 262, 170)}`) + bui.slice(0, 26).map(([x, y, s]) => `<circle cx="${190 + (x - 90) * 0.6}" cy="${id === 'da' ? 216 + s * 40 : 262 + s * 46}" r="3" fill="#9a5a20"/>`).join('') + (tim ? hinh('dx-tim', 330, 236, 150 * tim) : ''));
  }
  function veCon(p, m) { const cao = 40 + p * 190; k.ve(p > 0.9 ? 'Cây dương xỉ đã lớn' : 'Cây dương xỉ con mọc từ nguyên tản', nen('#a9cdb4', '#5d4431', 236) + (m ? mua(20, 0, 640, 220) : '') + cay('duong-xi', 320, 286, cao) + (p < 0.7 ? hinh('dx-tim', 320, 276, 74) : '') + nguoi('dom', 90, 316, 110)); }
  veLa(false); k.bay(nutChinh(c.nutLat, () => { keng(440, 0.15); veLa(true); k.noi(c.lat); k.bay(nutChinh(c.nutBung, () => { keng(700, 0.2); k.noi(c.bung); k.bay(); chay(k, 16, 60, p => veLa(true, p), () => k.bay(nutChinh('Bào tử bay đi đâu?', chonCho))); })); }));
  function chonCho() {
    k.noi(c.viecRoi); k.viec('Chọn chỗ cho bào tử');
    k.bay(c.cho.map(x => nut(x.ten, e => {
      k.noi(x.kq);
      if (!x.tot) { veCho(x.id, 0); ngo(); e.currentTarget.classList.add('da-thu'); return; }
      vui(); k.bay(); k.viec(''); chay(k, 12, 70, p => veCho('am', p), () => k.bay(nutChinh('Trái tim này là gì?', () => { k.noi(c.tim); k.bay(nutChinh('Nó chờ gì thế?', () => hoi(k, c.hoiMua, conLon))); })));
    })));
  }
  function conLon() { vui(); k.noi(c.mua); veCon(0, true); k.bay(nutChinh(c.nutLon, () => { k.bay(); chay(k, 16, 70, p => veCon(p, false), () => { k.noi(c.lon); k.bay(nutChinh('Đố một câu', () => hoi(k, c.hoi, xong))); }); })); }
}

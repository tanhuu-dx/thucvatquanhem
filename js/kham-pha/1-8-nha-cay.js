// Trạm 1.8: ngó tán, cành, hốc, gốc của cây sung lúc sáng, trưa, đêm để gặp đủ sáu bạn; rồi xem khi cây mất đi.
import { tao } from '../man-hinh/chung.js';
import { hinh } from '../loi/to-khoi.js';
import { lam, nutChinh, nhomChon, hoi, cay, nen, nhan } from './chung-kp.js';
import { keng, vui } from '../loi/am-thanh.js';

const CHO = { tan: [250, 74], canh: [420, 128], hoc: [322, 214], goc: [410, 268] }, TROI = { sang: ['#cdeaf6', '#8cc06a'], trua: ['#a9dcf5', '#9ccb62'], dem: ['#2f3a63', '#3f6b46'] };
export default function nhaCay(khung, { thamSo: c, xong }) {
  const k = lam(khung, { moDau: c.moDau, dau: c.viec }), gap = new Set(); let buoi = 'sang', xem = null;
  const canh = (them = '') => { const [t, d] = TROI[buoi]; return nen(t, d, 278) + (buoi === 'dem' ? hinh('e-trang', 40, 24, 70) : hinh('y-nang', buoi === 'sang' ? 30 : 500, buoi === 'sang' ? 70 : 6, 84)) + cay('sung', 320, 296, 290) + '<ellipse cx="322" cy="216" rx="15" ry="20" fill="#3a2618"/>' + them; };
  function ve() {
    const con = c.con.filter(x => x.buoi === buoi && gap.has(x.id)).map(x => { const [a, b] = CHO[x.cho]; return hinh(x.id, a - 32, b - 36, 66); }).join('');
    const vong = xem ? `<circle cx="${CHO[xem][0]}" cy="${CHO[xem][1]}" r="42" fill="none" stroke="#ffe14d" stroke-width="5"/>` : '';
    k.ve(`Cây sung buổi ${c.buoi.find(b => b.id === buoi).ten.toLowerCase()}`, canh(con + vong + nhan(88, 318, `Đã gặp: ${gap.size}/${c.con.length}`, 22)));
  }
  const hangBuoi = tao('div', { class: 'hang giua' }, nhomChon(c.buoi, b => { buoi = b.id; xem = null; keng(480, 0.1); k.noi(b.noi); ve(); }, 0));
  k.keo(hangBuoi);
  k.bay(c.cho.map(x => tao('button', { class: 'nut to', type: 'button', onclick: () => {
    xem = x.id; const con = c.con.find(y => y.cho === x.id && y.buoi === buoi);
    if (con) { gap.add(con.id); keng(720, 0.2); k.noi(con.noi); } else { keng(300, 0.1); k.noi(x.trong); }
    ve();
    if (gap.size === c.con.length) { vui(); hangBuoi.remove(); k.viec(''); k.bay(nutChinh(c.nutMat, mat)); }
  } }, x.ten)));
  function mat() {
    buoi = 'sang';
    k.ve('Chỗ cây sung chỉ còn gốc cụt, các bạn nhỏ đứng ngơ ngác', nen('#d9e3e6', '#b9b06a', 278) + '<path d="M282 296L292 236H352L362 296z" fill="#8a6a4c"/><ellipse cx="322" cy="236" rx="31" ry="10" fill="#e0bf90"/><ellipse cx="322" cy="236" rx="18" ry="6" fill="#c99f68"/>' + c.con.map((x, i) => hinh(x.id, 40 + i * 100 - (i > 2 ? 20 : 0), i > 1 && i < 4 ? 170 : 225, 58)).join(''));
    hoi(k, c.hoi, () => { k.ve('Một cây non mới trồng bên gốc cũ', nen('#cdeaf6', '#8cc06a', 278) + hinh('cay-con', 250, 170, 140) + c.con.slice(0, 2).map((x, i) => hinh(x.id, 120 + i * 320, 222, 58)).join('')); xong(); });
  }
  ve();
}

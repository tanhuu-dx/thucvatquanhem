// Trạm 4.6: trùm túi trong lên cành, đổi số lá và ánh sáng, đo nước đọng để biết nước rời cây bằng đường nào.
import { tao } from '../man-hinh/chung.js';
import { hinh } from '../loi/to-khoi.js';
import { lam, nutChinh, nhomChon, hoi, chay, nen, nhan } from './chung-kp.js';
import { keng, vui } from '../loi/am-thanh.js';

export default function tuiTrum(khung, { thamSo: c, xong }) {
  const k = lam(khung, { moDau: c.moDau, dau: c.viec }), so = {}; let la = c.la[1], cho = c.cho[0], ban = false;
  function ve(u = 0) {
    const ml = c.ml[`${la.id}-${cho.id}`] * u, nang = cho.id === 'nang';
    k.ve(`Cành ${la.chu.toLowerCase()}, ${cho.chu.toLowerCase()}, trong túi có ${ml.toFixed(0)} phần nước`, nen(nang ? '#cdeaf6' : '#b4c3c6', nang ? '#a4cf74' : '#6f9660', 296) + (nang ? hinh('y-nang', 30, 12, 92) : '<ellipse cx="100" cy="30" rx="150" ry="52" fill="#4f7f4a"/>') + `<path d="M250 300V70M250 190Q300 176 350 150" stroke="#8a6a4c" stroke-width="13" fill="none"/>` + Array.from({ length: la.so }, (_, i) => { const x = 318 + (i % 4) * 24, y = 168 - Math.floor(i / 4) * 52 - (i % 4) * 9; return `<path d="M${x} ${y}q${i % 2 ? 40 : -4} -34 ${i % 2 ? 26 : -22} -58q-28 22 ${i % 2 ? -26 : 22} 58z" fill="#4f9a4a"/>`; }).join('') + `<path d="M300 178Q276 60 372 34 476 40 462 170 452 236 384 244 318 238 300 178z" fill="#ffffff" opacity=".34" data-phang=""/><path d="M300 178Q276 60 372 34 476 40 462 170 452 236 384 244 318 238 300 178z" fill="none" stroke="#fff" stroke-width="5"/><path d="M292 188l18 -20" stroke="#e2342f" stroke-width="6"/>` + (ml > 0.2 ? `<path d="M${384 - ml * 4.6} ${240 - ml * 4}Q384 ${232 - ml * 4} ${384 + ml * 4.6} ${240 - ml * 4}Q${384 + ml * 2.6} 246 384 244 ${384 - ml * 2.6} 246 ${384 - ml * 4.6} ${240 - ml * 4}z" fill="#4fa9dc"/>` + Array.from({ length: Math.round(ml * 1.6) }, (_, i) => `<circle cx="${318 + (i * 47) % 126}" cy="${76 + (i * 61) % 128}" r="4" fill="#4fa9dc"/>`).join('') : '') + nhan(552, 60, u ? `${Math.round(u * c.gio)} giờ` : 'Bắt đầu', 24));
  }
  const bang = tao('ul', { class: 'ds-tim', 'aria-label': 'Sổ ghi nước trong túi' });
  const doi = f => x => { if (ban) return; f(x); keng(480, 0.1); ve(); };
  const hangLa = nhomChon(c.la, doi(x => { la = x; }), 1), hangCho = nhomChon(c.cho, doi(x => { cho = x; }), 0);
  k.keo(tao('div', { class: 'tum tren' }, hangLa));
  k.bay(hangCho, nutChinh(`Đợi ${c.gio} giờ`, () => {
    if (ban) return; ban = true; const m = `${la.id}-${cho.id}`, ml = c.ml[m];
    chay(k, 14, 70, ve, () => {
      ban = false; so[m] = ml; keng(680, 0.2); k.noi(ml === 0 ? c.khong : c.noi[m] ?? c.co);
      bang.replaceChildren(...Object.entries(so).map(([x, v]) => { const [a, b] = x.split('-'); return tao('li', { class: 'co' }, `${c.la.find(y => y.id === a).chu}, ${c.cho.find(y => y.id === b).ngan}: ${v} phần nước`); }));
      const ds = Object.keys(so), duSang = ds.some(x => !x.startsWith('khong') && so[x.replace(/nang|ram/, z => z === 'nang' ? 'ram' : 'nang')] !== undefined);
      const du = ds.some(x => x.startsWith('khong')) && duSang && ds.length >= 4;
      k.viec(du ? '' : !ds.some(x => x.startsWith('khong')) ? c.thieuLa : !duSang ? c.thieuSang : c.thieu);
      if (du) { vui(); k.keo(); k.bay(nutChinh(c.nutHoi, () => hoi(k, c.hoi[0], () => hoi(k, c.hoi[1], xong)))); }
    });
  }));
  k.tum.after(bang); ve();
}

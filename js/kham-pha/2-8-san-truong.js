// Trạm 2.8: chọn chỗ trồng bốn cây trong sân trường rồi chờ một tháng xem cây nào vui, cây nào phải dời.
import { tao } from '../man-hinh/chung.js';
import { hinh } from '../loi/to-khoi.js';
import { lam, nutChinh, nhomChon, cay, nhan } from './chung-kp.js';
import { keng, ngo, vui } from '../loi/am-thanh.js';

const VI = { san: [96, 214], ram: [256, 214], ao: [420, 214], rao: [566, 214] };
export default function sanTruong(khung, { thamSo: c, xong }) {
  const k = lam(khung, { moDau: c.moDau, dau: c.viec }), o = {}; let cam = c.cay[0], heo = {};
  function ve() {
    k.ve('Sân trường có bốn chỗ: ' + c.cho.map(x => `${x.ten}: ${o[x.id] ? c.cay.find(y => y.id === o[x.id]).ten : 'trống'}`).join(', '), `<rect width="640" height="340" fill="#cdeaf6"/><rect y="150" width="640" height="190" fill="#a4cf74"/>${hinh('y-nang', 30, 8, 80)}<rect x="176" y="44" width="160" height="112" rx="8" fill="#f6dfae"/><path d="M164 50L256 8L348 50z" fill="#c45a3c"/><rect x="236" y="100" width="40" height="56" fill="#8a5a34"/><rect x="176" y="150" width="160" height="98" fill="#6f9f58" data-phang=""/><ellipse cx="420" cy="216" rx="74" ry="34" fill="#5fb4d4"/>${[0, 1, 2, 3, 4].map(i => `<path d="M${512 + i * 28} 130v76" stroke="#d9a566" stroke-width="9" fill="none"/>`).join('')}<path d="M502 150H640M502 184H640" stroke="#d9a566" stroke-width="8" fill="none"/>
      ${c.cho.map(x => { const [a, b] = VI[x.id]; return (o[x.id] ? cay(o[x.id], a, b + 26, 118, heo[x.id] === false ? 'style="filter:sepia(.9) saturate(.6) brightness(.9)"' : '') : `<circle cx="${a}" cy="${b + 6}" r="22" fill="#fffdf7" stroke="#8a5a34" stroke-width="4"/><path d="M${a - 9} ${b + 6}h18M${a} ${b - 3}v18" stroke="#8a5a34" stroke-width="4"/>`) + nhan(a, 278, x.ngan, 20); }).join('')}`);
  }
  const chonCay = nhomChon(c.cay, x => { cam = x; keng(480, 0.1); k.noi(x.chao); }, 0);
  const cho = tao('button', { class: 'nut chinh to', type: 'button', disabled: true, onclick: () => {
    heo = {}; const loi = [];
    for (const x of c.cho) { const y = c.cay.find(z => z.id === o[x.id]); heo[x.id] = y.cho === x.id; if (!heo[x.id]) loi.push(y.sai[x.id]); }
    ve(); k.viec('Một tháng sau');
    if (loi.length) { ngo(); k.noi(`${loi[0]} ${c.doi}`); cho.disabled = true; return; }
    vui(); k.noi(c.duoc); k.keo(); k.bay(); xong();
  } }, c.nutCho);
  const nutCho = c.cho.map(x => tao('button', { class: 'nut to', type: 'button', onclick: () => {
    for (const i in o) if (o[i] === cam.id) delete o[i];
    o[x.id] = cam.id; heo = {}; keng(620, 0.12); k.viec(c.viec); k.noi(`${cam.ten} đứng ở ${x.ten.toLowerCase()}. ${x.ta}`); cho.disabled = c.cho.some(y => !o[y.id]);
    const ke = c.cay.findIndex(y => !Object.values(o).includes(y.id)); if (ke >= 0) { cam = c.cay[ke]; chonCay.forEach((b, i) => b.setAttribute('aria-pressed', String(i === ke))); }
    ve();
  } }, x.ten));
  k.keo(tao('div', { class: 'tum tren' }, chonCay)); k.bay(nutCho, cho); ve();
}

// Trạm 3.8: làm lại một tờ giấy từ giấy cũ, tự chọn bước kế tiếp; rồi tái chế nhiều lần xem sợi giấy ngắn dần.
import { lam, nut, nutChinh, thanhKeo, hoi, nhan } from './chung-kp.js';
import { ngau } from './ngau-nhien.js';
import { keng, ngo, vui } from '../loi/am-thanh.js';

const chauNuoc = (nuoc, trong) => `<path d="M150 150H490L460 300H180z" fill="#5b8fb9"/><path d="M168 168H472L450 284H190z" fill="${nuoc}"/>${trong}`;
export default function taiGiay(khung, { thamSo: c, xong }) {
  const k = lam(khung, { moDau: c.moDau, dau: `Bước 1 trên ${c.buoc.length}` }), g = ngau(4); let b = 0;
  const manh = (n, x0, x1, y0, y1, co) => Array.from({ length: n }, (_, i) => { const x = x0 + g() * (x1 - x0), y = y0 + g() * (y1 - y0), q = g() * 90; return `<rect x="${x}" y="${y}" width="${co}" height="${co * 0.75}" fill="${i % 4 ? '#f4f1e6' : '#cfdcea'}" transform="rotate(${q} ${x} ${y})"/>`; }).join('');
  const CANH = [
    () => [0, 1, 2].map(i => `<rect x="${196 + i * 26}" y="${70 + i * 20}" width="200" height="150" rx="4" fill="#fffdf2" transform="rotate(${-8 + i * 7} 300 160)"/>`).join('') + [0, 1, 2, 3, 4].map(i => `<path d="M270 ${142 + i * 20}h130" stroke="#7a94b8" stroke-width="5"/>`).join(''),
    () => manh(60, 150, 470, 120, 270, 34),
    () => chauNuoc('#a9d8ea', manh(34, 200, 420, 176, 260, 24)),
    () => chauNuoc('#dcdccb', Array.from({ length: 70 }, () => { const x = 200 + g() * 230, y = 178 + g() * 92; return `<path d="M${x} ${y}q8 -${g() * 12} 18 ${g() * 8}" stroke="#fffef6" stroke-width="3" fill="none"/>`; }).join('')),
    () => `<rect x="150" y="80" width="340" height="190" rx="8" fill="#a9713f"/><rect x="172" y="100" width="296" height="150" fill="#e9e5d3"/>${Array.from({ length: 14 }, (_, i) => `<path d="M${182 + i * 21} 100v150" stroke="#cfc9b2" stroke-width="2"/>`).join('')}${Array.from({ length: 9 }, (_, i) => `<path d="M${180 + i * 34} 282q-7 14 0 20 7 -6 0 -20z" fill="#5aa9d6"/>`).join('')}`,
    () => `<circle cx="560" cy="60" r="38" fill="#ffc928"/><path d="M60 90H580" stroke="#8a5a34" stroke-width="7"/><path d="M200 92H440V268Q400 256 360 268T280 266T200 268z" fill="#fbf6e2"/>${Array.from({ length: 26 }, () => { const x = 212 + g() * 206, y = 104 + g() * 146; return `<path d="M${x} ${y}l10 4" stroke="#c9b98a" stroke-width="2.5"/>`; }).join('')}<rect x="226" y="78" width="12" height="32" rx="4" fill="#e8743b"/><rect x="402" y="78" width="12" height="32" rx="4" fill="#e8743b"/>`,
  ];
  const ve = i => k.ve(i ? c.buoc[i - 1].ta : 'Một chồng giấy đã viết', `<rect width="640" height="340" fill="#dcebf2"/><rect y="250" width="640" height="90" fill="#d9a566"/>${CANH[i]()}`);
  const thu = [2, 0, 4, 1, 3];
  function luot() {
    k.bay(thu.map(i => c.buoc[i]).filter(x => c.buoc.indexOf(x) >= b).map(x => nut(x.chu, () => {
      const i = c.buoc.indexOf(x);
      if (i !== b) { ngo(); k.noi(x.som); return; }
      b++; ve(b); keng(420 + b * 60, 0.2); k.noi(x.noi); k.viec(b < c.buoc.length ? `Bước ${b + 1} trên ${c.buoc.length}` : '');
      if (b < c.buoc.length) luot(); else { vui(); k.bay(nutChinh(c.nutSoi, soi)); }
    })));
  }
  function soi() {
    let lan = 0, them = false; const thu2 = new Set();
    const veS = () => { const r = ngau(9), L = them ? 74 : 92 - lan * 13; k.ve(`Sợi giấy sau ${lan} lần làm lại, sợi ${L > 60 ? 'còn dài' : 'đã ngắn'}`, `<rect width="640" height="340" fill="#efe9d8"/>${Array.from({ length: 74 }, (_, i) => { const x = 40 + r() * 560, y = 30 + r() * 280, q = r() * 6.28, l = them && i % 3 === 0 ? 110 : them ? 34 : L; return `<path d="M${x} ${y}q${Math.cos(q) * l * 0.5 + 9} ${Math.sin(q) * l * 0.5 - 9} ${Math.cos(q) * l} ${Math.sin(q) * l}" stroke="${them && i % 3 === 0 ? '#c98f4a' : '#a89a78'}" stroke-width="5" fill="none" stroke-linecap="round"/>`; }).join('')}${nhan(320, 36, them ? 'Đã thêm sợi mới' : lan ? `Làm lại ${lan} lần` : 'Giấy mới', 24)}`); };
    veS(); k.noi(c.soi.moDau); k.viec(c.soi.viec); k.bay();
    k.keo(thanhKeo('Số lần làm lại', { max: 6, chu: v => `${v} lần`, khi: v => { lan = v; veS(); keng(520 - v * 40, 0.1); k.noi(c.soi.muc.findLast(x => v >= x.tu).noi); if (v === 6 && !thu2.has(6)) { thu2.add(6); k.bay(nutChinh(c.soi.nut, () => { them = true; veS(); vui(); hoi(k, c.hoi, xong); })); } } }));
  }
  ve(0); luot();
}

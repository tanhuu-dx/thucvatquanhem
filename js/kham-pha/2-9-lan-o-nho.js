// Trạm 2.9: thử ba chỗ cho cây lan, cho mưa rơi để xem rễ uống nước, rồi soi chỗ bám của lan và tầm gửi.
import { lam, nut, nutChinh, thanhKeo, hoi, cay, nen, nhan, mua } from './chung-kp.js';
import { keng, ngo, vui } from '../loi/am-thanh.js';

const pha = (a, b, t) => `rgb(${[0, 1, 2].map(i => Math.round(a[i] + (b[i] - a[i]) * t)).join(',')})`;
export default function lanONho(khung, { thamSo: c, xong }) {
  const k = lam(khung, { moDau: c.moDau, dau: c.viec }), da = new Set();
  const veCho = x => k.ve(x ? x.ta : 'Cây lan chờ một chỗ ở', x?.id === 'nang' ? nen('#ffe9b0', '#c9b27a') + '<circle cx="540" cy="66" r="44" fill="#ffc928"/>' + cay('phong-lan', 300, 292, 240, 'style="filter:sepia(.8) brightness(1.05)"') : x?.id === 'dat' ? nen('#cdeaf6', '#6b4a34', 236) + cay('phong-lan', 300, 316, 240, 'style="filter:sepia(.6) saturate(.6) brightness(.75)"') + '<rect y="250" width="640" height="90" fill="#5b3d2a"/>' : nen('#cdeaf6', '#8cc06a') + cay('phong-lan', 320, 300, 280));
  k.bay(c.cho.map(x => nut(x.chu, e => {
    veCho(x); k.noi(x.kq); da.add(x.id); e.currentTarget.classList.add('da-thu'); x.tot ? keng(740, 0.25) : ngo();
    if (da.size === c.cho.length) k.bay(nutChinh(c.nutRe, re));
  })));
  veCho();
  // Rễ phóng to: áo xốp trắng ngậm nước thì hóa xanh
  function re() {
    let mo = false; k.viec(c.re.viec); k.noi(c.re.moDau);
    const ve = m => { const mau = pha([238, 240, 228], [126, 176, 92], m / 4), R = 60 + m * 4; k.ve(`Rễ lan phóng to, mưa mức ${m}`, `<rect width="640" height="340" fill="${m ? '#a9cfe0' : '#d9eef6'}"/>${m ? mua(8 + m * 9, 0, 640, 300) : ''}<path d="M0 262Q300 236 640 262V340H0z" fill="#8a6a4c"/><circle cx="330" cy="176" r="${R + 22}" fill="${mau}"/><circle cx="330" cy="176" r="62" fill="#b9d98a"/><circle cx="330" cy="176" r="22" fill="#f1e6b8"/>${Array.from({ length: 22 }, (_, i) => { const a = i / 22 * 6.283, q = R + 4; return `<circle cx="${330 + Math.cos(a) * q}" cy="${176 + Math.sin(a) * q}" r="7" fill="${m > i % 4 ? '#4fa9dc' : '#ffffff'}"/>`; }).join('')}${nhan(120, 60, 'Áo xốp', 24)}<path d="M160 72L244 132" stroke="#2f2a20" stroke-width="3"/>${nhan(540, 70, 'Lõi dẫn nước', 24)}<path d="M480 84L348 168" stroke="#2f2a20" stroke-width="3"/>`); };
    ve(0); k.bay();
    k.keo(thanhKeo('Mưa', { max: 4, chu: v => ['Trời khô', 'Sương', 'Mưa nhỏ', 'Mưa vừa', 'Mưa to'][v], khi: v => { ve(v); keng(300 + v * 60, 0.1); k.noi(c.re.muc[v]); if (v === 4 && !mo) { mo = true; k.bay(nutChinh(c.re.nut, soSanh)); } } }));
  }
  function soSanh() {
    vui();
    k.ve('Cắt ngang cành cây: rễ lan nằm trên vỏ, giác mút của tầm gửi cắm vào gỗ', `<rect width="640" height="340" fill="#d9eef6"/>${[0, 330].map(x => `<rect x="${x + 6}" y="180" width="298" height="150" rx="14" fill="#7a5a40"/><rect x="${x + 6}" y="204" width="298" height="126" rx="12" fill="#e3c08c"/>${[232, 262, 292].map(y => `<path d="M${x + 20} ${y}H${x + 290}" stroke="#5aa9d6" stroke-width="5" stroke-dasharray="16 12"/>`).join('')}`).join('')}${cay('phong-lan', 150, 176, 120)}<path d="M150 150Q90 166 40 174M150 150Q210 168 270 174M150 150Q146 170 120 175" stroke="#eef0e4" stroke-width="12" fill="none"/>${[[-46, 86], [0, 56], [46, 86], [-24, 118], [26, 118]].map(([a, b]) => `<path d="M480 168Q${480 + a / 2} ${b + 40} ${480 + a} ${b}" stroke="#7a8a4a" stroke-width="6" fill="none"/><ellipse cx="${480 + a}" cy="${b}" rx="24" ry="13" fill="#7fae4c"/>`).join('')}<path d="M458 176H502L486 268H474z" fill="#7a8a4a"/>${nhan(150, 32, 'Phong lan', 24)}${nhan(480, 32, 'Tầm gửi', 24)}`);
    hoi(k, c.hoi, xong);
  }
}

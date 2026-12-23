// Trạm 5.5: kéo mười hai tháng xem lá ở đất ẩm, lá ở chỗ khô và túi ni lông; rồi thử một khu rừng không có nấm, vi khuẩn.
import { lam, nutChinh, thanhKeo, hoi, nhan, cay } from './chung-kp.js';
import { ngau } from './ngau-nhien.js';
import { keng, ngo, vui } from '../loi/am-thanh.js';

const LA = 'M0 0C-44 -10 -56 -62 0 -96 56 -62 44 -10 0 0z';
function chiecLa(x, y, tan) {
  const r = ngau(7), mau = tan < 0.35 ? '#c9853f' : tan < 0.7 ? '#94623a' : '#5e4129';
  if (tan > 0.93) return Array.from({ length: 16 }, () => `<circle cx="${x - 50 + r() * 100}" cy="${y - 4 + r() * 12}" r="${4 + r() * 4}" fill="#4a3020"/>`).join('');
  const gan = `<path d="M${x} ${y + 8}V${y - 90}${[-70, -52, -34, -18].map(d => `M${x} ${y + d}l-26 -14M${x} ${y + d}l26 -14`).join('')}" stroke="#7a4a24" stroke-width="4" fill="none"/>`;
  return `<path d="${LA}" transform="translate(${x} ${y})" fill="${mau}" opacity="${tan > 0.7 ? 0.45 : 1}"/>${gan}` + Array.from({ length: Math.round(tan * 20) }, () => `<ellipse cx="${x - 30 + r() * 60}" cy="${y - 78 + r() * 66}" rx="${4 + r() * 6}" ry="${4 + r() * 5}" fill="#6b4a34"/>`).join('');
}
export default function laRung(khung, { thamSo: c, xong }) {
  const k = lam(khung, { moDau: c.moDau, dau: c.viec }); let co = true, t = 0;
  function ve() {
    const am = co ? Math.min(1, t / 9) : t * 0.012, kho = co ? t * 0.028 : t * 0.012, r = ngau(3);
    k.ve(`Tháng ${t}: lá ở đất ẩm ${am > 0.93 ? 'đã thành mùn' : am > 0.4 ? 'đang mục' : 'còn nguyên'}, túi ni lông còn nguyên`, `<rect width="640" height="340" fill="#d9ecd6"/><rect y="196" width="214" height="144" fill="#6b4a34"/><rect x="214" y="196" width="212" height="144" fill="#c9bfae"/><rect x="426" y="196" width="214" height="144" fill="#6b4a34"/><path d="M214 0V340M426 0V340" stroke="#fffdf7" stroke-width="6"/>${chiecLa(107, 238, am)}${chiecLa(320, 238, kho)}<path d="M492 244L498 160Q533 172 568 160L574 244z" fill="#eef4f8" stroke="#9db4c4" stroke-width="4"/><path d="M504 162q3 -34 15 -34t10 38M540 166q0 -38 12 -38t12 34" fill="none" stroke="#9db4c4" stroke-width="5"/>${co && t > 1 && am < 0.99 ? Array.from({ length: 14 }, () => { const x = 50 + r() * 114, y = 176 + r() * 70; return `<path d="M${x} ${y}q9 -9 19 0t17 5" stroke="#fffdf2" stroke-width="2.6" fill="none"/>`; }).join('') : ''}${co && t >= 8 ? `<path d="M170 240q-3 -24 0 -36M170 220q-16 -4 -18 -18 16 2 18 18zM170 212q14 -4 16 -18 -14 2 -16 18z" stroke="#4f9a4a" stroke-width="4" fill="#5aa845"/>` : ''}${!co ? Array.from({ length: Math.round(t * 0.8) }, (_, i) => `<path d="${LA}" transform="translate(${28 + (i * 53) % 590} ${330 - Math.floor(i / 4) * 12}) rotate(${i * 47}) scale(.42)" fill="${i % 2 ? '#c9853f' : '#b0702f'}"/>`).join('') : ''}${c.o.map((x, i) => nhan(107 + i * 213, 36, x, 20)).join('')}${nhan(320, 322, `Tháng ${t}`, 22)}`);
  }
  const keo = khi => thanhKeo('Số tháng', { max: 12, chu: v => `Tháng ${v}`, khi: v => { t = v; ve(); keng(400 - v * 14, 0.08); khi(v); } });
  let da = false; ve();
  k.keo(keo(v => { k.noi(c.thang.findLast(x => v >= x.tu).noi); if (v === 12 && !da) { da = true; k.bay(nutChinh(c.nutBo, () => {
    co = false; t = 0; ngo(); ve(); k.noi(c.bo); k.viec(c.viecBo); k.bay(); let xg = false;
    k.keo(keo(w => { if (w === 12 && !xg) { xg = true; k.noi(c.day); k.bay(nutChinh(c.nutHoi, () => hoi(k, c.hoi, () => { co = true; t = 12; ve(); k.san.querySelector('svg').innerHTML += cay('nam-so', 107, 206, 74); vui(); xong(); }))); } }));
  })); } }));
}

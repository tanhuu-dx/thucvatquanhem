// Trạm 3.9: kéo hai mươi bốn giờ xem bốn loài hoa nở và khép, làm theo lời nhắn của bốn vị khách, rồi cho trời mưa.
import { hinh } from '../loi/to-khoi.js';
import { lam, nut, nutChinh, thanhKeo, nen, nhan } from './chung-kp.js';
import { keng, ngo, vui } from '../loi/am-thanh.js';

const X = [84, 240, 400, 556];
export default function dongHoHoa(khung, { thamSo: c, xong }) {
  const k = lam(khung, { moDau: c.moDau }); let gio = 12, mua = false, i = 0;
  const no = (h, g = gio) => (h.canNang && mua) ? 0 : h.tu < h.den ? +(g >= h.tu && g < h.den) : +(g >= h.tu || g < h.den);
  const bong = (h, x, mo) => { const n = h.canh, R = 48, la = `<path d="M${x} 292V196" stroke="#5f9a45" stroke-width="8" fill="none"/><path d="M${x} 262q-34 -4 -44 -30 34 0 44 30zM${x} 246q30 -6 38 -30 -32 2 -38 30z" fill="#6bab4c"/>`; return la + (mo ? Array.from({ length: n }, (_, j) => `<ellipse cx="${x}" cy="${166 - R * 0.52}" rx="${n > 7 ? 10 : 19}" ry="${R * 0.56}" fill="${h.mau}" stroke="${h.vien}" stroke-width="1.5" transform="rotate(${j * 360 / n} ${x} 166)"/>`).join('') + `<circle cx="${x}" cy="166" r="12" fill="#ffd24a"/>` : `<path d="M${x} 198Q${x - 24} 172 ${x} 128Q${x + 24} 172 ${x} 198z" fill="${h.mau}" stroke="${h.vien}" stroke-width="2"/><path d="M${x} 200q-19 -8 -17 -30 12 6 17 22 5 -16 17 -22 2 22 -17 30z" fill="#5f9a45"/>`); };
  function ve() {
    const dem = gio < 5 || gio >= 19, u = (gio - 5) / 14;
    k.ve(`${gio} giờ${mua ? ', trời mưa' : ''}. Đang nở: ${c.hoa.filter(h => no(h)).map(h => h.ten).join(', ') || 'không hoa nào'}`, nen(mua ? '#9fb4c0' : dem ? '#2f3a63' : gio < 7 || gio > 16 ? '#ffd9a8' : '#bfe6f7', dem ? '#3f6b46' : '#8cc06a', 290) + (mua ? Array.from({ length: 26 }, (_, j) => `<path class="hat-mua" style="animation-delay:${(j * 0.17) % 0.9}s" d="M${(j * 97) % 640} ${8 + (j * 53) % 220}l-5 18" stroke="#4f86a8" stroke-width="3.5"/>`).join('') : dem ? hinh('e-trang', 480, 14, 64) : hinh('y-nang', 40 + u * 490, 60 - Math.sin(Math.PI * u) * 54, 64)) + c.hoa.map((h, j) => bong(h, X[j], no(h)) + nhan(X[j], 322, h.ten, 19)).join(''));
  }
  const keo = khi => thanhKeo('Giờ trong ngày', { max: 23, value: gio, chu: h => `${h} giờ`, khi: h => { gio = h; ve(); keng(300 + (h % 12) * 20, 0.05); khi?.(); } });
  function luot() {
    const v = c.khach[i]; k.viec(v.viec); k.keo(keo());
    k.bay(nutChinh('Mời khách tới giờ này', () => {
      const cho = c.hoa.find(h => h.id === v.hoa), khac = v.khong && c.hoa.find(h => h.id === v.khong);
      if (!no(cho)) { ngo(); k.noi(v.sai); return; }
      if (khac && no(khac)) { ngo(); k.noi(v.saiKhac); return; }
      keng(740, 0.25); k.noi(v.dung);
      if (++i < c.khach.length) luot(); else { gio = 10; ve(); k.keo(); k.viec(''); k.bay(nut(c.nutMua, () => { mua = true; ve(); vui(); k.noi(c.mua); k.bay(); xong(); }, 'chinh to')); }
    }));
  }
  ve(); luot();
}

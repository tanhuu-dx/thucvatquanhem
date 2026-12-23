// Trạm 1.9: mặt trời đi, bóng cây đi theo. Tìm chỗ râm cho ông ở ba giờ khác nhau rồi so tán me với tán cau.
import { hinh } from '../loi/to-khoi.js';
import { lam, nut, nutChinh, thanhKeo, nhomChon, cay, nguoi, nen, nhan } from './chung-kp.js';
import { keng, ngo, vui } from '../loi/am-thanh.js';

const CHO = { trai: 130, giua: 320, phai: 510 };
export default function bongNang(khung, { thamSo: c, xong }) {
  const k = lam(khung, { moDau: c.moDau }); let i = 0, gio = c.luot[0].gio, cho = null, loai = 'me';
  // Trước trưa mặt trời ở bên trái nên bóng ngả sang phải (d dương), sau trưa thì ngược lại
  function ve(nhanh) {
    const u = (gio - 6) / 12, x = 60 + u * 520, y = 92 - Math.sin(Math.PI * u) * 66, d = 12 - gio, dai = Math.abs(d), rong = loai === 'me' ? 92 : 24, tam = 320 + d * 60;
    const bong = dai > 5.5 ? '' : `<ellipse cx="${tam}" cy="292" rx="${rong + dai * 12}" ry="${loai === 'me' ? 24 : 11}" fill="#35603a" opacity="${0.62 - dai * 0.06}" data-phang=""/>${`<path d="M320 286L${tam} 292" stroke="#35603a" stroke-opacity=".5" stroke-width="${loai === 'me' ? 20 : 10}"/>`}`;
    k.ve(`${gio} giờ, mặt trời ${d > 1 ? 'bên trái, bóng cây ngả sang phải' : d < -1 ? 'bên phải, bóng cây ngả sang trái' : 'trên cao, bóng nằm ngay dưới gốc'}`, nen(dai > 4 ? '#ffd9a8' : '#bfe6f7', '#a4cf74', 256) + hinh('y-nang', x - 38, y - 38, 76) + bong + cay(loai, 320, 296, loai === 'me' ? 236 : 262) + (cho ? nguoi('ong', CHO[cho], 330, 118) : nhanh ? '' : Object.values(CHO).map(a => `<circle cx="${a}" cy="312" r="15" fill="#fffdf7" stroke="#8a5a34" stroke-width="4"/>`).join('')));
  }
  function luot() {
    const l = c.luot[i]; gio = l.gio; cho = null; ve(); k.viec(l.viec);
    k.bay(nhomChon(c.cho, x => {
      cho = x.id; ve();
      if (x.id !== l.dung) { ngo(); k.noi(l.sai[x.id]); return; }
      keng(740, 0.25); k.noi(l.noi);
      k.bay(nutChinh(i + 1 < c.luot.length ? 'Giờ khác' : c.nutKeo, () => { if (++i < c.luot.length) { k.noi(c.nua); luot(); } else tuDo(); }));
    }));
  }
  function tuDo() {
    cho = null; gio = 7; const da = new Set(); let doi = false; ve(true); k.noi(c.keo); k.viec('');
    k.keo(thanhKeo('Giờ trong ngày', { min: 7, max: 17, value: 7, chu: h => `${h} giờ`, khi: h => { gio = h; da.add(h < 10 ? 's' : h < 14 ? 't' : 'c'); ve(true); keng(300 + (6 - Math.abs(h - 12)) * 60, 0.06); if (da.size === 3 && !doi) { doi = true; k.noi(c.moc); k.bay(nut(c.nutCau, soCau)); } } }));
    k.bay();
  }
  function soCau() { loai = 'cau'; gio = 12; k.keo(); ve(true); vui(); k.noi(c.cau); k.bay(); xong(); }
  luot();
}

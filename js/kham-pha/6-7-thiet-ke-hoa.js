// Trạm 6.7: ghép màu, mùi và giờ nở để mời đúng khách: ong, bướm đêm, rồi gió.
import { tao } from '../man-hinh/chung.js';
import { hinh } from '../loi/to-khoi.js';
import { lam, nutChinh, nhomChon, chay, hoi, nen, nhan } from './chung-kp.js';
import { keng, ngo, vui } from '../loi/am-thanh.js';

const buom = (x, y) => `<g transform="translate(${x} ${y})"><path d="M0 0C-40 -46 -70 -20 -50 8 -34 26 -12 16 0 0zM0 0C40 -46 70 -20 50 8 34 26 12 16 0 0z" fill="#b9a58a"/><circle cx="-36" cy="-8" r="7" fill="#6b5138"/><circle cx="36" cy="-8" r="7" fill="#6b5138"/><ellipse rx="7" ry="20" fill="#7a6048"/></g>`;
export default function thietKeHoa(khung, { thamSo: c, xong }) {
  const k = lam(khung, { moDau: c.moDau }), chon = {}; let i = 0, ban = false;
  function ve(u = 0, nhan2 = false) {
    const dem = chon.gio === 'dem', K = c.khach[i], nho = chon.mau === 'xanh', x = 40 + u * 230, y = 70 + u * 40, m = { vang: '#ffc62e', trang: '#fffdf4', xanh: '#b5cf7a' }[chon.mau] ?? '#d9d4c4', R = nho ? 22 : 62;
    const hoa = nho ? Array.from({ length: 9 }, (_, j) => `<ellipse cx="${320 + (j % 2 ? 15 : -15)}" cy="${84 + j * 13}" rx="13" ry="8" fill="${m}"/><path d="M${320 + (j % 2 ? 24 : -24)} ${86 + j * 13}l${j % 2 ? 13 : -13} 11" stroke="#e6d27a" stroke-width="4"/>`).join('') : Array.from({ length: 7 }, (_, j) => `<ellipse cx="320" cy="${132 - R * 0.62}" rx="24" ry="${R * 0.62}" fill="${m}" stroke="#00000022" transform="rotate(${j * 51.4} 320 132)"/>`).join('') + '<circle cx="320" cy="132" r="20" fill="#e8952e"/>';
    k.ve(`Bông hoa em ghép${chon.mau ? `, màu ${c.nhom[0].chon.find(z => z.id === chon.mau).chu.toLowerCase()}` : ''}`, nen(dem ? '#2f3a63' : '#bfe6f7', dem ? '#3f6b46' : '#8cc06a', 290) + (dem ? hinh('e-trang', 540, 16, 64) : hinh('y-nang', 536, 12, 72)) + `<path d="M320 300V150" stroke="#5f9a45" stroke-width="11" fill="none"/><path d="M320 262q-50 -4 -66 -42 50 0 66 42zM320 244q48 -6 62 -42 -48 2 -62 42z" fill="#6bab4c"/>${hoa}${chon.mui === 'thom' ? [-1, 0, 1].map(d => `<path d="M${320 + d * 54} 62q-13 -13 0 -26t0 -26" stroke="#e2579a" stroke-width="5" fill="none"/>`).join('') : ''}` + (K.id === 'ong' ? hinh('ong-mat', x - 36, y - 36, 72) : K.id === 'buom' ? buom(x, y) : `<path d="M${20 + u * 60} 90H${190 + u * 60}q26 0 22 -24t-28 -10M${10 + u * 60} 124H${230 + u * 60}q26 2 20 24t-26 6" stroke="#ffffff" stroke-width="8" fill="none"/>${nhan2 ? Array.from({ length: 24 }, (_, j) => `<circle cx="${360 + (j * 37) % 260}" cy="${70 + (j * 29) % 120}" r="4" fill="#f3d23a"/>`).join('') : ''}`) + nhan(100, 320, `Khách: ${K.ten}`, 20));
  }
  const moi = nutChinh('Mời khách', () => {
    if (ban) return; ban = true; const K = c.khach[i], lech = c.nhom.find(n => K.hop[n.id] && !K.hop[n.id].includes(chon[n.id]));
    chay(k, 14, 55, u => ve(lech ? Math.sin(u * Math.PI) * 0.5 : u, !lech), () => {
      ban = false; if (lech) { ngo(); k.noi(K.sai[lech.id]); return; }
      vui(); k.noi(K.dung); k.viec(''); k.keo();
      k.bay(nutChinh(i + 1 < c.khach.length ? 'Khách tiếp theo' : c.nutHoi, () => { if (++i < c.khach.length) luot(); else { i--; hoi(k, c.hoi, xong); } }));
    });
  });
  function luot() {
    for (const n of c.nhom) delete chon[n.id];
    moi.disabled = true; k.viec(c.khach[i].viec); k.noi(c.khach[i].moi); ve();
    k.keo(...c.nhom.map(n => tao('div', { class: 'hang giua', role: 'group', 'aria-label': n.ten }, tao('strong', {}, n.ten), nhomChon(n.chon, x => { chon[n.id] = x.id; keng(480, 0.1); moi.disabled = c.nhom.some(z => !chon[z.id]); ve(); }))));
    k.bay(moi);
  }
  luot(); k.noi(`${c.moDau} ${c.khach[0].moi}`);
}

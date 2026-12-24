// Trạm 1.10: chọn ngày tuốt lá mai cho hoa nở đúng Tết (năm ấm rồi năm rét), sau đó chọn lá gói bánh chưng.
import { lam, nutChinh, thanhKeo, hoi, chay, nen, nhan, nguoi, hinh } from './chung-kp.js';
import { ngau } from './ngau-nhien.js';
import { keng, ngo, vui } from '../loi/am-thanh.js';

const TET = 30; // coi tháng Chạp có 30 ngày, mùng một Tết là ngày 31
const CANH = [[320, 172, 214, 84], [320, 166, 262, 48], [320, 160, 322, 34], [320, 166, 382, 52], [320, 176, 432, 92], [320, 196, 200, 134], [320, 196, 444, 140]];
const NU = (() => { const r = ngau(5); return CANH.flatMap(([x0, y0, x1, y1]) => [0.52, 0.72, 0.9, 1].map(u => [x0 + (x1 - x0) * u + (r() - 0.5) * 22, y0 + (y1 - y0) * u + (r() - 0.5) * 18])); })();
const hoaMai = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${[0, 72, 144, 216, 288].map(g => `<ellipse cy="-9" rx="7.5" ry="9.5" fill="#ffcf1f" transform="rotate(${g})"/>`).join('')}<circle r="4.5" fill="#d9801a"/></g>`;

export default function canhMai(khung, { thamSo: c, xong }) {
  const k = lam(khung, { moDau: c.moDau, dau: c.viec }); let v = 0, tuot = 10;
  // la: còn lá hay không; lon: độ lớn của nụ, 1 là vừa nở, quá 1.35 là rụng cánh
  function ve(ngay, la, lon) {
    const r = ngau(2), ret = v === 1, no = lon >= 0.95, rung = lon > 1.3;
    const cay = `<path d="M304 292Q316 232 306 190L316 160H328L334 192Q326 232 340 292z" fill="#6f5642"/>${CANH.map(([a, b, x, y]) => `<path d="M${a} ${b}Q${(a + x) / 2} ${b - 20} ${x} ${y}" stroke="#6f5642" stroke-width="7" stroke-linecap="round" fill="none"/>`).join('')}`;
    const tren = NU.map(([x, y], i) => la ? `<ellipse cx="${x}" cy="${y}" rx="15" ry="7.5" fill="${i % 3 ? '#4f9a45' : '#6cb452'}" transform="rotate(${(i * 47) % 180} ${x} ${y})"/>` : rung && i % 4 ? '' : no ? hoaMai(x, y, 1.05 + r() * 0.3) : `<ellipse cx="${x}" cy="${y}" rx="${3 + lon * 4}" ry="${4 + lon * 6}" fill="${lon > 0.6 ? '#c8cc3a' : '#86a83f'}"/>`).join('');
    const duoi = rung ? NU.map((_, i) => `<ellipse cx="${200 + (i * 37) % 250}" cy="${290 + (i * 13) % 26}" rx="8" ry="4.5" fill="#f2c21c"/>`).join('') : '';
    k.ve(`Ngày ${ngay} tháng Chạp. Cây mai ${la ? 'còn lá xanh' : rung ? 'đã rụng cánh hoa' : no ? 'nở vàng rực' : 'trụi lá, đầy nụ'}`, nen(ret ? '#cfdde8' : '#bfe6f7', ret ? '#9db98a' : '#8cc06a') + (ret ? `<g opacity=".5" stroke="#8fa6b8" stroke-width="4" stroke-linecap="round">${[60, 150, 480, 570].map((x, i) => `<path d="M${x} ${40 + i * 12}q18 -10 34 0t34 0" fill="none"/>`).join('')}</g>` : hinh('y-nang', 70, 62, 92)) + duoi + cay + tren + nguoi('ong-dung', 520, 316, 190) + nguoi('mam', 130, 316, 88) + `<g><rect x="520" y="14" width="106" height="92" rx="12" fill="#fffdf7" stroke="#d2453a" stroke-width="4"/><rect x="520" y="14" width="106" height="28" rx="10" fill="#d2453a" data-phang=""/><text x="573" y="34" text-anchor="middle" font-size="17" font-weight="700" fill="#fff">${ngay > TET ? 'Mùng 1' : 'Tháng Chạp'}</text><text x="573" y="88" text-anchor="middle" font-size="${ngay > TET ? 34 : 42}" font-weight="700" fill="#2f2a20">${ngay > TET ? 'Tết' : ngay}</text></g>` + nhan(200, 34, c.vong[v].ten, 21));
  }
  function chon() {
    ve(tuot, true, 0); k.viec(c.viec);
    k.keo(thanhKeo('Ngày tuốt lá', { min: 6, max: 27, value: tuot, chu: n => `Ngày ${n}, còn ${TET + 1 - n} ngày`, khi: n => { tuot = n; ve(n, true, 0); keng(300 + n * 12, 0.06); } }));
    k.bay(nutChinh(c.nut, tuotLa));
  }
  function tuotLa() {
    const cho = c.vong[v].cho, con = TET - tuot; k.keo(); k.bay(); k.viec('');
    chay(k, con + 1, 130, p => { const n = Math.round(p * (con + 1)); ve(tuot + n, false, Math.min(1.6, n / (cho + 0.5))); }, () => {
      const lech = con - cho; // dương: tuốt sớm quá, âm: muộn quá
      if (Math.abs(lech) > 1) { ngo(); k.noi(lech > 0 ? c.som : c.muon); ve(TET + 1, false, lech > 0 ? 1.6 : 0.5 + 0.4 * con / cho); k.bay(nutChinh('Thử ngày khác', chon)); return; }
      vui(); ve(TET + 1, false, 1); k.noi(c.dungNgay);
      if (v === 0) k.bay(nutChinh(c.nutRet, () => { v = 1; tuot = 19; k.noi(c.vong[1].ke); chon(); }));
      else hoiSau();
    });
  }
  const hoiSau = () => k.bay(nutChinh('Tiếp', () => hoi(k, c.hoiSao, () => k.bay(nutChinh(c.nutBanh, () => { k.ve('Chiếc bánh chưng buộc lạt', `<rect width="640" height="340" fill="#fbeed3"/><rect y="262" width="640" height="78" fill="#c98a52"/>${hinh('banh-chung', 320, 172, 250)}${nguoi('mam', 110, 300, 110)}`); hoi(k, c.hoiLa, xong); })))));
  k.noi(`${c.moDau} ${c.vong[0].ke}`); chon();
}

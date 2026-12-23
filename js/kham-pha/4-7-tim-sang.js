// Trạm 4.7: dời đèn xem mầm cong theo, xếp vách mê cung cho mầm chui ra, rồi thử đội mũ để biết phần nào "thấy" sáng.
import { tao } from '../man-hinh/chung.js';
import { lam, nut, nutChinh, nhomChon, hoi, chay, nhan } from './chung-kp.js';
import { keng, ngo, vui } from '../loi/am-thanh.js';

const mamCay = (x, y, cao, nga, { mu = '', nhat = 0 } = {}) => { const tx = x + nga * cao * 0.62, ty = y - cao * (1 - Math.abs(nga) * 0.22), m = nhat ? '#c9cf7a' : '#6fae45', q = nga * 46; return `<path d="M${x} ${y}Q${x} ${y - cao * 0.66} ${tx} ${ty}" stroke="${m}" stroke-width="10" fill="none"/>` + (mu === 'ngon' ? `<path d="M${tx - 17} ${ty + 16}L${tx - 13} ${ty - 28}H${tx + 13}L${tx + 17} ${ty + 16}z" fill="#3b3650" transform="rotate(${q} ${tx} ${ty})"/>` : `<g transform="translate(${tx} ${ty}) rotate(${q})"><path d="M0 2Q-34 2 -40 -20 -10 -26 0 2zM0 2Q34 2 40 -20 10 -26 0 2z" fill="${nhat ? '#d9dc92' : '#5aa845'}"/></g>`) + (mu === 'goc' ? `<rect x="${x - 13}" y="${y - cao * 0.4}" width="26" height="${cao * 0.4}" rx="5" fill="#3b3650"/>` : ''); };
const den = (x, y) => `<circle cx="${x}" cy="${y}" r="40" fill="#fff3b0" opacity=".75" data-phang=""/><circle cx="${x}" cy="${y}" r="20" fill="#ffd23a"/>`;
const chauNho = (x, y) => `<path d="M${x - 40} ${y}h80l-11 50h-58z" fill="#d0714a"/>`;
export default function timSang(khung, { thamSo: c, xong }) {
  const k = lam(khung, { moDau: c.moDau, dau: c.viec }), da = new Set(); let nga = 0;
  const HUONG = { trai: [70, 120, -0.9], tren: [320, 40, 0], phai: [570, 120, 0.9] };
  const veDen = h => { const [x, y] = HUONG[h]; k.ve(`Đèn ở ${c.den.find(d => d.id === h).chu.toLowerCase()}, mầm ngả theo`, `<rect width="640" height="340" fill="#4a4a66"/>${den(x, y)}${chauNho(320, 262)}${mamCay(320, 264, 150, nga)}`); };
  let ban = false, dau = 'tren';
  const cacDen = nhomChon(c.den, d => {
    if (ban) return; ban = true; const tu = nga, toi = HUONG[d.id][2]; dau = d.id;
    chay(k, 14, 55, u => { nga = tu + (toi - tu) * u; veDen(dau); }, () => { ban = false; k.noi(d.noi); keng(620, 0.15); da.add(d.id); if (da.size === 3) k.bay(nutChinh(c.nutHop, hop)); });
  });
  veDen('tren'); k.bay(cacDen);

  // Hộp giấy có hai vách, mỗi vách chừa lỗ trái, phải, hoặc bịt kín; cửa sổ hộp ở góc trên bên phải
  function hop() {
    const v = ['trai', 'phai']; let ket = null; k.noi(c.hop.moDau); k.viec(c.hop.viec); const LO = { trai: 180, phai: 460, kin: null };
    const veH = (u = 0) => {
      const Y = [214, 126], kin = v.findIndex(x => x === 'kin'), P = [[320, 296]]; for (const [i, x] of v.entries()) { if (x === 'kin') { P.push([320, Y[i] + 24]); break; } P.push([LO[x], Y[i] + 14], [LO[x], Y[i] - 16]); } if (kin < 0) P.push([596, 58]);
      const dai = P.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - P[i][0], p[1] - P[i][1]), 0); let con = dai * u, d = `M${P[0].join(' ')}`, cuoi = P[0];
      for (let i = 1; i < P.length && con > 0; i++) { const L = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]), t = Math.min(1, con / L); cuoi = [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * t, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * t]; d += `L${cuoi.join(' ')}`; con -= L; }
      const m = kin >= 0 ? '#c9cf7a' : '#6fae45';
      k.ve(`Hộp giấy hai vách${ket === true ? ', mầm đã chui ra cửa' : ket === false ? ', mầm mắc kẹt trong tối' : ''}`, `<rect width="640" height="340" fill="#e9dcc0"/><rect x="60" y="24" width="520" height="300" rx="10" fill="#3b3650"/><path d="M576 36V84" stroke="#fff3b0" stroke-width="16"/>${kin < 0 ? '<path d="M580 34L300 150 420 190 580 86z" fill="#fff3b0" opacity=".2" data-phang=""/>' : ''}${Y.map((y, i) => v[i] === 'kin' ? `<rect x="60" y="${y - 6}" width="520" height="12" fill="#b98a5a"/>` : `<rect x="60" y="${y - 6}" width="${LO[v[i]] - 40 - 60}" height="12" fill="#b98a5a"/><rect x="${LO[v[i]] + 40}" y="${y - 6}" width="${540 - LO[v[i]]}" height="12" fill="#b98a5a"/>`).join('')}<path d="M288 296h64l-9 28h-46z" fill="#d0714a"/><path d="${d}" stroke="${m}" stroke-width="9" fill="none" stroke-linejoin="round" stroke-linecap="round"/><ellipse cx="${cuoi[0]}" cy="${cuoi[1] - 6}" rx="19" ry="9" fill="${m}"/>${den(612, 40)}${nhan(130, 306, 'Vách dưới', 18)}${nhan(130, 100, 'Vách trên', 18)}`);
    };
    const nhom = (ten, i) => tao('div', { class: 'hang giua', role: 'group', 'aria-label': ten }, tao('strong', {}, ten), nhomChon(c.hop.lo, x => { v[i] = x.id; ket = null; keng(440, 0.1); veH(); }, i));
    k.keo(nhom('Vách trên', 1), nhom('Vách dưới', 0));
    k.bay(nutChinh(c.hop.nut, () => chay(k, 22, 60, veH, () => { ket = !v.includes('kin'); veH(1); if (!ket) { ngo(); k.noi(c.hop.kin); return; } vui(); k.noi(c.hop.ra); k.keo(); k.bay(nutChinh(c.nutMu, mu)); }))); veH();
  }
  function mu() {
    const veM = u => k.ve('Ba mầm: để trần, đội mũ ở ngọn, bọc ở gốc. Đèn ở bên phải', `<rect width="640" height="340" fill="#4a4a66"/>${den(592, 96)}${c.mu.cay.map((m, i) => chauNho(100 + i * 180, 258) + mamCay(100 + i * 180, 260, 130, m.cong ? u * 0.85 : 0, { mu: m.id }) + nhan(100 + i * 180, 326, m.ten, 20)).join('')}`);
    veM(0); k.noi(c.mu.moDau); k.viec(c.mu.viec);
    k.bay(c.mu.cay.map(m => nut(m.ten, () => { k.bay(); chay(k, 16, 60, veM, () => { k.noi(`${m.cong ? c.mu.lech : c.mu.trung} ${c.mu.ket}`); vui(); k.bay(nutChinh(c.nutHoi, () => hoi(k, c.hoi, xong))); }); })));
  }
}

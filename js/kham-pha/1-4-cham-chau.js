// Trạm 1.4: chăm chậu húng quế bảy ngày. Tưới thiếu cây héo rũ, tưới thừa lá vàng; chăm lại thì cây khỏe dần.
import { tao, bongThoai } from '../man-hinh/chung.js';
import { hinh } from '../loi/to-khoi.js';
import { keng, ngo } from '../loi/am-thanh.js';

const NS = 'http://www.w3.org/2000/svg';
const kep = (x, a, b) => Math.min(b, Math.max(a, x));
// Trộn hai màu #rrggbb, trả về cũng #rrggbb để trộn tiếp được
function pha(a, b, t) { const h = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)); const x = h(a), y = h(b); return `#${x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join('')}`; }

export default function chamChau(khung, { thamSo: c, xong }) {
  const mam = bongThoai('mam', 'Mầm', c.moDau);
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 300 300'); svg.setAttribute('class', 'chau-cay'); svg.setAttribute('role', 'img');
  const lich = tao('ol', { class: 'lich', 'aria-label': 'Bảy ngày' });
  const nut = tao('div', { class: 'nut-tuoi' });
  khung.append(mam.el, tao('div', { class: 'ban-lap' }, tao('div', { class: 'khung-chau' }, svg), tao('div', { class: 'duoi-cay' }, nut)), lich);
  let ngay, am, heo, ung, cao, ky, daSo, lan = 0;

  // am: độ ẩm đất 0–100; heo: mức héo 0–1; ung: mức úng 0–1; cao: số ngày lớn được
  const tinhTrang = () => ung > 0.45 ? 'ung' : heo > 0.45 ? 'heo' : 'khoe';
  function ve() {
    const nang = c.troi[Math.min(ngay, 6)].nang, h = 70 + cao * 11, goc = 0;
    const xanh = pha(pha('#4f9a45', '#d8bf3f', ung), '#8f9a4c', heo * 0.7);
    const la = (y, k, s) => `<path d="M0 0C-17 -7 -17 -32 0 -43 17 -32 17 -7 0 0z" fill="${xanh}" stroke="#2f6b30" stroke-opacity=".35" transform="translate(150 ${y}) rotate(${k * (55 + heo * 95 + ung * 40) + goc}) scale(${s})"/><path d="M0 -3V-37M0 -14l-7 -6M0 -14l7 -6M0 -24l-6 -5M0 -24l6 -5" stroke="#f3f7c8" stroke-opacity=".55" stroke-width="1.6" fill="none" stroke-linecap="round" transform="translate(150 ${y}) rotate(${k * (55 + heo * 95 + ung * 40) + goc}) scale(${s})"/>`;
    const tang = 2 + Math.floor(cao / 2);
    let ds = '';
    for (let i = 0; i < tang; i++) { const y = 206 - h * (i + 1) / tang; ds += la(y + 8, -1, 1.15 - i * 0.1) + la(y + 8, 1, 1.15 - i * 0.1); }
    const cong = heo * 34, dat = pha('#b08a62', '#4a2c17', am / 100);
    svg.setAttribute('aria-label', c.ta[tinhTrang()]);
    svg.innerHTML = `<rect width="300" height="300" rx="20" fill="${nang ? '#bfe6f7' : '#cfd9de'}"/>
      ${nang ? hinh('y-nang', 208, 8, 84) : hinh('e-may', 170, 0, 112)}
      <path d="M0 268h300v12a20 20 0 0 1-20 20H20a20 20 0 0 1-20-20z" fill="#cfa878"/>
      <g class="than-chau" style="transform:rotate(${cong * 0.5}deg)"><path d="M150 214Q${150 - cong * 0.3} ${206 - h / 2} 150 ${206 - h}" stroke="#6f8f45" stroke-width="7" fill="none" stroke-linecap="round"/>${ds}${la(206 - h + 4, 0, 0.9)}</g>
      <ellipse cx="150" cy="282" rx="62" ry="9" fill="#5a3a20" fill-opacity=".3"/>${hinh('e-chau', 80, 172, 140)}<ellipse cx="150" cy="204" rx="55" ry="12" fill="${dat}"/>
      ${am > 85 ? '<ellipse cx="150" cy="205" rx="50" ry="10" fill="#7cc4de" opacity=".85"/><path d="M96 276q54 14 112 0" stroke="#7cc4de" stroke-width="7" fill="none" stroke-linecap="round"/>' : ''}`;
    lich.replaceChildren(...Array.from({ length: 7 }, (_, i) => tao('li', { class: ky[i] ? `co ${ky[i].tt}` : i === ngay ? 'nay-ngay' : '', 'aria-label': ky[i] ? `Ngày ${i + 1}: ${ky[i].gao} gáo, ${c.ta[ky[i].tt]}` : `Ngày ${i + 1}` },
      tao('strong', {}, `${i + 1}`), tao('span', {}, ky[i] ? c.nhan[ky[i].tt] : ''))));
  }
  const datThe = () => am - (c.troi[ngay].nang ? 30 : 18) < 12 ? 'kho' : am > 80 ? 'sung' : 'am';
  function moNgay() {
    daSo = false; ve();
    nut.replaceChildren(
      tao('p', { class: 'giua' }, tao('strong', {}, `Ngày ${ngay + 1}: `), c.troi[ngay].ke),
      tao('button', { class: 'nut to', type: 'button', onclick: () => { daSo = true; keng(480, 0.1); mam.noi(c.soDat[datThe()]); } }, 'Sờ đất'),
      ...[0, 1, 3].map((g, i) => tao('button', { class: 'nut to', type: 'button', onclick: () => tuoi(g) }, c.nutTuoi[i])));
  }
  function tuoi(gao) {
    am = kep(am + gao * 32, 0, 120);
    const ungNay = am > 85;
    am = kep(am - (c.troi[ngay].nang ? 30 : 18), 10, 100); // giữ mức đáy 10 để một gáo luôn đủ khi đất khô
    const khoNay = am < 12;
    heo = kep(heo + (khoNay ? 0.38 : -0.4), 0, 1);
    ung = kep(ung + (ungNay ? 0.34 : -0.22), 0, 1);
    const tt = tinhTrang();
    if (!khoNay && !ungNay) cao++;
    ky[ngay] = { gao, tt: tt !== 'khoe' ? tt : khoNay ? 'heo' : ungNay ? 'ung' : 'khoe' };
    gao && tt === 'khoe' ? keng(640, 0.2) : tt === 'khoe' ? keng(560, 0.1) : ngo();
    mam.noi(khoNay ? c.phanUng.kho : ungNay ? (gao ? c.phanUng.ung : c.phanUng.conNuoc) : tt !== 'khoe' ? c.phanUng.hoi : daSo ? c.phanUng.khoeSo : c.phanUng.khoe);
    ngay++;
    if (ngay < 7) { moNgay(); nut.querySelector('button').focus({ preventScroll: true }); return; }
    ve();
    const xau = ky.filter(k => k.tt !== 'khoe'), co = tt => xau.some(k => k.tt === tt);
    mam.noi(xau.length === 0 ? c.ket.tot : co('heo') && co('ung') ? c.ket.caHai : co('ung') ? c.ket.ung : c.ket.heo);
    const qua = tinhTrang() === 'khoe' || ++lan >= 3;
    nut.replaceChildren(qua ? tao('p', { class: 'giua' }, c.moiThuLai) : '', tao('button', { class: 'nut to', type: 'button', onclick: () => { batDau(); mam.noi(c.moDau); } }, 'Chăm lại cách khác'));
    // Cây phải khỏe lại ở ngày cuối mới coi là chăm được; thử ba lần thì cho qua để bé khỏi nản
    if (qua) xong(); else mam.noi(c.ket.conMet);
  }
  function batDau() { ngay = 0; am = 45; heo = 0; ung = 0; cao = 0; ky = []; moNgay(); }
  batDau();
}

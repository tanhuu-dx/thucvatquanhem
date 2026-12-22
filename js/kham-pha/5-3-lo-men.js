// Trạm 5.3: lọ men gắn bóng bay. Đổi nhiệt độ và đường, chờ một giờ, xem bóng phồng bao nhiêu.
import { tao, bongThoai, veCanh } from '../man-hinh/chung.js';
import { keng, ngo, vui } from '../loi/am-thanh.js';

const MAU = { lanh: '#6fb4dc', am: '#e8b04a', nong: '#e0533f' };
function lo({ bong, nhiet, duong, bot }) {
  const r = 12 + bong * 58, y = 176 - r * 0.95;
  return `<svg viewBox="0 0 240 340" role="img" aria-label="Lọ men, bóng bay ${bong > 0.8 ? 'phồng to' : bong > 0.1 ? 'hơi phồng' : 'xẹp lép'}">
    <g class="bong-bay"><path d="M108 184h24l-6 -14h-12z" fill="#b8334f"/><ellipse cx="120" cy="${y}" rx="${r * 0.92}" ry="${bong > 0.1 ? r : 9}" fill="#d8425a"${bong > 0.1 ? '' : ' transform="translate(14 8) rotate(40 120 170)"'}/>${bong > 0.4 ? `<ellipse cx="${120 - r * 0.35}" cy="${y - r * 0.4}" rx="${r * 0.14}" ry="${r * 0.24}" fill="#fff" opacity=".5"/>` : ''}</g>
    <path d="M104 182h32v22q34 12 34 44v64a14 14 0 0 1 -14 14H84a14 14 0 0 1 -14 -14v-64q0 -32 34 -44z" fill="#dff0f6" stroke="#8aa4b0" stroke-width="4"/><path d="M74 256h92v54a12 12 0 0 1 -12 12H86a12 12 0 0 1 -12 -12z" fill="#e3cf9c"/>
    ${Array.from({ length: bot }, (_, i) => `<circle class="bot-khi" style="animation-delay:${(i * 0.37) % 1.5}s" cx="${86 + (i * 29) % 68}" cy="${304 - (i * 17) % 40}" r="${4 + i % 3}" fill="#fff8e2"/>`).join('')}
    <circle cx="196" cy="300" r="11" fill="${MAU[nhiet]}"/><path d="M196 296V${nhiet === 'lanh' ? 280 : nhiet === 'am' ? 256 : 222}" stroke="${MAU[nhiet]}" stroke-width="7" stroke-linecap="round"/><path d="M189 296V220a7 7 0 0 1 14 0V296" fill="none" stroke="#7a6a4a" stroke-width="3"/>
    ${duong ? '<path d="M28 296l14 -7 14 7v14l-14 7 -14 -7zM28 296l14 7 14 -7M42 303v14" fill="#fff" stroke="#b79f6c" stroke-width="2.5"/>' : ''}</svg>`;
}

export default function loMen(khung, { thamSo: c, xong }) {
  const mam = bongThoai('mam', 'Mầm', c.moDau), san = tao('div', { class: 'san-men' }), nut = tao('div', {}), da = new Set();
  let nhiet = 'lanh', duong = true;
  const so = tao('ul', { class: 'ds-tim', 'aria-label': 'Đã thử' }, c.nhiet.map(x => tao('li', { 'data-n': x.id }, x.ten)));
  const chonN = c.nhiet.map(x => tao('button', { class: 'nut', type: 'button', 'aria-pressed': String(x.id === nhiet), onclick: () => { nhiet = x.id; chonN.forEach((b, i) => b.setAttribute('aria-pressed', String(c.nhiet[i].id === nhiet))); dat(); } }, x.ten));
  const chonD = tao('button', { class: 'nut', type: 'button', 'aria-pressed': 'true', onclick: () => { duong = !duong; chonD.setAttribute('aria-pressed', String(duong)); chonD.textContent = duong ? 'Có đường' : 'Không đường'; dat(); } }, 'Có đường');
  const chay = tao('button', { class: 'nut chinh to', type: 'button', onclick: cho }, 'Chờ một giờ');
  nut.append(tao('div', { class: 'tum' }, chonN, chonD), tao('p', { class: 'giua' }, chay), so);
  khung.append(mam.el, san, nut);
  const ve = (...o) => { san.innerHTML = o.map(lo).join(''); };
  function dat() { keng(480, 0.08); ve({ bong: 0, nhiet, duong, bot: 0 }); }
  function cho() {
    veCanh(khung);
    const kq = nhiet !== 'am' ? nhiet : duong ? 'am' : 'doi';
    ve({ bong: { am: 1, doi: 0.18 }[kq] ?? 0, nhiet, duong, bot: { am: 12, doi: 2 }[kq] ?? 0 }); san.classList.remove('phong'); void san.offsetWidth; san.classList.add('phong');
    kq === 'am' ? vui() : ngo(); mam.noi(duong || kq === 'doi' ? c.kq[kq] : c.canDuong);
    if (duong) { da.add(kq); so.querySelector(`[data-n=${kq}]`).classList.add('co'); }
    if (da.size === 3) nut.replaceChildren(tao('p', { class: 'giua' }, tao('button', { class: 'nut chinh to', type: 'button', onclick: danhThuc }, c.nutThuc)));
  }
  function danhThuc() {
    veCanh(khung);
    ve({ bong: 0.95, nhiet: 'am', duong: true, bot: 11 }, { bong: 0, nhiet: 'am', duong: true, bot: 0 }); san.classList.remove('phong'); void san.offsetWidth; san.classList.add('phong', 'hai-lo');
    [...san.children].forEach((s, i) => { const d = tao('div', { class: 'o-lo' }); s.replaceWith(d); d.append(s, tao('strong', {}, ['Lọ lạnh lúc nãy', 'Lọ nóng lúc nãy'][i])); });
    vui(); mam.noi(c.thuc); nut.replaceChildren(); xong();
  }
  dat();
}

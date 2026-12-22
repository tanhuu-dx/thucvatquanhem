// Trạm 4.2: nhà bếp trong lá. Số phần đường làm ra bằng nguyên liệu ít nhất trong ba thứ: nắng, nước, các-bô-níc.
import { tao, bongThoai } from '../man-hinh/chung.js';
import { keng, ngo, vui } from '../loi/am-thanh.js';

const giot = (x, y) => `<path d="M${x} ${y - 12}c-8 10 -11 15 -11 20a11 10 0 0 0 22 0c0 -5 -3 -10 -11 -20z" fill="#4fa9d8"/>`;
const khi = (x, y, chu, mau) => `<circle cx="${x}" cy="${y}" r="24" fill="${mau}" stroke="#fff" stroke-width="2.5"/><text x="${x}" y="${y + 6}" text-anchor="middle" font-size="19" font-weight="700" fill="#fff">${chu}</text>`;
const duong = (x, y) => `<g class="vien-duong"><path d="M${x} ${y}l15 -8 15 8v16l-15 8 -15 -8z" fill="#fff" stroke="#b79f6c" stroke-width="2"/><path d="M${x} ${y}l15 8 15 -8M${x + 15} ${y + 8}v16" fill="none" stroke="#b79f6c" stroke-width="2"/></g>`;

export default function nhaBep(khung, { thamSo: c, xong }) {
  const mam = bongThoai('mam', 'Mầm', c.don[0].moi), san = tao('div', { class: 'nha-bep' }), nut = tao('div', { class: 'nut-gio' });
  const v = { nang: 0, nuoc: 0, khi: 0 }; let i = 0, daThu = new Set();
  const keo = c.nguyenLieu.map(n => tao('input', { type: 'range', min: '0', max: '3', step: '1', value: '0', 'data-nl': n.id, 'aria-label': n.ten, oninput: e => { v[n.id] = +e.target.value; daThu.add(n.id); nau(); } }));
  const bang = tao('div', { class: 'bep-keo' }, c.nguyenLieu.map((n, k) => tao('label', { class: 'thanh-keo' }, tao('img', { src: `tranh/mon/${n.anh}.svg`, alt: '' }), tao('span', {}, n.ten), keo[k])));
  khung.append(mam.el, tao('p', { class: 'giua don-hang' }), san, bang, nut);
  const don = khung.querySelector('.don-hang');
  function ve() {
    const n = Math.min(v.nang, v.nuoc, v.khi), dem = c.don[i].dem, ds = k => [0, 1, 2].slice(0, k);
    san.innerHTML = `<svg viewBox="0 0 640 330" role="img" aria-label="Nhà bếp trong lá: nắng ${v.nang}, nước ${v.nuoc}, các-bô-níc ${v.khi}, làm ra ${n} phần đường"><rect width="640" height="330" fill="${dem ? '#2f3a63' : '#d3eef9'}"/>
      ${dem ? '<path d="M92 30a34 34 0 1 0 22 56 28 28 0 0 1 -22 -56z" fill="#f4e6a8"/>' : `<circle cx="80" cy="62" r="34" fill="#f6b92c"/>`}
      ${ds(v.nang).map(k => `<path class="tia" d="M${120 + k * 6} ${50 + k * 24}L${222 + k * 8} ${92 + k * 24}" stroke="#f6b92c" stroke-width="9" stroke-linecap="round"/>`).join('')}
      <path d="M150 188C190 60 440 20 600 120 540 270 290 330 150 188z" fill="${dem ? '#2f6b3a' : '#5da24c'}"/><path d="M60 236Q110 214 150 188 350 190 580 124" fill="none" stroke="#cfe8a6" stroke-width="8" stroke-linecap="round"/>
      <rect x="262" y="96" width="196" height="116" rx="18" fill="#fffdf7" stroke="#7a6a4a" stroke-width="4"/>
      <path d="M286 132h64v52a10 10 0 0 1 -10 10h-44a10 10 0 0 1 -10 -10z" fill="${n ? '#e79a2c' : '#a9b3b8'}"/><path d="M278 130h80" stroke="#5d6a70" stroke-width="8" stroke-linecap="round"/>${n ? '<path class="hoi-bep" d="M302 122q-7 -9 0 -18M318 122q-7 -9 0 -18M334 122q-7 -9 0 -18" fill="none" stroke="#b9a27a" stroke-width="4" stroke-linecap="round"/>' : ''}
      ${ds(n).map(k => duong(376 + (k % 2) * 34 - (k === 2 ? -17 : 0), k === 2 ? 132 : 164)).join('')}
      <path d="M60 236V330" stroke="#cfe8a6" stroke-width="9"/>${ds(v.nuoc).map(k => giot(62 + k * 34, 296 - k * 32)).join('')}
      ${ds(v.khi).map(k => khi(250 + k * 56, 296 - k * 3, 'CO₂', '#6a5a86')).join('')}${v.khi ? '<path d="M306 266l10 -34M304 240l13 -10 9 13" fill="none" stroke="#6a5a86" stroke-width="6" stroke-linecap="round"/>' : ''}
      ${ds(n).map(k => `<g class="bot-khi" style="animation-delay:${k * 0.4}s">${khi(486 + k * 56, 74 - k * 8, 'O₂', '#2f6fb0')}</g>`).join('')}</svg>`;
    return n;
  }
  function nau() {
    const n = ve(), d = c.don[i];
    if (d.dem) {
      keng(300, 0.1); mam.noi(d.thu);
      if (daThu.size >= 2 && !nut.firstChild) { ngo(); nut.replaceChildren(tao('button', { class: 'nut chinh to', type: 'button', onclick: () => { vui(); mam.noi(d.dap); nut.replaceChildren(); xong(); } }, d.nut)); }
      return;
    }
    if (n >= d.can) { keng(740, 0.3); mam.noi(d.xong); keo.forEach(k => { k.disabled = true; }); nut.replaceChildren(tao('button', { class: 'nut chinh to', type: 'button', onclick: sang }, d.nut)); nut.firstChild.focus({ preventScroll: true }); return; }
    keng(420 + n * 90, 0.1);
    const it = c.nguyenLieu.filter(x => v[x.id] === n);
    mam.noi(n || Math.max(v.nang, v.nuoc, v.khi) ? `${n ? `Được ${n} phần đường.` : 'Bếp chưa chạy.'} Còn thiếu ${it.map(x => x.ngan).join(' và ')}.` : d.moi);
  }
  function sang() {
    i++; const d = c.don[i]; daThu = new Set(); nut.replaceChildren(); mam.noi(d.moi); don.textContent = d.ten;
    keo.forEach((k, x) => { const id = c.nguyenLieu[x].id; k.disabled = d.dem && id === 'nang'; if (d.dem) { v[id] = 0; k.value = 0; } });
    ve(); keo.find(k => !k.disabled).focus({ preventScroll: true });
  }
  don.textContent = c.don[0].ten; ve();
}

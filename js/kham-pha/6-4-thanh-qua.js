// Trạm 6.4: kéo thời gian để xem hạt phấn mọc ống, noãn thành hạt, bầu nhụy thành quả. Dừng lại đoán ở hai chặng.
import { tao, bongThoai } from '../man-hinh/chung.js';
import { keng, ngo, vui } from '../loi/am-thanh.js';
import { itChuyenDong } from '../loi/hoat-canh.js';

const pha = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)));
function ve(t) {
  const ong = pha(t, 1, 3), rung = pha(t, 3, 4), lon = pha(t, 4, 7), chin = pha(t, 5.5, 7), voi = 1 - pha(t, 3.4, 4.6);
  const rx = 34 + lon * 62, ry = 44 + lon * 48, cy = 226 - lon * 34, hx = 15 + lon * 13, hy = 20 + lon * 18;
  const xanh = [156, 203, 78], hong = [243, 150, 100], mau = xanh.map((v, i) => Math.round(v + (hong[i] - v) * chin));
  const canh = [-62, -30, 30, 62].map((g, i) => `<g transform="translate(${rung * (i - 1.5) * 46} ${rung * 150}) rotate(${g + rung * g} 180 240)" opacity="${1 - pha(t, 4.2, 5)}"><path d="M180 240C136 190 142 96 180 74 218 96 224 190 180 240z" fill="#f7a9c0" stroke="#e07b9c" stroke-width="2"/></g>`).join('');
  const nhi = [-52, 52].map(x => `<g opacity="${1 - pha(t, 3, 4)}"><path d="M180 250Q${180 + x * .5} 190 ${180 + x} 128" fill="none" stroke="#fbe9d6" stroke-width="5"/><ellipse cx="${180 + x}" cy="126" rx="9" ry="13" fill="#e8a52c" stroke="#b97a14" stroke-width="2"/></g>`).join('');
  const L = 96 + ong * (cy - hy - 92);
  return `<svg viewBox="0 0 360 330" role="img" aria-label="Bên trong bông hoa, bước ${Math.round(t) + 1} trên 8"><rect width="360" height="330" fill="#dff0f6" data-phang=""/><path d="M180 330V${cy + ry - 6}" stroke="#6f9a3f" stroke-width="12"/>${canh}${nhi}
    <g opacity="${voi}"><rect x="173" y="92" width="14" height="${cy - ry - 84}" fill="#b7d77a" stroke="#7fa23f" stroke-width="2"/><ellipse cx="180" cy="90" rx="22" ry="11" fill="#d8e79a" stroke="#7fa23f" stroke-width="2"/></g>
    <ellipse cx="180" cy="${cy}" rx="${rx}" ry="${ry}" fill="rgb(${mau})" stroke="${chin > .5 ? '#d9553f' : '#6f9a3f'}" stroke-width="4"/>
    <ellipse cx="180" cy="${cy}" rx="${hx + 5}" ry="${hy + 5}" fill="${t > 4.5 ? '#8a5a3b' : '#eef6cf'}"/><ellipse cx="180" cy="${cy}" rx="${hx}" ry="${hy}" fill="${t > 4.5 ? '#f3e2bd' : '#fff'}" stroke="#c9b06a" stroke-width="2"/>
    ${lon > .3 ? `<path d="M180 ${cy + 16}C170 ${cy + 6} 172 ${cy - 10} 180 ${cy - 16}q10 4 8 14" fill="none" stroke="#5d9a4c" stroke-width="6" stroke-linecap="round"/>` : `<circle cx="180" cy="${cy + 6}" r="6" fill="#f2a0b4"/>`}
    ${t >= 1 && voi > 0 ? `<g opacity="${voi}"><path d="M180 84V${L}" stroke="#e39a1c" stroke-width="5" stroke-linecap="round"/><circle cx="180" cy="80" r="8" fill="#ffd84a" stroke="#c9861a" stroke-width="2"/></g>` : ''}</svg>`;
}
export default function thanhQua(khung, { thamSo: c, xong }) {
  const mam = bongThoai('mam', 'Mầm', c.moDau), san = tao('div', { class: 'nha-bep hoa-qua' }), nut = tao('div', { class: 'tum' });
  const nhan = tao('strong', {}, c.buoc[0].ten), keo = tao('input', { type: 'range', min: 0, max: 7, step: 1, value: 0, 'aria-label': 'Kéo thời gian' });
  let duoc = c.hoi[0].tai, i = 0, t = 0, chay = 0;
  khung.append(mam.el, san, tao('label', { class: 'thanh-keo' }, nhan, keo), nut); san.innerHTML = ve(0);
  const it = itChuyenDong();
  function toi(dich) {
    cancelAnimationFrame(chay); if (it) { t = dich; san.innerHTML = ve(t); return; }
    const buoc = () => { t += (dich - t) * 0.12; if (Math.abs(dich - t) < 0.02) t = dich; san.innerHTML = ve(t); if (t !== dich) chay = requestAnimationFrame(buoc); }; buoc();
  }
  keo.addEventListener('input', () => {
    let v = +keo.value; if (v > duoc) { v = duoc; keo.value = v; }
    toi(v); nhan.textContent = c.buoc[v].ten; keo.setAttribute('aria-valuetext', c.buoc[v].ten); mam.noi(c.buoc[v].noi); keng(420 + v * 40, 0.08);
    nut.replaceChildren(); if (i < c.hoi.length && v === c.hoi[i].tai) hoi();
    if (v === 7 && i === c.hoi.length) { vui(); xong(); }
  });
  function hoi() {
    const q = c.hoi[i]; mam.noi(`${c.buoc[q.tai].noi} ${q.hoi}`);
    nut.replaceChildren(...q.chon.map(x => tao('button', { class: 'nut to', type: 'button', onclick: () => {
      mam.noi(x.kq); if (!x.tot) { ngo(); return; }
      keng(740, 0.25); nut.replaceChildren(); i++; duoc = i < c.hoi.length ? c.hoi[i].tai : 7; keo.focus({ preventScroll: true });
    } }, x.chu)));
  }
}

// Trạm 4.3: kéo 24 giờ trong ngày, xem hai dòng khí của lá: quang hợp theo nắng, hô hấp chạy đều cả ngày đêm.
import { tao, bongThoai } from '../man-hinh/chung.js';
import { keng, ngo } from '../loi/am-thanh.js';

const nang = h => Math.max(0, Math.sin(Math.PI * (h - 6) / 12));
const khi = (x, y, chu, mau, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${mau}" stroke="#fff" stroke-width="2.5"/><text x="${x}" y="${y + r * 0.28}" text-anchor="middle" font-size="${r * 0.8}" font-weight="700" fill="#fff">${chu}</text>`;
const mui = (x, y1, y2, mau, w) => { const d = y2 > y1 ? -1 : 1, b = 8 + w; return `<path d="M${x} ${y1}V${y2}M${x - b} ${y2 + d * b}L${x} ${y2}l${b} ${d * b}" fill="none" stroke="${mau}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`; };
const O = '#2f6fb0', C = '#6a5a86';

export default function dongKhi(khung, { thamSo: c, xong }) {
  const mam = bongThoai('dom', 'Đốm', c.nhiemVu[0].moi), san = tao('div', { class: 'nha-bep' }), viec = tao('p', { class: 'giua don-hang' }, c.nhiemVu[0].ten);
  const gio = tao('strong', {}, ''), keo = tao('input', { type: 'range', min: '0', max: '23', step: '1', value: '8', 'aria-label': 'Giờ trong ngày', oninput: () => { ve(); keng(300 + nang(+keo.value) * 300, 0.06); } });
  const nut = tao('div', { class: 'nut-gio hai' });
  khung.append(mam.el, viec, san, tao('label', { class: 'thanh-keo' }, gio, keo), nut);
  let i = 0;
  function ve() {
    const h = +keo.value, n = nang(h), dem = n < 0.02, troi = dem ? '#2f3a63' : `color-mix(in srgb, #bfe6f7 ${Math.round(40 + n * 60)}%, #f0b98a)`, w = 3 + n * 11;
    gio.textContent = `${h} giờ`; keo.setAttribute('aria-valuetext', `${h} giờ, ${dem ? 'trời tối' : 'có nắng'}`);
    const x = 60 + (dem ? ((h + 6) % 24) / 12 : (h - 6) / 12) * 520, y = 62 - Math.sin(Math.PI * (dem ? ((h + 6) % 24) / 12 : (h - 6) / 12)) * 28;
    san.innerHTML = `<svg viewBox="0 0 640 340" role="img" aria-label="${h} giờ. Quang hợp ${dem ? 'đang nghỉ' : n > 0.8 ? 'rất mạnh' : 'đang chạy'}. Hô hấp đang chạy."><rect width="640" height="340" fill="${dem ? '#2f3a63' : '#bfe6f7'}" style="fill:${troi}"/>
      ${dem ? `<circle cx="${x}" cy="${y}" r="20" fill="#f4e6a8"/><circle cx="${x + 9}" cy="${y - 5}" r="17" fill="#2f3a63"/>` : `<circle cx="${x}" cy="${y}" r="${20 + n * 8}" fill="#f6b92c"/>`}
      <path d="M30 218C110 120 480 100 612 196 520 292 160 306 30 218z" fill="${dem ? '#2f6b3a' : '#5da24c'}"/><path d="M4 226Q300 226 590 198" fill="none" stroke="#cfe8a6" stroke-width="6" stroke-linecap="round"/>
      <g font-family="inherit" font-size="24" font-weight="700" text-anchor="middle"><rect x="102" y="184" width="170" height="34" rx="17" fill="#fffdf7"/><text x="187" y="207" fill="#2f2a20">Quang hợp</text><rect x="383" y="184" width="140" height="34" rx="17" fill="#fffdf7"/><text x="453" y="207" fill="#2f2a20">Hô hấp</text></g>
      ${dem ? '<g><rect x="124" y="236" width="126" height="30" rx="15" fill="#f4e6a8"/><text x="187" y="257" text-anchor="middle" font-size="21" font-weight="600" fill="#2f2a20">đang nghỉ</text></g>' : mui(120, 122, 176, C, w) + khi(120, 90, 'CO₂', C, 24 + n * 9) + mui(254, 176, 126, O, w) + khi(254, 90, 'O₂', O, 24 + n * 9)}
      ${mui(406, 128, 176, O, 7)}${khi(406, 98, 'O₂', O, 25)}${mui(500, 176, 130, C, 7)}${khi(500, 98, 'CO₂', C, 25)}</svg>`;
  }
  function hoi() {
    const v = c.nhiemVu[i]; viec.textContent = v.ten;
    const tra = dung => { if (!dung) { ngo(); mam.noi(v.sai); return; } keng(740, 0.25); i++; if (i === c.nhiemVu.length) { mam.noi(v.dung); nut.replaceChildren(); xong(); return; } mam.noi(v.dung); hoi(); };
    nut.replaceChildren(
      tao('button', { class: 'nut chinh to', type: 'button', onclick: () => { const h = +keo.value; tra(v.loai === 'manh' ? h >= 10 && h <= 14 : v.loai === 'nghi' ? nang(h) < 0.02 : false); } }, 'Chốt giờ này'),
      tao('button', { class: 'nut to', type: 'button', onclick: () => tra(v.loai === 'khong') }, 'Không có giờ nào'));
  }
  ve(); hoi();
}

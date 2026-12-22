// Trạm 6.6: chọn hai mẩu mía trồng cạnh nhau để tìm ra vai trò của mắt mầm, cắt khoai tây, rồi thử củ khoai lang và lá bỏng.
import { tao, bongThoai } from '../man-hinh/chung.js';
import { keng, ngo, vui } from '../loi/am-thanh.js';

const dat = '<rect width="120" height="120" fill="#dff0f6"/><rect y="70" width="120" height="50" fill="#8a5a3b"/><rect y="66" width="120" height="8" fill="#6d4429"/>';
const cayNon = (x, y, s, mia) => s ? `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0V-46" stroke="${mia ? '#a9b84a' : '#7ba544'}" stroke-width="6"/>${mia ? '<path d="M0 -20Q-20 -34 -26 -54M0 -20Q20 -36 26 -54M0 -40Q-6 -56 -4 -72M0 -40Q10 -52 14 -66" stroke="#4f9a48" stroke-width="6" fill="none" stroke-linecap="round"/>' : '<path d="M0 -24C-22 -22 -32 -32 -34 -44 -16 -46 -4 -38 0 -24zM0 -38C22 -36 32 -46 34 -58 16 -60 4 -52 0 -38zM0 -46C-8 -56 -8 -68 0 -76 8 -68 8 -56 0 -46z" fill="#4f9a48"/>'}<path d="M-4 2q-8 8 -12 16M4 2q8 8 12 16" stroke="#f3efd8" stroke-width="4" fill="none"/></g>` : '';
const mia = mat => `<g transform="translate(60 0)"><rect x="-34" y="-9" width="68" height="18" fill="#a9b84a" stroke="#6f7f2a" stroke-width="2"/>${mat ? '<path d="M0 -10V10" stroke="#6f7f2a" stroke-width="5"/><circle cy="-11" r="5.5" fill="#d8606a" stroke="#8a3340" stroke-width="1.5"/>' : ''}</g>`;
const khoai = mat => `<g transform="translate(60 0)"><path d="M-28 10C-30 -12 -6 -20 10 -16 28 -12 32 4 26 12z" fill="#d9b06a" stroke="#a97f45" stroke-width="2.5"/><path d="M-28 10H26" stroke="#f6e6b8" stroke-width="6"/>${mat ? '<circle cx="2" cy="-12" r="5.5" fill="#8a5230"/><path d="M-4 -17q6 -5 12 1" stroke="#8a5230" stroke-width="2.5" fill="none"/>' : ''}</g>`;
const svg = (trong, nhan) => `<svg viewBox="0 0 120 120" role="img" aria-label="${nhan}">${trong}</svg>`;
const mau = (kieu, mat) => svg(`<rect width="120" height="120" fill="#fffdf5"/><g transform="translate(-24 60) scale(1.4)">${(kieu === 'mia' ? mia : khoai)(mat)}</g>`, `Mẩu ${kieu === 'mia' ? 'mía' : 'khoai tây'} ${mat ? 'có một chấm nhỏ nhô lên' : 'trơn nhẵn'}`);
const o = (kieu, mat, g) => svg(`${dat}<g transform="translate(0 96)">${(kieu === 'mia' ? mia : khoai)(mat)}</g>${mat ? cayNon(kieu === 'mia' ? 60 : 62, 84, g * 0.3, kieu === 'mia') : ''}`, mat && g ? 'Mẩu này đã nảy chồi' : g ? 'Mẩu này nằm im, chưa mọc gì' : 'Mẩu vừa trồng');

export default function trongCay(khung, { thamSo: c, xong }) {
  const mam = bongThoai('mam', 'Mầm', c.moDau), san = tao('div', { class: 'khay-mau' }), nut = tao('div', { class: 'tum' });
  khung.append(mam.el, san, nut);
  const mot = (chu, viec, tat) => { nut.replaceChildren(tao('button', { class: 'nut chinh to', type: 'button', disabled: tat, onclick: viec }, chu)); };
  const hinh = h => { const s = tao('span', {}); s.innerHTML = h; return s; };
  // Kéo tuần, dùng chung cho mía và khoai tây
  function keo(kieu, ds, het) {
    const cac = ds.map(m => hinh(o(kieu, m, 0))), nhan = tao('strong', {}, 'Tuần 0'); let xa = 0;
    san.className = 'khay-mau hai-o'; san.replaceChildren(...cac.map((x, i) => tao('div', { class: 'the o-trong' }, x, tao('strong', {}, `Ô ${i + 1}`))));
    const k = tao('input', { type: 'range', min: 0, max: 3, step: 1, value: 0, 'aria-label': 'Kéo từng tuần', oninput: () => {
      const g = Math.min(+k.value, xa + 1); k.value = g; xa = Math.max(xa, g); nhan.textContent = `Tuần ${g}`; k.setAttribute('aria-valuetext', nhan.textContent);
      cac.forEach((x, i) => { x.innerHTML = o(kieu, ds[i], g); }); keng(420 + g * 60, 0.08); if (g === 3 && !k.disabled) { k.disabled = true; het(); }
    } });
    nut.replaceChildren(tao('label', { class: 'thanh-keo rong' }, nhan, k)); k.focus({ preventScroll: true });
  }
  function chonMia() {
    const ds = [false, true, false, true], chon = new Set(); san.className = 'khay-mau';
    const cac = ds.map((m, i) => tao('button', { class: 'the o-mau', type: 'button', 'aria-pressed': 'false', onclick: () => {
      chon.has(i) ? chon.delete(i) : chon.size < 2 && chon.add(i); keng(500, 0.1); cac.forEach((b, k) => b.setAttribute('aria-pressed', String(chon.has(k)))); mot(c.mia.nut, trong, chon.size !== 2);
    } }, hinh(mau('mia', m)), tao('strong', {}, `Mẩu ${i + 1}`)));
    san.replaceChildren(...cac); mot(c.mia.nut, trong, true);
    function trong() {
      const hai = [...chon].map(i => ds[i]); mam.noi(c.mia.keo);
      keo('mia', hai, () => {
        if (hai[0] === hai[1]) { ngo(); mam.noi(hai[0] ? c.mia.deuMoc : c.mia.deuKhong); mot('Chọn lại hai mẩu', () => { mam.noi(c.mia.lai); chonMia(); }); return; }
        keng(740, 0.25); mam.noi(c.mia.khac); mot('Sang củ khoai tây', chonKhoai);
      });
    }
  }
  function chonKhoai() {
    mam.noi(c.khoai.hoi); san.className = 'khay-mau'; nut.replaceChildren();
    san.replaceChildren(...[false, true, false].map((m, i) => tao('button', { class: 'the o-mau', type: 'button', onclick: () => { mam.noi(c.khoai.keo); keo('khoai', [m], () => {
      if (!m) { ngo(); mam.noi(c.khoai.khong); mot('Chọn miếng khác', chonKhoai); return; }
      keng(740, 0.25); mam.noi(c.khoai.moc); mot('Còn hai bạn nữa', () => la(0));
    }); } }, hinh(mau('khoai', m)), tao('strong', {}, `Miếng ${i + 1}`))));
  }
  function la(i) {
    const m = c.la[i]; mam.noi(m.hoi); san.className = 'san-trong'; const anh = tao('img', { src: `tranh/mon/v-${m.id}.svg`, alt: m.ten }); san.replaceChildren(anh);
    nut.replaceChildren(...['Mọc được', 'Không mọc được'].map((chu, k) => tao('button', { class: 'nut to', type: 'button', onclick: () => {
      anh.src = `tranh/mon/w-${m.id}.svg`; anh.alt = `${m.ten} đã mọc thành cây mới`; anh.classList.add('hien-ra'); k ? ngo() : keng(740, 0.25); mam.noi(`${k ? c.batNgo : c.trung} ${m.ket}`);
      if (i + 1 < c.la.length) mot('Bạn cuối cùng', () => la(i + 1)); else { vui(); nut.replaceChildren(); xong(); }
    } }, chu)));
  }
  chonMia();
}

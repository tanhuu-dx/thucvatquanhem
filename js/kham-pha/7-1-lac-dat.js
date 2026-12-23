// Trạm 7.1: lắc lọ đất với nước, chờ lắng thành lớp, thả cục đất khô xem bọt khí, rồi soi sinh vật nhỏ.
import { tao, bongThoai } from '../man-hinh/chung.js';
import { keng, ngo, vui } from '../loi/am-thanh.js';

// m: 0 vừa lắc, 1 một phút, 2 vài giờ, 3 một ngày, 4 vài ngày
function lo(m) {
  const day = [[0, 0, 0], [26, 0, 0], [62, 44, 0], [62, 54, 12], [62, 56, 26]][m], mau = ['#8a6a48', '#a98a62', '#c4ab84', '#dccfb0', '#d9ecf3'][m];
  let y = 300; const lop = day.map((h, i) => { y -= h; return h ? `<rect x="68" y="${y}" width="144" height="${h}" fill="${['#c9a066', '#9a6f45', '#a8543c'][i]}"/>` : ''; }).join('');
  const cat = Array.from({ length: m ? 26 : 0 }, (_, i) => `<circle cx="${76 + (i * 29) % 130}" cy="${294 - (i * 13) % (day[0] - 8)}" r="3" fill="#f1dcae"/>`).join('');
  const lo2 = m < 3 ? Array.from({ length: [40, 24, 12][m] }, (_, i) => `<circle cx="${76 + (i * 47) % 130}" cy="${100 + (i * 31) % Math.max(30, y - 110)}" r="${2 + i % 3}" fill="#5b3a24"/>`).join('') : '';
  const noi = Array.from({ length: 7 }, (_, i) => `<path d="M${74 + i * 19} ${m ? 92 : 110 + (i * 53) % 150}q8 -7 15 0q-7 7 -15 0z" fill="#4a2f1d"/>`).join('');
  return `<svg viewBox="0 0 280 330" role="img" aria-label="Lọ nước đất, ${['đục ngầu', 'cát đã lắng xuống đáy', 'cát rồi bột lắng thành lớp', 'thêm lớp sét mỏng, nước trong dần', 'nước trong, đất thành ba lớp'][m]}"><path d="M64 60h152v234a16 16 0 0 1 -16 16H80a16 16 0 0 1 -16 -16z" fill="#eef8fb"/><path d="M68 92h144v208H68z" fill="${mau}"/>${lop}${cat}${lo2}${noi}<path d="M64 60h152v234a16 16 0 0 1 -16 16H80a16 16 0 0 1 -16 -16z" fill="none" stroke="#8aa4b0" stroke-width="5"/><rect x="56" y="34" width="168" height="28" rx="8" fill="#5d9a4c"/></svg>`;
}
export default function lacDat(khung, { thamSo: c, xong }) {
  const mam = bongThoai('mam', 'Mầm', c.moDau), san = tao('div', { class: 'lo-dat' }), nut = tao('div', { class: 'tum' });
  khung.append(mam.el, san, nut); san.innerHTML = lo(4);
  const mot = (chu, viec) => { nut.replaceChildren(tao('button', { class: 'nut chinh to', type: 'button', onclick: viec }, chu)); };
  mot(c.nutLac, () => {
    keng(300, 0.3); san.innerHTML = lo(0); san.classList.add('dang-lac'); mam.noi(c.hoi);
    nut.replaceChildren(...c.chon.map((x, i) => tao('button', { class: 'nut to', type: 'button', onclick: () => cho(i) }, x)));
  });
  function cho(doan) {
    keng(500, 0.12); mam.noi(c.choDoi); let xa = 0; const nhan = tao('strong', {}, c.moc[0].ten);
    const keo = tao('input', { type: 'range', min: 0, max: 4, step: 1, value: 0, 'aria-label': 'Chờ đất lắng', oninput: () => {
      const m = Math.min(+keo.value, xa + 1); keo.value = m; san.classList.remove('dang-lac'); san.innerHTML = lo(m); nhan.textContent = c.moc[m].ten; keo.setAttribute('aria-valuetext', c.moc[m].ten); keng(420 + m * 50, 0.08);
      mam.noi(m === 1 ? `${doan === c.dung ? c.trung : c.lech} ${c.moc[1].noi}` : c.moc[m].noi); xa = Math.max(xa, m);
      if (xa === 4 && !nut.firstChild) mot(c.nutBot, bot);
    } });
    nut.replaceChildren(); const the = tao('label', { class: 'thanh-keo' }, nhan, keo); san.after(the); keo.focus({ preventScroll: true });
  }
  function bot() {
    khung.querySelector('.thanh-keo').remove(); keng(640, 0.2); mam.noi(c.bot); san.className = 'san-hat';
    san.innerHTML = `<svg viewBox="0 0 240 240" role="img" aria-label="Cục đất khô trong cốc nước, nhiều bọt khí nổi lên"><rect width="240" height="240" fill="#cfeaf5"/><path d="M60 236q-8 -44 30 -56 30 -16 62 4 36 12 30 52z" fill="#8a5a3b"/>${Array.from({ length: 16 }, (_, i) => `<circle class="bot-khi" style="animation-delay:${(i * 0.31) % 1.5}s" cx="${74 + (i * 37) % 100}" cy="${176 - (i * 23) % 70}" r="${4 + i % 4}" fill="#fff" stroke="#6aa6c4" stroke-width="2"/>`).join('')}</svg>`;
    mot(c.nutSoi, soi);
  }
  function soi() {
    mam.noi(c.soi); nut.replaceChildren(); const thay = new Set(); san.className = 'khay-dat';
    san.replaceChildren(...c.bay.map((b, i) => tao('button', { class: 'o-dat-soi', type: 'button', 'aria-label': `Nhấc nắm đất số ${i + 1}`, onclick: e => {
      const o = e.currentTarget; keng(500 + i * 60, 0.15); mam.noi(b.noi); thay.add(i); o.classList.add('mo'); o.setAttribute('aria-label', b.ten);
      if (!o.querySelector('strong')) o.replaceChildren(tao('img', { src: `tranh/mon/${b.anh}.webp`, alt: '' }), tao('strong', {}, b.ten));
      if (thay.size === c.bay.length) { vui(); xong(); }
    } }, String(i + 1))));
  }
}

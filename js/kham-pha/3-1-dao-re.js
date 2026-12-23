// Trạm 3.1: gạt từng mảng đất để thấy rễ, gọi tên kiểu rễ, rồi cho gió thổi so cây đủ rễ với cây bị cụt rễ.
import { tao, bongThoai } from '../man-hinh/chung.js';
import { keng, ngo } from '../loi/am-thanh.js';

const hop = k => k.vb.split(' ').map(Number);
const anhCay = k => { const [x, y, w, h] = hop(k); return `<image href="tranh/cay/${k.id}.webp" x="${x}" y="${y}" width="${w}" height="${h}"/>`; };
const dat = '<rect y="402" width="400" height="118" fill="#8a5a3b"/><path d="M40 440h12M120 486h14M330 450h12M270 500h14M200 506h8" stroke="#6d4429" stroke-width="7" stroke-linecap="round"/>';

export default function daoRe(khung, { thamSo: c, xong }) {
  const mam = bongThoai('mam', 'Mầm', c.moDau), san = tao('div', { class: 'san-dao' }), nut = tao('div', { class: 'nut-gio hai' });
  khung.append(mam.el, san, nut);
  let i = 0;
  function dao() {
    const k = c.cay[i]; let con = 4;
    const o = tao('div', { class: 'o-dao' });
    o.innerHTML = `<svg viewBox="0 10 400 510" role="img" aria-label="${k.ten} trên mặt đất"><rect y="10" width="400" height="400" fill="#d3eef9"/>${dat}${anhCay(k)}</svg>`;
    const go = b => { if (b.disabled) return; b.disabled = true; keng(300 + con * 30, 0.07); if (!--con) { o.firstChild.setAttribute('aria-label', k.ta); hoi(k); } };
    const lop = tao('div', { class: 'lop-dat' }, Array.from({ length: 4 }, (_, n) => tao('button', { class: 'mang-dat', type: 'button', 'aria-label': `Mảng đất ${n + 1}`, onclick: e => go(e.currentTarget) })));
    lop.addEventListener('pointermove', e => { if (!e.buttons && e.pointerType === 'mouse') return; const b = document.elementFromPoint(e.clientX, e.clientY); if (b?.classList.contains('mang-dat')) go(b); });
    o.append(lop); san.replaceChildren(o); nut.replaceChildren(); mam.noi(k.moi);
  }
  function hoi(k) {
    mam.noi(k.hoi);
    nut.replaceChildren(...c.kieu.map(x => tao('button', { class: 'nut to', type: 'button', onclick: () => {
      if (x.id !== k.kieu) { ngo(); mam.noi(k.sai); return; }
      keng(740, 0.25); mam.noi(k.dung); i++;
      nut.replaceChildren(tao('button', { class: 'nut chinh to ca-hang', type: 'button', onclick: i < c.cay.length ? dao : gio }, i < c.cay.length ? 'Đào cây nữa' : c.nutGio));
      nut.firstChild.focus({ preventScroll: true });
    } }, x.chu)));
  }
  function gio() {
    mam.noi(c.gio.moDau);
    const o = c.gio.cay.map(k => {
      const d = tao('div', { class: 'o-gio' }), cut = k.cut;
      d.innerHTML = `<svg viewBox="0 10 400 510" role="img" aria-label="${k.ten}"><rect y="10" width="400" height="400" fill="#d3eef9"/>${dat}<g class="cay-gio"><svg x="0" y="10" width="400" height="${cut ? 412 : 510}" viewBox="0 10 400 ${cut ? 412 : 510}">${anhCay(k)}</svg></g></svg>`;
      d.append(tao('span', { class: 'ten-noi' }, k.ten)); return d;
    });
    const keo = tao('input', { type: 'range', min: '0', max: '4', step: '1', value: '0', 'aria-label': 'Sức gió', oninput: () => {
      const v = +keo.value; mam.noi(c.gio.muc[v]); san.style.setProperty('--suc', v); san.classList.toggle('co-gio-to', v > 0);
      o.forEach((d, n) => { const k = c.gio.cay[n], nga = k.cut && v >= 2; d.querySelector('.cay-gio').style.transform = `translate(${nga ? -130 : 0}px) rotate(${nga ? 82 : v * (k.cut ? 9 : 4)}deg)`; });
      v >= 2 ? ngo() : keng(400, 0.1);
      if (v === 4) xong();
    } });
    san.replaceChildren(...o); san.classList.add('ba');
    nut.replaceChildren(tao('label', { class: 'thanh-keo ca-hang' }, tao('span', {}, 'Lặng gió'), keo, tao('span', {}, 'Gió to')));
    keo.focus({ preventScroll: true });
  }
  dao();
}

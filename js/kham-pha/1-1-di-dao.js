// Trạm 1.1: đi dạo trong vườn mù sương, rọi kính lúp từng cây, tả độ lớn (so với Ông) và một nét riêng.
import { tao, bongThoai } from '../man-hinh/chung.js';
import { keng, ngo } from '../loi/am-thanh.js';

export default function diDao(khung, { thamSo: c, xong }) {
  const dom = bongThoai('dom', 'Đốm', c.moDau);
  const dem = tao('p', { class: 'giua dem', 'aria-live': 'polite' }, c.dem.replace('{n}', 0));
  let n = 0;
  const canh = tao('div', { class: 'vuon vuon-suong', role: 'group', 'aria-label': 'Khu vườn' }, c.cay.map(k =>
    tao('button', { class: 'cay-suong', type: 'button', style: `left:${k.x}%;top:${k.y}%;width:${k.rong}%;z-index:${k.y}`, 'aria-label': 'Một bạn cây trong sương', onclick: e => soi(k, e.currentTarget) },
      tao('img', { src: `tranh/cay/${k.id}-vuon.webp`, alt: '', draggable: 'false' }))));
  khung.append(dom.el, canh, dem);

  function soi(k, nut) {
    if (nut.classList.contains('ro')) { keng(600, 0.1); dom.noi(k.nho); return; }
    keng(520, 0.1); dom.noi(c.hoiLon);
    const cao = Math.max(k.cao, 1.6);
    const buoc = tao('div', { class: 'buoc-ta' });
    const o = tao('div', { class: 'the kinh-lup' },
      tao('div', { class: 'so-chieu-cao', role: 'img', 'aria-label': k.taHinh },
        tao('img', { class: 'cay-that', src: `tranh/cay/${k.id}-vuon.webp`, alt: '', style: `height:${k.cao / cao * 100}%` }),
        tao('img', { class: 'ong-do', src: 'tranh/ong-dung.webp', alt: '', style: `height:${1.6 / cao * 100}%` })),
      buoc);
    const hoi = (ds, dung, ke) => buoc.replaceChildren(...ds.map((d, i) => tao('button', { class: 'nut to', type: 'button', onclick: e => {
      if (i === dung) { keng(720, 0.2); ke(); } else { ngo(); dom.noi(d.sai); e.currentTarget.classList.add('lac'); setTimeout(() => e.target.classList.remove('lac'), 400); }
    } }, d.chu)));
    canh.hidden = true; canh.after(o);
    hoi(c.doLon, k.lon, () => {
      dom.noi(k.hoi.cau);
      hoi(k.hoi.chon, k.hoi.dung, () => {
        n++; dom.noi(`${k.ten}! ${k.nho}`);
        o.remove(); canh.hidden = false;
        nut.classList.add('ro'); nut.setAttribute('aria-label', k.ten); nut.append(tao('span', { class: 'ten-cay' }, k.ten));
        nut.focus({ preventScroll: true });
        dem.textContent = c.dem.replace('{n}', n);
        if (n === c.cay.length) { dem.textContent = c.ket; canh.classList.add('het-suong'); xong(); }
      });
      buoc.querySelector('button').focus({ preventScroll: true });
    });
    o.scrollIntoView({ block: 'nearest' }); buoc.querySelector('button').focus({ preventScroll: true });
  }
}

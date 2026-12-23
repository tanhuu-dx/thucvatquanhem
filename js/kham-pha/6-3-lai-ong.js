// Trạm 6.3: lái ong mang phấn giữa các bông hoa cùng loài, rồi tìm người giúp cho hoa ngô.
import { tao, bongThoai, veCanh } from '../man-hinh/chung.js';
import { keng, ngo, vui } from '../loi/am-thanh.js';

export default function laiOng(khung, { thamSo: c, xong }) {
  const mam = bongThoai('mam', 'Mầm', c.moDau), nut = tao('div', { class: 'tum' }), da = new Set();
  let mang = null, tai = -1;
  const ong = tao('img', { class: 'ong-bay', src: 'tranh/mon/ong-mat.webp', alt: '' });
  const hoa = c.hoa.map((h, i) => tao('button', { class: 'bong-hoa', type: 'button', style: `left:${h.x}%;top:${h.y}%`, 'aria-label': h.ten, onclick: () => bay(i) }, tao('img', { src: `tranh/mon/${h.anh}.webp`, alt: '' }), tao('span', {}, h.ten)));
  const phan = tao('p', { class: 'giua don-hang' }), san = tao('div', { class: 'dong-hoa' }, hoa, ong);
  khung.append(mam.el, phan, san, nut);
  const can = c.hoa.map((h, i) => i).filter(i => c.hoa[i].can);
  function ghi() { phan.textContent = `Ong đang mang: ${mang ? `phấn ${c.loai[mang.loai]}` : 'chưa có phấn'}. Đã giúp ${da.size} trên ${can.length} loài hoa.`; ong.src = `tranh/mon/${mang ? 'ong-phan' : 'ong-mat'}.webp`; }
  function bay(i) {
    const h = c.hoa[i]; if (i === tai) { mam.noi(c.loi.dang); return; }
    ong.style.left = `${h.x}%`; ong.style.top = `${h.y - 17}%`; tai = i;
    let loi, duoc = false;
    if (mang && mang.loai === h.loai && h.nhuy) { duoc = true; loi = h.loai === 'dao' ? c.loi.dao : c.loi.bi; }
    else if (mang && mang.loai !== h.loai) loi = h.nhi ? c.loi.khac : c.loi.nham;
    else if (mang) loi = c.loi.duc;
    else loi = h.nhi ? c.loi.lay : c.loi.khong;
    if (duoc) { keng(760, 0.25); da.add(h.loai); hoa[i].classList.add('dau'); } else (mang && mang.loai !== h.loai && !h.nhi ? ngo : () => keng(500, 0.12))();
    if (h.nhi) mang = { loai: h.loai };
    mam.noi(loi); ghi();
    if (da.size === can.length && !nut.firstChild) nut.append(tao('button', { class: 'nut chinh to', type: 'button', onclick: ngoGio }, c.ngo.nut));
  }
  function ngoGio() {
    phan.remove(); mam.noi(c.ngo.hoi); san.className = 'ruong-ngo';
    san.replaceChildren(...[0, 1, 2].map(() => tao('img', { src: 'tranh/cay/ngo-vuon.webp', alt: '' })), ...Array.from({ length: 16 }, (_, i) => tao('span', { class: 'phan-bay', style: `--n:${i};--x:${(i * 37) % 34};--y:${(i * 23) % 46}` })));
    nut.replaceChildren(...c.ngo.chon.map(x => tao('button', { class: 'nut to', type: 'button', onclick: e => {
      veCanh(khung); san.classList.remove('thoi-ngo', 'lang'); void san.offsetWidth; if (x.kieu) san.classList.add(x.kieu); mam.noi(x.kq);
      if (!x.tot) { ngo(); e.currentTarget.classList.add('da-thu'); return; }
      vui(); nut.replaceChildren(); xong();
    } }, x.chu)));
  }
  ghi();
}

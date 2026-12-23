// Trạm 4.5: dựng một chuỗi thức ăn trên đồng cỏ rồi thử cất đi từng mắt xích.
import { tao, bongThoai } from '../man-hinh/chung.js';
import { keng, ngo } from '../loi/am-thanh.js';

export default function dongCo(khung, { thamSo: c, xong }) {
  const mam = bongThoai('mam', 'Mầm', c.chuoi[0].hoi), san = tao('div', { class: 'dong-co' }), nut = tao('div', { class: 'tum' });
  const hinh = m => tao('img', { src: `tranh/mon/${m.id}.webp`, alt: '' });
  khung.append(mam.el, san, nut);
  let ke = 1, hen = 0; const da = new Set();
  function dung() {
    san.replaceChildren(...c.chuoi.flatMap((m, i) => [i > 0 && tao('span', { class: 'mui-ten', 'aria-hidden': 'true' }), tao('div', { class: `mat-xich ${i < ke ? '' : 'con-trong'}` }, i < ke ? [hinh(m), m.ten] : '?')]).filter(Boolean));
  }
  function hoi() {
    dung();
    nut.replaceChildren(...c.chuoi.slice(ke).sort((a, b) => a.ten.localeCompare(b.ten, 'vi')).map(m => tao('button', { class: 'nut to co-anh', type: 'button', onclick: () => {
      if (m !== c.chuoi[ke]) { ngo(); mam.noi(m.chua); return; }
      keng(500 + ke * 80, 0.2); ke++; dung();
      if (ke < c.chuoi.length) { mam.noi(m.dung + ' ' + m.hoi); hoi(); } else { mam.noi(m.dung + ' ' + c.muiTen); nut.replaceChildren(tao('button', { class: 'nut chinh to', type: 'button', onclick: thu }, c.nutThu)); nut.firstChild.focus({ preventScroll: true }); }
    } }, hinh(m), m.ten)));
  }
  function dem(so) {
    san.className = 'dong-co cot';
    san.replaceChildren(...c.chuoi.map((m, i) => tao('div', { class: 'cot-loai', role: 'img', 'aria-label': `${m.ten}: ${so[i] ? so[i] > 5 ? 'rất nhiều' : so[i] > 2 ? 'vừa phải' : 'còn ít' : 'không còn'}` }, tao('div', { class: 'dan' }, Array.from({ length: so[i] }, () => hinh(m))), tao('strong', {}, m.ten))));
  }
  function thu() {
    mam.noi(c.moiThu); dem(c.binhThuong);
    nut.replaceChildren(...c.chuoi.map(m => tao('button', { class: 'nut', type: 'button', onclick: e => {
      clearInterval(hen); let k = 0; ngo(); da.add(m.id); mam.noi(m.cat.mo); dem(m.cat.so[0]); e.currentTarget.classList.add('da-thu');
      hen = setInterval(() => {
        if (!khung.isConnected) { clearInterval(hen); return; }
        k++; dem(m.cat.so[k]); keng(420 - k * 50, 0.1);
        if (k === m.cat.so.length - 1) { clearInterval(hen); const du = da.has(c.chuoi[0].id) && da.size > 1; mam.noi(!du && da.size > 1 ? `${m.cat.ket} ${c.nhacCo}` : m.cat.ket); if (du) xong(); }
      }, 900);
    } }, `Cất ${m.ten.toLowerCase()} đi`)));
  }
  hoi();
}

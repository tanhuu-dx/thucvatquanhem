// Trò tìm trong tranh. khiThay(món, tiếp): việc chen vào sau khi tìm thấy một món. mon: thứ cần tìm { ten, x, y, de, dung } (x, y theo % tranh); nhieu: thứ dễ nhầm { ten, x, y, noi }
import { tao, bongThoai } from '../man-hinh/chung.js';
import { keng, ngo } from '../loi/am-thanh.js';

export default function timTranh(khung, { loiMo, tranh, moTa, mon, nhieu = [], khiThay, xong }) {
  const dom = bongThoai('dom', 'Đốm', `${loiMo} ${mon[0].de}`);
  const san = tao('div', { class: 'san-tim' }, tao('img', { src: `tranh/${tranh}.webp`, alt: moTa }));
  const ds = tao('ol', { class: 'ds-tim' }, mon.map(m => tao('li', { 'aria-label': 'chưa tìm thấy' }, '?')));
  let i = 0;
  const cham = [...mon, ...nhieu].map((m, k) => ({ ...m, k })).sort((a, b) => a.y - b.y || a.x - b.x).map(m => {
    const b = tao('button', { class: 'cho-tim', type: 'button', style: `left:${m.x}%;top:${m.y}%`, 'aria-label': m.ten, 'data-tim': m.k, onclick: () => {
      if (i >= mon.length || b.classList.contains('thay') || (khiThay && cham.some(x => x.dataset.tim === String(i) && x.classList.contains('thay')))) return;
      if (m.k !== i) { ngo(); dom.noi(`${m.noi ?? `Đây là ${m.ten.toLowerCase()}.`} ${mon[i].de}`); return; }
      keng(740, 0.25); b.classList.add('thay');
      const li = ds.children[i]; li.textContent = m.ten; li.className = 'co'; li.removeAttribute('aria-label');
      const tiep = (loi = m.dung) => { dom.noi(++i < mon.length ? `${loi} ${mon[i].de}` : loi); if (i === mon.length) xong(); };
      if (khiThay) khiThay(m, tiep, dom); else tiep();
    } });
    return b;
  });
  san.append(...cham);
  khung.append(dom.el, san, ds);
}

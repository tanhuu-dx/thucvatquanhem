// Trò đoán cây: nghe từng gợi ý, chọn đúng bạn cây. Có thể xin thêm gợi ý.
import { tao, bongThoai } from '../man-hinh/chung.js';
import { keng, ngo } from '../loi/am-thanh.js';

export default function doanCay(khung, { cay, do: cauDo, xong }) {
  const ong = bongThoai('ong', 'Ông', '');
  const the = tao('div', { class: 'khay to' }), them = tao('div', { class: 'giua' });
  khung.append(ong.el, them, the);
  let i = 0, g = 0;
  const noi = () => ong.noi(cauDo[i].goiY.slice(0, g + 1).join(' '));
  function ve() {
    noi();
    them.replaceChildren(g < cauDo[i].goiY.length - 1 ? tao('button', { class: 'nut', type: 'button', onclick: () => { g++; keng(500, 0.1); ve(); } }, 'Thêm gợi ý') : '');
    the.replaceChildren(...cay.map(c => tao('button', { class: 'mon', type: 'button', onclick: e => {
      const b = e.currentTarget; if (b.classList.contains('da-hoi')) return;
      if (c.id !== cauDo[i].dap) { ngo(); ong.noi(`${c.ten} ${c.net} ${cauDo[i].goiY[g]}`); b.classList.remove('lac'); void b.offsetWidth; b.classList.add('lac'); return; }
      keng(740, 0.25); ong.noi(cauDo[i].dung);
      the.querySelectorAll('button').forEach(x => { x.disabled = x !== b; }); b.classList.add('da-hoi');
      if (++i === cauDo.length) { them.replaceChildren(); xong(); return; }
      g = 0; them.replaceChildren(tao('button', { class: 'nut chinh', type: 'button', onclick: ve }, 'Câu đố nữa')); them.firstChild.focus({ preventScroll: true });
    } }, tao('img', { src: `tranh/cay/${c.id}-vuon.webp`, alt: '' }), c.ten)));
  }
  ve();
}

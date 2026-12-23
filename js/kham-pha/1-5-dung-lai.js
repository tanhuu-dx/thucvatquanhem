// Trạm 1.5: đi trên lối vườn, đưa tay lại gần từng thứ một cách chậm rãi, đọc dấu hiệu, và biết dừng để hỏi.
import { tao, bongThoai } from '../man-hinh/chung.js';
import { keng, ngo } from '../loi/am-thanh.js';

export default function dungLai(khung, { thamSo: c, xong }) {
  const dom = bongThoai('dom', 'Đốm', c.moDau);
  const san = tao('div', { class: 'san-tay' }), nut = tao('div', { class: 'nut-gio hai' });
  const duong = tao('ol', { class: 'loi-di', 'aria-label': 'Lối đi' });
  khung.append(dom.el, san, nut, duong);
  let i = 0, gan = 0;
  const tay = () => tao('div', { class: `ban-tay gan-${gan}`, 'aria-hidden': 'true' }, tao('span'));
  function ve(them = '') {
    const g = c.gap[i];
    san.className = `san-tay den-${gan} ${them}`;
    san.replaceChildren(tao('img', { class: `vat gan-${gan}`, src: `tranh/mon/${g.id}.webp`, alt: g.ta }), tay());
    duong.replaceChildren(...c.gap.map((_, k) => tao('li', { class: k < i ? 'qua' : k === i ? 'nay-ngay' : '' }, tao('span', { class: 'an-di' }, `Chỗ ${k + 1}`))));
  }
  function den() {
    gan = 0; ve(); dom.noi(c.gap[i].thay);
    nut.replaceChildren(
      tao('button', { class: 'nut to', type: 'button', onclick: lai }, 'Đưa tay lại gần'),
      tao('button', { class: 'nut chinh to', type: 'button', onclick: () => dung() }, 'Dừng lại, hỏi ông'));
    nut.querySelector('button').focus({ preventScroll: true });
  }
  function lai() {
    const g = c.gap[i];
    gan++;
    if (gan === 1) { keng(420, 0.15); ve(); dom.noi(g.dauHieu); return; }
    ngo(); ve('khoan'); dom.noi(g.cham); ketMotCho(false);
  }
  function dung(daCham) { const g = c.gap[i]; keng(720, 0.2); ve('yen'); dom.noi(`${daCham ? c.goiOng : gan ? c.khenNhin : c.khenDung} ${g.ongNoi}`); ketMotCho(true); }
  function ketMotCho(biet) {
    const cuoi = i === c.gap.length - 1;
    const ke = () => { i++; den(); };
    if (!biet) { nut.replaceChildren(tao('button', { class: 'nut chinh to', type: 'button', onclick: () => { gan = 0; dung(true); } }, 'Gọi ông tới')); }
    else if (!cuoi) nut.replaceChildren(tao('button', { class: 'nut chinh to', type: 'button', onclick: ke }, 'Đi tiếp trên lối'));
    else { nut.replaceChildren(tao('p', { class: 'the giua' }, c.ket)); duong.querySelectorAll('li').forEach(l => { l.className = 'qua'; }); xong(); }
    nut.querySelector('button')?.focus({ preventScroll: true });
  }
  den();
}

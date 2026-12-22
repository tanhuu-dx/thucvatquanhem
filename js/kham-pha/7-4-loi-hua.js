// Trạm 7.4: bé tự làm áp phích giữ vườn: chọn màu, tranh, khẩu hiệu và ba lời hứa, rồi in ra.
import { tao, bongThoai } from '../man-hinh/chung.js';
import { keng, ngo, vui } from '../loi/am-thanh.js';
import { sua } from '../loi/luu-tru.js';

export default function loiHua(khung, { thamSo: c, xong }) {
  const mam = bongThoai('mam', 'Mầm', c.moDau), chon = { mau: c.mau[0].ma, tranh: [], khau: '', hua: [] }, bang = tao('div', { class: 'viec-ap' }), nut = tao('p', { class: 'giua hang' });
  const phich = tao('article', { class: 'ap-phich', 'aria-label': 'Áp phích của em' });
  khung.append(mam.el, tao('div', { class: 'ban-ap' }, phich, tao('div', {}, bang, nut)));
  function ve() {
    phich.style.setProperty('--nen-ap', chon.mau);
    phich.replaceChildren(tao('h3', {}, chon.khau || 'Khẩu hiệu của em'), tao('div', { class: 'tranh-ap' }, chon.tranh.length ? chon.tranh.map(t => tao('img', { src: `tranh/${t}`, alt: '' })) : tao('span', {}, 'Tranh của em')),
      tao('p', {}, tao('strong', {}, 'Em hứa:')), tao('ul', {}, chon.hua.length ? chon.hua.map(h => tao('li', {}, h)) : tao('li', {}, '...')));
  }
  const nutChon = (ds, dangChon, bam, lop = 'nut') => ds.map(x => tao('button', { class: lop, type: 'button', 'aria-pressed': String(dangChon(x)), onclick: () => bam(x) }, x.anh ? tao('img', { src: `tranh/${x.anh}`, alt: '' }) : null, x.ten));
  const hienLoi = () => khung.getBoundingClientRect().top < 0 && khung.scrollIntoView({ block: 'start' });
  const bat = (ds, x, toiDa) => { const i = ds.indexOf(x); if (i >= 0) ds.splice(i, 1); else if (ds.length < toiDa) ds.push(x); else { ngo(); mam.noi(c.du.replace('{n}', toiDa)); setTimeout(hienLoi); return; } keng(560, 0.1); };
  const buoc = [
    { du: () => chon.tranh.length > 0, ve: () => tao('div', {}, tao('div', { class: 'tum' }, nutChon(c.mau, x => chon.mau === x.ma, x => { chon.mau = x.ma; keng(500, 0.1); lai(); })), tao('div', { class: 'tum' }, nutChon(c.tranh, x => chon.tranh.includes(x.anh), x => { bat(chon.tranh, x.anh, 3); lai(); }, 'nut co-anh'))) },
    { du: () => chon.khau.trim().length > 0, ve: () => tao('div', {}, tao('div', { class: 'tum' }, nutChon(c.khau.map(ten => ({ ten })), x => chon.khau === x.ten, x => { chon.khau = x.ten; keng(560, 0.1); lai(); })), tao('p', {}, tao('label', { for: 'khau-rieng' }, 'Hoặc em tự viết: '), tao('input', { id: 'khau-rieng', class: 'o-ten', maxlength: '40', autocomplete: 'off', value: c.khau.includes(chon.khau) ? '' : chon.khau, oninput: e => { chon.khau = e.target.value; ve(); tiep.disabled = !buoc[i].du(); } }))) },
    { du: () => chon.hua.length === 3, ve: () => tao('div', { class: 'tum' }, nutChon(c.hua.map(ten => ({ ten })), x => chon.hua.includes(x.ten), x => { bat(chon.hua, x.ten, 3); lai(); })) },
  ];
  let i = 0;
  const tiep = tao('button', { class: 'nut chinh to', type: 'button', onclick: () => { if (++i < buoc.length) { mam.noi(c.buoc[i]); lai(); } else het(); hienLoi(); } });
  const lui = tao('button', { class: 'nut', type: 'button', onclick: () => { i--; mam.noi(c.buoc[i]); lai(); hienLoi(); } }, 'Sửa bước trước');
  function lai() {
    const cu = [...bang.querySelectorAll('button')].indexOf(document.activeElement);
    ve(); bang.replaceChildren(buoc[i].ve()); if (cu >= 0) bang.querySelectorAll('button')[cu]?.focus({ preventScroll: true });
    tiep.textContent = i < 2 ? 'Bước tiếp' : 'Hoàn thành'; tiep.disabled = !buoc[i].du(); nut.replaceChildren(...(i ? [lui, tiep] : [tiep]));
  }
  function het() {
    sua(d => { d.hua = [...chon.hua]; }); vui(); mam.noi(c.xong); bang.replaceChildren();
    nut.replaceChildren(tao('button', { class: 'nut', type: 'button', onclick: inRa }, 'In áp phích')); xong();
  }
  // Bản in đặt ngoài màn trạm vì màn trạm bị ẩn khi in
  function inRa() {
    const ban = phich.cloneNode(true); ban.classList.add('chi-in'); document.body.append(ban);
    addEventListener('afterprint', () => ban.remove(), { once: true }); print();
  }
  mam.noi(c.buoc[0]); lai();
}

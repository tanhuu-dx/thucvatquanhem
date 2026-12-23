// Phiếu in: #/phieu/<mã>, nội dung ở noi-dung/phieu.json
import { tao, taiJson } from './chung.js';

const VE = {
  dong: o => tao('p', { class: 'dong-ke' }, tao('strong', {}, o.chu)),
  chon: o => tao('div', { class: 'o-tich' }, tao('strong', {}, o.chu), tao('ul', {}, o.o.map(x => tao('li', {}, x)))),
  khung: o => tao('div', { class: 'o-ve', style: `min-height:${o.cao ?? 180}px` }, tao('strong', {}, o.chu)),
  loi: o => tao('p', {}, o.chu),
  bang: o => tao('table', {}, tao('thead', {}, tao('tr', {}, o.cot.map(x => tao('th', { scope: 'col' }, x)))), tao('tbody', {}, Array.from({ length: o.hang }, (_, i) => tao('tr', {}, o.cot.map((_, k) => tao('td', {}, k ? '' : o.dau?.[i] ?? '')))))),
};
export async function manPhieu(ma) {
  const ds = await taiJson('noi-dung/phieu.json'), p = ds.find(x => x.id === ma);
  if (!p) return tao('div', {}, tao('h1', {}, 'Phiếu để in'), tao('ul', { class: 'ds-tram' }, ds.map(x => tao('li', {}, tao('a', { class: 'the tram', href: `#/phieu/${x.id}` }, tao('span', { class: 'noi' }, tao('strong', {}, x.ten), tao('br'), tao('span', { class: 'phu' }, x.lop)))))));
  return tao('div', {},
    tao('p', { class: 'hang khong-in' }, tao('button', { class: 'nut chinh to', type: 'button', onclick: () => print() }, 'In phiếu'), tao('a', { class: 'nut', href: `#/tram/${p.tram}` }, 'Về trạm'), tao('a', { class: 'nut', href: '#/phieu' }, 'Phiếu khác')),
    tao('article', { class: 'phieu-in' }, tao('header', {}, tao('img', { src: 'tranh/dom.webp', alt: '' }), tao('div', {}, tao('h1', {}, p.ten), tao('p', { class: 'dong-ke' }, 'Tên em:'))),
      p.muc.map(o => VE[o.loai](o)), tao('p', { class: 'an-toan-in' }, tao('strong', {}, 'Nhớ nhé: '), p.anToan)));
}

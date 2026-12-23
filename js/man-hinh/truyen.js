// Câu chuyện "Cuốn sổ của Ông": màn mở truyện (#/truyen/mo) và cuốn sổ bảy trang (#/truyen). Trang sổ hiện ra khi vùng của nó tan sương.
import { tao, taiJson, loiThoai, nutLoa } from './chung.js';
import { taiBanDo, tramKe } from './ban-do.js';
import { xongVung } from '../loi/phan-thuong.js';
import { lay, sua } from '../loi/luu-tru.js';
import { keng, dung } from '../loi/am-thanh.js';

const TEN = { ong: 'Ông', mam: 'Mầm', dom: 'Đốm' };
export const taiChuyen = () => taiJson('noi-dung/chuyen.json');
export const veLoi = ds => ds.map(([ai, cau]) => ai ? loiThoai(ai, TEN[ai], cau) : tao('div', { class: 'loi-ke' }, tao('p', {}, cau), nutLoa(cau)));

export const trangSo = (t, ten) => tao('article', { class: 'the trang-so' }, tao('span', { class: 'nhan' }, ten), tao('h3', {}, t.ten),
  tao('p', { class: 'chu-tay' }, t.loi), tao('p', {}, tao('strong', {}, 'Manh mối: '), t.manhMoi), nutLoa(`${t.loi} ${t.manhMoi}`, 'ong'),
  tao('div', { class: 'mam-noi' }, tao('img', { src: 'tranh/mam.webp', alt: '' }), tao('p', {}, tao('strong', {}, 'Mầm: '), t.noi)));

async function manMo() {
  const c = await taiChuyen(), { vung } = await taiBanDo(), n = c.mo.length; let i = 0;
  sua(d => { d.daXemMo = true; });
  const anh = tao('img', { class: 'canh canh-lon', src: c.mo[0].tranh, alt: '', width: 1280, height: 720 }), loi = tao('div', { class: 'loi-truyen', 'aria-live': 'polite' }), so = tao('p', { class: 'phu giua' });
  const truoc = tao('button', { class: 'nut', type: 'button', onclick: () => di(-1) }, 'Trang trước'), sau = tao('button', { class: 'nut chinh to', type: 'button', onclick: () => di(1) }, 'Xem tiếp');
  const vao = tao('a', { class: 'nut chinh to', href: `#/tram/${tramKe(vung)?.id ?? '1-1'}` }, 'Vào vườn thôi');
  function di(b) { i = Math.min(n - 1, Math.max(0, i + b)); if (b) { dung(); keng(440 + i * 60, 0.12); } anh.src = c.mo[i].tranh; loi.replaceChildren(...veLoi(c.mo[i].loi)); so.textContent = `Trang ${i + 1}/${n}`; truoc.disabled = !i; sau.hidden = i === n - 1; vao.hidden = i < n - 1; if (b && i === n - 1) vao.focus({ preventScroll: true }); }
  di(0);
  return tao('div', { class: 'truyen' }, tao('h1', {}, c.ten), anh, loi, so, tao('p', { class: 'hang giua' }, truoc, sau, vao, tao('a', { class: 'nut', href: '#/' }, 'Về bản đồ')));
}

export async function manTruyen(muc) {
  if (muc === 'mo') return manMo();
  const [c, { vung }] = await Promise.all([taiChuyen(), taiBanDo()]), co = c.trang.filter(t => xongVung(vung.find(v => v.id === t.vung))), het = co.length === c.trang.length;
  return tao('div', {}, tao('h1', {}, c.ten),
    loiThoai('mam', 'Mầm', het ? 'Đủ bảy trang rồi! Mình biết mình là ai rồi!' : co.length ? `Mình tìm được ${co.length}/7 trang rồi. Bạn đoán ra mình là hạt gì chưa?` : 'Bảy trang sổ còn nằm trong sương. Bạn đi tìm cùng mình nhé!'),
    tao('p', { class: 'hang giua' }, tao('a', { class: `nut${co.length ? '' : ' chinh'}`, href: '#/truyen/mo' }, 'Xem đoạn mở đầu'), tao('a', { class: 'nut', href: '#/' }, 'Về bản đồ')),
    het && phanKet(c),
    tao('ul', { class: 'ds-trang' }, c.trang.map(t => { const v = vung.find(x => x.id === t.vung); return tao('li', {}, co.includes(t) ? trangSo(t, v.ten) : tao('a', { class: 'the trang-suong', href: `#/vung/${v.id}` }, tao('strong', {}, `Trang ${t.vung} còn trong sương`), tao('span', {}, `Tìm ở ${v.ten}, lớp ${v.lop}`))); })));
}

// Đáp án: Mầm là hạt của cây gì. Mở ra thì thẻ cây vào sổ tay.
export function phanKet(c) {
  const { ten, loi, cay } = c.ket; if (!lay().the.includes(cay)) sua(d => { d.the.push(cay); });
  return tao('section', { class: 'the ket-truyen' }, tao('h2', {}, ten), tao('img', { src: `tranh/cay/${cay}.webp`, alt: 'Cây nhãn tán tròn, quả thành chùm', width: 400, height: 520 }), veLoi(loi), tao('p', { class: 'phu giua' }, 'Thẻ cây nhãn đã vào sổ tay của em.'));
}

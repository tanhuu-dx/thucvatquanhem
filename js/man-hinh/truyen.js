// Câu chuyện "Cuốn sổ của Ông": màn mở truyện (#/truyen/mo) và cuốn sổ bảy trang (#/truyen). Trang sổ hiện ra khi vùng của nó tan sương.
import { tao, taiJson, loiThoai, nutLoa } from './chung.js';
import { taiBanDo, tramKe } from './ban-do.js';
import { xongVung } from '../loi/phan-thuong.js';
import { lay, sua } from '../loi/luu-tru.js';
import { dungPhim } from './phim.js';

const TEN = { ong: 'Ông', mam: 'Mầm', dom: 'Đốm' };
export const taiChuyen = () => taiJson('noi-dung/chuyen.json');
export const veLoi = ds => ds.map(([ai, cau]) => ai ? loiThoai(ai, TEN[ai], cau) : tao('div', { class: 'loi-ke' }, tao('p', {}, cau), nutLoa(cau)));

export const trangSo = (t, ten) => tao('article', { class: 'the trang-so' }, tao('span', { class: 'nhan' }, ten), tao('h3', {}, t.ten),
  tao('p', { class: 'chu-tay' }, t.loi), tao('p', {}, tao('strong', {}, 'Manh mối: '), t.manhMoi), nutLoa(`${t.loi} ${t.manhMoi}`, 'ong'),
  tao('div', { class: 'mam-noi' }, tao('img', { src: 'tranh/mam.webp', alt: '' }), tao('p', {}, tao('strong', {}, 'Mầm: '), t.noi)));

async function manMo() {
  const [c, { vung }] = await Promise.all([taiChuyen(), taiBanDo()]);
  const phim = dungPhim(c, {
    luc() { sua(d => { d.daXemMo = true; }); },
    xong: () => [tao('a', { class: 'nut chinh to', href: `#/tram/${tramKe(vung)?.id ?? '1-1'}` }, 'Vào vườn thôi'), tao('a', { class: 'nut', href: '#/' }, 'Mở bản đồ')],
  });
  setTimeout(phim.chay, 60);
  return tao('div', { class: 'truyen' }, tao('h1', {}, c.ten), phim.el);
}

// Tấm hình cây của Mầm: càng nhiều trang sổ thì càng rõ
const hinhBiMat = (so, c) => tao('figure', { class: 'the bi-mat', style: `--ro:${so / 7}` }, tao('img', { src: `tranh/cay/${c.ket.cay}-vuon.webp`, alt: so < 7 ? 'Bóng một cái cây còn mờ trong sương' : 'Cây nhãn' }), tao('figcaption', {}, so < 7 ? 'Mầm lớn lên thành cây gì? Mỗi trang sổ làm hình rõ thêm một chút.' : 'Đây là cây nhãn!'));

export async function manTruyen(muc) {
  if (muc === 'mo') return manMo();
  const [c, { vung }] = await Promise.all([taiChuyen(), taiBanDo()]), co = c.trang.filter(t => xongVung(vung.find(v => v.id === t.vung))), het = co.length === c.trang.length;
  return tao('div', {}, tao('h1', {}, c.ten),
    loiThoai('mam', 'Mầm', het ? 'Đủ bảy trang rồi! Mình biết mình là ai rồi!' : co.length ? `Mình tìm được ${co.length}/7 trang rồi. Bạn đoán ra mình là hạt gì chưa?` : 'Bảy trang sổ còn nằm trong sương. Bạn đi tìm cùng mình nhé!'),
    tao('p', { class: 'hang giua' }, tao('a', { class: `nut${co.length ? '' : ' chinh'}`, href: '#/truyen/mo' }, 'Xem đoạn mở đầu'), tao('a', { class: 'nut', href: '#/' }, 'Về bản đồ')),
    het ? phanKet(c) : hinhBiMat(co.length, c),
    tao('ul', { class: 'ds-trang' }, c.trang.map(t => { const v = vung.find(x => x.id === t.vung); return tao('li', {}, co.includes(t) ? trangSo(t, v.ten) : tao('a', { class: 'the trang-suong', href: `#/vung/${v.id}` }, tao('strong', {}, `Trang ${t.vung} còn trong sương`), tao('span', {}, `Tìm ở ${v.ten}, lớp ${v.lop}`))); })));
}

// Đáp án: Mầm là hạt của cây gì. Mở ra thì thẻ cây vào sổ tay.
export function phanKet(c) {
  const { ten, loi, cay } = c.ket; if (!lay().the.includes(cay)) sua(d => { d.the.push(cay); });
  return tao('section', { class: 'the ket-truyen' }, tao('h2', {}, ten), tao('img', { src: `tranh/cay/${cay}.webp`, alt: 'Cây nhãn tán tròn, quả thành chùm', width: 400, height: 520 }), veLoi(loi), tao('p', { class: 'phu giua' }, 'Thẻ cây nhãn đã vào sổ tay của em.'));
}

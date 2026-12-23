// Lễ mừng cuối vùng: giấy khen in được. Tên bé chỉ hiện trên màn hình, không lưu.
import { tao, loiThoai } from './chung.js';
import { taiBanDo, banDo } from './ban-do.js';
import { taiChuyen, trangSo } from './truyen.js';
import { xongVung } from '../loi/phan-thuong.js';

export async function manMung(so) {
  const { vung } = await taiBanDo(), v = vung.find(x => String(x.id) === so);
  if (!v) return banDo();
  if (!xongVung(v)) return tao('div', {}, tao('h1', {}, v.ten), loiThoai('ong', 'Ông', 'Vùng này còn vài góc trong sương. Ông cháu mình đi tiếp nhé.'), tao('a', { class: 'nut chinh to', href: `#/vung/${v.id}` }, `Về ${v.ten}`));
  const trang = (await taiChuyen()).trang.find(t => t.vung === v.id), ten = tao('p', { class: 'ten-be' });
  return tao('div', {},
    tao('div', { class: 'khong-in' }, tao('h1', {}, `${v.ten} đã tan sương!`), loiThoai('ong', 'Ông', v.loiMung),
      tao('h2', { class: 'muc-bd' }, 'Em tìm được một trang sổ!'), trangSo(trang, v.ten), tao('p', { class: 'giua' }, tao('a', { class: 'nut', href: '#/truyen' }, 'Mở cuốn sổ của Ông')),
      tao('p', {}, tao('label', { for: 'ten-be' }, 'Tên của em: '), tao('input', { id: 'ten-be', class: 'o-ten', maxlength: '40', autocomplete: 'off', oninput: e => { ten.textContent = e.target.value; } })),
      tao('p', { class: 'phu' }, 'Tên chỉ hiện ở đây, không được lưu hay gửi đi đâu.')),
    tao('div', { class: 'giay-khen' }, tao('img', { src: 'tranh/ong.webp', alt: '' }), tao('h2', {}, 'Giấy khen của Ông'), tao('p', {}, 'Ông cảm ơn cháu'), ten, tao('p', {}, `đã giúp ${v.ten} có màu trở lại.`), tao('p', {}, tao('strong', {}, `Huy hiệu: ${v.huyHieu}`))),
    tao('p', { class: 'giua hang khong-in' }, tao('button', { class: 'nut chinh to', type: 'button', onclick: () => print() }, 'In giấy khen'), vung.every(xongVung) && tao('a', { class: 'nut chinh to', href: '#/ket' }, 'Nhận danh hiệu Người Giữ Vườn'), tao('a', { class: 'nut', href: '#/' }, 'Về bản đồ')));
}

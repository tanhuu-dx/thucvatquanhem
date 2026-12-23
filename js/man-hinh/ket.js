// Kết truyện: khi đủ bảy vùng, ông trao danh hiệu Người Giữ Vườn và một hạt giống. Tên bé không lưu.
import { tao, loiThoai } from './chung.js';
import { taiBanDo } from './ban-do.js';
import { taiChuyen, phanKet } from './truyen.js';
import { xongVung } from '../loi/phan-thuong.js';
import { lay } from '../loi/luu-tru.js';

export async function manKet() {
  const bd = await taiBanDo(), con = bd.vung.filter(v => !xongVung(v));
  if (con.length) return tao('div', {}, tao('h1', {}, 'Người Giữ Vườn'), loiThoai('ong', 'Ông', 'Ông để dành cho cháu một món quà. Khi cả khu vườn tan sương, ông sẽ trao nhé.'),
    tao('p', {}, `Còn ${con.length} vùng đang chờ:`), tao('ul', { class: 'hang ds-con' }, con.map(v => tao('li', {}, tao('a', { class: 'nut', href: `#/vung/${v.id}` }, v.ten)))), tao('p', {}, tao('a', { class: 'nut', href: '#/' }, 'Về bản đồ')));
  const chuyen = await taiChuyen(), ten = tao('p', { class: 'ten-be' }), hua = Array.isArray(lay().hua) ? lay().hua : [], tui = tao('div', {});
  const mo = tao('button', { class: 'nut chinh to', type: 'button', onclick: () => {
    mo.remove(); tui.append(tao('div', { class: 'the hien-ra' }, tao('h2', { tabindex: '-1' }, 'Hạt giống của hai ông cháu'),
      tao('p', {}, 'Trong túi là hạt đậu xanh. Em cùng người lớn trồng thật nhé:'),
      tao('ol', {}, ['Ngâm vài hạt đậu xanh qua một đêm.', 'Gieo vào chậu đất ẩm, sâu bằng một đốt ngón tay.', 'Để chỗ có nắng. Tưới khi mặt đất khô.', 'Mỗi ngày ghé thăm và vẽ lại cây.'].map(x => tao('li', {}, x))),
      tao('p', {}, tao('strong', {}, 'Nhớ nhé: '), 'Dùng hạt đậu nấu ăn còn nguyên vỏ xanh, chưa tách đôi. Không dùng hạt đã tẩm thuốc. Không ăn hạt sống, không cho hạt vào mũi, tai. Làm vườn xong thì rửa tay.')));
    tui.querySelector('h2').focus({ preventScroll: true });
  } }, tao('img', { src: 'tranh/mon/h-hatgiong.webp', alt: '' }), 'Mở túi hạt giống');
  mo.classList.add('co-anh');
  return tao('div', {},
    tao('div', { class: 'khong-in' }, tao('img', { class: 'canh canh-lon', src: 'tranh/canh/ket.webp', alt: 'Khu vườn rực rỡ, ông, Mầm và Đốm đứng giữa cây và hoa' }), tao('h1', {}, 'Khu vườn đã tan hết sương!'),
      loiThoai('ong', 'Ông', 'Cây nào cũng có màu lại rồi. Sương Quên tan, vì cháu đã để ý tới từng cây một. Từ nay, cháu là Người Giữ Vườn cùng ông.'),
      loiThoai('mam', 'Mầm', 'Mình cũng nảy mầm rồi này! Cảm ơn bạn đã đi cùng mình.'),
      loiThoai('dom', 'Đốm', 'Tối nào mình cũng soi đèn canh vườn. Bạn nhớ ghé chơi nhé!'),
      phanKet(chuyen),
      tao('p', {}, tao('label', { for: 'ten-be' }, 'Tên của em: '), tao('input', { id: 'ten-be', class: 'o-ten', maxlength: '40', autocomplete: 'off', oninput: e => { ten.textContent = e.target.value; } })),
      tao('p', { class: 'phu' }, 'Tên chỉ hiện ở đây, không được lưu hay gửi đi đâu.')),
    tao('div', { class: 'giay-khen' }, tao('img', { src: 'tranh/ong.webp', alt: '' }), tao('h2', {}, 'Người Giữ Vườn'), tao('p', {}, 'Ông trao danh hiệu này cho'), ten, tao('p', {}, 'vì đã đi hết bảy vùng đất và trả lại màu cho khu vườn.'),
      hua.length > 0 && tao('div', { class: 'hua-in' }, tao('strong', {}, 'Lời hứa giữ vườn:'), tao('ul', {}, hua.map(h => tao('li', {}, h))))),
    tao('p', { class: 'giua hang khong-in' }, tao('button', { class: 'nut chinh to', type: 'button', onclick: () => print() }, 'In danh hiệu')),
    tao('div', { class: 'khong-in giua' }, mo, tui),
    tao('p', { class: 'giua hang khong-in' }, tao('a', { class: 'nut', href: '#/vuon' }, 'Vào vườn của em'), tao('a', { class: 'nut', href: '#/' }, 'Về bản đồ')));
}

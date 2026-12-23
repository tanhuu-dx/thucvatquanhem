// Chuyển tiến độ sang máy khác: hiện mã QR (#/chuyen-may), máy kia quét rồi đồng ý (#/nhap/<mã>).
import { tao, loiThoai } from './chung.js';
import { taiBanDo } from './ban-do.js';
import { hinhQR } from '../loi/ma-qr.js';
import { xuatGon, docGon, gop } from '../loi/ma-gon.js';
import { lay } from '../loi/luu-tru.js';
import { vui } from '../loi/am-thanh.js';

export function manChuyenMay() {
  const n = Object.values(lay().tram).filter(t => t.khamPha).length, link = `${location.origin}${location.pathname}#/nhap/${xuatGon()}`;
  const hinh = tao('div', { class: 'hinh-qr', role: 'img', 'aria-label': 'Mã QR chứa tiến độ của em' }); hinh.innerHTML = hinhQR(link);
  const bao = tao('p', { role: 'status' }), o = tao('input', { class: 'o-tim', readonly: '', value: link, 'aria-label': 'Liên kết chuyển máy', onfocus: e => e.target.select() });
  return tao('div', {}, tao('h1', {}, 'Mang vườn sang máy khác'), loiThoai('dom', 'Đốm', n ? `Bạn đã khám phá ${n} trạm. Mình gói hết vào ô vuông này rồi!` : 'Bạn chưa khám phá trạm nào. Chơi một trạm rồi quay lại nhé!'),
    tao('div', { class: 'the giua' }, hinh, tao('ol', { class: 'cach-lam' }, ['Mở máy ảnh trên máy kia.', 'Chiếu vào ô vuông này.', 'Bấm vào liên kết hiện ra, rồi bấm “Nhận vườn”.'].map(x => tao('li', {}, x))),
      tao('p', {}, 'Không có máy ảnh thì gửi liên kết này:'), o, tao('p', { class: 'hang giua' }, tao('button', { class: 'nut', type: 'button', onclick: async () => { try { await navigator.clipboard.writeText(link); bao.textContent = 'Đã chép liên kết.'; } catch { o.focus(); o.select(); bao.textContent = 'Em chép liên kết trong ô nhé.'; } } }, 'Chép liên kết')), bao),
    tao('p', { class: 'phu' }, 'Mã chỉ có số sao và các trạm đã làm, không có tên của em. Nhật ký cây và huy hiệu thói quen không nằm trong mã này. Muốn mang đủ, em dùng “Mã tiến độ” trong Cài đặt.'),
    tao('p', { class: 'giua' }, tao('a', { class: 'nut', href: '#/cai-dat' }, 'Cài đặt')));
}

export async function manNhap(ma) {
  const d = docGon(ma), { vung } = await taiBanDo();
  if (!d) return tao('div', {}, tao('h1', {}, 'Mã chưa đúng'), loiThoai('dom', 'Đốm', 'Mã bị thiếu mất một đoạn. Bạn quét lại giúp mình nhé.'), tao('a', { class: 'nut', href: '#/' }, 'Về bản đồ'));
  const n = Object.values(d.tram).filter(t => t.khamPha).length, bao = tao('p', { class: 'giua', role: 'status' });
  const nhan = tao('button', { class: 'nut chinh to', type: 'button', onclick: async () => { nhan.disabled = true; try { await gop(d, vung); vui(); bao.textContent = 'Xong rồi! Vườn của em đã về đây.'; hang.replaceChildren(tao('a', { class: 'nut chinh to', href: '#/' }, 'Vào vườn')); } catch { nhan.disabled = false; bao.textContent = 'Chưa nhận được. Em kiểm tra mạng rồi bấm lại nhé.'; } } }, 'Nhận vườn');
  const hang = tao('p', { class: 'giua hang' }, nhan, tao('a', { class: 'nut', href: '#/' }, 'Thôi, để sau'));
  return tao('div', {}, tao('h1', {}, 'Có một khu vườn gửi tới'), loiThoai('ong', 'Ông', `Vườn này đã khám phá ${n} trạm. Cháu muốn nhận về máy này không?`), tao('p', { class: 'phu giua' }, 'Những gì đã có trên máy này vẫn được giữ lại.'), hang, bao);
}

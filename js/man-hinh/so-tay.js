// Sổ tay: các thẻ cây đã sưu tầm
import { tao, taiJson, loiThoai, nutLoa } from './chung.js';
import { taiBanDo } from './ban-do.js';
import { anhThat } from './thu-vien.js';
import { manInSo } from './in-so.js';
import { xongVung } from '../loi/phan-thuong.js';
import { lay } from '../loi/luu-tru.js';
import { HUY, NAM, datDuoc, daGhi, ghiViec, boViec, huyMoi } from '../loi/huy-hieu.js';
import { keng, vui } from '../loi/am-thanh.js';

// Nấm không có nút này: không khuyến khích trẻ đi tìm và tự nhận ra nấm ngoài đời (xem trạm 5.2)
const nutGap = (c, sauDo) => {
  const nut = tao('button', { class: 'nut gap', type: 'button', onclick: () => { daGhi('gap', c.id) ? boViec('gap', c.id) : ghiViec('gap', c.id); keng(); ve(); sauDo(); } });
  const ve = () => { const co = daGhi('gap', c.id); nut.setAttribute('aria-pressed', String(co)); nut.textContent = co ? '✓ Đã gặp ngoài đời' : 'Em đã gặp cây này'; };
  ve(); return nut;
};
const theHuy = () => tao('details', { class: 'the ngan' }, tao('summary', {}, `Huy hiệu thói quen tốt: ${HUY.filter(datDuoc).length}/${HUY.length}`),
  tao('ul', { class: 'ds-huy' }, HUY.map(h => tao('li', { class: datDuoc(h) ? 'co' : '' }, tao('strong', {}, `${datDuoc(h) ? '★' : '☆'} ${h.ten}`), tao('span', {}, h.cach), tao('span', { class: 'phu' }, datDuoc(h) ? 'Đã có' : `${h.co()}/${h.can}`)))));

export async function manSoTay(muc) {
  if (muc === 'in') return manInSo();
  const the = (await Promise.all(lay().the.map(id => taiJson(`noi-dung/cay/${id}.json`).catch(() => null)))).filter(Boolean);
  const bao = tao('p', { class: 'huy-moi', role: 'status' }); let bang = theHuy();
  const capNhat = () => { const m = theHuy(), moi = huyMoi(); m.open = bang.open; bang.replaceWith(m); bang = m; if (moi.length) { bao.textContent = `Huy hiệu mới: ${moi.map(h => h.ten).join(', ')}`; vui(); } };
  const huy = (await taiBanDo()).vung.filter(xongVung);
  return tao('div', {}, tao('h1', {}, 'Sổ tay thẻ cây'),
    huy.length > 0 && tao('div', { class: 'huy-hieu' }, huy.map(v => tao('a', { class: 'nut chinh', href: `#/mung/${v.id}` }, `Huy hiệu: ${v.huyHieu}`))),
    bang, bao,
    tao('p', { class: 'hang' }, the.length > 0 && tao('a', { class: 'nut chinh', href: '#/so-tay/in' }, 'In thành cuốn'), tao('a', { class: 'nut', href: '#/truyen' }, 'Cuốn sổ của Ông'), tao('a', { class: 'nut', href: '#/cay' }, 'Thư viện cây')),
    the.length
      ? tao('ul', { class: 'ds-the' }, the.map(c => tao('li', { class: 'the the-cay' },
        tao('img', { src: `tranh/cay/${c.id}.webp`, alt: c.moTa }),
        tao('h2', {}, c.ten),
        c.khoaHoc && tao('p', { class: 'phu ten-kh' }, 'Tên khoa học: ', tao('em', { lang: 'la' }, c.khoaHoc), c.nhieuLoai && ' (có nhiều loài)'),
        tao('p', {}, tao('strong', {}, 'Nơi sống: '), c.noiSong),
        tao('p', {}, tao('strong', {}, 'Bất ngờ: '), c.batNgo), anhThat(c),
        tao('p', {}, tao('a', { class: 'nut', href: `#/cay/${c.id}` }, 'Xem kỹ hơn')),
        nutLoa(`${c.ten}. Nơi sống: ${c.noiSong} ${c.batNgo}`), !NAM.includes(c.id) && nutGap(c, capNhat))))
      : loiThoai('dom', 'Đốm', 'Chưa có thẻ nào. Mình sẽ soi đường cho bạn đi tìm.'));
}

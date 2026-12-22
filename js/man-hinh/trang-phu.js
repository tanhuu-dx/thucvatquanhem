// Vườn, sổ tay, góc thầy cô, tác giả, cài đặt. Bản khung cho Chặng 0.
import { tao, taiJson, loiThoai } from './chung.js';
import { lay, sua, xoaHet, xuatMa, nhapMa } from '../loi/luu-tru.js';

const trang = (ten, ...con) => tao('div', {}, tao('h1', {}, ten), ...con);
const veLai = () => dispatchEvent(new Event('ve-lai'));

export const manVuon = () => trang('Vườn của em',
  loiThoai('mam', 'Mầm', 'Vườn còn trống. Mỗi trạm làm xong sẽ mọc thêm một cây.'));
export const manSoTay = () => trang('Sổ tay thẻ cây',
  loiThoai('dom', 'Đốm', 'Chưa có thẻ nào. Mình sẽ soi đường cho bạn đi tìm.'));
export const manGocThayCo = () => trang('Góc thầy cô',
  tao('p', { class: 'the' }, 'Góc này đang được soạn. Các trạm bám môn Tự nhiên và Xã hội lớp 1–3, Khoa học lớp 4–5.'));

export async function manTacGia() {
  const tg = await taiJson('noi-dung/tac-gia.json');
  const dong = [['Người làm', tg.ten], ['Đơn vị', tg.donVi], ['Lời ngỏ', tg.loiNgo], ['Liên hệ', tg.lienHe]].filter(d => d[1]);
  return trang('Tác giả', tao('div', { class: 'the' },
    dong.length ? dong.map(([k, v]) => tao('p', {}, tao('strong', {}, `${k}: `), v)) : 'Thông tin tác giả sẽ được bổ sung.'));
}

export function manCaiDat() {
  const o = tao('textarea', { id: 'ma' });
  const bao = tao('p', { role: 'status' });
  const muc = (gia, ten) => tao('button', { class: 'nut', type: 'button', 'aria-pressed': String(lay().muc === gia), onclick: () => { sua(d => { d.muc = gia; }); veLai(); } }, ten);
  return trang('Cài đặt',
    tao('section', { class: 'the' }, tao('h2', {}, 'Em học lớp mấy?'),
      tao('div', { class: 'hang' }, muc('be', 'Lớp 1–2'), muc('lon', 'Lớp 3–5'))),
    tao('section', { class: 'the' }, tao('h2', {}, 'Mã tiến độ'),
      tao('label', { for: 'ma' }, 'Lấy mã ở máy này, dán vào máy khác.'), o,
      tao('div', { class: 'hang' },
        tao('button', { class: 'nut', type: 'button', onclick: () => { o.value = xuatMa(); o.select(); bao.textContent = 'Em chép mã này lại nhé.'; } }, 'Lấy mã'),
        tao('button', { class: 'nut', type: 'button', onclick: () => { if (nhapMa(o.value)) veLai(); else bao.textContent = 'Mã chưa đúng. Em dán lại nhé.'; } }, 'Nhập mã'),
        tao('button', { class: 'nut', type: 'button', onclick: () => { if (confirm('Chơi lại từ đầu? Sao và cây sẽ mất hết.')) { xoaHet(); veLai(); } } }, 'Chơi lại từ đầu')),
      bao));
}

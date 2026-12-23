// Vườn của em: mỗi trạm xong mọc một cây; bé kéo, hoặc dùng phím mũi tên, để đặt chỗ
import { tao, taiJson, loiThoai } from './chung.js';
import { lay, sua } from '../loi/luu-tru.js';
import { ghiViec, daGhi, homNay } from '../loi/huy-hieu.js';
import { vui } from '../loi/am-thanh.js';

const kep = (so, a, b) => Math.min(b, Math.max(a, so));
export async function manVuon() {
  const ds = lay().vuon;
  const chamCay = () => {
    const xong = () => daGhi('cham', homNay()), bao = tao('p', { role: 'status', class: 'phu' }, xong() ? 'Hôm nay em đã ghi rồi. Mai lại ghé cây nhé.' : '');
    const nut = tao('button', { class: 'nut chinh', type: 'button', disabled: xong(), onclick: () => { ghiViec('cham', homNay()); vui(); nut.disabled = true; bao.textContent = `Tuyệt quá! Em đã ghi ${lay().thoiQuen.cham.length} ngày chăm cây.`; } }, 'Hôm nay em đã chăm cây thật');
    return tao('div', { class: 'the cham-cay' }, tao('p', {}, tao('strong', {}, 'Cây ngoài đời của em')), tao('p', {}, 'Tưới khi đất khô, nhặt lá rụng, hay chỉ ghé thăm cũng tính. Chỉ nhặt lá của cây mà người lớn biết rõ. Thấy sâu thì đừng chạm, gọi người lớn nhé. Xong thì rửa tay.'), tao('div', { class: 'hang giua' }, nut, tao('a', { class: 'nut', href: '#/nhat-ky' }, 'Mở nhật ký cây')), bao);
  };
  const trang = tao('div', {}, tao('h1', {}, 'Vườn của em'));
  if (!ds.length) {
    trang.append(loiThoai('mam', 'Mầm', 'Vườn còn trống. Mỗi trạm làm xong sẽ mọc thêm một cây.'), tao('p', {}, tao('a', { class: 'nut chinh to', href: '#/' }, 'Đi tìm cây')), chamCay());
    return trang;
  }
  const ten = await Promise.all(ds.map(c => taiJson(`noi-dung/cay/${c.cay}.json`).then(x => x.ten, () => 'Cây')));
  const vuon = tao('div', { class: `vuon ${ds.length > 14 ? 'dong' : ''}`, role: 'group', 'aria-label': 'Khu vườn' });
  const nho = Math.min(1, Math.sqrt(8 / ds.length)); // vườn càng đông, cây càng nhỏ lại cho đủ chỗ
  ds.forEach((c, i) => {
    const nut = tao('button', { class: 'cay-vuon', type: 'button', 'aria-label': `${ten[i]}. Dùng phím mũi tên để dời chỗ` }, tao('img', { src: `tranh/cay/${c.cay}-vuon.webp`, alt: '', draggable: 'false' }));
    const dat = (x, y) => {
      c.x = kep(x, 8, 92); c.y = kep(y, 50, 97);
      Object.assign(nut.style, { left: `${c.x}%`, top: `${c.y}%`, zIndex: Math.round(c.y) });
      nut.style.setProperty('--co', `max(var(--co-nho), ${((0.75 + (c.y - 50) / 120) * nho).toFixed(3)})`); // không nhỏ quá vùng bấm 48px
    };
    dat(c.x, c.y);
    const luu = () => { sua(() => {}); ghiViec('xepVuon', c.tram); };
    let daDoi = false, lech = [0, 0];
    nut.addEventListener('pointerdown', e => { nut.setPointerCapture(e.pointerId); nut.classList.add('dang-doi'); const o = vuon.getBoundingClientRect(); lech = [c.x - (e.clientX - o.left) / o.width * 100, c.y - (e.clientY - o.top) / o.height * 100]; });
    nut.addEventListener('pointermove', e => {
      if (!nut.classList.contains('dang-doi')) return;
      daDoi = true;
      const o = vuon.getBoundingClientRect();
      dat((e.clientX - o.left) / o.width * 100 + lech[0], (e.clientY - o.top) / o.height * 100 + lech[1]);
    });
    for (const s of ['pointerup', 'pointercancel']) nut.addEventListener(s, () => { nut.classList.remove('dang-doi'); if (daDoi) luu(); daDoi = false; });
    nut.addEventListener('keydown', e => {
      const b = { ArrowLeft: [-3, 0], ArrowRight: [3, 0], ArrowUp: [0, -3], ArrowDown: [0, 3] }[e.key];
      if (!b) return;
      e.preventDefault(); dat(c.x + b[0], c.y + b[1]); luu();
    });
    vuon.append(nut);
  });
  trang.append(loiThoai('mam', 'Mầm', 'Vườn của bạn đó! Kéo cây tới chỗ bạn thích nhé.'), vuon, chamCay());
  // Màn nhỏ hoặc xoay ngang: đưa khu vườn vào tầm mắt ngay khi mở
  setTimeout(() => vuon.isConnected && vuon.scrollIntoView({ block: 'nearest' }), 60);
  return trang;
}

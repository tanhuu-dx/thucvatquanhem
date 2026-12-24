// Góc thầy cô, tác giả, cài đặt. 
import { tao, taiJson } from './chung.js';
import { taiBanDo } from './ban-do.js';
import { lay, sua, xoaHet, xuatMa, nhapMa } from '../loi/luu-tru.js';

const trang = (ten, ...con) => tao('div', {}, tao('h1', {}, ten), ...con);
const veLai = () => dispatchEvent(new Event('ve-lai'));

export async function manGocThayCo() {
  const [c, { vung }, phieu] = await Promise.all([taiJson('noi-dung/thay-co.json'), taiBanDo(), taiJson('noi-dung/phieu.json')]);
  const ds = cau => tao('ul', {}, cau.map(x => tao('li', {}, x)));
  const muc = (ten, ...con) => tao('section', { class: 'the' }, tao('h2', {}, ten), ...con);
  const bang = await Promise.all(vung.map(async v => tao('details', { class: 'the ngan' }, tao('summary', {}, `Lớp ${v.lop}: ${v.ten}`),
    tao('div', { class: 'cuon-ngang' }, tao('table', { class: 'bang-tc' }, tao('thead', {}, tao('tr', {}, ['Trạm', 'Yêu cầu cần đạt (tóm lược)', 'Phiếu'].map(x => tao('th', { scope: 'col' }, x)))),
      tao('tbody', {}, await Promise.all(v.tram.map(async t => {
        if (!t.sanSang) return tao('tr', {}, tao('td', {}, t.ten), tao('td', { colspan: '2', class: 'phu' }, 'Đang soạn'));
        const d = await taiJson(`noi-dung/tram/${t.id}.json`), p = phieu.find(x => x.tram === t.id);
        return tao('tr', {}, tao('td', {}, tao('a', { href: `#/tram/${t.id}` }, t.ten), t.moRong && tao('span', { class: 'nhan mo-rong' }, 'Mở rộng')), tao('td', {}, t.moRong && 'Đi xa hơn bài học. Gần với: ', d.yeuCauCanDat.map(m => c.yeuCau[m]).join('. ')), tao('td', {}, p ? tao('a', { href: `#/phieu/${p.id}` }, 'In phiếu') : ''));
      }))))))));
  return trang('Góc thầy cô', tao('p', {}, c.moDau), tao('p', { class: 'the an-toan' }, tao('strong', {}, 'Lưu ý: '), c.canhBao),
    muc('Dùng ngay', tao('div', { class: 'hang' }, tao('a', { class: 'nut chinh', href: '#/bai-10' }, 'Bài học 10 phút'), tao('a', { class: 'nut chinh', href: '#/chieu' }, 'Trình chiếu'), tao('a', { class: 'nut', href: '#/tim' }, 'Tìm trạm, tìm cây'), tao('a', { class: 'nut', href: '#/thi-nghiem' }, 'Thí nghiệm ở nhà'), tao('a', { class: 'nut', href: '#/that-dua' }, 'Thật hay đùa?'), tao('a', { class: 'nut', href: '#/hue' }, 'Tuyến Huế xanh'))),
    muc('Gợi ý một tiết 35 phút', tao('ol', {}, c.nhip.map(([ten, gio, ke]) => tao('li', {}, tao('strong', {}, `${ten} (${gio}). `), ke)))),
    muc('Câu hỏi mở dùng cho mọi trạm', ds(c.cauHoi)),
    tao('h2', {}, 'Trạm nào ứng với bài nào'), ...bang,
    muc('Phiếu in', tao('ul', {}, phieu.map(p => tao('li', {}, tao('a', { href: `#/phieu/${p.id}` }, p.ten), ` (${p.lop})`)))),
    muc('An toàn', ds(c.anToan)), muc('Dùng trên lớp', ds(c.mayChieu)));
}

export async function manTacGia() {
  const tg = await taiJson('noi-dung/tac-gia.json');
  const dong = [['Người làm', tg.ten], ['Đơn vị', tg.donVi], ['Lời ngỏ', tg.loiNgo], ['Liên hệ', tg.lienHe]].filter(d => d[1]);
  return trang('Tác giả', tao('div', {},
    dong.length > 0 && tao('div', { class: 'the' }, dong.map(([k, v]) => tao('p', {}, tao('strong', {}, `${k}: `), v))),
    tao('section', { class: 'the' }, tao('h2', {}, 'Về trang này'),
      tao('p', {}, 'Trang giúp trẻ 6 đến 11 tuổi khám phá cây cối bằng cách đoán, thử rồi ra ngoài đời quan sát.'),
      tao('p', {}, 'Nội dung chưa có giáo viên duyệt. Nguồn tham khảo nằm ở mục Đào sâu của từng trạm.'),
      tao('p', {}, 'Trang không cần tài khoản, không có quảng cáo và không thu thập dữ liệu. Sao, cây và sổ tay chỉ lưu trên máy của em.'))));
}

// Tải mọi tranh và hình 3D về máy, để dùng ở nơi không có mạng
function taiHet() {
  if (!('caches' in window) || !navigator.serviceWorker?.controller) return tao('p', { class: 'phu' }, 'Trình duyệt này chưa lưu trang được. Em mở lại trang một lần rồi thử nhé.');
  const bao = tao('p', { role: 'status' }), nut = tao('button', { class: 'nut', type: 'button', onclick: async () => {
    nut.disabled = true;
    try {
      const kho = await caches.open('cay-quanh-em-1'), ds = await (await fetch('danh-sach-tep.json')).json(); let xong = 0, hong = 0;
      for (let i = 0; i < ds.length; i += 8) {
        await Promise.all(ds.slice(i, i + 8).map(async t => { try { if (!await kho.match(t)) { const r = await fetch(t); if (!r.ok) throw new Error(t); await kho.put(t, r); } } catch { hong++; } xong++; }));
        bao.textContent = `Đang tải: ${Math.round(xong / ds.length * 100)}%`;
      }
      bao.textContent = hong ? `Còn ${hong} tệp chưa tải được. Em bấm lại nhé.` : 'Đã tải đủ. Mất mạng vẫn chơi được hết.'; nut.disabled = !hong;
    } catch { bao.textContent = 'Chưa tải được. Em kiểm tra mạng rồi bấm lại nhé.'; nut.disabled = false; }
  } }, 'Tải hết về máy');
  return tao('div', {}, nut, bao);
}

let tin = '';
export function manCaiDat() {
  const o = tao('textarea', { id: 'ma' });
  const bao = tao('p', { role: 'status' }), cu = tin; tin = '';
  if (cu) setTimeout(() => { bao.textContent = cu; }, 100);
  const muc = (gia, ten) => tao('button', { class: 'nut', type: 'button', 'aria-pressed': String(lay().muc === gia), onclick: () => { sua(d => { d.muc = gia; }); veLai(); } }, ten);
  return trang('Cài đặt',
    tao('section', { class: 'the' }, tao('h2', {}, 'Em học lớp mấy?'),
      tao('div', { class: 'hang' }, muc('be', 'Lớp 1–2'), muc('lon', 'Lớp 3–5'), muc('nguoi-lon', 'Người lớn'))),
    tao('section', { class: 'the' }, tao('h2', {}, 'Dùng khi không có mạng'), tao('p', {}, 'Trang tự nhớ những trạm em đã mở. Muốn có đủ thì tải hết, khoảng 10 MB, nên dùng Wi-Fi.'), taiHet()),
    tao('section', { class: 'the' }, tao('h2', {}, 'Mang vườn sang máy khác'), tao('p', {}, 'Máy kia quét một ô vuông là có đủ sao, thẻ cây và vườn.'), tao('a', { class: 'nut chinh', href: '#/chuyen-may' }, 'Hiện mã QR')),
    tao('section', { class: 'the' }, tao('h2', {}, 'Mã tiến độ'),
      tao('label', { for: 'ma' }, 'Lấy mã ở máy này, dán vào máy khác.'), o,
      tao('div', { class: 'hang' },
        tao('button', { class: 'nut', type: 'button', onclick: () => { o.value = xuatMa(); o.select(); bao.textContent = 'Em chép mã này lại nhé.'; bao.scrollIntoView({ block: 'nearest' }); } }, 'Lấy mã'),
        tao('button', { class: 'nut', type: 'button', onclick: () => { if (nhapMa(o.value)) { tin = 'Đã nhập xong. Vườn của em đã về đây rồi!'; veLai(); } else bao.textContent = 'Mã chưa đúng. Em dán lại nhé.'; } }, 'Nhập mã'),
        tao('button', { class: 'nut', type: 'button', onclick: () => { if (confirm('Chơi lại từ đầu? Sao và cây sẽ mất hết.')) { xoaHet(); tin = 'Đã xóa xong. Em chơi lại từ đầu nhé.'; veLai(); } } }, 'Chơi lại từ đầu')),
      bao));
}

// Hàm dựng phần tử dùng chung cho các màn hình
import { doc } from '../loi/am-thanh.js';
import { tepDoc, sanSang } from '../loi/giong-doc.js';
import { lay } from '../loi/luu-tru.js';

export function tao(the, thuocTinh = {}, ...con) {
  const el = document.createElement(the);
  for (const [k, v] of Object.entries(thuocTinh)) {
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (v !== undefined && v !== false) el.setAttribute(k, v);
  }
  el.append(...con.flat().filter(c => c !== null && c !== undefined && c !== false));
  return el;
}

// Nút loa chỉ hiện khi câu đã có giọng thu (data-thu) hoặc máy có giọng tiếng Việt (CSS: [data-co-giong]).
// cau: chuỗi hoặc hàm trả chuỗi (đổi câu thì gọi xet()); ai: người nói, 'dan' là lời dẫn
export function nutLoa(cau, ai = 'dan') {
  const lay = () => (typeof cau === 'function' ? cau() : cau), n = tao('button', { class: 'nut loa', type: 'button', onclick: () => doc(lay(), ai) }, 'Nghe');
  n.xet = () => sanSang.then(() => n.toggleAttribute('data-thu', tepDoc(ai, lay()).length > 0)); n.xet();
  return n;
}

export const laBe = () => lay().muc === 'be';
// Chọn phần nội dung theo mức tuổi: { be, lon } hoặc dùng chung
export const theoMuc = o => (o && typeof o === 'object' && !Array.isArray(o) && ('be' in o || 'lon' in o)) ? (laBe() ? o.be : o.lon) ?? o.be ?? o.lon : o;

// Khung lời thoại đổi được câu, có đọc cho trình đọc màn hình
export function bongThoai(anh, ten, cau) {
  const p = tao('span', {}, cau), loa = nutLoa(() => p.textContent, anh);
  const el = tao('div', { class: 'loi-thoai gon' },
    tao('img', { src: `tranh/${anh}.webp`, alt: '' }),
    tao('div', { class: 'the', 'aria-live': 'polite' }, tao('p', {}, tao('strong', {}, `${ten}: `), p), loa));
  return { el, noi(c) { p.textContent = c; loa.xet(); el.classList.remove('nay'); void el.offsetWidth; el.classList.add('nay'); } };
}

// Điện thoại xoay ngang: vừa bấm một nút làm cảnh đổi thì đưa cảnh trở lại tầm mắt
export const veCanh = khung => { if (innerHeight < 480 && khung.getBoundingClientRect().top < 0) khung.scrollIntoView({ block: 'start' }); };

export const loiThoai = (anh, ten, cau) => tao('div', { class: 'loi-thoai' },
  tao('img', { src: `tranh/${anh}.webp`, alt: ten }),
  tao('div', { class: 'the' }, tao('p', {}, tao('strong', {}, `${ten}: `), cau), nutLoa(cau, anh)));

const kho = {};
export async function taiJson(duong) {
  kho[duong] ??= fetch(duong).then(r => { if (!r.ok) throw new Error(duong); return r.json(); })
    .catch(e => { delete kho[duong]; throw e; });
  return kho[duong];
}

// Lấy tranh SVG để nhúng trực tiếp (khi cần cử động từng bộ phận)
const khoTranh = {};
export async function taiTranh(duong) {
  khoTranh[duong] ??= fetch(duong).then(r => { if (!r.ok) throw new Error(duong); return r.text(); }).catch(e => { delete khoTranh[duong]; throw e; });
  const svg = new DOMParser().parseFromString(await khoTranh[duong], 'image/svg+xml').documentElement;
  return document.importNode(svg, true);
}
// Đổi ảnh khi ảnh mới đã tải xong, để hình không lệch với lời; taiTruoc tải sẵn các ảnh sắp dùng
export const taiTruoc = ds => ds.forEach(src => { new Image().src = src; });
export function doiAnh(anh, src) { const i = new Image(); i.src = src; anh.dataset.cho = src; i.decode().catch(() => {}).finally(() => { if (anh.dataset.cho === src) anh.src = src; }); }

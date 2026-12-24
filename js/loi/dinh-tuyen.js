// Chuyển màn theo #/duong-dan
import { banDo, manVung } from '../man-hinh/ban-do.js';
import { manKhamPha } from '../man-hinh/kham-pha.js';
import { manMung } from '../man-hinh/mung.js';
import { manKet } from '../man-hinh/ket.js';
import { manPhieu } from '../man-hinh/phieu.js';
import { manTram } from '../man-hinh/tram.js';
import { manVuon } from '../man-hinh/vuon.js';
import { manNhatKy } from '../man-hinh/nhat-ky.js';
import { manSoTay } from '../man-hinh/so-tay.js';
import { manTruyen } from '../man-hinh/truyen.js';
import { manHue } from '../man-hinh/hue.js';
import { manCay, manSoSanh, manTim } from '../man-hinh/thu-vien.js';
import { manChieu, manBai10 } from '../man-hinh/tren-lop.js';
import { manChuyenMay, manNhap } from '../man-hinh/chuyen-may.js';
import { manThiNghiem } from '../man-hinh/thi-nghiem.js';
import { manThatDua } from '../man-hinh/that-dua.js';
import { manGocThayCo, manTacGia, manCaiDat } from '../man-hinh/trang-phu.js';
import { batTieng, doiTieng, keng, dung } from './am-thanh.js';
import { hienDan } from './hoat-canh.js';
import { lay } from './luu-tru.js';

const MAN = { '': banDo, vung: manVung, truyen: manTruyen, hue: manHue, cay: manCay, 'so-sanh': manSoSanh, tim: manTim, chieu: manChieu, 'bai-10': manBai10, 'chuyen-may': manChuyenMay, nhap: manNhap, tram: manTram, 'kham-pha': manKhamPha, mung: manMung, ket: manKet, phieu: manPhieu, vuon: manVuon, 'nhat-ky': manNhatKy, 'so-tay': manSoTay, 'thi-nghiem': manThiNghiem, 'that-dua': manThatDua, 'goc-thay-co': manGocThayCo, 'tac-gia': manTacGia, 'cai-dat': manCaiDat };
const khung = document.getElementById('man-hinh');
const nutTieng = document.getElementById('nut-tieng');
let lanVe = 0;

export async function ve(chuyenTieuDiem) {
  const lan = ++lanVe;
  const [ten = '', thamSo] = location.hash.replace(/^#\/?/, '').split('/');
  dung();
  document.documentElement.dataset.muc = lay().muc;
  document.documentElement.dataset.man = ten;
  document.documentElement.dataset.sau = thamSo ?? '';
  let noiDung;
  try {
    noiDung = await (Object.hasOwn(MAN, ten) ? MAN[ten] : banDo)(thamSo);
  } catch (loi) {
    console.error(loi);
    noiDung = document.createElement('p');
    noiDung.textContent = 'Chưa mở được trang này. Em tải lại trang nhé.';
  }
  if (lan !== lanVe) return;
  khung.replaceChildren(noiDung);
  hienDan(khung);
  for (const a of document.querySelectorAll('.thuc-don a, .chan a')) {
    if (a.getAttribute('href') === `#/${ten}`) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  }
  if (chuyenTieuDiem) { khung.focus({ preventScroll: true }); scrollTo(0, 0); }
}

function veNutTieng() {
  nutTieng.textContent = batTieng() ? 'Tiếng: bật' : 'Tiếng: tắt';
}
nutTieng.addEventListener('click', () => { doiTieng(); veNutTieng(); keng(); });
// Bé hay chạm đúp: bỏ qua cú chạm thứ hai nếu nút dưới ngón tay vừa đổi thành nút khác, hoặc là nút bật/tắt
let lucCham = -1e4, choCham = [0, 0], nutCham = null, chuBam = '';
khung.addEventListener('click', e => {
  const nut = e.target.closest('button,a,summary');
  chuBam = nut?.textContent;
  if (!e.detail) return; // bấm bằng bàn phím
  if (e.timeStamp - lucCham < 400 && Math.hypot(e.clientX - choCham[0], e.clientY - choCham[1]) < 40 && (nut !== nutCham || nut?.hasAttribute('aria-pressed'))) { e.preventDefault(); e.stopPropagation(); return; }
  lucCham = e.timeStamp; choCham = [e.clientX, e.clientY]; nutCham = nut;
}, true);
// Bấm phím mà nút vừa bấm bị thay mất: đưa tiêu điểm tới nút kế tiếp của hoạt động, khỏi phải Tab lại từ đầu trang
khung.addEventListener('click', e => {
  if (e.detail) return;
  setTimeout(() => {
    if (document.activeElement !== document.body) return;
    const cac = [...khung.querySelectorAll('.cho-tiep button, .kham-pha .tum button, .kham-pha button, .kham-pha input, .tro-choi button')].filter(b => !b.disabled && b.offsetParent && !b.matches('.loa')), nut = [...cac, ...khung.querySelectorAll('button')].find(b => chuBam && !b.disabled && b.textContent === chuBam) ?? cac[0];
    nut?.focus({ preventScroll: true }); nut?.scrollIntoView({ block: 'nearest' });
  }, 60);
});
// Giữ phím Enter không làm trang chạy vèo qua các bước
khung.addEventListener('keydown', e => { if (e.repeat && e.key === 'Enter' && e.target.matches('button,a,summary')) e.preventDefault(); });
addEventListener('hashchange', () => ve(true));
addEventListener('ve-lai', () => { veNutTieng(); ve(false); });
veNutTieng();
const dau = document.querySelector('.dau');
new ResizeObserver(() => document.documentElement.style.setProperty('--cao-dau', `${dau.offsetHeight}px`)).observe(dau);
ve(false);
// Lưu cả trang vào máy để mất mạng vẫn chơi được
if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));

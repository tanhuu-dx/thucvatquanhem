// Chuyển màn theo #/duong-dan
import { banDo, manVung } from '../man-hinh/ban-do.js';
import { manMung } from '../man-hinh/mung.js';
import { manKet } from '../man-hinh/ket.js';
import { manPhieu } from '../man-hinh/phieu.js';
import { manTram } from '../man-hinh/tram.js';
import { manVuon } from '../man-hinh/vuon.js';
import { manSoTay } from '../man-hinh/so-tay.js';
import { manGocThayCo, manTacGia, manCaiDat } from '../man-hinh/trang-phu.js';
import { batTieng, doiTieng, keng, dung } from './am-thanh.js';
import { hienDan } from './hoat-canh.js';
import { lay } from './luu-tru.js';

const MAN = { '': banDo, vung: manVung, tram: manTram, mung: manMung, ket: manKet, phieu: manPhieu, vuon: manVuon, 'so-tay': manSoTay, 'goc-thay-co': manGocThayCo, 'tac-gia': manTacGia, 'cai-dat': manCaiDat };
const khung = document.getElementById('man-hinh');
const nutTieng = document.getElementById('nut-tieng');
let lanVe = 0;

export async function ve(chuyenTieuDiem) {
  const lan = ++lanVe;
  const [ten = '', thamSo] = location.hash.replace(/^#\/?/, '').split('/');
  dung();
  document.documentElement.dataset.muc = lay().muc;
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
addEventListener('hashchange', () => ve(true));
addEventListener('ve-lai', () => { veNutTieng(); ve(false); });
veNutTieng();
ve(false);
// Lưu cả trang vào máy để mất mạng vẫn chơi được
if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));

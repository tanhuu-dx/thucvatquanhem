// Mười huy hiệu cho thói quen tốt. Không đếm giờ, không so với ai, không mất đi khi nghỉ chơi.
import { lay, sua } from './luu-tru.js';

export const homNay = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const ds = ten => lay().thoiQuen?.[ten] ?? [];
const tram = loai => Object.values(lay().tram).filter(t => t[loai] !== undefined && t[loai] !== null).length;
export const daGhi = (ten, gia) => ds(ten).includes(gia);
// Ghi một việc vào danh sách, mỗi giá trị chỉ tính một lần
export function ghiViec(ten, gia) { if (!daGhi(ten, gia)) sua(d => { d.thoiQuen = { ...d.thoiQuen, [ten]: [...ds(ten), gia] }; }); }
export const boViec = (ten, gia) => sua(d => { d.thoiQuen = { ...d.thoiQuen, [ten]: ds(ten).filter(x => x !== gia) }; });
export const ghiThu = them => { const n = lay().thoiQuen?.thuLai ?? 0; if (n < 10) sua(d => { d.thoiQuen = { ...d.thoiQuen, thuLai: Math.min(10, n + them) }; }); };

export const NAM = ['nam-rom', 'moc-nhi', 'nam-so', 'truc-dao', 'cha']; // nấm và cây độc: không mời trẻ đi tìm
export const HUY = [
  { id: 'thu-lai', ten: 'Dám thử lại', cach: 'Thử chưa được mà vẫn làm cho tới khi xong, 10 lần', can: 10, co: () => lay().thoiQuen?.thuLai ?? 0 },
  { id: 'doan', ten: 'Nhà tiên đoán', cach: 'Đoán trước khi khám phá ở 5 trạm', can: 5, co: () => tram('doan') },
  { id: 'hoi', ten: 'Hay hỏi vì sao', cach: 'Mở mục "Vì sao nữa?" ở 5 trạm', can: 5, co: () => ds('hoi').length },
  { id: 'dao-sau', ten: 'Thợ đào sâu', cach: 'Cùng người lớn đọc "Đào sâu" ở 3 trạm', can: 3, co: () => ds('daoSau').length },
  { id: 'ra-vuon', ten: 'Mắt tinh ngoài vườn', cach: 'Làm 5 việc ngoài đời', can: 5, co: () => tram('ngoaiDoi') },
  { id: 'ban-cay', ten: 'Bạn của cây thật', cach: 'Làm 15 việc ngoài đời', can: 15, co: () => tram('ngoaiDoi') },
  { id: 'gap-cay', ten: 'Nhà thám hiểm', cach: 'Cùng người lớn tìm được 5 cây trong sổ tay ở ngoài đời', can: 5, co: () => ds('gap').filter(x => !NAM.includes(x)).length },
  { id: 'cham-cay', ten: 'Chăm cây 7 ngày', cach: 'Ghi lại 7 ngày có chăm cây, không cần liền nhau', can: 7, co: () => ds('cham').length },
  { id: 'on-lai', ten: 'Nhớ lâu', cach: 'Quay lại chơi 3 trạm đã xong', can: 3, co: () => ds('onLai').length },
  { id: 'xep-vuon', ten: 'Người xếp vườn', cach: 'Tự đặt chỗ cho 5 cây trong vườn', can: 5, co: () => ds('xepVuon').length },
];
export const datDuoc = h => h.co() >= h.can;
// Huy hiệu vừa đạt mà chưa khoe
export function huyMoi() {
  const moi = HUY.filter(h => datDuoc(h) && !daGhi('daKhoe', h.id));
  moi.forEach(h => ghiViec('daKhoe', h.id));
  return moi;
}

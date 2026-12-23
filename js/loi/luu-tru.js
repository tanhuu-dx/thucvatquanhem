// Lưu tiến độ trên máy người dùng (localStorage), có số phiên bản
const KHOA = 'cay-quanh-em';
const PHIEN_BAN = 1;
const macDinh = () => ({ v: PHIEN_BAN, muc: 'be', tieng: true, tram: {}, the: [], vuon: [], thoiQuen: {} });
const hopLe = d => d && d.v === PHIEN_BAN && typeof d.tram === 'object' && d.tram && Array.isArray(d.the) && Array.isArray(d.vuon);

let duLieu = macDinh();
try {
  const d = JSON.parse(localStorage.getItem(KHOA));
  if (hopLe(d)) duLieu = { ...macDinh(), ...d };
} catch { /* máy chặn lưu: chơi bình thường, không nhớ */ }

function ghi() { try { localStorage.setItem(KHOA, JSON.stringify(duLieu)); } catch { /* bỏ qua */ } }

export const lay = () => duLieu;
export function sua(ham) { ham(duLieu); ghi(); }
// Chơi lại từ đầu vẫn giữ mức tuổi và tiếng đã chọn
export function xoaHet() { const { muc, tieng, lop = 0 } = duLieu; duLieu = { ...macDinh(), muc, tieng, lop }; ghi(); }
export function xuatMa() {
  return btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(duLieu))));
}
export function nhapMa(ma) {
  try {
    const d = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(ma.trim()), c => c.charCodeAt(0))));
    if (!hopLe(d)) return false;
    duLieu = { ...macDinh(), ...d };
    ghi();
    return true;
  } catch { return false; }
}

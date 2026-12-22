export const itChuyenDong = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export function hienDan(khung) {
  if (itChuyenDong()) return;
  khung.classList.remove('hien'); void khung.offsetWidth; khung.classList.add('hien');
}

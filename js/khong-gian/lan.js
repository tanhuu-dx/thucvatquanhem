// Lặn từ cảnh này sang cảnh khác: một vòng tròn màu mở to che màn, đổi cảnh xong thì thu lại
import { itChuyenDong } from '../loi/hoat-canh.js';
let man = null, hen = 0;
const mo = () => { clearTimeout(hen); if (!man) return; const m = man; man = null; m.classList.add('mo'); setTimeout(() => m.remove(), 650); };
export const xongLan = mo;
export async function lan(mau, doi) {
  if (itChuyenDong()) return doi();
  man?.remove(); man = document.createElement('div'); man.className = 'lan3d'; man.setAttribute('aria-hidden', 'true'); man.style.setProperty('--lan', mau); document.body.append(man);
  await new Promise(r => setTimeout(r, 520)); doi(); hen = setTimeout(mo, 6000);
}

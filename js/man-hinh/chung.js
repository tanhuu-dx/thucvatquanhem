// Hàm dựng phần tử dùng chung cho các màn hình
import { doc, docDuoc } from '../loi/am-thanh.js';

export function tao(the, thuocTinh = {}, ...con) {
  const el = document.createElement(the);
  for (const [k, v] of Object.entries(thuocTinh)) {
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (v !== undefined && v !== false) el.setAttribute(k, v);
  }
  el.append(...con.flat().filter(c => c !== null && c !== undefined && c !== false));
  return el;
}

// Nút loa chỉ hiện khi máy có giọng tiếng Việt
export const nutLoa = cau => docDuoc() && tao('button', { class: 'nut', type: 'button', onclick: () => doc(cau) }, 'Nghe');

export const loiThoai = (anh, ten, cau) => tao('div', { class: 'loi-thoai' },
  tao('img', { src: `tranh/${anh}.svg`, alt: ten }),
  tao('div', { class: 'the' }, tao('p', {}, tao('strong', {}, `${ten}: `), cau), nutLoa(cau)));

const kho = {};
export async function taiJson(duong) {
  kho[duong] ??= fetch(duong).then(r => { if (!r.ok) throw new Error(duong); return r.json(); })
    .catch(e => { delete kho[duong]; throw e; });
  return kho[duong];
}

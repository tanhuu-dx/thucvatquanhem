// Sao: khám phá, chơi, làm việc ngoài đời. Không thưởng vì nhanh hay vì không sai.
import { lay, sua } from './luu-tru.js';
export const LOAI_SAO = ['khamPha', 'choi', 'ngoaiDoi'];
export const saoCuaTram = id => LOAI_SAO.filter(l => lay().tram[id]?.[l]).length;
export function ghiSao(id, loai) {
  if (!LOAI_SAO.includes(loai)) return;
  sua(d => { d.tram[id] = { ...d.tram[id], [loai]: true }; });
}
// Phần của vùng đã được trả lại màu, từ 0 đến 1
export const tiLeMau = vung => vung.tram.filter(t => lay().tram[t.id]?.khamPha).length / vung.tram.length;

// Quà cuối trạm: thẻ cây vào sổ tay, cây mọc trong vườn (mỗi trạm một cây)
export function trao(id, qua) {
  sua(d => {
    for (const t of qua.theCay ?? []) if (!d.the.includes(t)) d.the.push(t);
    if (qua.cayVuon && !d.vuon.some(c => c.tram === id)) {
      const n = d.vuon.length;
      d.vuon.push({ tram: id, cay: qua.cayVuon, x: 12 + (n * 37) % 78, y: 58 + (n * 17) % 34 });
    }
  });
}
export const ghiDoan = (id, chon) => sua(d => { d.tram[id] = { ...d.tram[id], doan: chon }; });

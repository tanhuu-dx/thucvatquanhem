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

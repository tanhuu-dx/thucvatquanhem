// Sao: khám phá, chơi, làm việc ngoài đời. Không thưởng vì nhanh hay vì không sai.
import { lay, sua } from './luu-tru.js';
import { ghiViec } from './huy-hieu.js';
export const LOAI_SAO = ['khamPha', 'choi', 'ngoaiDoi'];
export const saoCuaTram = id => LOAI_SAO.filter(l => lay().tram[id]?.[l]).length;
export function ghiSao(id, loai) {
  if (!LOAI_SAO.includes(loai)) return;
  if (loai === 'khamPha' && lay().tram[id]?.khamPha && lay().tram[id]?.choi) ghiViec('onLai', id);
  sua(d => { d.tram[id] = { ...d.tram[id], [loai]: true }; });
}
// Trạm theo bài trên lớp. Trạm mở rộng thì bé thích mới học, không cần xong để vùng có màu hay nhận giấy khen
export const theoBai = vung => vung.tram.filter(t => !t.moRong);
// Phần của vùng đã được trả lại màu, từ 0 đến 1
export const tiLeMau = vung => theoBai(vung).filter(t => lay().tram[t.id]?.khamPha).length / theoBai(vung).length;

// Quà cuối trạm: thẻ cây vào sổ tay, cây mọc trong vườn (mỗi trạm một cây)
export function trao(id, qua) {
  sua(d => {
    for (const t of qua.theCay ?? []) if (!d.the.includes(t)) d.the.push(t);
    if (qua.cayVuon && !d.vuon.some(c => c.tram === id)) {
      const n = d.vuon.length, o = (n * 13) % 35, hang = Math.floor(o / 7), xen = n >= 35; // 35 chỗ, 5 hàng so le; đầy rồi thì trồng xen giữa các hàng
      d.vuon.push({ tram: id, cay: qua.cayVuon, x: 8 + (o % 7) * 13 + (hang % 2) * 6 - (xen ? 3 : 0), y: 60 + hang * 9 - (xen ? 4.5 : 0) });
    }
  });
}
// Vùng xong khi mọi trạm theo bài đã khám phá và chơi
export const xongVung = v => theoBai(v).every(t => t.sanSang && lay().tram[t.id]?.khamPha && lay().tram[t.id]?.choi);
export const ghiDoan = (id, chon) => sua(d => { d.tram[id] = { ...d.tram[id], doan: chon }; });

// Chặng 0: mới có màn chờ. Bảy nhịp của trạm làm ở Chặng 1.
import { tao, loiThoai } from './chung.js';
import { taiBanDo, banDo } from './ban-do.js';

export async function manTram(id) {
  const { vung } = await taiBanDo();
  const v = vung.find(x => x.tram.some(t => t.id === id));
  if (!v) return banDo();
  const t = v.tram.find(x => x.id === id);
  return tao('div', {},
    tao('h1', {}, t.ten),
    tao('img', { class: 'dom', src: 'tranh/dom.svg', alt: 'Đốm' }),
    loiThoai('ong', 'Ông', 'Góc này ông còn đang dọn. Cháu quay lại sau nhé.'),
    tao('p', {}, tao('a', { class: 'nut chinh', href: `#/vung/${v.id}` }, `Về ${v.ten}`)));
}

// Tuyến Huế xanh: bốn điểm quanh Huế, mỗi điểm một tranh, điều đáng biết, câu đoán, trạm và thẻ cây liên quan. Không định vị, không gửi gì ra ngoài.
import { tao, taiJson, loiThoai, nutLoa } from './chung.js';
import { taiBanDo } from './ban-do.js';
import { keng, vui } from '../loi/am-thanh.js';
import { lay, sua } from '../loi/luu-tru.js';

export async function manHue(id) {
  const h = await taiJson('noi-dung/hue.json'), k = h.diem.findIndex(d => d.id === id), da = lay().hue ?? [];
  if (k < 0) return tao('div', {}, tao('h1', {}, h.ten), loiThoai('ong', 'Ông', h.loi),
    tao('ol', { class: 'ds-hue' }, h.diem.map((d, i) => tao('li', {}, tao('a', { class: 'the moi-nho', href: `#/hue/${d.id}` }, tao('img', { src: d.tranh, alt: '', width: 1280, height: 720 }), tao('div', {}, tao('h2', {}, `${i + 1}. ${d.ten}`), tao('p', {}, d.phu), da.includes(d.id) && tao('span', { class: 'nhan' }, '★ Đã ghé')))))),
    tao('p', { class: 'phu giua' }, 'Tranh vẽ để hình dung, không phải bản đồ chỉ đường.'), tao('p', { class: 'giua' }, tao('a', { class: 'nut', href: '#/' }, 'Về bản đồ')));
  const d = h.diem[k], sau = h.diem[k + 1], { vung } = await taiBanDo(), tram = vung.flatMap(v => v.tram).filter(t => d.tram.includes(t.id));
  const cay = await Promise.all(d.cay.map(c => taiJson(`noi-dung/cay/${c}.json`)));
  // Đảo chỗ các ý theo tên điểm để đáp án không luôn nằm đầu
  const chon = d.doan.chon.map((c, i) => ({ c, dung: i === d.doan.dung })), lech = (k + 1) % 3; chon.push(...chon.splice(0, lech));
  const giai = tao('p', { role: 'status' }), nut = chon.map(x => tao('button', { class: 'nut', type: 'button', onclick: e => {
    nut.forEach(b => b.setAttribute('aria-pressed', 'false')); e.currentTarget.setAttribute('aria-pressed', 'true');
    giai.textContent = x.dung ? `Đúng rồi! ${d.doan.giai}` : 'Ý này chưa phải. Em xem lại tranh rồi thử ý khác nhé.'; if (x.dung) { vui(); sua(s => { s.hue = [...new Set([...(s.hue ?? []), d.id])]; }); } else keng(300, 0.15);
  } }, x.c));
  return tao('div', {}, tao('h1', {}, d.ten), tao('img', { class: 'canh canh-lon', src: d.tranh, alt: d.moTa, width: 1280, height: 720 }), loiThoai('ong', 'Ông', d.loi),
    d.anToan && tao('p', { class: 'the nhac-an-toan' }, tao('strong', {}, 'Nhớ nhé: '), d.anToan),
    tao('section', { class: 'the' }, tao('h2', {}, 'Điều đáng biết'), tao('ul', {}, d.biet.map(b => tao('li', {}, b))), nutLoa(d.biet.join(' '))),
    tao('section', { class: 'the' }, tao('h2', {}, d.doan.hoi), tao('div', { class: 'hang' }, nut), giai),
    tao('section', { class: 'the' }, tao('h2', {}, 'Cây ở đây'), tao('ul', { class: 'hang ds-cay-nho' }, cay.map(c => tao('li', {}, tao('a', { class: 'nut', href: `#/cay/${c.id}` }, tao('img', { src: `tranh/cay/${c.id}-vuon.webp`, alt: '' }), c.ten))))),
    tao('section', { class: 'the' }, tao('h2', {}, 'Việc ngoài đời'), tao('p', {}, d.ngoaiDoi)),
    tao('section', { class: 'the' }, tao('h2', {}, 'Trạm nên ghé'), tao('div', { class: 'hang' }, tram.map(t => tao('a', { class: 'nut', href: `#/tram/${t.id}` }, t.ten)))),
    tao('details', { class: 'the ngan' }, tao('summary', {}, 'Nguồn cho thầy cô, cha mẹ'), tao('ul', { class: 'phu' }, d.nguon.map(n => tao('li', {}, tao('a', { href: n.url, target: '_blank', rel: 'noopener' }, n.ten))))),
    tao('p', { class: 'hang giua' }, sau && tao('a', { class: 'nut chinh', href: `#/hue/${sau.id}` }, `Đi tiếp: ${sau.ten}`), tao('a', { class: 'nut', href: '#/hue' }, 'Cả tuyến Huế'), tao('a', { class: 'nut', href: '#/' }, 'Về bản đồ')));
}

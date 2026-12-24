// Trò "Thật hay đùa?": Đốm kể một chuyện lạ, em đoán thật hay đùa rồi xem lời giải. Không tính giờ, không xếp hạng.
import { tao, taiJson, bongThoai, doiAnh, taiTruoc } from './chung.js';
import { ngo, vui } from '../loi/am-thanh.js';

// Mỗi ngày một câu, cả lớp mở ra thấy cùng một câu
export const cauHomNay = (n, d = new Date()) => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5) % n;

export async function manThatDua(so) {
  const d = await taiJson('noi-dung/that-dua.json'), n = d.cau.length; let i = Number.isInteger(+so) && +so >= 1 && +so <= n ? so - 1 : 0, xem = 0;
  const dom = bongThoai('dom', 'Đốm', ''), anh = tao('img', { class: 'anh-chuyen', alt: '' }), cho = tao('div', { class: 'hang giua' }), cau = tao('p', { class: 'cau-chuyen' }), dem = tao('p', { class: 'phu giua' });
  function ve(moDau) {
    const c = d.cau[i]; doiAnh(anh, c.anh); taiTruoc([d.cau[(i + 1) % n].anh]); cau.textContent = `“${c.cau}”`; dem.textContent = `Chuyện ${i + 1} trong ${n}`; dom.noi(moDau);
    cho.replaceChildren(...[['Thật', true], ['Đùa', false]].map(([chu, y]) => tao('button', { class: `nut to nut-${y ? 'that' : 'dua'}`, type: 'button', onclick: () => {
      const trung = y === c.that; trung ? vui() : ngo(); xem++;
      dom.noi(`${c.that ? 'Chuyện này thật đấy!' : 'Chuyện đùa thôi!'} ${c.giai}`);
      dem.textContent = trung ? 'Em đoán trúng rồi!' : 'Bất ngờ chưa! Kể cho bạn em nghe đi.';
      const tiep = tao('button', { class: 'nut chinh to', type: 'button', onclick: () => { i = (i + 1) % n; ve('Còn chuyện này thì sao?'); } }, 'Chuyện khác');
      cho.replaceChildren(...(xem < n ? [tiep] : [tao('strong', {}, `Em đã gỡ hết ${n} chuyện!`)]), tao('a', { class: 'nut to', href: '#/' }, 'Về bản đồ')); cho.firstChild.focus?.({ preventScroll: true });
    } }, chu)));
  }
  ve(d.loi);
  return tao('div', { class: 'man-that-dua' }, tao('h1', {}, d.ten), dom.el, tao('div', { class: 'the giua khung-chuyen' }, anh, cau), cho, dem,
    tao('details', { class: 'the ngan' }, tao('summary', {}, 'Nguồn cho thầy cô, cha mẹ'), tao('ul', { class: 'phu' }, d.cau.map(c => tao('li', {}, `${c.cau} `, ...c.nguon.flatMap(x => [tao('a', { href: x.url, target: '_blank', rel: 'noopener' }, x.ten), ' '])))) ));
}

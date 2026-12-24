// Thí nghiệm ở nhà: đoán, chuẩn bị đồ, làm từng bước, rồi mới cho thời gian trôi để xem kết quả.
import { tao, taiJson, bongThoai, loiThoai, theoMuc, doiAnh, taiTruoc } from './chung.js';
import { taiBanDo } from './ban-do.js';
import { keng, vui } from '../loi/am-thanh.js';
import { lay, sua } from '../loi/luu-tru.js';

export async function manThiNghiem(id) {
  const d = await taiJson('noi-dung/thi-nghiem.json'), k = d.bai.findIndex(b => b.id === id), da = lay().thiNghiem ?? [];
  if (k < 0) return tao('div', {}, tao('h1', {}, d.ten), loiThoai('ong', 'Ông', d.loi),
    tao('ul', { class: 'ds-hue ds-tn' }, d.bai.map(b => tao('li', {}, tao('a', { class: 'the moi-nho', href: `#/thi-nghiem/${b.id}` }, tao('img', { src: b.moc.at(-1).anh, alt: '', loading: 'lazy' }), tao('div', {}, tao('h2', {}, b.ten), tao('p', {}, `${b.lau} · ${b.de}`), da.includes(b.id) && tao('span', { class: 'nhan' }, '★ Em đã làm')))))),
    tao('p', { class: 'giua' }, tao('a', { class: 'nut', href: '#/' }, 'Về bản đồ')));
  const b = d.bai[k], sau = d.bai[(k + 1) % d.bai.length], { vung } = await taiBanDo(), tram = vung.flatMap(v => v.tram).find(t => t.id === b.tram);
  const dom = bongThoai('dom', 'Đốm', b.hoi), anh = tao('img', { src: b.moc[0].anh, alt: b.moc[0].noi }), khi = tao('p', { class: 'giua khi-tn' }, b.moc[0].khi), cho = tao('div', { class: 'hang giua' }), ong = tao('div');
  taiTruoc(b.moc.map(x => x.anh));
  let doan = -1, m = 0;
  const nut = (chu, lam, lop = 'to') => tao('button', { class: `nut ${lop}`, type: 'button', onclick: lam }, chu);
  const chonDoan = () => cho.replaceChildren(...b.chon.map((c, i) => nut(c, () => { doan = i; keng(560, 0.12); dom.noi(`Bạn đoán: ${c.toLowerCase()}. Giờ mình làm thật để kiểm tra nhé!`); choXem(); })));
  function choXem() {
    cho.replaceChildren(tao('a', { class: 'nut chinh to', href: `#/thi-nghiem/${b.id}`, onclick: e => { e.preventDefault(); const l = document.getElementById('cach-lam'); l.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); l.focus({ preventScroll: true }); } }, 'Xem cách làm'), nut('Xem trước kết quả', troi));
  }
  function troi() {
    m++; const x = b.moc[m]; keng(480 + m * 90, 0.15); doiAnh(anh, x.anh); anh.alt = x.noi; khi.textContent = x.khi; dom.noi(x.noi);
    if (m + 1 < b.moc.length) { cho.replaceChildren(nut('Xem tiếp', troi, 'chinh to')); return; }
    cho.replaceChildren(nut('Vì sao thế?', () => { vui(); dom.noi(doan === b.dung ? 'Bạn đoán trúng! Nghe ông kể nhé.' : `Kết quả là: ${b.chon[b.dung].toLowerCase()}. Bất ngờ chưa! Nghe ông kể nhé.`); ong.replaceChildren(loiThoai('ong', 'Ông', theoMuc(b.viSao))); cho.replaceChildren(nut('Xem lại từ đầu', () => { m = 0; doiAnh(anh, b.moc[0].anh); anh.alt = b.moc[0].noi; khi.textContent = b.moc[0].khi; dom.noi(b.hoi); ong.replaceChildren(); chonDoan(); })); }, 'chinh to'));
  }
  chonDoan();
  const xong = nut(da.includes(b.id) ? '★ Em đã làm rồi' : 'Em đã làm xong', () => { sua(s => { s.thiNghiem = [...new Set([...(s.thiNghiem ?? []), b.id])]; }); vui(); xong.textContent = '★ Em đã làm rồi'; });
  return tao('div', { class: 'man-tn' }, tao('h1', {}, b.ten), dom.el,
    tao('div', { class: 'the giua khung-chuyen' }, anh, khi), cho, ong,
    tao('section', { class: 'the', id: 'cach-lam', tabindex: '-1' }, tao('h2', {}, 'Em cần có'), tao('ul', { class: 'do-can' }, b.can.map(x => tao('li', {}, x))), tao('p', { class: 'phu' }, `Mất ${b.lau[0].toLowerCase()}${b.lau.slice(1)}. ${b.de}.`)),
    tao('section', { class: 'the' }, tao('h2', {}, 'Cách làm'), tao('ol', { class: 'cac-buoc' }, b.buoc.map(x => tao('li', {}, x)))),
    tao('p', { class: 'the nhac-an-toan' }, tao('strong', {}, 'Nhớ nhé: '), b.anToan), tao('p', { class: 'giua' }, d.nhac),
    tao('p', { class: 'hang giua' }, xong, tram && tao('a', { class: 'nut', href: `#/tram/${tram.id}` }, `Trạm: ${tram.ten}`)),
    tao('details', { class: 'the ngan' }, tao('summary', {}, 'Nguồn cho thầy cô, cha mẹ'), tao('ul', { class: 'phu' }, b.nguon.map(n => tao('li', {}, tao('a', { href: n.url, target: '_blank', rel: 'noopener' }, n.ten))))),
    tao('p', { class: 'hang giua' }, tao('a', { class: 'nut chinh', href: `#/thi-nghiem/${sau.id}` }, `Thí nghiệm khác: ${sau.ten}`), tao('a', { class: 'nut', href: '#/thi-nghiem' }, 'Tất cả thí nghiệm')));
}

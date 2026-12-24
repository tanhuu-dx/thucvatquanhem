// Khung chung cho các hoạt động mở rộng (đợt 5): lời dẫn, câu việc cần làm, cảnh SVG, thanh kéo, cụm nút.
import { tao, bongThoai, veCanh } from '../man-hinh/chung.js';
import { keng, ngo } from '../loi/am-thanh.js';

const TEN = { mam: 'Mầm', dom: 'Đốm', ong: 'Ông' };
export function lam(khung, { ai = 'mam', moDau, dau = '' }) {
  const thoai = bongThoai(ai, TEN[ai], moDau), viec = tao('p', { class: 'giua don-hang' }, dau);
  const san = tao('div', { class: 'nha-bep' }), cho = tao('div', { class: 'cho-keo' }), tum = tao('div', { class: 'tum' });
  khung.append(thoai.el, viec, san, cho, tum);
  return {
    noi: thoai.noi, san, cho, tum,
    viec(t) { viec.textContent = t; },
    ve(nhan, trong) { san.innerHTML = `<svg viewBox="0 0 640 340" role="img" aria-label="${nhan}">${trong}</svg>`; },
    bay(...ds) { tum.replaceChildren(...ds.flat().filter(Boolean)); veCanh(khung); },
    keo(...ds) { cho.replaceChildren(...ds.filter(Boolean)); },
  };
}

export const nut = (chu, khi, lop = 'to') => tao('button', { class: `nut ${lop}`, type: 'button', onclick: khi }, chu);
export const nutChinh = (chu, khi) => nut(chu, khi, 'chinh to');
// Nhóm nút chọn một: khi(món, nút)
export function nhomChon(ds, khi, dang = -1) {
  const cac = ds.map((m, i) => tao('button', { class: 'nut to', type: 'button', 'aria-pressed': String(i === dang), onclick: () => {
    cac.forEach((b, j) => b.setAttribute('aria-pressed', String(j === i))); khi(m, i);
  } }, m.chu ?? m.ten));
  return cac;
}
export function thanhKeo(nhan, { min = 0, max, buoc = 1, value = min, chu, khi }) {
  const so = tao('strong', {}, chu(value)), o = tao('input', { type: 'range', min, max, step: buoc, value, 'aria-label': nhan, 'aria-valuetext': chu(value), oninput: () => {
    so.textContent = chu(+o.value); o.setAttribute('aria-valuetext', chu(+o.value)); khi(+o.value);
  } });
  return Object.assign(tao('label', { class: 'thanh-keo' }, so, o), { o });
}
// Hỏi một câu: h = { cau, chon: [{ chu, kq, tot, anh? }] }. Trả lời lệch thì nghe gợi ý rồi chọn tiếp.
export function hoi(k, h, roi) {
  k.noi(h.cau); k.viec(h.viec ?? 'Em nghĩ sao?'); k.keo();
  k.bay(h.chon.map(x => nut(x.anh ? [tao('img', { src: `tranh/${x.anh}`, alt: '' }), x.chu] : x.chu, e => {
    k.noi(x.kq);
    if (!x.tot) { ngo(); e.currentTarget.classList.add('da-thu'); return; }
    keng(740, 0.25); k.bay(); roi();
  }, x.anh ? 'to co-anh' : 'to')));
}
// Chạy một đoạn chuyển động n nhịp; người chọn giảm chuyển động thì tới thẳng kết quả
export function chay(k, n, nhip, buoc, roi) {
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) { buoc(1); roi?.(); return; }
  let i = 0;
  const di = () => { if (!k.san.isConnected) return; i++; buoc(i / n); if (i < n) setTimeout(di, nhip); else roi?.(); };
  di();
}

// Mảnh hình. Cây đứng trên mặt đất y, cao tính cả ảnh
export const cay = (id, x, y, cao, them = '') => `<image href="tranh/cay/${id}-vuon.webp" x="${x - cao * 0.8}" y="${y - cao}" width="${cao * 1.6}" height="${cao}" preserveAspectRatio="xMidYMax meet" ${them}/>`;
export const nguoi = (id, x, y, cao) => `<image href="tranh/${id}.webp" x="${x - cao * 0.6}" y="${y - cao}" width="${cao * 1.2}" height="${cao}" preserveAspectRatio="xMidYMax meet"/>`;
export const nen = (troi = '#bfe6f7', dat = '#8cc06a', y = 280) => `<rect width="640" height="340" fill="${troi}"/><rect y="${y}" width="640" height="${340 - y}" fill="${dat}"/>`;
export const nhan = (x, y, chu, c = 22, mau = '#fffdf7') => { const w = chu.length * c * 0.56 + 24, X = Math.min(636 - w, Math.max(4, x - w / 2)); return `<rect x="${X}" y="${y - c * 0.95}" width="${w}" height="${c * 1.45}" rx="${c * 0.72}" fill="${mau}" data-phang=""/><text x="${X + w / 2}" y="${y + c * 0.1}" text-anchor="middle" font-size="${c}" font-weight="700" fill="#2f2a20">${chu}</text>`; };
export const mua = (n = 26, x0 = 0, x1 = 640, y1 = 250) => Array.from({ length: n }, (_, i) => `<path class="hat-mua" style="animation-delay:${(i * 0.17) % 0.9}s" d="M${x0 + (i * 97) % (x1 - x0)} ${10 + (i * 53) % (y1 - 30)}l-5 18" stroke="#4f86a8" stroke-width="3.5" stroke-linecap="round"/>`).join('');
export const hinh = (id, x, y, rong, them = '') => `<image href="tranh/mon/${id}.webp" x="${x - rong / 2}" y="${y - rong / 2}" width="${rong}" height="${rong}" ${them}/>`;

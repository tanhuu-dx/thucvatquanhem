// Chuyến thám hiểm: câu chuyện nhiều chặng đi qua các cảnh 3D. Mỗi chặng một việc: tìm, chỉnh, bấm hoặc đoán.
import { tao, nutLoa } from './chung.js';
import { ghiViec, daGhi } from '../loi/huy-hieu.js';
import { keng, vui, ngo } from '../loi/am-thanh.js';
import { itChuyenDong } from '../loi/hoat-canh.js';
import { lan } from '../khong-gian/lan.js';

const AI = { mam: ['Mầm', 'mam'], dom: ['Đốm', 'dom'], ong: ['Ông', 'ong'] };
export const daXong = id => daGhi('thamHiem', id);
const nut = (chu, lam, o = {}) => tao('button', { class: 'nut', type: 'button', onclick: lam, ...o }, chu);
const thoai = (ai, cau) => tao('div', { class: `thoai3d noi-${ai}` }, tao('img', { src: `tranh/${AI[ai][1]}.webp`, alt: '', width: 64, height: 64 }), tao('p', {}, tao('strong', {}, `${AI[ai][0]}: `), cau));

export async function manChuyen(ch, th, moCanh) {
  const vo = tao('div', { class: 'chuyen3d' }), the = tao('section', { class: 'the-chang', 'aria-live': 'polite' });
  let i = -1, kenh = null, canhNay = '', hen = 0, xong = false, muon = [];
  const cham = () => tao('ol', { class: 'cham-chang', 'aria-label': `Chặng ${Math.max(1, i + 1)} trên ${ch.buoc.length}` }, ch.buoc.map((_, k) => tao('li', { class: k < i || (k === i && xong) ? 'qua' : k === i ? 'dang' : '' })));
  const dau = () => tao('div', { class: 'dau-chang' }, tao('h1', {}, ch.ten), cham());
  // Trả các nút điều khiển đang mượn về chỗ cũ trước khi vẽ lại thẻ
  const tra = () => { const n = kenh?.noiThu?.(); muon.forEach(x => n?.append(x)); muon = []; };
  const veThe = (...x) => { tra(); the.replaceChildren(dau(), ...x.filter(Boolean)); the.classList.remove('nay'); void the.offsetWidth; the.classList.add('nay'); vo.querySelector('.bang3d')?.scrollTo?.({ top: 0 }); };

  async function sangCanh(c, s) {
    canhNay = c; const cu = kenh; kenh = { the, s, xay, san: () => { if (i >= 0 && !xong) kenh.dom(null); } }; const k = kenh, moi = await moCanh(c, kenh);
    if (kenh !== k || (cu && !vo.isConnected)) { k.don(); return false; } cu?.don(); vo.replaceChildren(moi); vo.classList.toggle('dang-di', i >= 0); return true;
  }
  async function toi(k) {
    clearTimeout(hen); tra(); xong = false; const b = ch.buoc[k];
    if (b.canh !== canhNay) { await new Promise(r => lan('#123f36', async () => { await sangCanh(b.canh, b.s); r(); })); if (!vo.isConnected) return; }
    else { kenh.veDau(); for (const q in b.s) kenh.dat(q, b.s[q]); }
    i = k; veBuoc(b); the.querySelector('.viec3d').focus({ preventScroll: true }); vo.classList.add('dang-di'); if (innerWidth < 861) scrollTo({ top: 0 });
  }
  let nhac;
  function veBuoc(b) {
    clearTimeout(hen); nhac = tao('p', { class: 'nhac3d' }); const can = b.can;
    const viec = tao('p', { class: 'viec3d', tabindex: -1 }, b.viec), nghe = nutLoa(`${b.noi} ${b.viec}`, b.ai);
    if (can.doan) {
      const ds = can.doan.map((c, j) => nut(c, e => { if (xong) return; if (j === can.dung) { e.currentTarget.classList.add('dung'); dat(b); } else { e.currentTarget.classList.add('chua'); ngo(); nhac.textContent = `Chưa phải. ${b.goiY}`; } }, { class: 'nut doan-to' }));
      if (Math.random() < 0.5) ds.reverse(); return veThe(thoai(b.ai, b.noi), viec, tao('div', { class: 'chon-doan' }, ds), nhac, nghe);
    }
    const giup = nut('Gợi ý', () => { nhac.textContent = b.goiY; if (can.cham) kenh.dom(can.cham); keng(700, 0.2); });
    veThe(thoai(b.ai, b.noi), viec, nhac, tao('div', { class: 'hang' }, giup, nghe));
    if (!can.cham) { muon = kenh.hien([...Object.keys(can.khi ?? {}), can.dat ?? can.lam]).filter(Boolean); viec.after(...muon); }
  }
  // Mọi việc bé làm trên cảnh đều chạy qua đây
  function xay(e) {
    if (i < 0 || xong || !ch.buoc[i]) return; const b = ch.buoc[i], c = b.can;
    if (c.cham && e.cham) { if (e.cham === c.cham) dat(b); else if (nhac) nhac.textContent = `Đây là ${e.ten}. Đọc thử rồi tìm tiếp nhé.`; }
    if (c.dat && e.dat === c.dat) { clearTimeout(hen); const dung = () => Object.entries(c.khi ?? {}).every(([k, v]) => e.s[k] === v) && e.s[c.dat] >= c.tu - 1e-6 && e.s[c.dat] <= c.den + 1e-6; if (dung()) hen = setTimeout(() => { if (!xong && ch.buoc[i] === b && dung()) dat(b); }, 450); }
    if (c.lam && e.lam === c.lam) { if (Object.entries(c.khi ?? {}).every(([k, v]) => e.s[k] === v)) { clearTimeout(hen); hen = setTimeout(() => { if (!xong && ch.buoc[i] === b) dat(b); }, 900); } else nhac.textContent = b.goiY; }
  }
  function dat(b) {
    xong = true; vui(); kenh.dom(b.can.cham ?? null); const cuoi = i === ch.buoc.length - 1;
    veThe(tao('p', { class: 'duoc3d' }, b.xong), tao('div', { class: 'hang' }, nut(cuoi ? 'Về đích' : 'Đi tiếp', () => (cuoi ? ket() : toi(i + 1)), { class: 'nut chinh to' }), nutLoa(b.xong, b.ai)));
    if (!b.can.cham && !b.can.doan) { muon = kenh.hien([...Object.keys(b.can.khi ?? {}), b.can.dat ?? b.can.lam]).filter(Boolean); the.append(...muon); }
    the.querySelector('.nut.chinh').focus({ preventScroll: true });
  }
  function ket() {
    ghiViec('thamHiem', ch.id); vui(); const ke = th.chuyen[(th.chuyen.indexOf(ch) + 1) % th.chuyen.length];
    veThe(tao('div', { class: 'con-dau', role: 'img', 'aria-label': 'Con dấu hoàn thành chuyến đi' }, tao('img', { src: `tranh/kham-pha/${ch.anh}.webp`, alt: '' }), tao('span', {}, 'Đã thám hiểm')),
      tao('p', { class: 'duoc3d' }, ch.ket), tao('div', { class: 'the ve-nha' }, tao('h2', {}, 'Thử ngoài đời'), tao('p', {}, ch.nha)),
      tao('div', { class: 'hang' }, tao('a', { class: 'nut chinh', href: `#/kham-pha/chuyen-${ke.id}` }, `Chuyến sau: ${ke.ten}`), tao('a', { class: 'nut', href: `#/kham-pha/${canhNay}` }, 'Chơi tự do ở đây'), tao('a', { class: 'nut', href: '#/kham-pha' }, 'Các chuyến khác')));
    if (!itChuyenDong()) { const g = tao('div', { class: 'phao3d', 'aria-hidden': 'true' }); for (let k = 0; k < 60; k++) { const m = tao('i'); m.style.cssText = `left:${Math.random() * 100}%;background:${['#ffcf3f', '#ff7f6e', '#7ed957', '#5fb8ff', '#c77dff'][k % 5]};animation-delay:${(Math.random() * 0.9).toFixed(2)}s;--x:${(Math.random() * 160 - 80) | 0}px;--q:${(Math.random() * 900) | 0}deg`; g.append(m); } vo.append(g); setTimeout(() => g.remove(), 4500); }
  }
  await sangCanh(ch.buoc[0].canh, ch.buoc[0].s);
  the.append(tao('div', { class: 'dau-chang' }, tao('h1', {}, ch.ten), cham()), thoai('mam', ch.mo), tao('div', { class: 'hang' }, nut('Lên đường!', () => { keng(520, 0.3); toi(0); }, { class: 'nut chinh to' }), nutLoa(ch.mo, 'mam')));
  return vo;
}

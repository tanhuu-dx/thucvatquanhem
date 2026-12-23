// Dùng trên lớp: trình chiếu một trạm (#/chieu/<trạm>) và bài học 10 phút (#/bai-10/<trạm>). Không ghi sao hay tiến độ.
import { tao, taiJson } from './chung.js';
import { taiBanDo } from './ban-do.js';
import { toKhoi } from '../loi/to-khoi.js';

const TEN = { ong: 'Ông', mam: 'Mầm', dom: 'Đốm' };
const timTram = async id => { const { vung } = await taiBanDo(), v = vung.find(x => x.tram.some(t => t.id === id && t.sanSang)); return v ? { vung, v, t: await taiJson(`noi-dung/tram/${id}.json`), theo: o => (o && typeof o === 'object' && !Array.isArray(o)) ? (v.lop < 3 ? o.be : o.lon) ?? o.be ?? o.lon : o } : { vung }; };

async function chonTram(vung, ten, loi, duong) {
  return tao('div', {}, tao('h1', {}, ten), tao('p', {}, loi), vung.map(v => tao('details', { class: 'the ngan' }, tao('summary', {}, `Lớp ${v.lop}: ${v.ten}`), tao('ul', { class: 'ds-tram' }, v.tram.filter(t => t.sanSang).map(t => tao('li', {}, tao('a', { class: 'the tram', href: `#/${duong}/${t.id}` }, tao('span', { class: 'so' }, t.id.replace('-', '.')), tao('span', { class: 'noi' }, tao('strong', {}, t.ten), t.moRong && tao('span', { class: 'phu' }, ' Mở rộng')))))))),
    tao('p', { class: 'giua' }, tao('a', { class: 'nut', href: '#/goc-thay-co' }, 'Góc thầy cô')));
}

export async function manChieu(id) {
  const { vung, v, t, theo } = await timTram(id);
  if (!t) return chonTram(vung, 'Trình chiếu', 'Chọn trạm để chiếu lên màn hình lớn. Chuyển trang bằng nút hoặc phím mũi tên.', 'chieu');
  const phieu = tao('div', { class: 'san-chieu', tabindex: '-1' }), so = tao('span', { class: 'phu', role: 'status' }); let i = 0, luot = 0;
  const dem = t.doan.luaChon.map(() => 0); // số bạn giơ tay cho từng ý, chỉ nhớ trong lúc chiếu
  const TRANG = [
    () => [tao('img', { class: 'nen-chieu', src: `tranh/canh/${t.toMo.canh}.webp`, alt: t.toMo.moTa }), tao('div', { class: 'tua-chieu' }, tao('span', { class: 'nhan' }, `Lớp ${v.lop}`), tao('h1', {}, t.ten))],
    () => [tao('h2', {}, 'Nhìn xem, có gì lạ?'), tao('div', { class: 'hai-ben' }, tao('img', { src: `tranh/canh/${t.toMo.canh}.webp`, alt: t.toMo.moTa }), tao('div', {}, t.toMo.loi.map(l => tao('p', { class: 'cau-lon' }, tao('strong', {}, `${TEN[l.ai]}: `), theo(l.cau)))))],
    () => [tao('h2', {}, t.doan.cauHoi), tao('p', { class: 'phu' }, 'Ai chọn ý nào thì giơ tay. Bấm vào ý để đếm.'), tao('div', { class: 'y-chieu' }, t.doan.luaChon.map((c, k) => { const s = tao('span', { class: 'so' }, String(dem[k])); return tao('button', { class: 'the', type: 'button', onclick: () => { s.textContent = String(++dem[k]); } }, tao('img', { src: `tranh/doan/${id}-${k}.webp`, alt: '', width: 360, height: 270 }), tao('span', {}, `${'ABC'[k] ?? k + 1}. ${c}`), s); })), tao('p', {}, tao('button', { class: 'nut', type: 'button', onclick: () => { dem.fill(0); di(0); } }, 'Đếm lại'))],
    async () => { const cho = tao('div', { class: 'kham-pha' }); toKhoi(cho); const { default: chay } = await import(`../kham-pha/${t.khamPha.module}.js`); await chay(cho, { thamSo: t.khamPha.thamSo, xong() {} }); return [tao('h2', {}, 'Cùng khám phá'), tao('p', { class: 'phu' }, 'Mời một bạn lên làm, cả lớp nhắc bạn.'), cho]; },
    () => [tao('h2', {}, 'À, ra là thế!'), theo(t.voLe).map(c => tao('p', { class: 'cau-lon' }, c)), tao('details', { class: 'the ngan' }, tao('summary', {}, 'Nhìn lại lúc đoán'), t.doan.luaChon.map((c, k) => tao('p', {}, tao('strong', {}, `${'ABC'[k] ?? k + 1}. ${c}: `), t.doan.nhinLai[k])))],
    () => [tao('h2', {}, 'Cả lớp cùng bàn'), t.viSaoNua.slice(0, 3).map(q => tao('details', { class: 'the ngan' }, tao('summary', {}, q.hoi), tao('p', { class: 'cau-lon' }, q.dap)))],
    () => [tao('h2', {}, 'Ra ngoài đời'), tao('p', { class: 'cau-lon' }, theo(t.ngoaiDoi.viec)), tao('p', { class: 'the nhac-an-toan' }, tao('strong', {}, 'Nhớ nhé: '), t.ngoaiDoi.anToan)],
  ];
  const truoc = tao('button', { class: 'nut', type: 'button', onclick: () => di(-1) }, 'Trước'), sau = tao('button', { class: 'nut chinh', type: 'button', onclick: () => di(1) }, 'Tiếp');
  async function di(b) { const l = ++luot, k = Math.min(TRANG.length - 1, Math.max(0, i + b)), noi = await TRANG[k](); if (l !== luot) return; i = k; phieu.replaceChildren(...noi.flat(2).filter(Boolean)); so.textContent = `${i + 1}/${TRANG.length}`; truoc.disabled = !i; sau.disabled = i === TRANG.length - 1; phieu.scrollTop = 0; }
  await di(0);
  const man = tao('div', { class: 'man-chieu' }, phieu, tao('div', { class: 'thanh-chieu' }, tao('a', { class: 'nut', href: '#/goc-thay-co' }, 'Thoát'), truoc, so, sau, document.fullscreenEnabled && tao('button', { class: 'nut', type: 'button', onclick: () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {}) }, 'Toàn màn hình')));
  const phim = e => { if (!man.isConnected) return removeEventListener('keydown', phim); if (e.target.closest?.('.kham-pha,input,select,textarea')) return; const b = { ArrowRight: 1, PageDown: 1, ArrowLeft: -1, PageUp: -1 }[e.key]; if (b) { e.preventDefault(); di(b); } };
  setTimeout(() => addEventListener('keydown', phim), 0);
  return man;
}

export async function manBai10(id) {
  const { vung, v, t, theo } = await timTram(id);
  if (!t) return chonTram(vung, 'Bài học 10 phút', 'Chọn trạm, trang tự soạn sẵn một bài ngắn. Hợp với đầu giờ, cuối giờ hoặc giờ ra chơi.', 'bai-10');
  const [tc, phieu] = await Promise.all([taiJson('noi-dung/thay-co.json'), taiJson('noi-dung/phieu.json')]), p = phieu.find(x => x.tram === id);
  const NOI = { mo: () => theo(t.toMo.loi[0].cau), doan: () => [t.doan.cauHoi, tao('ul', {}, t.doan.luaChon.map(c => tao('li', {}, c)))], kham: () => `Hoạt động: ${t.ten}`, chot: () => tao('ul', {}, theo(t.voLe).map(c => tao('li', {}, c))), hoi: () => [t.viSaoNua[0].hoi, tao('p', { class: 'phu' }, `Gợi ý trả lời: ${t.viSaoNua[0].dap}`)], dan: () => [theo(t.ngoaiDoi.viec), tao('p', {}, tao('strong', {}, 'Nhớ nhé: '), t.ngoaiDoi.anToan)] };
  return tao('div', {}, tao('p', { class: 'hang khong-in' }, tao('a', { class: 'nut chinh to', href: `#/chieu/${id}` }, 'Trình chiếu'), tao('button', { class: 'nut', type: 'button', onclick: () => print() }, 'In bài này'), p && tao('a', { class: 'nut', href: `#/phieu/${p.id}` }, 'Phiếu học tập'), tao('a', { class: 'nut', href: '#/bai-10' }, 'Trạm khác')),
    tao('article', { class: 'phieu-in bai-10' }, tao('h1', {}, t.ten), tao('p', {}, tao('strong', {}, `Lớp ${v.lop} · 10 phút. `), v.tram.find(x => x.id === id).moRong && 'Nội dung mở rộng. ', 'Gắn với: ', t.yeuCauCanDat.map(m => tc.yeuCau[m]).join('. ')), tao('p', {}, tao('strong', {}, 'Chuẩn bị: '), tc.muoiPhut.chuanBi),
      tao('ol', { class: 'chang-10' }, tc.muoiPhut.chang.map(c => tao('li', {}, tao('h2', {}, `${c.ten} (${c.phut} phút)`), tao('p', { class: 'phu' }, c.lam), tao('div', {}, NOI[c.id]())))), tao('p', { class: 'phu' }, tc.muoiPhut.cuoi)));
}

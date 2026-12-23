// Nhật ký cây thật: bé đo, đếm, ghi lại cây mình trồng ngoài đời. Mọi thứ chỉ nằm trên máy của bé.
import { tao, loiThoai } from './chung.js';
import { lay, sua } from '../loi/luu-tru.js';
import { ghiViec, homNay } from '../loi/huy-hieu.js';
import { keng, vui } from '../loi/am-thanh.js';

const THAY = ['Nảy mầm', 'Có lá mới', 'Ra nụ', 'Nở hoa', 'Có quả', 'Lá héo', 'Có sâu'];
const LOI = { 'Lá héo': 'Sờ thử đất xem khô hay ướt nhé.', 'Có sâu': 'Đừng chạm vào sâu, gọi người lớn nhé.' };
const TOI_DA = 12; // số cây trong nhật ký
const ngayDep = n => n.split('-').reverse().slice(0, 2).map(Number).join('/');
const so = (x, max) => { const v = Number(String(x).replace(',', '.')); return String(x).trim() !== '' && Number.isFinite(v) && v >= 0 && v <= max ? v : null; };
const chuSo = v => String(v).replace('.', ',');
// Dữ liệu có thể đến từ mã tiến độ dán tay: chỉ nhận đúng kiểu
const doc = () => (Array.isArray(lay().nhatKy) ? lay().nhatKy : []).filter(c => c && typeof c.ten === 'string' && Array.isArray(c.ghi))
  .map(c => ({ ma: String(c.ma), ten: c.ten, ghi: c.ghi.filter(g => g && /^\d{4}-\d\d-\d\d$/.test(g.ngay)).map(g => ({ ngay: g.ngay, cao: g.cao === null ? null : so(g.cao, 3000), la: g.la === null ? null : so(g.la, 9999), thay: THAY.filter(x => g.thay?.includes?.(x)), loi: typeof g.loi === 'string' ? g.loi : '' })) }));
const luu = ds => sua(d => { d.nhatKy = ds; });

// Hàng cây lớn dần: mỗi lần ghi là một cây, cao đúng tỉ lệ
function hinhLon(ghi) {
  const ds = ghi.filter(g => g.cao !== null).slice(-7), max = Math.max(...ds.map(g => g.cao), 1), r = 640 / Math.max(ds.length, 4);
  const cay = ds.map((g, i) => {
    const x = r * (i + 0.5), h = 8 + g.cao / max * 150, doi = Math.min(6, Math.ceil((g.la ?? 4) / 2));
    const la = Array.from({ length: doi }, (_, k) => { const y = 218 - h * (0.35 + 0.65 * (k + 1) / doi), s = Math.min(1, h / 70); return `<path d="M${x} ${y}q${-26 * s} ${-16 * s} ${-34 * s} ${2 * s} ${16 * s} ${12 * s} ${34 * s} ${-2 * s}z"/><path d="M${x} ${y}q${26 * s} ${-16 * s} ${34 * s} ${2 * s} ${-16 * s} ${12 * s} ${-34 * s} ${-2 * s}z"/>`; }).join('');
    return `<path d="M${x} 220V${220 - h}" stroke="#4f8f3d" stroke-width="7" stroke-linecap="round"/><g fill="#5fae46">${la}</g><text x="${x}" y="${196 - h}">${chuSo(g.cao)} cm</text><text x="${x}" y="250" class="ngay">${ngayDep(g.ngay)}</text>`;
  }).join('');
  const khung = tao('div', { class: 'hinh-lon', role: 'img', 'aria-label': `Chiều cao qua các lần ghi: ${ds.map(g => `ngày ${ngayDep(g.ngay)} cao ${chuSo(g.cao)} xăng-ti-mét`).join(', ')}` });
  khung.innerHTML = `<svg viewBox="0 0 640 262" aria-hidden="true"><rect width="640" height="262" fill="#e3f3fa"/><rect y="216" width="640" height="46" fill="#d9b98a"/>${cay}</svg>`; // chỉ có số và ngày đã kiểm, không có chữ bé gõ
  return khung;
}
function nhanXet(ghi) {
  const ds = ghi.filter(g => g.cao !== null); if (ds.length < 2) return ds.length ? 'Mấy hôm nữa đo lại, em sẽ thấy cây đổi khác.' : '';
  const hieu = Math.round((ds.at(-1).cao - ds.at(-2).cao) * 10) / 10;
  return hieu > 0 ? `Cây cao thêm ${chuSo(hieu)} cm so với lần trước!` : hieu < 0 ? 'Lần này số đo thấp hơn. Em đo lại từ mặt đất xem, hay ngọn cây bị gãy?' : 'Cây cao bằng lần trước. Em đếm lá xem có thêm không?';
}

export function manNhatKy() {
  const trang = tao('div', { class: 'nhat-ky' }), bao = tao('p', { class: 'huy-moi', role: 'status' });
  const nut = (chu, lam, lop = '') => tao('button', { class: `nut ${lop}`, type: 'button', onclick: lam }, chu);
  function ve(moCay) {
    const ds = doc();
    trang.replaceChildren(...[tao('h1', {}, 'Nhật ký cây của em'),
      loiThoai('ong', 'Ông', ds.length ? 'Vài hôm cháu đo cây một lần nhé. Ghi đúng điều cháu thấy.' : 'Cháu trồng một cây thật rồi ghi lại nó lớn lên. Hạt đậu xanh dễ mọc lắm.'),
      bao, ds.map(c => theCay(c, ds, c.ma === moCay)), ds.length < TOI_DA && themCay(ds),
      tao('div', { class: 'the an-toan' }, tao('strong', {}, 'Nhớ nhé: '), 'Chỉ theo dõi cây mà người lớn biết rõ. Không nếm lá, hoa hay quả. Làm xong thì rửa tay.'),
      tao('p', { class: 'phu' }, 'Nhật ký chỉ lưu trên máy này. Em đừng ghi tên thật, số điện thoại hay địa chỉ.'),
      tao('p', { class: 'hang khong-in' }, ds.length > 0 && nut('In nhật ký', () => print()), tao('a', { class: 'nut', href: '#/vuon' }, 'Về vườn của em'))].flat().filter(Boolean));
  }
  function themCay(ds) {
    const o = tao('input', { id: 'ten-cay', class: 'o-ten', maxlength: '30', autocomplete: 'off', placeholder: 'Ví dụ: Đậu xanh bên cửa sổ' });
    const them = () => { const ten = o.value.trim(); if (!ten) { bao.textContent = 'Em đặt tên cho cây trước nhé.'; o.focus(); return; } const ma = String(Date.now()); luu([...ds, { ma, ten, ghi: [] }]); keng(560); bao.textContent = `Đã thêm ${ten}. Giờ em đo và ghi lần đầu nhé.`; ve(ma); trang.querySelector(`[data-cay="${ma}"] input`)?.focus(); };
    o.addEventListener('keydown', e => { if (e.key === 'Enter') them(); });
    return tao('section', { class: 'the khong-in' }, tao('h2', {}, ds.length ? 'Thêm một cây nữa' : 'Cây đầu tiên của em'), tao('label', { for: 'ten-cay' }, 'Em gọi cây là gì?'), tao('div', { class: 'hang' }, o, nut('Thêm cây', them, 'chinh')));
  }
  function theCay(c, ds, mo) {
    const nay = c.ghi.find(g => g.ngay === homNay()), chon = new Set(nay?.thay), ma = `c${c.ma.replace(/\W/g, '')}`;
    const oSo = (id, ten, max, buoc, gia) => {
      const o = tao('input', { id: `${ma}-${id}`, class: 'o-so', inputmode: 'decimal', maxlength: '6', autocomplete: 'off', value: gia === null || gia === undefined ? '' : chuSo(gia) });
      const doi = d => { o.value = chuSo(Math.max(0, Math.min(max, (so(o.value, max) ?? 0) + d))); keng(d > 0 ? 520 : 420, 0.08); };
      return { o, el: tao('div', { class: 'cot-so' }, tao('label', { for: `${ma}-${id}` }, ten), tao('div', { class: 'hang' }, tao('button', { class: 'nut', type: 'button', 'aria-label': `Bớt, ${ten}`, onclick: () => doi(-buoc) }, '−'), o, tao('button', { class: 'nut', type: 'button', 'aria-label': `Thêm, ${ten}`, onclick: () => doi(buoc) }, '+'))) };
    };
    const cao = oSo('cao', 'Cao bao nhiêu xăng-ti-mét?', 3000, 1, nay?.cao), la = oSo('la', 'Có mấy chiếc lá?', 9999, 1, nay?.la);
    const loi = tao('input', { id: `${ma}-loi`, class: 'o-ten', maxlength: '80', autocomplete: 'off', value: nay?.loi ?? '', placeholder: 'Ví dụ: Lá non có lông tơ' });
    const cacThay = THAY.map(x => tao('button', { class: 'nut', type: 'button', 'aria-pressed': String(chon.has(x)), onclick: e => { chon.has(x) ? chon.delete(x) : chon.add(x); e.currentTarget.setAttribute('aria-pressed', String(chon.has(x))); keng(480, 0.1); if (chon.has(x) && LOI[x]) bao.textContent = LOI[x]; } }, x));
    const ghi = () => {
      const g = { ngay: homNay(), cao: so(cao.o.value, 3000), la: so(la.o.value, 9999), thay: [...chon], loi: loi.value.trim() };
      const hong = [cao, la].find(x => x.o.value.trim() && so(x.o.value, x === cao ? 3000 : 9999) === null);
      if (hong) { bao.textContent = 'Ô này chỉ ghi số thôi em nhé.'; hong.o.focus(); return; }
      if (g.cao === null && g.la === null && !g.thay.length && !g.loi) { bao.textContent = 'Em đo, đếm hoặc chọn một điều em thấy nhé.'; return; }
      const moi = [...c.ghi.filter(x => x.ngay !== g.ngay), g].sort((a, b) => a.ngay.localeCompare(b.ngay));
      luu(ds.map(x => x.ma === c.ma ? { ...x, ghi: moi } : x)); ghiViec('cham', homNay()); vui();
      bao.textContent = `Đã ghi hôm nay. ${nhanXet(moi)}`; ve(); trang.querySelector(`[data-cay="${c.ma}"]`)?.scrollIntoView({ block: 'nearest' });
    };
    const xoa = () => { if (confirm(`Bỏ "${c.ten}" khỏi nhật ký? Các lần ghi sẽ mất.`)) { luu(ds.filter(x => x.ma !== c.ma)); bao.textContent = 'Đã bỏ cây khỏi nhật ký.'; ve(); } };
    return tao('section', { class: 'the cay-that', 'data-cay': c.ma }, tao('h2', {}, c.ten),
      c.ghi.some(g => g.cao !== null) && hinhLon(c.ghi), c.ghi.length > 0 && tao('p', {}, tao('strong', {}, nhanXet(c.ghi))),
      c.ghi.length > 0 && tao('ul', { class: 'cac-lan' }, [...c.ghi].reverse().slice(0, 30).map(g => tao('li', {}, tao('strong', {}, `${ngayDep(g.ngay)}: `), [g.cao !== null && `cao ${chuSo(g.cao)} cm`, g.la !== null && `${chuSo(g.la)} lá`, ...g.thay.map(x => x.toLowerCase()), g.loi].filter(Boolean).join(', ')))),
      tao('details', { class: 'ghi-moi khong-in', open: mo || !c.ghi.length }, tao('summary', {}, nay ? 'Sửa lần ghi hôm nay' : 'Ghi hôm nay'),
        tao('div', { class: 'hai-so' }, cao.el, la.el), tao('p', {}, 'Hôm nay em thấy gì?'), tao('div', { class: 'hang', role: 'group', 'aria-label': 'Hôm nay em thấy gì?' }, cacThay),
        tao('label', { for: `${ma}-loi` }, 'Điều lạ em để ý'), loi, tao('p', { class: 'hang' }, nut('Lưu lại', ghi, 'chinh'), nut('Bỏ cây này', xoa))));
  }
  ve(); return trang;
}

// Thư viện cây (#/cay, #/cay/<mã>), so sánh hai cây (#/so-sanh/<mã>~<mã>) và tìm kiếm (#/tim/<từ>). Tìm được cả khi gõ không dấu.
import { tao, taiJson, nutLoa } from './chung.js';
import { lay } from '../loi/luu-tru.js';
import { keng } from '../loi/am-thanh.js';

export const boDau = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const khop = (chu, tu) => tu.every(t => chu.includes(t));
const DONG = [['Dạng cây', 'dang'], ['Rễ', 're'], ['Lá', 'la'], ['Hoa', 'hoa'], ['Quả và hạt', 'qua'], ['Nơi sống', 'noiSong']];

async function taiCay(id) {
  const [c, dd] = await Promise.all([taiJson(`noi-dung/cay/${id}.json`), taiJson('noi-dung/dac-diem.json')]), d = dd.cay[id];
  return { ...c, ...d, dang: dd.dang[d.dang] };
}
const tenKH = c => c.khoaHoc && tao('p', { class: 'phu ten-kh' }, 'Tên khoa học: ', tao('em', { lang: 'la' }, c.khoaHoc), c.nhieuLoai && ' (có nhiều loài)');
// Ảnh chụp thật: chỉ hiện khi thẻ cây có trường anhThat { tep, nguoiChup, giayPhep }
export const anhThat = c => c.anhThat && tao('figure', { class: 'anh-that' }, tao('img', { src: c.anhThat.tep, alt: `Ảnh chụp: ${c.ten}`, loading: 'lazy' }), tao('figcaption', { class: 'phu' }, `Ảnh thật. Người chụp: ${c.anhThat.nguoiChup}${c.anhThat.giayPhep ? ` (${c.anhThat.giayPhep})` : ''}`));

export async function manCay(id) {
  const { cayTram, muc } = await taiJson('noi-dung/muc-luc.json');
  if (id && muc.some(m => m.den === `cay/${id}`)) {
    const c = await taiCay(id), tram = (cayTram[id] ?? []).map(t => muc.find(m => m.den === `tram/${t}`));
    return tao('div', {}, tao('h1', {}, c.ten),
      tao('div', { class: 'the cay-lon' }, tao('img', { src: `tranh/cay/${id}.webp`, alt: c.moTa, width: 400, height: 520 }), tao('div', {}, tenKH(c), tao('p', {}, tao('strong', {}, 'Bất ngờ: '), c.batNgo), nutLoa(`${c.ten}. ${c.batNgo}`),
        tao('dl', { class: 'dac-diem' }, DONG.flatMap(([t, k]) => [tao('dt', {}, t), tao('dd', {}, c[k])])))),
      c.anToan && tao('p', { class: 'the nhac-an-toan' }, tao('strong', {}, 'Nhớ nhé: '), c.anToan), anhThat(c),
      tram.length > 0 && tao('section', { class: 'the' }, tao('h2', {}, 'Gặp cây này ở trạm'), tao('div', { class: 'hang' }, tram.map(t => tao('a', { class: 'nut', href: `#/${t.den}` }, t.ten)))),
      tao('details', { class: 'the ngan' }, tao('summary', {}, 'Nguồn cho thầy cô, cha mẹ'), tao('ul', { class: 'phu' }, c.nguon.map(n => tao('li', {}, tao('a', { href: n.url, target: '_blank', rel: 'noopener' }, n.ten))))),
      tao('p', { class: 'hang giua' }, tao('a', { class: 'nut chinh', href: `#/so-sanh/${id}` }, 'So sánh với cây khác'), tao('a', { class: 'nut', href: '#/cay' }, 'Thư viện cây')));
  }
  const dd = await taiJson('noi-dung/dac-diem.json'), cay = muc.filter(m => m.loai === 'Cây').map(m => ({ ...m, id: m.den.slice(4), tim: boDau(`${m.ten} ${m.tu} ${m.phu}`) })), co = lay().the;
  let loc = ''; const bao = tao('p', { class: 'phu', role: 'status' }), ds = tao('ul', { class: 'luoi-cay' });
  const o = tao('input', { id: 'tim-cay', type: 'search', class: 'o-tim', autocomplete: 'off', placeholder: 'Gõ tên cây, không dấu cũng được', oninput: () => ve() });
  const nut = [['', 'Tất cả'], ...Object.entries(dd.dang)].map(([k, ten]) => tao('button', { class: 'nut', type: 'button', 'data-k': k, onclick: () => { loc = k; keng(500, 0.08); ve(); } }, ten));
  function ve() {
    const tu = boDau(o.value).split(' '), kq = cay.filter(c => (!loc || dd.cay[c.id].dang === loc) && khop(c.tim, tu));
    nut.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.k === loc))); bao.textContent = kq.length ? `${kq.length} loại` : 'Chưa tìm thấy. Em thử gõ ngắn hơn nhé.';
    ds.replaceChildren(...kq.map(c => tao('li', {}, tao('a', { class: 'the o-cay', href: `#/${c.den}` }, tao('img', { src: c.anh, alt: '', width: 400, height: 400, loading: 'lazy' }), tao('strong', {}, c.ten), co.includes(c.id) && tao('span', { class: 'nhan' }, 'Trong sổ tay')))));
  }
  ve();
  return tao('div', {}, tao('h1', {}, 'Thư viện cây'), tao('p', {}, tao('label', { for: 'tim-cay' }, tao('strong', {}, 'Tìm cây: ')), o), tao('div', { class: 'hang', role: 'group', 'aria-label': 'Lọc theo dạng cây' }, nut),
    tao('p', { class: 'hang' }, tao('a', { class: 'nut chinh', href: '#/so-sanh' }, 'So sánh hai cây')), bao, ds);
}

// Đặt hai cây cạnh nhau, chỉ ra chỗ giống và chỗ khác
export async function manSoSanh(cap = '') {
  const cay = (await taiJson('noi-dung/muc-luc.json')).muc.filter(m => m.loai === 'Cây').map(m => ({ id: m.den.slice(4), ten: m.ten })).sort((a, b) => a.ten.localeCompare(b.ten, 'vi')), co = id => cay.some(c => c.id === id);
  let [a, b] = cap.split('~'); if (!co(a)) a = 'lua'; if (!co(b) || a === b) b = a === 'sen' ? 'lua' : 'sen';
  const kq = tao('div', { 'aria-live': 'polite' }), chon = [a, b].map((id, i) => tao('select', { class: 'o-chon-cay', 'aria-label': `Cây thứ ${i ? 'hai' : 'nhất'}`, onchange: () => ve() }, cay.map(c => tao('option', { value: c.id, selected: c.id === id }, c.ten))));
  let luot = 0;
  async function ve() {
    const l = ++luot, [x, y] = await Promise.all(chon.map(s => taiCay(s.value))); if (l !== luot) return;
    history.replaceState(null, '', `#/so-sanh/${x.id}~${y.id}`);
    // Giống hẳn, hoặc có chung một ý (các ý cách nhau bằng dấu phẩy)
    const y1 = s => s.toLowerCase().replace(/\.$/, '').split(', '), muc = k => x[k] === y[k] ? 'Giống' : y1(x[k]).some(a => y1(y[k]).includes(a)) ? 'Hơi giống' : '', giong = DONG.filter(([, k]) => muc(k));
    kq.replaceChildren(x.id === y.id ? tao('p', {}, 'Hai bên đang là cùng một cây. Em chọn cây khác nhé.') : tao('div', {},
      tao('table', { class: 'bang-ss' }, tao('thead', {}, tao('tr', {}, tao('td', {}), [x, y].map(c => tao('th', { scope: 'col' }, tao('a', { href: `#/cay/${c.id}` }, tao('img', { src: `tranh/cay/${c.id}.webp`, alt: '' }), c.ten))))),
        tao('tbody', {}, DONG.map(([t, k]) => tao('tr', { class: muc(k) && 'giong' }, tao('th', { scope: 'row' }, t, muc(k) && tao('span', { class: 'nhan' }, muc(k))), tao('td', {}, x[k]), tao('td', {}, y[k]))),
          (x.anToan || y.anToan) && tao('tr', {}, tao('th', { scope: 'row' }, 'An toàn'), [x, y].map(c => tao('td', {}, c.anToan ?? 'Không có lời dặn riêng. Vẫn không ngắt, không nếm.'))))),
      tao('p', { class: 'the' }, giong.length ? `Hai cây có chỗ giống nhau ở: ${giong.map(([t]) => t.toLowerCase()).join(', ')}.` : 'Hai cây này mỗi bạn một kiểu.', ' Em nhìn tranh, còn thấy chỗ nào giống hay khác nữa?')));
  }
  await ve();
  return tao('div', {}, tao('h1', {}, 'So sánh hai cây'), tao('div', { class: 'hang chon-hai' }, chon[0], tao('span', {}, 'và'), chon[1], tao('button', { class: 'nut', type: 'button', onclick: () => { chon.forEach(s => { s.selectedIndex = Math.floor(Math.random() * cay.length); }); ve(); } }, 'Hai cây bất kỳ')), kq, tao('p', { class: 'giua' }, tao('a', { class: 'nut', href: '#/cay' }, 'Thư viện cây')));
}

export const oTim = () => { const o = tao('input', { type: 'search', class: 'o-tim', 'aria-label': 'Tìm trạm, tìm cây', placeholder: 'Tìm trạm, tìm cây…', autocomplete: 'off' });
  return tao('form', { class: 'hang giua tim-nhanh', role: 'search', onsubmit: e => { e.preventDefault(); location.hash = `#/tim/${encodeURIComponent(o.value.trim())}`; } }, o, tao('button', { class: 'nut chinh' }, 'Tìm')); };

export async function manTim(dau = '') {
  const { muc } = await taiJson('noi-dung/muc-luc.json'), kho = muc.map(m => ({ ...m, t1: boDau(m.ten), t2: boDau(`${m.ten} ${m.phu} ${m.tu} ${m.loai}`) }));
  let bd = ''; try { bd = decodeURIComponent(dau); } catch { /* địa chỉ gõ tay sai */ }
  const bao = tao('p', { class: 'phu', role: 'status' }), ds = tao('ul', { class: 'ds-tram' }), o = tao('input', { id: 'o-tim', type: 'search', class: 'o-tim', autocomplete: 'off', oninput: () => ve() }); o.value = bd;
  function ve() {
    const s = boDau(o.value), tu = s.split(' '), goc = o.value.trim().toLowerCase(), dau = goc.normalize('NFC') !== s; // gõ có dấu thì mục đúng dấu đứng trước
    const diem = m => (dau && !`${m.ten} ${m.phu} ${m.tu}`.toLowerCase().includes(goc) ? 4 : 0) + (m.t1 === s ? 0 : ` ${m.t1}`.includes(` ${s}`) ? 1 : khop(m.t1, tu) ? 2 : 3);
    const kq = s ? kho.filter(m => khop(m.t2, tu)).sort((a, b) => diem(a) - diem(b)) : [];
    bao.textContent = !s ? 'Em thử gõ: hoa, rễ, nấm, sen, đất…' : kq.length ? `Tìm thấy ${kq.length} mục${kq.length > 30 ? ', đây là 30 mục đầu' : ''}` : 'Chưa tìm thấy. Em thử gõ ngắn hơn nhé.';
    ds.replaceChildren(...kq.slice(0, 30).map(m => tao('li', {}, tao('a', { class: 'the tram', href: `#/${m.den}` }, tao('img', { class: 'anh-kq', src: m.anh, alt: '', loading: 'lazy' }), tao('span', { class: 'noi' }, tao('span', { class: 'nhan' }, m.loai), ' ', tao('strong', {}, m.ten), tao('br'), tao('span', { class: 'phu' }, m.phu))))));
  }
  ve();
  return tao('div', {}, tao('h1', {}, 'Tìm trong vườn'), tao('p', {}, tao('label', { for: 'o-tim' }, tao('strong', {}, 'Em muốn tìm gì? ')), o), bao, ds);
}

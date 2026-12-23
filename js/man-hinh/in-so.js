// In sổ tay (#/so-tay/in): trang khổ A5, hai trang trên một tờ A4 nằm ngang. Kiểu "cuốn" xếp sẵn thứ tự để in hai mặt rồi gập đôi.
import { tao, taiJson } from './chung.js';
import { taiBanDo } from './ban-do.js';
import { taiChuyen } from './truyen.js';
import { xongVung } from '../loi/phan-thuong.js';
import { HUY, datDuoc } from '../loi/huy-hieu.js';
import { lay } from '../loi/luu-tru.js';

export async function manInSo() {
  const [cay, { vung }, chuyen] = await Promise.all([Promise.all(lay().the.map(id => taiJson(`noi-dung/cay/${id}.json`).catch(() => null))), taiBanDo(), taiChuyen()]), the = cay.filter(Boolean);
  if (!the.length) return tao('div', {}, tao('h1', {}, 'In sổ tay'), tao('p', {}, 'Sổ chưa có thẻ cây nào. Em chơi một trạm rồi quay lại nhé.'), tao('a', { class: 'nut chinh', href: '#/' }, 'Về bản đồ'));
  const ten = tao('p', { class: 'ten-be' }), trang = (...con) => tao('section', { class: 'trang-a5' }, ...con), ds = [];
  ds.push(trang(tao('div', { class: 'bia' }, tao('img', { src: 'tranh/ong.webp', alt: '' }), tao('h2', {}, 'Sổ tay cây cối'), ten, tao('p', {}, `${the.length} thẻ cây`))));
  for (let i = 0; i < the.length; i += 3) ds.push(trang(the.slice(i, i + 3).map(c => tao('div', { class: 'the-in' }, tao('img', { src: `tranh/cay/${c.id}.webp`, alt: '' }), tao('div', {}, tao('h3', {}, c.ten), c.khoaHoc && tao('p', {}, tao('em', { lang: 'la' }, c.khoaHoc)), tao('p', {}, tao('strong', {}, 'Nơi sống: '), c.noiSong), tao('p', {}, tao('strong', {}, 'Bất ngờ: '), c.batNgo))))));
  const so = chuyen.trang.filter(t => xongVung(vung.find(v => v.id === t.vung))); for (let i = 0; i < so.length; i += 2) ds.push(trang(tao('h3', {}, chuyen.ten), so.slice(i, i + 2).map(t => tao('div', { class: 'so-in' }, tao('h4', {}, t.ten), tao('p', {}, t.loi), tao('p', {}, tao('strong', {}, 'Manh mối: '), t.manhMoi)))));
  const nk = (Array.isArray(lay().nhatKy) ? lay().nhatKy : []).filter(c => typeof c?.ten === 'string' && Array.isArray(c.ghi) && c.ghi.length);
  for (const c of nk) ds.push(trang(tao('h3', {}, `Nhật ký: ${c.ten}`), tao('table', {}, tao('thead', {}, tao('tr', {}, ['Ngày', 'Cao (cm)', 'Số lá', 'Em thấy'].map(x => tao('th', { scope: 'col' }, x)))), tao('tbody', {}, c.ghi.slice(-14).map(g => tao('tr', {}, [String(g.ngay ?? '').split('-').reverse().join('/'), g.cao ?? '', g.la ?? '', [...(Array.isArray(g.thay) ? g.thay : []), g.loi].filter(Boolean).join(', ')].map(x => tao('td', {}, String(x)))))))));
  const huy = HUY.filter(datDuoc); ds.push(trang(tao('h3', {}, 'Huy hiệu của em'), huy.length ? tao('ul', {}, huy.map(h => tao('li', {}, `★ ${h.ten}`))) : tao('p', {}, 'Huy hiệu đang chờ em.'), tao('h3', {}, 'Cây em tự vẽ'), tao('div', { class: 'o-ve-in' })));
  const cho = tao('div', { class: 'cac-to' }), bao = tao('p', { class: 'phu', role: 'status' }), nut = {};
  function xep(cuon) {
    const d = [...ds]; if (cuon) while (d.length % 4) d.splice(d.length - 1, 0, trang(tao('h3', {}, 'Em ghi thêm'), tao('div', { class: 'o-ve-in' }))); else if (d.length % 2) d.push(trang());
    const cap = []; if (cuon) for (let i = 0, n = d.length; i < n / 2; i++) cap.push(i % 2 ? [d[i], d[n - 1 - i]] : [d[n - 1 - i], d[i]]); else for (let i = 0; i < d.length; i += 2) cap.push([d[i], d[i + 1]]);
    cho.replaceChildren(...cap.map(c => tao('div', { class: 'to-a4' }, c))); nut.cuon.setAttribute('aria-pressed', String(cuon)); nut.thuong.setAttribute('aria-pressed', String(!cuon));
    bao.textContent = cuon ? `${Math.ceil(d.length / 4)} tờ A4. Khi in, chọn khổ ngang, in hai mặt, lật theo cạnh ngắn. In xong gập đôi, bấm ghim ở giữa. Thứ tự trên màn hình trông lộn xộn là đúng.` : `${cap.length} mặt giấy A4, khổ ngang. Cắt đôi mỗi tờ là được hai trang.`;
  }
  nut.cuon = tao('button', { class: 'nut', type: 'button', onclick: () => xep(true) }, 'Cuốn gập đôi'); nut.thuong = tao('button', { class: 'nut', type: 'button', onclick: () => xep(false) }, 'Từng trang'); xep(true);
  // Khổ ngang chỉ áp dụng khi đang ở màn này
  return tao('div', { class: 'man-in-so' }, tao('style', {}, '@media print{@page{size:A4 landscape;margin:0}}'),
    tao('div', { class: 'khong-in' }, tao('h1', {}, 'In sổ tay'), tao('p', {}, tao('label', { for: 'ten-be' }, 'Tên của em: '), tao('input', { id: 'ten-be', class: 'o-ten', maxlength: '40', autocomplete: 'off', oninput: e => { ten.textContent = e.target.value; } })), tao('p', { class: 'phu' }, 'Tên chỉ hiện trên giấy in, không được lưu.'),
      tao('div', { class: 'hang', role: 'group', 'aria-label': 'Kiểu in' }, nut.cuon, nut.thuong), bao, tao('p', { class: 'hang' }, tao('button', { class: 'nut chinh to', type: 'button', onclick: () => print() }, 'In sổ'), tao('a', { class: 'nut', href: '#/so-tay' }, 'Về sổ tay'))), cho);
}

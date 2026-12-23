import { tao, taiJson, loiThoai } from './chung.js';
import { lay, sua } from '../loi/luu-tru.js';
import { keng } from '../loi/am-thanh.js';
import { tiLeMau, theoBai, saoCuaTram, xongVung } from '../loi/phan-thuong.js';

const taiBanDo = () => taiJson('noi-dung/ban-do.json');
// Vùng chưa khám phá bị Sương Quên làm nhạt màu
const canh = (v, lop = '') => tao('img', { class: `canh ${lop}`, src: `tranh/vung-${v.id}.webp`, alt: '', width: 800, height: 450, style: `--mau:${0.4 + 0.6 * tiLeMau(v)}` });

export async function banDo() {
  const { vung } = await taiBanDo();
  const het = vung.every(xongVung);
  // Chọn lớp: chỉ còn các vùng của lớp ấy, và lời kể đổi theo tuổi
  const o = vung.map(v => tao('li', {}, tao('a', { class: 'the vung', href: `#/vung/${v.id}` }, canh(v),
    tao('div', { class: 'noi' },
      tao('span', { class: 'nhan' }, `Vùng ${v.id} · Lớp ${v.lop}`),
      tao('h2', {}, v.ten),
      tao('span', { class: 'phu' }, `Đã có màu: ${Math.round(tiLeMau(v) * theoBai(v).length)}/${theoBai(v).length} trạm${v.tram.some(t => t.moRong) ? `, thêm ${v.tram.length - theoBai(v).length} trạm mở rộng` : ''}`)))));
  const bao = tao('p', { class: 'phu giua', role: 'status' }), cacLop = [0, 1, 2, 3, 4, 5];
  const nutLop = cacLop.map(l => tao('button', { class: 'nut chon-lop', type: 'button', onclick: () => { sua(d => { d.lop = l; if (l) d.muc = l < 3 ? 'be' : 'lon'; }); keng(520, 0.1); loc(); } }, l ? `Lớp ${l}` : 'Tất cả'));
  function loc() {
    const l = cacLop.includes(lay().lop) ? lay().lop : 0, hop = vung.filter(v => !l || v.lop === l);
    vung.forEach((v, i) => { o[i].hidden = !hop.includes(v); }); nutLop.forEach((b, i) => b.setAttribute('aria-pressed', String(i === l)));
    bao.textContent = `${hop.reduce((s, v) => s + v.tram.length, 0)} trạm khám phá${l ? ` cho lớp ${l}` : ' cho cả năm lớp'}`;
  }
  loc();
  return tao('div', {},
    tao('h1', {}, 'Khu vườn của Ông'),
    loiThoai('ong', 'Ông', het ? 'Khu vườn tan hết sương rồi! Ông có quà cho cháu đây.' : 'Sương Quên phủ vườn rồi, cháu ơi. Cháu giúp ông nhìn lại cây nhé.'),
    het && tao('p', { class: 'giua' }, tao('a', { class: 'nut chinh to', href: '#/ket' }, 'Nhận danh hiệu Người Giữ Vườn')),
    tao('a', { class: 'moi-kp', href: '#/kham-pha' }, tao('img', { src: 'tranh/kham-pha/cay.webp', alt: '', width: 1280, height: 720 }),
      tao('div', { class: 'chu' }, tao('h2', {}, 'Thám hiểm bên trong cây'), tao('p', {}, 'Theo chân giọt nước, cứu chiếc lá héo, phá vụ án con kiến mất tích. Đốm soi đường cho em!'), tao('span', { class: 'nut chinh' }, 'Lên đường thôi'))),
    tao('h2', { class: 'muc-bd' }, 'Hoặc đi theo bản đồ'),
    loiThoai('mam', 'Mầm', 'Mình là Mầm. Bạn thích vùng nào thì bấm vào đó.'),
    tao('div', { class: 'hang giua', role: 'group', 'aria-label': 'Em học lớp mấy?' }, tao('strong', {}, 'Em học lớp mấy?'), nutLop), bao,
    tao('ol', { class: 'ban-do' }, o));
}

export async function manVung(so) {
  const { vung } = await taiBanDo();
  const v = vung.find(x => String(x.id) === so);
  if (!v) return banDo();
  const ds = cac => tao('ul', { class: 'ds-tram' }, cac.map(t => tao('li', {},
    tao('a', { class: 'the tram', href: `#/tram/${t.id}` },
      tao('span', { class: 'so' }, t.id.replace('-', '.')),
      tao('span', { class: 'noi' }, tao('strong', {}, t.ten), tao('br'),
        tao('span', { class: 'phu' }, t.sanSang ? `Sao: ${saoCuaTram(t.id)}/3` : 'Ông đang dọn góc này'))))));
  const them = v.tram.filter(t => t.moRong);
  return tao('div', {},
    canh(v, 'canh-lon'),
    tao('h1', {}, v.ten),
    loiThoai('ong', 'Ông', v.loi),
    them.length > 0 && tao('h2', { class: 'muc-bd' }, 'Theo bài trên lớp'), ds(theoBai(v)),
    them.length > 0 && [tao('h2', { class: 'muc-bd' }, 'Mở rộng'), tao('p', {}, 'Biết thêm cho vui. Em thích trạm nào thì ghé trạm đó.'), ds(them)],
    tao('p', { class: 'hang' }, xongVung(v) && tao('a', { class: 'nut chinh', href: `#/mung/${v.id}` }, 'Nhận giấy khen'), tao('a', { class: 'nut', href: '#/' }, 'Về bản đồ')));
}

export { taiBanDo };

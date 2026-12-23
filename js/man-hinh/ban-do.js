import { tao, taiJson, loiThoai } from './chung.js';
import { tiLeMau, saoCuaTram, xongVung } from '../loi/phan-thuong.js';

const taiBanDo = () => taiJson('noi-dung/ban-do.json');
// Vùng chưa khám phá bị Sương Quên làm nhạt màu
const canh = (v, lop = '') => tao('img', { class: `canh ${lop}`, src: `tranh/vung-${v.id}.webp`, alt: '', width: 800, height: 450, style: `--mau:${0.4 + 0.6 * tiLeMau(v)}` });

export async function banDo() {
  const { vung } = await taiBanDo();
  const het = vung.every(xongVung);
  return tao('div', {},
    tao('h1', {}, 'Khu vườn của Ông'),
    loiThoai('ong', 'Ông', het ? 'Khu vườn tan hết sương rồi! Ông có quà cho cháu đây.' : 'Sương Quên phủ vườn rồi, cháu ơi. Cháu giúp ông nhìn lại cây nhé.'),
    het && tao('p', { class: 'giua' }, tao('a', { class: 'nut chinh to', href: '#/ket' }, 'Nhận danh hiệu Người Giữ Vườn')),
    tao('a', { class: 'moi-kp', href: '#/kham-pha' }, tao('img', { src: 'tranh/kham-pha/cay.webp', alt: '', width: 1280, height: 720 }),
      tao('div', { class: 'chu' }, tao('h2', {}, 'Thám hiểm bên trong cây'), tao('p', {}, 'Theo chân giọt nước, cứu chiếc lá héo, phá vụ án con kiến mất tích. Đốm soi đường cho em!'), tao('span', { class: 'nut chinh' }, 'Lên đường thôi'))),
    tao('h2', { class: 'muc-bd' }, 'Hoặc đi theo bản đồ'),
    loiThoai('mam', 'Mầm', 'Mình là Mầm. Bạn thích vùng nào thì bấm vào đó.'),
    tao('ol', { class: 'ban-do' }, vung.map(v => tao('li', {},
      tao('a', { class: 'the vung', href: `#/vung/${v.id}` }, canh(v),
        tao('div', { class: 'noi' },
          tao('span', { class: 'nhan' }, `Vùng ${v.id} · Lớp ${v.lop}`),
          tao('h2', {}, v.ten),
          tao('span', { class: 'phu' }, `Đã có màu: ${Math.round(tiLeMau(v) * v.tram.length)}/${v.tram.length} trạm`)))))));
}

export async function manVung(so) {
  const { vung } = await taiBanDo();
  const v = vung.find(x => String(x.id) === so);
  if (!v) return banDo();
  return tao('div', {},
    canh(v, 'canh-lon'),
    tao('h1', {}, v.ten),
    loiThoai('ong', 'Ông', v.loi),
    tao('ul', { class: 'ds-tram' }, v.tram.map(t => tao('li', {},
      tao('a', { class: 'the tram', href: `#/tram/${t.id}` },
        tao('span', { class: 'so' }, t.id.replace('-', '.')),
        tao('span', { class: 'noi' }, tao('strong', {}, t.ten), tao('br'),
          tao('span', { class: 'phu' }, t.sanSang ? `Sao: ${saoCuaTram(t.id)}/3` : 'Ông đang dọn góc này')))))),
    tao('p', { class: 'hang' }, xongVung(v) && tao('a', { class: 'nut chinh', href: `#/mung/${v.id}` }, 'Nhận giấy khen'), tao('a', { class: 'nut', href: '#/' }, 'Về bản đồ')));
}

export { taiBanDo };

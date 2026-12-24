import { tao, taiJson, loiThoai } from './chung.js';
import { lay, sua } from '../loi/luu-tru.js';
import { keng } from '../loi/am-thanh.js';
import { oTim } from './thu-vien.js';
import { tiLeMau, theoBai, saoCuaTram, xongVung } from '../loi/phan-thuong.js';
import { cauHomNay } from './that-dua.js';

const taiBanDo = () => taiJson('noi-dung/ban-do.json');
const NS = 'http://www.w3.org/2000/svg';
// Vùng chưa khám phá bị Sương Quên làm nhạt màu
const canh = (v, lop = '') => tao('img', { class: `canh ${lop}`, src: `tranh/vung-${v.id}.webp`, alt: '', width: 800, height: 450, style: `--mau:${0.4 + 0.6 * tiLeMau(v)}` });
// Trạm nên ghé kế tiếp: trạm theo bài đầu tiên chưa khám phá và chơi xong
export const tramKe = vung => vung.flatMap(theoBai).find(t => t.sanSang && !(lay().tram[t.id]?.khamPha && lay().tram[t.id]?.choi));

// Khu vườn lớn: tranh nền ngang (máy tính) hoặc dọc (điện thoại), các vùng đặt theo tọa độ phần trăm do công cụ chụp ghi lại
function khuVuon(vung, cho, ke) {
  const dat = k => ['ngang', 'doc'].map(h => { const [x, y, r] = cho[h].cho[k], t = h === 'doc' ? 'd' : 'n'; return `--x${t}:${x}%;--y${t}:${y}%;--r${t}:${r * 2}%`; }).join(';');
  const daDi = vung.findIndex(v => !xongVung(v)), chang = daDi < 0 ? 7 : daDi; // số chặng đường đã rải dấu chân
  const duong = h => {
    const svg = document.createElementNS(NS, 'svg'), d = cho[h].duong, n = Math.round((d.length - 1) * chang / 7), l = document.createElementNS(NS, 'polyline');
    svg.setAttribute('viewBox', '0 0 100 100'); svg.setAttribute('preserveAspectRatio', 'none'); svg.setAttribute('class', `dau-chan ${h}`); svg.setAttribute('aria-hidden', 'true');
    l.setAttribute('points', chang ? d.slice(0, n + 1).map(p => p.join()).join(' ') : ''); svg.append(l); return svg;
  };
  const o = vung.map(v => { const t = tiLeMau(v), bai = theoBai(v);
    return tao('li', { class: 'cho-vung', style: `${dat(v.id)};--suong:${(1 - t).toFixed(2)}` },
      tao('a', { class: 'vung', href: `#/vung/${v.id}` }, tao('span', { class: 'suong' }),
        tao('span', { class: 'bien' }, tao('strong', {}, `${v.id}. ${v.ten}`), tao('span', {}, xongVung(v) ? `Lớp ${v.lop} · ★ Xong` : `Lớp ${v.lop} · ${Math.round(t * bai.length)}/${bai.length} trạm`))),
      ke && v.tram.includes(ke) && tao('img', { class: 'mam-dung', src: 'tranh/mam.webp', alt: 'Mầm đang đứng ở đây' })); });
  const hue = tao('li', { class: 'cho-vung', style: `${dat('hue')};--suong:0` }, tao('a', { class: 'vung', href: '#/hue' }, tao('span', { class: 'bien' }, tao('strong', {}, 'Tuyến Huế xanh'), tao('span', {}, 'Đi chơi thêm'))));
  return { o, el: tao('div', { class: 'khu-vuon' },
    tao('picture', {}, tao('source', { media: '(max-width:760px)', srcset: 'tranh/ban-do-doc.webp', width: 800, height: 1780 }), tao('img', { class: 'nen-bd', src: 'tranh/ban-do-ngang.webp', alt: '', width: 1600, height: 900 })),
    duong('ngang'), duong('doc'), tao('ol', { class: 'ban-do', 'aria-label': 'Bản đồ khu vườn' }, o, hue)) };
}

const theMoi = (href, tranh, ten, loi, nut) => tao('a', { class: 'moi-nho the', href }, tao('img', { src: tranh, alt: '', width: 800, height: 450, loading: 'lazy' }), tao('div', {}, tao('h3', {}, ten), tao('p', {}, loi), tao('span', { class: 'nut' }, nut)));

export async function banDo() {
  const [{ vung }, cho, dua] = await Promise.all([taiBanDo(), taiJson('noi-dung/ban-do-cho.json'), taiJson('noi-dung/that-dua.json')]);
  const so = cauHomNay(dua.cau.length), cau = dua.cau[so];
  const het = vung.every(xongVung), moi = !lay().daXemMo && !Object.keys(lay().tram).length;
  const { o, el } = khuVuon(vung, cho, tramKe(vung));
  // Chọn lớp: vùng của lớp ấy sáng lên, vùng khác mờ đi mà vẫn vào được; lời kể đổi theo tuổi
  const bao = tao('p', { class: 'phu giua', role: 'status' }), cacLop = [0, 1, 2, 3, 4, 5], di = tao('p', { class: 'giua hang' });
  const nutLop = cacLop.map(l => tao('button', { class: 'nut chon-lop', type: 'button', onclick: () => { sua(d => { d.lop = l; if (l) d.muc = l < 3 ? 'be' : 'lon'; }); keng(520, 0.1); loc(); } }, l ? `Lớp ${l}` : 'Tất cả'));
  function loc() {
    const l = cacLop.includes(lay().lop) ? lay().lop : 0, hop = vung.filter(v => !l || v.lop === l), ke = tramKe(hop);
    vung.forEach((v, i) => o[i].classList.toggle('mo', !hop.includes(v))); nutLop.forEach((b, i) => b.setAttribute('aria-pressed', String(i === l)));
    bao.textContent = `${hop.reduce((s, v) => s + v.tram.length, 0)} trạm khám phá${l ? ` cho lớp ${l}` : ' cho cả năm lớp'}`;
    di.replaceChildren(...[het && tao('a', { class: 'nut chinh to', href: '#/ket' }, 'Nhận danh hiệu Người Giữ Vườn'), moi && tao('a', { class: 'nut chinh to', href: '#/truyen/mo' }, 'Bắt đầu câu chuyện'),
      ke && !het && tao('a', { class: `nut to${moi ? '' : ' chinh'}`, href: `#/tram/${ke.id}` }, `${moi ? 'Vào trạm đầu' : 'Đi tiếp'}: ${ke.ten}`)].filter(Boolean));
  }
  loc();
  return tao('div', {},
    tao('h1', {}, 'Khu vườn của Ông'),
    loiThoai('ong', 'Ông', het ? 'Khu vườn tan hết sương rồi! Ông có quà cho cháu đây.' : 'Sương Quên phủ vườn rồi, cháu ơi. Cháu giúp ông nhìn lại cây nhé.'),
    di,
    tao('div', { class: 'hang giua', role: 'group', 'aria-label': 'Em học lớp mấy?' }, tao('strong', {}, 'Em học lớp mấy?'), nutLop), bao,
    el, oTim(),
    tao('a', { class: 'moi-kp', href: '#/kham-pha' }, tao('img', { src: 'tranh/kham-pha/cay.webp', alt: '', width: 1280, height: 720, loading: 'lazy' }),
      tao('div', { class: 'chu' }, tao('h2', {}, 'Thám hiểm bên trong cây'), tao('p', {}, 'Theo chân giọt nước, cứu chiếc lá héo, phá vụ án con kiến mất tích. Đốm soi đường cho em!'), tao('span', { class: 'nut chinh' }, 'Lên đường thôi'))),
    tao('div', { class: 'ds-moi' },
      theMoi(`#/that-dua/${so + 1}`, cau.anh, 'Thật hay đùa?', `Chuyện hôm nay: “${cau.cau}”`, 'Đoán xem'),
      theMoi('#/thi-nghiem', 'tranh/mon/tn-khoai2.webp', 'Thí nghiệm ở nhà', 'Tám trò làm với hạt đậu, lá cải, quả thông. Đoán trước rồi làm!', 'Làm thử'),
      theMoi('#/truyen', 'tranh/vuon.webp', 'Cuốn sổ của Ông', 'Bảy trang sổ bay mất. Mầm là hạt của cây gì?', 'Mở cuốn sổ'),
      theMoi('#/hue', 'tranh/canh/hue-ru-cha.webp', 'Tuyến Huế xanh', 'Phá Tam Giang, Rú Chá, vườn thanh trà, rú cát.', 'Đi một vòng'),
      theMoi('#/cay', 'tranh/canh/1-3.webp', 'Thư viện cây', 'Tra tên, xem rễ, lá, hoa, quả. So sánh hai cây.', 'Vào thư viện')));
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
    !xongVung(v) && tao('p', { class: 'phu giua' }, 'Một trang sổ của ông rơi ở đây. Đi hết các trạm theo bài là thấy.'),
    them.length > 0 && tao('h2', { class: 'muc-bd' }, 'Theo bài trên lớp'), ds(theoBai(v)),
    them.length > 0 && [tao('h2', { class: 'muc-bd' }, 'Mở rộng'), tao('p', {}, 'Biết thêm cho vui. Em thích trạm nào thì ghé trạm đó.'), ds(them)],
    tao('p', { class: 'hang' }, xongVung(v) && tao('a', { class: 'nut chinh', href: `#/mung/${v.id}` }, 'Nhận giấy khen'), tao('a', { class: 'nut', href: '#/' }, 'Về bản đồ')));
}

export { taiBanDo };

// Một trạm đi qua sáu nhịp: đoán (có tranh, đáp án có hình), khám phá, vỡ lẽ, chơi, ra ngoài đời, quà.
import { toKhoi } from '../loi/to-khoi.js';
import { tao, taiJson, loiThoai, nutLoa, theoMuc, laBe } from './chung.js';
import { taiBanDo, banDo } from './ban-do.js';
import { ghiSao, ghiDoan, trao, saoCuaTram, xongVung } from '../loi/phan-thuong.js';
import { lay } from '../loi/luu-tru.js';
import { ghiViec, huyMoi } from '../loi/huy-hieu.js';
import { keng, vui, dung } from '../loi/am-thanh.js';
import { hienDan } from '../loi/hoat-canh.js';

const NHIP = ['Đoán', 'Khám phá', 'Vỡ lẽ', 'Chơi', 'Ngoài đời', 'Quà'];
const TEN = { ong: 'Ông', mam: 'Mầm', dom: 'Đốm' };
export const hinhDoan = (id, i) => `tranh/doan/${id}-${i}.webp`;
const thoai = l => loiThoai(l.ai, TEN[l.ai], theoMuc(l.cau));
const nut = (chu, lam, chinh = true) => tao('button', { class: `nut ${chinh ? 'chinh to' : ''}`, type: 'button', onclick: lam }, chu);
export const hinhSao = sang => {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('class', `sao ${sang ? 'sang' : ''}`); s.setAttribute('aria-hidden', 'true');
  s.innerHTML = '<path d="M12 2l3 6.6 7.2.8-5.4 4.8 1.6 7.1L12 17.6l-6.4 3.7 1.6-7.1L1.8 9.4 9 8.6z"/>';
  return s;
};

// Lối từ trạm sang cảnh 3D hoặc chuyến thám hiểm cùng chủ đề (bảng "tram" trong noi-dung/kham-pha/danh-sach.json)
async function loi3D(id) {
  const ds = await taiJson('noi-dung/kham-pha/danh-sach.json'), ma = ds.tram[id]; if (!ma) return false;
  const c = ma.startsWith('chuyen-') ? (await taiJson('noi-dung/kham-pha/tham-hiem.json')).chuyen.find(x => x.id === ma.slice(7)) : ds.canh.find(x => x.id === ma);
  return tao('a', { class: 'the loi-3d', href: `#/kham-pha/${ma}` }, tao('img', { src: `tranh/kham-pha/${c.anh ?? c.id}.webp`, alt: '', width: 640, height: 440 }),
    tao('span', {}, tao('small', {}, c.anh ? 'Chuyến thám hiểm 3D' : 'Chui vào xem bằng 3D'), tao('strong', {}, c.ten)));
}

export async function manTram(id) {
  const { vung } = await taiBanDo();
  const v = vung.find(x => x.tram.some(t => t.id === id));
  if (!v) return banDo();
  const muc = v.tram.find(x => x.id === id);
  if (!muc.sanSang) {
    return tao('div', {}, tao('h1', {}, muc.ten),
      loiThoai('ong', 'Ông', 'Góc này ông còn đang dọn. Cháu quay lại sau nhé.'),
      tao('p', {}, tao('a', { class: 'nut chinh', href: `#/vung/${v.id}` }, `Về ${v.ten}`)));
  }
  const t = await taiJson(`noi-dung/tram/${id}.json`);
  const san = tao('section', { class: 'nhip', tabindex: '-1', 'aria-live': 'off' });
  const thanh = tao('ol', { class: 'thanh-nhip', 'aria-label': 'Các bước của trạm' });
  const cu = lay().tram[id] ?? {};
  // Vào lại trạm thì các bước đã qua vẫn mở, bé bấm số ở thanh trên để tới thẳng
  let nhip = 0, xaNhat = cu.choi ? 5 : cu.khamPha ? 3 : cu.doan !== undefined ? 1 : 0, doan = cu.doan ?? null, luot = 0;

  function veThanh() {
    thanh.replaceChildren(...NHIP.map((ten, i) => tao('li', {},
      tao('button', { type: 'button', class: i < xaNhat && i !== nhip ? 'qua' : '', disabled: i > xaNhat, 'aria-current': i === nhip ? 'step' : false, 'aria-label': `Bước ${i + 1}: ${ten}`, onclick: () => toi(i) },
        tao('span', { class: 'cham' }, String(i + 1)), tao('span', { class: 'ten' }, ten)))));
  }
  async function toi(i, cuon = true) {
    const l = ++luot;
    nhip = i; xaNhat = Math.max(xaNhat, i);
    dung();
    const noi = await VE[i]();
    if (l !== luot) return;
    veThanh(); san.classList.remove('da-doan');
    san.replaceChildren(...noi.flat().filter(Boolean));
    hienDan(san);
    if (cuon) { san.focus({ preventScroll: true }); dau.scrollIntoView({ block: 'start' }); }
  }
  const tiep = (chu = 'Đi tiếp') => nut(chu, () => { keng(); toi(nhip + 1); });

  const VE = [
    // Nhìn cảnh, chọn một hình, nhân vật đáp lại đúng ý bé chọn rồi rủ đi thử
    () => {
      const [mo, ru] = t.toMo.loi, noi = tao('div', { class: 'noi-doan', 'aria-live': 'polite' }, thoai(mo)), di = tao('p', { class: 'giua nut-noi' });
      const nut3 = t.doan.luaChon.map((c, i) => tao('button', { class: 'the o-chon co-hinh', type: 'button', 'aria-pressed': 'false', onclick: () => chon(i) }, tao('img', { src: hinhDoan(id, i), alt: '', width: 360, height: 270 }), tao('span', {}, c)));
      function chon(i) {
        doan = i; ghiDoan(id, i); keng(520 + i * 80); nut3.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
        san.classList.add('da-doan'); noi.replaceChildren(loiThoai(ru.ai, TEN[ru.ai], `${t.doan.dap[i]} ${theoMuc(ru.cau)}`)); hienDan(noi);
        if (!di.firstChild) di.append(tiep('Mình thử xem!'));
      }
      return [
        tao('div', { class: 'canh-song' }, tao('img', { class: 'canh-tram', src: `tranh/canh/${t.toMo.canh}.webp`, alt: t.toMo.moTa })), noi,
        tao('div', { class: 'cau-doan' }, tao('h2', {}, t.doan.cauHoi), nutLoa(`${t.doan.cauHoi} ${t.doan.luaChon.join('. ')}.`)),
        tao('div', { class: 'lua-chon ba-hinh' }, nut3), di];
    },

    async () => {
      const cho = tao('div', { class: 'cho-tiep', 'aria-live': 'polite' });
      const cho2 = tao('div', { class: 'kham-pha' }); toKhoi(cho2);
      const { default: chay } = await import(`../kham-pha/${t.khamPha.module}.js`);
      let da = false;
      await chay(cho2, { thamSo: t.khamPha.thamSo, xong() {
        if (da) return;
        da = true; ghiSao(id, 'khamPha'); vui();
        cho.replaceChildren(tao('p', { class: 'giua' }, tiep('Vì sao lại thế nhỉ?')));
      } });
      return [cho2, cho];
    },

    () => {
      const cau = theoMuc(t.voLe);
      return [
        tao('h2', {}, 'À, ra là thế!'),
        nhinLai(),
        loiThoai('ong', 'Ông', cau.join(' ')),
        ...ngan(),
        tao('p', { class: 'giua' }, tiep('Chơi với ông nào'))];
    },

    async () => {
      const cho = tao('div', { class: 'cho-tiep', 'aria-live': 'polite' });
      const san2 = tao('div', { class: 'tro-choi' });
      const { default: chay } = await import(`../tro-choi/${t.choi.loai}.js`);
      let da = false;
      await chay(san2, { ...t.choi, ...theoMuc({ be: t.choi.deBe, lon: t.choi.deLon ?? t.choi.deBe }), xong() {
        if (da) return;
        da = true; ghiSao(id, 'choi'); vui();
        cho.replaceChildren(tao('p', { class: 'giua' }, tiep('Ra ngoài xem cây thật')));
      } });
      return [tao('h2', {}, t.choi.ten), san2, cho];
    },

    async () => { const phieu = (await taiJson('noi-dung/phieu.json')).find(p => p.tram === id); return [
      tao('h2', {}, 'Ra ngoài đời'),
      loiThoai('ong', 'Ông', theoMuc(t.ngoaiDoi.viec)),
      tao('p', { class: 'the do-nha' }, tao('strong', {}, 'Đố người nhà: '), `“${t.doan.cauHoi}” Xem ai đoán trúng nhé!`),
      tao('p', { class: 'the an-toan' }, tao('strong', {}, 'Nhớ nhé: '), t.ngoaiDoi.anToan),
      tao('p', { class: 'giua hang' },
        nut('Em làm rồi', () => { ghiSao(id, 'ngoaiDoi'); vui(); toi(5); }),
        nut('Để lúc khác', () => toi(5), false),
        phieu && tao('a', { class: 'nut', href: `#/phieu/${phieu.id}` }, 'In phiếu này'))]; },

    async () => {
      trao(id, t.qua);
      const the = await Promise.all(t.qua.theCay.map(c => taiJson(`noi-dung/cay/${c}.json`)));
      const n = saoCuaTram(id), moi = huyMoi();
      const toi3d = await loi3D(id);
      return [
        tao('h2', { class: 'giua' }, 'Góc vườn đã có màu!'),
        tao('p', { class: 'giua cac-sao', role: 'img', 'aria-label': `${n} trên 3 sao` }, [0, 1, 2].map(i => hinhSao(i < n))),
        n < 3 && tao('p', { class: 'giua phu' }, 'Sao còn lại đang chờ em. Lúc nào quay lại cũng được.'),
        loiThoai('ong', 'Ông', theoMuc(t.camOn)),
        tao('div', { class: 'qua-tang' }, the.map(c => tao('div', { class: 'the the-qua' },
          tao('img', { src: `tranh/cay/${c.id}.webp`, alt: '' }), tao('strong', {}, `Thẻ mới: ${c.ten}`)))),
        moi.length > 0 && tao('p', { class: 'giua huy-moi' }, tao('strong', {}, `Huy hiệu mới: ${moi.map(h => h.ten).join(', ')}`)),
        toi3d,
        tao('p', { class: 'giua hang' },
          tao('a', { class: 'nut chinh to', href: '#/vuon' }, 'Xem vườn của em'),
          tao('a', { class: 'nut', href: '#/so-tay' }, 'Mở sổ tay'),
          tao('a', { class: 'nut', href: `#/vung/${v.id}` }, 'Trạm khác'),
          xongVung(v) && tao('a', { class: 'nut chinh', href: `#/mung/${v.id}` }, 'Nhận giấy khen'))];
    },
  ];

  // Đặt hình bé đã đoán cạnh hình của điều vừa thấy
  function nhinLai() {
    const d = t.doan, o = (i, nhan) => tao('figure', {}, tao('figcaption', {}, nhan), tao('img', { src: hinhDoan(id, i), alt: '', width: 360, height: 270 }), tao('span', {}, d.luaChon[i]));
    return tao('div', { class: 'the nhin-lai' }, tao('div', { class: 'hai-hinh' }, doan !== null && doan !== d.dung && o(doan, 'Em đã đoán'), o(d.dung, doan === d.dung ? 'Em đoán trúng!' : 'Thật ra là')), tao('p', {}, d.nhinLai[doan ?? d.dung].replace(doan === null ? /^Đúng[^!]*! / : /^$/, '')));
  }

  function ngan() {
    const moSan = lay().muc === 'nguoi-lon';
    return [
      tao('details', { class: 'the ngan', ontoggle: e => e.target.open && ghiViec('hoi', id) }, tao('summary', {}, 'Vì sao nữa?'),
        t.viSaoNua.map(q => tao('div', { class: 'hoi-dap' }, tao('h3', {}, q.hoi), tao('p', {}, q.dap), nutLoa(`${q.hoi} ${q.dap}`)))),
      tao('details', { class: 'the ngan', open: moSan }, tao('summary', { onclick: e => !e.currentTarget.parentNode.open && ghiViec('daoSau', id) }, 'Đào sâu', laBe() ? tao('span', { class: 'phu' }, ' (dành cho anh chị và người lớn)') : null),
        t.daoSau.map(d => tao('p', {}, d)),
        tao('p', { class: 'phu' }, 'Nguồn:'),
        tao('ul', { class: 'phu' }, t.nguon.map(n => tao('li', {}, tao('a', { href: n.url, target: '_blank', rel: 'noopener' }, n.ten)))))];
  }

  const dau = tao('div', { class: 'dau-tram' },
    tao('a', { class: 'nut', href: `#/vung/${v.id}`, 'aria-label': `Quay lại ${v.ten}` }, 'Quay lại'),
    tao('h1', {}, t.ten));
  await toi(0, false);
  return tao('div', { class: 'man-tram' }, dau, thanh, san);
}

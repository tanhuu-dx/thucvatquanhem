// Chế độ khám phá tự do: chọn một phần của cây, xoay mô hình 3D, chạm vào chốt để đọc, kéo thanh để xem cây phản ứng.
import { tao, taiJson, nutLoa, theoMuc, laBe } from './chung.js';
import { ghiViec, daGhi } from '../loi/huy-hieu.js';
import { keng, vui, ngo } from '../loi/am-thanh.js';
import { lay } from '../loi/luu-tru.js';
import { lan, xongLan } from '../khong-gian/lan.js';
import { manChuyen, daXong } from './tham-hiem.js';

const taiDs = () => taiJson('noi-dung/kham-pha/danh-sach.json');
const nut = (chu, lam, o = {}) => tao('button', { class: 'nut', type: 'button', onclick: lam, ...o }, chu);
const daXem = (c, id) => daGhi('khamPha', `${c}:${id}`);

export async function manKhamPha(id) {
  const [ds, th] = await Promise.all([taiDs(), taiJson('noi-dung/kham-pha/tham-hiem.json')]);
  const muc = ds.canh.find(c => c.id === id), chuyen = th.chuyen.find(c => id === `chuyen-${c.id}`);
  return chuyen ? manChuyen(chuyen, th, (c, kenh) => canh3d(ds.canh.find(x => x.id === c), ds, kenh)) : muc ? canh3d(muc, ds) : chonCanh(ds, th);
}

function chonCanh(ds, th) {
  const theChuyen = (c, i) => tao('li', {}, tao('a', { class: 'the-chuyen', href: `#/kham-pha/chuyen-${c.id}` },
    tao('img', { src: `tranh/kham-pha/${c.anh}.webp`, alt: '', loading: i > 2 && 'lazy', width: 640, height: 440 }),
    tao('div', { class: 'noi' }, tao('h3', {}, c.ten), tao('p', {}, c.hoi), tao('span', { class: 'nhan' }, daXong(c.id) ? 'Đã đi, đi lại nhé' : `${c.buoc.length} chặng`))));
  const ke = th.chuyen.find(c => !daXong(c.id)) ?? th.chuyen[0];
  const the = c => {
    const n = c.diem.filter(d => daXem(c.id, d)).length;
    return tao('li', {}, tao('a', { class: 'the the-kp', href: `#/kham-pha/${c.id}` },
      tao('img', { src: `tranh/kham-pha/${c.id}.webp`, alt: '', loading: 'lazy', width: 640, height: 440 }),
      tao('div', { class: 'noi' }, tao('h4', {}, c.ten), tao('p', {}, c.hoi), n > 0 && tao('span', { class: 'nhan' }, `Đã xem ${n}/${c.diem.length}`))));
  };
  return tao('div', { class: 'chon-kp' },
    tao('div', { class: 'mo-kp' }, tao('img', { src: 'tranh/kham-pha/cay.webp', alt: '', width: 1280, height: 720 }),
      tao('div', { class: 'chu' }, tao('h1', {}, 'Thám hiểm bên trong cây'), tao('p', {}, 'Thu nhỏ lại, chui vào lá, lặn xuống rễ, bay cùng hạt. Đốm soi đường cho em!'),
        tao('a', { class: 'nut chinh to', href: `#/kham-pha/chuyen-${ke.id}` }, `Lên đường: ${ke.ten}`))),
    tao('section', {}, tao('h2', {}, 'Chuyến thám hiểm'), tao('p', {}, th.ghiChu), tao('ul', { class: 'ds-chuyen' }, th.chuyen.map(theChuyen))),
    tao('h2', { class: 'muc-kp' }, 'Tự do khám phá'), tao('p', {}, ds.mo),
    ds.nhom.map(n => tao('section', {}, tao('h3', { class: 'ten-nhom' }, n.ten), tao('ul', { class: 'ds-kp' }, n.canh.map(x => the(ds.canh.find(c => c.id === x)))))),
    tao('p', { class: 'phu' }, ds.ghiChu));
}

// Bảng nối các phần của một cây: năm phần đã ghé hay chưa, và từ phần đang xem đi được sang đâu
function ghepCay(id, ds, noi) {
  const phan = noi.phan.map(p => p.id); if (id !== noi.goc && !phan.includes(id)) return null;
  const nut_ = tao('section', { class: 'ghep-cay' }), ghe = p => ds.canh.find(c => c.id === p).diem.some(d => daXem(p, d));
  const ve = () => {
    const du = phan.every(ghe);
    nut_.replaceChildren(...[tao('h2', {}, noi.ten),
      tao('ul', { class: 'nam-phan' }, noi.phan.map(p => tao('li', {}, tao('a', { href: `#/kham-pha/${p.id}`, class: ghe(p.id) ? 'xem' : '', 'aria-current': p.id === id && 'page' }, tao('img', { src: `tranh/kham-pha/${p.id}.webp`, alt: '', width: 640, height: 440 }), tao('span', {}, p.ten), ghe(p.id) && tao('span', { class: 'an-di' }, ' (đã ghé)'))))),
      du && tao('p', { class: 'du-cay' }, theoMuc(noi.du)),
      noi.noi[id] && tao('p', {}, theoMuc(noi.loi)),
      noi.noi[id] && tao('ul', { class: 'loi-noi' }, noi.noi[id].map(n => tao('li', {}, tao('a', { href: `#/kham-pha/${n.den}`, class: n.duong }, tao('b', {}, `${noi.duong[n.duong]}: sang ${noi.phan.find(p => p.id === n.den).ten.toLowerCase()}`), tao('span', {}, theoMuc(n)))))),
      id !== noi.goc && tao('p', {}, tao('a', { class: 'nut', href: `#/kham-pha/${noi.goc}` }, 'Về cây chung'))].filter(Boolean));
  };
  ve(); return { nut: nut_, ve };
}

// kenh: khi cảnh nằm trong một chuyến thám hiểm, mọi việc bé làm được báo về cho chuyến đi
async function canh3d(muc, ds, kenh) {
  const id = muc.id, [tt, noi] = await Promise.all([taiJson(`noi-dung/kham-pha/${id}.json`), taiJson('noi-dung/kham-pha/noi.json')]);
  const san = tao('div', { class: 'san3d' }), cho = tao('p', { class: 'cho3d', role: 'status' }, 'Đang dựng mô hình…');
  const doc = tao('div', { class: 'doc3d', 'aria-live': 'polite' }), chuTin = tao('p', { class: 'tin3d', 'aria-live': 'polite', hidden: true });
  const dem = tao('span', { class: 'phu' });
  const s = { ...tt.s, ...kenh?.s }, ghep = kenh ? null : ghepCay(id, ds, noi);
  let may = null, dangChon = null, tinCu = '', dungTuChay = () => {};

  const chip = tt.diem.map(d => nut(d.ten, () => chon(dangChon === d.id ? null : d.id), { class: `nut chip ${daXem(id, d.id) ? 'xem' : ''}`, 'aria-pressed': 'false' }));
  function veDem() { const n = tt.diem.filter(d => daXem(id, d.id)).length; dem.textContent = n === tt.diem.length ? `Đã xem đủ ${n} phần` : `Đã xem ${n}/${tt.diem.length} phần`; }
  function chon(m, keu = true) {
    dangChon = m; const i = tt.diem.findIndex(d => d.id === m), d = tt.diem[i];
    chip.forEach((c, k) => c.setAttribute('aria-pressed', String(k === i)));
    if (d) {
      const truoc = tt.diem.every(x => daXem(id, x.id)); ghiViec('khamPha', `${id}:${m}`); chip[i].classList.add('xem'); ghep?.ve();
      const cau = theoMuc(d.tung?.[s[tt.tungTheo]] ?? d), het = tt.diem.every(x => daXem(id, x.id));
      doc.replaceChildren(...[tao('h2', {}, d.ten), tao('p', {}, cau), d.vi && tao('p', { class: 'vi3d' }, d.vi), d.toi && !kenh && tao('p', {}, tao('a', { class: 'nut chinh', href: `#/kham-pha/${d.toi}`, onclick: e => lanToi(e, m, d.toi) }, d.chuToi)), nutLoa(`${d.ten}. ${cau} ${d.vi ?? ''}`)].filter(Boolean));
      if (keu) het && !truoc ? vui() : keng(520 + i * 40);
      // Phần này chưa có ở thời điểm đang xem: đưa thanh thời gian tới lúc thấy được nó
      const luc = Array.isArray(d.luc) ? d.luc[s[tt.tungTheo]] : d.luc;
      if (keu && luc && may && !may.thay(m)) for (const k in luc) { dungTuChay(); datGia(k, luc[k]); }
      if (keu) may?.chon(m);
    } else { doc.replaceChildren(tao('p', {}, theoMuc(tt.mo)), nutLoa(theoMuc(tt.mo))); may?.veLai(); }
    veDem();
    if (keu) { bang.scrollTo?.({ top: 0 }); if (m) kenh?.xay({ cham: m, ten: d.ten }); }
  }
  // Chui vào phần đang xem để sang cảnh nằm bên trong nó
  async function lanToi(e, m, den) { if (e.ctrlKey || e.metaKey || !may) return; e.preventDefault(); keng(240, 0.5); may.lanVao(m); lan((await taiJson(`noi-dung/kham-pha/${den}.json`)).nen[1], () => { location.hash = `#/kham-pha/${den}`; }); }
  function doiTin() {
    const k = may?.tin(); if (k === null) { tinCu = ''; chuTin.hidden = true; } if (!k || k === tinCu) return; tinCu = k;
    chuTin.hidden = !tt.tin?.[k]; if (tt.tin?.[k]) chuTin.textContent = theoMuc(tt.tin[k]);
  }
  const dat = (k, v) => { s[k] = v; may?.dat(k, v); doiTin(); kenh?.xay({ dat: k, gia: v, s }); };
  const lam = (ten, chay = true) => { keng(300, 0.2); if (chay) may?.lam(ten); const c = tt.tin?.[ten]; if (c) { tinCu = ten; chuTin.hidden = false; chuTin.textContent = theoMuc(c); } kenh?.xay({ lam: ten, s }); };

  const dieuKhien = (tt.dieuKhien ?? []).map(d => {
    if (d.loai === 'thanh') {
      const ma = `dk-${d.id}`, ra = tao('output', { for: ma });
      const o = tao('input', { id: ma, type: 'range', min: 0, max: 1, step: 0.005, value: s[d.id], oninput: () => { dungTuChay(); dat(d.id, +o.value); doi(); } });
      const doi = () => { const c = d.mocTheo ? d.mocTheo[s[d.theo]] : d.moc; const m = [...c].reverse().find(x => +o.value >= x[0] - 1e-6); ra.textContent = m[1]; o.setAttribute('aria-valuetext', m[1]); };
      doi(); o.capNhatMoc = doi; o.datGia = v => { o.value = v; dat(d.id, v); doi(); };
      let hen = 0; const chay = d.tuChay && nut('Tự chạy', () => {
        if (hen) return dungTuChay(); let v = +o.value >= 0.995 ? 0 : +o.value; chay.textContent = 'Dừng lại'; if (dangChon) chon(null, false); let t0 = performance.now();
        const b = () => { const t = performance.now(); v = Math.min(1, v + (t - t0) / 1000 / d.tuChay); t0 = t; o.datGia(v); if (v >= 1 || !san.isConnected) dungTuChay(); else hen = requestAnimationFrame(b); }; hen = requestAnimationFrame(b);
      });
      if (chay) dungTuChay = () => { cancelAnimationFrame(hen); hen = 0; chay.textContent = 'Tự chạy'; };
      return tao('div', { class: 'dk3d', 'data-dk': d.id }, tao('div', { class: 'dau-dk' }, tao('label', { for: ma }, d.ten), ra), tao('div', { class: 'hang-dk' }, o, chay || null));
    }
    if (d.loai === 'bat') {
      const chonNut = i => { dungTuChay(); ds2.forEach((x, k) => x.setAttribute('aria-pressed', String(k === i))); dat(d.id, i); keng(440 + i * 90); for (const o of bang.querySelectorAll('input[type=range]')) { if (d.veDau) o.datGia(0); o.capNhatMoc(); } if (tt.tungTheo === d.id && dangChon) chon(dangChon, false); }, ds2 = d.chon.map((c, i) => nut(c, () => chonNut(i), { 'aria-pressed': String(s[d.id] === i) })); ds2.forEach((x, i) => { x.dat = () => chonNut(i); });
      return tao('div', { class: 'dk3d', 'data-dk': d.id, role: 'group', 'aria-label': d.ten }, tao('div', { class: 'dau-dk' }, tao('span', {}, d.ten)), tao('div', { class: 'doan3d' }, ds2));
    }
    return tao('div', { class: 'dk3d', 'data-dk': d.id }, nut(d.ten, () => lam(d.id), { class: 'nut chinh' }));
  });

  // Đố em: đoán trước, rồi cho cảnh diễn ra câu trả lời
  const doEm = (d, k) => { const ra = tao('p', { class: 'giai', 'aria-live': 'polite' }), o = tao('div', { class: 'do-em' }, tao('p', {}, tao('strong', {}, d.hoi)), tao('div', { class: 'doan3d' }, tron(d.chon.map((c, i) => nut(c, e => {
    const dung = i === d.dung; e.currentTarget.classList.add(dung ? 'dung' : 'chua'); if (!dung) { ngo(); ra.textContent = 'Chưa phải. Em đoán lại xem!'; return; }
    vui(); ghiViec('khamPha', `${id}:do-${k}`); for (const b of o.querySelectorAll('.doan3d button')) b.disabled = true; ra.textContent = d.giai;
    if (d.dat || d.xem) o.append(nut('Xem trên hình', () => { dungTuChay(); for (const q in d.dat) datGia(q, d.dat[q]); chon(d.xem ?? null); if (innerWidth < 861) goc.scrollIntoView({ block: 'start' }); }, { class: 'nut chinh' }));
  })))), ra); return o; };
  const datGia = (k, v) => { const o = goc.querySelector(`#dk-${k}`); if (o) return o.datGia(v); const b = goc.querySelectorAll(`[data-dk="${k}"] .doan3d button`)[v]; b ? b.dat() : dat(k, v); };

  const i = ds.canh.findIndex(c => c.id === id), ke = ds.canh[(i + 1) % ds.canh.length];
  const bang = tao('div', { class: 'bang3d' },
    kenh ? kenh.the : tao('div', { class: 'dau3d' }, tao('h1', {}, tt.ten), dem), doc,
    tao('div', { class: 'cac-chip', role: 'group', 'aria-label': 'Các phần để xem' }, chip),
    dieuKhien.length > 0 && tao('section', { class: 'thu3d' }, tao('h2', {}, 'Thử xem'), tt.loiThu && tao('p', {}, theoMuc(tt.loiThu)), dieuKhien, chuTin),
    ghep?.nut,
    !kenh && tt.do?.length > 0 && tao('section', { class: 'cac-do' }, tao('h2', {}, 'Đố em'), tt.do.map(doEm)),
    tt.anToan && tao('p', { class: 'the an-toan' }, tao('strong', {}, 'Nhớ nhé: '), tt.anToan),
    !kenh && tt.ds && tao('section', {}, tao('h2', {}, tt.ds.ten), tao('ul', { class: 'ds-doc' }, tt.ds.cay.map(c => tao('li', {}, tao('img', { src: `tranh/${c.tranh}`, alt: '', loading: 'lazy' }), tao('div', {}, tao('h3', {}, c.ten), tao('p', {}, theoMuc(c))))))),
    !kenh && tao('details', { class: 'ngan', open: lay().muc === 'nguoi-lon' }, tao('summary', {}, 'Đào sâu', laBe() && tao('span', { class: 'phu' }, ' (cho anh chị và người lớn)')),
      tt.daoSau.map(d => tao('p', {}, d)), tao('p', { class: 'phu' }, 'Nguồn:'), tao('ul', { class: 'phu' }, tt.nguon.map(n => tao('li', {}, tao('a', { href: n.url, target: '_blank', rel: 'noopener' }, n.ten))))),
    tao('p', { class: 'phu' }, tt.luuY ?? 'Mô hình vẽ phóng to, màu tô cho dễ phân biệt.'),
    !kenh && tao('p', { class: 'hang' }, tao('a', { class: 'nut', href: '#/kham-pha' }, 'Chủ đề khác'), tao('a', { class: 'nut chinh', href: `#/kham-pha/${ke.id}` }, `Tiếp: ${ke.ten}`)));

  const nutChay = nut('', () => { may.chay(!may.dangChay()); veNutChay(); }, { class: 'nut tron3d' });
  const veNutChay = () => { nutChay.replaceChildren(hinhNut(may.dangChay() ? 'dung' : 'chay')); nutChay.setAttribute('aria-label', may.dangChay() ? 'Dừng chuyển động' : 'Cho chuyển động'); nutChay.title = nutChay.getAttribute('aria-label'); };
  const cu = (h, ten, lam) => { const b = nut(hinhNut(h), lam, { class: `nut tron3d ${h === 'trai' || h === 'phai' ? 'xoay' : ''}`, 'aria-label': ten, title: ten }); return b; };
  const dungCu = tao('div', { class: 'dung-cu', hidden: true }, cu('trai', 'Xoay sang trái', () => may.xoay(0.5)), cu('phai', 'Xoay sang phải', () => may.xoay(-0.5)), cu('cong', 'Lại gần', () => may.phong(0.75)), cu('tru', 'Ra xa', () => may.phong(1.33)), cu('ve', 'Về góc nhìn đầu', () => { chon(null); dungTuChay(); for (const k in tt.veDau) datGia(k, tt.veDau[k]); }), nutChay);
  const goc = tao('div', { class: 'man3d' }, tao('div', { class: 'khung3d', style: `--nen1:${tt.nen[0]};--nen2:${tt.nen[1]}` }, san, cho, tao('a', { class: 'nut ve3d', href: '#/kham-pha' }, 'Quay lại'), dungCu), bang);

  // Chỉ tải thư viện 3D khi mở cảnh; rời màn thì dọn sạch bộ nhớ đồ họa
  let roi = false; const don = () => { roi = true; dungTuChay(); may?.huy(); may = null; removeEventListener('hashchange', don); }; addEventListener('hashchange', don);
  if (kenh) Object.assign(kenh, { don, dat: datGia, veDau: () => chon(null, false), dom: x => may?.dom(x), hien: x => [].concat(x).map(k => goc.querySelector(`[data-dk="${k}"]`)), noiThu: () => goc.querySelector('.thu3d') });
  (async () => {
    try {
      const [{ dungMay, coWebgl }, m] = await Promise.all([import('../khong-gian/may-dung.js'), import(`../khong-gian/canh/${id}.js`)]);
      if (!coWebgl()) throw new Error('không có WebGL2');
      while (!san.isConnected && !roi) await new Promise(requestAnimationFrame);
      if (roi) return;
      await new Promise(x => setTimeout(x, 30));
      may = dungMay(san, m.default, { tt: { ...tt, s }, khiChon: chon, khiLam: x => lam(x, false), khiDat: (k, v) => { dungTuChay(); datGia(k, v); }, khiDung: () => { cho.hidden = true; dungCu.hidden = false; xongLan(); kenh?.san?.(); } });
      if (location.search.includes('kiem')) window.__may = may;
      veNutChay(); if (dangChon) may.chon(dangChon); doiTin();
    } catch (loi) {
      console.warn(loi); xongLan(); if (roi) return;
      cho.replaceChildren(tao('img', { src: `tranh/kham-pha/${id}.webp`, alt: '' }), 'Máy này chưa dựng được hình 3D. Em xem ảnh và đọc các phần bên cạnh nhé.'); cho.classList.add('khong3d');
      // Không có mô hình thì nút thử không diễn được gì; trong chuyến thám hiểm vẫn giữ để đi tiếp
      if (!kenh) goc.querySelector('.thu3d')?.replaceChildren(tao('p', { class: 'phu' }, 'Phần Thử xem chỉ chạy khi máy có hình 3D.'));
    }
  })();
  chon(null, false);
  return goc;
}

// Trộn thứ tự đáp án để đáp án đúng không nằm mãi một chỗ
const tron = m => { for (let i = m.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [m[i], m[j]] = [m[j], m[i]]; } return m; };

const NET = { cong: 'M12 5v14M5 12h14', tru: 'M5 12h14', ve: 'M4 11l8-7 8 7M6 10v9h12v-9', dung: 'M8 5v14M16 5v14', chay: 'M8 5l11 7-11 7z', trai: 'M9 5L4 10l5 5M4 10h10a6 6 0 0 1 0 12h-2', phai: 'M15 5l5 5-5 5M20 10H10a6 6 0 0 0 0 12h2' };
function hinhNut(ten) { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); s.innerHTML = `<path d="${NET[ten]}"/>`; return s; }

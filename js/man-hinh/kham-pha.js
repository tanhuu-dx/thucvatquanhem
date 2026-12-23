// Chế độ khám phá tự do: chọn một phần của cây, xoay mô hình 3D, chạm vào chốt để đọc, kéo thanh để xem cây phản ứng.
import { tao, taiJson, nutLoa, theoMuc, laBe } from './chung.js';
import { ghiViec, daGhi } from '../loi/huy-hieu.js';
import { keng, vui } from '../loi/am-thanh.js';
import { lay } from '../loi/luu-tru.js';

const taiDs = () => taiJson('noi-dung/kham-pha/danh-sach.json');
const nut = (chu, lam, o = {}) => tao('button', { class: 'nut', type: 'button', onclick: lam, ...o }, chu);
const daXem = (c, id) => daGhi('khamPha', `${c}:${id}`);

export async function manKhamPha(id) {
  const ds = await taiDs();
  const muc = ds.canh.find(c => c.id === id);
  return muc ? canh3d(muc, ds) : chonCanh(ds);
}

function chonCanh(ds) {
  const the = c => {
    const n = c.diem.filter(d => daXem(c.id, d)).length;
    return tao('li', {}, tao('a', { class: 'the the-kp', href: `#/kham-pha/${c.id}` },
      tao('img', { src: `tranh/kham-pha/${c.id}.webp`, alt: '', loading: 'lazy', width: 640, height: 440 }),
      tao('div', { class: 'noi' }, tao('h3', {}, c.ten), tao('p', {}, c.hoi), n > 0 && tao('span', { class: 'nhan' }, `Đã xem ${n}/${c.diem.length}`))));
  };
  return tao('div', { class: 'chon-kp' },
    tao('div', { class: 'mo-kp' }, tao('img', { src: 'tranh/kham-pha/cay.webp', alt: '', width: 1280, height: 720 }),
      tao('div', { class: 'chu' }, tao('h1', {}, 'Khám phá bên trong cây'), tao('p', {}, ds.mo),
        tao('a', { class: 'nut chinh to', href: '#/kham-pha/cay' }, 'Bắt đầu từ cả cây'))),
    ds.nhom.map(n => tao('section', {}, tao('h2', {}, n.ten), tao('ul', { class: 'ds-kp' }, n.canh.map(x => the(ds.canh.find(c => c.id === x)))))),
    tao('p', { class: 'phu' }, ds.ghiChu));
}

async function canh3d(muc, ds) {
  const id = muc.id, tt = await taiJson(`noi-dung/kham-pha/${id}.json`);
  const san = tao('div', { class: 'san3d' }), cho = tao('p', { class: 'cho3d', role: 'status' }, 'Đang dựng mô hình…');
  const doc = tao('div', { class: 'doc3d', 'aria-live': 'polite' }), chuTin = tao('p', { class: 'tin3d', 'aria-live': 'polite', hidden: true });
  const dem = tao('span', { class: 'phu' });
  const s = { ...tt.s };
  let may = null, dangChon = null, tinCu = '', dungTuChay = () => {};

  const chip = tt.diem.map(d => nut(d.ten, () => chon(dangChon === d.id ? null : d.id), { class: `nut chip ${daXem(id, d.id) ? 'xem' : ''}`, 'aria-pressed': 'false' }));
  function veDem() { const n = tt.diem.filter(d => daXem(id, d.id)).length; dem.textContent = n === tt.diem.length ? `Đã xem đủ ${n} phần` : `Đã xem ${n}/${tt.diem.length} phần`; }
  function chon(m, keu = true) {
    dangChon = m; const i = tt.diem.findIndex(d => d.id === m), d = tt.diem[i];
    chip.forEach((c, k) => c.setAttribute('aria-pressed', String(k === i)));
    if (d) {
      const truoc = tt.diem.every(x => daXem(id, x.id)); ghiViec('khamPha', `${id}:${m}`); chip[i].classList.add('xem');
      const cau = theoMuc(d.tung?.[s[tt.tungTheo]] ?? d), het = tt.diem.every(x => daXem(id, x.id));
      doc.replaceChildren(...[tao('h2', {}, d.ten), tao('p', {}, cau), d.toi && tao('p', {}, tao('a', { class: 'nut chinh', href: `#/kham-pha/${d.toi}` }, d.chuToi)), nutLoa(`${d.ten}. ${cau}`)].filter(Boolean));
      if (keu) het && !truoc ? vui() : keng(520 + i * 40);
      // Phần này chưa có ở thời điểm đang xem: đưa thanh thời gian tới lúc thấy được nó
      const luc = Array.isArray(d.luc) ? d.luc[s[tt.tungTheo]] : d.luc;
      if (keu && luc && may && !may.thay(m)) for (const k in luc) { dungTuChay(); document.getElementById(`dk-${k}`)?.datGia(luc[k]); }
      if (keu) may?.chon(m);
    } else { doc.replaceChildren(tao('p', {}, theoMuc(tt.mo)), nutLoa(theoMuc(tt.mo))); may?.veLai(); }
    veDem();
    if (keu) bang.scrollTo?.({ top: 0 });
  }
  function doiTin() {
    const k = may?.tin(); if (k === tinCu || (!k && k !== undefined)) return; if (!k) return; tinCu = k;
    chuTin.hidden = !tt.tin?.[k]; if (tt.tin?.[k]) chuTin.textContent = theoMuc(tt.tin[k]);
  }
  const dat = (k, v) => { s[k] = v; may?.dat(k, v); doiTin(); };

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
      return tao('div', { class: 'dk3d' }, tao('div', { class: 'dau-dk' }, tao('label', { for: ma }, d.ten), ra), tao('div', { class: 'hang-dk' }, o, chay || null));
    }
    if (d.loai === 'bat') {
      const ds2 = d.chon.map((c, i) => nut(c, () => { dungTuChay(); ds2.forEach((x, k) => x.setAttribute('aria-pressed', String(k === i))); dat(d.id, i); keng(440 + i * 90); for (const o of bang.querySelectorAll('input[type=range]')) { if (d.veDau) o.datGia(0); o.capNhatMoc(); } if (tt.tungTheo === d.id && dangChon) chon(dangChon, false); }, { 'aria-pressed': String(s[d.id] === i) }));
      return tao('div', { class: 'dk3d', role: 'group', 'aria-label': d.ten }, tao('div', { class: 'dau-dk' }, tao('span', {}, d.ten)), tao('div', { class: 'doan3d' }, ds2));
    }
    return tao('div', { class: 'dk3d' }, nut(d.ten, () => { keng(300, 0.2); may?.lam(d.id); const c = tt.tin?.[d.id]; if (c) { tinCu = d.id; chuTin.hidden = false; chuTin.textContent = theoMuc(c); } }, { class: 'nut chinh' }));
  });

  const i = ds.canh.findIndex(c => c.id === id), ke = ds.canh[(i + 1) % ds.canh.length];
  const bang = tao('div', { class: 'bang3d' },
    tao('div', { class: 'dau3d' }, tao('h1', {}, tt.ten), dem), doc,
    tao('div', { class: 'cac-chip', role: 'group', 'aria-label': 'Các phần để xem' }, chip),
    dieuKhien.length > 0 && tao('section', { class: 'thu3d' }, tao('h2', {}, 'Thử xem'), tt.loiThu && tao('p', {}, theoMuc(tt.loiThu)), dieuKhien, chuTin),
    tt.anToan && tao('p', { class: 'the an-toan' }, tao('strong', {}, 'Nhớ nhé: '), tt.anToan),
    tt.ds && tao('section', {}, tao('h2', {}, tt.ds.ten), tao('ul', { class: 'ds-doc' }, tt.ds.cay.map(c => tao('li', {}, tao('img', { src: `tranh/${c.tranh}.svg`, alt: '', loading: 'lazy' }), tao('div', {}, tao('h3', {}, c.ten), tao('p', {}, theoMuc(c))))))),
    tao('details', { class: 'ngan', open: lay().muc === 'nguoi-lon' }, tao('summary', {}, 'Đào sâu', laBe() && tao('span', { class: 'phu' }, ' (cho anh chị và người lớn)')),
      tt.daoSau.map(d => tao('p', {}, d)), tao('p', { class: 'phu' }, 'Nguồn:'), tao('ul', { class: 'phu' }, tt.nguon.map(n => tao('li', {}, tao('a', { href: n.url, target: '_blank', rel: 'noopener' }, n.ten))))),
    tao('p', { class: 'phu' }, tt.luuY ?? 'Mô hình vẽ phóng to, màu tô cho dễ phân biệt.'),
    tao('p', { class: 'hang' }, tao('a', { class: 'nut', href: '#/kham-pha' }, 'Chủ đề khác'), tao('a', { class: 'nut chinh', href: `#/kham-pha/${ke.id}` }, `Tiếp: ${ke.ten}`)));

  const nutChay = nut('', () => { may.chay(!may.dangChay()); veNutChay(); }, { class: 'nut tron3d' });
  const veNutChay = () => { nutChay.replaceChildren(hinhNut(may.dangChay() ? 'dung' : 'chay')); nutChay.setAttribute('aria-label', may.dangChay() ? 'Dừng chuyển động' : 'Cho chuyển động'); nutChay.title = nutChay.getAttribute('aria-label'); };
  const cu = (h, ten, lam) => { const b = nut(hinhNut(h), lam, { class: `nut tron3d ${h === 'trai' || h === 'phai' ? 'xoay' : ''}`, 'aria-label': ten, title: ten }); return b; };
  const dungCu = tao('div', { class: 'dung-cu', hidden: true }, cu('trai', 'Xoay sang trái', () => may.xoay(0.5)), cu('phai', 'Xoay sang phải', () => may.xoay(-0.5)), cu('cong', 'Lại gần', () => may.phong(0.75)), cu('tru', 'Ra xa', () => may.phong(1.33)), cu('ve', 'Về góc nhìn đầu', () => chon(null)), nutChay);
  const goc = tao('div', { class: 'man3d' }, tao('div', { class: 'khung3d', style: `--nen1:${tt.nen[0]};--nen2:${tt.nen[1]}` }, san, cho, tao('a', { class: 'nut ve3d', href: '#/kham-pha' }, 'Quay lại'), dungCu), bang);

  // Chỉ tải thư viện 3D khi mở cảnh; rời màn thì dọn sạch bộ nhớ đồ họa
  let roi = false; addEventListener('hashchange', () => { roi = true; dungTuChay(); may?.huy(); may = null; }, { once: true });
  (async () => {
    try {
      const [{ dungMay, coWebgl }, m] = await Promise.all([import('../khong-gian/may-dung.js'), import(`../khong-gian/canh/${id}.js`)]);
      if (!coWebgl()) throw new Error('không có WebGL2');
      while (!san.isConnected && !roi) await new Promise(requestAnimationFrame);
      if (roi) return;
      await new Promise(x => setTimeout(x, 30));
      may = dungMay(san, m.default, { tt: { ...tt, s }, khiChon: chon, khiDung: () => { cho.hidden = true; dungCu.hidden = false; } });
      if (location.search.includes('kiem')) window.__may = may;
      veNutChay(); if (dangChon) may.chon(dangChon); doiTin();
    } catch (loi) {
      console.warn(loi); if (roi) return;
      cho.replaceChildren(tao('img', { src: `tranh/kham-pha/${id}.webp`, alt: '' }), 'Máy này chưa dựng được hình 3D. Em xem ảnh và đọc các phần bên cạnh nhé.'); cho.classList.add('khong3d');
    }
  })();
  chon(null, false);
  return goc;
}

const NET = { cong: 'M12 5v14M5 12h14', tru: 'M5 12h14', ve: 'M4 11l8-7 8 7M6 10v9h12v-9', dung: 'M8 5v14M16 5v14', chay: 'M8 5l11 7-11 7z', trai: 'M9 5L4 10l5 5M4 10h10a6 6 0 0 1 0 12h-2', phai: 'M15 5l5 5-5 5M20 10H10a6 6 0 0 0 0 12h2' };
function hinhNut(ten) { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); s.innerHTML = `<path d="${NET[ten]}"/>`; return s; }

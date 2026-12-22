// Trạm 1.2: lắp cây cà chua từ năm bộ phận, hỏi việc từng bộ phận, rồi thử gió khi có rễ và không rễ.
import { tao, taiTranh, bongThoai } from '../man-hinh/chung.js';
import { keoTha } from '../loi/keo-tha.js';
import { keng, ngo } from '../loi/am-thanh.js';

const NS = 'http://www.w3.org/2000/svg';
// Vị trí ô đích theo phần trăm khung cây, và tâm (toạ độ tranh) để đặt tạm bộ phận lắp sai
const DICH = {
  dat: { x: 50, y: 84, tam: [200, 430] }, than: { x: 50, y: 50, tam: [200, 230] },
  la: { x: 21, y: 46, tam: [90, 210] }, canh: { x: 79, y: 34, tam: [300, 140] },
};
const DUNG = { re: ['dat'], than: ['than'], la: ['la'], hoa: ['canh'], qua: ['canh'] };
// Khung nhìn của từng bộ phận khi nằm trong khay
const KHUNG = { re: '90 345 226 160', than: '140 50 130 310', la: '10 -44 330 370', hoa: '250 44 105 125', qua: '236 240 124 112' };

export default async function lapCay(khung, { thamSo: c, xong }) {
  const cay = await taiTranh('tranh/cay/ca-chua.svg');
  cay.setAttribute('class', 'cay-lap');
  cay.setAttribute('aria-hidden', 'true');
  const nhom = {};
  for (const id of Object.keys(DUNG)) { nhom[id] = cay.querySelector(`#${id}`); nhom[id].removeAttribute('id'); nhom[id].classList.add('bo-phan', 'an'); }
  const dat = document.createElementNS(NS, 'path');
  dat.setAttribute('d', 'M-400 356Q-100 340 200 356T800 352V700H-400z'); dat.setAttribute('fill', '#8a5a3b');
  cay.prepend(dat);
  const goc = document.createElementNS(NS, 'g'); goc.setAttribute('class', 'ca-cay');
  goc.append(...Object.values(nhom)); cay.append(goc);

  const mam = bongThoai('mam', 'Mầm', c.moDau);
  const san = tao('div', { class: 'san-cay' }, cay, ...Object.entries(DICH).map(([id, d]) =>
    tao('button', { class: 'o-dich', type: 'button', 'data-dich': id, style: `left:${d.x}%;top:${d.y}%`, 'aria-label': c.tenDich[id] })));
  const veNho = id => { const s = document.createElementNS(NS, 'svg'); s.setAttribute('viewBox', KHUNG[id]); s.setAttribute('aria-hidden', 'true'); const g = nhom[id].cloneNode(true); g.setAttribute('class', ''); s.append(g); return s; };
  const khay = tao('div', { class: 'khay khay-cay', role: 'group', 'aria-label': 'Các bộ phận' }, c.thuTuKhay.map(id =>
    tao('button', { class: 'mon', type: 'button', 'data-vat': id, 'aria-pressed': 'false' }, veNho(id), c.ten[id])));
  const duoi = tao('div', { class: 'duoi-cay' }, khay);
  khung.append(mam.el, tao('div', { class: 'ban-lap' }, san, duoi));

  const daLap = new Set();
  function datSai(id, dich) {
    const [x, y] = DICH[dich].tam, k = KHUNG[id].split(' ').map(Number);
    const tam = document.createElementNS(NS, 'g');
    tam.setAttribute('transform', `translate(${x - k[0] - k[2] / 2} ${y - k[1] - k[3] / 2})`);
    const trong = nhom[id].cloneNode(true);
    trong.setAttribute('class', `lap-sai sai-${id}`);
    tam.append(trong); goc.append(tam);
    setTimeout(() => tam.remove(), 2200);
  }
  keoTha({
    khung,
    khiChon(vat) { keng(500, 0.08); mam.noi(c.hoiCho[vat.dataset.vat]); },
    khiTha(vat, o) {
      const id = vat.dataset.vat, dich = o.dataset.dich;
      if (!DUNG[id].includes(dich)) { ngo(); datSai(id, dich); mam.noi(c.phanUng[id][dich]); return; }
      if (['la', 'hoa', 'qua'].includes(id) && !daLap.has('than')) { ngo(); datSai(id, dich); mam.noi(c.chuaCoThan[id]); return; }
      daLap.add(id); keng(720, 0.2);
      nhom[id].classList.remove('an'); nhom[id].classList.add('moc');
      mam.noi(c.lapDung[id]);
      if (DUNG[id].every(d => Object.keys(DUNG).filter(k => DUNG[k].includes(d)).every(k => daLap.has(k)))) o.remove();
      const ke = vat.nextElementSibling ?? vat.previousElementSibling;
      vat.remove(); ke?.focus({ preventScroll: true });
      if (daLap.size === 5) setTimeout(hoiViec, 1500);
    },
  });

  // Phần hai: chạm từng bộ phận để biết bạn ấy làm gì
  function hoiViec() {
    if (!khung.isConnected) return;
    mam.noi(c.moiHoi);
    const daHoi = new Set();
    duoi.replaceChildren(tao('div', { class: 'khay khay-cay', role: 'group', 'aria-label': 'Hỏi việc của từng bộ phận' }, c.thuTuKhay.map(id =>
      tao('button', { class: 'mon', type: 'button', onclick: e => {
        keng(600, 0.1); mam.noi(c.viec[id]);
        for (const g of Object.values(nhom)) g.classList.remove('moc', 'noi-bat');
        void cay.getBoundingClientRect(); nhom[id].classList.add('noi-bat');
        e.currentTarget.classList.add('da-hoi'); daHoi.add(id);
        if (daHoi.size === 5 && !duoi.querySelector('.sang-gio')) duoi.append(tao('button', { class: 'nut chinh to sang-gio', type: 'button', onclick: thuGio }, c.nutSangGio));
      } }, veNho(id), c.ten[id]))));
  }

  // Phần ba: thí nghiệm gió, có rễ và không có rễ
  function thuGio() {
    for (const g of Object.values(nhom)) g.classList.remove('noi-bat');
    mam.noi(c.gio.mo);
    const daThu = new Set();
    let hen;
    const thoi = coRe => () => {
      clearTimeout(hen);
      nhom.re.classList.toggle('an', !coRe);
      goc.classList.remove('dung-gio', 'do'); san.classList.remove('co-gio'); void san.offsetWidth;
      goc.classList.add(coRe ? 'dung-gio' : 'do'); san.classList.add('co-gio');
      keng(coRe ? 440 : 220, 0.4);
      hen = setTimeout(() => {
        mam.noi(coRe ? c.gio.coRe : c.gio.khongRe); san.classList.remove('co-gio');
        daThu.add(coRe);
        if (daThu.size === 2) { mam.noi(c.gio.ket); xong(); }
      }, 1800);
    };
    duoi.replaceChildren(tao('div', { class: 'nut-gio' },
      tao('button', { class: 'nut to', type: 'button', onclick: thoi(true) }, c.gio.nutCoRe),
      tao('button', { class: 'nut to', type: 'button', onclick: thoi(false) }, c.gio.nutKhongRe)));
    duoi.querySelector('button').focus({ preventScroll: true });
  }
}

// Trạm 2.3: kéo thanh ngày xem hai chậu không được tưới, cắt lá ra so, rồi tự ghép một cây sống được mười hai ngày trên cát.
import { tao, bongThoai } from '../man-hinh/chung.js';
import { hinh } from '../loi/to-khoi.js';
import { keng, ngo, vui } from '../loi/am-thanh.js';

const NS = 'http://www.w3.org/2000/svg';
const svgNho = (vb, lop, nhan, b) => { const s = document.createElementNS(NS, 'svg'); s.setAttribute('viewBox', vb); s.setAttribute('class', lop); s.setAttribute('role', 'img'); s.setAttribute('aria-label', nhan); s.innerHTML = b; return s; };
const MONG = '<path d="M14 62Q100 34 186 62 100 78 14 62z" fill="#5f9a45"/><path d="M20 62Q100 42 180 62 100 71 20 62z" fill="#b9dc92"/><ellipse cx="100" cy="60" rx="9" ry="6" fill="#58b4e0"/>';
const DAY = '<path d="M10 40Q100 -4 190 40 176 104 100 108 24 104 10 40z" fill="#5f9c74"/><path d="M24 44Q100 10 176 44 162 92 100 96 38 92 24 44z" fill="#cfeef5"/>' + [[60, 50], [100, 40], [140, 50], [80, 70], [120, 70], [100, 86]].map(([x, y]) => `<path d="M${x} ${y - 9}q-9 14 0 18 9 -4 0 -18z" fill="#58b4e0"/>`).join('');

export default function nangLau(khung, { thamSo: c, xong }) {
  const mam = bongThoai('mam', 'Mầm', c.moDau), san = tao('div', { class: 'san-nang' }), nut = tao('div', { class: 'nut-gio hai' });
  khung.append(mam.el, san, nut);
  const anh = c.hai.map(h => tao('img', { src: `tranh/cay/${h.id}-vuon.webp`, alt: '' }));
  const nhan = c.hai.map(h => tao('span', { class: 'ten-noi' }, h.ten));
  const keo = tao('input', { type: 'range', min: '0', max: '14', step: '1', value: '0', 'aria-label': 'Số ngày không mưa', oninput: ngay });
  const so = tao('strong', {}, 'Ngày 0');
  let den = false;
  san.append(...c.hai.map((h, i) => tao('div', { class: 'chau-nang' }, anh[i], nhan[i])));
  nut.append(tao('label', { class: 'thanh-keo ca-hang' }, so, keo, tao('span', {}, 'Ngày 14')));
  function ngay() {
    const n = +keo.value; so.textContent = `Ngày ${n}`; keo.setAttribute('aria-valuetext', `Ngày ${n}`);
    const kho = [Math.min(1, n / 7), Math.max(0, (n - 8) / 6) * 0.22];
    anh.forEach((a, i) => { a.style.transform = `scaleY(${1 - kho[i] * 0.45}) skewX(${kho[i] * 16}deg)`; a.style.filter = `sepia(${kho[i]}) saturate(${1 - kho[i] * 0.4}) brightness(${1 - kho[i] * 0.12})`; });
    san.style.setProperty('--nang-gat', n / 14);
    mam.noi(c.ngay.findLast(x => n >= x.tu).noi);
    if (n === 14 && !den) { den = true; ngo(); nut.append(tao('button', { class: 'nut chinh to ca-hang', type: 'button', onclick: catLa }, c.nutCat)); }
  }
  function catLa() {
    keng(560, 0.15); mam.noi(c.catLa);
    san.replaceChildren(...c.hai.map((h, i) => tao('div', { class: 'chau-nang' }, svgNho('0 0 200 120', 'la-cat', h.ta, i ? DAY : MONG), tao('span', { class: 'ten-noi' }, h.ten))));
    nut.replaceChildren(tao('button', { class: 'nut chinh to ca-hang', type: 'button', onclick: ghep }, c.nutGhep));
    nut.firstChild.focus({ preventScroll: true });
  }

  function ghep() {
    const chon = {}; let lan = 0;
    mam.noi(c.ghep.moDau); san.classList.add('dinh'); nut.classList.add('gon');
    const tran = tao('div', { class: 'ghep-cay' }), chay = tao('button', { class: 'nut chinh to ca-hang', type: 'button', disabled: true, onclick: thu }, c.ghep.nutThu);
    san.replaceChildren(tran);
    nut.replaceChildren(...c.ghep.phan.map(p => tao('div', { class: 'the phan-ghep', role: 'group', 'aria-label': p.ten }, tao('strong', {}, p.ten), tao('div', { class: 'hang' }, p.chon.map(o => tao('button', { class: 'nut', type: 'button', 'aria-pressed': 'false', onclick: e => {
      chon[p.id] = o; keng(520, 0.1); mam.noi(o.noi);
      e.currentTarget.parentNode.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === e.currentTarget)));
      ve(0); chay.disabled = Object.keys(chon).length < c.ghep.phan.length;
    } }, o.chu))))), chay);
    function ve(heo) {
      const la = chon.la?.id ?? 'mong', ao = chon.ao?.id === 'sap', re = chon.re?.id ?? 'ngan';
      const xanh = heo > 0.6 ? '#b59b52' : heo > 0.3 ? '#97a552' : '#5f9f52', gap = heo * 55;
      const hinhLa = { mong: 'M0 0C-30 -14 -30 -52 0 -68 30 -52 30 -14 0 0z', day: 'M-13 0C-20 -40 -10 -62 0 -74 10 -62 20 -40 13 0z', kim: 'M-2.5 0L0 -66 2.5 0z' }[la];
      const goc = la === 'kim' ? [-80, -60, -42, -25, -8, 8, 25, 42, 60, 80] : [-70, -38, 0, 38, 70];
      tran.replaceChildren(svgNho('0 0 360 250', 'canh-cat', `Cây em ghép, ${heo > 0.6 ? 'đã héo khô' : heo > 0.3 ? 'hơi héo' : 'còn tươi'}`,
        `<rect width="360" height="250" rx="20" fill="#fde9b8"/>${hinh('y-nang', 268, 2, 88)}<path d="M0 150Q90 132 180 148T360 146V230a20 20 0 0 1-20 20H20a20 20 0 0 1-20-20z" fill="#e8c88d"/><path d="M0 214Q180 204 360 216V230a20 20 0 0 1-20 20H20a20 20 0 0 1-20-20z" fill="#b98f5c"/>
        ${chon.re ? `<path d="${{ ngan: 'M180 148v26M180 152l-16 20M180 152l16 20', lan: 'M180 150Q110 154 36 168M180 150Q250 154 324 168M180 152Q130 166 78 184M180 152Q230 166 282 184M180 150v28', sau: 'M180 148V236M180 176l-20 26M180 176l20 26M180 200l-16 28M180 200l16 28' }[re]}" stroke="#9a6b3c" stroke-width="5" fill="none" stroke-linecap="round"/>` : ''}
        <path d="M180 150V104" stroke="#8a7a45" stroke-width="8"/>${goc.map(g => `<path d="${hinhLa}" transform="translate(180 ${la === 'kim' ? 112 : 118}) rotate(${g + Math.sign(g) * gap})" fill="${xanh}" stroke="${ao ? '#f3fbff' : '#3f7a35'}" stroke-width="${ao ? 3.5 : 1.5}"/>`).join('')}`));
    }
    function thu() {
      lan++; khung.scrollIntoView({ block: 'start' });
      const song = 3 + Object.values(chon).reduce((s, o) => s + o.ngay, 0), du = song >= 12;
      let n = 0; chay.disabled = true; mam.noi(c.ghep.dang);
      const buoc = () => {
        if (!tran.isConnected) return;
        n++; ve(n < song ? n / song * 0.35 : 0.9); tran.append(tao('p', { class: 'dem giua' }, `Ngày ${Math.min(n, 12)}`));
        if (n < Math.min(song, 12)) return setTimeout(buoc, 160);
        chay.disabled = false; chay.textContent = 'Ghép khác rồi thử lại';
        if (du) { ve(0.1); vui(); mam.noi(c.ghep.duoc); xong(); return; }
        ngo(); const yeu = c.ghep.phan.map(p => chon[p.id]).sort((a, b) => a.ngay - b.ngay)[0];
        mam.noi(`Được ${song} ngày thì khô. ${yeu.yeu}`);
        if (lan >= 4) xong();
      };
      buoc();
    }
    ve(0);
  }
}

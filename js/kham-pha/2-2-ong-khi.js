// Trạm 2.2: thổi khí qua ba loại cuống để tìm "ống thở", rồi dâng nước xem khí có xuống được củ sen không.
import { tao, bongThoai } from '../man-hinh/chung.js';
import { keng, ngo } from '../loi/am-thanh.js';

const NS = 'http://www.w3.org/2000/svg';
const hinh = (vb, lop, nhan) => { const s = document.createElementNS(NS, 'svg'); s.setAttribute('viewBox', vb); s.setAttribute('class', lop); s.setAttribute('role', 'img'); s.setAttribute('aria-label', nhan); return s; };
const tron = (x, y, r, m, them = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${m}" ${them}/>`;
// Mặt cắt ngang: sen có vài ống lớn và nhiều ống nhỏ, rau muống một ống lớn ở giữa, cành gỗ đặc có vòng gỗ
const MAT = {
  sen: () => tron(60, 60, 50, '#8dbb5e') + tron(60, 60, 45, '#dbeab5') + [[44, 46], [76, 46], [44, 76], [76, 76]].map(([x, y]) => tron(x, y, 12, '#3d5a2c')).join('') + [[60, 26], [60, 94], [26, 60], [94, 60], [60, 61], [33, 32], [87, 32], [33, 89], [87, 89]].map(([x, y]) => tron(x, y, 4.5, '#3d5a2c')).join(''),
  'rau-muong': () => tron(60, 60, 50, '#7fae4a') + tron(60, 60, 45, '#cfe6a2') + tron(60, 60, 29, '#3d5a2c'),
  go: () => tron(60, 60, 50, '#6d4a30') + tron(60, 60, 44, '#d9b98a') + [34, 24, 14].map(r => tron(60, 60, r, 'none', 'stroke="#b48c5c" stroke-width="3"')).join('') + tron(60, 60, 5, '#a87d4e'),
};
const MAU = { sen: '#6f9f45', 'rau-muong': '#8cbf5a', go: '#7a4f32' };

export default function ongKhi(khung, { thamSo: c, xong }) {
  const mam = bongThoai('mam', 'Mầm', c.moDau), san = tao('div', { class: 'san-ong' }), nut = tao('div', { class: 'nut-gio hai' });
  khung.append(mam.el, san, nut);
  const da = new Set();
  let dang = c.cuong[0], daCat = false;

  function veChau(thoi) {
    const k = dang.id, m = MAU[k], bot = dang.thong && thoi;
    const s = hinh('0 0 360 250', 'chau-nuoc', `${dang.ten} cắm trong bát nước${thoi ? (dang.thong ? ', bọt khí nổi lên' : ', không có bọt khí') : ''}`);
    s.innerHTML = `<rect width="360" height="250" rx="20" fill="#e8f4ee"/>
      <path d="M150 150h180l-20 76a14 14 0 0 1-14 10H184a14 14 0 0 1-14-10z" fill="#8fd0e6" opacity=".75" stroke="#4f8fa8" stroke-width="4"/>
      <path d="M58 60Q150 34 200 120T236 206" fill="none" stroke="${m}" stroke-width="20" stroke-linecap="round"/><path d="M58 60Q150 34 200 120T236 206" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="5"/>
      ${thoi ? `<path class="hoi-tho ${dang.thong ? '' : 'tac'}" d="M2 74Q26 66 46 62M0 58h40M4 42Q26 50 46 56" stroke="#4f8fa8" stroke-width="5" fill="none" stroke-linecap="round"/>` : ''}
      ${bot ? Array.from({ length: 14 }, (_, i) => `<circle class="bot-khi" style="animation-delay:${(i * 0.13).toFixed(2)}s" cx="${232 + (i * 17) % 40 - 14}" cy="208" r="${4 + i % 4 * 1.6}" fill="#fff" stroke="#4f8fa8" stroke-width="1.5"/>`).join('') : ''}`;
    const mat = hinh('0 0 120 120', `mat-cat ${daCat ? 'moc' : 'an'}`, `Mặt cắt ngang ${dang.ten.toLowerCase()}: ${dang.taMat}`); mat.innerHTML = MAT[k]();
    san.replaceChildren(s, tao('div', { class: 'khung-cat' }, daCat ? mat : tao('span', { class: 'phu' }, 'Cắt ngang để xem bên trong')));
  }
  function veNut() {
    nut.replaceChildren(
      tao('div', { class: 'hang giua ca-hang' }, c.cuong.map(k => tao('button', { class: 'nut', type: 'button', 'aria-pressed': String(k === dang), onclick: () => { dang = k; daCat = false; mam.noi(k.gioiThieu); veChau(); veNut(); } }, `${da.has(k.id) ? '✓ ' : ''}${k.ten}`))),
      tao('button', { class: 'nut to', type: 'button', onclick: () => { daCat = true; keng(560, 0.1); mam.noi(dang.taMat); veChau(); } }, 'Cắt ngang'),
      tao('button', { class: 'nut to', type: 'button', onclick: () => {
        dang.thong ? keng(700, 0.3) : ngo(); da.add(dang.id); daCat = true; mam.noi(dang.thoi); veChau(true); veNut();
        if (da.size === c.cuong.length) nut.append(tao('button', { class: 'nut chinh to ca-hang', type: 'button', onclick: ao }, c.nutAo));
      } }, 'Thổi hơi vào'));
  }

  function ao() {
    let muc = 0, tung = false, thayNgap = false;
    const s = hinh('0 0 360 300', 'ao-sen', ''), keo = tao('input', { type: 'range', min: '0', max: '3', step: '1', value: '0', 'aria-label': 'Mực nước ao', oninput: () => { muc = +keo.value; ve(); } });
    san.replaceChildren(s); mam.noi(c.ao.moDau);
    nut.replaceChildren(tao('label', { class: 'thanh-keo ca-hang' }, tao('span', {}, 'Nước cạn'), keo, tao('span', {}, 'Nước sâu')));
    keo.focus({ preventScroll: true });
    function ve() {
      const y = [178, 140, 104, 34][muc], ngap = muc === 3, la = 84;
      s.setAttribute('aria-label', ngap ? 'Lá sen chìm dưới nước, khí không xuống tới củ' : 'Lá sen trên mặt nước, bọt khí đi theo cuống xuống củ');
      const cuong = `M180 ${la}Q172 160 180 246`, dong = (x, d) => ngap ? '' : Array.from({ length: 6 }, (_, i) => `<circle class="khi-xuong" style="offset-path:path('${d}');animation-delay:${(i * 0.45).toFixed(2)}s" r="4.5" fill="#fff" stroke="#4f8fa8" stroke-width="1.5"/>`).join('');
      s.innerHTML = `<rect width="360" height="300" rx="20" fill="#e3f3f8"/><rect y="${y}" width="360" height="${300 - y}" fill="#8fd0e6" opacity=".7"/><path d="M0 ${y}q15 -5 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0 30 0" fill="none" stroke="#4f9ebb" stroke-width="3"/>
        <path d="M0 226Q180 212 360 228V280a20 20 0 0 1-20 20H20a20 20 0 0 1-20-20z" fill="#6b4c36"/>
        <path d="${cuong}" fill="none" stroke="#6f9f45" stroke-width="17"/><path d="${cuong}" fill="none" stroke="#e4f1c4" stroke-width="8"/>
        <ellipse cx="180" cy="${la}" rx="74" ry="17" fill="${ngap ? '#8c9a52' : '#4f9a45'}"/><path d="M180 ${la}l-56 -6M180 ${la}l56 -6M180 ${la}l-40 10M180 ${la}l40 10M180 ${la}v-15" stroke="#bfe08e" stroke-width="2"/><circle cx="180" cy="${la}" r="5" fill="#dff0b8"/>
        ${[116, 180, 244].map((x, i) => `<ellipse cx="${x}" cy="258" rx="35" ry="18" fill="${ngap ? '#b7a78c' : '#f0dcbb'}" stroke="#b08a5c" stroke-width="2"/>${[-15, 0, 15].map(d => `<circle cx="${x + d}" cy="258" r="4.5" fill="#8a6a48"/>`).join('')}`).join('')}
        <g transform="translate(180 278)"><circle cx="-10" cy="-32" r="3" fill="#3a2a1c"/><circle cx="10" cy="-32" r="3" fill="#3a2a1c"/><path d="${ngap ? 'M-8 -10Q0 -17 8 -10' : 'M-8 -16Q0 -7 8 -16'}" stroke="#3a2a1c" stroke-width="3" fill="none" stroke-linecap="round"/></g>${dong(180, cuong)}`;
      mam.noi(c.ao.muc[muc]);
      if (muc) { tung = true; ngap ? ngo() : keng(520 + muc * 60, 0.12); }
      if (ngap) thayNgap = true;
      if (tung && thayNgap) xong();
    }
    ve(); mam.noi(c.ao.moDau);
  }
  veChau(); veNut();
}

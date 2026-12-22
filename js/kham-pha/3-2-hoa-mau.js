// Trạm 3.2: cắm cành cúc trắng vào nước màu, kéo thanh giờ xem màu leo lên; rồi chẻ đôi cuống cắm hai cốc.
import { tao, bongThoai } from '../man-hinh/chung.js';
import { keng, ngo } from '../loi/am-thanh.js';

const kep = (x, a, b) => Math.min(b, Math.max(a, x));
const pha = (a, b, t) => { const h = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)), x = h(a), y = h(b); return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * t))})`; };

export default function hoaMau(khung, { thamSo: c, xong }) {
  const mam = bongThoai('mam', 'Mầm', c.moDau), san = tao('div', { class: 'san-hoa' }), nut = tao('div', { class: 'nut-gio hai' });
  khung.append(mam.el, san, nut);
  // hai: mảng 1 hoặc 2 màu; gio: 0–24
  function ve(mau, gio) {
    const len = kep(gio / 10, 0, 1), dam = kep((gio - 9) / 15, 0, 1) * 0.72, doi = mau.length === 2;
    const cuong = doi ? ['M174 344Q172 286 196 250V150', 'M226 344Q228 286 204 250V150'] : ['M200 344V150'];
    const canh = (n, dai, rong, lech) => Array.from({ length: n }, (_, i) => { const g = i * 360 / n + lech, trai = g % 360 > 180; return `<path d="M0 0C${-rong} ${-dai * 0.25} ${-rong} ${-dai * 0.85} 0 ${-dai} ${rong} ${-dai * 0.85} ${rong} ${-dai * 0.25} 0 0z" transform="rotate(${g})" fill="${pha('#ffffff', mau[doi && !trai ? 1 : 0].ma, dam)}" stroke="${pha('#c9cede', mau[doi && !trai ? 1 : 0].ma, dam)}" stroke-width="1.6"/>`; }).join('');
    const coc = (x, m) => `<path d="M${x - 40} 268h80l-8 88h-64z" fill="#fff" opacity=".6"/><path d="M${x - 37} 292h74l-6 62h-62z" fill="${m.ma}" opacity=".75"/><path d="M${x - 40} 268h80l-8 88h-64z" fill="none" stroke="#8aa4b0" stroke-width="4"/>`;
    const nhan = gio < 10 ? 'màu đang leo trong cuống' : gio < 24 ? 'cánh hoa bắt đầu ngả màu' : doi ? 'mỗi nửa bông hoa một màu' : `cánh hoa đã thành màu ${mau[0].ten}`;
    san.innerHTML = `<svg viewBox="0 0 400 370" role="img" aria-label="Bông cúc trắng cắm trong nước màu, ${nhan}"><rect width="400" height="370" rx="20" fill="#eef6f1"/><path d="M0 340h400v10a20 20 0 0 1-20 20H20a20 20 0 0 1-20-20z" fill="#d9b98a"/>
      ${cuong.map((d, i) => `<path d="${d}" fill="none" stroke="#7fae4a" stroke-width="${doi ? 9 : 15}"/><path d="${d}" fill="none" stroke="${mau[i].ma}" stroke-width="4" pathLength="100" stroke-dasharray="${len * 100} 200" opacity="${len ? 0.9 : 0}"/>`).join('')}
      <path d="M200 220q-34 -26 -66 -14 18 32 66 26z" fill="#4f9a45"/><path d="M200 236q34 -26 66 -14 -18 32 -66 26z" fill="#3f8239"/>
      ${doi ? coc(150, mau[0]) + coc(250, mau[1]) : coc(200, mau[0])}
      <g transform="translate(200 104)">${canh(18, 88, 15, 10)}${canh(14, 62, 12, 13)}<circle r="22" fill="#f2c13a"/><circle r="14" fill="#e0a32a"/></g></svg>`;
  }
  function chay(mau, loi, het) {
    let da = false;
    const so = tao('strong', {}, '0 giờ');
    const keo = tao('input', { type: 'range', min: '0', max: '24', step: '1', value: '0', 'aria-label': 'Số giờ đã trôi qua', oninput: () => {
      const g = +keo.value; so.textContent = `${g} giờ`; keo.setAttribute('aria-valuetext', `${g} giờ`); ve(mau, g); mam.noi(loi.findLast(x => g >= x.tu).noi);
      if (g === 24 && !da) { da = true; keng(740, 0.3); het(); }
    } });
    ve(mau, 0); mam.noi(loi[0].noi);
    nut.replaceChildren(tao('label', { class: 'thanh-keo ca-hang' }, so, keo, tao('span', {}, '24 giờ')));
    keo.focus({ preventScroll: true });
  }
  const chonMau = (cau, ds, roi) => { if (cau) mam.noi(cau); nut.replaceChildren(tao('div', { class: 'hang giua ca-hang' }, ds.map(m => tao('button', { class: 'nut', type: 'button', onclick: () => { keng(560, 0.12); roi(m); } }, tao('span', { class: 'cham-mau', style: `background:${m.ma}` }), `Màu ${m.ten}`)))); };

  ve([{ ma: '#dfeef4', ten: 'trong' }], 0);
  chonMau('', c.mau, m => chay([m], c.mot, () => {
    nut.append(tao('button', { class: 'nut chinh to ca-hang', type: 'button', onclick: () => cheDoi(m) }, c.nutCheDoi));
  }));
  function cheDoi(m1) {
    const con = c.mau.filter(x => x !== m1);
    ve([m1, { ma: '#dfeef4', ten: 'trong' }], 0);
    chonMau(c.doi.chon, con, m2 => {
      ve([m1, m2], 0); mam.noi(c.doi.hoi);
      nut.replaceChildren(...c.doi.doan.map(d => tao('button', { class: 'nut to', type: 'button', onclick: () => chay([m1, m2], c.doi.loi, () => { mam.noi(d.nhin); d.dung ? keng(740, 0.3) : ngo(); xong(); }) }, d.chu)));
    });
  }
}

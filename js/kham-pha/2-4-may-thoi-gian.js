// Trạm 2.4: kéo thanh thời gian xem một bờ phá đổi thay, rồi chọn ba việc để cứu và xem mười năm sau.
import { tao, bongThoai, veCanh } from '../man-hinh/chung.js';
import { keng, ngo, vui } from '../loi/am-thanh.js';
import { taiTranh } from '../man-hinh/chung.js';

export default async function mayThoiGian(khung, { thamSo: c, xong }) {
  const mam = bongThoai('mam', 'Mầm', c.moDau), san = tao('div', { class: 'bo-pha' }), nut = tao('div', { class: 'nut-gio hai' });
  const cayGoc = await taiTranh('tranh/cay/duoc.svg'), ruot = cayGoc.innerHTML.replace(/<view[^>]*(\/>|><\/view>)/, '').replace(/ id="[^"]*"/g, '');
  khung.append(mam.el, san, nut);
  const ca = (x, y, l) => `<g transform="translate(${x} ${y}) scale(${l} 1)"><path d="M-14 0Q0 -10 14 0 0 10 -14 0zM12 0l10 -7v14z" fill="#f08a3c"/><circle cx="-7" cy="-1.5" r="1.8" fill="#2f2a20"/></g>`;
  const cua = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-14 4l-6 5M14 4l6 5M-11 7l-4 6M11 7l4 6M-12 -3l-7 -7M12 -3l7 -7" stroke="#a8412c" stroke-width="3" stroke-linecap="round"/><ellipse rx="13" ry="9" fill="#d3573b"/><circle cx="-4" cy="-8" r="2.2" fill="#2f2a20"/><circle cx="4" cy="-8" r="2.2" fill="#2f2a20"/></g>`;
  const co = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-14 0Q0 -14 14 -6L24 -14 18 0Q4 12 -14 0z" fill="#fff" stroke="#9aa5ab" stroke-width="1.5"/><path d="M-14 0q-10 -4 -8 -16l-9 -2" stroke="#fff" stroke-width="5" fill="none"/><path d="M-31 -18l-9 2" stroke="#e79a2c" stroke-width="3"/><path d="M0 7v14M6 6v14" stroke="#4a4236" stroke-width="2"/></g>`;
  // cay: số cây đước; con: số bạn vật; ao, rac, be: có hay không; lo: mức sạt lở 0–2
  function ve({ cay, con, ao, rac, be, lo, kho, ta }) {
    const X = [70, 150, 228, 300, 110, 190, 266, 336];
    const bo = 470 + lo * 34;
    san.innerHTML = `<svg viewBox="0 0 640 320" role="img" aria-label="${ta}"><rect width="640" height="320" fill="${rac ? '#dfe3d3' : '#c9ebf6'}"/>
      <rect y="196" width="640" height="124" fill="${rac ? '#93a68c' : '#7cc4de'}"/><path class="song" d="M-40 200q20 ${-6 - lo * 5} 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0" fill="none" stroke="#fff" stroke-width="${3 + lo * 2}" opacity=".8"/>
      <path d="M0 268Q200 246 ${bo - 60} 226L${bo} 172 640 160V320H0z" fill="#8a6b4e"/><path d="M${bo} 172L640 160V176L${bo - 8} 188z" fill="#79b35c"/>
      ${lo ? `<path d="M${bo} 174l-16 26 8 8 -14 20" stroke="#5e4431" stroke-width="5" fill="none"/>` : ''}
      <g transform="translate(560 ${lo > 1 ? 122 : 116}) rotate(${lo > 1 ? -7 : 0})"><path d="M-38 6L0 -26 38 6z" fill="#b5533c"/><path d="M-30 6h60v44h-60z" fill="#f4e3c0"/><path d="M-8 24h16v26h-16z" fill="#7a4f32"/></g>
      ${ao ? '<path d="M60 236l130 -10 26 22 -150 14z" fill="#6f95a0" stroke="#5e4431" stroke-width="7"/><path d="M230 226l110 -8 24 18 -122 14z" fill="#6f95a0" stroke="#5e4431" stroke-width="7"/>' : ''}
      ${be ? `<path d="M${bo - 26} 150h24v76h-24z" fill="#b9bec1" stroke="#8a9296" stroke-width="3"/>` : ''}
      ${X.slice(0, cay).map((x, i) => `<svg class="cay-pha ${kho ? 'kho' : ''}" style="animation-delay:${i * 0.08}s" x="${x - 52}" y="${i < 4 ? 108 : 134}" width="116" height="136" viewBox="0 30 400 450">${ruot}</svg>`).join('')}
      ${con > 0 ? ca(90, 290, 1) + cua(410, 244) : ''}${con > 1 ? ca(220, 296, -1) + co(404, 192) : ''}${con > 2 ? ca(330, 282, 1) + cua(250, 268) + ca(150, 276, -1) : ''}
      ${rac ? '<g><path d="M130 270l22 -8 6 14 -22 8z" fill="#e2506f"/><path d="M300 254h12l3 26h-18z" fill="#58b4e0"/><path d="M380 262q12 -14 26 0l-4 16h-18z" fill="#fff" opacity=".85"/><path d="M40 284h26v8H40z" fill="#8a5a3b"/></g>' : ''}</svg>`;
  }
  const keo = tao('input', { type: 'range', min: '0', max: String(c.doi.length - 1), step: '1', value: '0', 'aria-label': 'Thanh thời gian', oninput: keoDoi });
  const nam = tao('strong', { class: 'nam' }, c.doi[0].ten);
  let den = false;
  nut.append(tao('label', { class: 'thanh-keo ca-hang' }, nam, keo));
  function keoDoi() {
    const d = c.doi[+keo.value]; nam.textContent = d.ten; keo.setAttribute('aria-valuetext', d.ten); ve(d.canh); mam.noi(d.noi);
    keng(620 - keo.value * 70, 0.12);
    if (+keo.value === c.doi.length - 1 && !den) { den = true; nut.append(tao('button', { class: 'nut chinh to ca-hang', type: 'button', onclick: cuu }, c.nutCuu)); }
  }
  function cuu() {
    const chon = new Set(); veCanh(khung); mam.noi(c.cuu.moDau); ve(c.doi.at(-1).canh);
    const chay = tao('button', { class: 'nut chinh to ca-hang', type: 'button', disabled: true, onclick: sau }, 'Tới mười năm sau');
    const o = c.cuu.viec.map(v => tao('button', { class: 'nut viec-cuu', type: 'button', 'aria-pressed': 'false', onclick: e => {
      if (chon.has(v.id)) chon.delete(v.id); else if (chon.size === 3) { mam.noi('Chọn ba việc thôi. Bỏ bớt một việc nhé!'); return; } else chon.add(v.id);
      e.currentTarget.setAttribute('aria-pressed', String(chon.has(v.id))); keng(520, 0.1); chay.disabled = chon.size !== 3;
    } }, v.chu));
    nut.replaceChildren(...o, chay);
    function sau() {
      const co = id => chon.has(id), nuoc = co('trieu'), trong = co('trong'), sach = co('sach');
      const cay = trong ? (nuoc && sach ? 8 : nuoc ? 6 : sach ? 3 : 2) : nuoc ? (sach ? 4 : 3) : 0;
      const kq = nuoc && trong && sach ? 'du' : trong && !nuoc ? 'thieuNuoc' : nuoc && !trong ? 'thieuTrong' : nuoc && trong ? 'conRac' : 'chuaCay';
      const con = kq === 'du' ? 3 : sach && nuoc && cay > 2 && !co('ca') ? 1 : 0;
      ve({ cay, con, ao: !nuoc, rac: !sach, be: co('be'), lo: cay > 5 ? 0 : cay > 2 || co('be') ? 1 : 2, kho: kq === 'thieuNuoc', ta: c.cuu.kq[kq] }); veCanh(khung);
      const them = c.cuu.viec.filter(v => co(v.id) && v.vi).map(v => v.vi)[0];
      mam.noi(`${c.cuu.kq[kq]} ${kq !== 'du' && them ? them : ''}`.trim());
      if (kq === 'du') { vui(); nut.replaceChildren(); xong(); } else { ngo(); chay.textContent = 'Đổi việc rồi thử lại'; }
    }
  }
  ve(c.doi[0].canh);
}

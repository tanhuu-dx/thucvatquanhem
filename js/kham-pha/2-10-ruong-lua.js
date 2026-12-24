// Trạm 2.10: giữ nước cho ruộng qua bốn đợt lúa lớn, gặt rồi bóc từng lớp hạt thóc cho tới bát cơm.
import { lam, nut, nutChinh, hoi, chay, nhan, nguoi, hinh, cay } from './chung-kp.js';
import { keng, ngo, vui } from '../loi/am-thanh.js';

export default function ruongLua(khung, { thamSo: c, xong }) {
  const k = lam(khung, { moDau: c.moDau, dau: c.viec }); let d = 0, muc = 0;
  function ve(cao, chin) {
    const y = 268, h = muc * 30, bui = Array.from({ length: 9 }, (_, i) => 130 + i * 52);
    k.ve(`${c.dot[d].ten}: ruộng ${muc > 0.6 ? 'có nước' : 'khô'}, lúa ${chin ? 'chín vàng' : 'xanh'}`, `<rect width="640" height="340" fill="#bfe6f7"/><path d="M0 170Q160 120 330 160T640 140V240H0z" fill="#a9d08a"/><rect y="226" width="640" height="114" fill="${muc > 0.4 ? '#7a5a40' : '#a9825c'}"/>${muc < 0.4 ? '<path d="M130 292l28 14 20 -10M300 300l24 -12 30 14M470 290l20 16 30 -8" stroke="#7d5c3e" stroke-width="4" fill="none"/>' : ''}`
      + (cao > 0.8 ? bui.filter((_, i) => i % 2 === 0).map((x, i) => cay('lua', x + 10, y + 18, 168, chin ? '' : 'style="filter:hue-rotate(28deg) saturate(1.1)"')).join('') : bui.map(x => { const H = cao * 170; return [-1, -0.45, 0, 0.45, 1].map(b => `<path d="M${x} ${y + 10}Q${x + b * 8} ${y - H * 0.6} ${x + b * 26} ${y + 10 - H * (1 - Math.abs(b) * 0.2)}" stroke="${b % 1 ? '#5fae45' : '#7cc257'}" stroke-width="7" stroke-linecap="round" fill="none"/>`).join(''); }).join(''))
      + `<rect y="${288 - h}" width="640" height="${52 + h}" fill="#4fa8d8" opacity="${muc < 0.05 ? 0 : 0.5}"/><rect y="326" width="640" height="14" fill="#6b8f45"/>${nguoi('dom', 58, 330, 104)}${nhan(320, 34, c.dot[d].ten, 23)}`);
  }
  function dot() {
    const x = c.dot[d]; muc = x.can === 'vao' ? 0.1 : 1; ve(x.cao, x.chin); k.viec(c.viec); k.noi(d ? x.noi : `${c.moDau} ${x.noi}`);
    const lam2 = ben => () => {
      if (ben !== x.can) { ngo(); k.noi(x.sai); return; }
      const tu = muc, toi = ben === 'vao' ? 1 : 0; keng(520, 0.15); k.bay();
      chay(k, 10, 70, p => { muc = tu + (toi - tu) * p; ve(x.cao, x.chin); }, () => { vui(); k.noi(x.dung); k.viec('');
        k.bay(d + 1 < c.dot.length ? nutChinh(c.nutTiep, () => { d++; dot(); }) : nutChinh(c.nutGat, () => hat(0))); });
    };
    k.bay(nut(c.nutVao, lam2('vao')), nut(c.nutRa, lam2('ra')));
  }
  function hat(i) {
    const x = c.hat[i]; keng(480 + i * 90, 0.15); k.noi(x.noi); k.viec(x.ten);
    k.ve(x.ten, `<rect width="640" height="340" fill="#fbeed3"/><rect y="270" width="640" height="70" fill="#c98a52"/>${i === 1 ? hinh('g-trau', 130, 250, 130) : ''}${hinh(x.anh, 320, 170, i === 3 ? 270 : 250)}${c.hat.map((h, j) => `<circle cx="${545 + (j % 2) * 50}" cy="${60 + (j >> 1) * 54}" r="22" fill="${j <= i ? '#fffdf7' : '#e9d5ae'}"/>${j <= i ? hinh(h.anh, 545 + (j % 2) * 50, 60 + (j >> 1) * 54, 36) : ''}`).join('')}`);
    k.bay(x.nut ? nutChinh(x.nut, () => hat(i + 1)) : nutChinh('Một câu nữa thôi', () => hoi(k, c.hoi, xong)));
  }
  dot();
}

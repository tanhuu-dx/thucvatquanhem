// Trò lật thẻ nhớ: tìm hai thẻ đi với nhau (cây và món quà của cây). Không đếm lượt, không giới hạn giờ.
import { tao, bongThoai } from '../man-hinh/chung.js';
import { keng, ngo } from '../loi/am-thanh.js';

export default function latThe(khung, { loiMo, cap, xong }) {
  const mam = bongThoai('mam', 'Mầm', loiMo);
  const bai = cap.flatMap((c, i) => [{ ...c.a, i }, { ...c.b, i }]);
  for (let i = bai.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [bai[i], bai[j]] = [bai[j], bai[i]]; }
  let mo = [], con = cap.length, khoa = false;
  const up = (b, k) => { b.classList.remove('ngua'); b.setAttribute('aria-label', `Thẻ ${k + 1}, đang úp`); };
  khung.append(mam.el, tao('div', { class: 'ban-the' }, bai.map((t, k) => tao('button', { class: 'la-bai', type: 'button', 'data-cap': t.i, 'aria-label': `Thẻ ${k + 1}, đang úp`, onclick: e => {
    const b = e.currentTarget;
    if (khoa || b.classList.contains('ngua')) return;
    b.classList.add('ngua'); b.setAttribute('aria-label', t.ten); keng(520, 0.08); mo.push([b, t, k]);
    if (mo.length < 2) { mam.noi(`${t.ten}. Bạn nào đi cùng nhỉ?`); return; }
    const [x, y] = mo; mo = [];
    if (x[1].i === y[1].i) { keng(740, 0.25); x[0].classList.add('khop'); y[0].classList.add('khop'); mam.noi(cap[t.i].dung); if (!--con) xong(); return; }
    khoa = true; ngo(); mam.noi(`${x[1].ten} và ${y[1].ten} chưa đi cùng nhau. Nhớ chỗ nhé!`);
    setTimeout(() => { up(x[0], x[2]); up(y[0], y[2]); khoa = false; }, 1300);
  } }, tao('span', { class: 'mat-sau', 'aria-hidden': 'true' }), tao('span', { class: 'mat-truoc', 'aria-hidden': 'true' }, tao('img', { src: `tranh/${t.anh}`, alt: '' }), t.ten)))));
}

// Trạm 1.7: đặt lá dưới giấy rồi chà màu, gân lá hiện dần; nhìn hình in đoán lá của cây nào.
import { tao } from '../man-hinh/chung.js';
import { lam, nut, nutChinh } from './chung-kp.js';
import { keng, ngo, vui } from '../loi/am-thanh.js';

const R = 560, C = 300, NET = { mit: '#2f7d3a', tre: '#1f6f9c', phuong: '#b8472c' };
// Vẽ hình in hoàn chỉnh của một chiếc lá lên tờ giấy ẩn
function banIn(id) {
  const t = document.createElement('canvas'); t.width = R; t.height = C;
  const g = t.getContext('2d'), m = NET[id]; g.fillStyle = `${m}22`; g.fillRect(0, 0, R, C);
  g.strokeStyle = m; g.fillStyle = `${m}55`; g.lineCap = 'round'; g.translate(R / 2, C / 2);
  const net = (w, ...d) => { g.lineWidth = w; g.beginPath(); g.moveTo(d[0], d[1]); if (d.length > 4) g.quadraticCurveTo(d[2], d[3], d[4], d[5]); else g.lineTo(d[2], d[3]); g.stroke(); };
  if (id === 'mit') {
    g.beginPath(); g.moveTo(-190, 0); g.bezierCurveTo(-120, -120, 90, -150, 200, 0); g.bezierCurveTo(90, 150, -120, 120, -190, 0); g.fill(); g.lineWidth = 5; g.stroke(); net(9, -250, 0, 198, 0);
    for (let i = 0; i < 8; i++) { const x = -150 + i * 42, d = 84 * Math.sin(Math.PI * (0.2 + i / 11)); for (const b of [-1, 1]) { net(5, x, 0, x + 26, b * d * 0.6, x + 48, b * d); for (let j = 1; j < 4; j++) net(2, x + j * 11, b * d * j * 0.27, x + 40 + j * 9, b * d * (j * 0.27 - 0.06)); } }
  } else if (id === 'tre') {
    g.beginPath(); g.moveTo(-230, 0); g.quadraticCurveTo(-90, -78, 245, 0); g.quadraticCurveTo(-90, 78, -230, 0); g.fill(); g.lineWidth = 5; g.stroke(); net(7, -262, 0, 243, 0);
    for (const b of [-1, 1]) for (let i = 1; i < 5; i++) net(3, -222, b * i * 2, -80, b * i * 17, 236 - i * 22, b * i * 1.5);
  } else {
    net(6, -262, 0, 240, 0);
    for (let i = 0; i < 9; i++) for (const b of [-1, 1]) { const x = -190 + i * 48, L = 104 * Math.sin(Math.PI * (0.22 + i / 13)); net(3, x, 0, x + 16, b * L); for (let j = 1; j < 9; j++) for (const s of [-1, 1]) { g.beginPath(); g.ellipse(x + 2 * j + s * 9, b * L * j / 8.5, 8, 4, 0, 0, 7); g.fill(); g.lineWidth = 1.6; g.stroke(); } }
  }
  return t;
}
export default function chaLa(khung, { thamSo: c, xong }) {
  const k = lam(khung, { moDau: c.moDau }); let i = 0;
  function mot() {
    const l = c.la[i], ban = banIn(l.id), giay = tao('canvas', { class: 'giay-cha', width: R, height: C, role: 'img', 'aria-label': 'Tờ giấy trắng phủ trên một chiếc lá' }), g = giay.getContext('2d');
    const o = new Set(); let hang = 0, cu = null, xongLa = false;
    g.fillStyle = '#fffdf6'; g.fillRect(0, 0, R, C); k.san.replaceChildren(giay); k.viec(`Tờ giấy ${i + 1} trên ${c.la.length}`);
    const cham = (x, y, r) => {
      g.save(); g.beginPath(); g.arc(x, y, r, 0, 7); g.clip(); g.drawImage(ban, 0, 0); g.restore();
      for (let a = -r; a <= r; a += 20) for (let b = -r; b <= r; b += 20) if (a * a + b * b < r * r) { const X = Math.floor((x + a) / 40), Y = Math.floor((y + b) / 40); if (X >= 0 && Y >= 0 && X < 14 && Y < 7) o.add(X + Y * 14); }
      if (o.size > 98 * 0.72 && !xongLa) { xongLa = true; g.drawImage(ban, 0, 0); giay.setAttribute('aria-label', l.ta); keng(700, 0.25); hoiLa(); }
    };
    const vi = e => { const h = giay.getBoundingClientRect(); return [(e.clientX - h.left) / h.width * R, (e.clientY - h.top) / h.height * C]; };
    giay.addEventListener('pointerdown', e => { giay.setPointerCapture(e.pointerId); cu = vi(e); cham(...cu, 30); });
    giay.addEventListener('pointermove', e => { if (!cu) return; const m = vi(e), n = Math.ceil(Math.hypot(m[0] - cu[0], m[1] - cu[1]) / 14); for (let j = 1; j <= n; j++) cham(cu[0] + (m[0] - cu[0]) * j / n, cu[1] + (m[1] - cu[1]) * j / n, 30); cu = m; });
    for (const s of ['pointerup', 'pointercancel']) giay.addEventListener(s, () => { cu = null; });
    k.bay(nut(c.nutGiup, () => { hang++; keng(360 + hang * 60, 0.15); for (let x = 0; x <= R; x += 26) cham(x, 40 + (hang - 1) * 74, 44); }));
    const hoiLa = () => {
      k.noi(l.hoi); k.viec(c.cauHoi);
      k.bay(c.la.map(x => tao('button', { class: 'nut to nut-anh', type: 'button', onclick: e => {
        if (x.id !== l.id) { ngo(); k.noi(l.sai[x.id]); e.currentTarget.classList.add('da-thu'); return; }
        vui(); k.noi(l.dung); k.viec('');
        if (++i < c.la.length) k.bay(nutChinh(c.nutTiep, () => { k.noi(c.moNua); mot(); })); else { k.bay(); xong(); }
      } }, tao('img', { src: `tranh/cay/${x.id}-vuon.webp`, alt: '' }), x.ten)));
    };
  }
  mot();
}

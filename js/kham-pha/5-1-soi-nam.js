// Trạm 5.1: soi bốn bộ phận của nấm rơm, che tối nấm và cây để so cách kiếm ăn, rồi thả bào tử xuống ba nơi xem chỗ nào mọc.
import { tao, bongThoai } from '../man-hinh/chung.js';
import { keng, ngo, vui } from '../loi/am-thanh.js';

const nen = { rom: ['#c9a24e', '#e8c45a'], soi: ['#a9a59a', '#c9c5ba'], gach: ['#c4673f', '#d98a63'] };
// Một ô đất: noi (rom | soi | gach), da (đã có bào tử), g (0 chưa gì, 1 sợi, 2 nút nấm, 3 nấm)
function o(noi, da, g) {
  const [a, b] = nen[noi], mat = { rom: Array.from({ length: 16 }, (_, i) => `<path d="M${(i * 23) % 110} ${74 + (i * 17) % 42}l16 ${(i % 3) * 5 - 5}" stroke="${b}" stroke-width="5" stroke-linecap="round"/>`), soi: Array.from({ length: 14 }, (_, i) => `<ellipse cx="${8 + (i * 31) % 108}" cy="${80 + (i * 19) % 36}" rx="10" ry="7" fill="${i % 2 ? b : '#8f8b80'}"/>`), gach: ['<path d="M0 88H120M0 106H120M40 70V88M85 70V88M20 88v18M62 88v18M104 88v18" stroke="#e8c4ae" stroke-width="3"/><circle cx="98" cy="22" r="14" fill="#ffd45c"/>'] }[noi].join('');
  const nam = (x, s) => `<g transform="translate(${x} 86) scale(${s})"><path d="M-7 0C-9 -14 -6 -26 -6 -32H6C6 -26 9 -14 7 0z" fill="#efe6d4"/><path d="M-26 -30C-24 -58 24 -58 26 -30Q0 -23 -26 -30z" fill="#a08a7a"/></g>`;
  return `<svg viewBox="0 0 120 120" aria-hidden="true"><rect width="120" height="120" fill="#e6f2dc"/><rect y="70" width="120" height="50" fill="${a}"/>${mat}${da && !g ? Array.from({ length: 9 }, (_, i) => `<circle cx="${18 + i * 10}" cy="${78 + (i * 13) % 22}" r="3" fill="#8a4a3a"/>`).join('') : ''}${g > 0 ? '<path d="M14 100Q34 84 50 94T84 86 108 98M30 112Q44 98 62 104T100 108M50 94Q56 104 62 104M34 90Q36 104 40 108" stroke="#fff" stroke-width="3.5" fill="none"/>' : ''}${g === 2 ? [34, 62, 88].map(x => `<ellipse cx="${x}" cy="82" rx="8" ry="10" fill="#cbbcae"/>`).join('') : ''}${g === 3 ? nam(32, 0.8) + nam(64, 1.1) + nam(94, 0.7) : ''}</svg>`;
}
export default function soiNam(khung, { thamSo: c, xong }) {
  const mam = bongThoai('mam', 'Mầm', c.moDau), san = tao('div', { class: 'san-nam' }), nut = tao('div', { class: 'tum' });
  const anh = tao('img', { src: 'tranh/cay/nam-rom.webp', alt: 'Nấm rơm mọc trên rơm, dưới rơm có nhiều sợi trắng' }), thay = new Set();
  const mot = (chu, viec) => { nut.replaceChildren(tao('button', { class: 'nut chinh to', type: 'button', onclick: viec }, chu)); };
  const the = (src, ten, alt) => tao('div', { class: 'the' }, tao('img', { src: `tranh/${src}`, alt }), tao('strong', {}, ten));
  san.append(anh, ...c.boPhan.map((b, i) => tao('button', { class: 'cham-soi', type: 'button', style: `left:${b.x}%;top:${b.y}%`, 'aria-label': b.ten, onclick: e => {
    keng(520 + i * 60, 0.15); mam.noi(b.noi); thay.add(i); e.currentTarget.classList.add('thay'); e.currentTarget.textContent = '✓';
    if (thay.size === c.boPhan.length && !nut.firstChild) mot(c.toi.nut, toi);
  } }, String(i + 1))));
  khung.append(mam.el, san, nut);

  // Che tối cả hai rồi xem ai yếu đi
  function toi() {
    mam.noi(c.toi.hoi); san.className = 'cap-so'; san.replaceChildren(the('mon/m-namrom.svg', 'Nấm rơm', 'Nấm rơm'), the('chau/khoe.webp', 'Cây đậu', 'Cây đậu xanh tốt'));
    nut.replaceChildren(...c.toi.chon.map(x => tao('button', { class: 'nut to', type: 'button', onclick: () => {
      x.tot ? keng(740, 0.25) : ngo(); san.classList.add('trong-toi'); mam.noi(`${x.kq} ${c.toi.ket}`);
      san.replaceChildren(the('mon/m-namrom.svg', 'Nấm rơm: vẫn lớn', 'Nấm rơm vẫn khỏe'), the('chau/vang.webp', 'Cây đậu: vàng lá', 'Cây đậu vàng lá, yếu đi'));
      mot(c.nutBaoTu, baoTu);
    } }, x.chu)));
  }
  // Xem bào tử rơi ra từ phiến dưới mũ nấm
  function baoTu() {
    mam.noi(c.baoTu.moDau); nut.replaceChildren(); san.className = 'san-nam';
    san.replaceChildren(anh, tao('button', { class: 'cham-soi', type: 'button', style: `left:${c.boPhan[0].x}%;top:${c.boPhan[0].y}%`, 'aria-label': 'Xem dưới mũ nấm', onclick: e => {
      e.currentTarget.remove(); keng(700, 0.3); mam.noi(c.baoTu.bay); san.append(...Array.from({ length: 22 }, (_, i) => tao('span', { class: 'bao-tu', style: `--n:${i};--x:${(i * 37) % 100};--y:${(i * 53) % 60}` })));
      mot('Xem bào tử rơi xuống đâu', dap);
    } }, '!'));
  }
  // Ba nơi bào tử đáp xuống, kéo ngày để so
  function dap() {
    const da = new Set(); mam.noi(c.noi.hoi); nut.replaceChildren(); san.className = 'ba-noi';
    const cac = c.noi.ds.map(n => { const v = tao('span', {}); v.innerHTML = o(n.id, false, 0); const b = tao('button', { class: 'the o-noi-dap', type: 'button', onclick: () => {
      if (da.has(n.id)) return; da.add(n.id); keng(480 + da.size * 80, 0.12); v.innerHTML = o(n.id, true, 0); b.disabled = true;
      if (da.size === c.noi.ds.length) keo(); } }, v, tao('strong', {}, n.ten)); return { n, v, b }; });
    san.replaceChildren(...cac.map(x => x.b));
    function keo() {
      mam.noi(c.noi.keo); const nhan = tao('strong', {}, 'Ngày 0'); let xa = 0;
      const k = tao('input', { type: 'range', min: 0, max: 3, step: 1, value: 0, 'aria-label': 'Kéo ngày', oninput: () => {
        const g = Math.min(+k.value, xa + 1); k.value = g; xa = Math.max(xa, g); nhan.textContent = `Ngày ${g * 5}`; k.setAttribute('aria-valuetext', nhan.textContent);
        cac.forEach(x => { x.v.innerHTML = o(x.n.id, true, x.n.id === 'rom' ? g : 0); }); mam.noi(c.noi.moc[g]); keng(420 + g * 60, 0.08);
        if (g === 3) { vui(); xong(); }
      } });
      nut.replaceChildren(tao('label', { class: 'thanh-keo rong' }, nhan, k)); k.focus({ preventScroll: true });
    }
  }
}

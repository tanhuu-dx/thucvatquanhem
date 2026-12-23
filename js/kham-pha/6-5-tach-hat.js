// Trạm 6.5: bóc vỏ, mở đôi hạt đậu, soi bên trong; đoán phần nào ra trước rồi kéo từng ngày nảy mầm.
import { tao, bongThoai } from '../man-hinh/chung.js';
import { keng, ngo, vui } from '../loi/am-thanh.js';

export default function tachHat(khung, { thamSo: c, xong }) {
  const mam = bongThoai('mam', 'Mầm', c.moDau), nut = tao('div', { class: 'tum' });
  const anh = tao('img', { src: 'tranh/mon/d-hat.webp', alt: 'Hạt đậu còn nguyên vỏ' }), san = tao('div', { class: 'san-hat' }, anh);
  khung.append(mam.el, san, nut);
  const mot = (chu, viec) => { nut.replaceChildren(tao('button', { class: 'nut chinh to', type: 'button', onclick: viec }, chu)); };
  const doi = (s, alt) => { anh.src = `tranh/mon/${s}.webp`; anh.alt = alt; anh.classList.remove('hien-ra'); void anh.offsetWidth; anh.classList.add('hien-ra'); keng(560, 0.15); };
  mot(c.nutVo, () => { doi('d-trong', 'Hạt đậu đã bóc vỏ, có đường chia đôi'); mam.noi(c.vo); mot(c.nutMo, () => {
    doi('d-doi', 'Hạt đậu mở đôi, thấy cây con bé xíu bên trong'); mam.noi(c.mo); nut.replaceChildren(); const thay = new Set();
    san.append(...c.phan.map((p, i) => tao('button', { class: 'cham-soi', type: 'button', style: `left:${p.x}%;top:${p.y}%`, 'aria-label': `Soi chỗ ${i + 1}`, onclick: e => {
      keng(520 + i * 80, 0.15); mam.noi(p.noi); thay.add(i); e.currentTarget.textContent = '✓'; e.currentTarget.classList.add('thay');
      if (thay.size === c.phan.length && !nut.firstChild) mot(c.nutGieo, doan);
    } }, String(i + 1))));
  }); });
  function doan() {
    san.replaceChildren(anh); doi('d-1', 'Hạt đậu nằm trong đất ẩm'); mam.noi(c.hoi);
    nut.replaceChildren(...c.chon.map(x => tao('button', { class: 'nut to', type: 'button', onclick: () => { keng(500, 0.12); keoNgay(x); } }, x)));
  }
  function keoNgay(chon) {
    mam.noi(c.keo.replace('{x}', chon.toLowerCase())); nut.replaceChildren();
    let truoc = 0, xa = 0; const nhan = tao('strong', {}, 'Ngày 0');
    const keo = tao('input', { type: 'range', min: 0, max: 8, step: 1, value: 0, 'aria-label': 'Kéo từng ngày', oninput: () => {
      const d = Math.min(+keo.value, xa + 2); keo.value = d; xa = Math.max(xa, d); nhan.textContent = `Ngày ${d}`; keo.setAttribute('aria-valuetext', `Ngày ${d}`);
      const n = c.ngay.filter(x => x.tu <= d).at(-1); if (n.anh !== truoc) { truoc = n.anh; doi(n.anh, n.ta); mam.noi(n.noi.replace('{y}', chon === c.chon[c.dung] ? c.trung : c.lech)); }
      if (d === 8) { vui(); xong(); }
    } });
    truoc = c.ngay[0].anh; san.after(tao('label', { class: 'thanh-keo' }, nhan, keo)); keo.focus({ preventScroll: true });
  }
}

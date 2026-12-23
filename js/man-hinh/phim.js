// Phim mở truyện: tự chạy từng cảnh có hình cử động và phụ đề, cuối phim bé tự tay xua sương. Lời ở noi-dung/chuyen.json, mục "phim".
import { tao } from './chung.js';
import { keng, vui, dung, doc, dangDoc } from '../loi/am-thanh.js';
import { itChuyenDong } from '../loi/hoat-canh.js';

const TEN = { ong: 'Ông', mam: 'Mầm', dom: 'Đốm' };
const EM = 'cubic-bezier(.3,1.4,.5,1)';

export function dungPhim({ phim, xua }, { luc, xong }) {
  const it = itChuyenDong();
  const nen = tao('img', { class: 'nen-phim', src: 'tranh/vuon.webp', alt: '' }), vat = tao('div', { class: 'vat-phim' }), suong = tao('div', { class: 'suong-phim' }, tao('i'), tao('i'), tao('i'));
  const san = tao('div', { class: 'san-phim', role: 'img', 'aria-label': 'Phim ngắn: sương kéo về khu vườn của ông' }, nen, suong, vat);
  const ai = tao('strong'), chu = tao('span'), loi = tao('p', { class: 'phu-de', 'aria-live': 'polite' }, ai, chu);
  const cham = tao('div', { class: 'cham-phim', 'aria-hidden': 'true' }, phim.map(() => tao('i')), tao('i'));
  const dungLai = tao('button', { class: 'nut', type: 'button', onclick: () => it ? canh(i + 1) : doiDung() }, it ? 'Tiếp' : 'Tạm dừng');
  const bo = tao('button', { class: 'nut', type: 'button', onclick: () => { dung(); choiXua(); } }, 'Bỏ qua phim');
  const nut = tao('p', { class: 'hang giua nut-phim' }, dungLai, bo);
  let i = -1, hen = 0, han = 0, con = 0, ngung = false;

  // Đặt một hình: x, y là phần trăm (chân hình), cao là phần trăm chiều cao sân
  const hinh = (tranh, x, y, cao, lop = '') => { const e = tao('img', { src: `tranh/${tranh}.webp`, alt: '', class: lop, style: `left:${x}%;top:${y}%;height:${cao}%` }); vat.append(e); return e; };
  const dong = (e, kieu, dai, tre = 0, o = {}) => { const a = e.animate(kieu, { duration: dai, delay: tre, fill: 'both', easing: 'ease-in-out', ...o }); if (it) { if (o.iterations === Infinity) a.cancel(); else a.finish(); } return a; };
  const moc = (e, tre = 0) => dong(e, [{ transform: 'translate(-50%,-100%) scale(0)' }, { transform: 'translate(-50%,-100%) scale(1)' }], 700, tre, { easing: EM });
  const nhun = (e, tre = 0) => dong(e, [{ translate: '0 0' }, { translate: '0 -5%' }, { translate: '0 0' }], 900, tre, { iterations: Infinity });
  const keoSuong = (tu, den, dai) => { dong(suong, [{ opacity: tu }, { opacity: den }], dai); dong(nen, [{ filter: `saturate(${1 - tu * .8})` }, { filter: `saturate(${1 - den * .8})` }], dai); };
  function trangGiay(cay, x, y, cao) { const e = tao('div', { class: 'to-giay', style: `left:${x}%;top:${y}%;height:${cao}%` }, tao('img', { src: `tranh/cay/${cay}-vuon.webp`, alt: '' })); vat.append(e); return e; }

  const CANH = {
    vuon() {
      nhun(hinh('ong-dung', 50, 96, 46), 900); vat.lastChild.animate && dong(vat.lastChild, [{ opacity: 0 }, { opacity: 1 }], 500);
      [['huong-duong', 14, 84, 32], ['hoa-hong', 30, 94, 24], ['chuoi', 86, 82, 44], ['ca-chua', 72, 95, 26]].forEach(([c, x, y, h], k) => { moc(hinh(`cay/${c}-vuon`, x, y, h), 500 + k * 450); setTimeout(() => i === 0 && !it && keng(440 + k * 80, .15), 500 + k * 450); });
    },
    so() {
      hinh('ong-dung', 20, 97, 50); const s = tao('div', { class: 'cuon-so' }); vat.append(s);
      ['tre', 'sen', 'xoai', 'hoa-cuc'].forEach((c, k) => { const t = tao('div', { class: 'to-so', style: `z-index:${9 - k}` }, tao('img', { src: `tranh/cay/${c}-vuon.webp`, alt: '' })); s.append(t); if (k < 3) dong(t, [{ transform: 'rotateY(0)' }, { transform: 'rotateY(-180deg)' }], 700, 900 + k * 1000); });
      dong(s, [{ opacity: 0, scale: .6 }, { opacity: 1, scale: 1 }], 500, 0, { easing: EM });
    },
    suong() {
      hinh('ong-dung', 50, 96, 46); [['huong-duong', 14, 84, 32], ['hoa-hong', 30, 94, 24], ['chuoi', 86, 82, 44], ['ca-chua', 72, 95, 26]].forEach(([c, x, y, h]) => { const e = hinh(`cay/${c}-vuon`, x, y, h); dong(e, [{ filter: 'saturate(1)' }, { filter: 'saturate(.1) brightness(1.15)', opacity: .55 }], 2800, 500); });
      keoSuong(0, .85, 3000);
    },
    gio() {
      keoSuong(.85, .7, 400); const o = hinh('ong-dung', 22, 97, 50); dong(o, [{ rotate: '0deg' }, { rotate: '-6deg' }, { rotate: '4deg' }, { rotate: '0deg' }], 900, 200, { iterations: 3 });
      ['tre', 'sen', 'xoai', 'huong-duong', 'nam-rom', 'hoa-dao', 'duoc'].forEach((c, k) => { const e = trangGiay(c, 34, 74, 22), g = k * 47; dong(e, [{ transform: 'translate(-50%,-50%) rotate(0) scale(.4)', opacity: 0 }, { transform: `translate(${20 + k * 34}%,${-60 - (k % 3) * 60}%) rotate(${g}deg) scale(1)`, opacity: 1, offset: .35 }, { transform: `translate(${340 + k * 40}%,${-260 + (k % 4) * 90}%) rotate(${g + 300}deg) scale(.7)`, opacity: it ? 1 : 0 }], 2600, 250 + k * 330); if (it) e.style.transform = `translate(${k * 45}%,${-50 - (k % 3) * 70}%)`; });
      if (!it) for (let k = 0; k < 7; k++) setTimeout(() => i === 3 && keng(700 - k * 50, .12), 250 + k * 330);
    },
    mam() {
      keoSuong(.7, .5, 600); const m = hinh('mam', 50, 92, 52); dong(m, [{ transform: 'translate(-50%,60%) scale(.5)' }, { transform: 'translate(-50%,-135%) scale(1.02,1.06)', offset: .55 }, { transform: 'translate(-50%,-100%) scale(1.08,.9)', offset: .8 }, { transform: 'translate(-50%,-100%) scale(1)' }], 1100, 150); nhun(m, 1300);
    },
    hoi() {
      keoSuong(.5, .5, 1); nhun(hinh('mam', 28, 94, 44)); const b = tao('div', { class: 'bong-nghi' }); vat.append(b);
      ['nhan', 'dua', 'phuong', 'bang', 'nhan'].forEach((c, k, ds) => { const e = tao('img', { src: `tranh/cay/${c}-vuon.webp`, alt: '' }); b.append(e); if (k < ds.length - 1) dong(e, [{ opacity: 0 }, { opacity: 1, offset: .2 }, { opacity: 1, offset: .8 }, { opacity: 0 }], 900, 300 + k * 900); else dong(e, [{ opacity: 0 }, { opacity: 1 }], 300, 300 + k * 900); });
      b.append(tao('span', {}, '?')); dong(b, [{ opacity: 0, scale: .3 }, { opacity: 1, scale: 1 }], 500, 0, { easing: EM });
    },
    dom() {
      keoSuong(.5, .75, 300); const s = tao('div', { class: 'den-dom' }); vat.append(s); const d = hinh('dom', 50, 62, 34);
      const bay = [{ left: '-10%', top: '40%' }, { left: '30%', top: '75%', offset: .4 }, { left: '72%', top: '50%', offset: .75 }, { left: '50%', top: '62%' }]; dong(d, bay, 2600); dong(s, bay, 2600); nhun(d, 2600);
    },
  };

  function canh(k) {
    clearTimeout(hen); if (k >= phim.length) return choiXua();
    i = k; const c = phim[k]; vat.getAnimations?.({ subtree: true }).forEach(a => a.cancel()); vat.replaceChildren();
    [...cham.children].forEach((e, n) => e.classList.toggle('qua', n <= k)); ai.textContent = c.ai ? `${TEN[c.ai]}: ` : ''; chu.textContent = c.cau; loi.dataset.ai = c.ai ?? '';
    CANH[c.canh](); if (it) return;
    doc(c.cau, c.ai); con = Math.max(3400, 1500 + c.cau.split(' ').length * 330); cho();
  }
  // Giọng đọc còn chưa hết câu thì chờ thêm rồi mới sang cảnh
  function cho() { han = Date.now() + con; hen = setTimeout(() => { if (!san.isConnected) return dung(); if (dangDoc()) { con = 400; return cho(); } canh(i + 1); }, con); }
  function doiDung() {
    ngung = !ngung; dungLai.textContent = ngung ? 'Xem tiếp' : 'Tạm dừng'; san.getAnimations?.({ subtree: true }).forEach(a => ngung ? a.pause() : a.playState === 'paused' && a.play());
    if (ngung) { clearTimeout(hen); con = Math.max(600, han - Date.now()); dung(); } else cho();
  }

  // Đoạn cuối: bé xoa tay lên màn hình cho sương tan, trang sổ đầu tiên hiện ra
  function choiXua() {
    clearTimeout(hen); i = 99; san.getAnimations?.({ subtree: true }).forEach(a => a.cancel()); vat.replaceChildren(); suong.style.opacity = 0; nen.style.filter = '';
    [...cham.children].forEach(e => e.classList.add('qua'));
    const lan = [hinh('cay/huong-duong-vuon', 14, 84, 32), hinh('cay/hoa-hong-vuon', 32, 95, 26), hinh('cay/chuoi-vuon', 87, 82, 44), hinh('mam', 66, 95, 26)], giay = trangGiay('tre', 50, 62, 30);
    const v = tao('canvas', { class: 'man-suong' }); vat.append(v); const r = san.getBoundingClientRect(), W = v.width = Math.round(r.width) || 390, H = v.height = Math.round(r.height) || 380, g = v.getContext('2d');
    const l = g.createLinearGradient(0, 0, 0, H); l.addColorStop(0, '#dfe7ee'); l.addColorStop(1, '#c6d2dc'); g.fillStyle = l; g.fillRect(0, 0, W, H);
    for (let k = 0; k < 40; k++) { const x = (k * 137.5) % W, y = (k * 83.7) % H, R = 40 + (k * 29) % 70, m = g.createRadialGradient(x, y, 0, x, y, R); m.addColorStop(0, 'rgb(255 255 255/.5)'); m.addColorStop(1, 'rgb(255 255 255/0)'); g.fillStyle = m; g.fillRect(x - R, y - R, 2 * R, 2 * R); }
    const o = new Set(), CO = 12, ban = Math.max(38, W * .1); let truoc = null, het = false, dem = 0;
    ai.textContent = 'Đốm: '; chu.textContent = xua.moi; loi.dataset.ai = 'dom'; doc(xua.moi, 'dom');
    const tay = !it && tao('div', { class: 'ban-tay', 'aria-hidden': 'true' }); if (tay) vat.append(tay);
    function xoa(x, y) {
      g.globalCompositeOperation = 'destination-out'; const p = truoc ?? [x, y], n = Math.ceil(Math.hypot(x - p[0], y - p[1]) / (ban / 3)) || 1;
      for (let k = 1; k <= n; k++) { const a = p[0] + (x - p[0]) * k / n, b = p[1] + (y - p[1]) * k / n, m = g.createRadialGradient(a, b, ban * .35, a, b, ban); m.addColorStop(0, '#000'); m.addColorStop(1, 'transparent'); g.fillStyle = m; g.fillRect(a - ban, b - ban, 2 * ban, 2 * ban);
        for (let c = 0; c < CO; c++) for (let d = 0; d < CO; d++) if (Math.hypot((c + .5) * W / CO - a, (d + .5) * H / CO - b) < ban * .85) o.add(c * CO + d); }
      truoc = [x, y]; if (++dem % 14 === 0) keng(500 + o.size * 3, .08); if (o.size > CO * CO * .55) tan();
    }
    const cho = e => { const q = v.getBoundingClientRect(); return [(e.clientX - q.left) * W / q.width, (e.clientY - q.top) * H / q.height]; };
    v.addEventListener('pointerdown', e => { v.setPointerCapture(e.pointerId); if (tay) tay.remove(); truoc = null; xoa(...cho(e)); }); v.addEventListener('pointermove', e => { if (e.buttons || e.pointerType === 'touch') xoa(...cho(e)); }); v.addEventListener('pointerup', () => { truoc = null; });
    function tan() {
      if (het) return; het = true; if (tay) tay.remove(); dung(); vui(); dong(v, [{ opacity: 1 }, { opacity: 0 }], 700).finished.catch(() => {}).then(() => v.remove());
      dong(giay, [{ transform: 'translate(-50%,-50%) rotate(-8deg) scale(1)' }, { transform: 'translate(-50%,-50%) rotate(4deg) scale(1.35)' }], 700, 200, { easing: EM }); nhun(lan[3], 300);
      ai.textContent = 'Ông: '; chu.textContent = xua.xong; loi.dataset.ai = 'ong'; doc(xua.xong, 'ong'); const d = xong(); nut.replaceChildren(...d); d[0].focus({ preventScroll: true });
    }
    const giup = tao('button', { class: 'nut', type: 'button', onclick: () => { giup.disabled = true; if (it) return tan(); if (tay) tay.remove(); truoc = null; let k = 0; const buoc = () => { if (het || !v.isConnected) return; xoa(W * (.5 + .45 * Math.sin(k / 5)), H * Math.min(1, k / 75)); k++; requestAnimationFrame(buoc); }; buoc(); } }, xua.nho);
    nut.replaceChildren(giup); luc?.();
  }
  return { el: tao('div', { class: 'phim' }, san, loi, cham, nut), chay: () => canh(0) };
}

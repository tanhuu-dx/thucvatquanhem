// Tạo khối cho hình SVG vẽ trong các hoạt động: mảng màu phẳng thành mảng có sáng tối, nét to thành ống bóng.
// Hoạt động vẫn vẽ bằng màu phẳng như cũ (thuộc tính fill giữ nguyên), nên không phải lo chuyện ánh sáng.
const NS = 'http://www.w3.org/2000/svg';
let kho = null;
const da = new Set();

/** Ảnh nhỏ đặt trong SVG: mã hình ở tranh/mon, góc trên trái và cạnh. */
export const hinh = (id, x, y, c, them = '') => `<image href="tranh/mon/${id}.webp" x="${x}" y="${y}" width="${c}" height="${c}" ${them}/>`;

const doc = s => s.startsWith('rgb') ? s.match(/\d+/g).slice(0, 3).map(Number) : [1, 2, 3].map(i => s.length === 4 ? parseInt(s[i] + s[i], 16) : parseInt(s.slice(i * 2 - 1, i * 2 + 1), 16));
const tron = (m, n, t) => `rgb(${m.map((v, i) => Math.round(v + (n[i] - v) * t)).join(',')})`;
const TRANG = [255, 255, 255], TOI = [28, 22, 50];

function chuyenSac(kieu, mau) {
  const id = `k-${kieu}-${mau.replace(/[^0-9a-z]/gi, '-')}`;
  if (da.has(id)) return id;
  if (da.size > 400) { da.clear(); kho.replaceChildren(); }
  if (!kho?.isConnected) {
    const s = document.createElementNS(NS, 'svg'); s.setAttribute('aria-hidden', 'true'); s.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
    kho = document.createElementNS(NS, 'defs'); s.append(kho); document.body.append(s); da.clear();
  }
  const m = doc(mau), dam = m[0] * 0.3 + m[1] * 0.59 + m[2] * 0.11 < 90;
  const [loai, vi, diem] = {
    cau: ['radialGradient', { cx: 0.36, cy: 0.28, r: 0.78 }, [[0, tron(m, TRANG, 0.42)], [0.42, tron(m, TRANG, 0)], [1, tron(m, TOI, 0.3)]]],
    mang: ['linearGradient', { x1: 0.1, y1: 0, x2: 0.55, y2: 1 }, [[0, tron(m, TRANG, 0.26)], [0.45, tron(m, TRANG, 0)], [1, tron(m, TOI, 0.24)]]],
    troi: ['linearGradient', { x1: 0, y1: 0, x2: 0, y2: 1 }, [[0, tron(m, TRANG, 0)], [1, dam ? tron(m, [120, 130, 200], 0.35) : tron(m, TRANG, 0.55)]]],
    dat: ['linearGradient', { x1: 0, y1: 0, x2: 0, y2: 1 }, [[0, tron(m, TRANG, 0.14)], [0.2, tron(m, TRANG, 0)], [1, tron(m, TOI, 0.32)]]],
  }[kieu];
  const g = document.createElementNS(NS, loai); g.id = id;
  for (const k in vi) g.setAttribute(k, vi[k]);
  for (const [o, c] of diem) { const s = document.createElementNS(NS, 'stop'); s.setAttribute('offset', o); s.setAttribute('stop-color', c); g.append(s); }
  kho.append(g); da.add(id);
  return id;
}

function to(e) {
  const mau = e.getAttribute('fill'), so = k => +(e.getAttribute(k) ?? 0);
  if (mau && /^(#[0-9a-f]{3}([0-9a-f]{3})?|rgb\()/i.test(mau) && !e.style.fill) {
    const cau = e.tagName === 'circle' || e.tagName === 'ellipse', nho = cau && Math.max(so('r'), so('rx')) < 2.6;
    if (nho || mau === '#fffdf7') return; // chấm quá bé, và nền của chữ
    const vb = e.ownerSVGElement?.viewBox.baseVal, rong = e.tagName === 'rect' && vb && so('width') >= vb.width * 0.95;
    e.style.fill = `url(#${chuyenSac(cau ? 'cau' : !rong ? 'mang' : so('y') <= vb.y ? 'troi' : 'dat', mau)})`;
  }
  const net = e.getAttribute('stroke'), w = so('stroke-width');
  if (e.tagName === 'path' && w >= 7 && e.getAttribute('fill') === 'none' && net?.startsWith('#') && !e.classList.length && !e.hasAttribute('pathLength')) {
    const b = e.cloneNode(); b.removeAttribute('id'); b.dataset.bong = ''; b.setAttribute('stroke', tron(doc(net), TRANG, 0.5)); b.setAttribute('stroke-width', w * 0.28); b.setAttribute('stroke-opacity', '.7');
    b.style.translate = `${-w * 0.16}px ${-w * 0.12}px`; e.after(b);
  }
}

/** Tạo khối cho mọi SVG đang có và sẽ được vẽ thêm trong khung. */
export function toKhoi(khung) {
  const lam = goc => { for (const e of [goc, ...goc.querySelectorAll('path, rect, circle, ellipse')]) if (/^(path|rect|circle|ellipse)$/.test(e.tagName) && !('bong' in e.dataset) && !('phang' in e.dataset)) to(e); };
  lam(khung);
  new MutationObserver(ds => { for (const d of ds) for (const n of d.addedNodes) if (n.nodeType === 1) lam(n); }).observe(khung, { childList: true, subtree: true });
}

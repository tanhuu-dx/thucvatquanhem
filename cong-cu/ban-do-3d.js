// Khu vườn lớn cho trang chủ: bảy tiểu cảnh, điểm đến Huế, đường mòn, trên một mặt đất chung. Chỉ dùng để chụp ảnh (cong-cu/chup-ban-do.js).
import { T, V, vl, bong, khoi, ong, vanVe, lamDom, vanNhieu, ngau, tron, TAU } from '../js/khong-gian/do-nghe.js';
import { buong } from './may-anh.js';
import { VUNG, bongHoa } from './vung-3d.js';
import { cay, da, may as damMay, co } from './canh-3d-2.js';
import { than, go, dat, G } from './cay-3d-2.js';

// Chỗ của từng vùng trên mặt đất [x, z, cỡ], cho màn ngang và màn dọc; 'hue' là chuyến đi Huế
export const BO_CUC = {
  ngang: { co: [1600, 900], tam: [0, -1.2], rong: 56, ds: { 1: [-20, 8.5, 1], 2: [-17.5, -8, 1], 3: [-7, 5, 0.95], 4: [-1.5, -10, 0.95], 5: [6.5, 6.5, 0.95], 6: [11.5, -8.5, 1], 7: [20, 3.5, 0.95], hue: [22.5, -15, 0.8] } },
  doc: { co: [800, 1780], tam: [0, 2.6], rong: 25, ds: { 1: [-5.4, -27, 0.95], 2: [5.4, -20, 0.95], 3: [-5.4, -11.5, 0.95], 4: [5.4, -3, 0.95], 5: [-5.4, 5, 0.95], 6: [5.4, 13, 0.95], 7: [-5.4, 22, 0.95], hue: [5.6, 29, 0.85] } },
};
const NANG_CAO = { 1: 0.75, 2: 0.6, 3: 1.9, 4: 0.6, 5: 0.7, 6: 0.7, 7: 2.9, hue: 0.6 }; // bệ nhô lên khỏi mặt đất bao nhiêu
const MAU = { 1: ['#b9e07a', 7], 2: ['#f0d79e', 9], 3: ['#c9b06a', 8], 4: ['#f3dc7c', 8], 5: ['#6f6a98', 8.5], 6: ['#f7b9d0', 8.5], 7: ['#b98a5c', 8], hue: ['#efd7a2', 9] };

// Thuyền có mui trên phá
export function thuyen(m = go('#8a5a34', '#6b4426', '#b07c4c')) {
  const t = new T.Shape(); t.moveTo(-1.5, 0.42); t.quadraticCurveTo(0, -0.42, 1.5, 0.42); t.lineTo(1.3, 0.42); t.quadraticCurveTo(0, 0.1, -1.3, 0.42);
  const v = khoi(new T.ExtrudeGeometry(t, { depth: 0.62, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.08, bevelSegments: 3 }), m); const mui = khoi(new T.CylinderGeometry(0.42, 0.42, 1.0, 24, 1, true, 0, Math.PI), vl('#d9b56a', { side: T.DoubleSide, roughness: 0.9 })); mui.rotation.set(0, 0, Math.PI / 2); mui.position.set(0, 0.4, 0.31);
  return G(v, mui);
}
function hue(g) {
  const n = khoi(new T.CylinderGeometry(4.6, 4.6, 0.9, 72), [vl('#2f8fa8', { roughness: 0.3 }), new T.MeshPhysicalMaterial({ color: '#46b0c0', roughness: 0.08, clearcoat: 1 }), vl('#2b7f9c')], 0, -0.5, 0);
  const b = khoi(new T.SphereGeometry(2.6, 48, 24), vl('#fff', { map: vanNhieu('#8fbf5c', ['#a3cf6d', '#7bab4c'], [5, 3], 900), roughness: 1 }), 2.1, -0.55, -1.6); b.scale.set(1, 0.34, 0.8); const m = go('#8a5a34', '#6b4426', '#b07c4c');
  g.add(n, b, dat(thuyen(), -0.6, -0.02, 1.9, 1.15, 0.35), cay('thanh-tra', 2.2, -1.5, 0.95, 0, 0.25), cay('duoc', -2.4, -1.6, 0.8, 0, -0.1), cay('ban', -0.6, -2.9, 0.75, 0, -0.1));
  for (let i = 0; i < 9; i++) g.add(than([[-3.6 + i * 0.35, -0.2, 0.9 - i * 0.12], [-3.6 + i * 0.35, 0.75, 0.9 - i * 0.12]], 0.045, 0.04, m, 4)); // cọc nò sáo bắt cá
}
// Đường mòn uốn lượn: giữa hai vùng thêm hai chỗ cong
const duong = ds => { const k = [1, 2, 3, 4, 5, 6, 7, 'hue'].map(i => V(ds[i][0], 0, ds[i][1])), d = []; k.forEach((a, i) => { d.push(a); const b = k[i + 1]; if (!b) return; const n = V(b.z - a.z, 0, a.x - b.x).normalize(); d.push(a.clone().lerp(b, 0.38).addScaledVector(n, 1.5), a.clone().lerp(b, 0.62).addScaledVector(n, -1.5)); }); return new T.CatmullRomCurve3(d, false, 'centripetal'); };

export function chupBanDo(kieu) {
  const { co: [w, h], tam, rong, ds } = BO_CUC[kieu], { may, canh, nang, troi } = buong(), nghieng = kieu === 'doc' ? 0.95 : 0.82, r = ngau(11);
  const xa = rong / 2 / Math.tan(Math.PI / 18) / (w / h), m = new T.PerspectiveCamera(20, w / h, 5, 800); m.position.set(tam[0], Math.sin(nghieng) * xa, tam[1] + Math.cos(nghieng) * xa); m.lookAt(tam[0], 0, tam[1]); m.updateMatrixWorld(true);
  const b = nang.shadow.camera, R = Math.max(rong, rong * h / w) * 0.85; b.left = b.bottom = -R; b.right = b.top = R; b.far = 200; nang.position.set(-26, 52, 30); nang.target.position.set(...[tam[0], 0, tam[1]]); nang.shadow.mapSize.set(4096, 4096); nang.shadow.bias = -0.001; nang.intensity = 2.0; troi.intensity = 0.95; canh.environmentIntensity = 0.5;
  // Mặt đất vẽ một lần: cỏ, màu riêng quanh mỗi vùng, đường mòn
  const L = kieu === 'doc' ? 96 : 100, P = 2048, px = (x, z) => [(x - tam[0]) / L * P + P / 2, (z - tam[1]) / L * P + P / 2], k = P / L, cong = duong(ds).getPoints(260);
  const van = vanVe(P, P, g => {
    g.fillStyle = '#6fa548'; g.fillRect(0, 0, P, P); lamDom(g, P, P, 5200, ['#7fb555', '#5f963d', '#8cc062', '#689e43'], 2, 12, ngau(4)); g.globalAlpha = 1;
    for (const i in ds) { const [x, y] = px(ds[i][0], ds[i][1]), R2 = MAU[i][1] * k, n = g.createRadialGradient(x, y, R2 * 0.35, x, y, R2); n.addColorStop(0, MAU[i][0]); n.addColorStop(0.6, `${MAU[i][0]}b0`); n.addColorStop(1, `${MAU[i][0]}00`); g.fillStyle = n; g.beginPath(); g.arc(x, y, R2, 0, TAU); g.fill(); }
    g.lineCap = g.lineJoin = 'round'; for (const [d, c] of [[1.95, '#a87c4a'], [1.55, '#ead0a0']]) { g.strokeStyle = c; g.lineWidth = d * k; g.beginPath(); cong.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](...px(p.x, p.z))); g.stroke(); }
    for (let i = 0; i < 900; i++) { const p = cong[Math.floor(r() * cong.length)], [x, y] = px(p.x + (r() - 0.5) * 1.6, p.z + (r() - 0.5) * 1.6); g.fillStyle = r() < 0.5 ? '#e2c48c' : '#fbeccb'; g.beginPath(); g.ellipse(x, y, 1.5 + r() * 3, 1 + r() * 2, r() * 3, 0, TAU); g.fill(); }
  }); van.anisotropy = 8;
  const san = khoi(new T.PlaneGeometry(L, L), vl('#fff', { map: van, roughness: 1 }), tam[0], 0, tam[1]); san.rotation.x = -Math.PI / 2; canh.add(san);
  const cho = {};
  for (const i in ds) { const [x, z, s] = ds[i], g = new T.Group(), y = NANG_CAO[i] * s; if (i === 'hue') hue(g); else VUNG[i].dung(g, ngau(i * 7), { nang: new T.DirectionalLight(), canh, bongRong() {} }); g.traverse(o => { if (o.isPointLight) o.intensity *= 0.6; }); for (const o of [...g.children]) if (o.position.y > (i === '4' ? 3.0 : 3.3) || ['#dff0ff'].includes(`#${o.material?.emissive?.getHexString()}`) || (i === '4' && o.material?.blending === T.AdditiveBlending)) g.remove(o); // bỏ mây, mặt trời: nhìn từ trên xuống thì chúng nằm lên cỏ
    if (i === '1' || i === '2') g.traverse(o => { if (o.material?.emissiveIntensity === 0.35) o.visible = false; }); dat(g, x, y, z, s, { 3: -0.35, 7: -0.35 }[i] ?? 0.15); canh.add(g);
    const p = V(x, y + 0.6, z).project(m), q = V(x + 4.6 * s, y + 0.6, z).project(m); cho[i] = [Math.round((p.x + 1) * 500) / 10, Math.round((1 - p.y) * 500) / 10, Math.round((q.x - p.x) * 500) / 10]; }
  // Cây cối, hoa, đá rải giữa các vùng, tránh đường mòn
  const trong2 = (x, z, d) => Object.values(ds).every(p => Math.hypot(p[0] - x, p[1] - z) > 4.6 * p[2] + d) && cong.every(p => Math.hypot(p.x - x, p.z - z) > 1.3 + d * 0.5), hx = rong * 0.62, hz = rong * h / w * 0.8, vt = [];
  for (let t = 0; t < 4000 && vt.length < (kieu === 'doc' ? 34 : 60); t++) { const x = tam[0] + (r() - 0.5) * 2 * hx, z = tam[1] + (r() - 0.5) * 2 * hz; if (trong2(x, z, 1.3) && vt.every(p => Math.hypot(p[0] - x, p[1] - z) > 2.6)) vt.push([x, z]); }
  const LOAI = ['xoai', 'bang', 'chuoi', 'thong', 'phuong', 'mit', 'hoa-dao', 'tre']; vt.forEach(([x, z], i) => canh.add(i % 5 === 4 ? da(x, z, 0.3 + r() * 0.35) : cay(LOAI[i % LOAI.length], x, z, 0.55 + r() * 0.3, r() * 6)));
  const HOA = ['#ff6f91', '#ffb03a', '#c77dff', '#ffffff', '#ffe45a']; for (let t = 0, n = 0; t < 3000 && n < (kieu === 'doc' ? 60 : 110); t++) { const x = tam[0] + (r() - 0.5) * 2 * hx, z = tam[1] + (r() - 0.5) * 2 * hz; if (!trong2(x, z, 0.2)) continue; canh.add(dat(bongHoa(HOA[n % 5], { cao: 0.4, dai: 0.4 }), x, 0, z, 0.9, r() * 6)); n++; }
  may.setPixelRatio(1); may.setSize(w * 1.5, h * 1.5, false); may.setClearColor('#bfe8f7', 1); may.render(canh, m); may.setClearColor('#000', 0);
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(may.domElement, 0, 0, w, h);
  return { anh: c.toDataURL('image/webp', 0.8), cho, duong: cong.filter((_, i) => i % 5 === 0).map(p => { const q = p.clone().project(m); return [Math.round((q.x + 1) * 500) / 10, Math.round((1 - q.y) * 500) / 10]; }) };
}

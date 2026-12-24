// 20 cây thêm cho các trạm mở rộng (đợt 5). Cùng quy ước với cay-3d.js: mặt đất ở y = 0, phần dưới đất nằm trong nhóm "duoi".
import { T, V, vl, bong, ong, khoi, ban, phien, vanVe, vanNhieu, ngau, tron, TAU } from '../js/khong-gian/do-nghe.js';
import { tauDua } from '../js/khong-gian/cay-coi.js';
import { CAY, D, DAM, G, KHUNG, LA, bi, canhToi, dan, dat, duoi, go, hoa, la, laDon, longChim, mLa, mot, nho, quaTreo, rai, reChum, reCoc, tan, than } from './cay-3d.js';
export * from './cay-3d.js';

const co = (k, x, y, z) => { k.scale.set(x, y, z); return k; };
const tien = (ds, m, n = 28) => khoi(new T.LatheGeometry(ds.map(p => new T.Vector2(...p)), n), m);
const laTim = () => la(0.62, 0.56, D.tim, { cong: 0.4, gap: 0.14 });
const nuocTron = (r = 1.85) => { const n = khoi(new T.CylinderGeometry(r, r, 0.05, 64), new T.MeshPhysicalMaterial({ color: '#56b9dc', transparent: true, opacity: 0.75, roughness: 0.05, clearcoat: 1 }), 0, 0, 0.1, false); n.scale.z = 0.7; return n; };
// Dây leo quấn quanh trụ: các điểm trên đường xoắn
const xoan = (R, h, vong, n = 60) => rai(n, (_, u) => [Math.sin(u * vong * TAU) * R, u * h, Math.cos(u * vong * TAU) * R]);
// Thân ba cạnh dẹt của quỳnh, thanh long
const lapXanh = (a, m = ['#3f8f45', '#7cc05a', '#cfe89a']) => mLa(...m, a);

Object.assign(CAY, {
  cau() {
    const van = nho('thancau', () => { const t = vanVe(64, 1024, c => { const n = c.createLinearGradient(0, 0, 0, 1024); n.addColorStop(0, '#8fae62'); n.addColorStop(0.25, '#a79f82'); n.addColorStop(1, '#8f8470'); c.fillStyle = n; c.fillRect(0, 0, 64, 1024); for (let i = 0; i < 34; i++) { c.fillStyle = '#e2dcc4'; c.fillRect(0, i * 30, 64, 4); } }); t.rotation = Math.PI / 2; t.center.set(0.5, 0.5); return bong('#fff', { map: t, roughness: 0.7 }); });
    const g = G(than([[0, -0.03, 0], [0.02, 1.4, 0], [0, 2.75, 0]], u => tron(0.105, 0.075, u) * (1 + Math.pow(1 - u, 10) * 0.6), 0, van, 60), than([[0, 2.72, 0], [0, 2.95, 0], [0, 3.15, 0]], u => 0.085 + 0.03 * Math.sin(u * 3.1), 0, '#6fae4a', 16));
    const h = longChim(1.25, 15, 0.42, 0.075, { cong: 0.95 });
    g.add(dan(h, LA(), rai(9, (i, u) => [0, 3.12, 0, i * 2.4 + 0.6, 0.12 + u * 1.0, 1 - u * 0.12])));
    for (let i = 0; i < 26; i++) { const a = i * 2.4, R = 0.1 + (i % 4) * 0.055; g.add(bi(0.055, i % 5 ? '#8fbf45' : '#e8952e', Math.sin(a) * R + 0.12, 2.66 - (i % 7) * 0.065, Math.cos(a) * R * 0.8 + 0.18, 1.3)); }
    g.add(reChum(20, 0.7, 0.6)); return g;
  },
  mit() {
    const m = go('#8a7058', '#665241', '#ab927a'), g = G(than([[0, -0.03, 0], [0.03, 0.9, 0], [0, 1.9, 0]], u => tron(0.23, 0.16, u) * (1 + Math.pow(1 - u, 8) * 0.5), 0, m, 26)), cum = [[0, 2.85, 0, 1.1, 0.85, 0.95], [-0.8, 2.45, 0.1, 0.75, 0.6, 0.7], [0.8, 2.45, 0.1, 0.75, 0.6, 0.7], [0, 3.25, 0, 0.7, 0.45, 0.6]];
    g.add(canhToi(cum, 1.6, 0.1, 0.05, m), tan(cum, 190, la(0.42, 0.24, D.nguoc, { nu: 7, nv: 4 }), DAM()));
    const gai = new T.ConeGeometry(0.03, 0.045, 5).translate(0, 0.02, 0), qq = new T.Quaternion();
    for (const [x, y, z, s] of [[0.25, 1.15, 0.3, 1], [-0.28, 0.72, 0.28, 0.85], [-0.12, 1.55, 0.32, 0.6]]) {
      const q = G(co(khoi(new T.SphereGeometry(0.24, 28, 22), bong('#a8b244', { roughness: 0.7 })), 1, 1.45, 1), ban(gai, bong('#c3c95a', { roughness: 0.7 }), 260, (i, o) => { const u = 1 - 2 * (i + 0.5) / 260, a = i * 2.39996, r = Math.sqrt(1 - u * u), v = V(Math.cos(a) * r, u, Math.sin(a) * r); o.position.set(v.x * 0.235, v.y * 0.342, v.z * 0.235); o.quaternion.copy(qq.setFromUnitVectors(V(0, 1, 0), v)); }), than([[0, 0.33, 0], [-x * 0.3, 0.48, -0.1]], 0.03, 0.035, '#7a8a4a', 5));
      g.add(dat(q, x, y, z, s));
    }
    g.add(reCoc(1.15)); return g;
  },
  sung() {
    const m = go('#a39079', '#7a6854', '#c6b49c'), g = G(than([[0, -0.03, 0], [0.08, 0.8, 0], [-0.02, 1.7, 0]], u => tron(0.25, 0.17, u) * (1 + Math.pow(1 - u, 7) * 0.7), 0, m, 26)), cum = [[-1.1, 2.6, 0, 0.8, 0.55, 0.7], [1.1, 2.65, 0, 0.8, 0.55, 0.7], [0, 3.05, 0, 0.95, 0.6, 0.8], [0, 2.55, 0.7, 0.8, 0.5, 0.55]];
    g.add(canhToi(cum, 1.45, 0.12, 0.05, m), tan(cum, 190, la(0.46, 0.2, D.bau, { nu: 7, nv: 4 }), LA()));
    const r = ngau(3); for (let k = 0; k < 6; k++) { const y = 0.45 + k * 0.22, a = -0.75 + (k % 3) * 0.72; for (let i = 0; i < 9; i++) { const t = a + (r() - 0.5) * 0.55; g.add(bi(0.062, i % 3 === 0 ? '#c9503a' : i % 3 === 1 ? '#e08a4a' : '#8fb04a', Math.sin(t) * (0.27 + r() * 0.05) + 0.05, y + (r() - 0.5) * 0.17, Math.cos(t) * (0.27 + r() * 0.06), 0.95)); } }
    g.add(reCoc(1.25)); return g;
  },
  me() {
    const m = go('#7f6a58', '#564638', '#a08a74'), g = G(than([[0, -0.03, 0], [-0.03, 0.7, 0], [0, 1.4, 0]], u => tron(0.27, 0.2, u) * (1 + Math.pow(1 - u, 7) * 0.6), 0, m, 24)), cum = [[-1.2, 2.35, 0, 0.8, 0.6, 0.75], [1.2, 2.4, 0, 0.8, 0.6, 0.75], [0, 2.95, 0, 1.1, 0.7, 0.9], [-0.55, 2.35, 0.7, 0.75, 0.5, 0.5], [0.6, 2.35, 0.7, 0.75, 0.5, 0.5]];
    g.add(canhToi(cum, 1.15, 0.13, 0.05, m), tan(cum, 170, longChim(0.5, 10, 0.12, 0.055, { cong: 0.4 }), LA(), ngau(3), '#3f8a3a'));
    const qG = ong([V(0, 0, 0), V(0.05, -0.2, 0.02), V(0.02, -0.42, 0.04)], u => 0.05 * (0.8 + 0.25 * Math.abs(Math.sin(u * 9))) * Math.sin(Math.PI * (0.1 + u * 0.82)) ** 0.4, 0, 24, 10), mq = bong('#8a5a34', { roughness: 0.8 });
    for (const [x, y, z] of [[-1.35, 1.85, 0.6], [-0.75, 1.8, 1.05], [-0.2, 1.88, 1.1], [0.35, 1.82, 1.12], [0.95, 1.82, 0.95], [1.5, 1.9, 0.5]]) g.add(khoi(qG, mq, x, y, z), than([[x, y, z], [x, y + 0.25, z - 0.06]], 0.012, 0.012, '#7a8a4a', 4));
    g.add(reCoc(1.3)); return g;
  },
  ban() {
    const m = go('#9a8672', '#6d5c4c', '#bda894'), g = G(than([[0, -0.03, 0], [0.05, 0.9, 0], [0, 1.7, 0]], u => tron(0.21, 0.13, u) * (1 + Math.pow(1 - u, 7) * 0.8), 0, m, 24)), cum = [[-0.95, 2.5, 0, 0.7, 0.55, 0.6], [0.95, 2.55, 0, 0.7, 0.55, 0.6], [0, 3.0, 0, 0.9, 0.6, 0.75], [0, 2.4, 0.6, 0.75, 0.45, 0.5]];
    g.add(canhToi(cum, 1.35, 0.1, 0.04, m), tan(cum, 190, la(0.38, 0.22, D.nguoc, { nu: 6, nv: 4 }), LA()));
    const r = ngau(11), mR = vl('#8d7a66', { roughness: 0.95 }); for (let i = 0; i < 46; i++) { const a = i * 2.4, R = 0.55 + Math.sqrt(i / 46) * 1.25, h = 0.22 + r() * 0.3; g.add(khoi(new T.ConeGeometry(0.045, h, 10), mR, Math.cos(a) * R, h / 2, Math.sin(a) * R * 0.55)); }
    for (const [x, y, z] of [[-0.85, 2.15, 0.85], [0.4, 2.1, 1.0], [1.15, 2.3, 0.75]]) g.add(co(bi(0.15, '#9ab558', x, y, z), 1.15, 0.75, 1.15), dat(hoa('#7fa046', { canh: 6, dai: 0.2, rong: 0.12, ngua: 0, mo: 1.35, rNhuy: 0 }), x, y + 0.08, z));
    for (const [x, y, z] of [[-0.3, 2.75, 0.95], [0.85, 2.85, 0.7]]) { const h = G(); for (let i = 0; i < 40; i++) { const a = i * 2.4, e = Math.sqrt(i / 40) * 0.9; h.add(than([[0, 0, 0], [Math.sin(a) * Math.sin(e) * 0.32, Math.cos(e) * 0.32, Math.cos(a) * Math.sin(e) * 0.32]], 0.007, 0.005, i % 3 ? '#fff5f2' : '#e65a7a', 3)); } g.add(dat(h, x, y, z)); }
    const d = duoi(); for (let i = 0; i < 9; i++) { const a = i / 9 * TAU, L = 1.6; d.add(than([[0, 0, 0], [Math.cos(a) * L * 0.4, -0.22, Math.sin(a) * L * 0.3], [Math.cos(a) * L, -0.25, Math.sin(a) * L * 0.55]], 0.08, 0.03, '#a58a6c', 12)); for (let k = 1; k < 4; k++) d.add(than([[Math.cos(a) * L * k * 0.27, -0.24, Math.sin(a) * L * k * 0.15], [Math.cos(a) * L * k * 0.27, -0.6, Math.sin(a) * L * k * 0.15]], 0.02, 0.006, '#c9ad8c', 5)); } g.add(d); return g;
  },
  'beo-cai'() {
    const geo = la(0.95, 0.72, u => Math.pow(Math.sin(Math.PI * (0.06 + 0.86 * Math.pow(u, 1.5))), 0.7) * (0.93 + 0.07 * Math.sin(u * 20)), { cong: 0.75, gap: 0.3, luon: 0.05, nu: 22, nv: 8 }), m = mLa('#63ad5c', '#b2dd88', '#eef8d0', 6), g = G();
    const bup = (x, z, s) => { const b = G(dan(geo, m, rai(17, (i, u) => [0, 0.05, 0, i * 2.4, 0.2 + u * 1.05, 0.62 + u * 0.42]))); const d = reChum(26, 0.8, 0.32, '#e3d9b4', 0.014); return dat(G(b, d), x, 0, z, s); };
    g.add(nuocTron(), bup(-0.15, 0.1, 1.05), bup(1.15, 0.45, 0.62), bup(-1.25, 0.55, 0.5), than([[0.1, 0.0, 0.2], [0.6, -0.04, 0.4], [1.1, 0.02, 0.45]], 0.025, 0.02, '#a9cf7a', 10), than([[-0.4, 0, 0.2], [-0.8, -0.04, 0.45], [-1.2, 0.02, 0.55]], 0.025, 0.02, '#a9cf7a', 10)); return g;
  },
  'hoa-giay'() {
    const m = go('#8d755c', '#65533f', '#b09a80'), g = G(), r = ngau(4), ds = [], canh = [[-1.35, 2.2, 0.35], [1.35, 2.3, 0.35], [-0.75, 3.0, 0.1], [0.75, 3.05, 0.15], [0, 3.4, 0], [0.1, 2.35, 0.75], [-1.5, 1.35, 0.5], [1.55, 1.45, 0.45]], mB = nho('labac', () => bong('#e23a95', { side: T.DoubleSide, roughness: 0.6, emissive: '#e0308a', emissiveIntensity: 0.22 })), bac = [];
    for (const [x, y, z] of canh) { const c = new T.CatmullRomCurve3([V(0, 0, 0), V(x * 0.25, y * 0.62, z * 0.4), V(x, y, z)]); g.add(khoi(ong(c, 0.075, 0.02, 24, 10), m)); for (let i = 0; i < 30; i++) { const p = c.getPoint(0.42 + r() * 0.58), a = r() * TAU, R = r() * 0.32; ds.push([p.x + Math.sin(a) * R, p.y + (r() - 0.5) * 0.35, p.z + Math.cos(a) * R, a, 0.9 + r() * 0.5, 0.8 + r() * 0.4]); } for (let i = 0; i < 17; i++) { const p = c.getPoint(0.5 + r() * 0.5), a = r() * TAU, R = 0.12 + r() * 0.3, q = [p.x + Math.sin(a) * R, p.y + 0.06 + (r() - 0.3) * 0.35, p.z + Math.abs(Math.cos(a)) * R + 0.12], q0 = r() * 6; for (let k = 0; k < 3; k++) bac.push([...q, q0 + k * 2.09, 0.62, 1]); if (i % 3 === 0) g.add(bi(0.022, '#fffbe0', q[0], q[1] + 0.09, q[2])); } }
    g.add(dan(la(0.3, 0.2, D.bau, { nu: 6, nv: 4 }), LA(), ds), dan(la(0.24, 0.2, D.bau, { nu: 6, nv: 4, cong: 0.3 }), mB, bac, false), reCoc()); return g;
  },
  'phong-lan'() {
    const m = go('#80664e', '#59453a', '#a68c70'), g = G(than([[-0.35, -0.05, -0.15], [-0.3, 1.8, -0.15], [-0.2, 3.7, -0.15]], 0.42, 0.34, m, 30), than([[-0.28, 2.6, -0.15], [0.7, 3.15, -0.2], [1.7, 3.4, -0.2]], 0.2, 0.1, m, 20)), G0 = V(0.05, 1.45, 0.25);
    const mR = bong('#e6ead8', { roughness: 0.7 }), r = ngau(7); for (let i = 0; i < 15; i++) { const a = (i / 14 - 0.5) * 2.6, L = 0.55 + r() * 0.6, ra = i % 4 === 0; g.add(than([[G0.x, G0.y, G0.z], [G0.x - 0.15 + Math.sin(a) * L * 0.5, G0.y - Math.cos(a) * L * 0.4, ra ? 0.5 : 0.28], [ra ? G0.x + Math.sin(a) * L : -0.33 + Math.sin(a) * 0.38, G0.y - L * (ra ? 1.15 : 0.95), ra ? 0.45 : -0.15 + Math.cos(Math.asin(Math.min(0.95, Math.abs(Math.sin(a) * 0.9)))) * 0.42]], 0.032, 0.022, mR, 14), bi(0.028, '#8fc25a', ra ? G0.x + Math.sin(a) * L : -0.33 + Math.sin(a) * 0.38, G0.y - L * (ra ? 1.15 : 0.95), ra ? 0.45 : 0.25)); }
    const ds = []; for (const [dx, h, n] of [[0.15, 0.95, 5], [0.55, 0.75, 5], [0.85, 0.4, 4]]) { const c = new T.CatmullRomCurve3([G0, V(G0.x + dx * 0.55, G0.y + h * 0.6, 0.4), V(G0.x + dx, G0.y + h, 0.45)]); g.add(khoi(ong(c, u => 0.05 + 0.035 * Math.sin(u * 3), 0, 24, 10), bong('#9cbf5c'))); for (let i = 0; i < n; i++) { const p = c.getPoint(0.4 + i / n * 0.6); ds.push([p.x, p.y, p.z, i % 2 ? 1.6 : -1.6, 0.95, 0.9]); } }
    g.add(dan(la(0.85, 0.24, D.dai, { cong: 0.45 }), LA(), ds)); const c = new T.CatmullRomCurve3([V(0.75, 2.1, 0.45), V(1.2, 2.35, 0.55), V(1.6, 1.95, 0.65), V(1.72, 1.35, 0.7)]); g.add(khoi(ong(c, 0.025, 0.018, 24, 8), bong('#8fae5a')));
    for (let i = 0; i < 9; i++) { const p = c.getPoint(0.18 + i / 9 * 0.82), f = G(hoa(i % 2 ? '#d67ae0' : '#e59bea', { canh: 5, dai: 0.27, rong: 0.17, mo: 1.3, ngua: 1.35, q: (i % 3 - 1) * 0.4, rNhuy: 0, dang: D.bau }), co(bi(0.075, '#8a2f9e', 0, -0.03, 0.08), 1, 1.1, 1.2), bi(0.03, '#ffe07a', 0, 0.02, 0.15)); g.add(dat(f, p.x + (i % 2 ? 0.16 : -0.16), p.y, p.z + 0.1)); }
    return g;
  },
  'trau-khong'() {
    const g = G(than([[0, -0.1, 0], [0, 1.9, 0], [0, 3.7, 0]], 0.17, 0.15, go('#9a7a58', '#735840', '#bd9d78'), 24)), ds = [], geo = la(0.62, 0.54, D.tim, { cong: 0.35, gap: 0.14 }), r = ngau(5), mR = bong('#c9a874', { roughness: 0.8 });
    for (const [q0, v, h] of [[0.4, 1.3, 3.5], [2.6, 1.1, 3.1], [4.6, 1.2, 2.6]]) { const P = xoan(0.2, h, v).map(([x, y, z]) => { const a = Math.atan2(x, z) + q0; return [Math.sin(a) * 0.2, y, Math.cos(a) * 0.2]; }); g.add(than(P, 0.032, 0.02, '#86ad4c', 90)); for (let i = 3; i < P.length; i += 3) { const [x, y, z] = P[i], a = Math.atan2(x, z) + (i % 2 ? 0.5 : -0.5); ds.push([Math.sin(a) * 0.42, y + 0.05, Math.cos(a) * 0.42, a, 1.25 + r() * 0.5, 0.8 + r() * 0.35]); g.add(than([[x, y, z], [Math.sin(a) * 0.42, y + 0.05, Math.cos(a) * 0.42]], 0.016, 0.014, '#9cc45c', 5)); for (const b of [-1, 1]) g.add(than([[x, y, z], [x * 0.85 + b * 0.05 * z / 0.2, y - 0.07, z * 0.85 - b * 0.05 * x / 0.2]], 0.01, 0.005, mR, 4)); } }
    g.add(dan(geo, mLa('#2f8a3c', '#74c24e', '#d8f0a4', 5), ds), reChum(16, 0.65, 0.5)); return g;
  },
  'bim-bim'() {
    const m = go('#b08a5c', '#8a6a44', '#cfae80'), g = G(than([[-0.75, -0.1, 0], [-0.7, 1.8, 0], [-0.6, 3.5, 0]], 0.05, 0.045, m, 12), than([[0.75, -0.1, 0], [0.7, 1.8, 0], [0.6, 3.5, 0]], 0.05, 0.045, m, 12), than([[-0.85, 2.7, 0.06], [0.85, 2.7, 0.06]], 0.035, 0.035, m, 4)), ds = [], r = ngau(9), noi = [];
    for (const b of [-1, 1]) for (const q0 of [0, 3]) { const P = rai(80, (_, u) => { const a = u * 6 * TAU + q0, y = u * 3.4; return [b * (0.75 - u * 0.14) + Math.sin(a) * 0.09, y, Math.cos(a) * 0.09]; }); g.add(than(P, 0.026, 0.014, '#7fb04a', 110)); for (let i = 5; i < 80; i += 5) { const [x, y, z] = P[i], a = r() * TAU, X = x + Math.sin(a) * 0.3, Z = z + Math.abs(Math.cos(a)) * 0.3; g.add(than([[x, y, z], [X, y + 0.06, Z]], 0.012, 0.01, '#9cc45c', 4)); ds.push([X, y + 0.06, Z, a, 1.3, 0.75 + r() * 0.3]); if (i % 10 === 0) noi.push([x + b * 0.05 + (r() - 0.5) * 0.4, y + 0.1, 0.42]); } }
    g.add(dan(laTim(), LA(), ds)); const loa = new T.LatheGeometry([[0.025, 0], [0.04, 0.16], [0.08, 0.27], [0.19, 0.37], [0.29, 0.4]].map(p => new T.Vector2(...p)), 40), mH = nho('bimbim', () => { const t = vanVe(256, 128, c => { const n = c.createLinearGradient(0, 128, 0, 0); n.addColorStop(0, '#fff6fb'); n.addColorStop(0.45, '#fdf0ff'); n.addColorStop(0.75, '#8a62dd'); n.addColorStop(1, '#5a3fc4'); c.fillStyle = n; c.fillRect(0, 0, 256, 128); c.fillStyle = 'rgba(225,190,255,.6)'; for (let i = 0; i < 5; i++) c.fillRect(i * 51 + 20, 0, 7, 128); }); return bong('#fff', { map: t, side: T.DoubleSide, emissive: '#5a3fc4', emissiveIntensity: 0.15 }); });
    noi.filter((_, i) => i % 2 === 0).forEach(([x, y, z], i) => { const k = khoi(loa, mH, x, y, z); k.rotation.set(1.25, 0, (i % 3 - 1) * 0.35); g.add(k); }); g.add(reCoc(0.8)); return g;
  },
  'xa-cu'() {
    const m = go('#8f8478', '#6b6158', '#b3a89a'), g = G(than([[0, -0.03, 0], [0.03, 1.0, 0], [0, 2.0, 0]], u => tron(0.36, 0.24, u) * (1 + Math.pow(1 - u, 7) * 0.55), 0, m, 28)), cum = [[-1.05, 2.8, 0, 0.75, 0.55, 0.7], [1.05, 2.85, 0, 0.75, 0.55, 0.7], [0, 3.25, 0, 0.95, 0.55, 0.8], [-0.45, 2.7, 0.7, 0.65, 0.45, 0.5], [0.55, 2.7, 0.7, 0.65, 0.45, 0.5]];
    for (let i = 0; i < 7; i++) { const a = i / 7 * TAU + 0.3; g.add(than([[Math.sin(a) * 0.2, 0.75, Math.cos(a) * 0.2], [Math.sin(a) * 0.45, 0.2, Math.cos(a) * 0.45], [Math.sin(a) * 0.85, -0.03, Math.cos(a) * 0.75]], 0.09, 0.07, m, 12)); }
    g.add(canhToi(cum, 1.7, 0.15, 0.05, m), tan(cum, 62, longChim(0.62, 5, 0.27, 0.12, { cong: 0.35 }), DAM(), ngau(3)));
    for (const [x, y, z] of [[-1.0, 2.3, 0.75], [0.15, 2.25, 1.15], [1.15, 2.35, 0.7]]) g.add(...quaTreo(0.1, vl('#a39788', { roughness: 0.9 }), x, y, z)); g.add(reCoc(1.5)); return g;
  },
  keo() {
    const m = go('#8a7763', '#635443', '#ac9880'), g = G(than([[0, -0.03, 0], [0.05, 1.5, 0], [0, 3.0, 0]], u => tron(0.15, 0.06, u) * (1 + Math.pow(1 - u, 9) * 0.6), 0, m, 30)), cum = [[0, 3.3, 0, 0.6, 0.45, 0.5], [-0.55, 2.8, 0.1, 0.55, 0.42, 0.5], [0.55, 2.85, 0.1, 0.55, 0.42, 0.5], [0, 2.35, 0.3, 0.6, 0.38, 0.5]];
    g.add(canhToi(cum, 1.6, 0.05, 0.025, m), tan(cum, 140, la(0.52, 0.17, u => Math.pow(Math.sin(Math.PI * (0.05 + u * 0.9)), 0.8), { cong: 0.45, nu: 9, nv: 4 }), mLa('#3d8a4a', '#74b85c', '#cfe8a4', 3)));
    const r = ngau(8); for (let i = 0; i < 26; i++) { const c = cum[i % 4], a = r() * TAU - 1.6, x = c[0] + Math.cos(a) * c[3] * 0.95, z = c[2] + Math.abs(Math.sin(a)) * c[5] + 0.1, y = c[1] + (r() - 0.3) * 0.5; g.add(than([[x, y, z], [x + 0.03, y + 0.13, z + 0.05], [x + 0.05, y + 0.26, z + 0.07]], 0.028, 0.022, vl('#fff6cf', { roughness: 1 }), 6)); }
    const d = reCoc(1.1); for (let i = 0; i < 14; i++) { const a = i * 2.4, R = 0.3 + (i % 4) * 0.14; d.add(bi(0.045, '#e0a58a', Math.cos(a) * R, -0.25 - (i % 5) * 0.1, Math.sin(a) * R + 0.1)); } g.add(d); return g;
  },
  'hoa-quynh'() {
    const g = G(), m = mLa('#3f8f45', '#7cc05a', '#cfe89a', 1), geo = phien(1.5, 0.3, { dang: u => Math.pow(Math.sin(Math.PI * (0.05 + u * 0.9)), 0.35) * (0.86 + 0.14 * Math.sin(u * 38)), cong: 0.7, gap: 0.12, nu: 46, nv: 4 });
    for (let i = 0; i < 9; i++) { const q = i * 2.4 + 0.3, a = 0.12 + i * 0.075; g.add(than([[0, 0, 0], [Math.sin(q) * Math.sin(a) * 0.4, 0.5, Math.cos(q) * Math.sin(a) * 0.4]], 0.04, 0.035, '#7a9a4a', 8)); }
    g.add(dan(geo, m, rai(17, (i, u) => { const q = i * 2.4, a = 0.1 + u * 0.95; return [Math.sin(q) * 0.08, 0.35 + (i % 3) * 0.45, Math.cos(q) * 0.08, q, a, 1 - (i % 3) * 0.08]; })));
    for (const [x, y, z, s, n] of [[-0.9, 1.75, 0.95, 1, -0.25], [0.95, 2.15, 0.85, 1.08, 0.3]]) { const f = G(hoa('#fffdf6', { canh: 10, lop: 3, dai: 0.72, rong: 0.24, mo: 1.15, ngua: 1.25, rNhuy: 0, cong: 0.25, dang: D.bau })); f.add(than([[-x * 0.55, -y * 0.15, -0.6], [-x * 0.2, -0.35, -0.35], [0, 0, 0]], 0.05, 0.06, '#d9a08a', 18)); for (let i = 0; i < 18; i++) { const a = i * 2.4, R = 0.05 + (i % 4) * 0.035; f.add(than([[0, 0, 0.05], [Math.sin(a) * R, Math.cos(a) * R, 0.42]], 0.007, 0.006, '#fff7d8', 4), bi(0.018, '#ffdc6a', Math.sin(a) * R, Math.cos(a) * R, 0.43)); } dat(f, x, y, z, s); f.rotation.z = n; g.add(f); }
    g.add(co(bi(0.11, '#f3ddd0', 0.15, 1.15, 1.0), 0.9, 2.2, 0.9), than([[0, 0.9, 0.3], [0.1, 0.8, 0.8], [0.15, 0.95, 1.0]], 0.03, 0.04, '#d9a08a', 10), reChum(16, 0.6, 0.6)); return g;
  },
  'muoi-gio'() {
    const g = G(), r = ngau(12), ds = [], M = ['#ff4f8b', '#ffb42e', '#ff6a3c', '#f13aa0', '#fff3e0'];
    for (let i = 0; i < 26; i++) { const q = i * 2.4, R = 0.35 + Math.sqrt(i / 26) * 1.4, x = Math.sin(q) * R, z = Math.cos(q) * R * 0.55, y = 0.32 + r() * 0.35 - R * 0.06; g.add(than([[x * 0.1, 0, z * 0.1], [x * 0.6, 0.16, z * 0.6], [x, y, z]], 0.035, 0.03, '#d98a6a', 12)); for (let k = 0; k < 13; k++) { const u = 0.35 + k / 20; ds.push([x * u, 0.16 + (y - 0.16) * Math.max(0, (u - 0.5) * 2), z * u, k * 2.4 + i, 0.75, 0.8 + r() * 0.4]); } if (i % 2 === 0 || i > 16) { const f = hoa(M[i % 5], { canh: 7, lop: 3, dai: 0.26, rong: 0.21, mo: 1.2, ngua: 0.75, nhuy: '#ffe04a', rNhuy: 0.28 }); g.add(dat(f, x, y + 0.07, z)); } }
    const lk = new T.CapsuleGeometry(0.028, 0.17, 5, 9).translate(0, 0.1, 0); g.add(dan(lk, bong('#77b84f', { roughness: 0.3 }), ds), reChum(18, 0.5, 0.8, '#d8b48a', 0.018)); return g;
  },
  'hoa-phan'() {
    const g = G(), ds = [], r = ngau(6), dinh = []; for (let k = 0; k < 9; k++) { const q = k * 2.4 + 0.2, R = 0.45 + (k % 3) * 0.4, x = Math.sin(q) * R, z = Math.cos(q) * R * 0.75, y = 2.35 - R * 0.55 + (k % 2) * 0.3; g.add(than([[0, 0, 0], [x * 0.4, y * 0.55, z * 0.4], [x, y, z]], 0.06, 0.028, '#8ab04e', 16)); for (let i = 0; i < 12; i++) { const u = 0.3 + i / 16; ds.push([x * u, y * u, z * u, i * 1.57 + k, 1.05 - u * 0.2, 0.9 + r() * 0.35]); } dinh.push([x, y, z]); }
    g.add(dan(la(0.5, 0.3, D.tim, { cong: 0.45 }), LA(), ds)); const loa = new T.LatheGeometry([[0.022, 0], [0.026, 0.3], [0.05, 0.38], [0.17, 0.46], [0.22, 0.47]].map(p => new T.Vector2(...p)), 30);
    dinh.forEach(([x, y, z], i) => { for (let k = 0; k < 4; k++) { const a = k * 1.7 + i, M = ['#e8308a', '#ffd23a', '#e8308a', '#ff6fa8'][(i + k) % 4], h = khoi(loa, nho('hp' + M, () => bong(M, { side: T.DoubleSide, emissive: M, emissiveIntensity: 0.15 })), x + Math.sin(a) * 0.1, y, z + Math.cos(a) * 0.1); h.rotation.set(0.75 + Math.cos(a) * 0.35, 0, -Math.sin(a) * 0.8); g.add(h); } g.add(bi(0.045, '#2b211c', x - 0.12, y - 0.05, z + 0.12)); });
    const d = reCoc(0.7, 0.8, '#8d7258'); g.add(d); return g;
  },
  'khoai-mon'() {
    const g = G(), geo = la(1.3, 1.05, u => Math.pow(Math.sin(Math.PI * Math.pow(u, 0.5)), 0.85) * (u < 0.12 ? 0.75 : 1), { cong: 0.55, gap: 0.12, nu: 24, nv: 8 }), ds = []; for (let i = 0; i < 8; i++) { const q = i * 2.4 + 0.35, a = 0.18 + i * 0.09, L = 2.3 - i * 0.13, x = Math.sin(q) * Math.sin(a) * L, z = Math.cos(q) * Math.sin(a) * L, y = Math.cos(a) * L; g.add(than([[Math.sin(q) * 0.08, 0, Math.cos(q) * 0.08], [x * 0.45, y * 0.6, z * 0.45], [x, y, z]], 0.075, 0.035, '#8fbf62', 18)); ds.push([x - Math.sin(q) * 0.3, y + 0.12, z - Math.cos(q) * 0.3, q, 1.75, 1 - (i % 3) * 0.1]); }
    g.add(dan(geo, mLa('#2f8a45', '#6cbf5c', '#cfeeb0', 7), ds)); const cu = co(khoi(new T.SphereGeometry(0.36, 28, 22), vl('#fff', { map: vanNhieu('#8a6446', ['#6e4e36', '#a57c58'], [1, 3], 500), roughness: 0.95 }), 0, -0.36, 0), 1, 1.15, 1), d = reChum(18, 0.75, 0.8); d.add(cu, co(bi(0.15, '#94704e', 0.42, -0.42, 0.12), 1, 1.2, 1), co(bi(0.14, '#94704e', -0.4, -0.5, 0.15), 1, 1.2, 1)); g.add(d); return g;
  },
  ot() {
    const g = G(than([[0, 0, 0], [0.03, 0.6, 0], [0, 1.1, 0]], 0.075, 0.06, '#7a9a4a')), ds = [], r = ngau(5); const c = [[-0.95, 2.2, 0.1], [0.95, 2.25, 0.1], [0, 2.7, 0], [-0.5, 2.0, 0.7], [0.55, 2.05, 0.7], [0, 2.1, -0.6]]; for (const [x, y, z] of c) { g.add(than([[0, 1.0, 0], [x * 0.45, tron(1, y, 0.5), z * 0.45], [x, y, z]], 0.05, 0.02, '#7fa84c', 14)); for (let i = 0; i < 26; i++) { const u = 0.3 + r() * 0.75, a = r() * TAU; ds.push([x * u + Math.sin(a) * 0.14, tron(1.0, y, u) + 0.05, z * u + Math.cos(a) * 0.14, a, 1.0 + r() * 0.4, 0.75 + r() * 0.35]); } }
    g.add(dan(la(0.5, 0.22, D.bau, { cong: 0.5 }), LA(), ds)); const qG = ong([V(0, 0, 0), V(0.02, -0.25, 0.02), V(0.07, -0.5, 0.03)], u => 0.062 * Math.pow(1 - u, 0.55) + 0.004, 0, 16, 12);
    [[-0.95, 1.95, 0.4], [-0.55, 1.75, 0.85], [-0.15, 1.95, 0.85], [0.25, 1.75, 0.95], [0.65, 1.8, 0.85], [1.0, 1.98, 0.4], [0.05, 2.35, 0.5], [-0.65, 2.25, 0.5]].forEach(([x, y, z], i) => g.add(khoi(qG, bong(i % 4 === 3 ? '#5fa53f' : i % 4 === 1 ? '#ff7a22' : '#e32220', { roughness: 0.15 }), x, y, z), than([[x, y, z], [x - 0.02, y + 0.14, z - 0.04]], 0.02, 0.016, '#6fa548', 5)));
    for (const [x, y, z] of [[-0.3, 2.4, 0.6], [0.6, 2.35, 0.55], [0.15, 2.05, 0.9]]) g.add(dat(hoa('#ffffff', { canh: 6, dai: 0.13, rong: 0.09, nhuy: '#7a6aa8' }), x, y, z)); g.add(reCoc(0.85)); return g;
  },
  'nam-so'() {
    const g = G(), m = go('#80664e', '#59453a', '#a68c70'), k = khoi(new T.CylinderGeometry(0.62, 0.66, 3.5, 36).rotateZ(Math.PI / 2), m, 0, 0.6, -0.25), d = vl('#dcbb8a', { roughness: 0.9 }); g.add(k, khoi(new T.CylinderGeometry(0.58, 0.58, 0.03, 36).rotateZ(Math.PI / 2), d, 1.77, 0.6, -0.25), khoi(new T.CylinderGeometry(0.6, 0.6, 0.03, 36).rotateZ(Math.PI / 2), d, -1.77, 0.6, -0.25));
    const mu = nho('namso', () => bong('#fff', { side: T.DoubleSide, roughness: 0.55, map: vanVe(128, 128, c => { const n = c.createLinearGradient(0, 128, 0, 0); n.addColorStop(0, '#8d8078'); n.addColorStop(0.6, '#b9aca2'); n.addColorStop(1, '#e2d8cd'); c.fillStyle = n; c.fillRect(0, 0, 128, 128); }) })), h = phien(0.85, 1.05, { dang: u => Math.pow(Math.sin(Math.PI * (0.1 + 0.8 * Math.pow(u, 1.3))), 0.6) * (0.35 + 0.65 * Math.min(1, u * 1.6)), cong: 0.5, gap: -0.18, luon: 0.04, nu: 22, nv: 12 });
    const cum = (x, y, z, s, n) => { const c = G(); for (let i = 0; i < n; i++) { const t = Math.floor(i / 3), q = (i % 3 - 1) * 0.6 + (t % 2) * 0.28, y0 = 0.55 - t * 0.3; c.add(than([[0, y0 - 0.25, -0.1], [Math.sin(q) * 0.12, y0 - 0.02, Math.cos(q) * 0.14]], 0.08, 0.06, '#f1e8da', 8), mot(h, mu, Math.sin(q) * 0.12, y0, Math.cos(q) * 0.1 + t * 0.05, q, 1.72 + t * 0.06, 0.8 + (i % 3) * 0.1)); } return dat(c, x, y, z, s); };
    g.add(cum(-0.75, 0.75, 0.3, 1.05, 9), cum(0.75, 0.95, 0.25, 0.9, 9), cum(0.1, 0.4, 0.4, 0.65, 6)); const r = ngau(4); for (let i = 0; i < 24; i++) { const a = r() * TAU, R = 0.55 + r() * 1.3; g.add(co(bi(0.1 + r() * 0.08, vl('#7fae4c', { roughness: 1 }), Math.cos(a) * R, 0.02, 0.45 + r() * 0.35), 1.3, 0.35, 1)); } return g;
  },
  'thanh-long'() {
    const g = G(khoi(new T.BoxGeometry(0.26, 2.5, 0.26), vl('#c9c2b4', { roughness: 1 }), 0, 1.2, 0)), v = khoi(new T.TorusGeometry(0.62, 0.05, 10, 40), vl('#8a8278'), 0, 2.45, 0); v.rotation.x = Math.PI / 2; g.add(v);
    const mT = bong('#4f9d4a', { side: T.DoubleSide, roughness: 0.5 }), cp = P => { const c = new T.CatmullRomCurve3(P.map(p => V(...p))), h = ong(c, u => 0.085 * (0.92 + 0.08 * Math.sin(u * 60)), 0, 70, 3), k = khoi(h, mT); return k; };
    for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; g.add(cp([[Math.sin(a) * 0.22, 0, Math.cos(a) * 0.22], [Math.sin(a) * 0.2, 1.2, Math.cos(a) * 0.2], [Math.sin(a) * 0.25, 2.45, Math.cos(a) * 0.25]])); } const dau = []; for (let i = 0; i < 17; i++) { const a = i * 2.4 + 0.3, R = 1.05 + (i % 4) * 0.17, y = 1.75 - (i % 5) * 0.28; g.add(cp([[Math.sin(a) * 0.2, 2.4, Math.cos(a) * 0.2], [Math.sin(a) * 0.6, 2.95 - (i % 3) * 0.1, Math.cos(a) * 0.6], [Math.sin(a) * R, 2.45, Math.cos(a) * R], [Math.sin(a) * (R + 0.12), y, Math.cos(a) * (R + 0.12)]])); if (Math.cos(a) > 0.1) dau.push([Math.sin(a) * (R + 0.12), y, Math.cos(a) * (R + 0.12)]); }
    const qua = (x, y, z, s) => { const q = G(co(bi(0.24, '#e8306e', 0, 0, 0), 1, 1.2, 1)); q.add(dan(la(0.22, 0.12, D.bau, { nu: 5, nv: 3 }), mLa('#8fbf4a', '#e8467a', '#ffb0c8', 1), rai(18, i => { const u = 0.75 - i / 18 * 1.4, a = i * 2.4, r = Math.sqrt(Math.max(0, 1 - u * u)) * 0.22; return [Math.sin(a) * r, u * 0.28, Math.cos(a) * r, a, 0.75, 0.9]; }))); return dat(q, x, y, z, s); }; dau.slice(0, 5).forEach(([x, y, z], i) => g.add(qua(x, y - 0.28, z, 1 - i * 0.04)));
    const f = G(hoa('#fffdf2', { canh: 12, lop: 2, dai: 0.62, rong: 0.22, mo: 1.1, ngua: 1.2, rNhuy: 0, cong: 0.2, dang: D.bau }), hoa('#d9e88a', { canh: 12, dai: 0.68, rong: 0.09, mo: 1.4, ngua: 1.2, rNhuy: 0, dang: D.dai }), bi(0.12, '#ffdf6a', 0, 0.05, 0.22), than([[0, -0.1, -0.5], [0, 0, 0]], 0.09, 0.13, '#b9cf7a', 8)); g.add(dat(f, 0.35, 2.75, 0.95, 1.05), reChum(18, 0.6, 0.6)); return g;
  },
  'ca-tim'() {
    const g = G(than([[0, 0, 0], [0.03, 0.8, 0], [0, 1.6, 0]], 0.085, 0.055, '#6b5a78')), ds = [], r = ngau(5); for (let i = 0; i < 13; i++) { const q = i * 2.4 + 0.4, y = 0.55 + i * 0.13, L = 1.0 - i * 0.03, x = Math.sin(q) * L, z = Math.cos(q) * L * 0.85; g.add(than([[0, y, 0], [x * 0.5, y + 0.28, z * 0.5], [x * 0.62, y + 0.35, z * 0.62]], 0.034, 0.024, '#7a6a88', 8)); ds.push([x * 0.62, y + 0.35, z * 0.62, q, 1.15 + r() * 0.3, 1]); }
    g.add(dan(la(0.88, 0.6, u => Math.pow(Math.sin(Math.PI * Math.pow(u, 0.6)), 0.8) * (0.9 + 0.1 * Math.cos(u * 22)), { cong: 0.5, nu: 24 }), mLa('#3d8a48', '#79b95a', '#c9b0d8', 6), ds)); const qG = new T.LatheGeometry([[0, -0.62], [0.12, -0.59], [0.2, -0.42], [0.19, -0.15], [0.13, 0.15], [0.09, 0.3], [0, 0.32]].map(p => new T.Vector2(...p)), 32);
    [[-0.7, 0.8, 0.9, 1], [0.1, 0.78, 1.1, 1.08], [0.8, 0.85, 0.8, 0.95]].forEach(([x, y, z, s], i) => { const k = G(khoi(qG, bong('#5a2a82', { roughness: 0.12 })), dat(hoa('#6f9a4a', { canh: 5, dai: 0.2, rong: 0.14, ngua: 0, mo: 1.9, rNhuy: 0 }), 0, 0.32, 0), than([[0, 0.3, 0], [0.02, 0.55, -0.1]], 0.04, 0.034, '#7a8a5a', 6)); g.add(dat(k, x, y, z, s)); });
    for (const [x, y, z] of [[-0.35, 1.75, 0.8], [0.5, 1.7, 0.75], [0.05, 2.3, 0.5]]) g.add(dat(hoa('#b07ae0', { dai: 0.24, rong: 0.22, nhuy: '#ffc62e', rNhuy: 0.3, ngua: 1.2 }), x, y, z)); g.add(reCoc()); return g;
  },
  nhan() {
    const m = go('#8a6b52', '#5c4433', '#a98a70'), g = G(than([[0, -0.03, 0], [-0.04, 0.6, 0], [0, 1.3, 0]], u => tron(0.27, 0.18, u) * (1 + Math.pow(1 - u, 7) * 0.5), 0, m, 24)), cum = [[0, 2.55, 0, 1.4, 1.0, 1.2], [-0.95, 2.1, 0.2, 0.85, 0.65, 0.85], [0.95, 2.1, 0.2, 0.85, 0.65, 0.85], [0, 3.05, 0, 1.0, 0.6, 0.9]];
    g.add(canhToi(cum, 1.1, 0.12, 0.05, m), tan(cum, 200, la(0.46, 0.17, D.dai, { nu: 8, nv: 4 }), DAM(), ngau(15)));
    const v = bong('#b98a4e', { roughness: 0.75, clearcoat: 0.1 }), c = '#8a7a4a'; // chùm quả tròn, vỏ nâu vàng
    [[-1.1, 1.65, 0.85], [-0.35, 1.6, 1.25], [0.45, 1.55, 1.2], [1.15, 1.7, 0.75], [-0.75, 2.35, 1.0], [0.6, 2.35, 1.1]].forEach(([x, y, z], k) => { g.add(than([[x, y + 0.45, z - 0.15], [x, y, z]], 0.02, 0.015, c, 5)); for (let i = 0; i < 9; i++) { const a = i * 2.4 + k, r = 0.06 + (i % 3) * 0.05; g.add(bi(0.085, v, x + Math.cos(a) * r, y + 0.12 - i * 0.045, z + Math.sin(a) * r)); } });
    g.add(reCoc(1.15)); return g;
  },
  cha() {
    const m = go('#9a8d7c', '#6e6356', '#b8ab98'), g = G(), cum = [[-0.5, 2.0, 0, 0.95, 0.75, 0.9], [0.6, 2.2, 0.1, 0.95, 0.8, 0.9], [0.05, 2.75, 0, 0.8, 0.6, 0.75], [0.1, 1.7, 0.6, 0.7, 0.5, 0.6]];
    [[-0.25, -0.5, 2.0], [0.15, 0.6, 2.2], [0, 0.05, 2.5]].forEach(([a, b, h]) => g.add(than([[a, -0.03, 0], [a * 1.3 + 0.05, h * 0.4, 0.05], [b, h, 0]], 0.13, 0.06, m, 20))); // nhiều thân nhỏ
    const l = la(0.34, 0.17, D.bau, { nu: 8, nv: 4 }); g.add(tan(cum, 150, l, LA(), ngau(3)), tan(cum, 75, l, mLa('#c99a22', '#f0c94a', '#fff0b8', 5), ngau(4)), tan(cum, 45, l, mLa('#b83a22', '#e8663a', '#ffd9a0', 5), ngau(9))); // lá già ngả vàng, đỏ trước khi rụng
    const d = rai(14, i => { const q = i * 2.4, L = 0.9 + (i % 4) * 0.22; return than([[0, 0.06, 0], [Math.sin(q) * L * 0.5, 0.03, Math.cos(q) * L * 0.35], [Math.sin(q + 0.3) * L, -0.06, Math.cos(q + 0.3) * L * 0.7]], 0.055, 0.02, m, 12); }); g.add(...d); // rễ bò ngoằn ngoèo sát mặt bùn
    g.add(reChum(16, 0.6, 0.9, '#b59a78')); return g;
  },
});

Object.assign(KHUNG, {
  nhan: [[0, 10, 400, 510], [0, 10, 400, 390]], cha: [[0, 60, 400, 450], [0, 60, 400, 340]],
  cau: [[0, 0, 400, 500], [0, 0, 400, 400]], mit: [[0, 10, 400, 510], [0, 10, 400, 390]], sung: [[0, 10, 400, 510], [0, 10, 400, 390]], me: [[0, 20, 400, 500], [0, 20, 400, 380]],
  ban: [[0, 10, 400, 480], [0, 10, 400, 410]], 'beo-cai': [[0, 200, 400, 310], [0, 200, 400, 230]], 'hoa-giay': [[0, 20, 400, 500], [0, 20, 400, 380]], 'phong-lan': [[10, 20, 380, 390], [10, 20, 380, 390]],
  'trau-khong': [[60, 0, 280, 490], [60, 0, 280, 400]], 'bim-bim': [[40, 10, 320, 500], [40, 10, 320, 390]], 'xa-cu': [[0, 10, 400, 510], [0, 10, 400, 390]], keo: [[50, 0, 300, 510], [50, 0, 300, 400]],
  'hoa-quynh': [[10, 80, 380, 420], [10, 80, 380, 320]], 'muoi-gio': [[0, 220, 400, 280], [0, 220, 400, 200]], 'hoa-phan': [[20, 80, 360, 420], [20, 80, 360, 320]], 'khoai-mon': [[0, 90, 400, 420], [0, 90, 400, 310]],
  ot: [[40, 90, 320, 420], [40, 90, 320, 310]], 'nam-so': [[10, 180, 380, 250], [10, 180, 380, 250]], 'thanh-long': [[20, 40, 360, 460], [20, 40, 360, 360]], 'ca-tim': [[40, 90, 320, 420], [40, 90, 320, 310]],
});

// 4 cây thêm ở đợt 8 (Tết và mùa hè)
const quaDuaHau = (r = 0.5) => { const k = khoi(new T.SphereGeometry(r, 40, 28), bong('#fff', { roughness: 0.4, map: nho('vodua', () => vanVe(512, 128, c => { c.fillStyle = '#7dbb4d'; c.fillRect(0, 0, 512, 128); const r = ngau(6); c.strokeStyle = '#1f5a2c'; for (let i = 0; i < 11; i++) { c.lineWidth = 13 + r() * 9; c.beginPath(); for (let y = 0; y <= 128; y += 8) c.lineTo(i * 46.5 + 22 + (r() - 0.5) * 15, y); c.stroke(); } })) })); k.scale.set(1, 1.18, 1); k.rotation.set(0.25, 0, 1.35); return k; };
Object.assign(CAY, {
  mai() {
    const m = go('#75604c', '#4b3a2c', '#9b836a'), g = G(than([[0, -0.03, 0], [-0.08, 0.7, 0], [0.06, 1.35, 0], [0, 1.8, 0]], 0.16, 0.09, m)), r = ngau(12), dinh = [];
    for (let i = 0; i < 10; i++) { const a = i * 2.4, y = 1.75 + (i % 4) * 0.45, R = 1.5 - (i % 4) * 0.25, p = [Math.sin(a) * R, y, Math.cos(a) * R * 0.75], goc = 0.9 + (i % 4) * 0.25; g.add(than([[0, goc, 0], [p[0] * 0.5, tron(goc, y, 0.55), p[2] * 0.5], p], 0.055, 0.018, m, 14));
      for (let k = 0; k < 6; k++) { const u = 0.45 + k * 0.1, q = [p[0] * u, tron(goc, y, Math.pow(u, 0.85)), p[2] * u], e = [q[0] + (r() - 0.5) * 0.6, q[1] + 0.1 + r() * 0.4, q[2] + (r() - 0.5) * 0.6]; g.add(than([q, e], 0.016, 0.011, m, 4)); dinh.push(e); } dinh.push(p); }
    dinh.forEach(([x, y, z], i) => { if (i % 5 === 4) g.add(bi(0.055, '#a8c84a', x, y, z, 1.4)); else g.add(dat(hoa(['#ffd21f', '#ffdc3d', '#ffc814'][i % 3], { dai: 0.27, rong: 0.25, nhi: i % 2 ? 7 : 0, mauNhi: '#e8a010', nhuy: '#d98a1a', rNhuy: 0.2, ngua: 0.7 + r() * 0.6, q: Math.atan2(x, Math.max(0.2, z + 0.6)) }), x, y, z)); });
    g.add(dan(la(0.26, 0.1, D.dai), mLa('#8a7a3a', '#b9b04a', '#eee3a0'), dinh.filter((_, i) => i % 4 === 0).map(([x, y, z], i) => [x, y, z, i * 2, 0.7]))); g.add(reCoc(1)); return g;
  },
  quat() {
    const m = go('#7a654e', '#4f3e2e', '#9c866c'), cum = [[0, 1.35, 0, 1.05, 0.75, 0.9], [0, 2.1, 0, 0.8, 0.7, 0.7], [0, 2.8, 0, 0.42, 0.5, 0.4]], g = G(than([[0, -0.03, 0], [0.03, 0.6, 0], [0, 1.3, 0]], 0.13, 0.09, m), tan(cum, 200, la(0.3, 0.14, D.bau, { nu: 6, nv: 4 }), DAM())), r = ngau(3);
    for (let i = 0; i < 62; i++) { const [x, y, z, a, b, c] = cum[i % 7 < 4 ? 0 : i % 7 < 6 ? 1 : 2], t = i * 2.4, u = -0.85 + (i * 0.7549 % 1) * 1.6, s = Math.sqrt(1 - u * u); g.add(bi(0.095, i % 9 ? '#ff9a1f' : '#ffb52e', x + Math.sin(t) * s * a * 1.04, y + u * b, z + Math.cos(t) * s * c * 1.04, 1.12)); }
    for (let i = 0; i < 12; i++) { const t = i * 1.9 + r(); g.add(dat(hoa('#ffffff', { dai: 0.09, rong: 0.06, ngua: 1.1 }), Math.sin(t) * 0.75, 2.2 + (i % 4) * 0.2, Math.abs(Math.cos(t)) * 0.7)); }
    g.add(reCoc(0.95)); return g;
  },
  'la-dong'() {
    const l = la(1.35, 0.72, D.bau, { cong: 0.55, gap: 0.12, nu: 16, nv: 8 }), g = G(), ds = rai(17, (i, u) => { const q = i * 2.4 + 0.4, a = 0.1 + u * 0.55, h = 1.75 - u * 0.85, x = Math.sin(q) * a * h * 0.75, z = Math.cos(q) * a * h * 0.6; g.add(than([[Math.sin(q) * 0.12, 0, Math.cos(q) * 0.12], [x * 0.45, h * 0.6, z * 0.45], [x, h, z]], 0.035, 0.022, '#7fb552', 14)); return [x, h - 0.03, z, q, 0.45 + u * 0.75, 1.05 - u * 0.15]; });
    g.add(dan(l, mLa('#2f8140', '#63b356', '#d4f0b4', 11), ds)); for (let i = 0; i < 3; i++) g.add(dat(hoa('#fff6f0', { dai: 0.13, rong: 0.1, nhuy: '#e58aa0' }), -0.25 + i * 0.25, 0.22, 0.45)); g.add(reChum(16, 0.6, 0.6)); return g;
  },
  'dua-hau'() {
    const g = G(than([[-1.8, 0.06, 0.1], [-0.9, 0.12, -0.25], [0, 0.08, 0], [0.9, 0.12, -0.25], [1.8, 0.07, 0]], 0.04, 0.03, '#7fae52', 50)), geo = la(0.6, 0.58, D.rang(3, 0.55), { cong: 0.3, gap: 0.12, nu: 22, nv: 6 });
    g.add(dan(geo, mLa('#3f8a4a', '#79b85c', '#d6eeb0'), rai(24, i => { const x = -1.8 + i / 23 * 3.6, y = 0.22 + ((i * 7) % 5) * 0.12, z = -0.6 + ((i * 3) % 7) * 0.12; g.add(than([[x, 0.08, -0.1], [x + 0.03, y, z]], 0.02, 0.016, '#8fbf5c', 6)); return [x + 0.03, y, z, i * 2.1, 1.1, 0.8 + (i % 3) * 0.13]; })));
    g.add(dat(quaDuaHau(0.5), -0.75, 0.48, 0.5), dat(quaDuaHau(0.36), 0.95, 0.35, 0.55, 1, 0.6));
    for (const [x, y, z] of [[0.15, 0.6, 0.3], [-1.6, 0.5, 0.25], [1.7, 0.45, 0.2]]) g.add(dat(hoa('#ffdf3a', { dai: 0.16, rong: 0.14, ngua: 0.9, nhuy: '#e8b020' }), x, y, z)); g.add(reCoc(0.8, 0.8)); return g;
  },
});
Object.assign(KHUNG, { mai: [[30, 30, 340, 480], [30, 30, 340, 380]], quat: [[60, 40, 280, 470], [60, 40, 280, 365]], 'la-dong': [[20, 80, 360, 420], [20, 80, 360, 325]], 'dua-hau': [[0, 230, 400, 280], [0, 230, 400, 190]] });

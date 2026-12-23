// Đầu rễ non trong đất, xẻ một góc: lông hút, chóp rễ, vùng chia, vùng dài ra, mạch dẫn
import { T, V, vl, bong, mang, hopTron, ong, khoi, ban, Dong, cong, tron, buoc, vanNhieu, TAU } from '../do-nghe.js';
export default function ({ canh, ngau, bongRong }) {
  bongRong(8); const r = ngau(51), g = new T.Group(); canh.add(g);
  // Rễ dọc trục Y, đỉnh ở dưới. u: 0 ở chóp, 1 ở trên cùng
  const Y0 = -3.6, Y1 = 5.6, bk = y => 1.12 * Math.pow(Math.max(0, Math.min(1, (y - Y0) / 1.7)), 0.55) * tron(1, 1.05, (y - Y0) / 9), GOC = 0.35, KH = 1.75;
  const tien = (k, y0, y1, m, mo = KH) => { const d = []; for (let i = 0; i <= 46; i++) { const y = tron(y0, y1, i / 46); d.push(new T.Vector2(Math.max(0.001, bk(y) * k), y)); } const x = khoi(new T.LatheGeometry(d, 72, GOC + mo / 2, TAU - mo), m); g.add(x); return x; };
  const mNgoai = bong('#f3e6c4', { side: T.DoubleSide, roughness: 0.5 });
  tien(1, Y0, Y1, mNgoai);
  // Mặt cắt: các hàng tế bào tô bằng hộp tròn, dài dần khi lên cao
  const o = [], MAU = { vo: '#f6dfa2', noi: '#e8b45c', go: '#5a9bd8', ray: '#f0a53c', chia: '#f08fa8' };
  for (const b of [-1, 1]) {
    const a = GOC + b * KH / 2;
    for (let c = 0; c < 6; c++) {
      let y = Y0 + 0.25 + c * 0.05;
      while (y < Y1 - 0.2) { const cao = tron(0.17, 1.05, buoc(-2.4, 1.2, y)), k = (c + 0.5) / 6, R = bk(y + cao / 2); if (R * k > 0.03) { const chia = y < -2.05; o.push([a, R * k, y + cao / 2, R / 6 * 0.93, cao * 0.93, chia ? MAU.chia : c === 0 ? MAU.go : c === 1 ? (r() < 0.5 ? MAU.go : MAU.ray) : c === 2 ? MAU.noi : MAU.vo]); } y += cao; }
    }
  }
  g.add(ban(hopTron(1, 1, 1, 0.22, 4), bong('#fff', { roughness: 0.45 }), o.length, (i, p) => { const [a, k, y, w, h, m] = o[i]; p.position.set(Math.sin(a) * k, y, Math.cos(a) * k); p.rotation.y = a - Math.PI / 2; p.scale.set(w, h, 0.22); return m; }));
  // Trụ giữa nhìn thấy trong góc xẻ: mạch gỗ xanh, mạch rây cam
  const mGo = bong(MAU.go), mRay = bong(MAU.ray);
  for (let i = 0; i < 9; i++) { const a = i / 9 * TAU, k = i % 2 ? 0.2 : 0.12, x = Math.sin(a) * k, z = Math.cos(a) * k; g.add(khoi(new T.CylinderGeometry(0.085, 0.07, Y1 + 0.6, 12), i % 2 ? mRay : mGo, x, (Y1 - 0.6) / 2 + 0.05, z)); }
  // Chóp rễ: mũ bảo vệ, tế bào ngoài bong ra
  const chop = khoi(new T.SphereGeometry(1, 40, 24, 0, TAU, Math.PI * 0.42, Math.PI * 0.58), mang('#e2b661', { nen: 0.4, vien: 0.95, side: T.DoubleSide }), 0, -2.95, 0, false); chop.scale.set(1.12, 1.0, 1.12); g.add(chop);
  g.add(ban(hopTron(0.28, 0.2, 0.24, 0.09, 3), bong('#e9c27a'), 26, (i, p) => { const a = r() * TAU, k = 0.75 + r() * 0.55; p.position.set(Math.sin(a) * k, -3.6 - r() * 0.75 + k * 0.45, Math.cos(a) * k); p.rotation.set(r() * 3, r() * 3, 0); }));
  // Lông hút: mỗi sợi là phần kéo dài của một tế bào vỏ
  const soi = [], hSoi = [];
  for (let i = 0; i < 150; i++) { const a = GOC + KH / 2 + 0.1 + r() * (TAU - KH - 0.2), y = 0.4 + r() * 4.8, d = (0.7 + r() * 1.5) * buoc(0.2, 2, y); soi.push([a, y, d]); }
  const hLong = [0, 1, 2].map(k => ong([V(0, 0, 0), V(0.05, 0.03 * k, 0.35), V(-0.04 + 0.05 * k, -0.08, 0.7), V(0.08 - 0.06 * k, -0.12 + 0.08 * k, 1)], 0.055, 0.022, 14, 7));
  const mLong = bong('#fff3d2', { roughness: 0.3, emissive: '#fff0c0', emissiveIntensity: 0.08 });
  hLong.forEach((h, k) => { const ds = soi.filter((_, i) => i % 3 === k), m = ban(h, mLong, ds.length, () => {}); hSoi.push([m, ds]); g.add(m); });
  const datLong = d => hSoi.forEach(([m, ds]) => m.datLai((i, p) => { const [a, y, l] = ds[i], R = bk(y) * 0.98; p.position.set(Math.sin(a) * R, y, Math.cos(a) * R); p.rotation.y = a; p.scale.set(1, 1, Math.max(0.01, l * d)); }));
  datLong(1);
  // Hạt đất, bao quanh nhưng chừa mặt trước để nhìn rễ
  const dat = []; for (let i = 0; dat.length < 330 && i < 4000; i++) { const p = V((r() - 0.5) * 14, Y0 - 1.6 + r() * 10.4, (r() - 0.5) * 9 - 1.2), s = 0.16 + Math.pow(r(), 2.2) * 0.62, k = Math.hypot(p.x, p.z), g2 = Math.atan2(p.x, p.z) - GOC; if (k > bk(p.y) + s + 0.15 && !(Math.abs(g2) < 0.95 && k < 8)) dat.push([p, s]); }
  const vanDa = vanNhieu('#c9b08c', ['#8a6d4a', '#efe0c0', '#a78a62'], [1, 1], 500);
  const da = ban(new T.IcosahedronGeometry(1, 1), vl('#fff', { map: vanDa, roughness: 0.95, flatShading: true }), dat.length, (i, p) => { const [q, s] = dat[i]; p.position.copy(q); p.rotation.set(r() * 6, r() * 6, r() * 6); p.scale.set(s, s * (0.7 + r() * 0.3), s * (0.8 + r() * 0.3)); return new T.Color().setHSL(0.07 + r() * 0.03, 0.32 + r() * 0.15, 0.2 + r() * 0.22); }); g.add(da);
  // Màng nước bám quanh hạt đất
  const mNuoc = mang('#6fc3f5', { nen: 0.05, vien: 0.75 }), aoNuoc = ban(new T.IcosahedronGeometry(1, 2), mNuoc, dat.length, (i, p) => { const [q, s] = dat[i]; p.position.copy(q); p.scale.setScalar(s * 1.16); }, false); g.add(aoNuoc);
  // Dòng nước: từ đất, qua lông hút, vào trụ giữa, đi lên
  const vao = soi.filter(q => q[2] > 0.6).slice(0, 40).map(([a, y, d]) => { const R = bk(y), n = V(Math.sin(a), 0, Math.cos(a)); return cong(n.clone().multiplyScalar(R + d + 1.3).setY(y + (r() - 0.5)), n.clone().multiplyScalar(R + d).setY(y - 0.1), n.clone().multiplyScalar(R).setY(y), n.clone().multiplyScalar(0.35).setY(y + 0.35), V(Math.sin(GOC) * 0.3, y + 1.2, Math.cos(GOC) * 0.3), V(Math.sin(GOC) * 0.3, 7, Math.cos(GOC) * 0.3)); });
  const tron2 = Array.from({ length: 8 }, (_, i) => { const a = GOC + KH / 2 + 0.3 + i * 0.5, n = V(Math.sin(a), 0, Math.cos(a)); return cong(n.clone().multiplyScalar(2.6).setY(1 + i * 0.4), n.clone().multiplyScalar(1.1).setY(1 + i * 0.4), V(Math.sin(GOC) * 0.3, 2 + i * 0.4, Math.cos(GOC) * 0.3), V(Math.sin(GOC) * 0.3, 7, Math.cos(GOC) * 0.3)); });
  const n1 = new Dong('h2o', vao, 64, { co: 0.2, toc: 0.1, rung: 0.05 }), n2 = new Dong('h2o', tron2, 10, { co: 0.2, toc: 0.1, rung: 0.05 }); g.add(n1.k, n2.k);
  const mat = (k, y, b = 1) => V(Math.sin(GOC + b * KH / 2) * bk(y) * k, y, Math.cos(GOC + b * KH / 2) * bk(y) * k);
  return {
    goc: { nhin: [0, 0.35, 0], huong: [0.35, 0.12, 1], r: 5.5 }, gioiHan: Math.PI * 0.8,
    diem: { 'long-hut': { o: [2.3, 3.1, 0.3], r: 2.2 }, chop: { o: [0.25, -3.75, 0.8], r: 1.8 }, 'vung-chia': { o: mat(0.55, -2.45), r: 1.5 }, 'vung-dai': { o: mat(0.7, -0.9, -1), r: 1.9 }, mach: { o: [0.15, 1.6, 0.4], r: 1.9 }, chinh: { o: mat(0.95, 4.6, -1), r: 2.6 } },
    tin: s => (s.nuoc < 0.5 ? 'kho' : s.long < 0.5 ? 'khong-long' : 'du'),
    capNhat(t, dt, s) { datLong(s.long); n1.luong = s.nuoc * s.long; n2.luong = s.nuoc * tron(0.9, 1, s.long); n1.capNhat(t, dt); n2.capNhat(t, dt); aoNuoc.visible = s.nuoc > 0.03; mNuoc.opacity = s.nuoc; },
  };
}

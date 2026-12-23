// Lát cắt chiếc lá: khí vào ra qua khí khổng, nước theo mạch gỗ, đường theo mạch rây
import { T, V, vl, bong, mang, hopTron, ong, khoi, ban, Dong, cong, tiaNang, tron, buoc, TAU } from '../do-nghe.js';
export default function ({ canh, nang, troi, dem, ngau, bongRong }) {
  bongRong(9); const r = ngau(11), X = 5.4, Z = 3, g = new T.Group(); canh.add(g);
  const GAN = V(-2.1, -0.55, 0), KHI = [[2.3, 1.6], [0.5, -1.3], [-4, 0.9], [4.2, -1.2]];
  const xaGan = (x, y, d = 1.15) => Math.hypot(x - GAN.x, y - GAN.y) > d;
  // Lớp sáp trên và dưới
  const sap = new T.MeshPhysicalMaterial({ color: '#e9ffd0', roughness: 0.08, transparent: true, opacity: 0.3, clearcoat: 1, depthWrite: false });
  g.add(khoi(hopTron(X * 2 + 0.1, 0.13, Z * 2 + 0.1, 0.06), sap, 0, 2.93, 0, false), khoi(hopTron(X * 2 + 0.1, 0.07, Z * 2 + 0.1, 0.03), sap, 0, -2.93, 0, false));
  // Biểu bì
  const vach = mang('#d9f3b0', { nen: 0.3, vien: 0.95 }), hBi = hopTron(1.18, 0.5, 0.98, 0.2, 4), oTren = [], oDuoi = [];
  for (let i = 0; i < 9; i++) for (let k = 0; k < 6; k++) { const x = -X + 0.6 + i * 1.2 + (k % 2) * 0.12 - 0.06, z = -Z + 0.5 + k; oTren.push([x, 2.6, z]); if (!KHI.some(q => Math.hypot(q[0] - x, q[1] - z) < 0.72)) oDuoi.push([x, -2.62, z]); }
  const datBi = d => (i, o) => { o.position.set(...d[i]); o.scale.set(0.97 + r() * 0.06, 0.9 + r() * 0.2, 0.98); };
  g.add(ban(hBi, vach, oTren.length, datBi(oTren), false), ban(hBi, vach, oDuoi.length, datBi(oDuoi), false));
  // Mô giậu: tế bào hình cột xếp sát nhau
  const cot = [], xop = [], lap = [];
  for (let k = 0; k < 9; k++) for (let i = 0; i < 16; i++) { const x = -X + 0.4 + i * 0.7 + (k % 2) * 0.32, z = -Z + 0.34 + k * 0.665; if (x < X - 0.2) cot.push([x, 1.28, z, 0.94 + r() * 0.1]); }
  const mGiau = mang('#8fd45c', { nen: 0.16, vien: 0.8, mu: 1.7 });
  g.add(ban(new T.CapsuleGeometry(0.31, 1.42, 6, 14), mGiau, cot.length, (i, o) => { const c = cot[i]; o.position.set(c[0], c[1], c[2]); o.scale.y = c[3]; }, false));
  for (const c of cot) for (let i = 0; i < 13; i++) { const a = r() * TAU, y = (i / 12 - 0.5) * 1.65; lap.push([c[0] + Math.cos(a) * 0.23, c[1] + y, c[2] + Math.sin(a) * 0.23, a]); }
  // Mô xốp: tế bào tròn, chừa khoang khí
  for (let thu = 0; thu < 2600 && xop.length < 74; thu++) {
    const R = 0.42 + r() * 0.2, x = (r() * 2 - 1) * (X - 0.45), y = -2.0 + r() * 2.15, z = (r() * 2 - 1) * (Z - 0.4);
    if (xaGan(x, y, 1.1 + R) && !KHI.some(q => Math.hypot(q[0] - x, q[1] - z) < 0.75 && y < -1.2) && xop.every(k => Math.hypot(k[0] - x, k[1] - y, k[2] - z) > (k[3] + R) * 0.93)) xop.push([x, y, z, R]);
  }
  const mXop = mang('#7cc653', { nen: 0.16, vien: 0.8, mu: 1.7 });
  g.add(ban(new T.IcosahedronGeometry(1, 3), mXop, xop.length, (i, o) => { const c = xop[i]; o.position.set(c[0], c[1], c[2]); o.scale.set(c[3] * (1 + r() * 0.25), c[3] * (0.85 + r() * 0.2), c[3]); }, false));
  for (const c of xop) for (let i = 0; i < 9; i++) { const v = V(r() - 0.5, r() - 0.5, r() - 0.5).setLength(c[3] * 0.78); lap.push([c[0] + v.x, c[1] + v.y, c[2] + v.z, r() * TAU]); }
  const mLap = vl('#2f9a3c', { roughness: 0.4, emissive: '#1d7a22', emissiveIntensity: 0.25 });
  g.add(ban(new T.SphereGeometry(0.098, 10, 7), mLap, lap.length, (i, o) => { const c = lap[i]; o.position.set(c[0], c[1], c[2]); o.rotation.y = -c[3]; o.scale.set(0.55, 1.15, 1); return new T.Color().setHSL(0.31 + r() * 0.05, 0.6, 0.27 + r() * 0.12); }));
  // Gân lá: mạch gỗ ở trên, mạch rây ở dưới, bao quanh là bao bó mạch
  const go = bong('#5a9bd8', { side: T.DoubleSide }), ray = bong('#f0b23c', { side: T.DoubleSide }), ongRong = (R, d, m, x, y) => { const k = khoi(new T.ExtrudeGeometry((() => { const h = new T.Shape(); h.absarc(0, 0, R, 0, TAU); const l = new T.Path(); l.absarc(0, 0, R * 0.7, 0, TAU, true); h.holes.push(l); return h; })(), { depth: d, bevelEnabled: false, curveSegments: 18 }), m, GAN.x + x, GAN.y + y, -Z); g.add(k); };
  [[0, 0.42, 0.24], [0.42, 0.34, 0.2], [-0.42, 0.34, 0.2], [0.2, 0.06, 0.17], [-0.22, 0.05, 0.18], [0.55, -0.02, 0.13], [-0.57, -0.02, 0.13]].forEach(q => ongRong(q[2], Z * 2 + 0.02, go, q[0], q[1]));
  [[0, -0.32, 0.14], [0.29, -0.3, 0.12], [-0.29, -0.3, 0.12], [0.14, -0.56, 0.12], [-0.15, -0.56, 0.12], [0.44, -0.5, 0.09], [-0.44, -0.5, 0.09]].forEach(q => ongRong(q[2], Z * 2 + 0.02, ray, q[0], q[1]));
  g.add(ban(hopTron(0.42, 0.42, 1.1, 0.18, 3), mang('#e7f7c4', { nen: 0.25, vien: 0.9 }), 18 * 6, (i, o) => { const a = (i % 18) / 18 * TAU; o.position.set(GAN.x + Math.cos(a) * 0.98, GAN.y + Math.sin(a) * 0.92, -Z + 0.55 + Math.floor(i / 18) * 1.08); o.rotation.z = a; }, false));
  // Khí khổng: hai tế bào hạt đậu, no nước thì cong ra, mở khe
  const mHat = bong('#5dbb4b'), khe = KHI.map(([x, z]) => {
    const k = new T.Group(); k.position.set(x, -2.72, z); k.rotation.y = r() * 0.6 - 0.3;
    const hai = [-1, 1].map(b => { const h = khoi(ong([V(0, 0, -0.48), V(b * 0.16, 0, -0.26), V(b * 0.22, 0, 0), V(b * 0.16, 0, 0.26), V(0, 0, 0.48)], u => 0.1 + Math.sin(u * Math.PI) * 0.075, 0, 22, 12), mHat); k.add(h); return h; });
    g.add(k); return hai;
  });
  // Các dòng hạt
  const len = r2 => { const q = KHI[Math.floor(r2() * KHI.length)], c = xop[Math.floor(r2() * xop.length)], d = cot[Math.floor(r2() * cot.length)]; return [V(q[0] + r2() * 2 - 1, -5.4, q[1] + r2() * 2 - 1), V(q[0], -3.2, q[1]), V(q[0], -2.2, q[1]), V((q[0] + d[0]) / 2, -1, (q[1] + d[2]) / 2), V(d[0], 0.1, d[2]), V(d[0], 1.2, d[2])]; };
  const duongVao = Array.from({ length: 14 }, () => cong(...len(r))), duongRa = Array.from({ length: 14 }, () => cong(...len(r).reverse()));
  const nuocVao = Array.from({ length: 10 }, (_, i) => { const d = cot[Math.floor(r() * cot.length)]; return cong(V(GAN.x + (i % 3 - 1) * 0.4, GAN.y + 0.4, Z + 2.6), V(GAN.x + (i % 3 - 1) * 0.4, GAN.y + 0.4, Z), V(GAN.x, GAN.y + 0.4, d[2]), V((GAN.x + d[0]) / 2, 0.3, d[2]), V(d[0], 1, d[2])); });
  const hoi = Array.from({ length: 10 }, () => { const q = KHI[Math.floor(r() * 4)]; return cong(V(GAN.x, GAN.y + 0.3, q[1]), V((GAN.x + q[0]) / 2, -1.2, q[1]), V(q[0], -2.2, q[1]), V(q[0], -3.2, q[1]), V(q[0] + r() * 2 - 1, -5.4, q[1] + r() * 2 - 1)); });
  const ngot = Array.from({ length: 10 }, () => { const d = cot[Math.floor(r() * cot.length)]; return cong(V(d[0], 1.2, d[2]), V((GAN.x + d[0]) / 2, 0.1, d[2]), V(GAN.x, GAN.y - 0.35, d[2]), V(GAN.x, GAN.y - 0.35, Z), V(GAN.x, GAN.y - 0.35, Z + 2.6)); });
  const co2 = new Dong('co2', duongVao, 34, { co: 0.25, toc: 0.1 }), o2 = new Dong('o2', duongRa, 34, { co: 0.25, toc: 0.1, hat: 4 }), n1 = new Dong('h2o', nuocVao, 26, { co: 0.22, toc: 0.12 }), n2 = new Dong('h2o', hoi, 26, { co: 0.2, toc: 0.12, hat: 3 }), du = new Dong('duong', ngot, 20, { co: 0.2, toc: 0.1 });
  const demCo2 = new Dong('co2', duongRa, 5, { co: 0.25, toc: 0.06, hat: 6 }), demO2 = new Dong('o2', duongVao, 5, { co: 0.25, toc: 0.06, hat: 8 });
  const cac = [co2, o2, n1, n2, du, demCo2, demO2]; cac.forEach(d => g.add(d.k));
  const tia = Array.from({ length: 6 }, (_, i) => { const k = tiaNang(1.3, 8.5); k.position.set(-4.4 + i * 1.9, 4.6, -1.6 + (i % 3) * 1.4); k.rotation.z = -0.32; g.add(k); return k; });
  let mo = 1;
  return {
    goc: { nhin: [0, -0.35, 0], huong: [0.42, 0.24, 1], r: 6.1 },
    diem: {
      sap: { o: [3.4, 2.98, 2.2], r: 2.4, huong: [0.4, 0.75, 1] }, 'bieu-bi': { o: [-3.4, 2.6, 3], r: 2.2, huong: [0.1, 0.3, 1] }, 'mo-giau': { o: [1.6, 1.3, 3], r: 2.2, huong: [0.2, 0.1, 1] },
      'mo-xop': { o: [2.4, -1, 2.8], r: 2.3, huong: [0.25, 0, 1] }, 'mach-go': { o: [GAN.x, GAN.y + 0.42, 3.05], r: 1.7, huong: [0.35, 0.15, 1] }, 'mach-ray': { o: [GAN.x, GAN.y - 0.42, 3.05], r: 1.7, huong: [0.3, -0.05, 1] },
      'khi-khong': { o: [2.3, -2.75, 1.6], r: 1.9, huong: [0.3, -0.75, 1] },
    },
    gioiHan: Math.PI * 0.86,
    tin: s => (s.nang < 0.35 ? 'dem' : s.nuoc < 0.5 ? 'kho' : s.nang < 0.75 ? 'vua' : 'ngay'),
    capNhat(t, dt, s) {
      const sang = buoc(0.12, 0.95, s.nang), hop = sang * tron(0.12, 1, s.nuoc);
      mo += (Math.max(0.06, hop) - mo) * Math.min(1, dt * 3 + (dt ? 0 : 1));
      khe.forEach((hai, i) => hai.forEach((h, j) => { h.scale.x = tron(0.5, 1.12, mo) * (1 + Math.sin(t * 1.3 + i) * 0.02); h.position.x = (j ? 1 : -1) * tron(-0.0, 0.03, mo); }));
      co2.luong = o2.luong = hop; du.luong = hop; n1.luong = tron(0.12, 1, s.nuoc) * tron(0.25, 1, sang); n2.luong = hop * tron(0.2, 1, s.nuoc); demCo2.luong = demO2.luong = sang < 0.25 ? 1 : 0;
      cac.forEach(d => d.capNhat(t, dt));
      tia.forEach((k, i) => { k.material.opacity = sang * (0.3 + Math.sin(t * 0.8 + i * 2) * 0.07); });
      mLap.emissiveIntensity = tron(0.05, 0.45, hop); nang.intensity = tron(0.35, 2.4, sang); troi.intensity = tron(0.35, 0.75, sang); nang.color.set(sang < 0.4 ? '#9db8ff' : '#fff3d6'); dem(1 - sang);
    },
  };
}

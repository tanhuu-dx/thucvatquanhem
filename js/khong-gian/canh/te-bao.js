// Một tế bào mô giậu cắt đôi: vách, màng, không bào, lục lạp, nhân, ti thể
import { T, V, vl, bong, mang, hopTron, ong, khoi, ban, tron, TAU } from '../do-nghe.js';
// Khay chữ nhật bo góc, hở mặt trước: nửa sau của tế bào
function khay(w, h, sau, day, r) {
  const hinh = (a, b, q, C = T.Shape) => { const s = new C(), x = a / 2, y = b / 2; s.moveTo(-x + q, -y); s.lineTo(x - q, -y); s.quadraticCurveTo(x, -y, x, -y + q); s.lineTo(x, y - q); s.quadraticCurveTo(x, y, x - q, y); s.lineTo(-x + q, y); s.quadraticCurveTo(-x, y, -x, y - q); s.lineTo(-x, -y + q); s.quadraticCurveTo(-x, -y, -x + q, -y); return s; };
  const v = hinh(w, h, r); v.holes.push(hinh(w - day * 2, h - day * 2, r - day * 0.7, T.Path));
  const g = new T.ExtrudeGeometry(v, { depth: sau, bevelEnabled: true, bevelSize: day * 0.22, bevelThickness: day * 0.22, bevelSegments: 3, curveSegments: 14 }); g.translate(0, 0, -sau);
  const d = new T.ExtrudeGeometry(hinh(w, h, r), { depth: day, bevelEnabled: false, curveSegments: 14 }); d.translate(0, 0, -sau - day * 0.8);
  return T.mergeGeometries([g, d]);
}
export default function ({ canh, ngau, bongRong }) {
  bongRong(7); const r = ngau(21), g = new T.Group(); canh.add(g);
  const mVach = bong('#a9cf6b', { roughness: 0.55, clearcoat: 0.25 }), mMang = bong('#f3cf7a', { roughness: 0.4 });
  const vach = khoi(khay(6, 8.6, 2.6, 0.42, 1.25), mVach); g.add(vach);
  const trong = new T.Group(); g.add(trong);
  trong.add(khoi(khay(5.05, 7.65, 2.25, 0.13, 0.95), mMang, 0, 0, -0.05));
  // Chất tế bào
  trong.add(khoi(new T.PlaneGeometry(4.5, 7.1), vl('#dff0b2', { roughness: 0.8 }), 0, 0, -2.2));
  // Tế bào hàng xóm, mờ phía sau
  const lang = mang('#a9d876', { nen: 0.16, vien: 0.6 }), hLang = hopTron(5.9, 8.5, 3, 1.2, 6);
  for (const x of [-6.2, 6.2]) g.add(khoi(hLang, lang, x, 0.3, -1.6, false));
  // Không bào: túi nước lớn ở giữa
  const kb = khoi(hopTron(3, 5.4, 2.5, 1.1, 10), new T.MeshPhysicalMaterial({ color: '#7cc8ee', transparent: true, opacity: 0.55, roughness: 0.06, clearcoat: 1, emissive: '#2f86b8', emissiveIntensity: 0.18, depthWrite: false }), 0.1, 0, -0.55, false); trong.add(kb);
  const giot = ban(new T.SphereGeometry(0.07, 8, 6), bong('#e6f8ff', { transparent: true, opacity: 0.7 }), 40, (i, o) => { o.position.set((r() - 0.5) * 2.4, (r() - 0.5) * 4.6, -0.6 + (r() - 0.5) * 1.8); o.scale.setScalar(0.5 + r()); }, false); trong.add(giot);
  const viTri = [[1.2, 3.1, -0.05, 0.3], [-1.85, -1.05, 0.02, 1.5], [1.85, -0.5, 0.02, 1.6], [-0.4, -3.1, 0.02, 0.1]];
  // Lục lạp xếp quanh, sát màng
  const cho = []; const N = 30;
  for (let i = 0; i < N; i++) { const a = i / N * TAU, c = Math.cos(a), s = Math.sin(a), k = Math.pow(Math.pow(Math.abs(c), 4) + Math.pow(Math.abs(s), 4), -0.25); const p = V(c * k * 1.93, s * k * 3.24, -0.15 - (i % 3) * 0.72); if (Math.hypot(p.x + 1.45, p.y - 2.5) > 1.15 && !viTri.some(q => Math.hypot(q[0] - p.x, q[1] - p.y) < 0.62 && p.z > -1)) cho.push([p, Math.atan2(s * 0.6, c) + Math.PI / 2]); }
  const mLap = bong('#3fa845', { roughness: 0.32, emissive: '#1e7a28', emissiveIntensity: 0.22 }), hLap = new T.SphereGeometry(0.42, 20, 14);
  const lap = ban(hLap, mLap, cho.length, () => {}); trong.add(lap);
  const mDia = vl('#1f6a2c'), dia = ban(new T.CylinderGeometry(0.07, 0.07, 0.05, 12), mDia, cho.length * 5, () => {}); trong.add(dia);
  const datLap = (t, no) => {
    const o3 = cho.map(([p, a], i) => ({ x: p.x * tron(0.82, 1, no) + Math.sin(t * 0.5 + i) * 0.04, y: p.y * tron(0.88, 1, no) + Math.cos(t * 0.4 + i * 2) * 0.05, z: p.z, a: a + Math.sin(t * 0.3 + i) * 0.08 }));
    lap.datLai((i, o) => { const q = o3[i]; o.position.set(q.x, q.y, q.z); o.rotation.z = q.a; o.scale.set(1.18, 0.62, 0.8); });
    dia.datLai((i, o) => { const q = o3[Math.floor(i / 5)], k = (i % 5 - 2) * 0.17; o.position.set(q.x + Math.cos(q.a) * k, q.y + Math.sin(q.a) * k, q.z + 0.32 - Math.abs(k) * 0.24); o.rotation.set(Math.PI / 2, 0, 0); });
  };
  datLap(0, 1);
  // Nhân
  const nhan = new T.Group(); nhan.position.set(-1.42, 2.5, -0.5); trong.add(nhan);
  nhan.add(khoi(new T.SphereGeometry(0.82, 32, 24), mang('#b98be0', { nen: 0.5, vien: 0.95 }), 0, 0, 0, false), khoi(new T.SphereGeometry(0.3, 20, 16), bong('#7a3fb0'), 0.12, -0.05, 0.2));
  for (let i = 0; i < 7; i++) { const d = []; let p = V(r() - 0.5, r() - 0.5, r() - 0.5).setLength(0.45); for (let k = 0; k < 6; k++) { d.push(p.clone()); p.add(V(r() - 0.5, r() - 0.5, r() - 0.5).multiplyScalar(0.5)).clampLength(0.2, 0.62); } nhan.add(khoi(ong(d, 0.045, 0.045, 24, 6), bong('#d9b3f5'), 0, 0, 0, false)); }
  // Ti thể: hạt đậu cam cắt dọc, bên trong gấp nếp
  const mTi = bong('#ee8a3c', { side: T.DoubleSide }), mNep = bong('#ffd08a');
  viTri.forEach(([x, y, z, a]) => { const k = new T.Group(); k.position.set(x, y, z); k.rotation.z = a; const v = khoi(new T.SphereGeometry(0.3, 20, 14, Math.PI, Math.PI), mTi); v.scale.set(1.5, 0.85, 0.9); k.add(v); const n = []; for (let i = 0; i <= 12; i++) n.push(V(-0.34 + i * 0.057, (i % 2 ? 1 : -1) * 0.15 * Math.sin((i + 0.6) / 13 * Math.PI), -0.04)); k.add(khoi(ong(n, 0.032, 0.032, 60, 6), mNep, 0, 0, 0, false)); trong.add(k); });
  // Cầu nối giữa các tế bào
  const mCau = bong('#ffe39a'); for (const y of [-2.2, -0.9, 0.6, 1.9]) for (const x of [-3, 3]) { const k = khoi(new T.CylinderGeometry(0.085, 0.085, 1.0, 12), mCau, x, y, 0.0); k.rotation.z = Math.PI / 2; g.add(k); }
  let no = 1;
  return {
    goc: { nhin: [0, 0, -1], huong: [0.34, 0.16, 1], r: 5.3 }, gioiHan: Math.PI * 0.8,
    diem: {
      vach: { o: [2.85, 3.2, 0.1], r: 2.4, huong: [0.3, 0.2, 1] }, mang: { o: [-2.36, -2.6, 0.05], r: 2, huong: [0.3, 0.1, 1] }, 'khong-bao': { o: [0.3, -0.4, 0.75], r: 3.6, huong: [0.2, 0.1, 1] },
      'luc-lap': { o: [1.95, 1.35, 0.1], r: 1.7, huong: [0.1, 0.15, 1] }, nhan: { o: [-1.42, 2.5, 0.2], r: 1.9, huong: [0.2, 0, 1] }, 'ti-the': { o: [-0.4, -3.1, 0.15], r: 1.5, huong: [0.1, 0.1, 1] }, 'cau-noi': { o: [3.0, -0.9, 0.1], r: 1.7, huong: [-0.1, 0.1, 1] },
    },
    tin: s => (s.nuoc < 0.3 ? 'heo' : s.nuoc < 0.7 ? 'vua' : 'cang'),
    capNhat(t, dt, s) {
      no = s.nuoc; kb.scale.set(tron(0.55, 1, no), tron(0.62, 1, no), tron(0.6, 1, no)); giot.scale.copy(kb.scale);
      trong.scale.set(tron(0.86, 1, no), tron(0.9, 1, no), 1); vach.scale.x = tron(0.97, 1, no); datLap(t, no);
    },
  };
}

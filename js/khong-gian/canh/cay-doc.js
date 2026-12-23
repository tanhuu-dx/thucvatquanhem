// Lá cây môn trường sinh (vạn niên thanh): tế bào chứa bó tinh thể hình kim. Bấm nút để xem sâu cắn thử
import { T, V, vl, bong, mang, hopTron, ong, khoi, ban, phien, vanLa, quang, tron, buoc, kep, TAU } from '../do-nghe.js';
export default function ({ canh, ngau, bongRong }) {
  bongRong(9); const r = ngau(81), g = new T.Group(); canh.add(g); const Y = 2.1; // mặt lá
  // Khối mô lá cắt ra
  const bi = []; for (let i = 0; i < 9; i++) for (let k = 0; k < 4; k++) bi.push([-5.2 + i * 1.3 + (k % 2) * 0.2 - 0.1, Y - 0.28, -2.6 + k * 1.15]);
  g.add(ban(hopTron(1.27, 0.55, 1.12, 0.22, 4), mang('#cdeb9c', { nen: 0.35, vien: 0.95 }), bi.length, (i, o) => { o.position.set(...bi[i]); }, false));
  const sap = khoi(hopTron(11.9, 0.12, 4.7, 0.05), new T.MeshPhysicalMaterial({ color: '#d9f7b8', transparent: true, opacity: 0.45, roughness: 0.08, clearcoat: 1, depthWrite: false }), 0, Y + 0.05, -0.85, false); g.add(sap);
  // Ba tế bào kim, đầu hướng lên mặt lá
  const KIM = [[-3.3, -0.55, -0.4, 0.12], [0.1, -0.75, 0.35, -0.05], [3.4, -0.5, -0.5, -0.14]], bao = [];
  const mBao = mang('#fff0b8', { nen: 0.2, vien: 0.95 }), hBao = new T.CapsuleGeometry(0.92, 2.1, 12, 28), hKim = new T.CylinderGeometry(0.032, 0.008, 2.5, 6); hKim.translate(0, 0, 0);
  const hNhon = T.mergeGeometries([new T.CylinderGeometry(0.03, 0.03, 1.9, 6).translate(0, -0.1, 0), new T.ConeGeometry(0.03, 0.42, 6).translate(0, 1.06, 0), new T.ConeGeometry(0.03, 0.2, 6).rotateX(Math.PI).translate(0, -1.15, 0)]);
  const mKim = new T.MeshPhysicalMaterial({ color: '#eafcff', roughness: 0.05, metalness: 0.15, clearcoat: 1, emissive: '#9fe8ff', emissiveIntensity: 0.35 });
  KIM.forEach(([x, y, z, ng], j) => {
    const k = new T.Group(); k.position.set(x, y, z); k.rotation.z = ng; g.add(k); const vo = khoi(hBao, mBao, 0, 0, 0, false); k.add(vo);
    const n = 64, ds = Array.from({ length: n }, () => { const a = r() * TAU, d = Math.sqrt(r()) * 0.52; return [Math.sin(a) * d, (r() - 0.5) * 0.5, Math.cos(a) * d, r() < 0.42, r(), 0.8 + r() * 0.3]; });
    const kim = ban(hNhon, mKim, n, () => {}, false); k.add(kim); const q = quang('#8fe6ff', 3.6, 0.22); k.add(q);
    bao.push({ k, vo, kim, ds, dat(p) { kim.datLai((i, o) => { const [a, b, c, ban2, cham, l] = ds[i], s = ban2 ? kep(p * 1.5 - cham * 0.5) : 0; o.position.set(a * (1 + s * 0.9), b + s * 3.3, c * (1 + s * 0.9)); o.rotation.set(c * s * 0.35, 0, -a * s * 0.35); o.scale.y = l; }); } });
  });
  bao.forEach(b => b.dat(0));
  // Tế bào thường quanh đó
  const te = []; for (let thu = 0; thu < 5000 && te.length < 92; thu++) { const R = 0.5 + r() * 0.28, p = [(r() - 0.5) * 11, 1.1 - r() * 4.6, -2.7 + r() * 3.6, R]; if (KIM.every(k => Math.hypot(p[0] - k[0], (p[1] - k[1]) * 0.55, p[2] - k[2]) > 0.95 + R * 0.9) && te.every(q => Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]) > (q[3] + R) * 0.9)) te.push(p); }
  g.add(ban(new T.IcosahedronGeometry(1, 3), mang('#86cc5c', { nen: 0.14, vien: 0.75 }), te.length, (i, o) => { const c = te[i]; o.position.set(c[0], c[1], c[2]); o.scale.set(c[3] * 1.1, c[3], c[3]); }, false));
  const lap = te.flatMap(c => Array.from({ length: 8 }, () => { const v = V(r() - 0.5, r() - 0.5, r() - 0.5).setLength(c[3] * 0.78); return [c[0] + v.x, c[1] + v.y, c[2] + v.z, r() * TAU]; }));
  g.add(ban(new T.SphereGeometry(0.12, 10, 7), vl('#37a044', { emissive: '#1d7a22', emissiveIntensity: 0.25 }), lap.length, (i, o) => { const c = lap[i]; o.position.set(c[0], c[1], c[2]); o.rotation.y = c[3]; o.scale.set(0.55, 1.1, 1); return new T.Color().setHSL(0.31 + r() * 0.05, 0.6, 0.3 + r() * 0.12); }));
  // Chú sâu
  const sau = new T.Group(); g.add(sau); const mS1 = bong('#b7d94c'), mS2 = bong('#f0a23a'), den = bong('#24170c', { roughness: 0.15 }), dot = [];
  for (let i = 0; i < 9; i++) { const d = khoi(new T.SphereGeometry(i ? 0.44 - Math.abs(i - 3) * 0.018 : 0.5, 26, 18), i === 0 ? mS2 : mS1); sau.add(d); dot.push(d); if (i) for (const b of [-1, 1]) { const c = khoi(new T.CylinderGeometry(0.06, 0.05, 0.26, 8), mS2, 0, -0.42, b * 0.18); d.add(c); const v = khoi(new T.SphereGeometry(0.085, 10, 8), mS2, 0, 0.22, b * 0.33); d.add(v); } }
  const dau = dot[0]; const matS = [-1, 1].map(b => { const tr = khoi(new T.SphereGeometry(0.15, 16, 12), bong('#fff', { roughness: 0.1 }), -0.33, 0.17, b * 0.2), n = khoi(new T.SphereGeometry(0.08, 12, 10), den, -0.1, 0.01, b * 0.02); tr.add(n); dau.add(tr); dau.add(khoi(ong([V(-0.08, 0.42, b * 0.14), V(-0.2, 0.68, b * 0.22), V(-0.36, 0.76, b * 0.26)], 0.03, 0.045, 10, 6), den)); return tr; });
  const mieng = khoi(new T.TorusGeometry(0.1, 0.022, 8, 16, Math.PI), den, -0.47, -0.12, 0); mieng.rotation.set(Math.PI, Math.PI / 2, 0); dau.add(mieng);
  let k = -1; // thời gian từ lúc sâu cắn, tính bằng giây
  return {
    goc: { nhin: [0, 0.35, 0], huong: [0.28, 0.2, 1], r: 5.0 }, gioiHan: Math.PI * 0.75,
    diem: { 'te-bao-kim': { o: [0.75, -1.5, 1.05], r: 2.6 }, 'bo-kim': { o: [0.05, 0.1, 1.0], r: 1.7 }, 'te-bao-thuong': { o: () => { const c = te.reduce((a, b) => (Math.hypot(b[0] - 1.9, b[1] + 1.6, (b[2] - 0.8) * 1.5) < Math.hypot(a[0] - 1.9, a[1] + 1.6, (a[2] - 0.8) * 1.5) ? b : a)); return V(c[0], c[1], c[2] + c[3]); }, r: 2.4 }, 'mat-la': { o: [-3.6, Y + 0.1, 1.2], r: 2.6 } },
    lam: { can() { k = 0; } }, tin: () => null,
    capNhat(t, dt) {
      if (k >= 0) { k += dt; if (k > 7.5) k = -1; }
      const q = k < 0 ? 0 : k, toi = buoc(0, 1.1, q) * (1 - buoc(2.0, 2.6, q)), ban3 = k < 0 ? 0 : buoc(1.15, 1.7, q) * (1 - buoc(6, 7.3, q)), lui = buoc(1.6, 2.6, q) * (1 - buoc(6, 7.4, q));
      bao[1].dat(ban3); bao[0].dat(0); bao[2].dat(0); bao.forEach((b, i) => { b.vo.scale.setScalar(1 + Math.sin(t * 1.4 + i) * 0.012); }); bao[1].vo.scale.x = 1 - ban3 * 0.12;
      const x0 = 0.35 + lui * 1.9; dot.forEach((d, i) => { const song = Math.max(0, Math.sin(t * 2.4 - i * 0.9)) * 0.14; d.position.set(x0 + i * tron(0.6, 0.47, lui), Y + 0.6 + (i ? song : 0.16 + Math.sin(t * 1.7) * 0.05) + (i === 0 ? -toi * 0.38 + lui * 0.75 : i === 1 ? lui * 0.45 : i === 2 ? lui * 0.15 : 0), 0.35 + Math.sin(i * 0.7 + t * 0.6) * 0.08); });
      dau.rotation.z = toi * 0.55 - lui * 0.35 + (lui > 0.2 ? Math.sin(t * 26) * 0.09 * (1 - buoc(3.4, 4.4, q)) : 0); matS.forEach(m => m.scale.setScalar(1 + lui * 0.35)); mieng.rotation.x = lui > 0.4 ? 0 : Math.PI; mieng.position.y = lui > 0.4 ? -0.24 : -0.12;
    },
  };
}

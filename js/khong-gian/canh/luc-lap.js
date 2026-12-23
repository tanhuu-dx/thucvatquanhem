// Lục lạp cắt đôi và các viên ánh sáng: đỏ, xanh lam bị giữ lại; xanh lục phần lớn dội ra
import { T, V, vl, bong, khoi, ban, Dong, cong, quang, tiaNang, tron, ngau as ng, TAU } from '../do-nghe.js';
export default function ({ canh, ngau, bongRong }) {
  bongRong(8); const r = ngau(31), g = new T.Group(); canh.add(g); const A = 5.2, B = 2.7, C = 2.6;
  // Hai lớp màng, chỉ dựng nửa sau
  const nua = (k, m) => { const x = khoi(new T.SphereGeometry(1, 64, 32, Math.PI, Math.PI), m); x.scale.set(A * k, B * k, C * k); g.add(x); };
  const vien = (k1, k2, m) => { const x = khoi(new T.RingGeometry(k1, k2, 80), m); x.scale.set(A, B, 1); g.add(x); };
  nua(1, bong('#5fb04a', { side: T.DoubleSide })); nua(0.93, bong('#bfe48a', { side: T.DoubleSide, roughness: 0.6 }));
  vien(0.975, 1, bong('#4a9a3c', { side: T.DoubleSide })); vien(0.93, 0.95, bong('#4a9a3c', { side: T.DoubleSide })); vien(0.95, 0.975, vl('#d8efae', { side: T.DoubleSide }));
  // Các chồng đĩa
  const chong = [], dia = []; for (const [x, y, n] of [[-3.3, -0.1, 6], [-2.1, 0.75, 7], [-2.0, -0.95, 6], [-0.75, 0.1, 9], [0.65, 1.0, 7], [0.6, -0.95, 7], [1.95, 0.15, 8], [3.2, -0.2, 6]]) chong.push({ x, y, n, z: -0.25 - r() * 0.25 });
  for (const [x, y, n] of [[-2.7, 0.2, 6], [-1.3, -0.3, 7], [0.1, 0.6, 7], [1.3, -0.4, 7], [2.6, 0.4, 6]]) chong.push({ x, y, n, z: -1.35 });
  chong.forEach((c, i) => { for (let k = 0; k < c.n; k++) dia.push([c.x, c.y + (k - (c.n - 1) / 2) * 0.17, c.z, i]); });
  const mDia = bong('#2f9e3f', { roughness: 0.3, emissive: '#1f8a30', emissiveIntensity: 0.2 });
  const hDia = new T.LatheGeometry([[0, -0.06], [0.44, -0.06], [0.5, -0.035], [0.52, 0], [0.5, 0.035], [0.44, 0.06], [0, 0.06]].map(p => new T.Vector2(...p)), 28);
  const xep = ban(hDia, mDia, dia.length, (i, o) => { o.position.set(dia[i][0], dia[i][1], dia[i][2]); return new T.Color().setHSL(0.34, 0.62, 0.3 + (dia[i][3] % 3) * 0.03); }); g.add(xep);
  // Phiến nối các chồng đĩa
  const mNoi = bong('#4fb552'); const noi = []; chong.forEach((a, i) => chong.forEach((b, k) => { if (k > i && Math.abs(a.z - b.z) < 0.5 && Math.hypot(a.x - b.x, a.y - b.y) < 1.95) noi.push([a, b]); }));
  noi.forEach(([a, b], i) => { const d = V(b.x - a.x, 0, b.z - a.z), k = khoi(new T.BoxGeometry(d.length(), 0.055, 0.42), mNoi, (a.x + b.x) / 2, (a.y + b.y) / 2 + ((i % 3) - 1) * 0.1, (a.z + b.z) / 2); k.rotation.z = Math.atan2(b.y - a.y, b.x - a.x); g.add(k); });
  // Chất diệp lục: hạt nhỏ sáng trên mặt đĩa
  g.add(ban(new T.IcosahedronGeometry(0.035, 1), vl('#b8ff6a', { emissive: '#8dff3a', emissiveIntensity: 0.9 }), dia.length * 8, (i, o) => { const d = dia[Math.floor(i / 8)], a = (i % 8) / 8 * TAU + d[3]; o.position.set(d[0] + Math.cos(a) * 0.52, d[1], d[2] + Math.sin(a) * 0.52); }, false));
  g.add(ban(new T.SphereGeometry(0.17, 14, 10), bong('#fff3cf'), 9, (i, o) => { o.position.set(-4 + i * 1.02, (i % 2 ? 1 : -1) * (0.9 + r() * 0.7) * (1 - Math.abs(i - 4) * 0.1), -0.75 - r() * 0.5); o.scale.set(1.5, 0.9, 1); }));
  // Viên ánh sáng
  const mau = [['#ff4b3e', 0], ['#4d7dff', 1], ['#4cf06a', 2]], HAT = 42, mHat = new T.MeshBasicMaterial({ color: '#fff', toneMapped: false });
  const k = new T.InstancedMesh(new T.SphereGeometry(0.105, 12, 9), mHat, HAT); k.frustumCulled = false; g.add(k);
  const rr = ng(5), hat = Array.from({ length: HAT }, (_, i) => { const c = chong[Math.floor(rr() * 8)]; return { m: i % 3, p: rr(), dich: V(c.x + (rr() - 0.5) * 0.7, c.y + c.n * 0.085, c.z + 0.2), goc: V(c.x - 2.4 + (rr() - 0.5), 7.4, c.z + 1.8), ra: V(c.x + 1.6 + rr() * 2.6, 6.8, c.z + 4 + rr() * 2), xuyen: rr() < 0.25, i: Math.floor(rr() * 8) }; });
  hat.forEach((h, i) => k.setColorAt(i, new T.Color(mau[h.m][0])));
  const sang = chong.slice(0, 8).map(c => { const q = quang('#ffd98a', 2.1, 0); q.position.set(c.x, c.y, c.z + 0.6); g.add(q); return { q, v: 0 }; });
  const tia = tiaNang(5, 9.5, '#fff6d0', 0.28); tia.position.set(-1.5, 4.2, -0.4); tia.rotation.z = -0.3; g.add(tia);
  const o2 = new Dong('o2', chong.slice(0, 8).map((c, i) => cong([c.x, c.y, c.z + 0.4], [c.x * 1.1, c.y + 0.4, 1.2], [c.x * 1.5 + 0.6, 2.4 + (i % 3) * 0.5, 2.6], [c.x * 1.9 + 1, 5, 3])), 22, { co: 0.24, toc: 0.12 });
  const du = new Dong('duong', chong.slice(0, 8).map((c, i) => cong([c.x + 0.6, c.y - 0.3, c.z + 0.2], [c.x + 0.9, c.y - 0.8, 0.5], [c.x * 1.3, -3.2, 1.4 + (i % 3) * 0.3], [c.x * 1.6, -5.2, 2])), 16, { co: 0.25, toc: 0.1 });
  g.add(o2.k, du.k);
  const o = new T.Object3D(); let an = 0; const RONG = [[0, 1, 2], [0], [1], [2]];
  return {
    goc: { nhin: [0, 0.5, 0], huong: [0.18, 0.3, 1], r: 5.3 }, gioiHan: Math.PI * 0.75,
    diem: { vo: { o: [4.95, -0.6, 0], r: 2.4, huong: [0.4, 0.2, 1] }, chong: { o: [-0.75, 0.9, 0.2], r: 1.8, huong: [0.2, 0.3, 1] }, 'diep-luc': { o: [2.0, 0.55, 0.35], r: 1.15, huong: [0.1, 0.55, 1] }, 'chat-nen': { o: [-1.35, -1.75, -0.3], r: 2, huong: [0, 0.1, 1] }, 'anh-sang': { o: [-2.2, 3.7, 0.6], r: 5, huong: [0.1, 0.2, 1] } },
    tin: s => ['trang', 'do', 'lam', 'luc'][Math.round(s.mau)],
    capNhat(t, dt, s, mt) {
      const loai = Math.round(mt.mau), duoc = RONG[loai]; let hut = 0;
      tia.material.color.set(['#fff3c4', '#ff6a5a', '#6d95ff', '#6cf58a'][loai]);
      hat.forEach((h, i) => {
        h.p += dt * 0.32; if (h.p > 1) { h.p -= 1; }
        const co = duoc.includes(h.m), giu = h.m !== 2; let c = 1;
        if (h.p < 0.5) o.position.lerpVectors(h.goc, h.dich, h.p * 2);
        else if (giu) { if (co && h.p - dt * 0.32 < 0.5) sang[h.i].v = 1; o.position.copy(h.dich); c = Math.max(0, 1 - (h.p - 0.5) * 9); }
        else if (h.xuyen) o.position.lerpVectors(h.dich, V(h.dich.x + 2, -6, h.dich.z), (h.p - 0.5) * 2); else o.position.lerpVectors(h.dich, h.ra, (h.p - 0.5) * 2);
        if (co && giu) hut++; o.scale.setScalar(co ? Math.max(1e-4, c * Math.min(1, h.p * 12, (1 - h.p) * 12)) : 1e-4); o.updateMatrix(); k.setMatrixAt(i, o.matrix);
      });
      k.instanceMatrix.needsUpdate = true;
      an += ((loai === 3 ? 0.12 : loai === 0 ? 1 : 0.7) - an) * Math.min(1, dt * 2);
      sang.forEach(x => { x.v = Math.max(0, x.v - dt * 1.4); x.q.material.opacity = x.v * 0.75; });
      o2.luong = du.luong = an; o2.capNhat(t, dt); du.capNhat(t, dt);
      mDia.emissiveIntensity = tron(0.1, 0.32, an);
    },
  };
}

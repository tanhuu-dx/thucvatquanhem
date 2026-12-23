// Cây nắp ấm: chiếc ấm xẻ một góc, vành trơn, vách sáp, dịch tiêu hóa. Bấm nút để kiến ghé thăm; bật mưa để xem cái nắp làm gì
import { T, V, vl, bong, ong, khoi, ban, phien, vanLa, vanVe, tron, buoc, kep, TAU } from '../do-nghe.js';
export default function ({ canh, ngau, bongRong }) {
  bongRong(9); const r = ngau(101), g = new T.Group(); canh.add(g); const GOC = 0.42, KH = 1.75;
  // Hình ấm: bán kính theo độ cao
  const H = [[-3.3, 0.35], [-3.1, 0.85], [-2.4, 1.32], [-1.5, 1.42], [-0.6, 1.18], [0.3, 1.02], [1.2, 1.06], [2.0, 1.2]], bk = y => { for (let i = 1; i < H.length; i++) if (y <= H[i][0]) { const k = kep((y - H[i - 1][0]) / (H[i][0] - H[i - 1][0])); return tron(H[i - 1][1], H[i][1], k * k * (3 - 2 * k)); } return H.at(-1)[1]; };
  const vanAm = vanVe(1024, 512, (x, w, h) => { const n = x.createLinearGradient(0, 0, 0, h); n.addColorStop(0, '#d9843e'); n.addColorStop(0.3, '#c9c25a'); n.addColorStop(1, '#8fbf52'); x.fillStyle = n; x.fillRect(0, 0, w, h); for (let i = 0; i < 420; i++) { const y = Math.pow(r(), 1.6) * h; x.fillStyle = ['#a22f2b', '#8e2430', '#c14a34'][i % 3]; x.globalAlpha = 0.25 + r() * 0.5; x.beginPath(); x.ellipse(r() * w, y, 4 + r() * 13, 5 + r() * 20, r(), 0, TAU); x.fill(); } x.globalAlpha = 1; });
  const tien = (k, y0, y1, m) => { const d = []; for (let i = 0; i <= 50; i++) { const y = tron(y0, y1, i / 50); d.push(new T.Vector2(bk(y) * k, y)); } return khoi(new T.LatheGeometry(d, 80, GOC + KH / 2, TAU - KH), m); };
  g.add(tien(1, -3.3, 2, bong('#fff', { map: vanAm, side: T.FrontSide, roughness: 0.4 })));
  g.add(tien(0.93, 0.1, 2, new T.MeshPhysicalMaterial({ color: '#dfeec4', side: T.DoubleSide, roughness: 0.12, clearcoat: 1 }))); // vách sáp
  g.add(tien(0.93, -3.25, 0.1, bong('#9cc46a', { side: T.DoubleSide })));
  // Bề dày ở hai mép xẻ
  for (const b of [-1, 1]) { const a = GOC + b * KH / 2, p = [], id = []; for (let i = 0; i <= 40; i++) { const y = tron(-3.3, 2, i / 40); for (const k of [0.925, 1.005]) p.push(Math.sin(a) * bk(y) * k, y, Math.cos(a) * bk(y) * k); } for (let i = 0; i < 40; i++) { const q = i * 2; id.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); } const h = new T.BufferGeometry(); h.setAttribute('position', new T.Float32BufferAttribute(p, 3)); h.setIndex(id); h.computeVertexNormals(); g.add(khoi(h, vl('#d7ec9a', { side: T.DoubleSide }))); }
  // Vành ấm có gờ, bóng ướt
  const vanh = vanVe(1024, 32, (x, w, h) => { for (let i = 0; i < 64; i++) { x.fillStyle = i % 2 ? '#b3202f' : '#e8683c'; x.fillRect(i * 16, 0, 16, h); } }); const vG = new T.TorusGeometry(1.26, 0.23, 18, 180); { const p = vG.attributes.position, n = vG.attributes.normal; for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getY(i), p.getX(i)), s = Math.sin(a * 64) * 0.022; p.setXYZ(i, p.getX(i) + n.getX(i) * s, p.getY(i) + n.getY(i) * s, p.getZ(i) + n.getZ(i) * s); } }
  const mVanh = new T.MeshPhysicalMaterial({ map: vanh, roughness: 0.08, clearcoat: 1, clearcoatRoughness: 0.05 }), v = khoi(vG, mVanh, 0, 2.06, 0); v.rotation.x = Math.PI / 2 - 0.0; g.add(v);
  // Nắp
  const nap = new T.Group(); nap.position.set(-Math.sin(GOC) * 1.25, 2.2, -Math.cos(GOC) * 1.25); nap.rotation.y = GOC; g.add(nap); const mNap = new T.MeshPhysicalMaterial({ map: vanLa('#c9603c', '#e8a95c', '#ffe0a0', 6), emissive: '#7a2d14', emissiveIntensity: 0.35, side: T.DoubleSide, roughness: 0.35, clearcoat: 0.5 });
  const pN = khoi(phien(3.0, 2.7, { dang: u => Math.pow(Math.sin(Math.PI * Math.pow(u, 0.72)), 0.55), cong: 0.45, gap: -0.12, nu: 20, nv: 12 }), mNap); pN.rotation.order = 'YXZ'; pN.rotation.set(1.02, 0, 0); nap.add(pN); nap.add(khoi(ong([V(0, -0.45, 0.05), V(0, -0.1, -0.08), V(0, 0.15, 0.08)], 0.16, 0.1, 14, 10), bong('#a8432f')));
  const giotMat = ban(new T.SphereGeometry(0.06, 12, 9), bong('#ffe08a', { emissive: '#ffb400', emissiveIntensity: 0.4 }), 18, (i, o) => { const u = 0.5 + r() * 1.8, s = (r() - 0.5) * 1.5; o.position.set(s, u * Math.cos(1.02) + 0.02, u * Math.sin(1.02)); o.position.y -= 0.02 + u * u * 0.045; }); nap.add(giotMat);
  // Lá thật, tua cuốn, cây phía sau
  const mLa = new T.MeshStandardMaterial({ map: vanLa('#2f7a34', '#66ad4b', '#cfe59c'), side: T.DoubleSide, roughness: 0.45 }), la = khoi(phien(5.4, 1.75, { cong: 0.35 }), mLa, -6.2, 1.2, -2.4); la.rotation.set(0.5, 0.4, -1.15); g.add(la); la.updateMatrixWorld();
  const dl = la.localToWorld(V(0, 5.28, -0.9)); g.add(khoi(ong([dl, dl.clone().add(V(0.7, -0.4, 0.3)), V(-1.7, -2.6, 0.2), V(-1.1, -4.2, 0.1), V(0.1, -4.25, 0), V(0, -3.25, 0)], 0.085, 0.24, 60, 12), bong('#8aa84a')));
  for (const [x, y, z, a, b, s] of [[-6.2, 1.2, -2.4, 1.6, 2.3, 0.8], [-6.2, 1.2, -2.4, 0.4, -0.4, 0.75]]) { const k = khoi(phien(5, 1.6, { cong: 0.6 }), mLa, x, y, z); k.scale.setScalar(s); k.rotation.set(0.4, a, b); g.add(k); }
  g.add(khoi(ong([V(-6.4, -6, -2.6), V(-6.1, -2, -2.5), V(-6.25, 1.4, -2.4), V(-6, 3.4, -2.6)], 0.2, 0.1, 30, 10), bong('#6b8c3c')));
  // Dịch trong đáy ấm và các tuyến
  const Y = -1.25, dD = []; for (let i = 0; i <= 24; i++) { const y = tron(-3.18, Y, i / 24); dD.push(new T.Vector2(bk(y) * 0.9, y)); } dD.push(new T.Vector2(0.001, Y)); const mDich = new T.MeshPhysicalMaterial({ color: '#f1c65a', transparent: true, opacity: 0.5, roughness: 0.04, clearcoat: 1, emissive: '#c98a1a', emissiveIntensity: 0.22, depthWrite: false }), dich = khoi(new T.LatheGeometry(dD, 64), mDich, 0, 0, 0, false); g.add(dich);
  g.add(ban(new T.SphereGeometry(0.05, 10, 8), bong('#c4482f', { emissive: '#8a1a10', emissiveIntensity: 0.3 }), 170, (i, o) => { const a = GOC + KH / 2 + 0.05 + r() * (TAU - KH - 0.1), y = -2.95 + r() * 2.6, R = bk(y) * 0.915; o.position.set(Math.sin(a) * R, y, Math.cos(a) * R); }));
  const bot = Array.from({ length: 16 }, () => [r() - 0.5, r(), r() - 0.5, 0.4 + r()]), kBot = ban(new T.SphereGeometry(0.05, 10, 8), bong('#fff3c8', { transparent: true, opacity: 0.7 }), 16, () => {}, false); g.add(kBot);
  // Bụi nước lấp lánh: chất dinh dưỡng được hút vào vách
  const mDuong = bong('#9dff7a', { emissive: '#5ee03a', emissiveIntensity: 0.9 }), hD = Array.from({ length: 30 }, () => [GOC + KH / 2 + 0.2 + r() * (TAU - KH - 0.4), -2.9 + r() * 1.5, r()]), kD = ban(new T.SphereGeometry(0.045, 8, 6), mDuong, 30, () => {}, false); g.add(kD);
  // Kiến
  const kien = new T.Group(); g.add(kien); const den = bong('#4a1f14', { roughness: 0.25 }); for (const [x, s, sx] of [[0.42, 0.17, 1], [0, 0.13, 1.4], [-0.45, 0.24, 1.35]]) { const m = khoi(new T.SphereGeometry(s, 18, 14), den, x, 0.16, 0); m.scale.x = sx; kien.add(m); }
  const chan = []; for (let i = 0; i < 3; i++) for (const b of [-1, 1]) { const m = khoi(ong([V(0, 0, 0), V((i - 1) * 0.12, 0.13, b * 0.2), V((i - 1) * 0.22, -0.16, b * 0.38)], 0.022, 0.014, 10, 6), den, (i - 1) * 0.12, 0.13, 0); kien.add(m); chan.push([m, i, b]); } for (const b of [-1, 1]) { kien.add(khoi(ong([V(0.52, 0.25, b * 0.06), V(0.7, 0.42, b * 0.15), V(0.86, 0.36, b * 0.18)], 0.016, 0.014, 10, 6), den)); kien.add(khoi(new T.SphereGeometry(0.045, 10, 8), bong('#fff'), 0.52, 0.22, b * 0.1)); } kien.scale.setScalar(1.25);
  const kien2 = [0, 1].map(i => { const k = kien.clone(); k.scale.setScalar(0.8); g.add(k); return k; });
  // Mưa
  const hm = Array.from({ length: 150 }, () => [(r() - 0.5) * 11, r(), (r() - 0.5) * 7]), kM = ban(new T.CapsuleGeometry(0.018, 0.32, 3, 6), new T.MeshBasicMaterial({ color: '#cfeeff', transparent: true, opacity: 0.75 }), 150, () => {}, false); g.add(kM);
  let k = -1; const A0 = GOC + KH / 2 + 0.55, vt = V();
  const Lat = (a, R, y) => vt.set(Math.sin(a) * R, y, Math.cos(a) * R);
  return {
    goc: { nhin: [0, 0.35, 0], huong: [0.42, 0.3, 1], r: 4.5 }, gioiHan: Math.PI * 0.7,
    diem: { 'la-that': { o: V(-3.7, 2.6, -1.4), r: 4 }, tua: { o: [-1.55, -3.2, 0.25], r: 2.6 }, nap: { o: [0.1, 3.5, 0.6], r: 2.6 }, vanh: { o: [Math.sin(1.35) * 1.45, 2.15, Math.cos(1.35) * 1.45], r: 2 }, sap: { o: [Math.sin(GOC - 0.95) * 0.95, 1.1, Math.cos(GOC - 0.95) * 0.95], r: 2.1 }, dich: { o: [0.25, -1.7, 1.1], r: 2.3 }, tuyen: { o: [Math.sin(GOC - 0.95) * 1.2, -0.75, Math.cos(GOC - 0.95) * 1.2], r: 1.9 } },
    lam: { kien() { k = 0; } }, tin: s => (s.mua > 0.5 ? 'mua' : null),
    capNhat(t, dt, s) {
      if (k >= 0) { k += dt; if (k > 13) k = -1; } const q = k < 0 ? -1 : k;
      kBot.datLai((i, o) => { const b = bot[i], f = (b[1] + t * 0.12 * b[3]) % 1; o.position.set(b[0] * 1.5, tron(-2.9, Y, f), b[2] * 1.5); o.scale.setScalar(b[3] * (q > 5 ? 1.5 : 0.8)); });
      const an = q > 6 ? buoc(6, 7.5, q) * (1 - buoc(11.5, 13, q)) : 0; kD.visible = an > 0; if (an) kD.datLai((i, o) => { const [a, y, f0] = hD[i], f = (f0 + t * 0.5) % 1, R = bk(y) * tron(0.2, 0.96, f); o.position.set(Math.sin(a) * R, y, Math.cos(a) * R); o.scale.setScalar(an * (0.5 + f)); });
      // Kiến: đi trên vành, trượt, rơi, chìm
      kien.visible = q >= 0 && q < 11.5; let song = 0;
      if (kien.visible) {
        const di = kep(q / 3.2), a = tron(A0 + 2.4, A0 + 0.35, di), truot = buoc(3.2, 3.7, q), roi = kep((q - 3.7) / 0.55), chim = buoc(4.6, 9, q);
        const R = tron(1.27, 0.8, truot), y = q < 3.7 ? tron(2.3, 1.9, truot) : tron(1.9, Y, roi * roi) - chim * 1.35; kien.position.copy(Lat(a, q < 3.7 ? R : tron(0.8, 0.45, roi), y));
        kien.rotation.set(0, a - Math.PI, 0); if (q > 3.2) kien.rotation.z = -truot * 0.9 - roi * 2.2 + Math.sin(q * 9) * 0.25 * (1 - chim); song = q < 3.2 ? 14 : q < 7 ? 30 : 0; kien.scale.setScalar(1.25 * (1 - buoc(9, 11.5, q) * 0.7));
      }
      chan.forEach(([m, i, b]) => { m.rotation.y = Math.sin(t * song + i * 2 + (b > 0 ? 0 : Math.PI)) * 0.4; });
      kien2.forEach((m, i) => { const a = A0 + 1.5 + i * 1.3 + Math.sin(t * 0.4 + i * 2) * 0.5; m.position.copy(Lat(a, bk(-0.8 - i * 1.0) + 0.02, -0.8 - i + Math.sin(t * 0.3 + i) * 0.4)); m.rotation.set(0, a, 0); m.rotateX(Math.PI / 2); m.rotateY(Math.PI / 2 + Math.cos(t * 0.4 + i * 2)); });
      const son = q > 4.2 ? Math.exp(-(q - 4.2) * 1.4) : 0; dich.scale.y = 1; dich.position.y = Math.sin(t * 14) * 0.05 * son;
      kM.visible = s.mua > 0.05; if (kM.visible) kM.datLai((i, o) => { const [x, f0, z] = hm[i], f = (f0 + t * 1.5) % 1; let y = tron(6.5, -5.5, f); if (Math.hypot(x, z) < 1.75 && y < 3.3) y = -99; o.position.set(x, y, z); o.scale.setScalar(s.mua); });
      nap.rotation.x = Math.sin(t * 0.8) * 0.012 - (s.mua > 0.5 ? Math.abs(Math.sin(t * 9)) * 0.012 : 0);
    },
  };
}

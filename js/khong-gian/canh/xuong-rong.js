// Cây xương rồng cột xẻ một góc: thân phồng khi no nước, xẹp khi hạn; ban đêm mới mở khí khổng
import { T, V, vl, bong, ong, khoi, ban, phien, Dong, cong, quang, vanNhieu, tron, buoc, kep, TAU } from '../do-nghe.js';
export default function ({ canh, ngau, bongRong, nang, troi, dem }) {
  bongRong(11); const r = ngau(71), g = new T.Group(); canh.add(g); g.position.y = -3;
  const N = 13, CAO = 7, GOC = 0.42, KH = 1.55, C1 = GOC - KH / 2, C2 = GOC + KH / 2; let no = 1;
  const dang = u => (u > 0.8 ? Math.sqrt(Math.max(0, 1 - Math.pow((u - 0.8) / 0.2, 2.3))) : tron(0.86, 1, buoc(0, 0.25, u)));
  const bk = (a, u) => { const R = tron(1.42, 1.95, no), s = tron(0.2, 0.085, no), c = Math.cos(a * N); return R * dang(u) * (1 + s * (c > 0 ? Math.pow(c, 1.4) : -Math.pow(-c, 0.8)) - s * 0.5); };
  const cao = () => tron(6.7, CAO, no);
  // Thân: lưới tham số, tính lại khi lượng nước đổi
  const nu = 60, na = 200, luoi = (n, m) => { const h = new T.BufferGeometry(), id = []; h.setAttribute('position', new T.BufferAttribute(new Float32Array((n + 1) * (m + 1) * 3), 3)); for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = i * (m + 1) + j; id.push(a, a + 1, a + m + 1, a + 1, a + m + 2, a + m + 1); } h.setIndex(id); return h; };
  const than = khoi(luoi(nu, na), bong('#4f9a56', { roughness: 0.42, side: T.DoubleSide, clearcoat: 0.35 })); g.add(than);
  // Mặt xẻ: các dải từ ngoài vào: vỏ xanh, mô chứa nước, vòng mạch dẫn, lõi
  const LOP = [[1, 0.975, '#2f7a3a'], [0.975, 0.86, '#6fbf4e'], [0.86, 0.36, '#d8f0c0'], [0.36, 0.25, '#c9925a'], [0.25, 0, '#eef6d2']];
  const mNuocMo = new T.MeshPhysicalMaterial({ color: '#d3efc4', roughness: 0.12, clearcoat: 1, side: T.DoubleSide, emissive: '#5fb6c9', emissiveIntensity: 0.12 });
  const mat = [C1, C2].flatMap(a => LOP.map(([k1, k2, m], i) => { const x = khoi(luoi(nu, 1), i === 2 ? mNuocMo : bong(m, { side: T.DoubleSide, roughness: 0.5 })); g.add(x); return { x, a, k1, k2 }; }));
  // Túi nước trong mô mềm
  const tui = []; for (const a of [C1, C2]) for (let i = 0; i < 120; i++) tui.push([a, 0.4 + r() * 0.42, 0.04 + r() * 0.86, 0.5 + r() * 0.7, a === C1 ? 1 : -1]);
  const giot = ban(new T.SphereGeometry(0.14, 12, 9), new T.MeshPhysicalMaterial({ color: '#a8e2f2', roughness: 0.05, clearcoat: 1, transparent: true, opacity: 0.75 }), tui.length, () => {}, false); g.add(giot);
  const mach = [0, 1, 2, 3, 4, 5].map(i => { const a = GOC + (i - 2.5) * 0.24, m = khoi(new T.CylinderGeometry(0.06, 0.07, 1, 10), bong('#c98a4e')); m.goc = a; g.add(m); return m; });
  // Núm gai trên sống lưng của khía
  const num = []; for (let i = 0; i < N; i++) { const a = i / N * TAU; let d = a - GOC; d = Math.atan2(Math.sin(d), Math.cos(d)); if (Math.abs(d) < KH / 2 + 0.06) continue; for (let k = 0; k < 13; k++) num.push([a, 0.06 + k * 0.071 + (i % 2) * 0.035]); }
  const dem2 = ban(new T.SphereGeometry(0.1, 10, 7), vl('#f7efdc', { roughness: 1 }), num.length, () => {}); g.add(dem2);
  const gai = []; num.forEach((q, i) => { gai.push([i, 0, 0, 1.25]); for (let k = 0; k < 8; k++) gai.push([i, k / 8 * TAU + r() * 0.3, 1.05 + r() * 0.2, 0.62 + r() * 0.35]); });
  const hGai = new T.ConeGeometry(0.02, 0.75, 6); hGai.translate(0, 0.37, 0); const mGai = bong('#ffe9bd', { roughness: 0.3 }), kGai = ban(hGai, mGai, gai.length, () => {}); g.add(kGai);
  // Hoa trên đỉnh
  const hoa = new T.Group(); g.add(hoa); const mHoa = bong('#ff7fae', { side: T.DoubleSide, emissive: '#d13a78', emissiveIntensity: 0.12 }); for (let l = 0; l < 3; l++) for (let i = 0; i < 11; i++) { const k = new T.Group(); k.rotation.y = (i + l * 0.33) / 11 * TAU; const m = khoi(phien(0.95 - l * 0.12, 0.3, { cong: 0.5 }), mHoa); m.rotation.x = 1.05 - l * 0.33; m.position.z = 0.08; k.add(m); hoa.add(k); }
  hoa.add(khoi(new T.SphereGeometry(0.16, 16, 12), vl('#ffd84f', { roughness: 0.9 }), 0, 0.2, 0));
  // Cát xẻ cùng góc, rễ lan rộng và nông
  const vanCat = vanNhieu('#e6c28a', ['#d3a869', '#f3d9a8', '#c4975b'], [6, 6], 1800), mCat = vl('#fff', { map: vanCat, roughness: 1 }), RC = 6.4, DAY = 2;
  const hinh = new T.Shape(); hinh.moveTo(0, 0); for (let i = 0; i <= 60; i++) { const a = C2 + (TAU - KH) * i / 60; hinh.lineTo(Math.sin(a) * RC, -Math.cos(a) * RC); } hinh.lineTo(0, 0);
  const hCat = new T.ExtrudeGeometry(hinh, { depth: DAY, bevelEnabled: false }); hCat.rotateX(-Math.PI / 2); { const u = hCat.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) / 6, u.getY(i) / 6); } g.add(khoi(hCat, [mCat, vl('#c99f63', { map: vanCat, roughness: 1 })], 0, -DAY, 0));
  const day = khoi(new T.CylinderGeometry(RC, RC, 0.25, 72), vl('#a87c48', { roughness: 1 }), 0, -DAY - 0.12, 0); g.add(day);
  for (let i = 0; i < 9; i++) { const a = r() * TAU, d = 3.4 + r() * 2.4; if (Math.abs(Math.atan2(Math.sin(a - GOC), Math.cos(a - GOC))) > 1.0) { const s = 0.15 + r() * 0.35, k = khoi(new T.IcosahedronGeometry(s, 1), vl('#b89469', { flatShading: true }), Math.sin(a) * d, s * 0.4, Math.cos(a) * d); k.scale.y = 0.65; g.add(k); } }
  const mRe = bong('#d9b07a', { roughness: 0.7 }), duongRe = [];
  for (let i = 0; i < 13; i++) { const a = C1 + 0.06 + (KH - 0.12) * i / 12, L = 3.6 + r() * 2, y = -0.3 - r() * 0.35, d = (k, yy, l = 0) => V(Math.sin(a + l) * k, yy, Math.cos(a + l) * k); const p = [d(0.2, 0.05), d(1.1, -0.18), d(2.2, y, 0.05), d(L * 0.75, y - 0.12, -0.04), d(L, y + 0.02, 0.05)]; duongRe.push(p); g.add(khoi(ong(p, 0.13, 0.025, 34, 9), mRe)); for (let k = 0; k < 4; k++) { const b = d(1.6 + k * 0.8, y - 0.04); g.add(khoi(ong([b, b.clone().add(V((r() - 0.5) * 0.5, -0.22, (r() - 0.5) * 0.5)), b.clone().add(V((r() - 0.5) * 0.9, -0.42 - r() * 0.3, (r() - 0.5) * 0.9))], 0.035, 0.01, 10, 5), mRe)); } }
  // Nước theo rễ vào thân, khí các-bô-níc vào ban đêm
  const nuoc = new Dong('h2o', duongRe.map(p => cong(...[...p].reverse(), V(Math.sin(GOC) * 0.4, 1, Math.cos(GOC) * 0.4), V(Math.sin(GOC) * 0.45, 5, Math.cos(GOC) * 0.45))), 40, { co: 0.24, toc: 0.1, rung: 0.05 });
  const vao = Array.from({ length: 16 }, (_, i) => { const a = GOC + (i % 2 ? 1 : -1) * (KH / 2 + 0.12 + r() * 0.9), y = 0.8 + r() * 5, d = k => V(Math.sin(a) * k, y, Math.cos(a) * k); return cong(d(5).add(V(0, 0.6, 0)), d(3), d(1.9), d(1.5)); });
  const co2 = new Dong('co2', vao, 26, { co: 0.27, toc: 0.14 }); g.add(nuoc.k, co2.k);
  const mt = quang('#fff0b0', 5, 0.9); mt.position.set(-5.5, 9, -5); g.add(mt); const trang = khoi(new T.SphereGeometry(0.6, 24, 18), new T.MeshBasicMaterial({ color: '#fdf6d8' }), -4.6, 8.4, -5, false); g.add(trang);
  let cu = -1;
  function dungLai() {
    if (Math.abs(no - cu) < 0.004) return; cu = no; const H = cao(), p = than.geometry.attributes.position;
    for (let i = 0; i <= nu; i++) for (let j = 0; j <= na; j++) { const u = i / nu, a = C2 + (TAU - KH) * j / na, q = bk(a, u); p.setXYZ(i * (na + 1) + j, Math.sin(a) * q, u * H, Math.cos(a) * q); }
    p.needsUpdate = true; than.geometry.computeVertexNormals();
    mat.forEach(({ x, a, k1, k2 }) => { const v = x.geometry.attributes.position; for (let i = 0; i <= nu; i++) { const u = i / nu, R = bk(a, u); [k1, k2].forEach((k, j) => v.setXYZ(i * 2 + j, Math.sin(a) * R * k, u * H * (k < 1 && u > 0.97 ? 0.995 : 1), Math.cos(a) * R * k)); } v.needsUpdate = true; x.geometry.computeVertexNormals(); });
    giot.datLai((i, o) => { const [a, k, u, s, b] = tui[i], R = bk(a, u) * k; o.position.set(Math.sin(a + b * 0.0) * R, u * H * 0.95, Math.cos(a) * R); o.scale.set(s * tron(0.35, 1.05, no), s * tron(0.4, 1.1, no), s * tron(0.35, 1.05, no) * 0.8); });
    mach.forEach(m => { const h = H * 0.9; m.scale.y = h; m.position.set(Math.sin(m.goc) * bk(C1, 0.4) * 0.3, h / 2, Math.cos(m.goc) * bk(C1, 0.4) * 0.3); });
    const cho = num.map(([a, u]) => { const e = 0.01, q = bk(a, u), dy = (bk(a, Math.min(1, u + e)) - bk(a, u - e)) / (2 * e * H), n = V(Math.sin(a), -dy, Math.cos(a)).normalize(); return { p: V(Math.sin(a) * q, u * H, Math.cos(a) * q), n }; });
    dem2.datLai((i, o) => { o.position.copy(cho[i].p); o.scale.setScalar(tron(0.8, 1, dang(num[i][1]))); });
    const q0 = new T.Quaternion(), len = V(0, 1, 0), t1 = V(), t2 = V(), h = V();
    kGai.datLai((i, o) => { const [m, a, ng, l] = gai[i], c = cho[m]; t1.set(c.n.z, 0, -c.n.x).normalize(); t2.crossVectors(c.n, t1); h.copy(c.n).multiplyScalar(Math.cos(ng)).addScaledVector(t1, Math.sin(ng) * Math.cos(a)).addScaledVector(t2, Math.sin(ng) * Math.sin(a)); o.position.copy(c.p); q0.setFromUnitVectors(len, h); o.quaternion.copy(q0); o.scale.set(1, l, 1); });
    hoa.position.y = H - 0.05; mNuocMo.emissiveIntensity = tron(0.0, 0.2, no); mNuocMo.color.set('#d9d6a4').lerp(new T.Color('#c9eec6'), no);
  }
  no = 1; dungLai();
  const o = (a, u, k = 1) => () => V(Math.sin(a) * bk(a, u) * k, u * cao() - 3, Math.cos(a) * bk(a, u) * k), kh = Math.round((GOC + KH / 2 + 0.35) / TAU * N) / N * TAU, kh2 = Math.round((GOC - KH / 2 - 0.4) / TAU * N) / N * TAU;
  return {
    goc: { nhin: [0, -0.35, 0], huong: [0.4, 0.25, 1], r: 5.7 }, gioiHan: Math.PI * 0.6,
    diem: { gai: { o: o(kh, 0.63, 1.25), r: 1.8 }, num: { o: o(kh2, 0.485), r: 1.6 }, khia: { o: o(kh2 - TAU / N / 2, 0.75), r: 2.3 }, 'vo-xanh': { o: o(C2, 0.35, 0.93), r: 1.9 }, 'bung-nuoc': { o: o(C1, 0.55, 0.6), r: 2.3 }, loi: { o: o(GOC, 0.24, 0.34), r: 1.9 }, re: { o: V(Math.sin(GOC) * 3.1, -3.35, Math.cos(GOC) * 3.1), r: 2.9 } },
    tin: s => (s.nuoc < 0.4 ? (s.dem > 0.5 ? 'han-dem' : 'han') : s.dem > 0.5 ? 'dem' : 'ngay'),
    capNhat(t, dt, s, m) {
      no = kep(s.nuoc); dungLai(); const d = s.dem; co2.luong = d * tron(0.35, 1, no); nuoc.luong = m.nuoc > s.nuoc + 0.01 ? 1 : tron(0.04, 0.45, no); co2.capNhat(t, dt); nuoc.capNhat(t, dt);
      dem(d * 0.94); nang.intensity = tron(2.7, 0.55, d); nang.color.set('#fff0cf').lerp(new T.Color('#9db8ff'), d); troi.intensity = tron(0.8, 0.45, d); mt.material.opacity = 0.9 * (1 - d); trang.visible = d > 0.4;
    },
  };
}

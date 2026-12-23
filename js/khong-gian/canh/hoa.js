// Hoa bưởi thành quả bưởi: nụ, nở, ong đến, ống phấn mọc, cánh rụng, bầu lớn thành quả
import { T, V, vl, bong, mang, ong, khoi, ban, phien, vanLa, vanVe, vanNhieu, cong, tron, buoc, ngau as ng, TAU } from '../do-nghe.js';
export function dungOng() {
  const o = new T.Group(), vang = bong('#f3b02e', { roughness: 0.7 }), den = bong('#3a2817'), canhO = new T.MeshPhysicalMaterial({ color: '#f4fbff', transparent: true, opacity: 0.55, roughness: 0.1, side: T.DoubleSide, depthWrite: false });
  const cau = (r, m, x, y, z, sx = 1, sy = 1, sz = 1) => { const k = khoi(new T.SphereGeometry(r, 20, 14), m, x, y, z); k.scale.set(sx, sy, sz); o.add(k); return k; };
  cau(0.3, vang, 0, 0, 0, 1.05, 1, 1); for (let i = 0; i < 5; i++) cau(0.33 - i * 0.035 - (i === 0 ? 0.03 : 0), i % 2 ? den : vang, -0.3 - i * 0.14, -0.03 - i * 0.03, 0, 0.55, 1, 1);
  cau(0.21, den, 0.36, 0.0, 0); for (const b of [-1, 1]) { cau(0.085, bong('#0d0a08', { roughness: 0.1 }), 0.45, 0.04, b * 0.15); o.add(khoi(ong([V(0.45, 0.14, b * 0.07), V(0.62, 0.28, b * 0.13), V(0.72, 0.22, b * 0.16)], 0.018, 0.022, 10, 6), den)); }
  const canh = [-1, 1].map(b => { const k = new T.Group(); k.position.set(0.02, 0.26, b * 0.12); const m = khoi(phien(1.0, 0.42, { cong: 0.1, gap: 0 }), canhO, 0, 0, 0, false); m.rotation.set(b * 1.2, 0, 0.7); k.add(m); o.add(k); return k; });
  for (let i = 0; i < 3; i++) for (const b of [-1, 1]) o.add(khoi(ong([V(0.12 - i * 0.14, -0.22, b * 0.12), V(0.14 - i * 0.18, -0.38, b * 0.26), V(0.1 - i * 0.22, -0.54, b * 0.24)], 0.024, 0.016, 8, 6), den));
  const tui = [-1, 1].map(b => cau(0.09, bong('#ffd84a', { emissive: '#c98a00', emissiveIntensity: 0.3 }), -0.2, -0.44, b * 0.26));
  o.dap = t => canh.forEach((k, i) => { k.rotation.x = (i ? 1 : -1) * (0.35 + Math.sin(t * 60) * 0.5); }); o.tui = tui; return o;
}
// Lá bưởi: phiến lớn và một phiến nhỏ hình tim ở cuống
export function laBuoi(dai = 3) { const g = new T.Group(), m = new T.MeshStandardMaterial({ map: vanLa('#1f6a35', '#3f9440', '#a9d27c'), side: T.DoubleSide, roughness: 0.42 }); const a = khoi(phien(dai, dai * 0.46, { cong: 0.5 }), m); a.position.set(0, dai * 0.26, -0.02); const b = khoi(phien(dai * 0.28, dai * 0.2, { dang: u => Math.sin(Math.PI * Math.pow(u, 1.7) * 0.93), cong: 0.05 }), m); g.add(a, b); return g; }
export default function ({ canh, ngau, bongRong }) {
  bongRong(8); const r = ngau(61), g = new T.Group(); canh.add(g); const cay = new T.Group(); g.add(cay);
  const mXanh = bong('#5e9b46', { roughness: 0.6 });
  // Cành và lá
  cay.add(khoi(ong([V(-0.9, -6.6, -0.6), V(-0.35, -4, -0.2), V(0, -1.8, 0), V(0, -0.4, 0)], 0.3, 0.2, 30, 14), mXanh));
  [[-0.2, -3.0, -0.1, 1.15, 0.5], [0, -2.2, 0, -1.2, -0.5], [-0.5, -4.6, -0.3, -1.0, 2.5]].forEach(([x, y, z, nghieng, quay]) => { const l = laBuoi(3.1), k = new T.Group(); k.position.set(x, y, z); k.rotation.y = quay; l.rotation.z = nghieng; k.add(l); cay.add(k); });
  // Đài
  const dai = new T.Group(); cay.add(dai); for (let i = 0; i < 5; i++) { const k = new T.Group(); k.rotation.y = i / 5 * TAU + 0.6; const m = khoi(phien(0.75, 0.62, { cong: -0.6, gap: 0 }), bong('#7bb558', { side: T.DoubleSide }), 0, -0.42, 0.24); m.rotation.x = 0.75; k.add(m); dai.add(k); }
  // Cánh hoa trắng dày
  const mCanh = new T.MeshPhysicalMaterial({ color: '#fffdf4', side: T.DoubleSide, roughness: 0.45, sheen: 0.6, sheenColor: new T.Color('#fff'), emissive: '#fff4dc', emissiveIntensity: 0.12 });
  const hCanh = phien(3, 1.5, { dang: u => Math.pow(Math.sin(Math.PI * Math.pow(u, 0.72)), 0.75), cong: -0.55, gap: -0.12, nu: 20, nv: 10 });
  const canhHoa = Array.from({ length: 5 }, (_, i) => { const k = new T.Group(), m = khoi(hCanh, mCanh); k.rotation.y = i / 5 * TAU; m.position.set(0, -0.32, 0.36); k.add(m); cay.add(k); return { k, m, i, rung: 0.56 + i * 0.022 }; });
  // Nhị
  const nhi = new T.Group(); cay.add(nhi); const mChi = bong('#fbf7e6'), mBao = bong('#f5b92c', { roughness: 0.75, emissive: '#b97800', emissiveIntensity: 0.15 }), N = 22;
  const dinh = []; for (let i = 0; i < N; i++) { const a = (i + 0.5) / N * TAU, c = 1.7 + (i % 3) * 0.13, d = V(Math.sin(a), 0, Math.cos(a)), p = d.clone().multiplyScalar(0.98 + (i % 2) * 0.16).setY(c); dinh.push([p, a]); nhi.add(khoi(ong([d.clone().multiplyScalar(0.72).setY(-0.3), d.clone().multiplyScalar(0.78).setY(0.7), p], 0.062, 0.035, 12, 7), mChi)); }
  const bao = ban(new T.CapsuleGeometry(0.1, 0.32, 4, 10), mBao, N, (i, o) => { const [p, a] = dinh[i]; o.position.copy(p); o.position.y += 0.16; o.rotation.set(0.25, a, 0, 'YXZ'); }); nhi.add(bao);
  // Bầu, về sau là quả: khuyết một góc để thấy bên trong
  const qua = new T.Group(); cay.add(qua); const GOC = 0.45, KH = 1.5, qv = new T.SphereGeometry(1, 56, 36, 0, TAU - KH); qv.rotateY(GOC + KH / 2 + Math.PI / 2);
  const vo = khoi(qv, vl('#fff', { roughness: 0.5, bumpMap: vanNhieu('#888', ['#555', '#aaa'], [5, 4], 2500), bumpScale: 0.8 })); qua.add(vo);
  const thit = vanVe(512, 512, (x, w) => { x.fillStyle = '#fbe3a6'; x.fillRect(0, 0, w, w); const q = ng(4); for (let i = 0; i < 900; i++) { const a = q() * TAU, d = 40 + q() * 200; x.save(); x.translate(256 + Math.cos(a) * d, 256 + Math.sin(a) * d); x.rotate(a); x.fillStyle = ['#ffd27e', '#fff0c4', '#f7bf67', '#ffe0a0'][i % 4]; x.globalAlpha = 0.6; x.beginPath(); x.ellipse(0, 0, 22, 6, 0, 0, TAU); x.fill(); x.restore(); } });
  const mVoTrong = vl('#fff', { side: T.DoubleSide }), mCui = vl('#fffbe9', { emissive: '#fff3cf', emissiveIntensity: 0.16, side: T.DoubleSide, roughness: 0.9 }), mThit = bong('#fff', { emissive: '#e0a040', emissiveIntensity: 0.14, map: thit, side: T.DoubleSide, roughness: 0.25 }), mTruc = vl('#fdf6d8', { side: T.DoubleSide });
  const mat = [-1, 1].map(b => { const k = new T.Group(); k.rotation.y = GOC + b * KH / 2 - Math.PI / 2; qua.add(k); const la = (m, z) => { const d = khoi(new T.CircleGeometry(1, 48, -Math.PI / 2, Math.PI), m); d.position.z = b * z; k.add(d); return d; }; const c = la(mCui, 0.006), t = la(mThit, 0.012), v2 = la(mVoTrong, 0), tr = khoi(new T.PlaneGeometry(0.09, 1), mTruc, 0.045, 0, b * 0.018); k.add(tr); return { k, c, t, v2, tr, b }; });
  const mNoan = bong('#f7f1cf', { emissive: '#fff', emissiveIntensity: 0.06 }), noan = []; mat.forEach(({ k, b }) => { for (let i = 0; i < 4; i++) { const n = khoi(new T.SphereGeometry(0.09, 16, 12), mNoan, 0.2, (i - 1.5) * 0.25, b * 0.03); n.scale.set(1.5, 0.85, 0.7); k.add(n); noan.push(n); } });
  // Vòi và đầu nhụy
  const nhuy = new T.Group(); cay.add(nhuy); const mVoi = mang('#d9eda0', { nen: 0.5, vien: 0.95 });
  nhuy.add(khoi(new T.CylinderGeometry(0.17, 0.21, 1.7, 20, 1, true), mVoi, 0, 1.35, 0, false)); const dn = khoi(new T.SphereGeometry(0.42, 28, 18), bong('#e8d75a', { roughness: 0.2 }), 0, 2.28, 0); dn.scale.y = 0.62; nhuy.add(dn);
  // Hạt phấn trên đầu nhụy và ống phấn
  const mPhan = bong('#ffcf33', { emissive: '#e09a00', emissiveIntensity: 0.5 }), hatP = []; for (let i = 0; i < 14; i++) { const a = i * 2.4, k = 0.08 + Math.sqrt(i / 14) * 0.3; hatP.push([Math.sin(a) * k, 2.5 - k * k * 0.55, Math.cos(a) * k]); }
  const phan = ban(new T.SphereGeometry(0.062, 10, 8), mPhan, 14, () => {}); nhuy.add(phan);
  const mOng = bong('#ff9d2e', { emissive: '#ff8a00', emissiveIntensity: 0.9 }), ongP = mat.flatMap(({ k, b }, j) => [0, 1].map(i => { const f = V(0.2, (i ? 0.5 : -0.5) * 0.25 * 0.62, b * 0.05).applyAxisAngle(V(0, 1, 0), k.rotation.y), h = hatP[j * 2 + i]; const m = khoi(ong([V(...h), V(h[0] * 0.3, 1.9, h[2] * 0.3 + 0.05), V((i - 0.5) * 0.12, 1.2, 0.06), V((i - 0.5) * 0.1, 0.55, 0.1), f], 0.028, 0.028, 80, 6), mOng, 0, 0, 0, false); m.renderOrder = 4; cay.add(m); return m; }));
  // Ong
  const conOng = dungOng(); conOng.scale.setScalar(1.5); g.add(conOng); const bay = cong([9, 5, 4], [4, 4.2, 3.2], [1.5, 2.75, 1.0], [0.7, 2.95, 0.5], [-0.3, 3.05, 0.35], [-3, 4.6, 2], [-9, 7, 2]);
  const roi = ban(new T.SphereGeometry(0.045, 8, 6), mPhan, 26, () => {}, false); g.add(roi); const hr = Array.from({ length: 26 }, () => [r() - 0.5, r(), r() - 0.5]);
  const mau = (a, b, k) => new T.Color(a).lerp(new T.Color(b), k), dc = (o, x) => () => o.localToWorld(x.clone()); let tg = 0; const TRUC = V(Math.sin(GOC), 0, Math.cos(GOC));
  return {
    goc: { nhin: [0, 0.6, 0], huong: [0.45, 0.42, 1], r: 4.1 }, gioiHan: Math.PI * 0.72, ganNhat: 0.3,
    diem: {
      canh: { o: () => canhHoa[1].m.localToWorld(V(0, 2.3, 0.5)), r: 3.4, an: () => tg > 0.56 }, nhi: { o: dc(cay, dinh[2][0].clone().add(V(0, 0.2, 0))), r: 2.2, an: () => tg < 0.15 || tg > 0.66 }, 'dau-nhuy': { o: dc(cay, V(0, 2.4, 0.2)), r: 1.9, an: () => tg < 0.15 || tg > 0.7 }, voi: { o: dc(cay, V(0.1, 1.45, 0.15)), r: 1.9, an: () => tg < 0.15 || tg > 0.7 },
      bau: { o: () => qua.localToWorld(V(Math.sin(GOC - 1) * 1, 0.1, Math.cos(GOC - 1) * 1)), r: 2.5, an: () => tg < 0.15 }, noan: { o: () => noan[6].getWorldPosition(V()), r: 1.8, an: () => tg < 0.15 }, mat: { o: dc(cay, V(0.85, -0.25, 0.3)), r: 2, an: () => tg < 0.15 || tg > 0.6 },
    },
    tin: s => ['nu', 'no', 'ong', 'ong-phan', 'rung', 'qua-non', 'chin'][[0.12, 0.28, 0.42, 0.56, 0.7, 0.9, 2].findIndex(x => s.tg < x)],
    capNhat(t, dt, s) {
      tg = s.tg; const no = buoc(0.06, 0.24, tg), lon = Math.pow(buoc(0.62, 0.98, tg), 1.15), gio = Math.sin(t * 1.1) * 0.02;
      cay.quaternion.setFromAxisAngle(TRUC, buoc(0.68, 0.92, tg) * 2.75 + gio); cay.position.set(0, tron(0, 1.7, buoc(0.68, 0.92, tg)), 0);
      canhHoa.forEach(({ k, m, i, rung }) => { const ro = buoc(rung, rung + 0.1, tg); m.rotation.x = tron(-0.17, 1.12, no) + Math.sin(t * 1.3 + i) * 0.015; m.position.z = tron(0.66, 0.36, no); m.scale.set(tron(1.15, 1, no), tron(0.88, 1, no), 1); k.position.set(Math.sin(k.rotation.y) * ro * 1.4 + Math.sin(ro * 7 + i) * 0.5 * ro, -ro * 7, Math.cos(k.rotation.y) * ro * 1.4); m.rotation.z = ro * 2; k.visible = ro < 0.98; });
      nhi.scale.set(tron(0.5, 1, no), tron(0.72, 1, no), tron(0.5, 1, no)); nhi.visible = tg < 0.72; const heo = buoc(0.58, 0.7, tg); nhi.scale.y *= 1 - heo * 0.5; mChi.color.set(mau('#fbf7e6', '#a98352', heo)); mBao.color.set(mau('#f5b92c', '#7a5426', heo));
      nhuy.scale.setScalar(tron(0.72, 1, no) * (1 - buoc(0.64, 0.74, tg) * 0.999)); nhuy.visible = tg < 0.74;
      const R = tron(tron(0.5, 0.62, no), 2.35, lon); qua.scale.set(R, R * tron(1, 0.98, lon), R); qua.position.y = tron(0.05, 1.9, lon); dai.scale.setScalar(tron(1, 1.35, lon));
      const mv = mau('#7db852', '#d9cf4e', buoc(0.84, 1, tg)); vo.material.color.copy(mv); mVoTrong.color.copy(mv);
      const dc2 = tron(0.93, 0.955, lon), dt2 = tron(0.7, 0.76, lon); mat.forEach(q => { q.c.scale.setScalar(dc2); q.t.scale.setScalar(dt2); q.tr.scale.y = dt2 * 2; }); mThit.color.copy(mau('#cfe79a', '#ffffff', buoc(0.72, 0.95, tg)));
      const thu = buoc(0.5, 0.56, tg); mNoan.color.copy(mau('#f7f1cf', '#e8c98a', lon)); mNoan.emissive.set('#ff9a2e'); mNoan.emissiveIntensity = thu * (1 - lon) * (0.5 + Math.sin(t * 4) * 0.2);
      noan.forEach((n, i) => { const c = tron(1, 0.8, lon) * (1 + thu * 0.15); n.scale.set(1.5 * c, 0.85 * c, 0.7 * c); });
      const oo = Math.max(0, Math.min(1, (tg - 0.24) / 0.2)); conOng.visible = oo > 0 && oo < 1; if (conOng.visible) { const q = oo < 0.35 ? oo / 0.35 * 0.45 : oo < 0.75 ? 0.45 + (oo - 0.35) / 0.4 * 0.22 : 0.67 + (oo - 0.75) / 0.25 * 0.33; bay.getPoint(q, conOng.position); conOng.position.y += Math.sin(t * 5) * 0.06; conOng.rotation.y = Math.PI + 0.35; conOng.rotation.z = Math.sin(t * 3) * 0.06; conOng.dap(t); }
      roi.visible = oo > 0.3 && oo < 0.8; if (roi.visible) roi.datLai((i, o) => { const f = (hr[i][1] + t * 0.5) % 1; o.position.set(conOng.position.x + hr[i][0] * 1.2, conOng.position.y - 0.4 - f * 1.4, conOng.position.z + hr[i][2] * 1.2); o.scale.setScalar(1 - f * 0.6); });
      const dinhP = buoc(0.33, 0.4, tg); phan.datLai((i, o) => { o.position.set(...hatP[i]); o.scale.setScalar(Math.max(1e-3, Math.min(1, dinhP * 14 - i))); });
      const moc = buoc(0.41, 0.54, tg); ongP.forEach((m, i) => { m.visible = moc > 0.01 && tg < 0.66; m.geometry.setDrawRange(0, Math.floor(m.geometry.index.count * Math.min(1, moc * (1 + i * 0.08)) / 36) * 36); });
    },
  };
}

// Vòng đời của ba cây: đậu xanh (vài tháng), dừa (vài chục năm), tre (cả bụi ra hoa rồi tàn)
import { T, V, vl, bong, ong, khoi, ban, phien, vanLa, vanVo, ngau, tron, buoc, kep, TAU } from '../do-nghe.js';
import { beDat, thamCo, tauDua } from '../cay-coi.js';
const GOC = 0.42, KH = 1.6, pha = (a, b, k) => new T.Color(a).lerp(new T.Color(b), k);

function dauXanh() {
  const g = new T.Group(), r = ngau(91), mThan = bong('#79b552', { roughness: 0.6 }), mLa = new T.MeshStandardMaterial({ map: vanLa('#3f9142', '#69b74f', '#b9dc8c'), side: T.DoubleSide, roughness: 0.55 }), mRe = bong('#efe0bd'), S = 0.55, O = V(Math.sin(GOC) * 0.12, 0, Math.cos(GOC) * 0.12);
  // Hạt và lá mầm: lá mầm được đội lên khỏi mặt đất
  const hat = new T.Group(); g.add(hat); const mHat = bong('#5f8f3a', { roughness: 0.3 }), nua = [-1, 1].map(b => { const k = new T.Group(), m = khoi(new T.SphereGeometry(0.3, 24, 18), mHat, b * 0.13, 0.12, 0); m.scale.set(0.55, 1.2, 0.95); k.add(m); hat.add(k); return k; });
  const vo = khoi(new T.SphereGeometry(0.325, 24, 18), bong('#4f7a2c', { roughness: 0.3, transparent: true }), 0, 0.12, 0); vo.scale.set(1.05, 1.22, 1); hat.add(vo);
  // Rễ
  const reC = [V(0, -S, 0).add(O), V(0.05, -1.1, 0.06).add(O), V(-0.05, -1.8, 0.1).add(O), V(0.04, -2.35, 0.08).add(O)], reCh = khoi(ong(reC, 0.075, 0.018, 60, 9), mRe); g.add(reCh);
  const cr = new T.CatmullRomCurve3(reC), reB = Array.from({ length: 22 }, (_, i) => { const u = 0.08 + i / 22 * 0.8, p = cr.getPoint(u), a = GOC + (r() - 0.5) * 2.6, L = (0.5 + r() * 0.8) * (1.15 - u * 0.6), m = khoi(ong([V(), V(Math.sin(a) * L * 0.5, -0.12, Math.cos(a) * L * 0.5), V(Math.sin(a) * L, -0.36, Math.cos(a) * L)], 0.03, 0.008, 12, 6), mRe); m.position.copy(p); m.u = u; g.add(m); return m; });
  // Thân chia đốt, mỗi đốt một lá ba chét
  const than = new T.Group(); than.scale.setScalar(1.14); g.add(than); const DOT = 7, dai = 0.68, dot = [], h3 = phien(0.98, 0.8, { dang: u => Math.sin(Math.PI * Math.pow(u, 0.62)) * (1 - u * 0.15), cong: 0.5 });
  const duoi = khoi(new T.CylinderGeometry(0.075, 0.085, 1, 12), mThan); than.add(duoi); let cha = new T.Group(); than.add(cha); const goc0 = cha;
  for (let i = 0; i < DOT; i++) {
    const k = new T.Group(); cha.add(k); const ongT = khoi(new T.CylinderGeometry(0.052 - i * 0.004, 0.06 - i * 0.004, dai, 10), mThan, 0, dai / 2, 0); k.add(ongT);
    const nut = new T.Group(); nut.position.y = dai; k.add(nut); const la = new T.Group(); la.rotation.y = i * 2.4 + 0.5; nut.add(la);
    if (i === 0) for (const b of [-1, 1]) { const m = khoi(phien(0.95, 0.5, { cong: 0.5 }), mLa); m.rotation.set(0.1, b * Math.PI / 2, 0); m.rotation.order = 'YXZ'; m.rotation.x = 1.05; la.add(m); }
    else { const cu = khoi(ong([V(), V(0, 0.32, 0.4), V(0, 0.45, 0.85)], 0.03, 0.02, 12, 7), mThan); la.add(cu); for (const q of [-1, 0, 1]) { const m = khoi(h3, mLa, 0, 0.45, 0.85); m.rotation.order = 'YXZ'; m.rotation.set(1.25, q * 1.35, 0); la.add(m); } }
    // Hoa vàng rồi thành chùm quả ở các nách lá phía trên
    let hoa = null, qua = null; if (i >= 3 && i < DOT) { hoa = new T.Group(); qua = new T.Group(); const c = new T.Group(); c.rotation.y = i * 2.4 + 2.4; nut.add(c); c.add(hoa, qua); const mH = bong('#ffd63e', { side: T.DoubleSide, emissive: '#e0a000', emissiveIntensity: 0.2 }); c.add(hoa.cuong = khoi(ong([V(), V(0, 0.18, 0.2), V(0, 0.22, 0.45)], 0.02, 0.018, 8, 6), mThan)); for (let q = 0; q < 4; q++) { const b = new T.Group(); b.position.set((q - 1.5) * 0.09, 0.2 + (q % 2) * 0.1, 0.42); for (const [x, y] of [[0, 1], [-0.7, 0.2], [0.7, 0.2]]) { const p = khoi(phien(0.24, 0.24, { cong: 0.8 }), mH); p.rotation.z = -x * 1.2; p.rotation.x = 0.5 * y; b.add(p); } hoa.add(b); const v = khoi(ong([V(), V((q - 1.5) * 0.18, -0.12, 0.2), V((q - 1.5) * 0.32, -0.62, 0.34)], u => 0.052 * (0.75 + 0.25 * Math.sin(u * 40)), 0, 30, 9), bong('#8cc152')); v.position.set((q - 1.5) * 0.06, 0.2, 0.44); qua.add(v); } }
    dot.push({ k, la, hoa, qua, i }); cha = nut;
  }
  const roi = Array.from({ length: 9 }, (_, i) => { const a = GOC + 1.4 + r() * 3.6, d = 0.7 + r() * 1.7, m = khoi(new T.SphereGeometry(0.09, 12, 9), mHat, Math.sin(a) * d, 0.07, Math.cos(a) * d); g.add(m); return m; });
  return { g, ve(t, s) {
    const n = buoc(0.02, 0.14, t), len = buoc(0.09, 0.22, t); hat.position.set(O.x, tron(-S, 0.7, len), O.z); hat.rotation.z = tron(1.3, 0, buoc(0.12, 0.24, t)); hat.scale.setScalar(tron(0.8, 1, n) * (1 - buoc(0.3, 0.42, t) * 0.98)); hat.visible = t < 0.42; const mo = buoc(0.17, 0.27, t); nua.forEach((k, i) => { k.rotation.z = (i ? -1 : 1) * mo * 1.05; }); vo.material.opacity = 1 - buoc(0.1, 0.17, t); vo.visible = t < 0.17;
    reCh.geometry.setDrawRange(0, Math.floor(60 * buoc(0.05, 0.4, t)) * 54); reB.forEach(m => { m.scale.setScalar(Math.max(1e-3, buoc(0.12 + m.u * 0.3, 0.26 + m.u * 0.35, t))); });
    const cao = tron(0.02, 1.15, len); duoi.visible = goc0.visible = t > 0.09; duoi.scale.y = cao; duoi.position.set(O.x, -S + cao / 2, O.z); goc0.position.set(O.x, -S + cao, O.z);
    const kho = buoc(0.86, 1, t); mLa.color.copy(pha('#ffffff', '#d9b45a', kho)); mThan.color.copy(pha('#79b552', '#b49a55', kho));
    dot.forEach(d => { const a = 0.2 + d.i * 0.062, q = buoc(a, a + 0.14, t); d.k.scale.setScalar(Math.max(1e-3, q)); d.k.rotation.z = Math.sin(s * 0.9 + d.i) * 0.018 + (d.i % 2 ? 0.05 : -0.05); d.la.rotation.x = kho * 0.55 * (d.i % 2 ? 1 : 0.6);
      if (d.hoa) { const h = buoc(0.52 + (d.i - 3) * 0.02, 0.6 + (d.i - 3) * 0.02, t) * (1 - buoc(0.66, 0.72, t)); d.hoa.scale.setScalar(Math.max(1e-3, h)); d.hoa.cuong.visible = t > 0.54; const u = buoc(0.66 + (d.i - 3) * 0.015, 0.82, t); d.qua.scale.setScalar(Math.max(1e-3, u)); d.qua.children.forEach(m => m.material.color.copy(pha('#8cc152', '#3d2c1c', buoc(0.84, 0.95, t)))); } });
    roi.forEach((m, i) => { const q = buoc(0.93 + i * 0.004, 0.965 + i * 0.004, t); m.visible = q > 0; m.position.y = tron(2.4, 0.07, q * q); });
  }, tam: () => ({}), diem: { re: () => V(O.x + 0.05, -1.3, O.z + 0.1), la: () => dot[2].la.children[2].localToWorld(V(0, 0.4, 0)), hoa: () => dot[4].hoa.children[0].getWorldPosition(V()), qua: () => dot[4].qua.children[1].localToWorld(V(0.1, -0.35, 0.28)) }, khi: { re: t => t > 0.1, la: t => t > 0.42, hoa: t => t > 0.55 && t < 0.7, qua: t => t > 0.74 } };
}

function dua() {
  const g = new T.Group(), r = ngau(92), z = new T.Group(); g.add(z); const mXo = vl('#8a5f38', { roughness: 0.95, bumpMap: vanVo('#888', '#333', '#ccc'), bumpScale: 3 }), qx = khoi(new T.SphereGeometry(0.46, 28, 20), mXo); qx.scale.set(1.25, 0.9, 0.95); z.add(qx);
  const mTau = new T.MeshStandardMaterial({ color: '#5aa845', side: T.DoubleSide, roughness: 0.5 }), hTau = tauDua(3.5, 26), vanT = vanVo('#a08a70', '#6a5642', '#c9b498'), CAO = 6.2, mThan = vl('#fff', { map: vanT, bumpMap: vanT, bumpScale: 2, roughness: 0.9 });
  const duong = new T.CatmullRomCurve3([V(0, 0, 0), V(0.25, 2, -0.1), V(0.75, 4.2, -0.2), V(1.0, CAO, -0.2)]), than = khoi(ong(duong, u => 0.24 + Math.pow(1 - u, 5) * 0.2 + Math.max(0, Math.sin(u * 170)) * 0.012, 0, 170, 14), mThan); z.add(than);
  const tan = new T.Group(); z.add(tan); const tau = Array.from({ length: 20 }, (_, i) => { const k = new T.Group(), m = khoi(hTau, mTau), lop = i / 20; k.rotation.y = i * 2.4; m.rotation.x = tron(-0.95, 0.85, lop); k.add(m); tan.add(k); return { k, m, lop, i }; });
  const mam = Array.from({ length: 5 }, (_, i) => { const k = new T.Group(), m = khoi(phien(1.7 - i * 0.12, 0.42, { cong: 0.8, gap: 0.35 }), mTau); k.rotation.y = i * 2.5 + 0.6; m.rotation.x = 0.12 + i * 0.12; k.position.set(0.3, 0.1, 0); k.add(m); z.add(k); return k; });
  const mQua = bong('#86b445', { roughness: 0.4 }), buong = [0, 1, 2, 3].map(i => { const k = new T.Group(); k.rotation.y = i * 1.6 + 0.3; for (let q = 0; q < 6; q++) { const m = khoi(new T.SphereGeometry(0.27, 20, 15), mQua, Math.sin(q * 1.1) * 0.24, -0.32 - (q % 3) * 0.26, 0.42 + Math.cos(q * 1.1) * 0.16); m.scale.y = 1.15; k.add(m); } tan.add(k); return k; });
  const hoa = [0, 1, 2].map(i => { const k = new T.Group(); k.rotation.y = i * 2.1 + 0.9; for (let q = 0; q < 9; q++) k.add(khoi(ong([V(0, 0.05, 0.2), V((q - 4) * 0.05, 0.3, 0.55), V((q - 4) * 0.11, 0.25, 0.95)], 0.022, 0.034, 8, 6), bong('#f5dc8a'))); tan.add(k); return k; });
  const re = Array.from({ length: 34 }, (_, i) => { const a = GOC + (i / 33 - 0.5) * (KH - 0.15), L = 1.2 + r() * 1.9, D = 0.7 + r() * 1.5; const m = khoi(ong([V(Math.sin(a) * 0.12, 0.05, Math.cos(a) * 0.12), V(Math.sin(a) * L * 0.4, -D * 0.4, Math.cos(a) * L * 0.4), V(Math.sin(a) * L, -D, Math.cos(a) * L)], 0.045, 0.02, 20, 7), bong('#d6a878')); g.add(m); return m; });
  const con = khoi(new T.SphereGeometry(0.27, 20, 15), mXo); con.scale.y = 1.15; g.add(con); let th = 1; const dinh = V();
  return { g, ve(t, s) {
    const to = buoc(0.16, 0.62, t), gia = buoc(0.88, 1, t); th = tron(1.7, 0.86, buoc(0.12, 0.6, t)); z.scale.setScalar(th); qx.position.y = tron(0.3, 0.12, buoc(0.05, 0.2, t)); qx.visible = t < 0.4; qx.scale.set(1.25, 0.9, 0.95).multiplyScalar(1 - buoc(0.25, 0.4, t) * 0.9);
    mam.forEach((k, i) => k.scale.setScalar(Math.max(1e-3, buoc(0.03 + i * 0.025, 0.12 + i * 0.03, t) * (1 - buoc(0.22, 0.3, t)))));
    than.visible = to > 0.01; than.scale.set(tron(0.55, 1, to), Math.max(1e-3, to), tron(0.55, 1, to)); duong.getPoint(1, dinh); tan.position.set(dinh.x * tron(0.55, 1, to), dinh.y * to + 0.02, dinh.z * tron(0.55, 1, to)); tan.rotation.z = -0.08 + Math.sin(s * 0.8) * 0.02; tan.scale.setScalar(Math.max(1e-3, buoc(0.18, 0.42, t)) * 0.92);
    tau.forEach(q => { const co = q.i % 20 < tron(7, 20, to) * (1 - gia * 0.45) ? 1 : 1e-3; q.k.scale.setScalar(co); q.m.rotation.x = tron(-0.95, 0.85, q.lop) + gia * 0.5 + Math.sin(s * 1.1 + q.i) * 0.03; }); mTau.color.copy(pha('#5aa845', '#a99a4a', gia * 0.8));
    hoa.forEach((k, i) => k.scale.setScalar(Math.max(1e-3, buoc(0.58, 0.64, t) * (1 - gia)))); buong.forEach((k, i) => k.scale.setScalar(Math.max(1e-3, buoc(0.65 + i * 0.02, 0.76 + i * 0.02, t) * (1 - gia * 0.75))));
    re.forEach((m, i) => m.scale.setScalar(Math.max(1e-3, buoc(0.04 + (i % 7) * 0.02, 0.35 + (i % 7) * 0.05, t)))); const rr = buoc(0.82, 0.86, t); con.visible = rr > 0; con.position.set(1.9 + rr * 0.2, tron(5.2, 0.28, rr * rr), 1.1);
  }, diem: { re: () => V(Math.sin(GOC) * 0.9, -0.75, Math.cos(GOC) * 0.9), la: () => tau[8].m.localToWorld(V(0, 0.8, 2.1)), hoa: () => hoa[0].localToWorld(V(0, 0.28, 0.75)), qua: () => buong[0].localToWorld(V(0.1, -0.5, 0.7)) }, khi: { re: t => t > 0.12, la: t => t > 0.32, hoa: t => t > 0.62 && t < 0.93, qua: t => t > 0.72 } };
}

function tre() {
  const g = new T.Group(), r = ngau(93), DOT = 13, h = 0.52, ds = []; for (let i = 0; i < DOT; i++) { const w = 1 - i * 0.052, a = new T.CylinderGeometry(0.135 * w, 0.14 * w, h * 0.94, 14), b = new T.TorusGeometry(0.142 * w, 0.022, 8, 18); a.translate(0, i * h + h / 2, 0); b.rotateX(Math.PI / 2); b.translate(0, i * h, 0); ds.push(a, b); }
  const hCay = T.mergeGeometries(ds), mCay = bong('#6fae4a', { roughness: 0.35 }), mBe = vl('#9c7a4c', { roughness: 0.9 }), mLa = vl('#fff', { side: T.DoubleSide, roughness: 0.6 }), hLa = phien(0.85, 0.14, { cong: 0.7, gap: 0.2, nu: 5, nv: 2 });
  const cay = []; for (let i = 0; i < 17; i++) { const a = i * 2.4 + 0.3, d = i ? 0.3 + Math.sqrt(i) * 0.36 : 0, k = new T.Group(); if (i && Math.abs(Math.atan2(Math.sin(a - GOC), Math.cos(a - GOC))) < KH / 2 + 0.1) continue;
    k.position.set(Math.sin(a) * d, 0, Math.cos(a) * d); const ng = i ? 0.05 + r() * 0.09 : 0.03; k.rotation.set(Math.cos(a) * ng, 0, -Math.sin(a) * ng); const to = 0.72 + r() * 0.35, than = khoi(hCay, mCay), mang2 = khoi(new T.ConeGeometry(0.2, 1.05, 14), mBe), la = [];
    for (let q = 0; q < 95; q++) { const y = tron(1.7, DOT * h, Math.sqrt(r())), b = r() * TAU, x = 0.12 + r() * 0.75; la.push([Math.sin(b) * x, y - x * 0.15, Math.cos(b) * x, b, r()]); }
    const tan = ban(hLa, mLa, la.length, (j, o) => { const l = la[j]; o.position.set(l[0], l[1], l[2]); o.rotation.order = 'YXZ'; o.rotation.set(1.35 + l[4] * 0.8, l[3], 0); return new T.Color().setHSL(0.25 + l[4] * 0.05, 0.5, 0.42 + l[4] * 0.2); }); tan.castShadow = true;
    const hoa = ban(new T.ConeGeometry(0.035, 0.22, 6), vl('#e0c67a'), 26, (j, o) => { const l = la[j]; o.position.set(l[0] * 1.05, l[1] - 0.1, l[2] * 1.05); o.rotation.set(Math.PI + (l[4] - 0.5), 0, l[4] - 0.5); });
    k.add(than, mang2, tan, hoa); g.add(k); cay.push({ k, than, mang2, tan, hoa, to: i ? to : 0.55, i, sinh: i ? 0.3 + i * 0.022 : 0.12, a }); }
  // Thân ngầm và rễ chùm trong đất
  const mRe = bong('#dcbf8a', { roughness: 0.7 }), ngam = [-0.55, -0.1, 0.35].map((l, i) => { const a = GOC + l, m = khoi(ong([V(0, -0.15, 0), V(Math.sin(a) * 0.8, -0.42 - i * 0.12, Math.cos(a) * 0.8), V(Math.sin(a) * 1.7, -0.36 - i * 0.1, Math.cos(a) * 1.7), V(Math.sin(a) * 2.2, -0.08, Math.cos(a) * 2.2)], u => 0.13 + (Math.sin(u * 60) > 0.7 ? 0.025 : 0), 0, 70, 12), mRe); g.add(m); const mm = khoi(new T.ConeGeometry(0.16, 0.5, 14), mBe, Math.sin(a) * 2.24, 0.1, Math.cos(a) * 2.24); g.add(mm); return { m, mm, i }; });
  const re = Array.from({ length: 44 }, (_, i) => { const a = GOC + (r() - 0.5) * (KH - 0.1), d0 = r() * 1.8, L = 0.4 + r() * 0.5, D = 0.5 + r() * 1.0; const p = V(Math.sin(a) * d0, -0.3, Math.cos(a) * d0); const m = khoi(ong([V(), V(Math.sin(a) * L * 0.4, -D * 0.5, Math.cos(a) * L * 0.4), V(Math.sin(a + 0.4) * L, -D, Math.cos(a + 0.4) * L)], 0.022, 0.008, 12, 5), mRe); m.position.copy(p); m.d0 = d0; g.add(m); return m; });
  const hatN = khoi(new T.SphereGeometry(0.11, 14, 10), bong('#b98d4f'), Math.sin(GOC) * 0.1, -0.18, Math.cos(GOC) * 0.1); hatN.scale.y = 1.8; g.add(hatN); const con = Array.from({ length: 16 }, (_, i) => { const a = GOC + KH / 2 + 0.3 + r() * (TAU - KH - 0.6), d = 1.4 + r() * 2.2, k = new T.Group(); for (let q = 0; q < 4; q++) { const m = khoi(phien(0.5, 0.09, { cong: 0.9 }), bong('#86c94f', { side: T.DoubleSide })); m.rotation.y = q * 1.7; m.rotation.x = 0.4; k.add(m); } k.position.set(Math.sin(a) * d, 0, Math.cos(a) * d); g.add(k); return k; });
  let cayHoa = cay[0];
  return { g, ve(t, s) {
    const chet = buoc(0.9, 0.99, t), hoaN = buoc(0.8, 0.87, t); mCay.color.copy(pha('#6fae4a', '#b8a06a', chet)); mLa.color.copy(pha('#ffffff', '#cf9a4a', buoc(0.84, 0.96, t)));
    cay.forEach(c => { const moc = buoc(c.sinh, c.sinh + 0.13, t), ngon = DOT * h * moc, xong = buoc(c.sinh + 0.11, c.sinh + 0.2, t); c.k.visible = moc > 0.003; c.k.scale.setScalar(c.to * (c.i ? 1 : 0.9)); c.than.scale.y = Math.max(1e-3, moc); c.mang2.position.y = ngon + 0.28; c.mang2.scale.setScalar(Math.max(1e-3, 1 - buoc(0.55, 1, moc))); { const k = Math.max(1e-3, xong * (1 - chet * 0.45)); c.tan.scale.set(k, 1, k); c.tan.visible = xong > 0; } { const k = Math.max(1e-3, hoaN); c.hoa.scale.set(k, 1, k); c.hoa.visible = hoaN > 0; } c.k.rotation.z = -Math.sin(c.a) * (0.08 + chet * 0.12) + Math.sin(s * 0.8 + c.i) * 0.012; });
    ngam.forEach(q => { const k = buoc(0.22 + q.i * 0.05, 0.42 + q.i * 0.05, t); q.m.geometry.setDrawRange(0, Math.floor(70 * k) * 72); q.mm.scale.setScalar(Math.max(1e-3, buoc(0.42 + q.i * 0.05, 0.52 + q.i * 0.05, t) * (1 - chet))); });
    re.forEach((m, i) => m.scale.setScalar(Math.max(1e-3, buoc(0.05 + m.d0 * 0.15, 0.2 + m.d0 * 0.17, t)))); hatN.scale.set(1, 1.8, 1).multiplyScalar(Math.max(1e-3, 1 - buoc(0.14, 0.24, t))); con.forEach((k, i) => k.scale.setScalar(Math.max(1e-3, (i < 3 ? 0 : buoc(0.93 + (i % 5) * 0.006, 0.99, t)))));
  }, diem: { re: () => V(Math.sin(GOC - 0.1) * 1.3, -0.5, Math.cos(GOC - 0.1) * 1.3), la: () => cayHoa.tan.localToWorld(V(0.3, 5.2, 0.4)), hoa: () => cay[1].hoa.localToWorld(V(-0.2, 4.6, 0.5)), qua: () => V(Math.sin(GOC) * 0.15, -0.15, Math.cos(GOC) * 0.15) }, khi: { re: t => t > 0.14, la: t => t > 0.36, hoa: t => t > 0.84, qua: t => t < 0.2 } };
}

export default function ({ canh, bongRong, nang, mayTinh }) {
  bongRong(9); nang.position.set(8, 13, 9); const g = new T.Group(); canh.add(g); g.position.y = -2.4;
  const dat = beDat({ R: 5, day: 2.7, GOC, KH }), co = thamCo(mayTinh ? 520 : 260, 4.9, GOC, KH, ngau(3), 0.8); g.add(dat, co);
  const cat = beDat({ R: 5, day: 2.7, GOC, KH, mun: false, matTren: '#ecd19a', dom: ['#d9b776', '#f7e6bf', '#cfa968'], dat: '#c9a36a', domDat: ['#a88350', '#e3c48e', '#8f6c40'] }); g.add(cat);
  const cay = [null, null, null], dung = [dauXanh, dua, tre]; let nay = -1, tg = 0;
  const lay = i => { if (!cay[i]) { cay[i] = dung[i](); g.add(cay[i].g); } if (nay !== i) { cay.forEach((c, k) => { if (c) c.g.visible = k === i; }); dat.visible = co.visible = i !== 1; cat.visible = i === 1; nay = i; } return cay[i]; };
  const diem = {}; for (const k of ['re', 'la', 'hoa', 'qua']) diem[k] = { o: () => { const c = cay[Math.max(0, nay)]; if (!c) return V(); const v = c.diem[k](); return k === 're' || (k === 'qua' && nay === 2) ? v.add(g.position) : v; }, an: () => nay < 0 || !cay[nay].khi[k](tg), r: 2.3 };
  lay(0);
  const GIAI = [[0.1, 0.24, 0.52, 0.68, 0.86, 2], [0.05, 0.2, 0.58, 0.68, 0.88, 2], [0.12, 0.3, 0.8, 0.9, 2]];
  return {
    goc: { nhin: [0, 0.45, 0], huong: [0.42, 0.2, 1], r: 5.4 }, gioiHan: Math.PI * 0.6, diem,
    tin: s => `${['dau', 'dua', 'tre'][s.cay]}-${GIAI[s.cay].findIndex(x => s.tg < x)}`,
    capNhat(t, dt, s, m) { tg = s.tg; lay(m.cay).ve(s.tg, t); },
  };
}

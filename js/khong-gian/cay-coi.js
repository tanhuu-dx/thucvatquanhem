// Các hình cây dùng lại: khối đất xẻ góc, cỏ, tàu lá dừa, lá ba chét, cây thân gỗ
import { T, V, vl, bong, ong, khoi, ban, phien, vanLa, vanVo, vanNhieu, gop, ngau, tron, TAU } from './do-nghe.js';
// Bệ đất tròn, xẻ một góc để thấy phần dưới đất. GOC: hướng giữa góc xẻ, KH: độ rộng góc
export function beDat({ R = 6, day = 2.6, GOC = 0.4, KH = 1.6, mun = true, matTren = '#6f9a45', dom = ['#8dbb55', '#51792f', '#a4b45c'], dat = '#8b5e3c', domDat = ['#6b442a', '#a87b52', '#5a3822'] } = {}) {
  const g = new T.Group(), h = new T.Shape(); h.moveTo(0, 0); for (let i = 0; i <= 64; i++) { const a = GOC + KH / 2 + (TAU - KH) * i / 64; h.lineTo(Math.sin(a) * R, -Math.cos(a) * R); } h.lineTo(0, 0);
  const e = new T.ExtrudeGeometry(h, { depth: day, bevelEnabled: false }); e.rotateX(-Math.PI / 2); const u = e.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) / 5, u.getY(i) / 5);
  const vDat = vanNhieu(dat, domDat, [1, 1], 1500, 9), mDat = vl('#fff', { map: vDat, roughness: 1 });
  g.add(khoi(e, [vl('#fff', { map: vanNhieu(matTren, dom, [1, 1], 2600), roughness: 1 }), mDat], 0, -day, 0));
  g.add(khoi(new T.CylinderGeometry(R, R * 0.97, 0.3, 72), mDat, 0, -day - 0.14, 0));
  // Lớp đất mặt sẫm màu ở hai vách xẻ
  if (mun) for (const b of [-1, 1]) { const m = khoi(new T.PlaneGeometry(R, 0.32), vl('#4e3220', { side: T.DoubleSide, roughness: 1 }), Math.sin(GOC + b * KH / 2) * R / 2, -0.17, Math.cos(GOC + b * KH / 2) * R / 2); m.rotation.y = GOC + b * KH / 2 - Math.PI / 2; m.translateZ(b * 0.012); g.add(m); }
  return g;
}
export const ngoaiGoc = (a, GOC, KH) => Math.abs(Math.atan2(Math.sin(a - GOC), Math.cos(a - GOC))) > KH / 2 + 0.08;
export function thamCo(n, R, GOC, KH, r = ngau(17), trong = 0.4, mau = '#7fb648') {
  const c = []; while (c.length < n) { const a = r() * TAU, d = trong + Math.sqrt(r()) * (R - trong - 0.15); if (ngoaiGoc(a, GOC, KH + 0.1)) c.push([Math.sin(a) * d, Math.cos(a) * d, r()]); }
  const h = T.mergeGeometries([-0.5, 0, 0.5].map((q, i) => { const x = phien(0.42, 0.055, { cong: 0.9, gap: 0, nu: 4, nv: 1, dang: u => 1 - u }); x.rotateX(0.15); x.rotateY(q * 4 + i); return x; }));
  return ban(h, vl('#fff', { side: T.DoubleSide, roughness: 0.8 }), n, (i, o) => { o.position.set(c[i][0], 0, c[i][1]); o.rotation.y = c[i][2] * TAU; o.scale.setScalar(0.6 + c[i][2] * 0.8); return new T.Color(mau).offsetHSL((c[i][2] - 0.5) * 0.05, 0, (c[i][2] - 0.5) * 0.14); });
}
// Tàu lá dừa: sống lá cong và hai hàng lá chét
export function tauDua(dai = 4, chet = 26) {
  const c = new T.CatmullRomCurve3([V(0, 0, 0), V(0, dai * 0.24, dai * 0.26), V(0, dai * 0.27, dai * 0.62), V(0, dai * 0.02, dai * 0.98)]), ds = [ong(c, 0.07, 0.015, 24, 6)];
  for (let i = 2; i < chet; i++) for (const b of [-1, 1]) { const u = i / chet, p = c.getPoint(u), l = dai * 0.3 * Math.sin(Math.PI * (0.16 + u * 0.78)), x = phien(l, 0.13, { cong: 0.7, gap: 0.25, nu: 5, nv: 2, dang: q => Math.sin(Math.PI * (0.12 + q * 0.86)) }); x.rotateX(-0.2); x.rotateZ(-b * 1.15); x.rotateX(0.55); x.translate(p.x, p.y, p.z); ds.push(x); }
  return T.mergeGeometries(ds.map(x => { for (const k of Object.keys(x.attributes)) if (!['position', 'normal', 'uv'].includes(k)) x.deleteAttribute(k); return x.index ? x.toNonIndexed() : x; }));
}
// Bộ khung cây gỗ: trả về các cành (đường cong, bán kính) và các đầu cành để gắn lá
export function khungCay(r, { cao = 4.2, R = 0.62, tang = 4 } = {}) {
  const canhCay = [], dinh = [];
  (function moc(p, h, L, q, t, duong) {
    const d = [p]; let v = h.clone(), c = p.clone(); for (let i = 0; i < 3; i++) { v.add(V((r() - 0.5) * 0.28, 0.06 * (4 - t), (r() - 0.5) * 0.28)).normalize(); c = c.clone().addScaledVector(v, L / 3); d.push(c); }
    const cuong = new T.CatmullRomCurve3(d); canhCay.push({ c: cuong, r1: q, r2: q * 0.68, t }); const du = [...duong, ...d.slice(1)];
    if (t >= tang) { dinh.push({ p: c, v, duong: du }); return; }
    if (t >= 2) dinh.push({ p: d[2], v, duong: du.slice(0, -1), phu: true });
    const n = t === 0 ? 5 : t === 1 ? 3 : 2 + (r() < 0.5 ? 1 : 0), a0 = r() * TAU;
    for (let i = 0; i < n; i++) { const a = a0 + i / n * TAU + (r() - 0.5) * 0.5, ngh = t === 0 ? 0.75 + r() * 0.25 : 0.55 + r() * 0.35, x = V(Math.cos(a), 0, Math.sin(a)), n2 = v.clone().multiplyScalar(Math.cos(ngh)).addScaledVector(x, Math.sin(ngh)).normalize(); moc(c, n2, L * (t === 0 ? 0.52 : 0.74), q * (t === 0 ? 0.5 : 0.62), t + 1, du); }
  })(V(0, 0, 0), V(0.05, 1, 0), cao, R, 0, [V(0, 0, 0)]);
  return { canhCay, dinh };
}
export const veKhung = (canhCay, m) => khoi(T.mergeGeometries(canhCay.map(q => ong(q.c, u => tron(q.r1, q.r2, u) * (q.t === 0 ? 1 + Math.pow(1 - u, 6) * 0.7 : 1), 0, q.t < 2 ? 18 : 8, q.t < 2 ? 14 : 7))), m);

// Cả cây bưởi đứng trên khối đất xẻ góc: cửa vào mọi cảnh khác, xem nước đi lên và đường đi xuống
import { T, V, vl, bong, ong, khoi, ban, phien, vanLa, vanVo, Dong, cong, quang, tron, buoc, TAU } from '../do-nghe.js';
import { beDat, thamCo, khungCay, veKhung } from '../cay-coi.js';
import { dungOng } from './hoa.js';
export default function ({ canh, ngau, bongRong, nang, mayTinh }) {
  bongRong(9.5); nang.position.set(8, 13, 9); const r = ngau(5), g = new T.Group(); canh.add(g); g.position.y = -2.2; const GOC = 0.42, KH = 1.7;
  g.add(beDat({ R: 6.2, day: 3, GOC, KH }), thamCo(mayTinh ? 900 : 420, 6.1, GOC, KH, ngau(3), 0.9));
  const vo = vanVo('#8f7156', '#574030', '#b8987a'); vo.center.set(0.5, 0.5); vo.rotation = Math.PI / 2; vo.repeat.set(2, 2); const mVo = vl('#fff', { map: vo, bumpMap: vo, bumpScale: 3, roughness: 0.95 });
  const { canhCay, dinh } = khungCay(r, { cao: 2.9, R: 0.5, tang: 3 }); const than = veKhung(canhCay, mVo); g.add(than);
  // Tán lá: mỗi lá một bản sao, quay ra ngoài
  const tan = new T.Group(); g.add(tan); const hLa = phien(0.82, 0.42, { cong: 0.7, nu: 6, nv: 4 }), mLa = new T.MeshStandardMaterial({ map: vanLa('#4f9a45', '#7cc557', '#c4e39a'), side: T.DoubleSide, roughness: 0.5, emissive: '#2f6b1e', emissiveIntensity: 0.22 });
  const soLa = mayTinh ? 42 : 24, tam = V(0, 4.9, 0), la = dinh.flatMap(d => Array.from({ length: d.phu ? soLa * 0.6 | 0 : soLa }, () => { const v = V(r() - 0.5, (r() - 0.42), r() - 0.5).setLength(0.3 + r() * 0.95); return { p: d.p.clone().add(v), n: v.clone().normalize().addScaledVector(d.p.clone().sub(tam).normalize(), 0.9).normalize(), a: r() * TAU, s: 0.7 + r() * 0.55, m: r() }; }));
  const q = new T.Quaternion(), len = V(0, 1, 0); const kLa = ban(hLa, mLa, la.length, (i, o) => { const l = la[i]; q.setFromUnitVectors(len, l.n); o.position.copy(l.p); o.quaternion.copy(q); o.rotateY(l.a); o.rotateX(0.5); o.scale.setScalar(l.s); return new T.Color().setHSL(0.27 + l.m * 0.07, 0.35 + l.m * 0.2, 0.7 + l.m * 0.25 + (l.p.y - 4.5) * 0.03); }); tan.add(kLa);
  // Hoa trắng và quả bưởi treo ở rìa tán
  const ngoai = dinh.filter(d => !d.phu && d.p.clone().sub(tam).length() > 1.2), trc = [...ngoai].sort((a, b) => (Math.sin(GOC) * b.p.x + Math.cos(GOC) * b.p.z) - (Math.sin(GOC) * a.p.x + Math.cos(GOC) * a.p.z));
  const hCanh = T.mergeGeometries([0, 1, 2, 3, 4].map(i => { const x = phien(0.3, 0.16, { cong: -0.6, gap: 0, nu: 5, nv: 3 }); x.rotateX(1.0); x.rotateY(i / 5 * TAU); return x; })), hoa = ngoai.flatMap((d, i) => (i % 2 ? [] : [0, 1, 2].map(k => d.p.clone().add(d.p.clone().sub(tam).setLength(0.95)).add(V((r() - 0.5) * 0.7, (r() - 0.3) * 0.6, (r() - 0.5) * 0.7)))));
  const huong = p => q.setFromUnitVectors(len, p.clone().sub(tam).normalize()); tan.add(ban(hCanh, new T.MeshStandardMaterial({ color: '#fffdf5', side: T.DoubleSide, emissive: '#fff', emissiveIntensity: 0.15 }), hoa.length, (i, o) => { o.position.copy(hoa[i]); o.quaternion.copy(huong(hoa[i])); }), ban(new T.SphereGeometry(0.075, 10, 8), vl('#f8c53a'), hoa.length, (i, o) => { o.position.copy(hoa[i]).addScaledVector(hoa[i].clone().sub(tam).normalize(), 0.09); }));
  const qua = trc.filter((_, i) => i % 3 === 1).slice(0, 8).map(d => d.p.clone().add(d.p.clone().sub(tam).setY(0).setLength(0.75)).add(V(0, -0.75, 0)));
  const kQua = ban(new T.SphereGeometry(0.4, 24, 18), bong('#d5d44e', { roughness: 0.5 }), qua.length, (i, o) => { o.position.copy(qua[i]); o.scale.set(1, 0.95, 1); }); tan.add(kQua); qua.forEach(p => tan.add(khoi(ong([p.clone().add(V(0, 0.36, 0)), p.clone().add(V(-0.05, 0.75, 0)), p.clone().add(V(-0.12, 1.2, -0.05))], 0.03, 0.03, 8, 6), bong('#5e8a3e'))));
  // Rễ trong khoảng đất xẻ
  const reD = [], hRe = []; const mRe = vl('#c39a6b', { roughness: 0.85 });
  for (let i = 0; i < 9; i++) { const a = GOC - KH / 2 + 0.12 + (KH - 0.24) * i / 8, L = 2.2 + r() * 2.6, s = 0.6 + r() * 1.7, d = (k, y, l = 0) => V(Math.sin(a + l) * k, y, Math.cos(a + l) * k), p = [d(0.16, 0.25), d(0.5, -0.35), d(L * 0.4, -0.4 - s * 0.4, 0.06), d(L * 0.72, -0.5 - s * 0.7, -0.05), d(L, -0.6 - s, 0.08)]; reD.push(p); hRe.push(ong(p, 0.17, 0.03, 30, 9)); for (let k = 0; k < 6; k++) { const b = new T.CatmullRomCurve3(p).getPoint(0.35 + k * 0.11), e = b.clone().add(V((r() - 0.5) * 0.9, -0.25 - r() * 0.6, (r() - 0.5) * 0.9)); hRe.push(ong([b, b.clone().lerp(e, 0.5).add(V((r() - 0.5) * 0.25, 0, 0)), e], 0.04, 0.012, 10, 5)); } }
  const coc = [V(0, 0.2, 0.05), V(0.05, -0.8, 0.15), V(0.12, -1.7, 0.22), V(0.1, -2.7, 0.3)]; reD.push(coc); hRe.push(ong(coc, 0.36, 0.05, 30, 12)); g.add(khoi(T.mergeGeometries(hRe), mRe));
  for (let i = 0; i < 26; i++) { const a = GOC + (r() < 0.5 ? -1 : 1) * (KH / 2 - 0.02), d = 0.9 + r() * 4.9, s = 0.06 + r() * 0.14; const x = khoi(new T.IcosahedronGeometry(s, 1), vl(['#c9b392', '#9b8468', '#7b6853'][i % 3], { flatShading: true }), Math.sin(a) * d, -0.45 - r() * 2.3, Math.cos(a) * d); g.add(x); }
  // Giun đất
  const giun = khoi(ong([V(0, 0, 0), V(0.18, 0.09, 0.03), V(0.36, -0.03, 0), V(0.55, 0.07, 0.03), V(0.72, 0, 0)], u => 0.05 * Math.sin(Math.PI * (0.1 + u * 0.8)) + 0.012, 0, 30, 10), bong('#d98a86')); giun.position.set(Math.sin(GOC + KH / 2) * 3.2, -1.2, Math.cos(GOC + KH / 2) * 3.2); giun.rotation.y = GOC + KH / 2 - Math.PI / 2; g.add(giun);
  // Dòng chảy: chạy bên trong cành, nhìn xuyên vỏ khi bật
  const chinh = dinh.filter(d => !d.phu), len2 = chinh.map((d, i) => cong(...[...reD[i % reD.length]].reverse(), ...d.duong.slice(1))), xuong = chinh.map((d, i) => cong(...[...d.duong].reverse(), ...reD[(i * 3) % reD.length].slice(1)));
  const nuoc = new Dong('h2o', len2, 150, { co: 0.24, toc: 0.075, rung: 0.09 }), duong = new Dong('duong', xuong, 120, { co: 0.22, toc: 0.06, rung: 0.09 }); g.add(nuoc.k, duong.k);
  const mt = quang('#ffe9a0', 9, 0.8); mt.position.set(-7, 9.5, -9); g.add(mt);
  const ongs = [0, 1].map(i => { const o = dungOng(); o.scale.setScalar(0.42); g.add(o); return o; }), mAo = [mVo, mLa];
  const o2 = (p, dx = 0, dy = 0, dz = 0) => V(p.x + dx, p.y - 2.2 + dy, p.z + dz), hTruoc = [...hoa].sort((a, b) => (b.x * 0.5 + b.z - Math.abs(b.y - 5.4)) - (a.x * 0.5 + a.z - Math.abs(a.y - 5.4)))[0], quaT = qua[0], laT = trc[2].p;
  let nhin = 0;
  return {
    goc: { nhin: [0, 0.55, 0], huong: [0.42, 0.24, 1], r: 5.6 }, gioiHan: Math.PI * 0.6, ganNhat: 0.2,
    diem: { la: { o: o2(laT, -0.7, 0.3, 0.7), r: 1.9 }, hoa: { o: o2(hTruoc), r: 1.4 }, than: { o: [0.2, -0.9, 0.55], r: 2 }, re: { o: [Math.sin(GOC) * 1.7, -3.2, Math.cos(GOC) * 1.7], r: 2.6 }, qua: { o: o2(quaT, 0.1, -0.05, 0.36), r: 1.6 }, ngon: { o: o2(dinh.reduce((a, b) => (b.p.y > a.p.y ? b : a)).p, 0, 0.7, 0), r: 2 } },
    tin: s => ['ngoai', 'nuoc', 'duong'][s.dong],
    capNhat(t, dt, s, m) {
      nhin += ((m.dong ? 1 : 0) - nhin) * Math.min(1, dt * 4 + (dt ? 0 : 1)); for (const x of mAo) { const tr = nhin > 0.02; if (x.transparent !== tr) { x.transparent = tr; x.needsUpdate = true; } x.opacity = tron(1, x === mVo ? 0.38 : 0.2, nhin); x.depthWrite = nhin < 0.5; }
      nuoc.luong = m.dong === 1 ? 1 : 0; duong.luong = m.dong === 2 ? 1 : 0; nuoc.k.visible = duong.k.visible = nhin > 0.02; nuoc.capNhat(t, dt); duong.capNhat(t, dt);
      tan.rotation.z = Math.sin(t * 0.7) * 0.006; tan.rotation.x = Math.sin(t * 0.53) * 0.005;
      ongs.forEach((o, i) => { const a = t * (0.35 + i * 0.12) + i * 3, R = 3.3 + Math.sin(t * 0.8 + i) * 0.5; o.position.set(Math.sin(a) * R, 5 + Math.sin(t * 1.1 + i * 2) * 0.8, Math.cos(a) * R); o.rotation.y = a; o.dap(t); });
    },
  };
}

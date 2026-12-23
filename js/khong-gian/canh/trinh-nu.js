// Cây trinh nữ: chạm vào lá nào, lá đó cụp lần lượt; gối lá mất nước nên gập xuống; tối đến thì tự ngủ
import { T, V, vl, bong, mang, ong, khoi, ban, phien, vanLa, tron, buoc, kep, TAU } from '../do-nghe.js';
import { beDat, thamCo } from '../cay-coi.js';
export default function ({ canh, ngau, bongRong, nang, troi, dem, mayTinh }) {
  bongRong(8); const r = ngau(111), g = new T.Group(); canh.add(g); g.position.y = -2.3; const mXanh = bong('#8c6a4a', { roughness: 0.6 }), mCuong = bong('#9a7a4e');
  g.add(beDat({ R: 5, day: 0.9, KH: 0.001 }), thamCo(mayTinh ? 520 : 260, 4.9, 9, 0.001, ngau(3), 0.3));
  const than = new T.CatmullRomCurve3([V(-0.4, -0.1, -0.3), V(-0.2, 1.2, 0), V(0.15, 2.5, 0.05), V(0.3, 4.4, -0.1)]); g.add(khoi(ong(than, 0.13, 0.05, 50, 12), mXanh));
  g.add(ban(new T.ConeGeometry(0.035, 0.24, 7), bong('#c98a6a'), 34, (i, o) => { const u = 0.05 + i / 34 * 0.9, p = than.getPoint(u), a = i * 2.4; o.position.set(p.x + Math.cos(a) * 0.17, p.y, p.z + Math.sin(a) * 0.17); o.rotation.set(0, -a, -Math.PI / 2 - 0.4, 'YXZ'); }));
  // Mỗi lá: cuống dài, gối lớn ở gốc, bốn nhánh, mỗi nhánh hai hàng lá chét
  const CHET = 14, hC = phien(0.36, 0.1, { cong: 0.15, gap: 0.05, nu: 5, nv: 2, dang: u => Math.pow(Math.sin(Math.PI * (0.08 + u * 0.84)), 0.6) }), mC = new T.MeshStandardMaterial({ color: '#5fb04c', side: T.DoubleSide, roughness: 0.5 }), mGoi = bong('#d98a5a');
  const la = [[0.62, 1.35, 1.15], [0.74, -1.9, 1.1], [0.45, 2.9, 1.1], [0.88, 1.9, 0.9], [0.36, -0.75, 1.0]].map(([u, huong, dai], i) => {
    const G = new T.Group(); G.position.copy(than.getPoint(u)); G.rotation.y = huong; g.add(G); const nghieng = new T.Group(); G.add(nghieng); nghieng.add(khoi(ong([V(0, 0, 0), V(0, 0.12, dai * 0.5), V(0, 0.08, dai)], 0.05, 0.035, 20, 9), mCuong)); const goi = khoi(new T.SphereGeometry(0.13, 20, 14), mGoi, 0, 0, 0.06); goi.scale.z = 1.5; nghieng.add(goi);
    const nhanh = [-1.05, -0.35, 0.35, 1.05].map((x, k) => { const N = new T.Group(); N.position.set(0, 0.08, dai); nghieng.add(N); const L = 1.9; N.add(khoi(ong([V(0, 0, 0), V(0, 0.05, L * 0.5), V(0, 0, L)], 0.028, 0.014, 16, 7), mCuong)); const gn = khoi(new T.SphereGeometry(0.055, 12, 9), mGoi, 0, 0, 0.05); N.add(gn); const m = ban(hC, mC, CHET * 2, () => {}); m.frustumCulled = false; N.add(m); return { N, m, x, k, L }; });
    return { G, nghieng, goi, nhanh, i, tc: -99, manh: 0, ch: 0 };
  });
  // Hoa cầu hồng
  const mH = bong('#ff8fd0', { emissive: '#d13a9a', emissiveIntensity: 0.2 }); const cau = (x, y, z, s) => { const k = new T.Group(); k.position.set(x, y, z); k.scale.setScalar(s); const h = new T.CylinderGeometry(0.008, 0.006, 0.42, 4); h.translate(0, 0.24, 0); const q = new T.Quaternion(); k.add(ban(h, mH, 190, (i, o) => { const c = 1 - 2 * (i + 0.5) / 190, a = i * 2.39996, sn = Math.sqrt(1 - c * c); q.setFromUnitVectors(V(0, 1, 0), V(sn * Math.cos(a), c, sn * Math.sin(a))); o.quaternion.copy(q); }, false), ban(new T.SphereGeometry(0.022, 6, 5), bong('#fff3c0'), 190, (i, o) => { const c = 1 - 2 * (i + 0.5) / 190, a = i * 2.39996, sn = Math.sqrt(1 - c * c); o.position.set(sn * Math.cos(a), c, sn * Math.sin(a)).multiplyScalar(0.46); }, false)); g.add(k); return k; };
  const h1 = cau(0.95, 4.75, 0.35, 1.1); cau(-0.35, 4.55, -0.5, 0.85); g.add(khoi(ong([than.getPoint(0.94), V(0.65, 4.4, 0.15), V(0.95, 4.7, 0.35)], 0.03, 0.025, 14, 7), mCuong), khoi(ong([than.getPoint(0.94), V(-0.1, 4.35, -0.35), V(-0.35, 4.5, -0.5)], 0.03, 0.025, 14, 7), mCuong));
  // Gối lá phóng to, bổ dọc: hàng tế bào trên và dưới, hàng dưới mất nước khi lá gập
  const kinh = new T.Group(); kinh.position.set(-3.1, 4.3, 0.9); kinh.rotation.y = 0.42; g.add(kinh); const K = 1.2; const nenK = khoi(new T.CircleGeometry(K, 56), vl('#fff6dc', { emissive: '#fff0c8', emissiveIntensity: 0.25 }), 0, 0, -0.14, false), vong = khoi(new T.TorusGeometry(K, 0.08, 14, 72), bong('#c88a2f', { metalness: 0.4, roughness: 0.25 })); kinh.add(nenK, vong);
  const goiTo = new T.Group(); kinh.add(goiTo); const te = []; for (let h = 0; h < 6; h++) for (let i = 0; i < 6; i++) if (h !== 2 && h !== 3 || true) te.push([(i - 2.5) * 0.27, (h - 2.5) * 0.23, h]);
  const mN = bong('#5cb6ee', { emissive: '#1f7fc0', emissiveIntensity: 0.2 }), kTe = ban(new T.SphereGeometry(0.13, 16, 12), mN, te.length, () => {}, false); goiTo.add(kTe); goiTo.add(khoi(new T.CylinderGeometry(0.05, 0.05, 1.75, 12).rotateZ(Math.PI / 2), bong('#c98a4e'), 0, 0, 0.08, false));
  const giot = Array.from({ length: 14 }, () => [(r() - 0.5) * 1.3, r()]), kG = ban(new T.SphereGeometry(0.045, 10, 8), mN, 14, () => {}, false); goiTo.add(kG);
  // Ngón tay chạm
  const tay = new T.Group(); g.add(tay); const mTay = bong('#f2c09a', { roughness: 0.55 }); const ngon = khoi(new T.CapsuleGeometry(0.17, 1.1, 10, 18), mTay, 0, 0.75, 0); tay.add(ngon); const mong = khoi(new T.SphereGeometry(0.12, 14, 10), bong('#ffe3d6'), 0, 0.32, 0.13); mong.scale.set(0.9, 1.2, 0.45); tay.add(mong); tay.visible = false; let tTay = -9, dichTay = V();
  let gio = 0; const d = V(), n = V(), x = V(), M = new T.Matrix4(), O = V();
  const cham = (l, manh) => { l.tc = gio; l.manh = manh; };
  function chon(manh) { const l = la[0]; tTay = gio; g.worldToLocal(dichTay.copy(l.nhanh[2].N.localToWorld(V(0, 0.05, 1.5)))); l.cho = manh; }
  const NGU = 6.5;
  return {
    goc: { nhin: [0.35, 0.65, 0], huong: [0.42, 0.3, 1], r: 4.2 }, gioiHan: Math.PI * 0.55,
    diem: { 'la-chet': { o: () => la[0].nhanh[1].N.localToWorld(V(0.1, 0.05, 1.2)), r: 1.7 }, 'goi-la': { o: () => la[0].goi.getWorldPosition(V()), r: 1.6 }, 'te-bao': { o: () => kinh.localToWorld(V(-0.3, -0.62, 0.15)), r: 1.6, huong: [0.42, 0.05, 1] }, gai: { o: () => g.localToWorld(than.getPoint(0.22).add(V(0.15, 0, 0.12))), r: 1.6 }, hoa: { o: () => h1.getWorldPosition(V()).add(V(0, 0.2, 0.3)), r: 1.5 } },
    lam: { nhe() { chon(0.45); }, manh() { chon(1); } },
    // Chạm thẳng vào lá trên hình
    cham(tia) { for (const l of la) for (const q of l.nhanh) if (tia.intersectObject(q.m).length) { cham(l, 1); return 'manh'; } },
    tin: s => (s.toi > 0.5 ? 'toi' : null),
    capNhat(t, dt, s) {
      gio = t; const T1 = t - tTay; tay.visible = T1 >= 0 && T1 < 1.5; if (tay.visible) { const k = buoc(0, 0.5, T1) * (1 - buoc(0.85, 1.4, T1)); tay.position.copy(dichTay).add(V(0.5, 1.6, 0.6).multiplyScalar(1 - k)); tay.rotation.z = -0.35; if (T1 > 0.5 && la[0].cho) { cham(la[0], la[0].cho); la[0].cho = 0; } }
      la.forEach(l => {
        const q = t - l.tc, mo = 1 - buoc(NGU, NGU + 3, q), ngu = buoc(0.1 + l.i * 0.06, 0.65 + l.i * 0.07, s.toi); l.gap = q < 0 ? 0 : (l.manh > 0.6 ? buoc(0.85, 1.35, q) : 0) * mo; const xuong = Math.max(l.gap, ngu * 0.55);
        l.nghieng.rotation.x = -0.45 + xuong * 1.0 + Math.sin(t * 0.9 + l.i) * 0.02; l.goi.scale.set(1 - xuong * 0.12, 1 - xuong * 0.25, 1.5);
        l.nhanh.forEach(b => { const chinh = l.manh > 0.6 || b.k === 2, tre = b.k === 2 ? 0 : 0.35, cum = q < 0 ? 0 : (l.manh > 0.6 ? buoc(0.6, 1.2, q) * mo : 0); b.N.rotation.y = b.x * (1 - Math.max(cum, ngu) * 0.75); b.N.rotation.x = 0.05;
          b.m.datLai((i, o) => { const j = Math.floor(i / 2), sd = i % 2 ? 1 : -1, z = 0.16 + j / (CHET - 1) * (b.L - 0.18), xa = Math.abs(j - (b.k === 2 ? CHET - 3 : 0)) * 0.035 + tre, f = Math.max(chinh && q >= 0 ? buoc(xa, xa + 0.28, q) * mo : 0, ngu);
            d.set(sd * tron(1, 0.13, f), tron(0.06, 0.62, f), tron(0.12, 0.75, f)).normalize(); n.set(sd * tron(0, -0.95, f), tron(1, 0.2, f), 0); x.crossVectors(d, n).normalize(); n.crossVectors(x, d); M.makeBasis(x, d, n); o.quaternion.setFromRotationMatrix(M); o.position.set(0, 0.02, z); o.scale.setScalar(0.75 + 0.35 * Math.sin(Math.PI * (0.1 + j / CHET * 0.8))); }); });
      });
      const k = Math.max(la[0].gap, buoc(0.1, 0.65, s.toi) * 0.55); goiTo.rotation.z = -k * 0.5; kTe.datLai((i, o) => { const [a, b, h] = te[i], mat = h < 3 ? k : 0; o.position.set(a, b * (1 - (h < 3 ? k * 0.25 : 0)), 0); o.scale.setScalar(h < 3 ? 1 - mat * 0.5 : 1); o.scale.z *= 0.8; });
      kG.visible = k > 0.05 && k < 0.97; kG.datLai((i, o) => { const f = (giot[i][1] + t * 1.2) % 1; o.position.set(giot[i][0], -0.55 - f * 0.4, 0.05); o.scale.setScalar(1 - f * 0.7); });
      dem(s.toi * 0.92); nang.intensity = tron(2.4, 0.5, s.toi); nang.color.set('#fff3d6').lerp(new T.Color('#9db8ff'), s.toi); troi.intensity = tron(0.8, 0.45, s.toi);
    },
  };
}

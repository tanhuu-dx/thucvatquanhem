// Khúc thân gỗ xẻ một góc: vỏ, mạch rây, tầng sinh, gỗ giác, gỗ lõi; kéo tuổi để thấy vòng gỗ dày lên
import { T, V, vl, bong, khoi, ong, Dong, cong, vanVe, vanVo, vanNhieu, lamDom, tron, buoc, kep, ngau as ng, TAU } from '../do-nghe.js';
const CAO = 6.4;
export default function ({ canh, ngau, bongRong, nang }) {
  bongRong(8); nang.position.set(7, 11, 9); const r = ngau(41), g = new T.Group(); canh.add(g); g.position.y = -3;
  // Mặt cắt ngang vẽ bằng canvas, vẽ lại khi tuổi đổi
  const c = document.createElement('canvas'); c.width = c.height = 1024; const v = c.getContext('2d'), van = new T.CanvasTexture(c); van.colorSpace = T.SRGBColorSpace; van.anisotropy = 8;
  const dem = Array.from({ length: 80 }, () => 0.75 + r() * 0.5), lech = Array.from({ length: 24 }, () => r());
  // Tỉ lệ bán kính các lớp so với mép ngoài
  const lop = tuoi => { const go = 0.8 + 0.06 * buoc(5, 60, tuoi); return { loi: go * kep((tuoi - 14) / (tuoi + 4), 0, 0.72), go, sinh: go + 0.018, ray: go + 0.062, vo: 1 }; };
  function veMat(tuoi) {
    const R = 512, L = lop(tuoi), vong = (k, f) => { v.beginPath(); for (let i = 0; i <= 120; i++) { const a = i / 120 * TAU, w = 1 + (Math.sin(a * 3 + lech[0] * 6) * 0.012 + Math.sin(a * 7 + lech[1] * 6) * 0.006) * k; v[i ? 'lineTo' : 'moveTo'](R + Math.cos(a) * R * k * w, R + Math.sin(a) * R * k * w); } v[f](); };
    v.fillStyle = '#5d412c'; v.fillRect(0, 0, 1024, 1024); lamDom(v, 1024, 1024, 700, ['#3f2a1b', '#8a6546'], 2, 8, ng(3));
    v.fillStyle = '#e79a5b'; vong(L.ray, 'fill'); v.fillStyle = '#7ecb4f'; vong(L.sinh, 'fill');
    v.fillStyle = '#efcf94'; vong(L.go, 'fill');
    if (L.loi > 0.03) { const n = v.createRadialGradient(R, R, 0, R, R, R * L.loi); n.addColorStop(0, '#8f4f28'); n.addColorStop(0.92, '#a9653a'); n.addColorStop(1, '#c98a55'); v.fillStyle = n; vong(L.loi, 'fill'); }
    const n = Math.max(1, Math.round(tuoi)), tong = dem.slice(0, n).reduce((a, b) => a + b, 0); let d = 0;
    for (let i = 0; i < n; i++) { d += dem[i]; const k = d / tong * L.go; if (i === n - 1) break; v.strokeStyle = k < L.loi ? 'rgba(70,32,12,.75)' : 'rgba(150,95,45,.8)'; v.lineWidth = Math.min(5, 90 / n + 1.2); vong(k, 'stroke'); }
    // Tia gỗ và lỗ mạch
    v.strokeStyle = 'rgba(255,236,196,.35)'; v.lineWidth = 1.4; for (let i = 0; i < 90; i++) { const a = i / 90 * TAU + lech[i % 24] * 0.05; v.beginPath(); v.moveTo(R + Math.cos(a) * R * L.go * 0.2, R + Math.sin(a) * R * L.go * 0.2); v.lineTo(R + Math.cos(a) * R * L.go, R + Math.sin(a) * R * L.go); v.stroke(); }
    const q = ng(9); for (let i = 0; i < 1500; i++) { const a = q() * TAU, k = Math.sqrt(q()) * L.go * 0.985; v.fillStyle = k < L.loi ? 'rgba(60,26,10,.55)' : 'rgba(105,62,28,.6)'; v.beginPath(); v.arc(R + Math.cos(a) * k * R, R + Math.sin(a) * k * R, 1.4 + q() * 2, 0, TAU); v.fill(); }
    van.needsUpdate = true;
  }
  const thoGo = (nen, soi) => vanVe(512, 512, (x, w, h) => { x.fillStyle = nen; x.fillRect(0, 0, w, h); const q = ng(8); for (let i = 0; i < 260; i++) { let a = q() * w; x.strokeStyle = soi; x.globalAlpha = 0.12 + q() * 0.4; x.lineWidth = 1 + q() * 3; x.beginPath(); x.moveTo(a, 0); for (let y = 0; y <= h; y += 64) { x.lineTo(a, y); a += (q() - 0.5) * 9; } x.stroke(); } x.globalAlpha = 1; }, { lap: [3, 1] });
  const vo = vanVo(), mVo = vl('#fff', { map: vo, bumpMap: vo, bumpScale: 5, roughness: 0.95 });
  const M = { vo: mVo, ray: bong('#e79a5b', { roughness: 0.6, clearcoat: 0.2 }), sinh: bong('#86d455', { emissive: '#4fae22', emissiveIntensity: 0.3 }), go: vl('#fff', { map: thoGo('#ecca8d', '#b78345') }), loi: vl('#fff', { map: thoGo('#a35f35', '#5e2d12') }) };
  const mMat = vl('#fff', { map: van, roughness: 0.75, side: T.DoubleSide });
  // Mỗi lớp khuyết một góc rộng hẹp khác nhau, lớp ngoài khuyết nhiều hơn. Góc khuyết quay về phía người xem
  const KHUYET = { vo: 2.5, ray: 1.95, sinh: 1.5, go: 1.05, loi: 0 }, GIUA = 0.35, thu = ['vo', 'ray', 'sinh', 'go', 'loi'];
  const phan = {}; for (const t of thu) { phan[t] = new T.Group(); g.add(phan[t]); }
  const goXu = (x, z) => new T.CylinderGeometry(1, 1, 1, 96, 1, true, x, z);
  for (const t of thu) {
    const k = KHUYET[t], bat = GIUA + k / 2, dai = TAU - k, p = phan[t];
    p.ngoai = khoi(goXu(bat, dai), M[t]); p.add(p.ngoai);
    // Hai mặt bên của phần bị xẻ
    p.canh = k ? [bat, bat + dai].map(a => { const m = khoi(new T.PlaneGeometry(1, 1), t === 'go' ? vl('#fff', { map: thoGo('#f1d49d', '#c2924f'), side: T.DoubleSide }) : t === 'vo' ? vl('#7a5238', { side: T.DoubleSide, roughness: 0.95 }) : M[t].clone()); m.material.side = T.DoubleSide; m.goc = a; p.add(m); return m; }) : [];
    p.mat = new T.Mesh(new T.BufferGeometry(), mMat); p.mat.receiveShadow = true; p.add(p.mat);
  }
  // Mặt trên: hình quạt, toạ độ vân lấy theo vị trí
  function matTren(p, r1, r2, bat, dai, R) {
    const n = 72, pos = [], uv = [], nor = [], idx = [];
    for (let i = 0; i <= n; i++) for (const q of [r1, r2]) { const a = bat + dai * i / n, x = Math.sin(a) * q, z = Math.cos(a) * q; pos.push(x, CAO, z); nor.push(0, 1, 0); uv.push(0.5 + x / R / 2, 0.5 - z / R / 2); }
    for (let i = 0; i < n; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    p.mat.geometry.dispose(); const h = new T.BufferGeometry(); h.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); h.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); h.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); h.setIndex(idx); p.mat.geometry = h;
  }
  let R = 3, L = lop(40), tuoiCu = -1;
  function dungLai(tuoi) {
    const nam = Math.round(tuoi); if (nam === tuoiCu) return; tuoiCu = nam;
    R = tron(0.85, 3.15, Math.pow((nam - 3) / 57, 0.8)); L = lop(nam); veMat(nam);
    const trong = { vo: L.ray, ray: L.sinh, sinh: L.go, go: L.loi, loi: 0 }, ngoai = { vo: 1, ray: L.ray, sinh: L.sinh, go: L.go, loi: L.loi };
    for (const t of thu) {
      const p = phan[t], a = trong[t] * R, b = ngoai[t] * R, k = KHUYET[t]; p.visible = b > 0.02;
      p.ngoai.scale.set(b, CAO, b); p.ngoai.position.y = CAO / 2;
      p.canh.forEach(m => { m.scale.set(b - a, CAO, 1); m.rotation.y = m.goc - Math.PI / 2; m.position.set(Math.sin(m.goc) * (a + b) / 2, CAO / 2, Math.cos(m.goc) * (a + b) / 2); });
      matTren(p, a, b, GIUA + k / 2, TAU - k, R);
    }
  }
  // Nước đi lên trong gỗ giác, đường đi xuống trong mạch rây
  const theo = (k, goc, len) => new (class extends T.CatmullRomCurve3 { getPoint(u, d = V()) { const q = k() * R + 0.03; return d.set(Math.sin(goc) * q, (len ? u : 1 - u) * (CAO + 0.4) - 0.2, Math.cos(goc) * q); } })([V(), V(0, 1)]);
  const nuoc = new Dong('h2o', Array.from({ length: 16 }, (_, i) => theo(() => L.go, GIUA + (i < 8 ? -1 : 1) * (0.56 + (i % 8) * 0.022), true)), 34, { co: 0.2, toc: 0.13, rung: 0.02 });
  const nuoc2 = new Dong('h2o', Array.from({ length: 8 }, (_, i) => theo(() => tron(L.loi, L.go, 0.15 + (i % 4) * 0.23), GIUA + (i < 4 ? -1 : 1) * 0.51, true)), 20, { co: 0.17, toc: 0.13, rung: 0.03, hat: 4 });
  const duong = new Dong('duong', Array.from({ length: 8 }, (_, i) => theo(() => L.ray, GIUA + (i < 4 ? -1 : 1) * (1.02 + (i % 4) * 0.055), false)), 26, { co: 0.19, toc: 0.08, rung: 0.02 });
  g.add(nuoc.k, nuoc2.k, duong.k);
  // Thảm rừng
  const dat = khoi(new T.CylinderGeometry(6.6, 6.9, 0.7, 72), [vl('#6d4a31', { roughness: 1 }), vl('#fff', { map: vanNhieu('#5f7f3a', ['#7da04a', '#44602a', '#8a6b3f'], [3, 3]), roughness: 1 }), vl('#5a3a26')], 0, -0.36, 0); g.add(dat);
  const reCay = []; for (let i = 0; i < 7; i++) { const a = GIUA + Math.PI + (i - 3) * 0.62; const m = khoi(new T.BufferGeometry(), mVo); g.add(m); reCay.push([m, a]); }
  let reCu = 0; const veRe = () => { if (Math.abs(R - reCu) < 0.04) return; reCu = R; reCay.forEach(([m, a], i) => { m.geometry.dispose(); const d = q => V(Math.sin(a + (q - 1) * 0.12 * (i % 2 ? 1 : -1)) * R * q, 0, Math.cos(a + (q - 1) * 0.12 * (i % 2 ? 1 : -1)) * R * q); const x = [d(0.86).setY(1.1), d(1.0).setY(0.45), d(1.3).setY(0.1), d(1.75).setY(-0.12)]; m.geometry = ong(x, R * 0.15, R * 0.05, 20, 10); }); };
  dungLai(40); veRe();
  const tren = (k, goc, y = CAO) => () => V(Math.sin(goc) * k() * R, y - 3, Math.cos(goc) * k() * R);
  return {
    goc: { nhin: [0, 0.5, 0], huong: [0.5, 0.62, 1], r: 4.9 }, gioiHan: Math.PI * 0.49,
    diem: {
      vo: { o: tren(() => 1, GIUA - 1.45, 3.4), r: 2.6 }, 'mach-ray': { o: tren(() => L.ray, GIUA + 1.1, 4.4), r: 2.2 }, 'tang-sinh': { o: tren(() => L.sinh, GIUA - 0.86, 4.9), r: 1.9 },
      'go-giac': { o: tren(() => L.go, GIUA + 0.62, 2.2), r: 2.6 }, 'go-loi': { o: tren(() => L.loi, GIUA, 3.6), r: 2.2, an: () => L.loi < 0.05 }, vong: { o: tren(() => (L.loi + L.go) / 2, GIUA + Math.PI * 0.72), r: 2.6, huong: [0.3, 1.3, 0.8] },
    },
    tin: s => { const t = 3 + s.tuoi * 57; return t < 14 ? 'non' : t < 32 ? 'lon' : 'gia'; },
    capNhat(t, dt, s) { dungLai(3 + s.tuoi * 57); veRe(); [nuoc, nuoc2, duong].forEach(d => d.capNhat(t, dt)); },
  };
}

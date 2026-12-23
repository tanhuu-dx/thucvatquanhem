// Bộ đồ nghề dựng hình 3D: vật liệu, lá, ống, tế bào, phân tử. Mọi hình đều sinh bằng mã, không tải mô hình.
import * as T from '../../thu-vien/three.js';
export { T };
export const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
export const TAU = Math.PI * 2;
export const kep = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const tron = (a, b, x) => a + (b - a) * x;
// Mượt từ 0 tới 1 khi x đi từ a tới b
export const buoc = (a, b, x) => { const k = kep((x - a) / (b - a)); return k * k * (3 - 2 * k); };
// Số ngẫu nhiên lặp lại được, để hình lần nào mở cũng giống nhau
export const ngau = (hat = 1) => () => { hat = (hat + 0x6D2B79F5) | 0; let t = Math.imul(hat ^ (hat >>> 15), 1 | hat); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

// ---- Vật liệu ----
export const vl = (mau, o = {}) => new T.MeshStandardMaterial({ color: mau, roughness: 0.6, ...o });
export const bong = (mau, o = {}) => new T.MeshPhysicalMaterial({ color: mau, roughness: 0.35, clearcoat: 0.6, clearcoatRoughness: 0.35, ...o });
// Màng trong suốt, viền sáng lên khi nhìn nghiêng, giống tế bào dưới kính hiển vi
export function mang(mau, { nen = 0.12, vien = 0.85, mu = 2, ...o } = {}) {
  const m = new T.MeshStandardMaterial({ color: mau, transparent: true, depthWrite: false, roughness: 0.25, ...o });
  m.onBeforeCompile = s => {
    s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>',
      `float vienSang = pow(1. - abs(dot(normalize(vViewPosition), normal)), ${mu.toFixed(2)});
       diffuseColor.a *= mix(${nen.toFixed(3)}, ${vien.toFixed(3)}, vienSang);
       outgoingLight += diffuseColor.rgb * vienSang * .35;
       #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => `mang${nen}_${vien}_${mu}`;
  return m;
}

// ---- Vân vẽ bằng canvas ----
export function vanVe(rong, cao, ve, { lap, mauSac = true } = {}) {
  const c = document.createElement('canvas'); c.width = rong; c.height = cao;
  ve(c.getContext('2d'), rong, cao);
  const t = new T.CanvasTexture(c);
  if (mauSac) t.colorSpace = T.SRGBColorSpace;
  if (lap) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(...lap); }
  t.anisotropy = 4;
  return t;
}
export const lamDom = (g, w, h, n, mau, r1, r2, r = ngau(7)) => { for (let i = 0; i < n; i++) { g.fillStyle = mau[Math.floor(r() * mau.length)]; g.globalAlpha = 0.15 + r() * 0.5; g.beginPath(); g.ellipse(r() * w, r() * h, r1 + r() * r2, r1 + r() * r2, 0, 0, TAU); g.fill(); } g.globalAlpha = 1; };
const kho = {};
const motLan = (ten, ham) => (kho[ten] ??= ham());
// Mặt lá: gân giữa, gân bên, mảng đậm nhạt
export const vanLa = (dam = '#2f7a34', sang = '#5fae4a', gan = '#b9dc8c', soGan = 8) => motLan(`la${dam}${sang}${gan}${soGan}`, () => vanVe(256, 512, (g, w, h) => {
  const n = g.createLinearGradient(0, 0, w, 0); n.addColorStop(0, dam); n.addColorStop(0.46, sang); n.addColorStop(0.54, sang); n.addColorStop(1, dam);
  g.fillStyle = n; g.fillRect(0, 0, w, h);
  lamDom(g, w, h, 260, [dam, sang], 3, 14);
  g.strokeStyle = gan; g.lineCap = 'round';
  for (let i = 0; i < soGan; i++) for (const b of [-1, 1]) {
    const y = h * (0.94 - i * 0.88 / soGan);
    g.lineWidth = 2.6; g.globalAlpha = 0.8; g.beginPath(); g.moveTo(w / 2, y); g.quadraticCurveTo(w / 2 + b * w * 0.28, y - h * 0.05, w / 2 + b * w * 0.5, y - h * 0.15); g.stroke();
    g.lineWidth = 1; g.globalAlpha = 0.45;
    for (let k = 1; k < 5; k++) { const x = w / 2 + b * w * 0.1 * k, yy = y - h * 0.012 * k * (1 + k * 0.3); g.beginPath(); g.moveTo(x, yy); g.lineTo(x + b * 8, yy - h * 0.06); g.stroke(); }
  }
  g.globalAlpha = 1; g.lineWidth = 7; g.beginPath(); g.moveTo(w / 2, h); g.lineTo(w / 2, 0); g.stroke();
}));
export const vanNhieu = (nen, dom, lap = [1, 1], n = 1400, hat = 5) => vanVe(512, 512, (g, w, h) => { g.fillStyle = nen; g.fillRect(0, 0, w, h); lamDom(g, w, h, n, dom, 1, 7, ngau(hat)); }, { lap });
export const vanVo = (nen = '#7b5a41', ranh = '#3d2a1d', sang = '#a98463') => vanVe(512, 512, (g, w, h) => {
  g.fillStyle = nen; g.fillRect(0, 0, w, h); lamDom(g, w, h, 500, [sang, nen, ranh], 2, 9);
  const r = ngau(3); g.lineCap = 'round';
  for (let i = 0; i < 110; i++) {
    let x = r() * w, y = r() * h; g.strokeStyle = r() < 0.72 ? ranh : sang; g.lineWidth = 2 + r() * 7; g.globalAlpha = 0.4 + r() * 0.5;
    g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 5; k++) { x += (r() - 0.5) * 22; y += 18 + r() * 30; g.lineTo(x, y); } g.stroke();
  }
  g.globalAlpha = 1;
}, { lap: [3, 1.5] });

// ---- Hình khối ----
// Hộp bo tròn: tế bào
export function hopTron(w, h, d, r = 0.3, chia = 5) {
  const g = new T.BoxGeometry(w, h, d, chia, chia, chia), p = g.attributes.position, n = g.attributes.normal, v = V(), l = V();
  const rr = Math.min(r, w / 2, h / 2, d / 2);
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    l.set(kep(v.x, -w / 2 + rr, w / 2 - rr), kep(v.y, -h / 2 + rr, h / 2 - rr), kep(v.z, -d / 2 + rr, d / 2 - rr));
    const o = v.clone().sub(l); if (o.lengthSq() < 1e-9) o.fromBufferAttribute(n, i); o.normalize();
    p.setXYZ(i, l.x + o.x * rr, l.y + o.y * rr, l.z + o.z * rr); n.setXYZ(i, o.x, o.y, o.z);
  }
  return g;
}
// Ống đi theo đường cong, bán kính đổi dần
export function ong(diem, r1, r2 = r1, chiaDai = 24, chiaVong = 8) {
  const c = diem.getPointAt ? diem : new T.CatmullRomCurve3(diem), g = new T.TubeGeometry(c, chiaDai, 1, chiaVong), p = g.attributes.position, q = V(), v = V();
  for (let i = 0; i <= chiaDai; i++) {
    c.getPointAt(i / chiaDai, q); const r = typeof r1 === 'function' ? r1(i / chiaDai) : tron(r1, r2, i / chiaDai);
    for (let j = 0; j <= chiaVong; j++) { const k = i * (chiaVong + 1) + j; v.fromBufferAttribute(p, k).sub(q).multiplyScalar(r).add(q); p.setXYZ(k, v.x, v.y, v.z); }
  }
  return g;
}
// Phiến lá / cánh hoa mọc dọc trục +Y từ gốc toạ độ. dang(u): bề rộng 0..1 dọc lá; cong: độ uốn; gap: gập theo gân giữa
export function phien(dai, rong, { dang = u => Math.sin(Math.PI * Math.pow(u, 0.75)), cong = 0.25, gap = 0.18, luon = 0, nu = 14, nv = 6 } = {}) {
  const pos = [], uv = [], idx = [];
  for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) {
    const u = i / nu, s = j / nv * 2 - 1, b = Math.max(0.004, dang(u)) * rong / 2, a = cong * u;
    pos.push(s * b, dai * (Math.abs(cong) < 1e-3 ? u : Math.sin(a) / cong), -dai * (Math.abs(cong) < 1e-3 ? 0 : (1 - Math.cos(a)) / cong) + Math.abs(s) * b * gap + Math.sin(u * 14 + s * 2) * luon * Math.abs(s) * b);
    uv.push(j / nv, u);
  }
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = i * (nv + 1) + j; idx.push(a, a + 1, a + nv + 1, a + 1, a + nv + 2, a + nv + 1); }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  return g;
}
export const khoi = (g, m, x = 0, y = 0, z = 0, bongDo = true) => { const k = new T.Mesh(g, m); k.position.set(x, y, z); k.castShadow = k.receiveShadow = bongDo; return k; };
// Nhiều bản sao của một hình. dat(i, o): đặt vị trí, hướng, cỡ lên o (Object3D); trả về màu nếu muốn
const tam = new T.Object3D();
export function ban(g, m, n, dat, bongDo = true) {
  const k = new T.InstancedMesh(g, m, n); let coMau = false;
  k.castShadow = k.receiveShadow = bongDo; k.frustumCulled = false;
  k.datLai = ham => { for (let i = 0; i < n; i++) { tam.position.set(0, 0, 0); tam.rotation.set(0, 0, 0); tam.scale.setScalar(1); const c = ham(i, tam); tam.updateMatrix(); k.setMatrixAt(i, tam.matrix); if (c) { k.setColorAt(i, c.isColor ? c : new T.Color(c)); coMau = true; } } k.instanceMatrix.needsUpdate = true; if (coMau) k.instanceColor.needsUpdate = true; };
  k.datLai(dat);
  return k;
}
// Gộp nhiều hình có màu riêng thành một hình
export function gop(ds) {
  return T.mergeGeometries(ds.map(([g, mau, m]) => {
    let h = g.index ? g.toNonIndexed() : g.clone(); if (m) h.applyMatrix4(m);
    for (const k of Object.keys(h.attributes)) if (!['position', 'normal'].includes(k)) h.deleteAttribute(k);
    const c = new T.Color(mau), n = h.attributes.position.count, a = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) a.set([c.r, c.g, c.b], i * 3);
    h.setAttribute('color', new T.BufferAttribute(a, 3)); return h;
  }));
}
const doi = (x, y, z) => new T.Matrix4().makeTranslation(x, y, z);
const cau = (r, chia = 10) => new T.SphereGeometry(r, chia, Math.max(6, chia - 2));
// Phân tử theo màu quen dùng: các-bon xám đậm, ô-xi đỏ, hi-đrô trắng; đường là viên vàng sáu cạnh
export const phanTu = {
  co2: () => gop([[cau(0.5), '#4a5058'], [cau(0.42), '#e5483f', doi(0.72, 0, 0)], [cau(0.42), '#e5483f', doi(-0.72, 0, 0)]]),
  o2: () => gop([[cau(0.48), '#ff5a4d', doi(0.36, 0, 0)], [cau(0.48), '#ff5a4d', doi(-0.36, 0, 0)]]),
  h2o: () => gop([[cau(0.5), '#3f9df0'], [cau(0.3), '#ffffff', doi(0.4, 0.34, 0)], [cau(0.3), '#ffffff', doi(-0.4, 0.34, 0)]]),
  duong: () => gop([[new T.CylinderGeometry(0.62, 0.62, 0.42, 6), '#ffc53d']]),
  hat: () => gop([[cau(0.5), '#ffffff']]),
};
// Dòng hạt chạy theo các đường cong. luong 0..1: đang chảy nhiều hay ít
export class Dong {
  constructor(loai, duong, n, { co = 0.12, toc = 0.15, mau, phat = 0.25, hat = 9, rung = 0.12 } = {}) {
    const m = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.35, color: mau ?? '#fff', emissive: mau ?? { co2: '#5a1f1c', o2: '#c0392b', h2o: '#1f6fd0', duong: '#c98200', hat: '#fff' }[loai], emissiveIntensity: phat });
    const r = ngau(hat); this.k = new T.InstancedMesh(phanTu[loai](), m, n); this.k.frustumCulled = false; this.k.renderOrder = 3;
    this.h = Array.from({ length: n }, (_, i) => ({ c: duong[Math.floor(r() * duong.length)], p: r(), v: toc * (0.75 + r() * 0.5), l: V(r() - 0.5, r() - 0.5, r() - 0.5).multiplyScalar(rung * 2), q: r() * TAU, s: co * (0.85 + r() * 0.3), ng: (i + 0.5) / n }));
    this.luong = 1; this.capNhat(0, 0);
  }
  capNhat(t, dt) {
    this.h.forEach((h, i) => {
      h.p += dt * h.v; if (h.p > 1) h.p -= 1;
      h.c.getPoint(h.p, tam.position); tam.position.addScaledVector(h.l, 1); tam.rotation.set(h.q + t * 0.9, h.q * 2 + t * 0.7, 0);
      h.hien = tron(h.hien ?? 0, h.ng <= this.luong ? 1 : 0, kep(dt * 3 + (dt ? 0 : 1)));
      tam.scale.setScalar(Math.max(1e-4, h.s * h.hien * Math.min(1, h.p * 10, (1 - h.p) * 10))); tam.updateMatrix(); this.k.setMatrixAt(i, tam.matrix);
    });
    this.k.instanceMatrix.needsUpdate = true;
  }
}
export const cong = (...d) => new T.CatmullRomCurve3(d.map(x => x.isVector3 ? x : V(...x)));
// Quầng sáng mềm
const vanQuang = () => motLan('quang', () => vanVe(128, 128, (g) => { const n = g.createRadialGradient(64, 64, 0, 64, 64, 64); n.addColorStop(0, 'rgba(255,255,255,1)'); n.addColorStop(0.3, 'rgba(255,255,255,.45)'); n.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = n; g.fillRect(0, 0, 128, 128); }));
export function quang(mau, co, mo = 0.6) { const s = new T.Sprite(new T.SpriteMaterial({ map: vanQuang(), color: mau, transparent: true, opacity: mo, depthWrite: false, blending: T.AdditiveBlending })); s.scale.setScalar(co); return s; }
// Tia nắng: dải sáng mờ dần từ trên xuống
export function tiaNang(rong, cao, mau = '#fff1b8', mo = 0.35) {
  const van = motLan('tia', () => vanVe(64, 256, (g, w, h) => { const n = g.createLinearGradient(0, 0, 0, h); n.addColorStop(0, 'rgba(255,255,255,.95)'); n.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = n; g.fillRect(0, 0, w, h); const m = g.createLinearGradient(0, 0, w, 0); m.addColorStop(0, '#000'); m.addColorStop(0.5, 'rgba(0,0,0,0)'); m.addColorStop(1, '#000'); g.globalCompositeOperation = 'destination-out'; g.fillStyle = m; g.fillRect(0, 0, w, h); }));
  const k = new T.Mesh(new T.PlaneGeometry(rong, cao), new T.MeshBasicMaterial({ map: van, color: mau, transparent: true, opacity: mo, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide })); k.renderOrder = 5; return k;
}
export const xoaKhoi = o => o.traverse(x => { x.geometry?.dispose(); for (const m of [x.material].flat().filter(Boolean)) m.dispose(); });

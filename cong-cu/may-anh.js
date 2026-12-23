// Buồng chụp dùng chung cho cây trong sổ tay, tranh mở đầu trạm: ánh sáng giống các cảnh khám phá, nền trong suốt nếu cần.
import { T, V } from '../js/khong-gian/do-nghe.js';
import { moiTruong } from '../js/khong-gian/may-dung.js';
import { CAY, KHUNG } from './cay-3d-2.js';
// Bản three.js gọn của trang không xuất Box3, nên lấy lại lớp ấy từ khung bao của một hình
const mauHop = new T.SphereGeometry(1, 4, 3); mauHop.computeBoundingBox(); const Hop3 = mauHop.boundingBox.constructor;
let may, eMT;
export function buong() { if (!may) { may = new T.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); may.toneMapping = T.NeutralToneMapping; may.toneMappingExposure = 1.2; may.shadowMap.enabled = true; may.shadowMap.type = T.PCFShadowMap; eMT = moiTruong(may); }
  const canh = new T.Scene(); canh.environment = eMT; canh.environmentIntensity = 0.6; const nang = new T.DirectionalLight('#fff3d6', 2.4); nang.position.set(4, 8, 7); nang.castShadow = true; nang.shadow.mapSize.set(2048, 2048); nang.shadow.bias = -0.0006; nang.shadow.normalBias = 0.03; const c = nang.shadow.camera; c.left = c.bottom = -4; c.right = c.top = 4; c.far = 40;
  const troi = new T.HemisphereLight('#e8f6ff', '#6a5a3c', 0.75), vien = new T.DirectionalLight('#bfe8ff', 0.9); vien.position.set(-7, 4, -8); canh.add(nang, nang.target, troi, vien); return { may, canh, nang, troi, vien }; }
const xuat = (rong, cao, nen) => { const c = document.createElement('canvas'); c.width = rong; c.height = cao; const g = c.getContext('2d'); if (nen) nen(g, rong, cao); g.drawImage(may.domElement, 0, 0, rong, cao); return c.toDataURL('image/webp', 0.84); };
// Trả về hai ảnh: cả rễ, và chỉ phần trên mặt đất
export function chupCay(id) {
  const [caRe, vuon] = KHUNG[id];
  // Ống kính rất dài, đặt xa: hình gần như không méo, giữ đúng tỉ lệ của tranh cũ
  const { canh, nang } = buong(), g = CAY[id](), ng = 0.3; canh.add(g); nang.target.position.set(0, 1.6, 0); const ra = [];
  for (const [k, an] of [[caRe, false], [vuon, true]]) { g.traverse(o => { if (o.name === 'duoi') o.visible = !an; }); g.scale.setScalar(1); g.updateMatrixWorld(true); const hop = new Hop3(); g.traverseVisible(o => { if (o.isMesh) { if (o.isInstancedMesh) o.computeBoundingBox(); hop.expandByObject(o); } });
    const pt = (k[0] + k[2] - 200) / 100 - 0.06, tr = (200 - k[0]) / 100 - 0.06, tren = (400 - k[1]) / 100 - 0.12, day = (k[1] + k[3] - 400) / 100 - 0.06; g.scale.setScalar(Math.min(1.35, pt / hop.max.x, tr / -hop.min.x, tren / (hop.max.y + 0.1), an ? 9 : Math.max(0.6, day / Math.max(0.05, -hop.min.y))));
    const w = k[2] / 100, h = k[3] / 100, cx = (k[0] + k[2] / 2 - 200) / 100, cy = (400 - k[1] - k[3] / 2) / 100, xa = h / 2 / Math.tan(Math.PI / 90), mat = new T.PerspectiveCamera(4, w / h, xa - 8, xa + 8); mat.position.set(cx, cy + Math.sin(ng) * xa, Math.cos(ng) * xa); mat.lookAt(cx, cy, 0); const R = 400, H = Math.round(R * h / w); may.setPixelRatio(1); may.setSize(R * 2, H * 2, false); may.render(canh, mat); ra.push(xuat(R, H)); }
  canh.traverse(o => o.geometry?.dispose()); return ra;
}
// Máy quay chung của các tranh cảnh; o(px, py, z) cho biết điểm nào trong không gian rơi đúng vào chỗ px%, py% của ảnh
const MAY = { fov: 29, tu: [0, 2.75, 13.2], nhin: [0, 2.2, 0] };
export function mayCanh(tiLe) { const m = new T.PerspectiveCamera(MAY.fov, tiLe, 0.5, 80); m.position.set(...MAY.tu); m.lookAt(...MAY.nhin); m.updateMatrixWorld(true); const o = (px, py, z = 0) => { const v = V(px / 50 - 1, 1 - py / 50, 0.5).unproject(m).sub(m.position); return v.multiplyScalar((z - m.position.z) / v.z).add(m.position); }; o.dat = (px, py) => { const a = o(px, py, 0).sub(m.position); return a.multiplyScalar(-m.position.y / a.y).add(m.position); }; return { m, o }; }
export async function chupCanh(id, w = 1280, h = 720) {
  const { CANH, NEN, TROI } = await import('./canh-3d-2.js'), c = CANH[id], { canh, nang, troi, vien } = buong(), g = new T.Group(), { m, o } = mayCanh(w / h); canh.add(g);
  const b = nang.shadow.camera; b.left = -9; b.right = 9; b.top = 9; b.bottom = -6; nang.position.set(-6, 11, 9); nang.target.position.set(0, 1, 0); nang.shadow.mapSize.set(3072, 3072); canh.environmentIntensity = 0.5;
  const mat = new T.DirectionalLight('#fff6e6', c.toi ? 0.5 : 0.95); mat.position.set(0, 1.5, 14); canh.add(mat);
  if (c.toi) { const t = c.toi; nang.intensity = 2.4 - t * 1.6; nang.color.set(t === 1 ? '#a9bcff' : '#ffe2b0'); troi.intensity = 0.75 - t * 0.35; troi.color.set(t === 1 ? '#7f92e0' : '#ffe9c8'); canh.environmentIntensity = 0.5 - t * 0.28; }
  if (c.nen !== null) NEN[c.nen ?? 'vuon'](g); const mau = TROI[c.troi ?? 'ngay']; if (!['trong', 'hang'].includes(c.troi)) canh.fog = new T.Fog(mau[1], c.nhat ? 10 : 17, c.nhat ? 32 : 46); c.dung(g, o);
  may.setPixelRatio(1); may.setSize(Math.round(w * 1.5), Math.round(h * 1.5), false); may.render(canh, m); canh.fog = null; canh.traverse(x => x.geometry?.dispose());
  const v = document.createElement('canvas'); v.width = w; v.height = h; const k = v.getContext('2d'), n = k.createLinearGradient(0, 0, 0, h * 0.6); n.addColorStop(0, mau[0]); n.addColorStop(1, mau[1]); k.fillStyle = n; k.fillRect(0, 0, w, h);
  if (!['trong', 'hang', 'mua', 'suong', 'xam'].includes(c.troi)) { const d = c.troi === 'dem', x = w * 0.86, y = h * 0.13, s = k.createRadialGradient(x, y, 0, x, y, h * 0.36); s.addColorStop(0, d ? 'rgba(255,252,225,1)' : 'rgba(255,250,215,1)'); s.addColorStop(0.15, d ? 'rgba(255,250,215,1)' : 'rgba(255,238,160,1)'); s.addColorStop(0.17, d ? 'rgba(220,225,255,.35)' : 'rgba(255,240,170,.55)'); s.addColorStop(1, 'rgba(255,240,180,0)'); k.fillStyle = s; k.fillRect(0, 0, w, h); if (d) for (let i = 0; i < 90; i++) { k.fillStyle = `rgba(255,255,255,${0.3 + (i * 37 % 60) / 100})`; k.beginPath(); k.arc((i * 197.3) % w, (i * 71.7) % (h * 0.55), 0.8 + (i % 4) * 0.5, 0, 7); k.fill(); } }
  k.drawImage(may.domElement, 0, 0, w, h); if (c.nhat) { k.save(); k.globalCompositeOperation = 'saturation'; k.globalAlpha = c.nhat; k.fillStyle = '#888'; k.fillRect(0, 0, w, h); k.restore(); } c.phu?.(k, w, h); return v.toDataURL('image/webp', 0.82);
}
export async function chupRieng(id) {
  const { RIENG } = await import('./canh-3d-2.js'), { khung: [x, y, w, h], px = [360, 468], dung, nen } = RIENG[id], { canh, nang, troi } = buong(); canh.add(dung()); nang.target.position.set(0, 1, 0); nang.position.set(-3, 7, 8); troi.intensity = 1.0; const den = new T.DirectionalLight('#fff6e6', 0.8); den.position.set(0, 1, 14); canh.add(den);
  const xa = h / 2 / Math.tan(Math.PI / 30), m = new T.PerspectiveCamera(12, w / h, xa - 6, xa + 8), ng = nen ? 0.1 : 0.12; m.position.set(x, y + h / 2 + Math.sin(ng) * xa, Math.cos(ng) * xa); m.lookAt(x, y + h / 2, 0); may.setPixelRatio(1); may.setSize(px[0] * 2, px[1] * 2, false); may.render(canh, m);
  return xuat(...px, nen && ((g, a, b) => { const n = g.createLinearGradient(0, 0, 0, b * 0.7); n.addColorStop(0, nen[0]); n.addColorStop(1, nen[1]); g.fillStyle = n; g.fillRect(0, 0, a, b); }));
}
// Hình nhỏ: tự căn vừa khung vuông 120, rồi phủ lớp phẳng nếu có
export async function chupMon(id) {
  const { MON, PHU, CHUA } = await import('./mon-3d.js'), P = 240, { canh, nang, troi } = buong(), g = MON[id](); canh.add(g); nang.position.set(-4, 8, 9); troi.intensity = 1; const den = new T.DirectionalLight('#fff6e6', 0.8); den.position.set(0, 1, 14); canh.add(den);
  const ng = 0.3, fov = 14, m = new T.PerspectiveCamera(fov, 1, 0.5, 400), [l, t, r, b] = CHUA[id] ?? [3, 3, 3, 3]; g.updateMatrixWorld(true);
  // Đo mọi đỉnh trên mặt phẳng ảnh (chiếu song song là đủ gần)
  const c = Math.cos(ng), s = Math.sin(ng), v = V(), M = new T.Matrix4(); let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
  g.traverse(o => { if (!o.isMesh || o.isSprite) return; const p = o.geometry.attributes.position, n = o.isInstancedMesh ? o.count : 1, buoc = o.isInstancedMesh && n > 40 ? Math.max(1, Math.floor(p.count / 220)) : 1; for (let i = 0; i < n; i++) { if (o.isInstancedMesh) { o.getMatrixAt(i, M); M.premultiply(o.matrixWorld); } else M.copy(o.matrixWorld); for (let k = 0; k < p.count; k += buoc) { v.fromBufferAttribute(p, k).applyMatrix4(M); const y = v.y * c - v.z * s; x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } } });
  const dv = Math.max((x1 - x0) / (120 - l - r), (y1 - y0) / (120 - t - b)) * 1.03, rong = dv * 120, cx = (x0 + x1) / 2 + ((r - l) / 2) * dv, cy = (y0 + y1) / 2 + ((t - b) / 2) * dv, xa = rong / 2 / Math.tan(fov * Math.PI / 360), tam = V(cx, cy * c, -cy * s); // điểm trên mặt phẳng ảnh qua gốc tọa độ
  m.position.set(tam.x, tam.y + s * xa, tam.z + c * xa); m.lookAt(tam); m.far = xa * 3; m.near = xa * 0.2; m.updateProjectionMatrix(); const k = nang.shadow.camera, R = Math.max(x1 - x0, y1 - y0); k.left = k.bottom = -R; k.right = k.top = R; nang.target.position.copy(tam); nang.position.add(tam);
  // Chụp rộng hơn một chút rồi cắt đúng theo phần có hình
  const L = 640, A = document.createElement('canvas'); m.fov = fov * 1.3; m.updateProjectionMatrix(); may.setPixelRatio(1); may.setSize(L, L, false); may.render(canh, m); A.width = A.height = L; const f = A.getContext('2d', { willReadFrequently: true }); f.drawImage(may.domElement, 0, 0); const q = f.getImageData(0, 0, L, L).data; let a0 = L, a1 = 0, b0 = L, b1 = 0; for (let y = 0; y < L; y++) for (let x = 0; x < L; x++) if (q[(y * L + x) * 4 + 3] > 24) { a0 = Math.min(a0, x); a1 = Math.max(a1, x); b0 = Math.min(b0, y); b1 = Math.max(b1, y); }
  const h = document.createElement('canvas'), z = P / 120, rg = (120 - l - r) * z, cg = (120 - t - b) * z, tl = Math.min(rg / (a1 - a0 + 1), cg / (b1 - b0 + 1)); h.width = h.height = P; const e = h.getContext('2d'); e.imageSmoothingQuality = 'high'; e.drawImage(A, a0, b0, a1 - a0 + 1, b1 - b0 + 1, l * z + (rg - (a1 - a0 + 1) * tl) / 2, t * z + (cg - (b1 - b0 + 1) * tl) / 2, (a1 - a0 + 1) * tl, (b1 - b0 + 1) * tl); if (PHU[id]) { e.scale(z, z); PHU[id](e); } canh.traverse(o => o.geometry?.dispose()); return h.toDataURL('image/webp', 0.86);
}

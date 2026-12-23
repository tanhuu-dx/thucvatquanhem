// Đốm, bạn đom đóm dẫn đường, và lớp bụi sáng lơ lửng dùng chung cho mọi cảnh 3D
import { T, V, bong, khoi, ong, quang, phien, ngau, TAU } from './do-nghe.js';

export function dungDom(R) {
  const nhom = new T.Group(), k = R * 0.075, than = new T.Group(); nhom.add(than); than.scale.setScalar(k);
  const nau = bong('#5a4632'), sang = bong('#ffe14d', { emissive: '#ffc400', emissiveIntensity: 1.1 }), trang = bong('#ffffff'), den = bong('#22160f');
  const bung = khoi(new T.SphereGeometry(0.52, 24, 18), sang, 0, -0.42, 0, false); bung.scale.y = 1.2; than.add(bung, khoi(new T.SphereGeometry(0.46, 24, 18), nau, 0, 0.42, 0.05, false));
  const vai = khoi(new T.TorusGeometry(0.4, 0.07, 8, 28), nau, 0, -0.35, 0, false); vai.rotation.x = Math.PI / 2; vai.scale.set(1.24, 1.24, 1); than.add(vai);
  for (const b of [-1, 1]) {
    than.add(khoi(new T.SphereGeometry(0.17, 16, 12), trang, b * 0.18, 0.48, 0.4, false), khoi(new T.SphereGeometry(0.09, 12, 9), den, b * 0.17, 0.48, 0.52, false), khoi(new T.SphereGeometry(0.03, 8, 6), trang, b * 0.17 + 0.03, 0.52, 0.6, false));
    than.add(khoi(ong([V(b * 0.12, 0.8, 0), V(b * 0.22, 1.1, 0.05), V(b * 0.42, 1.2, 0.12)], 0.03, 0.025, 12, 6), nau, 0, 0, 0, false), khoi(new T.SphereGeometry(0.07, 10, 8), sang, b * 0.42, 1.2, 0.12, false));
  }
  const mieng = khoi(new T.TorusGeometry(0.12, 0.022, 6, 16, Math.PI), den, 0, 0.32, 0.46, false); mieng.rotation.z = Math.PI; than.add(mieng);
  const mCanh = new T.MeshPhysicalMaterial({ color: '#e4f7ff', transparent: true, opacity: 0.6, side: T.DoubleSide, roughness: 0.1, depthWrite: false }), canh = [-1, 1].map(b => { const c = khoi(phien(1.25, 0.62, { cong: 0.15 }), mCanh, b * 0.12, 0.05, -0.32, false); c.rotation.set(-0.35, 0, -b * 1.05); than.add(c); return [c, b]; });
  const hao = quang('#ffdf5a', k * 6.5, 0.6); hao.position.y = -k * 0.4; nhom.add(hao);
  // Vệt sáng phía sau
  const vet = Array.from({ length: 9 }, (_, i) => { const q = quang('#ffe98a', k * (1.5 - i * 0.12), 0.5 - i * 0.05); q.position.set(0, -999, 0); nhom.add(q); return { q, p: V(0, -999, 0) }; });
  const p = V(), dich = V(), phai = V(), len = V(), den2 = V(); let dau = true, hen = 0;
  return { nhom, capNhat(t, dt, o, tam, mat, nhin) {
    den2.copy(mat.position).sub(o ?? tam); const xa = den2.length(); den2.normalize(); phai.set(1, 0, 0).applyQuaternion(mat.quaternion); len.set(0, 1, 0).applyQuaternion(mat.quaternion);
    // Giữ cỡ Đốm gần như nhau dù máy quay ở gần hay xa
    const co = Math.min(1, mat.position.distanceTo(nhin) / (R * 3.4)); than.scale.setScalar(k * co); hao.scale.setScalar(k * 6.5 * co);
    if (o) dich.copy(o).addScaledVector(den2, Math.min(R * 0.28, xa * 0.25)).addScaledVector(phai, (-1.9 + Math.sin(t * 1.3) * 0.3) * k * co).addScaledVector(len, (1.5 + Math.sin(t * 2.1) * 0.35) * k * co);
    else dich.copy(tam).addScaledVector(den2, R * 0.75).addScaledVector(phai, Math.sin(t * 0.37 - 1.2) * R * 0.62).addScaledVector(len, R * (0.42 + Math.sin(t * 0.83) * 0.2));
    if (dau) { p.copy(dich); dau = false; } const truoc = p.x * phai.x + p.y * phai.y + p.z * phai.z; p.lerp(dich, Math.min(1, dt * 2.6)); const vx = (p.x * phai.x + p.y * phai.y + p.z * phai.z - truoc) / Math.max(dt, 0.001) / R;
    than.position.copy(p); hao.position.copy(p).addScaledVector(len, -k * 0.45 * co); than.quaternion.copy(mat.quaternion); than.rotateY(Math.max(-0.9, Math.min(0.9, vx * 1.2))); than.rotateZ(Math.max(-0.4, Math.min(0.4, -vx * 0.5)) + Math.sin(t * 3) * 0.05);
    canh.forEach(([c, b]) => { c.rotation.z = -b * (1.05 + Math.sin(t * 42) * 0.32); }); hao.material.opacity = 0.5 + Math.sin(t * 2.6) * 0.16; sang.emissiveIntensity = 1.05 + Math.sin(t * 2.6) * 0.35;
    if ((hen += dt) > 0.05) { hen = 0; for (let i = vet.length - 1; i > 0; i--) vet[i].p.copy(vet[i - 1].p); vet[0].p.copy(hao.position); } vet.forEach((v, i) => { v.q.position.copy(v.p); v.q.visible = v.p.distanceTo(p) > k * (0.6 + i * 0.05); });
  } };
}

export function dungBui(R, tam, n) {
  const r = ngau(5), ds = Array.from({ length: n }, () => [r() * TAU, (r() - 0.5) * 2, 0.5 + r() * 0.9, r() * 6.28, 0.4 + r()]), g = new T.BufferGeometry(), v = new Float32Array(n * 3); g.setAttribute('position', new T.BufferAttribute(v, 3));
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), q = x.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, 'rgba(255,250,220,1)'); q.addColorStop(0.35, 'rgba(255,246,200,.55)'); q.addColorStop(1, 'rgba(255,246,200,0)'); x.fillStyle = q; x.fillRect(0, 0, 64, 64);
  const nhom = new T.Points(g, new T.PointsMaterial({ map: new T.CanvasTexture(c), size: R * 0.055, transparent: true, opacity: 0.6, depthWrite: false })); nhom.frustumCulled = false; nhom.raycast = () => {};
  return { nhom, capNhat(t) { ds.forEach(([a, y, d, f, s], i) => { const b = a + t * 0.02 * s; v[i * 3] = tam.x + Math.cos(b) * d * R * 1.15; v[i * 3 + 1] = tam.y + (((y + 1 + t * 0.012 * s) % 2) - 1) * R; v[i * 3 + 2] = tam.z + Math.sin(b) * d * R * 1.15 + Math.sin(t * 0.4 + f) * R * 0.04; }); g.attributes.position.needsUpdate = true; } };
}

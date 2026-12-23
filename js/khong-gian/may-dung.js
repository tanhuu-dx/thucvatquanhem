// Máy dựng cảnh 3D dùng chung: khung nhìn, ánh sáng, xoay và phóng, chốt đánh dấu, tự giảm chất lượng khi máy chậm.
import { T, V, kep, tron, buoc, ngau, xoaKhoi } from './do-nghe.js';
import { dungDom, dungBui } from './dom-dom.js';
import { itChuyenDong } from '../loi/hoat-canh.js';

export const coWebgl = () => { try { const c = document.createElement('canvas'); return !!c.getContext('webgl2'); } catch { return false; } };

// Phòng ánh sáng mềm để vật liệu bóng có cái mà phản chiếu
export function moiTruong(may) {
  const s = new T.Scene(), hop = (mau, manh, w, h, x, y, z) => { const k = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(mau).multiplyScalar(manh), side: T.DoubleSide })); k.position.set(x, y, z); k.lookAt(0, 0, 0); s.add(k); };
  s.add(new T.Mesh(new T.SphereGeometry(40, 16, 12), new T.MeshBasicMaterial({ color: '#6f8f86', side: T.BackSide })));
  hop('#fff6df', 5, 14, 9, 4, 14, 6); hop('#dff1ff', 2.4, 8, 14, -15, 4, 4); hop('#ffe2b8', 1.8, 8, 12, 15, 2, -3); hop('#3d5a40', 1, 30, 30, 0, -14, 0);
  const p = new T.PMREMGenerator(may), e = p.fromScene(s, 0.03).texture; p.dispose(); xoaKhoi(s); return e;
}

export function dungMay(cho, moDul, { tt, khiChon, khiDung, khiLam }) {
  const may = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  may.toneMapping = T.NeutralToneMapping; may.toneMappingExposure = 1.05;
  may.shadowMap.enabled = true; may.shadowMap.type = T.PCFShadowMap;
  const vai = may.domElement; vai.className = 'vai'; vai.setAttribute('aria-hidden', 'true');
  const lopChot = document.createElement('div'); lopChot.className = 'lop-chot';
  const lopDem = document.createElement('div'); lopDem.className = 'lop-dem';
  cho.append(lopDem, vai, lopChot);

  const canh = new T.Scene(); canh.environment = moiTruong(may); canh.environmentIntensity = 0.55;
  const mat = new T.PerspectiveCamera(34, 1, 0.1, 300);
  const nang = new T.DirectionalLight('#fff3d6', 2.3); nang.position.set(6, 11, 8); nang.castShadow = true; nang.shadow.mapSize.set(1024, 1024); nang.shadow.bias = -0.0006; nang.shadow.normalBias = 0.03;
  const troi = new T.HemisphereLight('#e8f6ff', '#6a5a3c', 0.7), vien = new T.DirectionalLight('#bfe8ff', 0.9); vien.position.set(-7, 4, -8);
  canh.add(nang, nang.target, troi, vien);
  const bongRong = r => { const c = nang.shadow.camera; c.left = c.bottom = -r; c.right = c.top = r; c.near = 0.5; c.far = 60; c.updateProjectionMatrix(); }; bongRong(8);

  const it = itChuyenDong();
  const nguCanh = { T, canh, may, mat, nang, troi, vien, ngau, bongRong, tt, mayTinh: innerWidth > 900,
    dem(k) { lopDem.style.opacity = k; canh.environmentIntensity = tron(0.55, 0.16, k); } };
  const c = moDul(nguCanh);
  const dk = new T.OrbitControls(mat, vai);
  dk.enableDamping = true; dk.dampingFactor = 0.08; dk.enablePan = false; dk.rotateSpeed = 0.7; dk.maxPolarAngle = c.gioiHan ?? Math.PI * 0.62; dk.minPolarAngle = 0.15;

  // Khung nhìn: tâm, hướng, bán kính vật cần thấy; tự lùi xa khi màn hình hẹp
  const khoang = r => r / Math.sin(T.MathUtils.degToRad(mat.fov / 2)) / Math.min(1, mat.aspect * 1.02);
  const layO = o => (typeof o === 'function' ? o() : Array.isArray(o) ? V(...o) : o);
  let bay = null, nhin = c.goc, tuXoay = !it;
  function toi(g, ngay) {
    nhin = g;
    const tam = layO(g.nhin ?? g.o), h = g.huong ? V(...g.huong).normalize() : mat.position.clone().sub(dk.target).normalize(), xa = khoang(g.r);
    const dich = tam.clone().addScaledVector(h, xa);
    dk.minDistance = khoang(c.goc.r) * (c.ganNhat ?? 0.22); dk.maxDistance = khoang(c.goc.r) * 1.35;
    if (ngay || it) { mat.position.copy(dich); dk.target.copy(tam); bay = null; } else bay = { p0: mat.position.clone(), t0: dk.target.clone(), g, h, xa, k: 0 };
    veTiep();
  }
  // Đang bay mà người dùng chạm vào thì nhường tay người dùng
  dk.addEventListener('start', () => { bay = null; tuXoay = false; });
  dk.addEventListener('change', () => veTiep());

  // Đom đóm Đốm bay quanh phần đang xem, cùng bụi sáng lơ lửng cho cảnh có chiều sâu
  const domDom = tt.tinh ? null : dungDom(c.goc.r), bui = tt.tinh ? null : dungBui(c.goc.r, layO(c.goc.nhin), nguCanh.mayTinh ? 90 : 45); let domToi = null;
  if (domDom) canh.add(domDom.nhom, bui.nhom);

  // Chốt đánh dấu
  const chot = Object.entries(c.diem ?? {}).map(([id, d], i) => {
    const b = document.createElement('button'), ten = tt.diem.find(x => x.id === id)?.ten ?? id;
    b.type = 'button'; b.className = 'chot'; b.tabIndex = -1; b.setAttribute('aria-hidden', 'true'); b.dataset.id = id;
    b.innerHTML = '<span class="cham3"></span><span class="ten3"></span>'; b.lastChild.textContent = ten;
    b.addEventListener('click', () => khiChon(id)); lopChot.append(b);
    return { id, d, b, v: V(), i, rong: 0 };
  });
  let dangChon = null;
  function datChot() {
    const w = cho.clientWidth, h = cho.clientHeight, da = [];
    if (!chot[0]?.rong) chot.forEach(x => { x.rong = x.b.lastChild.offsetWidth; });
    const thay = [...chot].sort((a, b) => (b.id === dangChon) - (a.id === dangChon)).filter(x => {
      x.v.copy(layO(x.d.o)).project(mat); x.px = (x.v.x + 1) / 2 * w; x.py = (1 - x.v.y) / 2 * h;
      const an = x.v.z > 1 || x.px < 8 || x.py < 8 || x.px > w - 8 || x.py > h - 8 || x.d.an?.();
      x.b.style.transform = `translate(${x.px.toFixed(1)}px,${x.py.toFixed(1)}px)`; x.b.classList.toggle('mat', !!an); return !an;
    });
    // Tên phần: thử đặt bên phải, rồi bên trái; đè lên chốt hay tên khác thì chỉ để lại chấm
    for (const x of thay) {
      const o = [[x.px + 13, x.py - 15, x.px + x.rong + 24, x.py + 15], [x.px - x.rong - 24, x.py - 15, x.px - 13, x.py + 15]];
      const duoc = k => k[0] > 2 && k[2] < w - 2 && !da.some(q => q[0] < k[2] && q[2] > k[0] && q[1] < k[3] && q[3] > k[1]) && !thay.some(y => y !== x && y.px + 11 > k[0] && y.px - 11 < k[2] && y.py + 11 > k[1] && y.py - 11 < k[3]);
      let i = o.findIndex(duoc); if (i < 0 && x.id === dangChon) i = o[0][2] < w ? 0 : 1;
      x.b.classList.toggle('trai', i === 1); x.b.classList.toggle('gon', i < 0); if (i >= 0) da.push(o[i]);
    }
  }

  // Chạm thẳng lên hình: cảnh có phản ứng riêng thì theo cảnh, không thì chọn chốt gần ngón tay nhất
  let nhan = null; const tia = new T.Raycaster();
  vai.addEventListener('pointerdown', e => { nhan = e.isPrimary ? [e.clientX, e.clientY] : null; });
  vai.addEventListener('pointerup', e => {
    if (!nhan || Math.hypot(e.clientX - nhan[0], e.clientY - nhan[1]) > 7) return; nhan = null;
    const k = vai.getBoundingClientRect(), x = e.clientX - k.left, y = e.clientY - k.top;
    if (c.cham) { tia.setFromCamera(new T.Vector2(x / k.width * 2 - 1, 1 - y / k.height * 2), mat); const ten = c.cham(tia); if (ten) { chayTam(); khiLam?.(ten); veTiep(); return; } }
    const gan = chot.filter(q => !q.b.classList.contains('mat')).map(q => [Math.hypot(q.px - x, q.py - y), q.id]).sort((a, b) => a[0] - b[0])[0]; if (gan && gan[0] < 64) khiChon(gan[1]);
  });

  // Cảnh đang đứng yên mà bé bấm một việc: cho chạy đủ để thấy việc đó rồi dừng lại
  let tamChay = 0; const chayTam = () => { if (!chay || tamChay) { chay = true; tamChay = t + 11; } };

  // Vòng vẽ
  let chay = !it, t = 0, truoc = 0, hen = 0, conVe = 0, tiLe = Math.min(devicePixelRatio, 2), cham = 0, dem = 0, song = true, thay = true, veHinh = true, w0 = 0, h0 = 0;
  const mucTieu = { ...tt.s }, s = { ...tt.s };
  function co() {
    const w = cho.clientWidth, h = cho.clientHeight; if (!w || !h) return;
    const dau = !w0; w0 = w; h0 = h; may.setPixelRatio(tiLe); may.setSize(w, h, false); mat.aspect = w / h; mat.updateProjectionMatrix();
    if (dau) { toi(c.goc, true); if (!it && !tt.tinh) { const p = mat.position.clone().sub(dk.target); mat.position.copy(dk.target).addScaledVector(p, 1.35); toi(c.goc); } } else toi(nhin, true);
  }
  function khung(gio) {
    hen = 0; if (!song) return;
    const that = truoc ? (gio - truoc) / 1000 : 0.016, dt = Math.min(0.05, that); truoc = gio;
    for (const k in mucTieu) s[k] = Math.abs(mucTieu[k] - s[k]) < 1e-3 || it ? mucTieu[k] : s[k] + (mucTieu[k] - s[k]) * Math.min(1, dt * (tt.mem?.[k] ?? 4));
    const dang = Object.keys(mucTieu).some(k => s[k] !== mucTieu[k]);
    if (chay) t += dt; if (tamChay && t > tamChay) { tamChay = 0; chay = false; }
    if (bay) { bay.k = Math.min(1, bay.k + dt / 1.1); const k = buoc(0, 1, bay.k), dich = layO(bay.g.nhin ?? bay.g.o).clone(); dk.target.lerpVectors(bay.t0, dich, k); mat.position.lerpVectors(bay.p0, dich.addScaledVector(bay.h, bay.xa), k); if (bay.k === 1) bay = null; }
    else if (tuXoay && chay && !dangChon && !c.dungYen) { const p = mat.position.clone().sub(dk.target); p.applyAxisAngle(V(0, 1, 0), Math.cos(t * 0.35) * dt * 0.07); mat.position.copy(dk.target).add(p); }
    dk.update(); c.capNhat?.(t, chay ? dt : 0, s, mucTieu); mat.updateMatrixWorld(); datChot();
    if (domDom) { const d = c.diem?.[domToi ?? dangChon]; domDom.capNhat(t, dt, d && !d.an?.() ? layO(d.o) : null, layO(c.goc.nhin), mat, dk.target); bui.capNhat(t); }
    if (veHinh) may.render(canh, mat);
    if (++dem === 1) khiDung?.();
    // Máy chậm: hạ độ nét rồi tắt bóng đổ
    if (that < 0.4 && dem > 20) { cham = that > 0.034 ? cham + 1 : Math.max(0, cham - 0.5); if (cham > 40) { cham = 0; if (tiLe > 0.8) { tiLe = Math.max(0.75, tiLe * 0.75); may.setPixelRatio(tiLe); may.setSize(w0, h0, false); } else if (nang.castShadow) nang.castShadow = false; } }
    if (chay || bay || dang || conVe-- > 0) hen ||= requestAnimationFrame(khung); else truoc = 0;
  }
  function veTiep() { conVe = 24; if (song && thay && w0) hen ||= requestAnimationFrame(khung); }
  const quanSat = new ResizeObserver(() => { if (cho.clientWidth !== w0 || cho.clientHeight !== h0) { co(); veTiep(); } }); quanSat.observe(cho);
  const anHien = () => { thay = !document.hidden; truoc = 0; if (thay) veTiep(); else { cancelAnimationFrame(hen); hen = 0; } };
  document.addEventListener('visibilitychange', anHien);
  document.fonts?.ready.then(() => { chot.forEach(x => { x.rong = 0; }); veTiep(); });

  return {
    chon(id) { dangChon = id; chot.forEach(x => x.b.classList.toggle('chon', x.id === id)); const d = c.diem[id]; toi(d ? { nhin: d.nhin ?? d.o, huong: d.huong, r: d.r ?? c.goc.r * 0.55 } : c.goc); },
    dat(k, v) { mucTieu[k] = v; veTiep(); },
    dom(id) { domToi = id; veTiep(); },
    lanVao(id) { const d = c.diem[id]; dangChon = id; toi({ nhin: d?.o ?? c.goc.nhin, r: (d?.r ?? c.goc.r) * 0.3 }); dk.minDistance = 0.1; },
    thay: id => !c.diem[id]?.an?.(),
    lam(ten) { const r = c.lam?.[ten]?.(s); chayTam(); veTiep(); return r; },
    tin: () => c.tin?.(mucTieu, s),
    phong(k) { bay = null; const p = mat.position.clone().sub(dk.target), l = kep(p.length() * k, dk.minDistance, dk.maxDistance); mat.position.copy(dk.target).add(p.setLength(l)); veTiep(); },
    xoay(goc) { bay = null; tuXoay = false; const p = mat.position.clone().sub(dk.target).applyAxisAngle(V(0, 1, 0), goc); mat.position.copy(dk.target).add(p); veTiep(); },
    veLai() { dangChon = null; chot.forEach(x => x.b.classList.remove('chon')); toi(c.goc); },
    chay(b) { chay = b; tamChay = 0; truoc = 0; veTiep(); }, dangChay: () => chay && !tamChay,
    // Dành cho bài kiểm và chụp ảnh: đặt thẳng trạng thái rồi vẽ một khung
    chup(tt2 = {}, giay = 3, g) { tamChay = 0; Object.assign(mucTieu, tt2); Object.assign(s, tt2); chay = false; tuXoay = false; toi(g ?? c.goc, true); for (let i = 0; i < giay * 20; i++) c.capNhat?.(t += 0.05, 0.05, s, mucTieu); dk.update(); mat.updateMatrixWorld(); datChot(); if (domDom) { const d = c.diem?.[domToi ?? dangChon]; for (let i = 0; i < 60; i++) domDom.capNhat(t + i * 0.05, 0.05, d ? layO(d.o) : null, layO(c.goc.nhin), mat, dk.target); bui.capNhat(t); } may.render(canh, mat); },
    // Cũng cho bài kiểm: tính ngay một khung mà không vẽ, để kiểm nhanh trên máy không có card đồ họa
    tinhNgay() { veHinh = false; Object.assign(s, mucTieu); canh.updateMatrixWorld(); c.capNhat?.(t, 0, s, mucTieu); canh.updateMatrixWorld(); if (nhin && dangChon) toi(nhin, true); dk.update(); mat.updateMatrixWorld(); datChot(); },
    huy() { song = false; cancelAnimationFrame(hen); quanSat.disconnect(); document.removeEventListener('visibilitychange', anHien); dk.dispose(); xoaKhoi(canh); canh.environment?.dispose(); may.dispose(); may.forceContextLoss(); cho.replaceChildren(); },
  };
}

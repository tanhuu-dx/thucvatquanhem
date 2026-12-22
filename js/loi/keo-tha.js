// Kéo thả dùng chung. Luôn có cách thay thế: chạm (hoặc Enter) chọn vật, rồi chạm đích.
// vat: các nút; đích: phần tử có thuộc tính data-dich nằm trong khung.
export function keoTha({ khung, khiTha, khiChon }) {
  let chon = null, keo = null, boQuaClick = false;
  const boChon = () => { chon?.setAttribute('aria-pressed', 'false'); chon = null; khung.classList.remove('dang-chon'); };
  const dichTai = (x, y) => document.elementFromPoint(x, y)?.closest('[data-dich]');

  khung.addEventListener('pointerdown', e => {
    boQuaClick = false;
    const vat = e.target.closest('[data-vat]');
    if (!vat || vat.disabled || e.button) return;
    keo = { vat, x: e.clientX, y: e.clientY, bong: null, id: e.pointerId };
  });
  const diChuyen = e => {
    if (!khung.isConnected) return go();
    if (!keo || e.pointerId !== keo.id) return;
    if (!keo.bong) {
      if (Math.hypot(e.clientX - keo.x, e.clientY - keo.y) < 8) return;
      const o = keo.vat.getBoundingClientRect();
      keo.bong = keo.vat.cloneNode(true);
      keo.bong.classList.add('bong-keo');
      keo.bong.style.width = `${o.width}px`;
      document.body.append(keo.bong);
      keo.vat.classList.add('dang-keo');
      khung.classList.add('dang-chon');
    }
    keo.bong.style.transform = `translate(${e.clientX}px,${e.clientY}px) translate(-50%,-60%)`;
    const d = dichTai(e.clientX, e.clientY);
    khung.querySelectorAll('.dich-sang').forEach(x => x !== d && x.classList.remove('dich-sang'));
    d?.classList.add('dich-sang');
  };
  const ketThuc = e => {
    if (!keo || e.pointerId !== keo.id) return;
    const { vat, bong } = keo;
    keo = null;
    if (!bong) return;
    bong.remove();
    vat.classList.remove('dang-keo');
    khung.querySelectorAll('.dich-sang').forEach(x => x.classList.remove('dich-sang'));
    boQuaClick = true;
    boChon();
    const d = e.type === 'pointerup' && dichTai(e.clientX, e.clientY);
    khung.classList.remove('dang-chon');
    if (d && khung.contains(d)) khiTha(vat, d);
  };
  function go() {
    removeEventListener('pointermove', diChuyen);
    removeEventListener('pointerup', ketThuc);
    removeEventListener('pointercancel', ketThuc);
    keo?.bong?.remove();
    keo = null;
  }
  addEventListener('pointermove', diChuyen);
  addEventListener('pointerup', ketThuc);
  addEventListener('pointercancel', ketThuc);

  khung.addEventListener('click', e => {
    if (boQuaClick && e.detail) { boQuaClick = false; return; }
    const vat = e.target.closest('[data-vat]'), dich = e.target.closest('[data-dich]');
    if (vat && !vat.disabled) {
      const cu = chon;
      boChon();
      if (cu !== vat) { chon = vat; vat.setAttribute('aria-pressed', 'true'); khung.classList.add('dang-chon'); khiChon?.(vat); }
    } else if (dich && chon) {
      const v = chon;
      boChon();
      khiTha(v, dich);
    }
  });
}

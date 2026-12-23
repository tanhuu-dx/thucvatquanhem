// Trạm 2.6: chọn kiểu rễ cho cây đứng trên bùn khi sóng vào, rồi xem rễ thở làm việc lúc nước lên, nước xuống.
import { lam, nut, nutChinh, nhomChon, thanhKeo, hoi, chay, nen, nhan, cay } from './chung-kp.js';
import { keng, ngo, vui } from '../loi/am-thanh.js';

const RE = {
  coc: '<path d="M0 0V44" stroke="#9a6b3c" stroke-width="13" fill="none"/>',
  chum: [-34, -20, -7, 7, 20, 34].map(d => `<path d="M0 -4Q${d * 0.5} 6 ${d} 22" stroke="#9a6b3c" stroke-width="5" fill="none"/>`).join(''),
  chong: [-92, -62, -34, 34, 62, 92].map((d, i) => `<path d="M0 ${-62 + (i % 3) * 8}Q${d * 0.75} -52 ${d} 34" stroke="#9a6b3c" stroke-width="10" fill="none"/>`).join('') + '<path d="M0 0V-40" stroke="#9a6b3c" stroke-width="14" fill="none"/>',
};
const than = tuoi => `<path d="M0 0V-130" stroke="#8a6a4c" stroke-width="22" fill="none"/>${[[-52, -148, 46], [52, -148, 46], [0, -176, 56], [0, -132, 44]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.72}" fill="${tuoi}"/>`).join('')}`;
export default function dungTrenBun(khung, { thamSo: c, xong }) {
  const k = lam(khung, { moDau: c.moDau, dau: c.viec }); let re = null; const da = new Set();
  function ve(goc = 0, song = 0) {
    k.ve(re ? `Cây có ${c.re.find(r => r.id === re).chu.toLowerCase()}${goc > 25 ? ', đã đổ nghiêng' : ''}` : 'Bãi bùn ven sông, chưa có cây', nen('#bfe6f7', '#6f5a48', 246) + `<path d="M0 ${246 - song * 34}Q160 ${232 - song * 62} 320 ${246 - song * 26}T640 ${246 - song * 30}V262H0z" fill="#4f9fc4" opacity=".85"/>` + (re ? `<g transform="translate(320 250) rotate(${goc})">${re === 'chong' ? `<g transform="translate(0 -36)">${than('#4f9a4a')}</g>` : than('#4f9a4a')}${RE[re]}</g>` : nhan(320, 200, 'Cây sẽ đứng ở đây', 24)));
  }
  const chon = nhomChon(c.re, r => { re = r.id; keng(520, 0.1); ve(); k.noi(r.noi); song.disabled = false; });
  const song = nutChinh(c.nutSong, () => {
    const r = c.re.find(x => x.id === re), vung = re === 'chong'; song.disabled = true; chon.forEach(b => { b.disabled = true; }); k.noi(c.dangSong);
    chay(k, 14, 90, u => ve(vung ? Math.sin(u * 9) * 2 * (1 - u) : u * 34, Math.sin(u * Math.PI)), () => {
      chon.forEach(b => { b.disabled = false; }); k.noi(r.kq); da.add(re);
      if (!vung) { ngo(); return; }
      vui(); k.viec(''); k.bay(nutChinh(c.nutTho, tho));
    });
  });
  song.disabled = true; k.bay(chon, song); ve();

  function tho() {
    let coTho = false, muc = 0; const thu = new Set();
    const veT = () => {
      const y = 262 - muc * 26, ngat = !coTho;
      k.ve(`Nước mức ${muc}, cây ${coTho ? 'có rễ thở' : 'không có rễ thở'}`, nen('#bfe6f7', '#5d4a3b', 262) + `<g ${ngat ? 'style="filter:sepia(.75) saturate(.7)"' : ''}><g transform="translate(320 266)">${than(ngat ? '#a8a04c' : '#4f9a4a')}<path d="M-230 22Q0 4 230 22M0 4L0 40" stroke="#9a6b3c" stroke-width="10" fill="none"/></g></g>` + (coTho ? [-220, -178, -136, -94, -52, 52, 94, 136, 178, 220].map((x, i) => { const h = 46 + (i % 3) * 9; return `<path d="M${320 + x - 8} 284L${320 + x} ${264 - h}L${320 + x + 8} 284z" fill="#a07a56"/>` + (264 - h < y ? `<circle cx="${320 + x}" cy="${252 - h}" r="6" fill="#d9f3ff"/>` : ''); }).join('') : '') + (muc ? `<rect y="${y}" width="640" height="${262 - y}" fill="#4f9fc4" opacity=".55"/>` : '') + nhan(100, 40, muc ? muc > 2 ? 'Nước lên cao' : 'Nước đang lên' : 'Nước rút', 24));
    };
    veT(); k.noi(c.tho.moDau); k.viec(c.tho.viec);
    k.keo(thanhKeo('Mực nước', { max: 3, chu: v => `Nước ${v}/3`, khi: v => { muc = v; veT(); keng(360 - v * 40, 0.1); if (coTho) { thu.add(v); k.noi(v === 0 ? c.tho.rut : v === 3 ? c.tho.ngap : c.tho.len); if (thu.has(3) && thu.has(0)) k.bay(nutChinh(c.tho.nutHoi, () => hoi(k, c.hoi, () => { k.san.querySelector('svg').innerHTML += cay('ban', 540, 262, 150); xong(); }))); } } }));
    k.bay(nut(c.tho.nut, () => { coTho = true; veT(); vui(); k.noi(c.tho.co); k.bay(); }));
  }
}

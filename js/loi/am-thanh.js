// Âm hiệu bằng Web Audio; đọc to bằng giọng thu sẵn, câu nào chưa thu thì dùng giọng Việt của máy. Không tự phát khi mới mở trang.
import { lay, sua } from './luu-tru.js';
import { ghiThu } from './huy-hieu.js';
import { tepDoc, phat, dungGiong, dangPhat } from './giong-doc.js';
let ngu;
export const batTieng = () => lay().tieng;
export function doiTieng() { sua(d => { d.tieng = !d.tieng; }); if (!batTieng()) dung(); }

export function keng(cao = 660, dai = 0.15) {
  if (!batTieng()) return;
  try {
    ngu ??= new AudioContext();
    const o = ngu.createOscillator(), g = ngu.createGain(), t = ngu.currentTime;
    o.frequency.value = cao;
    g.gain.setValueAtTime(0.12, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dai);
    o.connect(g).connect(ngu.destination);
    o.start(t); o.stop(t + dai);
  } catch { /* máy không có âm thanh */ }
}

const giongViet = () => window.speechSynthesis?.getVoices().find(v => v.lang.replace('_', '-').toLowerCase().startsWith('vi'));
// Nút loa luôn được dựng sẵn; CSS ẩn khi máy chưa có giọng Việt, nên không phải vẽ lại màn hình đang chơi.
const danhDau = () => document.documentElement.toggleAttribute('data-co-giong', !!giongViet());
danhDau();
window.speechSynthesis?.addEventListener('voiceschanged', danhDau);
export const dangDoc = () => dangPhat() || !!window.speechSynthesis?.speaking;
export function dung() { dungGiong(); window.speechSynthesis?.cancel(); }
export async function doc(cau, ai = 'dan') {
  if (!batTieng()) return;
  dung();
  const tep = tepDoc(ai, cau); if (tep.length && await phat(tep)) return;
  const giong = giongViet(); if (!giong) return;
  const u = new SpeechSynthesisUtterance(cau);
  u.voice = giong; u.lang = giong.lang; u.rate = 0.9;
  speechSynthesis.speak(u);
}
// Lần thử chưa đúng chỉ được tính vào huy hiệu "Dám thử lại" khi bé làm tiếp tới lúc xong, mỗi hoạt động tối đa 2
let chua = 0;
export const vui = () => { if (chua) ghiThu(Math.min(2, chua)); chua = 0; [523, 659, 784].forEach((c, i) => setTimeout(() => keng(c, 0.25), i * 110)); };
export const ngo = () => { chua++; keng(330, 0.12); setTimeout(() => keng(262, 0.18), 120); };

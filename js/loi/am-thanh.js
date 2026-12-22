// Âm hiệu bằng Web Audio; đọc to chỉ bằng giọng Việt. Không tự phát khi mới mở trang.
import { lay, sua } from './luu-tru.js';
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
export const docDuoc = () => !!giongViet();
export function khiCoGiong(ham) { window.speechSynthesis?.addEventListener('voiceschanged', ham, { once: true }); }
export function dung() { window.speechSynthesis?.cancel(); }
export function doc(cau) {
  const giong = giongViet();
  if (!giong || !batTieng()) return;
  dung();
  const u = new SpeechSynthesisUtterance(cau);
  u.voice = giong; u.lang = giong.lang; u.rate = 0.9;
  speechSynthesis.speak(u);
}
// TODO: ưu tiên tệp thu âm am-thanh/loi-doc/<ma>.mp3 khi có lời thoại trạm

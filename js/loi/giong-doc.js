// Giọng thu sẵn: am-thanh/<người nói>/<mã>.mp3, mã tính từ chính câu chữ nên sửa lời thì tệp cũ tự thôi được dùng.
// Tệp do cong-cu/nhan-giong.py ghép vào. Chỉ tải khi bé bấm nút Nghe.
const gon = c => c.normalize('NFC').replace(/\s+/g, ' ').trim();
export function maDoc(ai, cau) { // phải giống hệt ma_doc trong cong-cu/loi_chung.py
  let h = 0x811c9dc5; const s = `${ai}|${gon(cau)}`;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 0x01000193) >>> 0;
  return h.toString(16).padStart(8, '0');
}
let co = new Set();
export const sanSang = fetch('am-thanh/danh-sach.json').then(r => (r.ok ? r.json() : [])).then(d => { co = new Set(d); }).catch(() => { /* chưa có giọng thu */ });

// Các tệp cần phát cho một câu. Câu do trang ghép từ nhiều mẩu thì tìm từng cụm dài nhất đã thu;
// tên gọi đứng đầu câu có thể thiếu, nhưng phải đọc được từ 60% câu trở lên mới phát.
export function tepDoc(ai, cau) {
  cau = gon(cau); if (!co.size || !cau) return [];
  const thu = c => { const m = `${ai}-${maDoc(ai, c)}`; return co.has(m) ? `am-thanh/${ai}/${m.slice(ai.length + 1)}.mp3` : null; };
  const ca = thu(cau); if (ca) return [ca];
  const cum = cau.split(/(?<=[.!?…:]["”]?) /), ra = []; let duoc = 0;
  for (let i = 0; i < cum.length;) {
    let j = cum.length, t = null, c = '';
    for (; j > i; j--) { c = cum.slice(i, j).join(' '); t = thu(c); if (t) break; }
    if (t) { ra.push(t); duoc += c.length; i = j; } else i++;
  }
  return duoc >= cau.length * 0.6 ? ra : [];
}

let ngu, luot = 0, nguon = [], den = 0;
// Đang tải hoặc đang phát. Có giờ hẹn nên mạng treo hay máy chưa cho phát tiếng cũng không làm phim đứng chờ mãi
export const dangPhat = () => Date.now() < den && ngu?.state === 'running';
export function dungGiong() { luot++; den = 0; nguon.forEach(n => { try { n.stop(); } catch { /* đã dừng */ } }); nguon = []; }
// Trả về false khi không tải được tệp nào, để nơi gọi dùng giọng của máy
export async function phat(tep) {
  dungGiong(); const l = luot;
  den = Date.now() + 4000;
  try {
    ngu ??= new AudioContext(); ngu.resume(); // phải gọi ngay trong cú chạm thì iPhone mới cho phát
    const am = await Promise.all(tep.map(async t => { const r = await fetch(t); if (!r.ok) throw new Error(t); return ngu.decodeAudioData(await r.arrayBuffer()); }));
    if (l !== luot) return true;
    let luc = ngu.currentTime + 0.03;
    for (const a of am) { const n = ngu.createBufferSource(); n.buffer = a; n.connect(ngu.destination); n.start(luc); luc += a.duration + 0.25; nguon.push(n); }
    den = Date.now() + (luc - 0.25 - ngu.currentTime) * 1000;
    return true;
  } catch { if (l !== luot) return true; den = 0; return false; }
}

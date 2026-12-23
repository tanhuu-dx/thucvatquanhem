// Chạy: node kiem-tra/du-lieu.js  (đủ trường, tệp được nhắc tới đều tồn tại, câu cho bé không quá dài)
const fs = require('fs'), path = require('path');
const goc = path.resolve(__dirname, '..'), co = p => fs.existsSync(path.join(goc, p));
const doc = p => JSON.parse(fs.readFileSync(path.join(goc, p), 'utf8'));
const loi = [], nhac = [];
const can = (dk, cau) => dk || loi.push(cau);
const ma = new Set([...fs.readFileSync(path.join(goc, 'docs/CHUONG_TRINH.md'), 'utf8').matchAll(/\b(?:TNXH|KH)\d-[A-Z]+-\d\d\b/g)].map(m => m[0]));
for (const v of doc('noi-dung/ban-do.json').vung) for (const t of v.tram) {
  const p = `noi-dung/tram/${t.id}.json`;
  if (!t.sanSang) continue;
  if (!co(p)) { loi.push(`thiếu ${p}`); continue; }
  const d = doc(p), o = s => `${t.id}: ${s}`;
  for (const k of ['ten', 'yeuCauCanDat', 'toMo', 'doan', 'khamPha', 'voLe', 'choi', 'ngoaiDoi', 'camOn', 'qua', 'viSaoNua', 'daoSau', 'nguon', 'duyet']) can(d[k], o(`thiếu trường ${k}`));
  can(d.id === t.id && d.ten === t.ten, o('mã hoặc tên lệch với bản đồ'));
  d.yeuCauCanDat.forEach(m => can(ma.has(m), o(`mã lạ ${m}`)));
  can(d.doan.luaChon.length === d.doan.nhinLai.length, o('đoán và nhìn lại lệch số'));
  can(d.doan.luaChon.length === 3 && d.doan.dap?.length === 3 && d.doan.luaChon[d.doan.dung], o('đoán: cần 3 lựa chọn, 3 lời đáp và ý đúng')); d.doan.luaChon.forEach((c, i) => { can(co(`tranh/doan/${t.id}-${i}.webp`), o(`thiếu hình đoán ${i}`)); if (c.length > 28) nhac.push(o(`lựa chọn dài: ${c}`)); });
  can(co(`tranh/canh/${d.toMo.canh}.webp`), o('thiếu cảnh'));
  can(co(`js/kham-pha/${d.khamPha.module}.js`), o('thiếu hoạt động khám phá'));
  can(co(`js/tro-choi/${d.choi.loai}.js`), o('thiếu trò chơi'));
  can(d.nguon.length >= 2, o('cần ít nhất 2 nguồn'));
  can(d.viSaoNua.length >= 3 && d.viSaoNua.length <= 5, o('cần 3–5 câu vì sao'));
  const chu = d.daoSau.join(' ').split(/\s+/).length; can(chu >= 140 && chu <= 320, o(`đào sâu ${chu} chữ`));
  can(d.ngoaiDoi.anToan, o('thiếu lời dặn an toàn'));
  for (const de of [d.choi.deBe, d.choi.deLon]) for (const m of de?.mon ?? []) { const gio = de.gio ?? d.choi.gio, tm = d.choi.thuMuc ?? "mon";
    can(co(`tranh/${tm}/${m.id}.webp`), o(`thiếu tranh ${m.id}`));
    if (m.gio) m.gio.forEach(g => can(gio.some(x => x.id === g), o(`giỏ lạ ${g}`)));
  }
  if (d.choi.loai === 'sap-thu-tu') for (const de of [d.choi.deBe, d.choi.deLon]) (de?.buoc ?? []).forEach((b, i, ds) => {
    can(i === ds.length - 1 || b.quaMuon, o(`bước "${b.ten}" thiếu lời khi đặt quá muộn`)); can(i === 0 || b.quaSom, o(`bước "${b.ten}" thiếu lời khi đặt quá sớm`));
  });
  for (const c of [...d.qua.theCay, d.qua.cayVuon]) { can(co(`noi-dung/cay/${c}.json`), o(`thiếu thẻ ${c}`)); can(co(`tranh/cay/${c}.webp`) && co(`tranh/cay/${c}-vuon.webp`), o(`thiếu ảnh cây ${c}, chạy node cong-cu/chup-cay.js ${c}`)); }
  const be = [...(d.voLe.be ?? []), ...d.toMo.loi.map(l => l.cau.be ?? l.cau)].join(' ');
  for (const c of be.split(/[.!?:]\s*/)) if (c.trim().split(/\s+/).length > 12) nhac.push(o(`câu dài cho bé: ${c.trim()}`));
}
for (const f of fs.readdirSync(path.join(goc, 'noi-dung/cay'))) { const c = doc(`noi-dung/cay/${f}`); for (const k of ['id', 'ten', 'moTa', 'noiSong', 'batNgo', 'nguon']) can(c[k], `${f}: thiếu ${k}`); }
const kp = doc('noi-dung/kham-pha/danh-sach.json');
for (const c of kp.canh) {
  const p = `noi-dung/kham-pha/${c.id}.json`, o = s => `khám phá ${c.id}: ${s}`; if (!co(p)) { loi.push(`thiếu ${p}`); continue; } const d = doc(p);
  can(co(`js/khong-gian/canh/${c.id}.js`), o('thiếu cảnh 3D')); can(co(`tranh/kham-pha/${c.id}.webp`), o('thiếu ảnh bìa, chạy node cong-cu/chup-tranh.js')); can(kp.nhom.some(n => n.canh.includes(c.id)), o('chưa xếp vào nhóm nào'));
  can(d.ten === c.ten && d.diem.map(x => x.id).join() === c.diem.join(), o('tên hoặc các phần lệch với danh-sach.json')); can(d.nguon.length >= 2, o('cần ít nhất 2 nguồn')); can(d.duyet, o('thiếu trường duyet'));
  for (const x of d.diem) { can((x.be && x.lon) || x.tung?.every(t => t.be && t.lon), o(`phần ${x.id} thiếu lời`)); can(!x.toi || kp.canh.some(k => k.id === x.toi), o(`lối đi lạ ${x.toi}`)); for (const t of x.tung ?? [x]) for (const cau of t.be.split(/[.!?:]\s*/)) if (cau.trim().split(/\s+/).length > 14) nhac.push(o(`câu dài cho bé: ${cau.trim()}`)); }
  for (const x of d.ds?.cay ?? []) can(co(`tranh/${x.tranh}`), o(`thiếu tranh ${x.tranh}`));
}
for (const [t, ma] of Object.entries(kp.tram)) can(co(`noi-dung/tram/${t}.json`) && (ma.startsWith('chuyen-') ? doc('noi-dung/kham-pha/tham-hiem.json').chuyen.some(c => c.id === ma.slice(7)) : kp.canh.some(c => c.id === ma)), `danh-sach.json: lối 3D của trạm ${t} trỏ tới ${ma} không có`);
const dsTep = new Set(doc('danh-sach-tep.json'));
// Chuyến thám hiểm: việc của mỗi chặng phải trỏ tới phần, nút có thật trong cảnh
const th = doc('noi-dung/kham-pha/tham-hiem.json');
for (const c of kp.canh) { const d = doc(`noi-dung/kham-pha/${c.id}.json`), o = s => `khám phá ${c.id}: ${s}`; for (const x of d.diem) can(x.vi, o(`phần ${x.id} thiếu lời ví von`)); can(d.do?.length, o('thiếu câu Đố em')); for (const q of d.do ?? []) { can(q.chon[q.dung] && q.giai, o(`câu đố "${q.hoi}" sai đáp án`)); can(!q.xem || d.diem.some(x => x.id === q.xem), o(`câu đố trỏ tới phần lạ ${q.xem}`)); for (const k in q.dat) can(d.dieuKhien.some(x => x.id === k), o(`câu đố trỏ tới nút lạ ${k}`)); } }
for (const c of th.chuyen) { can(c.nha && c.ket && kp.canh.some(x => x.id === c.anh), `chuyến ${c.id}: thiếu lời kết, việc ngoài đời hoặc ảnh`); c.buoc.forEach((b, i) => { const o = s => `chuyến ${c.id} chặng ${i + 1}: ${s}`; if (!kp.canh.some(x => x.id === b.canh)) return can(false, o(`không có cảnh ${b.canh}`)); const d = doc(`noi-dung/kham-pha/${b.canh}.json`), k = b.can, nut = x => d.dieuKhien?.some(q => q.id === x); can(b.noi && b.viec && b.goiY && b.xong, o('thiếu lời')); can(k.cham ? d.diem.some(x => x.id === k.cham) : k.doan ? k.doan[k.dung] : nut(k.dat ?? k.lam), o('việc trỏ tới chỗ không có')); for (const q of [...Object.keys(k.khi ?? {}), ...Object.keys(b.s ?? {})]) can(nut(q), o(`không có nút ${q}`)); }); }
for (const thu of ['css', 'js', 'fonts', 'noi-dung', 'tranh', 'thu-vien']) for (const f of fs.readdirSync(path.join(goc, thu), { recursive: true })) { const p = `${thu}/${f}`; if (/\.(css|js|json|svg|woff2|webp|png|mp3)$/.test(p)) { can(dsTep.has(p), `danh-sach-tep.json thiếu ${p}: chạy python3 cong-cu/danh-sach-tep.py`); dsTep.delete(p); } }
for (const p of dsTep) can(p === './' || co(p), `danh-sach-tep.json thừa ${p}`);
// Câu chuyện, tuyến Huế, đặc điểm cây, bản đồ, mục lục
const ch = doc('noi-dung/chuyen.json'), hue = doc('noi-dung/hue.json'), dd = doc('noi-dung/dac-diem.json'), ml = doc('noi-dung/muc-luc.json'), bdc = doc('noi-dung/ban-do-cho.json'), maCay = fs.readdirSync(path.join(goc, 'noi-dung/cay')).map(f => f.slice(0, -5));
can(ch.trang.map(t => t.vung).join() === '1,2,3,4,5,6,7', 'chuyen.json: cần đủ bảy trang sổ'); ch.phim.forEach(t => can(t.cau && fs.readFileSync(path.join(goc, 'js/man-hinh/phim.js'), 'utf8').includes(`    ${t.canh}() {`), `chuyen.json: phim.js thiếu cảnh ${t.canh}`)); can(maCay.includes(ch.ket.cay), 'chuyen.json: thiếu thẻ cây cuối truyện');
for (const c of [...ch.phim.map(t => t.cau), ...Object.values(ch.xua), ...ch.trang.flatMap(t => [t.loi, t.manhMoi, t.noi]), ...ch.ket.loi.map(l => l[1]), ...hue.diem.flatMap(d => [d.loi, ...d.biet, d.doan.giai, d.anToan ?? ''])]) for (const x of c.split(/[.!?:]\s*/)) if (x.trim().split(/\s+/).length > 14) nhac.push(`câu dài cho bé: ${x.trim()}`);
for (const d of hue.diem) { const o = s => `hue ${d.id}: ${s}`; can(co(d.tranh), o('thiếu tranh')); can(d.nguon.length >= 2, o('cần ít nhất 2 nguồn')); can(d.doan.chon[d.doan.dung] && d.doan.giai && d.ngoaiDoi, o('thiếu câu đoán hoặc việc ngoài đời')); d.cay.forEach(c => can(maCay.includes(c), o(`cây lạ ${c}`))); d.tram.forEach(t => can(co(`noi-dung/tram/${t}.json`), o(`trạm lạ ${t}`))); }
for (const c of maCay) { const x = dd.cay[c]; can(x && dd.dang[x.dang] && ['re', 'la', 'hoa', 'qua'].every(k => x[k]), `dac-diem.json: thiếu ${c}`); const a = doc(`noi-dung/cay/${c}.json`).anhThat; if (a) can(co(a.tep) && a.nguoiChup, `${c}: ảnh thật thiếu tệp hoặc tên người chụp`); }
for (const h of ['ngang', 'doc']) { can(co(`tranh/ban-do-${h}.webp`), `thiếu tranh bản đồ ${h}`); for (const k of ['1', '2', '3', '4', '5', '6', '7', 'hue']) can(bdc[h].cho[k], `ban-do-cho.json: thiếu vùng ${k}`); }
const mlDen = new Set(ml.muc.map(m => m.den)), nenCo = [...maCay.map(c => `cay/${c}`), ...doc('noi-dung/ban-do.json').vung.flatMap(v => v.tram.filter(t => t.sanSang).map(t => `tram/${t.id}`)), ...kp.canh.map(c => `kham-pha/${c.id}`), ...hue.diem.map(d => `hue/${d.id}`)];
nenCo.forEach(d => can(mlDen.has(d), `muc-luc.json thiếu ${d}: chạy python3 cong-cu/muc-luc.py`)); ml.muc.forEach(m => can(co(m.anh), `muc-luc.json: thiếu ảnh ${m.anh}`));
nhac.forEach(n => console.log('nhắc:', n)); loi.forEach(l => console.log('LỖI:', l));
console.log(`Số lỗi: ${loi.length}, nhắc: ${nhac.length}`); process.exit(loi.length ? 1 : 0);

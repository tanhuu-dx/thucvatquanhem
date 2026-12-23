# Chia lời thành gói nhỏ để nhờ ChatGPT sửa câu chữ, rồi nhận bản sửa về.
#   python3 cong-cu/goi-loi.py xuat <tệp.json>            ra các gói cho trang "Bàn sửa lời"
#   python3 cong-cu/goi-loi.py nhan <tệp> [...] [--ghi]   đọc câu trả lời (mỗi dòng: [mã] câu mới), soát, in trước và sau; --ghi mới sửa noi-dung/
# Mã gồm cả chỗ nằm lẫn lời gốc: lời trong trang đã đổi sau khi xuất gói thì mã không còn khớp và câu đó bị bỏ qua, không ghi đè nhầm.
import hashlib, json, os, re, sys
from loi_chung import GOC, KHONG_NOI, NGUOI_PHAN, NGUOI_TRO, TEN, cac, gon, la, mo, nguoi_hoat_dong
DAI_GOI = 7000  # số chữ cái mỗi gói, vừa một lượt của ChatGPT miễn phí
BO = re.compile(r'^(daoSau|nguon|yeuCauCanDat|moTa|url|khoaHoc|duyet|luuY|anh|id|canh|tranh)$')
AN_TOAN = re.compile(r'\b(không|đừng|chưa|chỉ|hỏi|người lớn|rửa tay|độc|cấp cứu|bác sĩ)\b', re.I)

def ma(tep, d, c): return hashlib.sha1(f'{tep}|{"/".join(map(str, d))}|{c}'.encode()).hexdigest()[:6]
def cac_cau():
    """(gói, mã, tệp, đường đi, người nói, mức, câu)"""
    def loc(tep, goi, nguoi):
        for d, c in la(mo(tep)):
            khoa = [k for k in d if isinstance(k, str)]
            if any(BO.match(k) for k in khoa) or ' ' not in c: continue
            chon = khoa[:2] == ['doan', 'luaChon']
            if not chon and (KHONG_NOI.match(khoa[-1]) and khoa[-1] not in ('viec', 'ta') or not re.search(r'[.!?…:]["”]?$', c)): continue
            muc = next((k for k in reversed(khoa) if k in ('be', 'lon', 'deBe', 'deLon')), '')
            yield goi, ma(tep, d, c), tep, d, nguoi(d), {'be': 'bé', 'deBe': 'bé', 'lon': 'lớn', 'deLon': 'lớn'}.get(muc, ''), c
    ch = mo('noi-dung/chuyen.json')
    def ke(d):
        if d[0] == 'phim': return ch['phim'][d[1]].get('ai', 'dan')
        if d[0] == 'ket': return ch['ket']['loi'][d[2]][0] or 'dan' if len(d) > 2 else 'dan'
        return {'moi': 'dom', 'noi': 'mam'}.get(d[-1], 'ong')
    yield from loc('noi-dung/chuyen.json', 'Cuốn sổ của Ông', ke)
    yield from loc('noi-dung/hue.json', 'Tuyến Huế xanh', lambda d: 'ong' if d[-1] == 'loi' else 'dan')
    for p in sorted(cac('noi-dung/tram/*.json')):
        t = mo(p); ai = nguoi_hoat_dong(t['khamPha']['module']); mod = t['khamPha']['module']
        def nguoi(d):
            if d[:2] == ('toMo', 'loi'): return t['toMo']['loi'][d[2]]['ai']
            if d[:2] == ('doan', 'dap'): return t['toMo']['loi'][1]['ai']
            if d[0] in ('voLe', 'camOn') or d[:2] == ('ngoaiDoi', 'viec'): return 'ong'
            if d[0] == 'khamPha': return NGUOI_PHAN.get((mod, d[2]), ai) if len(d) > 2 else ai
            return NGUOI_TRO.get(t['choi']['loai'], 'mam') if d[0] == 'choi' else 'dan'
        yield from loc(p, f"Trạm {t['id'].replace('-', '.')}: {t['ten']}", nguoi)
    yield from loc('noi-dung/ban-do.json', 'Lời ông ở bản đồ', lambda d: 'ong')
    for p in cac('noi-dung/cay/*.json'): yield from loc(p, 'Thẻ cây', lambda d: 'dan')
    for p in cac('noi-dung/kham-pha/*.json'):
        d = mo(p)
        if 'diem' in d: yield from loc(p, f"3D: {d['ten']}", lambda d: 'dan')
        if 'chuyen' in d:
            for x in loc(p, '', lambda q: d['chuyen'][q[1]]['buoc'][q[3]]['ai'] if len(q) > 4 else 'mam'):
                if x[3][0] == 'chuyen': yield (f"Chuyến: {d['chuyen'][x[3][1]]['ten']}", *x[1:])

def xuat(ra):
    goi = {}
    for g, m, _, _, ai, muc, c in cac_cau():
        n = goi.setdefault(g, [[]])
        if n[-1] and sum(len(x[3]) + 20 for x in n[-1]) > DAI_GOI: n.append([])
        n[-1].append([m, TEN[ai], muc, c])
    ds = [{'id': ma(g, (i,), ''), 'ten': g + (f' (phần {i + 1})' if len(n) > 1 else ''), 'cau': x} for g, n in goi.items() for i, x in enumerate(n)]
    json.dump(ds, open(ra, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':')); print(len(ds), 'gói,', sum(len(x['cau']) for x in ds), 'câu')

def soat(cu, moi):
    """Lý do không nên tự nhận bản sửa, rỗng là ổn."""
    so = lambda c: sorted(re.findall(r'\d+(?:[.,]\d+)*', c)); at = lambda c: sorted(x.lower() for x in AN_TOAN.findall(c))
    if sorted(re.findall(r'\{\w+\}', cu)) != sorted(re.findall(r'\{\w+\}', moi)): return 'mất chỗ điền trong ngoặc nhọn'
    if so(cu) != so(moi): return 'số bị đổi'
    if at(cu) != at(moi): return 'từ dặn dò hoặc phủ định bị đổi'
    if len(moi) > max(len(cu) * 1.35, len(cu) + 15): return 'dài hơn nhiều'
    if len(moi) < len(cu) * 0.5: return 'cụt'
    if re.search(r'[<>\[\]*_#—]|https?:', moi): return 'có ký hiệu lạ'
    return ''
def nhan(tep, ghi):
    co = {x[1]: x for x in cac_cau()}; doi, xem, la_ma, y = {}, [], [], 0
    for p in tep:
        for m, c in re.findall(r'^\W*\[([0-9a-f]{6})\]\s*(.+)$', open(p, encoding='utf-8-sig').read(), re.M):
            c = gon(re.sub(r'^(?:(?:Ông|Mầm|Đốm|Lời dẫn)(?: \((?:bé|lớn)\))?: )', '', c.strip().strip('*`')))
            if m not in co: la_ma.append((m, c)); continue
            x = co[m]
            if c == gon(x[6]): y += 1; continue
            ly = soat(x[6], c)
            if ly: xem.append((ly, x, c))
            else: doi[m] = (x, c)
    for x, c in doi.values(): print(f'ĐỔI [{x[1]}] {x[0]}\n   cũ:  {x[6]}\n   mới: {c}')
    for ly, x, c in xem: print(f'CẦN XEM ({ly}) [{x[1]}] {x[0]}\n   cũ:  {x[6]}\n   mới: {c}')
    for m, c in la_ma: print(f'BỎ QUA, lời trong trang đã khác lúc xuất gói: [{m}] {c[:60]}')
    if ghi:
        for t in sorted({x[2] for x, _ in doi.values()}):
            p = os.path.join(GOC, t); s = open(p, encoding='utf-8').read(); o = json.loads(s)
            for x, c in doi.values():
                if x[2] != t: continue
                q = o
                for k in x[3][:-1]: q = q[k]
                q[x[3][-1]] = c
            open(p, 'w', encoding='utf-8').write(json.dumps(o, ensure_ascii=False, indent=1) + ('\n' if s.endswith('\n') else ''))
    print(f'{len(doi)} câu {"đã sửa" if ghi else "sẽ sửa (thêm --ghi để ghi vào trang)"}, {len(xem)} câu cần xem, {y} câu giữ nguyên, {len(la_ma)} câu bỏ qua')
if __name__ == '__main__':
    if len(sys.argv) < 3 or sys.argv[1] not in ('xuat', 'nhan'): sys.exit('Dùng: goi-loi.py xuat <tệp.json> | nhan <tệp> [...] [--ghi]')
    if sys.argv[1] == 'xuat': xuat(sys.argv[2])
    else: nhan([a for a in sys.argv[2:] if a != '--ghi'], '--ghi' in sys.argv)

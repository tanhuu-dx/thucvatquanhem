# Dùng chung cho xuat-loi-doc.py, nhan-giong.py, goi-loi.py: gom mọi câu trong noi-dung/ kèm người nói và chỗ nằm.
import glob, json, os, re, unicodedata
GOC = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
TEN = {'ong': 'Ông', 'mam': 'Mầm', 'dom': 'Đốm', 'dan': 'Lời dẫn'}
# Trò chơi: ai là người nói trong khung thoại (js/tro-choi)
NGUOI_TRO = {'tim-tranh': 'dom', 'doan-cay': 'ong'}
# Hoạt động có hai người nói: phần nào của thamSo do ai nói (đọc trong js/kham-pha/<module>.js)
NGUOI_PHAN = {('2-5-tham-hiem', 'tim'): 'dom', ('3-3-xep-la', 'cach'): 'mam', ('3-5-trong-nha', 'tim'): 'dom', ('3-5-trong-nha', 'hoi'): 'dom'}
# Chữ trong hoạt động không phải lời nói: nhãn nút, tên, mô tả cho trình đọc màn hình
KHONG_NOI = re.compile(r'^(id|anh|chu|ten|taHinh|moTa|nhan|viec|viecBo|tranh|loai|thuMuc|nut.*)$')

def gon(c): return re.sub(r'\s+', ' ', unicodedata.normalize('NFC', c)).strip()
def ma_doc(ai, cau):
    """Mã câu theo người nói và lời (FNV-1a 32 bit). Phải giống hệt maDoc trong js/loi/giong-doc.js."""
    h = 0x811c9dc5
    b = f'{ai}|{gon(cau)}'.encode('utf-16-le')
    for i in range(0, len(b), 2): h = ((h ^ (b[i] | b[i + 1] << 8)) * 0x01000193) & 0xffffffff
    return f'{h:08x}'
def mo(p): return json.load(open(os.path.join(GOC, p), encoding='utf-8'))
def cac(mau): return [os.path.relpath(p, GOC).replace(os.sep, '/') for p in sorted(glob.glob(os.path.join(GOC, mau)))]
def la(o, d=()):
    """Mọi chuỗi trong một cây JSON, kèm đường đi tới nó."""
    if isinstance(o, str): yield d, o
    elif isinstance(o, (list, dict)):
        for k, x in (enumerate(o) if isinstance(o, list) else o.items()): yield from la(x, d + (k,))
def la_loi(d, c): return ' ' in c and re.search(r'[.!?…:]["”]?$', c) and not KHONG_NOI.match(next((k for k in d[::-1] if isinstance(k, str)), ''))
def nguoi_hoat_dong(module):
    m = open(os.path.join(GOC, f'js/kham-pha/{module}.js'), encoding='utf-8').read()
    x = re.search(r"bongThoai\('(\w+)'", m) or re.search(r"\bai: '(\w+)'", m)
    return x[1] if x else 'mam'
def muc(cau):
    """Tách hai mức tuổi: [(mức, câu)]"""
    return [(k, cau[k]) for k in ('be', 'lon') if cau.get(k)] if isinstance(cau, dict) else [('', cau)]

def cau_doc():
    """Danh sách câu cần giọng: (đợt, nơi, người nói, câu), không lặp. Câu phải khớp chữ mà trang đưa cho nút Nghe."""
    ds, co = [], set()
    def them(dot, noi, ai, cau):
        for _, c in muc(cau):
            c = gon(' '.join(c) if isinstance(c, list) else c)
            if c and '{' not in c and (ai, c) not in co: co.add((ai, c)); ds.append((dot, noi, ai, c))
    ch = mo('noi-dung/chuyen.json'); n = 'Cuốn sổ của Ông'
    for x in ch['phim']: them(1, n, x.get('ai', 'dan'), x['cau'])
    them(1, n, 'dom', ch['xua']['moi']); them(1, n, 'ong', ch['xua']['xong'])
    for x in ch['trang']: them(1, n, 'ong', f"{x['loi']} {x['manhMoi']}")
    for ai, c in ch['ket']['loi']: them(1, n, ai or 'dan', c)
    h = mo('noi-dung/hue.json'); them(1, h['ten'], 'ong', h['loi'])
    for x in h['diem']: them(1, h['ten'], 'ong', x['loi']); them(3, h['ten'], 'dan', x['biet'])
    for v in mo('noi-dung/ban-do.json')['vung']:
        them(1, v['ten'], 'ong', v['loi'])
        if v.get('loiMung'): them(1, v['ten'], 'ong', v['loiMung'])
    tn = mo('noi-dung/thi-nghiem.json'); them(1, tn['ten'], 'ong', tn['loi'])
    for b in tn['bai']:
        them(3, tn['ten'], 'dom', b['hoi'])
        for x in b['moc']: them(3, tn['ten'], 'dom', x['noi'])
        them(3, tn['ten'], 'ong', b['viSao'])
    td = mo('noi-dung/that-dua.json'); them(1, td['ten'], 'dom', td['loi'])
    for x in td['cau']: them(2, td['ten'], 'dom', x['cau']); them(2, td['ten'], 'dom', f"{'Chuyện này thật đấy!' if x['that'] else 'Chuyện đùa thôi!'} {x['giai']}")
    for p in cac('noi-dung/tram/*.json'):
        t = mo(p); n = f"Trạm {t['id'].replace('-', '.')}"; kp = t['khamPha']; ch = t['choi']
        for l in t['toMo']['loi']: them(1, n, l['ai'], l['cau'])
        for c in t['doan']['dap']: them(1, n, t['toMo']['loi'][1]['ai'], c)  # trang nối câu đáp với câu rủ, giọng phát nối hai tệp
        them(1, n, 'ong', t['voLe']); them(1, n, 'ong', t['ngoaiDoi']['viec']); them(1, n, 'ong', t['camOn'])
        ai = nguoi_hoat_dong(kp['module'])
        if kp['thamSo'].get('moDau'): them(1, n, ai, kp['thamSo']['moDau'])
        for d, c in la(kp['thamSo']):
            if la_loi(d, c): them(2, n, NGUOI_PHAN.get((kp['module'], d[0]), ai), c)
        for d, c in la(ch):
            if la_loi(d, c): them(2, n, NGUOI_TRO.get(ch['loai'], 'mam'), c)
        them(3, n, 'dan', f"{t['doan']['cauHoi']} {'. '.join(t['doan']['luaChon'])}.")
        for q in t['viSaoNua']: them(3, n, 'dan', f"{q['hoi']} {q['dap']}")
    for p in cac('js/tro-choi/*.js') + cac('js/man-hinh/*.js'):  # vài câu viết thẳng trong mã
        for m in re.finditer(r"loiThoai\('(ong|mam|dom)', '[^']+', (.*)", open(os.path.join(GOC, p), encoding='utf-8').read()):
            for c in re.findall(r"'([^'<>]* [^'<>]*[.!?])'", m[2]): them(1, 'Các màn chung', m[1], c)
        for c in re.findall(r"mam\.noi\('([^']+)'\)|\$\{[^}]*ten\}\. ([^`$]+\?)`", open(os.path.join(GOC, p), encoding='utf-8').read()): them(2, 'Các trò chơi', 'mam', c[0] or c[1])
    for p in cac('noi-dung/cay/*.json'):
        c = mo(p); them(3, 'Thẻ cây', 'dan', f"{c['ten']}. Nơi sống: {c['noiSong']}"); them(3, 'Thẻ cây', 'dan', c['batNgo'])
    for p in cac('noi-dung/kham-pha/*.json'):
        d = mo(p); n = f"3D {d.get('ten', '')}"
        if 'diem' not in d: continue
        them(4, n, 'dan', d['mo'])
        for x in d['diem']:
            for t in x.get('tung', [x]):
                for k in ('be', 'lon'): them(4, n, 'dan', f"{x['ten']}. {t[k]}")
            if x.get('vi'): them(4, n, 'dan', x['vi'])
    for c in mo('noi-dung/kham-pha/tham-hiem.json')['chuyen']:
        n = f"Chuyến {c['ten']}"; them(4, n, 'mam', c['mo'])
        for b in c['buoc']:
            for k in ('noi', 'viec', 'xong'): them(4, n, b['ai'], b[k])
    return ds

# Lời cho máy đọc: số viết bằng chữ, từ nước ngoài phiên âm, bỏ ngoặc. Bỏ ngoặc mà nghe sai ý thì thêm vào NGOAC. Chỉ dùng khi xuất CSV, không đụng tới chữ trên trang.
PHIEN_AM = {'oxy': 'ô-xi', 'anthocyanin': 'an-tô-xi-a-nin', 'Rafflesia': 'Ráp-phlê-di-a', 'Wolffia': 'Vôn-phi-a', 'Methuselah': 'Mê-thu-sê-la', 'Phran-xít': 'Phờ-ran-xít', 'vetiver': 'vê-ti-ve', 'Madagascar': 'Ma-đa-ga-xca',
    'thylakoid': 'ti-la-cô-ít', 'grana': 'gra-na', 'hi-đrô': 'hi-đờ-rô', 'ADN': 'a đê en', 'micrômét': 'mi-crô-mét', 'N': 'en', 'P': 'pê', 'K': 'ca', 'B': 'bê', 'X': 'ích', 'areole': 'a-rê-ôn'}
NGOAC = {'cát, bột, sét': ', gồm cát, bột, sét;', 'cây giá': ', còn gọi là cây giá', 'xanh dương': ', màu xanh dương', 'cam': ', màu cam', 'hạt cam': ', là hạt màu cam', 'hạt vàng': ', là hạt màu vàng'}
SO = 'không một hai ba bốn năm sáu bảy tám chín'.split()
def so_chu(n):
    """Số từ 0 tới 999.999 viết bằng chữ."""
    if n >= 1000: d = n % 1000; return f'{so_chu(n // 1000)} nghìn' + (f" {'không trăm ' + ('linh ' if d < 10 else '') if d < 100 else ''}{so_chu(d)}" if d else '')
    if n >= 100: d = n % 100; return f'{SO[n // 100]} trăm' + (f" {'linh ' if d < 10 else ''}{so_chu(d)}" if d else '')
    if n < 10: return SO[n]
    c, d = divmod(n, 10); return ('mười' if c == 1 else f'{SO[c]} mươi') + ('' if not d else ' lăm' if d == 5 else ' mốt' if d == 1 and c > 1 else f' {SO[d]}')
def loi_noi(c):
    c = re.sub(r'(?i)\b((?:gọi|cấp cứu) )(11\d)\b', lambda m: m[1] + ' '.join(SO[int(x)] for x in m[2]), c)  # số khẩn cấp đọc từng chữ số
    c = re.sub(r'\d{1,3}(?:\.\d{3})+|\d+', lambda m: so_chu(int(m[0].replace('.', ''))), c)
    c = re.sub(r'(?<![\w-])(' + '|'.join(map(re.escape, PHIEN_AM)) + r')(?![\w-])', lambda m: PHIEN_AM[m[0]], c)
    c = re.sub(r'\s*\(([^)]*)\)([.,;:]?)', lambda m: NGOAC.get(m[1], f', {m[1]}') + (m[2] or ','), c)
    return gon(re.sub(r'([?!…;])[.,]', r'\1', re.sub(r'["“”]', '', c)))
VAI = {'ong': 'ong', 'mam': 'mam', 'dom': 'dom', 'dan': 'dan_chuyen'}  # tên vai trong CSV 5 cột
GIONG = {'ong': 'ong', 'mam': 'mam-dom', 'dom': 'mam-dom', 'dan': 'dan-chuyen'}  # Mầm và Đốm chung một giọng
def tu_ma_csv(ten):
    """d1_0001_ong_006a0080 -> ong-006a0080. Đuôi mã là mã câu, nên số thứ tự đổi vẫn khớp đúng câu."""
    m = re.fullmatch(r'd\d_\d+_(ong|mam|dom|dan_chuyen)_([0-9a-f]{8})', ten)
    return m and f"{m[1].split('_')[0]}-{m[2]}"

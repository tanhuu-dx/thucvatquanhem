# Sinh noi-dung/muc-luc.json cho ô tìm kiếm và thư viện cây. Chạy lại khi thêm trạm, cây, cảnh hay đổi tên: python3 cong-cu/muc-luc.py
import json, os
goc = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); doc = lambda p: json.load(open(os.path.join(goc, 'noi-dung', p), encoding='utf-8'))
muc, cay_tram, ten_cay = [], {}, {}
for f in sorted(os.listdir(os.path.join(goc, 'noi-dung/cay'))):
    c = doc(f'cay/{f}'); ten_cay[c['id']] = c['ten']
for v in doc('ban-do.json')['vung']:
    for t in v['tram']:
        if not t['sanSang']: continue
        d = doc(f"tram/{t['id']}.json")
        for c in d['qua']['theCay']: cay_tram.setdefault(c, []).append(t['id'])
        muc.append({'loai': 'Trạm', 'ten': t['ten'], 'phu': f"Lớp {v['lop']} · {v['ten']}", 'tu': ' '.join([ten_cay[c] for c in d['qua']['theCay']] + [d['choi']['ten']] + [q['hoi'] for q in d['viSaoNua']]), 'den': f"tram/{t['id']}", 'anh': f"tranh/canh/{d['toMo']['canh']}.webp"})
for i, ten in ten_cay.items():
    c = doc(f'cay/{i}.json'); muc.append({'loai': 'Cây', 'ten': ten, 'phu': c['noiSong'], 'tu': c.get('khoaHoc', ''), 'den': f'cay/{i}', 'anh': f'tranh/cay/{i}-vuon.webp'})
for c in doc('kham-pha/danh-sach.json')['canh']:
    d = doc(f"kham-pha/{c['id']}.json"); muc.append({'loai': 'Cảnh 3D', 'ten': c['ten'], 'phu': 'Khám phá bên trong', 'tu': ' '.join(x['ten'] for x in d['diem'] if 'ten' in x), 'den': f"kham-pha/{c['id']}", 'anh': f"tranh/kham-pha/{c['id']}.webp"})
for c in doc('kham-pha/tham-hiem.json')['chuyen']:
    muc.append({'loai': 'Thám hiểm', 'ten': c['ten'], 'phu': 'Chuyến thám hiểm 3D', 'tu': '', 'den': f"kham-pha/chuyen-{c['id']}", 'anh': f"tranh/kham-pha/{c['anh']}.webp"})
for d in doc('hue.json')['diem']:
    muc.append({'loai': 'Huế', 'ten': d['ten'], 'phu': d['phu'], 'tu': ' '.join(ten_cay[c] for c in d['cay']), 'den': f"hue/{d['id']}", 'anh': d['tranh']})
for b in doc('thi-nghiem.json')['bai']:
    muc.append({'loai': 'Thí nghiệm', 'ten': b['ten'], 'phu': f"Làm ở nhà, {b['lau'][0].lower() + b['lau'][1:]}", 'tu': ' '.join(b['can']), 'den': f"thi-nghiem/{b['id']}", 'anh': b['moc'][-1]['anh']})
for p in doc('phieu.json'):
    muc.append({'loai': 'Phiếu in', 'ten': p['ten'], 'phu': p['lop'], 'tu': '', 'den': f"phieu/{p['id']}", 'anh': 'tranh/mon/h-giay.webp' if os.path.exists(os.path.join(goc, 'tranh/mon/h-giay.webp')) else 'tranh/dom.webp'})
json.dump({'muc': muc, 'cayTram': cay_tram}, open(os.path.join(goc, 'noi-dung/muc-luc.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(len(muc), 'mục')

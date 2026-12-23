# Xuất docs/LOI_DOC.csv (mã, người nói, câu đọc) để chủ dự án tự thu âm. Chạy: python3 cong-cu/xuat-loi-doc.py
import csv, glob, json, os
goc = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); TEN = {'ong': 'Ông', 'mam': 'Mầm', 'dom': 'Đốm'}; hang = []
def theo(cau):  # tách hai mức tuổi nếu có
    return [('be', cau['be']), ('lon', cau['lon'])] if isinstance(cau, dict) else [('', cau)]
def them(ma, ai, cau):
    for muc, c in theo(cau):
        if c: hang.append((f'{ma}-{muc}' if muc else ma, ai, ' '.join(c) if isinstance(c, list) else c))
for p in sorted(glob.glob(os.path.join(goc, 'noi-dung/tram/*.json'))):
    t = json.load(open(p)); i = t['id']
    for k, l in enumerate(t['toMo']['loi'], 1): them(f'{i}-to-mo-{k}', TEN[l['ai']], l['cau'])
    them(f'{i}-doan', 'Lời dẫn', '. '.join([t['doan']['cauHoi']] + t['doan']['luaChon']))
    for k, c in enumerate(t['doan']['dap'], 1): them(f'{i}-dap-{k}', TEN[t['toMo']['loi'][1]['ai']], c)
    if t['khamPha']['thamSo'].get('moDau'): them(f'{i}-kham-pha', 'Mầm', t['khamPha']['thamSo']['moDau'])
    them(f'{i}-vo-le', 'Ông', t['voLe'])
    for k, q in enumerate(t['viSaoNua'], 1): them(f'{i}-vi-sao-{k}', 'Lời dẫn', q['hoi'] + ' ' + q['dap'])
    them(f'{i}-ngoai-doi', 'Ông', t['ngoaiDoi']['viec']); them(f'{i}-cam-on', 'Ông', t['camOn'])
for p in sorted(glob.glob(os.path.join(goc, 'noi-dung/cay/*.json'))):
    c = json.load(open(p)); them('cay-' + c['id'], 'Lời dẫn', f"{c['ten']}. Nơi sống: {c['noiSong']} {c['batNgo']}")
with open(os.path.join(goc, 'docs/LOI_DOC.csv'), 'w', newline='', encoding='utf-8-sig') as f:
    w = csv.writer(f); w.writerow(('ma', 'nguoi_noi', 'cau_doc')); w.writerows(hang)
print(len(hang), 'câu')

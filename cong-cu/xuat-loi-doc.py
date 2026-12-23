# Xuất lời cần giọng đọc. Chạy: python3 cong-cu/xuat-loi-doc.py [thư mục ra]
# Không ghi thư mục: chỉ cập nhật docs/LOI_DOC.csv. Có thư mục: thêm danh-sach-doc.csv (chỉ câu CHƯA có giọng) và lo/*.txt (file dài để dán một lần).
import csv, os, sys
from collections import Counter
from loi_chung import GOC, TEN, cau_doc, ma_doc
DAI_LO = 4000  # số chữ cái mỗi file dài, khoảng 5 phút đọc
def ghi(p, dau, hang):
    with open(p, 'w', newline='', encoding='utf-8-sig') as f: w = csv.writer(f); w.writerow(dau); w.writerows(hang)
ds = cau_doc(); ma = [ma_doc(ai, c) for _, _, ai, c in ds]
trung = [m for m, n in Counter(ma).items() if n > 1]
if trung: sys.exit(f'Trùng mã câu: {trung}. Đổi chữ một câu rồi chạy lại.')
hang = [(f'{ai}-{m}', dot, TEN[ai], noi, c) for m, (dot, noi, ai, c) in zip(ma, ds)]
ghi(os.path.join(GOC, 'docs/LOI_DOC.csv'), ('tep', 'dot', 'nguoi_noi', 'noi', 'cau_doc'), hang)
print(len(hang), 'câu,', sum(len(h[4]) for h in hang), 'chữ cái')
for k, n in sorted(Counter((h[1], h[2]) for h in hang).items()): print(f'  đợt {k[0]}, {k[1]}: {n} câu, {sum(len(h[4]) for h in hang if (h[1], h[2]) == k)} chữ cái')
if len(sys.argv) > 1:
    ra = sys.argv[1]; os.makedirs(os.path.join(ra, 'lo'), exist_ok=True)
    for t in os.listdir(os.path.join(ra, 'lo')): os.remove(os.path.join(ra, 'lo', t)) if t.endswith('.txt') else None
    con = sorted((h for h in hang if not os.path.exists(os.path.join(GOC, 'am-thanh', h[0].replace('-', '/', 1) + '.mp3'))), key=lambda h: h[1])
    ghi(os.path.join(ra, 'danh-sach-doc.csv'), ('tep', 'dot', 'nguoi_noi', 'cau_doc'), [(h[0] + '.wav', h[1], h[2], h[4]) for h in con])
    lo = {}
    for h in con:
        nhom = lo.setdefault((h[0].split('-')[0], h[1]), [[]])
        if nhom[-1] and sum(map(len, nhom[-1])) + len(h[4]) > DAI_LO: nhom.append([])
        nhom[-1].append(h[4])
    for (ai, dot), nhom in lo.items():
        for i, cac in enumerate(nhom, 1): open(os.path.join(ra, 'lo', f'{ai}-dot{dot}-{i:02}.txt'), 'w', encoding='utf-8').write('\n\n'.join(cac) + '\n')
    print('Còn thiếu giọng:', len(con), 'câu,', sum(map(len, lo.values())), 'file dài')

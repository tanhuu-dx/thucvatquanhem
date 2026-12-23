# Sinh danh-sach-tep.json cho sw.js. Chạy lại khi thêm hay bớt tệp: python3 cong-cu/danh-sach-tep.py
import json, os
goc = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); ds = ['./', 'manifest.json', 'am-thanh/danh-sach.json']  # tệp giọng đọc nặng nên không kê: nghe tới đâu lưu tới đó
for thu in ('css', 'js', 'fonts', 'noi-dung', 'tranh', 'thu-vien'):
    for d, _, tep in os.walk(os.path.join(goc, thu)):
        ds += [os.path.relpath(os.path.join(d, t), goc).replace(os.sep, '/') for t in tep if t.rsplit('.', 1)[-1] in ('css', 'js', 'json', 'svg', 'woff2', 'webp', 'png', 'mp3')]
json.dump(sorted(ds), open(os.path.join(goc, 'danh-sach-tep.json'), 'w'), ensure_ascii=False, indent=0)
print(len(ds), 'tệp')

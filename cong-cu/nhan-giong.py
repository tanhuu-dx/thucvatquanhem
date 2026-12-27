# Nhận tệp giọng rồi ghép vào trang. Chạy: python3 cong-cu/nhan-giong.py <thư mục tệp giọng> [--lo <thư mục chứa lo/*.txt>] [--cu]
# Nhận ba kiểu tệp (wav, mp3, m4a, flac, ogg):
#   d1_0001_ong_1a2b3c4d.wav   một câu, tên lấy từ cột "ma" của csv/*.csv
#   ong-1a2b3c4d.wav   một câu, tên lấy từ cột "tep" của danh-sach-doc.csv
#   ong-dot1-01.wav    một file dài, tự cắt theo lo/ong-dot1-01.txt (câu cách nhau một dòng trống)
# Mỗi câu được cắt lặng hai đầu, chỉnh to đều nhau, nén mp3 vào am-thanh/<người nói>/<mã>.mp3 rồi kê vào am-thanh/danh-sach.json.
# --cu: xóa cả những tệp giọng của câu không còn trong trang.
import argparse, json, os, re, subprocess, sys
import numpy as np
from loi_chung import GOC, cau_doc, gon, ma_doc, tu_ma_csv
HZ = 24000; KHUNG = HZ // 100  # khung 10 ms
KHO = os.path.join(GOC, 'am-thanh')

def doc_am(p):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', '1', '-ar', str(HZ), '-f', 'f32le', '-'], capture_output=True)
    if r.returncode: raise ValueError(r.stderr.decode()[:200])
    return np.frombuffer(r.stdout, np.float32)
def co_tieng(a):
    """Mỗi khung 10 ms: có tiếng hay lặng, ngưỡng theo chính tệp đó."""
    n = len(a) // KHUNG
    if not n: return np.zeros(0, bool)
    db = 20 * np.log10(np.sqrt((a[:n * KHUNG].reshape(n, KHUNG) ** 2).mean(1)) + 1e-7)
    to = np.percentile(db, 95); return db > max(to - 38, min(np.percentile(db, 3) + 8, to - 20))
def got(a):
    k = np.flatnonzero(co_tieng(a))
    return a[max(0, k[0] - 6) * KHUNG:(k[-1] + 12) * KHUNG] if len(k) else a[:0]
def nen(a, ra):
    a = got(a); tieng = a[:len(a) // KHUNG * KHUNG].reshape(-1, KHUNG)[co_tieng(a)]
    a = a * (0.1 / (np.sqrt((tieng ** 2).mean()) + 1e-9)); dinh = np.abs(a).max()  # -20 dBFS
    if dinh > 0.89: a = a * (0.89 / dinh)
    os.makedirs(os.path.dirname(ra), exist_ok=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(HZ), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '32k', '-map_metadata', '-1', ra], input=a.astype(np.float32).tobytes(), check=True)
def cat(a, cau):
    """Chia file dài thành đúng len(cau) đoạn: chọn các khoảng lặng dài và hợp với độ dài từng câu. Trả về [(đầu, cuối)] theo khung."""
    t = co_tieng(a); k = np.flatnonzero(t)
    if not len(k): raise ValueError('không nghe thấy tiếng')
    dau, cuoi = k[0], k[-1] + 1; doi = np.flatnonzero(np.diff(t[dau:cuoi].astype(int))) + 1 + dau
    lang = [(x, y) for x, y in zip(doi[::2], doi[1::2]) if y - x >= 12]; n = len(cau)
    if len(lang) < n - 1: raise ValueError(f'chỉ có {len(lang)} khoảng nghỉ cho {n} câu, hãy tăng thời gian nghỉ giữa các câu')
    nang = np.array([len(c) + 6 for c in cau], float); noi = t[dau:cuoi].sum(); du = np.concatenate([[0], np.cumsum(t)]); mong = nang / nang.sum() * noi
    moc = [(dau, dau)] + lang + [(cuoi, cuoi)]; M = len(moc)
    dai = np.array([y - x for x, y in moc], float); thuong = 3 * np.minimum(dai, np.percentile(dai[1:-1], 95) if M > 2 else 1) / (np.median(np.sort(dai[1:-1])[::-1][:max(1, n - 1)]) if M > 2 else 1)
    gia = np.full((n + 1, M), np.inf); tu = np.zeros((n + 1, M), int); gia[0, 0] = 0
    dm = np.array([du[x] for x, _ in moc], float)  # lượng tiếng tính tới mỗi khoảng lặng
    for i in range(1, n + 1):
        for j in range(i, M):
            if (i == n) != (j == M - 1): continue
            that = np.maximum(dm[j] - dm[i - 1:j], 1); g = gia[i - 1, i - 1:j] + 6 * np.log(that / mong[i - 1]) ** 2 - (thuong[j] if j < M - 1 else 0)
            b = int(np.argmin(g)); gia[i, j] = g[b]; tu[i, j] = b + i - 1
    j, ra = M - 1, []
    for i in range(n, 0, -1): p = tu[i, j]; ra.append((moc[p][1], moc[j][0])); j = p
    return ra[::-1]

def ghi_danh_sach():
    ds = sorted(f'{ai}-{t[:-4]}' for ai in os.listdir(KHO) if os.path.isdir(os.path.join(KHO, ai)) for t in os.listdir(os.path.join(KHO, ai)) if t.endswith('.mp3'))
    open(os.path.join(KHO, 'danh-sach.json'), 'w').write('[' + ',\n'.join(f'"{m}"' for m in ds) + ']\n'); return ds

def main():
    p = argparse.ArgumentParser(); p.add_argument('vao'); p.add_argument('--lo'); p.add_argument('--cu', action='store_true'); o = p.parse_args()
    can = {f'{ai}-{ma_doc(ai, c)}': c for _, _, ai, c in cau_doc()}; xong, ngo = 0, []
    def ghep(ma, a, cau):
        nonlocal xong
        giay = len(got(a)) / HZ; toc = len(cau) / max(giay, 0.01)
        if not 5 < toc < 32 and not (len(cau) < 20 and 0.25 < giay < 5): ngo.append(f'{ma}: {giay:.1f} giây cho câu "{cau[:50]}"'); return
        nen(a, os.path.join(KHO, ma.replace('-', '/', 1) + '.mp3')); xong += 1
    for g, _, cac in sorted(os.walk(o.vao)):
        for t in sorted(cac):
            goc, duoi = os.path.splitext(t); ten = tu_ma_csv(goc) or goc; d = os.path.join(g, t)
            if duoi.lower() not in ('.wav', '.mp3', '.m4a', '.flac', '.ogg'): continue
            try:
                if ten in can: ghep(ten, doc_am(d), can[ten]); continue
                m = re.fullmatch(r'(ong|mam|dom|dan)-dot\d+-\d+', ten); txt = m and next((x for x in (os.path.join(g, ten + '.txt'), os.path.join(o.lo or g, ten + '.txt'), os.path.join(o.lo or g, 'lo', ten + '.txt')) if os.path.exists(x)), None)
                if not m: ngo.append(f'{t}: không khớp câu nào đang có trong trang (tên sai, hoặc lời đã sửa)'); continue
                if not txt: ngo.append(f'{t}: không tìm thấy {ten}.txt đi kèm'); continue
                cau = [gon(c) for c in re.split(r'\n\s*\n', open(txt, encoding='utf-8-sig').read()) if c.strip()]; a = doc_am(d)
                for c, (x, y) in zip(cau, cat(a, cau)):
                    ma = f'{m[1]}-{ma_doc(m[1], c)}'
                    if ma in can: ghep(ma, a[max(0, x - 8) * KHUNG:(y + 14) * KHUNG], c)
                    else: ngo.append(f'{ten}: lời đã đổi, bỏ qua "{c[:50]}"')
            except ValueError as e: ngo.append(f'{t}: {e}')
    if o.cu:
        for m in ghi_danh_sach():
            if m not in can: os.remove(os.path.join(KHO, m.replace('-', '/', 1) + '.mp3'))
    ds = ghi_danh_sach(); nang = sum(os.path.getsize(os.path.join(KHO, m.replace('-', '/', 1) + '.mp3')) for m in ds)
    print(f'Ghép được {xong} câu. Trang đang có giọng cho {len(set(ds) & set(can))}/{len(can)} câu, {nang / 1e6:.1f} MB.')
    for n in ngo: print('CẦN NGHE LẠI:', n)
if __name__ == '__main__': main()

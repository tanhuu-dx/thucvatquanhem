# Giọng đọc và gói câu chữ

## Cách trang chọn giọng
- `js/loi/giong-doc.js`: mã câu tính từ người nói và chính câu chữ, tệp ở `am-thanh/<ong|mam|dom|dan>/<mã>.mp3`, danh sách ở `am-thanh/danh-sach.json`. Có tệp thì phát tệp, chưa có thì dùng giọng Việt của máy, máy không có thì nút Nghe ẩn.
- Sửa lời là mã đổi theo: câu đó tự quay về giọng của máy cho tới khi thu lại. Sửa lời trước, tạo giọng sau.
- Câu ghép lúc chơi được phát nối từ các mẩu đã thu, khi các mẩu phủ từ 60% câu. Câu có chỗ điền `{x}` không thu.
- Tệp giọng chỉ tải khi bé bấm Nghe, nghe rồi thì lưu lại cho lúc mất mạng. "Tải hết về máy" không gồm giọng.

## Tạo giọng
1. `python3 cong-cu/xuat-loi-doc.py <thư mục>`: ra `danh-sach-doc.csv` (mỗi dòng một câu, cột `tep` là tên tệp cần xuất) `lo/*.txt` (file dài) và `csv/` (quy chuẩn 5 cột `ma, vai, noi_dung, hien_thi, ghi_chu` của phần mềm giọng, mỗi giọng mỗi đợt một tệp). Chỉ gồm câu chưa có giọng. `noi_dung` đã đổi số ra chữ và phiên âm (hàm `loi_noi` trong `cong-cu/loi_chung.py`).
2. Tạo giọng. Cách chính: người dùng chạy phần mềm giọng với `csv/dot1-ong.csv`..., mỗi câu ra `<ma>.wav`; đuôi của `ma` là mã câu nên đối chiếu được ngay. Hai cách khác: từng câu theo tên ở cột `tep`, hoặc đọc trọn một `lo/*.txt` ra tệp cùng tên, nghỉ khoảng 1 giây giữa các câu cách nhau dòng trống.
3. `python3 cong-cu/nhan-giong.py <thư mục tệp giọng> --lo <thư mục lo>`: cắt, chỉnh to đều, nén 32 kbps, ghép vào trang. Dòng `CẦN NGHE LẠI` là câu bị bỏ ra ngoài. `--cu` xóa tệp của câu không còn dùng.
4. `node kiem-tra/giong-doc.js`.

Đợt 1 là lời kể chính, đợt 2 hoạt động và trò chơi, đợt 3 câu hỏi và thẻ cây, đợt 4 phần 3D. Đủ cả bốn đợt ước khoảng 45 MB, bé chỉ tải câu mình nghe (vài chục KB).
Cần ffmpeg và numpy.

## Gói câu chữ cho ChatGPT
- `python3 cong-cu/goi-loi.py xuat goi.json`: các gói cho trang "Bàn sửa lời".
- `python3 cong-cu/goi-loi.py nhan <tệp trả lời>`: soát và in trước, sau; thêm `--ghi` mới sửa `noi-dung/`. Câu đổi số, đổi từ phủ định hay lời dặn, dài hơn nhiều thì không tự nhận. Người nhận vẫn phải đọc lại phần khoa học trước khi ghi.

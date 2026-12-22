# Cây cối quanh em

Trang web tĩnh tiếng Việt giúp trẻ 6–11 tuổi khám phá thực vật. Bản vẽ đầy đủ: `KE_HOACH.md`.
Trạng thái và việc kế tiếp: `docs/TIEN_DO.md` (đọc trước, cập nhật trong mỗi commit).

## Quy tắc cốt lõi
- Ưu tiên khi phân vân: (1) đúng khoa học và an toàn, (2) bé tự tay khám phá, (3) đẹp và vui.
- HTML + CSS + JS thuần (ES modules), không bước build, không thư viện ngoài, không gửi yêu cầu nào ra ngoài.
- Đường dẫn tương đối; tên file không dấu, chữ thường.
- Nội dung nằm trong `noi-dung/` (JSON), tách khỏi mã.
- Vùng bấm từ 48px, tương phản WCAG AA, dùng được bằng bàn phím, tôn trọng "giảm chuyển động".
- Không tài khoản, quảng cáo, bảng xếp hạng, thu thập dữ liệu, chatbot.
- An toàn: không bảo trẻ nếm, ăn, ngửi sát cây/nấm lạ; không mẹo nhận nấm độc bằng mắt (mục 6).
- Không bịa nguồn. Trạm để `"duyet": "chua-duyet"`.
- Lời ông xưng "ông", gọi "cháu"; không gán bé là trai hay gái.

## Cách làm
- Nhánh `claude/phat-trien`, không đẩy `main`. Commit tiếng Việt, push sau mỗi phần chạy được.
- Chạy thử: `python3 -m http.server 8000`; chụp ảnh: `node kiem-tra/chup.js`.

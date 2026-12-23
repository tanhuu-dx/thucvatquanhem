# Cây cối quanh em

Trang web tĩnh tiếng Việt giúp trẻ 6–11 tuổi khám phá thực vật. Bản vẽ đầy đủ: `KE_HOACH.md`.
Trạng thái và việc kế tiếp: `docs/TIEN_DO.md` (đọc trước, cập nhật trong mỗi commit).

## Quy tắc cốt lõi
- Ưu tiên khi phân vân: (1) đúng khoa học và an toàn, (2) bé tự tay khám phá, (3) đẹp và vui.
- HTML + CSS + JS thuần (ES modules), không bước build, không gửi yêu cầu nào ra ngoài. Thư viện duy nhất: three.js đặt sẵn trong `thu-vien/`, chỉ tải khi mở cảnh 3D.
- Đường dẫn tương đối; tên file không dấu, chữ thường.
- Nội dung nằm trong `noi-dung/` (JSON), tách khỏi mã.
- Vùng bấm từ 48px, tương phản WCAG AA, dùng được bằng bàn phím, tôn trọng "giảm chuyển động".
- Không tài khoản, quảng cáo, bảng xếp hạng, thu thập dữ liệu, chatbot.
- An toàn: không bảo trẻ nếm, ăn, ngửi sát cây/nấm lạ; không mẹo nhận nấm độc bằng mắt (mục 6).
- Không bịa nguồn. Trạm để `"duyet": "chua-duyet"`.
- Lời ông xưng "ông", gọi "cháu"; không gán bé là trai hay gái.

## Cách làm
- Nhánh `claude/phat-trien`, không đẩy `main`. Commit tiếng Việt, push sau mỗi phần chạy được.
- Chế độ khám phá 3D: cảnh ở `js/khong-gian/canh/`, lời ở `noi-dung/kham-pha/`, kiểm bằng `node kiem-tra/kham-pha.js [cảnh]`; chuyến thám hiểm ở `noi-dung/kham-pha/tham-hiem.json`, kiểm bằng `node kiem-tra/tham-hiem.js [chuyến]`. Đổi hình thì chụp lại ảnh bìa: `node cong-cu/chup-tranh.js [mã]`.
- Cây, tranh trạm, nhân vật là ảnh chụp từ 3D: sửa `cong-cu/cay-3d.js`, `cong-cu/canh-3d.js` rồi chạy `node cong-cu/chup-cay.js [mã]`, `node cong-cu/chup-canh.js [mã]`. Hình nhỏ `tranh/mon`: sửa `cong-cu/mon-3d.js`, chạy `node cong-cu/chup-mon.js [mã]`.
- Chạy thử: `python3 -m http.server 8000`; chụp ảnh: `node kiem-tra/chup.js`.

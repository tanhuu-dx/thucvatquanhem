# Tiến độ

**PHIÊN ĐÃ DỪNG** (22/12/2026). Chủ dự án yêu cầu chỉ làm Chặng 0. Đã xong Chặng 0.

## Trạng thái
| Việc | Trạng thái |
|---|---|
| CLAUDE.md, 5 agent, .gitignore, .nojekyll | xong |
| docs/CHUONG_TRINH.md, mã yêu cầu cần đạt | xong, **chưa đối chiếu** văn bản chính thức |
| Bảng màu, phông, SVG bộ phận, Ông, Mầm, Đốm | xong |
| Khung trang, định tuyến, lưu tiến độ, bản đồ 7 vùng | xong |
| Chặng 1–6 | chưa |

## Việc kế tiếp
Chặng 1: trạm 1.2 đủ 7 nhịp (`js/man-hinh/tram.js`, `noi-dung/tram/1-2.json`, `js/kham-pha/1-2-lap-cay.js`), rồi `docs/KIEN_TRUC.md`, `docs/CHUAN_TRAM.md`.
Khi trạm xong, đặt `"sanSang": true` trong `noi-dung/ban-do.json`.

## Quyết định đã tự đưa ra
- Danh sách vùng và trạm ở `noi-dung/ban-do.json`; mỗi vùng một cảnh `tranh/vung-N.svg`.
- Vùng chưa khám phá hiện màu nhạt (Sương Quên), đậm dần theo số trạm khám phá xong.
- Mức mặc định "Lớp 1–2", đổi ở Cài đặt.
- Phông lấy từ gói @fontsource (giấy phép OFL, kèm trong `fonts/`).
- Không chạy subagent viết mã để tiết kiệm hạn mức (chỉ một lượt đi đọc văn bản, không được).
- Ngoài Sao và mã tiến độ, chưa làm huy hiệu, thẻ cây.

## Lỗi và việc còn tồn
- Chương trình chưa đối chiếu (mạng chặn các trang văn bản pháp luật).
- Chưa có `sw.js`, `manifest.json` (Chặng 6), chưa phát tệp thu âm và `docs/LOI_DOC.csv` (làm khi có lời trạm).
- Máy kiểm không có giọng Việt nên nút "Nghe" chưa được thử.
- Cảnh vùng còn đơn giản, cây các cảnh giống nhau; vẽ lại khi làm từng vùng.
- `tranh/bo-phan.svg` chưa dùng ở đâu, chờ trạm 1.2.

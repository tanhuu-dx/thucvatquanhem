# Tiến độ

Đã xong cả 6 chặng của `KE_HOACH.md`. Việc còn lại cần người: trẻ chơi thử, giáo viên duyệt, quyết cách đưa lên mạng. Báo cáo: `docs/BAO_CAO_SANG.md`.

| Chặng | Trạng thái |
|---|---|
| 0. Dựng móng | xong |
| 1. Trạm mẫu 1.2 | xong |
| 2. Vùng 1 | xong 5 trạm, 12 thẻ; `tham-dinh` đã soi, đã sửa hết lỗi vừa |
| 3. Vùng 2, 3 | xong 10 trạm, 21 thẻ (tổng 33), 4 phiếu in, Góc thầy cô; `tham-dinh` đã soi, đã sửa |
| 4. Vùng 4, 5 | xong 9 trạm, 9 thẻ (tổng 42); `tham-dinh` đã soi, đã sửa |
| 5. Vùng 6, 7 | xong 10 trạm, 10 thẻ (tổng 52), màn kết `#/ket`; `tham-dinh` đã soi, đã sửa |
| 6. Mài giũa | xong: 11 vòng, vòng 10 và 11 liền nhau không còn lỗi nặng hay vừa |

## Khám phá 3D (23/12/2026)
- Người dùng yêu cầu nâng mạnh đồ họa và thêm chế độ khám phá ngoài bản đồ. Xong 10 cảnh: cả cây, lá, tế bào, lục lạp, thân gỗ, đầu rễ, hoa thành quả, vòng đời (đậu xanh, dừa, tre), xương rồng, cây có độc. Bảy tranh vùng trên bản đồ chụp lại từ hình 3D.
- Đợt 2: thêm 3 cảnh (cây nắp ấm, trinh nữ, hạt đi du lịch), 11 chuyến thám hiểm có nhiệm vụ, câu Đố em, lời ví von cho từng phần, Đốm bay dẫn đường, hiệu ứng lặn giữa các cảnh.
- Quyết định "không 3D, không thư viện ngoài" của `KE_HOACH.md` được thay: dùng three.js đặt sẵn trong repo, chỉ tải khi mở cảnh.
- Chưa thử trên điện thoại thật. Lời mới chưa có giáo viên duyệt.

## Đợt 6 (23/12/2026)
- Người dùng bảo làm luôn: bản đồ khu vườn lớn, câu chuyện "Cuốn sổ của Ông", tuyến Huế xanh, thư viện 74 cây, tìm kiếm, so sánh, trình chiếu, bài học 10 phút, in sổ gập đôi, mã QR chuyển máy, chỗ cho ảnh cây thật.
- Hai thẻ cây mới: nhãn (mở khi đủ bảy trang sổ) và chá (chỉ ở thư viện và tuyến Huế, nhựa độc).
- Bảng đặc điểm 74 cây (`noi-dung/dac-diem.json`) soạn từ kiến thức phổ thông, chưa có giáo viên duyệt, chưa ghi nguồn riêng từng ô.
- Chưa thử quét mã QR và in hai mặt bằng máy thật.

## Đợt 8 (25/12/2026): bổ sung nội dung
- Người dùng nhờ "bổ sung nội dung gì được thì bổ sung". Thêm 5 trạm Mở rộng: 1.10 Tết và cây mai, 2.10 hạt cơm, 3.10 phần ăn được của cây, 4.8 lá đổi màu, 6.8 dương xỉ và bào tử (tổng 56). Thêm 4 thẻ cây: mai, quất, lá dong, dưa hấu (tổng 78).
- Góc Thí nghiệm ở nhà (8 bài) và trò Thật hay đùa (16 câu, mỗi ngày một câu ở trang chủ).
- Số ngày tuốt lá mai (11 và 15) là số tròn để bé thấy quy luật, dựa trên kinh nghiệm báo chí nêu, mỗi năm mỗi khác.
- Chưa tự tay làm thử 8 thí nghiệm; mốc thời gian lấy theo nguồn và kiến thức phổ thông. Lời mới chưa có giáo viên duyệt, chưa có giọng đọc.

## Đợt 7 (23/12/2026): sau khi người dùng mở trên iPhone
- Phản hồi: đoạn đoán không có gì để nhìn; truyện phải bấm từng câu, chán. Nguyên nhân là thiết kế, có ở cả 51 trạm.
- Đã làm: gộp Tò mò với Đoán, 153 hình cho các lựa chọn, 153 lời đáp; truyện mở đầu thành phim khoảng 35 giây rồi bé tự xoa sương; hình cây của Mầm rõ dần; Vỡ lẽ đặt hình đã đoán cạnh điều thật; thêm câu đố người nhà; bóng cây trạm 1.1 đậm rõ hơn.
- Dựa trên nghiên cứu đã công bố (`docs/TAM_LY_TRE.md`), chưa có chuyên gia hay trẻ em nào xem lại. Chưa chạy trên Safari thật.

## Quyết định đã tự đưa ra
- Danh sách vùng và trạm ở `noi-dung/ban-do.json`; vùng chưa khám phá hiện màu nhạt, đậm dần theo số trạm xong.
- Phông lấy từ gói @fontsource (giấy phép OFL, kèm trong `fonts/`).
- Trạm 1.2 dùng cây cà chua thay dâm bụt, vì cà chua thấy được hoa và quả cùng lúc.
- Thêm mức "Người lớn" ở Cài đặt. Nút loa dựng sẵn, ẩn bằng CSS, để không vẽ lại màn khi bé đang chơi.
- Wikimedia trả lỗi 429 từ môi trường này: dùng tranh SVG, ảnh thật bổ sung sau.

- Tranh sinh từ `cong-cu/ve-*.py` (chạy bằng Python khi cần vẽ lại; trang web không cần tới).
- Tên bé trên giấy khen chỉ hiện trên màn hình, không lưu.

- Trong lời kể, sương phủ lên cây, không làm ông quên. Mầm và Đốm gọi người chơi là "bạn", ông gọi "cháu", lời trang gọi "em".

- `sw.js` lấy bản mới khi có mạng, bản đã lưu khi mất mạng. Thêm hay bớt tệp thì chạy `python3 cong-cu/danh-sach-tep.py` (bộ kiểm dữ liệu sẽ nhắc).
- 10 huy hiệu thói quen ở Sổ tay (`js/loi/huy-hieu.js`): không đếm giờ, không cần ngày liền nhau. Lời đọc để thu âm: `docs/LOI_DOC.csv`, sinh bằng `cong-cu/xuat-loi-doc.py`.
- Chống chạm đúp ở `js/loi/dinh-tuyen.js`: cú chạm thứ hai trong 400 ms bị bỏ qua nếu nút dưới ngón tay đã đổi. Bài kiểm tự động vì thế bấm theo nhịp người (`may.nhip`).
- Vào lại trạm thì các bước đã qua vẫn mở. Trạm 1.4 chỉ qua khi cây khỏe ở ngày cuối, hoặc sau ba lần chăm.

## Lỗi và việc còn tồn
- Trạm 5.2: các bài báo có nhắc gây nôn hoặc tả hình nấm độc bị loại khỏi nguồn. Ý "mang theo phần nấm còn lại" và số 115 cần người có chuyên môn y tế xác nhận.
- Chương trình chưa đối chiếu với văn bản chính thức.
- Máy kiểm không có giọng Việt nên nút "Nghe" chưa được thử.
- Số ngày sống ở trạm 2.3 và số cây ở 2.4 là số minh họa (đã ghi trong "Đào sâu").

## Chặng 6, vòng mài giũa 2
- Lỗi vòng 1 kiểm lại đã hết. Vòng 2: 1 nặng, 11 vừa, đã sửa: bỏ nút "Em đã gặp cây này" ở thẻ nấm; phiếu 5.2 "chưa rõ" không còn bị hiểu là an toàn; 5.1 không bảo chạm nấm; bỏ lời khuyên trẻ bắt sâu; xưng hô Mầm, Đốm; chạm đúp nút bật/tắt; nút đi tiếp dính đáy; khung lời giữ chiều cao; cây trong vườn tự nhỏ lại khi đông.
- Từ vòng này `noi-dung/tram/*.json` là bản gốc duy nhất, sửa thẳng trên JSON.

## Chặng 6, vòng mài giũa 3
- 0 nặng, 5 vừa, đã sửa: lời mừng Vùng 5 chọi với trạm 5.2; thí nghiệm chất khoáng 4.1 chỉ khác đúng một thứ; 2.4 nhìn lại khớp với hình; dặn gai trinh nữ ở 3.3; nút đi tiếp thành dải vàng riêng ở đáy, không lẫn với nút của hoạt động.

## Chặng 6, vòng mài giũa 4
- Đi trọn 34 trạm một mạch tới kết truyện: 0 lỗi. Nội dung: 0 nặng, 2 vừa, đã sửa: nhụy bí đỏ vẽ màu vàng cam; dặn an toàn về bóng bay ở 5.3. Lỗi nhẹ đã sửa hết trừ nút "Chờ ba tuần" ở 4.1 cần cuộn thêm trên điện thoại nhỏ.

## Chặng 6, vòng mài giũa 5
- Chơi thử: 0 nặng, 0 vừa. Tranh: 2 vừa, đã sửa: bí đỏ và húng quế vẽ rễ cọc; thông vẽ lá kim từng cặp. Sửa thêm lá bóng nước mọc so le, lá phượng có gân, ba câu trò chơi dễ có hai đáp án.

## Chặng 6, vòng mài giũa 6
- 0 nặng, 3 vừa, đã sửa: lời dặn nhặt lá rụng ở 2.3, 3.3, 4.2 và phiếu in nay là "của cây mà người lớn biết rõ" (lá trúc đào khô vẫn độc); vườn tự vào tầm mắt khi mở, cả khi xoay ngang điện thoại. Mở thử 32 trang nguồn: đều có thật và khớp ý đang dùng.

## Chặng 6, vòng mài giũa 7
- 0 nặng, 3 vừa, đã sửa: cây ở 1.1 không đè lên nút đi tiếp; điện thoại xoay ngang luôn thấy lời của Mầm, Đốm (chạy đủ 7 vùng ở 740x360: `NGANG=1 node kiem-tra/choi-vung.js <vùng>`); 4.3 thêm lời dặn khi nhặt lá.

## Chặng 6, vòng mài giũa 8
- 0 nặng, 2 vừa, đã sửa: 1.5 không còn khen "hỏi trước khi chạm" sau khi bé vừa chạm; xoay ngang điện thoại thì 4.1, 2.3, 7.4 tự về đầu cảnh để thấy kết quả. Sửa thêm: 1.4 ghi đúng ngày khát, ngày úng; 2.4 còn rác thì chưa có cá cua.

## Chặng 6, vòng mài giũa 9
- Nội dung: 0 nặng, 0 vừa. Chơi thử: 1 vừa, đã sửa: xoay ngang điện thoại ở 2.4 (và 5.3, 6.3, 7.2, 7.3 cùng kiểu) nay tự đưa cảnh kết quả vào tầm mắt. Sửa thêm: lời sờ đất ở 1.4 tính theo trời nắng hay râm.

## Chặng 6, vòng mài giũa 10
- 0 nặng, 0 vừa ở cả nội dung lẫn chơi thử. Sửa 5 lỗi nhẹ (1.4 đất kiệt nước, 2.4 thả cá, câu chữ 6.1, 6.4, 7.4).

## Phóng vào chiếc lá (25/12/2026)
- Cảnh `phong-la`: một thanh Độ phóng đưa bé đi liền mạch từ chiếc lá 10 cm trên cành, qua gân, giọt sương, da lá, lát cắt, tế bào, lục lạp tới chất diệp lục. 12 phần chạm, có thước đo theo cỡ thật. Chuyến thám hiểm `vao-la`. Trạm 4.2 và 4.3 nối sang.
- Tổng: 14 cảnh, 12 chuyến. Lời chưa có giáo viên duyệt, chưa thử trên điện thoại thật.

## Một cây chung (25/12/2026)
- Cảnh `mot-cay`: cây cà chua đủ rễ, thân, lá, hoa, quả, hạt, cây con; chạm phần nào đi vào phần đó. Nút xem đường nước, đường ngọt, vòng đời.
- Bảng "Ghép cả cái cây" có ở `mot-cay` và năm cảnh `phong-re`, `phong-than`, `phong-la`, `phong-hoa`, `phong-qua`: năm phần đã ghé hay chưa, lối sang phần kế bên, lời kết khi ghé đủ năm phần. Lời ở `noi-dung/kham-pha/noi.json`.
- Tổng: 20 cảnh, 12 chuyến. Lời chưa có giáo viên duyệt, chưa có giọng đọc, chưa thử trên điện thoại thật.

## Phóng vào quả và hạt (25/12/2026)
- Cảnh `phong-qua`: từ quả cà chua trên cành, bổ đôi, tới một hạt có lớp nhầy và lông tơ, mở hạt thấy phôi cuộn tròn, vào một tế bào của lá mầm. 13 phần chạm. Trạm 6.4 nối sang; cảnh `hoa` cũ vẫn mở được và vẫn dùng cho 6.2.
- Đã đủ rễ, thân, lá, hoa, quả. Tổng: 19 cảnh, 12 chuyến.

## Phóng vào bộ rễ (25/12/2026)
- Cảnh `phong-re`: từ cây con trên khối đất cắt đứng, theo một rễ con tới đầu rễ bổ dọc, cắt ngang rễ, theo giọt nước qua lông hút, lớp vỏ, đai chắn vào mạch gỗ rồi lên thân. 13 phần chạm. Trạm 3.1 nối sang; cảnh `re` cũ vẫn mở được. Phần cuối dẫn sang `phong-than`, rồi `phong-la`.
- Tổng: 18 cảnh, 12 chuyến. Lời chưa có giáo viên duyệt, chưa có giọng đọc, chưa thử trên điện thoại thật.

## Phóng vào mốc bánh mì (25/12/2026)
- Cảnh `phong-moc`: từ lát bánh mốc trên đĩa, cắt đôi thấy sợi ăn sâu, rừng cuống và bọc bào tử, bọc vỡ, theo một bào tử bay sang chỗ sạch rồi nảy mầm, tiết chất tiêu hóa. 12 phần chạm, nhóm mới "Thế giới của nấm". Trạm 5.4 nối sang. Lời luôn dặn không chạm, không ngửi, bỏ cả gói.
- Lời chưa có giáo viên duyệt, chưa có giọng đọc, chưa thử trên điện thoại thật.

## Phóng vào thân cây (25/12/2026)
- Cảnh `phong-than`: từ cả cái cây 9 m, qua vỏ, khoét một góc thân thấy vòng gỗ, tầng sinh gỗ, mạch rây, chui vào một ống mạch gỗ, qua lỗ nhỏ trên vách rồi tới các phân tử nước nối nhau (hơn 6 tỉ lần). 12 phần chạm. Trạm 3.2 nối sang; chuyến `giot-nuoc` vẫn mở được từ màn Khám phá.
- Thước đo có thêm đơn vị mét và chữ triệu, tỉ. Lời chưa có giáo viên duyệt, chưa có giọng đọc, chưa thử trên điện thoại thật. Tổng: 16 cảnh, 12 chuyến.

## Phóng vào bông hoa (25/12/2026)
- Cảnh `phong-hoa`: thanh Chuyến đi đưa bé theo một hạt phấn dâm bụt, từ cả bông hoa, đầu nhụy, vào trong hạt phấn, theo ống phấn xuống bầu, vào noãn gặp tế bào trứng. 12 phần chạm, thước đo cỡ thật. Trạm 6.1 nối sang; 6.2 và 6.4 vẫn dùng cảnh `hoa` (từ hoa đến quả).
- Noãn, túi phôi theo sơ đồ chung của cây có hoa. Lời chưa có giáo viên duyệt, chưa có giọng đọc, chưa thử trên điện thoại thật. Tổng: 15 cảnh, 12 chuyến.

## Chặng 6, vòng mài giũa 11
- 0 nặng, 0 vừa. Sửa nốt lỗi nhẹ: câu chữ 1.4, 2.1, 2.4; hai nút gió ở 1.2 nằm cạnh nhau trên điện thoại; liên kết ở Góc thầy cô cao 48px.

## Đợt 3D cho 34 trạm
- 52 cây (cả rễ và phần trên mặt đất), 34 tranh mở đầu, tranh kết, hai tranh tìm đồ vật (2.5, 3.5), ông, Mầm, Đốm, nền vườn, chậu đậu (4.1, 4.4), sáu nơi sống (2.1) nay dựng bằng 3D rồi chụp thành ảnh webp. Trang không tải thêm three.js.
- Sửa hình ở `cong-cu/cay-3d.js`, `cong-cu/canh-3d.js`, chụp lại bằng `node cong-cu/chup-cay.js [mã]`, `node cong-cu/chup-canh.js [mã]`, rồi chạy `python3 cong-cu/danh-sach-tep.py`.
- Đợt 4: hơn 230 hình nhỏ (`tranh/mon`) và bông hoa bổ dọc ở trạm 6.1 chụp từ 3D; các hoạt động vẽ bằng mã được tạo khối tự động (`js/loi/to-khoi.js`) và đặt thêm hình 3D. Các tệp `cong-cu/ve-*.py` sinh tranh phẳng cũ, không dùng nữa. Trạm 2.4: thêm lớp nước để cá không còn nằm trong bùn.
- Còn vẽ tay: cây cà chua ở trạm 1.2 (cần tách từng bộ phận), hình trong mã của vài hoạt động chỉ được thêm sáng tối, chưa phải hình 3D.
- Màn nhận quà có lối sang cảnh 3D hoặc chuyến thám hiểm cùng chủ đề: bảng `tram` trong `noi-dung/kham-pha/danh-sach.json`.

## Đợt 51 trạm (23/12/2026)
- Người dùng muốn thêm trạm cho từng lớp: 17 trạm mới (tổng 51), 20 cây mới (tổng 72 thẻ). Lớp 1, 2, 3 có 9 trạm mỗi lớp, lớp 4 và 5 có 12.
- Trạm đi xa hơn bài học đặt `"moRong": true` ở `noi-dung/ban-do.json` (1.8, 2.9, 3.7, 3.8, 3.9, 4.7, 6.7). Các trạm này nằm ở nhóm "Mở rộng", không cần xong để nhận giấy khen. Cách chia do nhóm làm trang tự xếp, chưa đối chiếu văn bản chương trình.
- Trang chủ có nút chọn lớp, lưu ở `lop` trong máy và đổi luôn mức lời kể.
- Sửa theo góp ý: nút nổi không đè lời thoại, hàng cuối của lưới nằm giữa, chuyển màn nhanh hơn, ẩn phần Thử xem khi máy không có 3D, trang Tác giả có phần giới thiệu, bỏ nguồn không khớp ở thẻ sen.
- Kiểm: chơi trọn 51 trạm ở 3 cỡ màn hình, 17 trạm mới ở cỡ xoay ngang, mất mạng: 0 lỗi. Chưa thử trên điện thoại thật.
- Nhật ký cây thật ở `#/nhat-ky` (`js/man-hinh/nhat-ky.js`): cao, số lá, điều thấy, hình lớn dần theo số đo, in được, chỉ lưu trong `nhatKy` trên máy. Kiểm: `node kiem-tra/nhat-ky.js`.
- 70 trong 72 thẻ có tên khoa học (`khoaHoc`, `nhieuLoai` khi là cả nhóm); dương xỉ và cỏ biển để trống vì là nhóm rất rộng.
- `sw.js` chỉ tải sẵn khoảng 1,7 MB; tranh lớn và hình 3D xem tới đâu lưu tới đó, hoặc bấm "Tải hết về máy" ở Cài đặt.

## Đợt giọng đọc (23/12/2026)
- Trang phát được giọng thu sẵn theo từng câu, câu chưa thu dùng giọng của máy. Cách làm ở `docs/GIONG_DOC.md`. Chưa có tệp giọng nào: đang chờ chủ dự án tạo.
- 27/12/2026: chủ dự án tự chạy phần mềm giọng. Ta xuất `csv/` 5 cột (mỗi giọng mỗi đợt một tệp), nhận lại `<ma>.wav` bằng `cong-cu/nhan-giong.py`. Ba giọng: Ông; Mầm chung với Đốm; Lời dẫn.
- Câu trang ghép lúc chơi (`Chậu B lại có … rồi.`, tên vật trước câu hỏi, …) nay nằm trong danh sách qua `cau_ghep()` ở `cong-cu/loi_chung.py`; đổi mẫu câu trong `js/` thì sửa ở đó. Tổng 4.618 câu, đợt 1 không đổi. Còn hai câu có số trạm (chuyển máy) dùng giọng của máy.
- Đã gom theo lời truyện mới (phim mở đầu, cuốn sổ, câu đáp ở đoạn đoán, tuyến Huế). `phim.js` chờ giọng thu qua `dangDoc()`.
- `cong-cu/xuat-loi-doc.py` nay gom cả lời trong hoạt động, trò chơi và phần 3D; `nhan-giong.py` ghép tệp giọng; `goi-loi.py` chia lời thành gói để nhờ sửa câu chữ và nhận về có soát. Kiểm: `node kiem-tra/giong-doc.js`.

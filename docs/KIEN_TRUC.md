# Kiến trúc

- `index.html` là khung duy nhất. `js/loi/dinh-tuyen.js` đổi màn theo `#/ten/tham-so`.
- `js/man-hinh/tram.js` chạy sáu nhịp (Đoán, Khám phá, Vỡ lẽ, Chơi, Ngoài đời, Quà) từ `noi-dung/tram/<id>.json`. Trạm chỉ mở khi `"sanSang": true` trong `noi-dung/ban-do.json`.
- Nội dung có thể chia theo tuổi bằng `{ "be": …, "lon": … }` (hàm `theoMuc`). Mức `nguoi-lon` dùng phần `lon` và mở sẵn "Đào sâu".

## Hoạt động khám phá: `js/kham-pha/<module>.js`
`export default async function (khung, { thamSo, xong })`: dựng trong `khung`, gọi `xong()` khi bé đã thử đủ. Mọi câu chữ nằm trong `thamSo`.

## Trò chơi: `js/tro-choi/<loai>.js`
`export default function (khung, { ...choi, ...deTheoTuoi, xong })`.

| Loại | Dữ liệu |
|---|---|
| `phan-loai` | `loiMo`, `gio[{id,ten}]`, `mon[{id,ten,gio[],dung,goiY}]`; tranh món ở `tranh/mon/<id>.webp` |
| `noi-cap` | `loiMo`, `cap[{a:{anh,ten}, b, dung, goiY}]` |
| `tim-tranh` | `loiMo`, `tranh`, `moTa`, `mon[{ten,x,y,de,dung}]`, `nhieu[{ten,x,y,noi}]` (x, y theo % tranh) |

Phiếu in: `#/phieu/<mã>`, nội dung ở `noi-dung/phieu.json`, dựng bởi `js/man-hinh/phieu.js`.

## Đồ dùng chung
- `js/loi/keo-tha.js`: vật có `data-vat`, đích có `data-dich`. Tự có cách chạm chọn rồi chạm đích, và phím Enter.
- `js/man-hinh/chung.js`: `tao`, `loiThoai`, `bongThoai` (đổi được câu, đọc cho trình đọc màn hình), `nutLoa`, `taiTranh` (nhúng SVG để cử động).
- `js/loi/am-thanh.js`: `keng`, `vui`, `ngo`, `doc(cau, ai)`. Giọng thu sẵn ở `js/loi/giong-doc.js`, xem `docs/GIONG_DOC.md`. Nút loa tự ẩn khi câu chưa thu và máy không có giọng Việt.

## Tranh
- `tranh/cay/<id>.webp` (cả rễ) và `<id>-vuon.webp` (trên mặt đất): ảnh chụp từ hình 3D trong `cong-cu/cay-3d.js`, tạo bằng `node cong-cu/chup-cay.js <id>`. Tranh mở đầu trạm và nhân vật: `cong-cu/canh-3d.js`, tạo bằng `node cong-cu/chup-canh.js <mã>`. Tệp trong `cong-cu/` không được trang tải.
- `tranh/mon/<id>.webp`: hình nhỏ 240 x 240, dựng trong `cong-cu/mon-3d.js` (`MON`: hình 3D, `PHU`: lớp phẳng phủ thêm như mũi tên, khí), chụp bằng `node cong-cu/chup-mon.js [mã]`. Mã bắt đầu bằng `e-` là đồ đặt trong hình vẽ của hoạt động.
- `js/loi/to-khoi.js`: tự thêm sáng tối cho mọi SVG vẽ trong hoạt động. Mã hoạt động chỉ cần ghi màu phẳng; muốn giữ phẳng thì thêm `data-phang`. Hàm `hinh()` đặt một hình nhỏ vào trong SVG.
- `tranh/canh/<id>.svg` (640×360): cảnh mở đầu, cử động bằng CSS trong SVG, có `prefers-reduced-motion`.

## Kiểm tra
- `node kiem-tra/du-lieu.js`: đủ trường, đủ tệp. `node kiem-tra/chup.js`: mọi màn, 3 cỡ.
- `node kiem-tra/choi-1-2.js`: chơi trọn trạm 1.2 ở 3 cỡ, ảnh ở `kiem-tra/anh-tam/`.
- `node kiem-tra/choi-vung.js <vùng> [trạm...]`: chơi trọn các trạm của một vùng ở 3 cỡ.

## Khám phá 3D: `#/kham-pha` và `#/kham-pha/<mã>`
- `js/man-hinh/kham-pha.js`: màn chọn và bảng lời. `js/khong-gian/may-dung.js`: vòng vẽ, xoay, phóng, chốt, tự giảm chất lượng. `do-nghe.js`, `cay-coi.js`: hình dùng lại.
- `js/khong-gian/canh/<mã>.js` xuất một hàm nhận ngữ cảnh, trả về `goc` (khung nhìn đầu), `diem` (vị trí từng chốt, `an()` khi chưa có), `capNhat(t, dt, s)`, `tin(s)` (mã câu kết quả), `lam` (việc của nút bấm).
- `noi-dung/kham-pha/<mã>.json`: `diem` (be/lon, hoặc `tung` theo lựa chọn, `luc` là thời điểm thấy được, `toi` là cảnh đi tiếp), `dieuKhien` (`thanh`, `bat`, `lam`), `tin`, `daoSau`, `nguon`. Thêm cảnh thì ghi vào `danh-sach.json`.
- Mỗi phần có thêm `vi` (lời ví von). Mỗi cảnh có `do`: câu Đố em gồm `hoi`, `chon`, `dung`, `giai`, và `dat` hoặc `xem` để diễn câu trả lời trên hình. Cảnh có thể xuất `cham(tia)` để phản ứng khi bé chạm thẳng vào vật (trả về mã trong `tin`).
- `dom-dom.js`: Đốm bay tới phần đang xem, bụi sáng. `lan.js`: vòng tròn che màn khi chui sang cảnh khác.
- Chuyến thám hiểm `#/kham-pha/chuyen-<mã>`: `js/man-hinh/tham-hiem.js` bọc `canh3d` và nghe việc bé làm qua `kenh`. Lời ở `noi-dung/kham-pha/tham-hiem.json`, mỗi chặng có `canh`, `s` (trạng thái đặt sẵn), `viec`, `goiY`, `xong` và `can`: `{cham}`, `{dat,tu,den}`, `{lam}` (hai kiểu sau thêm được `khi`), hoặc `{doan,dung}`. Kiểm bằng `node kiem-tra/tham-hiem.js [mã]`.
- Máy không có WebGL2 thì hiện ảnh bìa, lời vẫn đọc được. Bật "giảm chuyển động" thì cảnh đứng yên cho tới khi bấm nút chạy.
- `tranh/vung-<số>.webp` chụp từ `cong-cu/vung-3d.js`.
- Cảnh phóng sâu (`phong-la`): mọi tầng nằm trong một hệ tọa độ thật tính bằng micrômét, khai báo bằng `nhom(gốc, đơn vị, từ, đến)`; đổi hành trình ở bảng `DI`. Mặt lá vẽ bằng một hàm shader ra năm ảnh nét dần. Cảnh trả thêm `phongTheo` (thanh điều khiển mà lăn chuột, chụm ngón và nút +/- cùng đẩy), `huongTheo()` (hướng nhìn), `thuoc()` (thước đo). `thu-vien/three.js` đóng gói lại từ `cong-cu/goi-three.js`, thêm `WebGLRenderTarget`. Kiểm: `LUONG=1 node kiem-tra/kham-pha.js phong-la`.
- `phong-hoa` dùng cùng cách, nhưng khung nhìn bám theo đầu ống phấn (`tien(u)` là quãng ống đã mọc). Mặt cắt là dải phẳng, tế bào do shader `mo(màu, vách, số ô ngang, dọc)` vẽ; `tenDau` là chữ trên thước ở mức đầu.
- `phong-than`: các lớp thân vẽ bằng một hàm shader `lopThan(s, q, ngang)` dùng chung cho mặt khoét xa và phần dựng kỹ; `VI` là vùng dựng kỹ, mặt xa tự khuyết chỗ đó. Quãng từ lỗ vách tới phân tử nước đi qua màn nước `manNuoc`.
- `phong-moc`: sợi và cuống là ống bề dày gần bằng 0, shader `soi` nới ra theo khung nhìn (`uDay`) nên nhìn xa vẫn thấy lông. Từ u 0,77 khung nhìn bám theo bào tử. Sợi nấm non mọc theo `mocU`.
- `phong-re`: `uXe` mở mặt bổ dọc đầu rễ, `uCat` hạ dao cắt ngang xuống y = 0. Tế bào mặt cắt ngang là các cốc đặt theo danh sách `te` (vòng và nhồi `trong`).
- `phong-qua`: đường viền quả là hàm `canhQ(góc)`, dùng chung cho hình khối và shader mặt bổ. `uZ` bổ quả, `uMo` mở hạt, `uKh` khoét lá mầm lộ mảng tế bào.
- Cây chung: `ghepCay()` trong `js/man-hinh/kham-pha.js` đọc `noi-dung/kham-pha/noi.json` (`phan`: năm phần; `noi`: lối đi từ mỗi cảnh). Thêm phần mới thì thêm vào cả hai chỗ.

## Phần thêm ở đợt 51 trạm
- `js/kham-pha/chung-kp.js`: khung dùng chung cho hoạt động mới (`lam` trả về `noi`, `viec`, `ve`, `keo`, `bay`), cùng `nhomChon`, `thanhKeo`, `hoi`, `chay`. `ngau-nhien.js` cho số ngẫu nhiên lặp lại được.
- `cong-cu/cay-3d-2.js`, `cong-cu/canh-3d-2.js`: cây và cảnh mở đầu mới; hai tệp này xuất lại mọi thứ của tệp cũ, công cụ chụp chỉ cần trỏ tới đây.
- `moRong: true` ở `ban-do.json`: trạm mở rộng, không tính vào giấy khen (`theoBai` trong `js/loi/phan-thuong.js`).

## Bản đồ, câu chuyện, Huế và công cụ (đợt 6)
- Bản đồ: tranh `tranh/ban-do-ngang.webp`, `tranh/ban-do-doc.webp` chụp từ `cong-cu/ban-do-3d.js` bằng `node cong-cu/chup-ban-do.js [ngang|doc]`. Công cụ ghi luôn chỗ đứng từng vùng (phần trăm) vào `noi-dung/ban-do-cho.json`; đừng sửa tay tệp này. Sương mờ dần theo số trạm xong, dấu chân rải tới vùng đang đi.
- Câu chuyện: `noi-dung/chuyen.json`. Màn `#/truyen/mo` là phim tự chạy (`js/man-hinh/phim.js`: mỗi `canh` trong `phim` ứng với một hàm trong `CANH`), cuối phim bé xoa sương trên canvas. Màn `#/truyen` là cuốn sổ, hình cây của Mầm rõ dần theo số trang. Mỗi vùng xong thì hiện một trang sổ. Mầm là hạt nhãn.
- Tuyến Huế: `noi-dung/hue.json`, màn `#/hue/<mã>`.
- Thư viện cây `#/cay/<mã>`, so sánh `#/so-sanh/<mã>~<mã>`, tìm `#/tim/<từ>`: đặc điểm ở `noi-dung/dac-diem.json`; mục lục sinh bằng `python3 cong-cu/muc-luc.py` (chạy lại khi thêm hay đổi tên trạm, cây, cảnh, phiếu).
- Ảnh cây thật: đặt tệp vào `tranh/anh-that/`, thêm vào thẻ cây `"anhThat": {"tep", "nguoiChup", "giayPhep"}`. Chưa có ảnh nào, chưa mở kênh nhận ảnh.
- Trên lớp: `#/chieu/<trạm>`, `#/bai-10/<trạm>`; không ghi sao.
- In sổ: `#/so-tay/in`, xếp sẵn thứ tự để in hai mặt rồi gập đôi.
- Chuyển máy: `js/loi/ma-gon.js` gói tiến độ thành mã ngắn (5 bit mỗi trạm, tối đa 15 trạm mỗi vùng), `js/loi/ma-qr.js` tự vẽ mã QR, máy kia mở `#/nhap/<mã>`.
- Kiểm: `node kiem-tra/ban-do-va-cong-cu.js`.

## Nhịp Đoán có hình (đợt 7)
- `doan` trong mỗi trạm: `cauHoi`, `luaChon` (3 ý ngắn), `dung` (số thứ tự ý đúng), `dap` (lời nhân vật đáp lại từng ý, không lộ đúng sai; người nói là `toMo.loi[1].ai`), `nhinLai`. `toMo.loi[0]` hiện cùng tranh, `toMo.loi[1]` nối sau lời đáp để rủ bé đi thử.
- Hình từng ý: `tranh/doan/<trạm>-<0..2>.webp`, ghép từ ảnh có sẵn bằng `python3 cong-cu/ghep-doan.py [trạm...]`. Thêm trạm thì phải thêm ba hình; `du-lieu.js` sẽ báo nếu thiếu.
- Lý do thiết kế và nguồn nghiên cứu: `docs/TAM_LY_TRE.md`.

## Thí nghiệm ở nhà và Thật hay đùa (đợt 8)
- `#/thi-nghiem/<mã>`: `noi-dung/thi-nghiem.json`, mỗi bài có `hoi`, `chon` (3 ý), `dung`, `can`, `buoc`, `moc` (ảnh theo thời gian, mốc đầu là lúc bắt đầu), `viSao`, `anToan`, `tram`, `nguon`. Bài đã làm lưu ở `thiNghiem` trên máy.
- `#/that-dua/<số>`: `noi-dung/that-dua.json`, mỗi câu có `cau`, `that`, `giai`, `anh`, `nguon`. Trang chủ mỗi ngày hiện một câu.
- `doiAnh` trong `chung.js` chỉ đổi ảnh khi ảnh mới đã tải xong, để hình không lệch lời.
- Kiểm: `node kiem-tra/thi-nghiem.js`. Trang bỏ qua cú chạm đúp dưới 400 ms, nên bài kiểm phải chờ giữa hai lần bấm cùng chỗ.

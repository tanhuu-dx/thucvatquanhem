# Kiến trúc

- `index.html` là khung duy nhất. `js/loi/dinh-tuyen.js` đổi màn theo `#/ten/tham-so`.
- `js/man-hinh/tram.js` chạy bảy nhịp từ `noi-dung/tram/<id>.json`. Trạm chỉ mở khi `"sanSang": true` trong `noi-dung/ban-do.json`.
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

## Phần thêm ở đợt 51 trạm
- `js/kham-pha/chung-kp.js`: khung dùng chung cho hoạt động mới (`lam` trả về `noi`, `viec`, `ve`, `keo`, `bay`), cùng `nhomChon`, `thanhKeo`, `hoi`, `chay`. `ngau-nhien.js` cho số ngẫu nhiên lặp lại được.
- `cong-cu/cay-3d-2.js`, `cong-cu/canh-3d-2.js`: cây và cảnh mở đầu mới; hai tệp này xuất lại mọi thứ của tệp cũ, công cụ chụp chỉ cần trỏ tới đây.
- `moRong: true` ở `ban-do.json`: trạm mở rộng, không tính vào giấy khen (`theoBai` trong `js/loi/phan-thuong.js`).

---
name: lam-anh
description: Làm ảnh tĩnh bằng code để đăng hay trình chiếu, theo một trong các style trong phong-cach/, màu, font và logo lấy từ thư mục thương hiệu. Dùng khi cần ảnh cho bài đăng, poster, banner, ảnh bìa, thumbnail, slide một trang, khi muốn minh hoạ một ý thành hình, khi gọi tên một style, hoặc khi sửa một ảnh đã làm. Ảnh chụp hay ảnh người như thật, biểu đồ số liệu thật, thiết kế logo và video không thuộc skill này.
---

# Làm ảnh

Gọi `S` là thư mục chứa file này. Mọi đường dẫn dưới đây tính từ `S`.

- **Thương hiệu:** màu, font, logo và luật dùng logo nằm trong một thư mục thương hiệu (`thuong-hieu.json`, hai file logo, `README.md`). `dung.py` tìm theo thứ tự: `--thuong-hieu`, biến `LAM_ANH_THUONG_HIEU`, `./thuong-hieu` ở thư mục đang làm việc, `~/.lam-anh/thuong-hieu`, rồi bản mẫu `S/thuong-hieu` (TensorLab). Đọc `README.md` của thư mục thương hiệu đang dùng trước khi dựng. **Không lấy được file logo thật thì dừng và báo, không tự vẽ lại logo.** Mục "Với thương hiệu mẫu" trong mỗi `luat.md` viết cho bản mẫu; với thương hiệu khác, đọc như một ví dụ cách áp style vào thương hiệu.
- **Kiến thức chung:** [Nguyên lý chung](tham-my.md) (gồm sàn tay nghề và tự soi).
- **Style:** mỗi style một thư mục `phong-cach/<style>/` gồm `luat.md` (kiến thức rút từ ảnh thật), `<style>.js` (CSS và bộ vẽ trong một file), một ví dụ trong `vi-du/` và ảnh giới thiệu `gioi-thieu.png`. Danh sách ở bảng dưới.

Người dùng nhận xét gì về hình thức thì ghi vào mục "Đã rút ra qua góp ý" của style đó (hay cuối file này nếu áp cho mọi style) trước, rồi mới sửa.

## Các style hiện có

Mỗi style có một ảnh giới thiệu dựng bằng chính style đó (`phong-cach/<style>/gioi-thieu.png`).

| Style | Ảnh | Hợp khi |
| --- | --- | --- |
| [Swiss](phong-cach/swiss/luat.md) | ![Swiss](phong-cach/swiss/gioi-thieu.png) | Một ý gọn, rõ: thông báo, ảnh bìa, slide, thumbnail |
| [Blueprint](phong-cach/blueprint/luat.md) | ![Blueprint](phong-cach/blueprint/gioi-thieu.png) | Giải thích một quy trình hay cơ chế, so trước và sau |
| [Risograph](phong-cach/riso/luat.md) | ![Risograph](phong-cach/riso/gioi-thieu.png) | Cần ấm và có chất in: poster sự kiện, khoá học, bài đăng một ý |
| [Tạp chí](phong-cach/tap-chi/luat.md) | ![Tạp chí](phong-cach/tap-chi/gioi-thieu.png) | Trích câu, bài quan điểm, mục lục, trang mở bài; khi chữ là hình |
| [Báo in](phong-cach/bao-in/luat.md) | ![Báo in](phong-cach/bao-in/gioi-thieu.png) | Bản tin, tóm tắt tin, số liệu bày như bảng giá, ảnh bìa có tít lớn |
| [Isotype](phong-cach/isotype/luat.md) | ![Isotype](phong-cach/isotype/gioi-thieu.png) | So một con số với con số khác bằng hình đếm: thời gian, giờ công, tiền, số người |
| [Mid-century](phong-cach/mid/luat.md) | ![Mid-century](phong-cach/mid/gioi-thieu.png) | Cam kết, cách làm việc, giải thích một ý cho người mới, khi muốn ảnh vui và gần gũi |
| [Chữ động](phong-cach/chu-dong/luat.md) | ![Chữ động](phong-cach/chu-dong/gioi-thieu.png) | Khẩu hiệu, cam kết, một con số; khi câu ngắn và tự nó là ý chính |
| [Hoa văn code](phong-cach/hoa-van/luat.md) | ![Hoa văn code](phong-cach/hoa-van/gioi-thieu.png) | Dữ liệu, quy trình, trật tự và hỗn loạn; nền cho câu ngắn |
| [Gradient hạt](phong-cach/gradient-hat/luat.md) | ![Gradient hạt](phong-cach/gradient-hat/gioi-thieu.png) | Câu tuyên ngôn ngắn, ảnh bìa, mở đầu chuỗi bài; khi cần không khí hơn thông tin |
| [Neo-brutalism](phong-cach/neo-brutal/luat.md) | ![Neo-brutalism](phong-cach/neo-brutal/gioi-thieu.png) | Ý đơn giản cần nổi bật, danh sách ngắn, so sánh hai bên; khi muốn ảnh vui và mạnh |
| [Op-art](phong-cach/op-art/luat.md) | ![Op-art](phong-cach/op-art/gioi-thieu.png) | Một ý ngắn có hình rõ: chỗ khác thường, dồn về một điểm, phóng to một chỗ nhỏ |
| [Pixel](phong-cach/pixel/luat.md) | ![Pixel](phong-cach/pixel/gioi-thieu.png) | Ý về máy móc, phần mềm, tự động hoá, giờ giấc; khi muốn vui và gần trò chơi cũ |
| [Glitch](phong-cach/glitch/luat.md) | ![Glitch](phong-cach/glitch/gioi-thieu.png) | Ý về lỗi, rủi ro, hai thứ chạy cùng lúc, lời hứa không đáng tin |
| [Collage](phong-cach/collage/luat.md) | ![Collage](phong-cach/collage/gioi-thieu.png) | Ý về ghép những thứ đang có, giấy tờ, hồ sơ, đo đếm; khi muốn gần gũi, làm tay |
| [Giấy nhiều lớp](phong-cach/giay-lop/luat.md) | ![Giấy nhiều lớp](phong-cach/giay-lop/gioi-thieu.png) | Ý về tầng lớp, đi sâu dần, các bước nối tiếp, chiều sâu của vấn đề |
| [Một nét](phong-cach/mot-net/luat.md) | ![Một nét](phong-cach/mot-net/gioi-thieu.png) | Ý về con người, sự liên tục, đồng hành, làm cùng nhau |
| [Swiss-punk](phong-cach/swiss-punk/luat.md) | ![Swiss-punk](phong-cach/swiss-punk/gioi-thieu.png) | Câu ngắn mạnh, con số, mốc thời gian; khi muốn năng lượng chỉ bằng chữ |
| [Hình lỏng](phong-cach/hinh-long/luat.md) | ![Hình lỏng](phong-cach/hinh-long/gioi-thieu.png) | Ý về dòng chảy, nối liền, tách ra tự lập, chỗ nghẽn |
| [Acid Y2K](phong-cach/acid-y2k/luat.md) | ![Acid Y2K](phong-cach/acid-y2k/gioi-thieu.png) | Ý về AI, phần mềm, tự động hoá, nền tảng; khi muốn trông tương lai mà vui |
| [Isometric 3D](phong-cach/isometric/luat.md) | ![Isometric 3D](phong-cach/isometric/gioi-thieu.png) | Quy trình, mặt bằng, các bộ phận và quan hệ giữa chúng, phạm vi |

Thêm style mới thì thêm một dòng ở đây kèm ảnh giới thiệu của nó.

## Cài đặt (một lần)

- Google Chrome, Python 3 có Pillow (`python3 -m pip install --user pillow`).
- Máy có mạng khi dựng, vì chữ tải từ Google Fonts.
- Ảnh có icon thì cần bộ icon Solar, lấy một lần: `mkdir -p ~/.lam-anh/solar && cd ~/.lam-anh/solar && npm pack @iconify-json/solar && tar -xzf iconify-json-solar-*.tgz`.

Mỗi ảnh một thư mục làm việc `anh/<YYYY-MM-DD>-<tên>/` trong thư mục đang làm việc của người dùng, không đặt trong `S`.

## Làm

Gọi `L = anh/<ngày>-<tên>`.

1. **Hiểu ảnh cần gì:** dùng ở đâu, khổ nào (`KHO` trong `S/scripts/chung.py`), ảnh phải nói câu gì, chữ nào bắt buộc, số liệu nào có nguồn. Thiếu điều gì quan trọng thì hỏi.
2. **Đọc:** `README.md` của thư mục thương hiệu; `luat.md` của style (người dùng chỉ định, hoặc chọn style hợp và nói một câu vì sao); vài dòng cuối `anh/nhat-ky.md` cùng style nếu có.
3. **Tìm ẩn dụ bằng hình** cho câu ảnh phải nói, viết thành một câu trước khi dựng. Hình phải nói cùng chiều với câu: câu "không hứa tăng doanh số" mà hình là mũi tên đi lên sạch đẹp thì người lướt qua chỉ thấy lời hứa tăng. Ảnh quan trọng thì dựng nhanh vài hướng, ghép bằng `ghep.py` cho người dùng chọn.
4. **Dựng:** giờ mới mở ví dụ của style. Ẩn dụ khớp với ví dụ thì sửa từ ví dụ; không khớp thì dựng mới, chỉ mượn bộ dựng. Viết `$L/anh.html`. Khung, bộ dựng của style và logo đi qua các chỗ giữ `{{KHUNG_CSS}}`, `<script src="{{PHONG_CACH}}/<style>/<style>.js"></script>`, `{{LOGO_NGANG}}` (nền sáng) hay `{{LOGO_NGANG_TRANG}}` (nền tối), `{{BIEU_TUONG}}`, `{{ICON:ten}}`. Màu dùng biến (`var(--blue)`…), font chính dùng `var(--font-chinh)`. `python3 S/scripts/dung.py $L/anh.html --kho <khổ>` → `$L/anh.png` (thêm `--pdf` cho bản in).
5. **Tự soi:** `python3 S/scripts/kiem.py $L/anh.png`. TRƯỢT thì sửa; CẢNH BÁO thì xem từng cái. Mở PNG ra xem; không xem được ảnh thì khi giao nói rõ là chưa xem. Rồi đặt cạnh ví dụ của style bằng `ghep.py` và soi theo mục "Tự soi trước khi giao" trong [`tham-my.md`](tham-my.md).
6. **Giao:** gửi PNG (và PDF) kèm style, ẩn dụ, chỗ nào là minh hoạ hay chưa chắc. Không tự đăng. Người dùng chốt dùng thì thêm một dòng vào `anh/nhat-ky.md` (tạo nếu chưa có) với các cột: Ngày, Ảnh, Kênh, Style, Bố cục, Nền, Ẩn dụ (một câu), để ảnh sau không lặp.

## Sửa sau khi giao

| Yêu cầu | Sửa |
| --- | --- |
| Đổi chữ, số | `anh.html`, dựng và kiểm lại |
| "Na ná ảnh trước", "chán" | tìm ẩn dụ khác |
| "Xấu", "trông như web" | đặt cạnh ví dụ của style, gọi tên chỗ kém trước khi sửa |
| Thêm khổ khác | chép `anh.html` thành `anh-<khổ>.html`, sắp lại cho khổ đó, `dung.py --kho <khổ mới>` |

## Thêm style mới

Gom ảnh thật của style (ảnh của người khác chỉ dùng để học và so), phân tích vì sao chúng đẹp, đối chiếu với thương hiệu, viết thành một thư mục trong `phong-cach/`, dựng thử vài ảnh đặt cạnh ảnh mẫu, sửa đến khi người dùng duyệt. Đặt ảnh giới thiệu của style mới cạnh ảnh giới thiệu các style đã có: trông na ná một style nào thì style mới chưa đủ riêng.

## Mở rộng

- **Font đã kiểm tiếng Việt:** thêm vào `FONT_DA_KIEM` trong `scripts/chung.py`.
- **Khổ mới:** thêm vào `KHO`, `CHU_TOI_THIEU`, `SO_CHU_TOI_DA` trong `scripts/chung.py`.
- **Kiểm mới:** thêm vào `scripts/kiem.py`.

## Hướng dẫn thay thế

Khi không chạy được script, ví dụ chat trên web hoặc máy không có Chrome.

- Viết HTML như trên, tự thay các chỗ giữ: `{{KHUNG_CSS}}` bằng nội dung `khung/khung.css` trong một khối CSS; thẻ `<script src="{{PHONG_CACH}}/<style>/<style>.js">` bằng nội dung file đó trong `<script>` (file tự chèn CSS của style); thêm `:root{}` với năm màu và `--font-chinh` đọc từ `thuong-hieu.json`, `--rong`, `--cao`, `--le` (6% cạnh ngắn).
- Logo: đọc được file logo thì nhúng nguyên văn SVG. Nền tối: nhúng SVG gốc, đổi các màu trong `logo.ban_trang.doi_sang_trang` sang trắng, bỏ các chuỗi trong `bo_chuoi`. Không đọc được thì nói rõ chỗ đặt logo, không vẽ lại.
- Icon: bỏ, hoặc ghi tên icon Solar ở chỗ cần.
- Có công cụ hiển thị HTML (artifact) thì cho người dùng xem; không có thì giao file HTML.
- Tự soát theo `tham-my.md` (sàn tay nghề và mục tự soi). Ghi ngay dưới kết quả: "chưa qua script, cần kiểm lại".

## Đã rút ra qua góp ý (mọi style)

- Các bộ ảnh đầu (giấy trắng, UI thật, ghi chú tay) trông hơi web; ảnh nào cũng tiêu đề hai dòng cộng một khối giao diện; chữ quá nhỏ trên điện thoại; có chỗ trông như chưa xong. Từ đó chuyển sang đóng gói nhiều style có tên, mỗi ảnh chọn một style.
- Mấy style cổ điển trông cũ; ưu tiên style hiện đại, sáng tạo kiểu graphic. Gradient hạt và Neo-brutalism được dùng gradient và bóng đặc vì đó là chất của chúng.

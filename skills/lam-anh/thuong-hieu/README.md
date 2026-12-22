# Thương hiệu

Thư mục này giữ mọi thứ riêng của một thương hiệu: màu, font, logo và luật dùng logo. Mọi style trong `phong-cach/` lấy màu từ đây qua biến CSS, nên đổi thư mục này là cả 21 style đổi theo.

Bản đi kèm là thương hiệu mẫu TensorLab. Logo TensorLab chỉ để chạy thử và xem ví dụ; dùng cho ảnh của mình thì thay bằng thương hiệu của mình.

## Các file

- `thuong-hieu.json`: cấu hình.
- Hai file logo SVG mà `thuong-hieu.json` trỏ tới: logo ngang và biểu tượng, bản màu, nền trong, sát cạnh.
- File này: luật dùng thương hiệu cho người và AI đọc.

## Năm vai màu

Tên biến giữ nguyên với mọi thương hiệu, chỉ đổi mã màu. Style dùng theo vai, không theo tên.

| Biến CSS | Vai |
| --- | --- |
| `--blue` | Màu chính, phủ được mảng lớn |
| `--sun` | Màu nhấn, dùng ít |
| `--navy` | Nền tối |
| `--ink` | Chữ |
| `--cream` | Nền sáng ấm |

Trắng luôn dùng được. Màu khác pha từ năm màu này (`color-mix`), không thêm mã màu mới; `kiem.py` bắt mã màu lạ.

## Font

`font.chinh` là font chữ chính (biến `--font-chinh`). Font không có sẵn trên Google Fonts thì đặt đường dẫn file CSS của font vào `font.css`. Một số style có font riêng thuộc về chất của style (chữ có chân của Tạp chí, chữ máy của Blueprint), và Chữ động cần một font biến thiên có trục độ rộng như Google Sans Flex.

Font mới phải dựng thử chuỗi có dấu chồng "ỖỮẶẲ ỗữặẳ" ở cỡ lớn trước khi dùng, rồi thêm tên vào `FONT_DA_KIEM` trong `scripts/chung.py`.

## Logo

- Chỉ dùng file logo thật. Không có file thì dừng và báo, không tự vẽ lại logo.
- Không xoay, kéo méo, đổi màu, làm mờ, đặt chồng lên khối hình.
- `logo.ban_trang`: cách dựng bản chữ trắng cho nền tối từ file gốc (màu nào đổi thành trắng, chuỗi nào bỏ đi).
- `logo.nen_phai_dung_ban_trang`: trên nền màu này chỉ dùng bản trắng.
- `logo.nen_khong_dat_logo`: không đặt logo trực tiếp trên nền màu này; đặt trong một ô hay nhãn trắng.

Thương hiệu mẫu: logo khuyên dùng trên nền trắng hoặc nền trong; trên nền xanh dùng bản trắng; trên nền navy hay mực thì đặt logo trong một ô trắng.

## Giọng chữ

`tu_tranh` là các từ `kiem.py` nhắc khi gặp trong ảnh. Để trống nếu không cần.

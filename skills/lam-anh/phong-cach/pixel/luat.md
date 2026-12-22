# Style Pixel

Ảnh dựng bằng ô vuông trên lưới như màn hình máy cũ: hình bitmap phóng to, chuyển sáng tối bằng tram điểm (dither) chỉ với màu đặc, cạnh sắc không khử răng cưa. Hợp với ý về máy móc, phần mềm, tự động hoá, giờ giấc, khi muốn ảnh vui và gần với trò chơi điện tử cũ.

## Vì sao pixel hợp thời

- **Thô có chủ ý.** Các bài xu hướng 2025 nói nhiều về chất "làm tay", có khuyết điểm nhìn thấy được, lo-fi, đối lập với hình máy bóng bẩy. Ô vuông to và tram điểm là cái thô của máy tính.
- **Tram điểm thay cho gradient.** Tram Bayer bật hay tắt từng ô theo một ngưỡng lặp 4×4, nên chuyển từ đặc sang thưa mà vẫn chỉ dùng màu đặc. Đây là cách màn hình ít màu ngày trước giả độ sáng tối.
- **Lưới tuyệt đối.** Mọi hình nằm đúng ô, không xoay, không cong; giới hạn đó làm hình đơn giản, nhận ra ngay.
- **Đồ vật quen của máy tính:** thanh tiến độ, con trỏ, bong bóng chat, ngôi sao, trăng, mặt trời điểm ảnh.

## Với thương hiệu mẫu (TensorLab)

- Nền Blue (logo trắng) hay Sun (logo trong ô trắng). Điểm ảnh màu Sun, trắng, Navy, Ink. Tram navy trên xanh làm trời đêm.
- Chữ vẫn là Google Sans Flex: font điểm ảnh dễ thiếu hay vỡ dấu tiếng Việt.
- Ẩn dụ là một đồ vật quen của máy tính gắn với một ý của thương hiệu (thanh tiến độ cho "không hứa tự động 100%", trời đêm cho "trả lời khách ngoài giờ").
- Vẽ với `shape-rendering="crispEdges"` để cạnh ô sắc.

## Bộ dựng

CSS trong [`pixel.js`](pixel.js): `.px-ve`, `.px-tieu`, `.px-nho`, `.px-logo`; đổi nền bằng `--nen-px`.

[`pixel.js`](pixel.js): `Pixel.tram(svg, {o, sang, mau})` tô tram Bayer theo độ đậm `sang(x,y)`; `Pixel.anh(svg, {hinh, x, y, o, bang})` vẽ hình bitmap từ mảng chuỗi ký tự.

## Lỗi đã gặp

- Bản đầu lấy lại câu "Dữ liệu về một chỗ" với hình dồn về một khối vàng, trùng ẩn dụ của Hoa văn code và Op-art. Mỗi style nên tìm nội dung và ẩn dụ hợp với chính nó.

## Ví dụ

- [`vi-du/tien-do.html`](vi-du/tien-do.html): nền xanh, thanh tiến độ 7 ô vàng 2 ô trống, con trỏ tay chỉ vào ô trống, "Không hứa tự động 100%."

Ảnh khác đã dựng (chỉ giữ mô tả):

- Trời đêm tram navy, trăng vàng, sao, bong bóng chat ba chấm, "Trả lời khách ngoài giờ. Có người duyệt rồi mới gửi."
- Ảnh ngang nền vàng, mặt trời điểm ảnh mọc sau tờ báo cáo cột xanh, "Báo cáo mỗi sáng."

## Nguồn

- Creative Bloq, "10 graphic design trends to watch in 2025 (plus 4 to avoid)": chất làm tay và lo-fi, khuyết điểm nhìn thấy được, tránh chuyển màu máy móc vô hồn.
- Tram Bayer (ordered dithering) là kỹ thuật đồ hoạ máy tính quen thuộc; mô tả ở đây theo kiến thức chung.

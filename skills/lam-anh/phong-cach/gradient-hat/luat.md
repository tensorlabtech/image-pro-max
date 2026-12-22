# Style Gradient hạt

Ảnh kiểu poster đương đại: những quầng màu chuyển mềm pha từ màu thương hiệu, phủ một lớp hạt nhiễu như phim, và một chi tiết sắc nét (đường cắt, vòng tròn, chấm) làm điểm neo. Hợp với câu ngắn mang tính tuyên ngôn, ảnh bìa, ảnh mở đầu chuỗi bài, khi cần không khí hơn là thông tin.

Gradient là chất chính của style này.

## Vì sao gradient có hạt hợp thời

- **Hạt là cái mới của gradient.** Gradient trơn trông như hình máy sạch bóng, vài năm trước đã cũ; thêm nhiễu thì có chất liệu, như ảnh phim hay giấy in, bớt cảm giác kỹ thuật số.
- **Quầng mềm, lớn, tràn mép.** Mảng màu không có viền, to quá khổ ảnh và bị cắt ở mép, nên đọc như ánh sáng chứ không như hình.
- **Một chi tiết sắc.** Giữa toàn mảng mềm, một đường thẳng, một vòng mảnh, một chấm đặc sắc nét là chỗ mắt dừng và là nơi đặt ẩn dụ.
- **Màu chuyển có câu chuyện:** từ màu này sang màu kia như từ trạng thái này sang trạng thái khác (trước và sau, ta và khách).
- **Chữ đơn giản.** Một họ chữ không chân, cỡ vừa đến lớn, đậm vừa; không trang trí thêm vì nền đã đủ mạnh.

## Với thương hiệu mẫu (TensorLab)

- Pha màu chỉ từ năm màu thương hiệu và trắng. Nền navy hay xanh cho logo bản trắng; nền kem cho logo bản màu.
- Vàng mờ dần trên nền navy hay xanh ra màu ô liu đục. Quầng vàng nên đặt trên nền sáng (kem), hoặc chuyển vàng sang trắng ở tâm và tắt nhanh ở rìa.
- Hạt phủ bằng `gradient-hat.js`, đủ thô và đậm để thấy rõ khi xem cỡ điện thoại; hạt mịn quá thì mất ngay khi ảnh bị thu nhỏ.
- Chữ trắng không nằm trên phần vàng sáng; ngắt dòng để chữ nằm gọn trong phần tối.
- Câu chữ thật của thương hiệu; style này hợp câu ngắn, ít chữ.

## Bộ dựng

CSS trong [`gradient-hat.js`](gradient-hat.js): `.gh-khoi` (khối mềm định vị tuyệt đối, tự đặt kích thước và `background: radial-gradient(...)`), `.gh-tieu`, `.gh-nho`, `.gh-logo`.

[`gradient-hat.js`](gradient-hat.js): phủ hạt nhiễu đơn sắc hoà kiểu overlay lên cả ảnh; `data-hat` trên `main` đổi độ đậm.

## Lỗi đã gặp

- Hai khối cầu có bóng sáng, viền sắc: trông như icon 3D trong kho ảnh. Quầng mềm tràn mép mới ra chất poster.
- Vàng mờ dần trên nền xanh đậm thành dải màu bùn.
- Hạt mịn (tần số cao, mờ) nhìn ở cỡ điện thoại gần như không thấy.

## Ví dụ

- [`vi-du/noi.html`](vi-du/noi.html): nền navy, quầng xanh bên trái và quầng vàng bên phải bị cắt thẳng ở giữa, vòng tròn trắng gãy lệch ở đường cắt, "Chỗ hỏng nằm giữa chúng."

Ảnh khác đã dựng (chỉ giữ mô tả):

- Nền kem, chấm xanh nhỏ sắc nét giữa quầng vàng mềm toả rộng, "Làm nhỏ, thắng trước."
- Ảnh ngang nền navy, quầng sáng dữ liệu mềm trong vòng trắng, chấm vàng trên vòng, "Dữ liệu và hệ thống đứng tên khách."

## Nguồn

- Kittl, "The resurgence of gradient design: but with a twist": gradient quay lại với hạt, làm mờ, lưới màu (mesh), làm khối trừu tượng và lớp phủ; màu chuyển kể chuyện.

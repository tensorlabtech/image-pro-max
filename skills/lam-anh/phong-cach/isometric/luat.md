# Style Isometric 3D

Khối hộp vẽ phẳng theo góc isometric (trục nghiêng 30°, không có điểm tụ), mỗi mặt một sắc độ (trên sáng, trái màu gốc, phải tối), không bóng mờ. Gọn, rõ, có tính hệ thống. Hợp với quy trình, mặt bằng, các bộ phận và quan hệ giữa chúng, phạm vi, thứ tự.

## Isometric dùng cho gì

- Craftwork (2026): cảnh isometric hợp khi quan hệ giữa các phần là ý chính (các bước của một quy trình, một không gian làm việc, các giai đoạn). Bắt đầu với ít khối nhất đủ cho thấy quan hệ; phần giải thích để ở chữ, vì nhãn nhỏ trong phối cảnh khó đọc; giữ hướng bóng và tỉ lệ thống nhất.
- Design Shack: giữ đúng một góc nhìn cho mọi vật (lệch góc thì nhìn chói), tránh vẽ quá kỹ khiến người xem nhìn cách dựng thay vì ý, tránh vẻ hoạt hình và màu loè loẹt.

## Với thương hiệu mẫu (TensorLab)

- Khối Blue cho các bộ phận và phần mềm; một khối Sun là chỗ mang ý (chỗ mất tiền, phần mềm được chọn, phần đã dựng). Sàn trắng hay kem, trên nền xanh thì ô sàn là sắc nhạt của Blue.
- Ba mặt lấy sắc độ từ màu gốc: trên pha trắng, phải pha Navy. Sun pha Navy ra màu nâu đục, nên mặt tối của khối vàng chỉ pha rất ít.
- Thứ tự vẽ là chỗ dễ sai nhất: khối xa (x + y nhỏ) vẽ trước. Tấm sàn và đường đi trên sàn luôn vẽ trước mọi khối.
- Không gắn nhãn chữ trong cảnh; câu đặt ở vùng nền phẳng.

## Bộ dựng

CSS trong [`isometric.js`](isometric.js): `.is3-ve`, `.is3-tieu`, `.is3-nho`, `.is3-o-logo`; đổi nền bằng `--nen-iso`.

[`isometric.js`](isometric.js): `const I = Iso.tao(svg, {ox, oy, s})`; `I.khoi({x, y, z, w, d, h, mau, k})`, `I.nen({x, y, w, d, mau})`, `I.duong([[x, y], …])`, `I.diem(x, y, z)`; gọi `I.ve()` cuối cùng để xếp thứ tự. `k` ép thứ tự (tấm sàn `-1e5`).

## Lỗi đã gặp

- Tấm sàn lớn xếp theo tâm của nó nên che mất các khối phía sau; ép tấm sàn vẽ trước.
- Bậc thang xếp sai chiều: khối cao ở xa vẽ sau đè lên bậc gần.
- Kệ hai tầng không có cột đỡ trông như hai tấm ván lơ lửng; bớt còn một kệ, một ô trống và hộp được kéo ra.

## Ví dụ

- [`vi-du/ban-do.html`](vi-du/ban-do.html): mặt bằng công ty, các khối bộ phận nối bằng lối đi, khối vàng có ghim. "Bản đồ vận hành."

Ảnh khác đã dựng (chỉ giữ mô tả):

- Kệ hộp phần mềm đóng sẵn, một hộp vàng kéo ra. "Có sẵn mà hợp, dùng cái có sẵn."
- Ảnh ngang nền xanh, mặt bằng lớn, một khoảnh nhỏ có rào dựng khối vàng. "Chạy thử phạm vi hẹp."

## Nguồn

- Craftwork, "Website Illustration Trends 2026: Explained".
- Design Shack, "Isometric Design & Illustration: An Eye-Catching Trend".

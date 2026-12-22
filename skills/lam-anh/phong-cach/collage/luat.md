# Style Collage

Ảnh như trang sổ dán: mảnh giấy và mảnh giao diện cắt rời, dán chồng, nghiêng vài độ, mép xé, băng dính, sticker viền trắng, chữ cắt từng ký tự từ nhiều nguồn. Vui, có chất làm tay. Hợp với ý về ghép nhiều thứ đang có, về giấy tờ, hồ sơ, đo đếm, và khi muốn ảnh gần gũi thay vì bóng bẩy.

## Vì sao collage hợp thời

- Xu hướng 2025–2026 quay về chất làm tay và scrapbook để chống vẻ trơn bóng của ảnh máy làm: mép giấy xé, băng dính washi, sticker viền trắng dày, vé, tem, hoá đơn, giấy kẻ dòng, chữ cắt từ tạp chí trộn với chữ máy đánh.
- It's Nice That gọi tên "pick and mix": chữ ghép từ nhiều nguồn như thư đòi tiền chuộc, ưu tiên cá tính hơn độ đều.
- Cách xếp: các mảnh chồng lên nhau như có thật, nghiêng lệch vài độ ("không gì thẳng hàng quá"), để mép mảnh dưới ló ra, trộn nhiều loại vật liệu, nền màu đậm.

## Với thương hiệu mẫu (TensorLab)

- Mảnh dán là mảnh UI công việc thật hoặc giấy tờ (bảng tính, phiếu đơn, bong bóng chat, bìa hồ sơ, tờ tiền, thước, đồng hồ). Đây là tinh thần "UI thật" của thương hiệu mẫu, chỉ khác là cắt ra và dán.
- Không bóng đổ: mảnh chồng lên nhau chỉ bằng thứ tự lớp và màu khác nhau. Mảnh cùng màu với nền sẽ biến mất (header xanh trên nền xanh), nên đổi màu mảnh.
- Băng dính là chỗ để đặt ý: đè lên chỗ nối giữa hai mảnh, giữ một cái nhãn.
- Chữ cắt từng ký tự hợp cho câu ngắn hay tên. Mỗi ký tự giữ nguyên cả dấu trong một mảnh, và cả từ không xuống dòng giữa chừng. Câu dài thì in sạch trên một mảnh giấy xé.
- Logo trong ô trắng dán nghiêng.

## Bộ dựng

CSS trong [`collage.js`](collage.js): `.cl-manh` (mảnh đặt tuyệt đối, `--xoay`), `.cl-dan` (viền sticker), `.cl-bang`, `.cl-gim`, `.cl-chu`, `.cl-logo`; đổi nền bằng `--nen-cl`.

[`collage.js`](collage.js): `data-xe="t r b l"` xé mép các cạnh (`data-xe-do` độ sâu); `.cl-bang` răng cưa hai đầu; `.cl-chu[data-chu]` cắt chữ từng ký tự (`data-mau` chọn cặp màu theo số thứ tự, `data-hat` trên khung đổi lần cắt); `data-ke` giấy kẻ dòng. Sticker dạng hình thì vẽ SVG với nét trắng dày `paint-order="stroke"`.

## Lỗi đã gặp

- Chữ cắt từng ký tự xuống dòng giữa một từ ("đ / o"); phải gom ký tự của một từ thành một nhóm không xuống dòng.
- Mảnh bong bóng chat dạng hộp bo góc trông như thẻ; thêm đuôi mới thành bong bóng.

## Ví dụ

- [`vi-du/phan-mem.html`](vi-du/phan-mem.html): bảng tính, phiếu đơn, bong bóng chat dán sát, băng dính vàng đè lên chỗ nối. "Giữ phần mềm đang dùng."

Ảnh khác đã dựng (chỉ giữ mô tả):

- Tiêu đề cắt chữ, thước giấy, đồng hồ bấm giờ sticker, mẩu tờ tiền. "Đo trước, đo sau."
- Ảnh ngang, bìa hồ sơ navy, nhãn "Công ty anh chị" dán băng dính. "Dữ liệu đứng tên khách."

## Nguồn

- Pixlr, "Handmade, Scrapbooked, and Dopamine-Bright": mép xé, băng washi, sticker viền trắng, vé, tem, giấy kẻ, chữ cắt tạp chí, nghiêng lệch, chồng lớp, nền đậm.
- It's Nice That, xu hướng đồ hoạ 2026: "pick and mix" chữ ghép, kho mảnh cắt rời xếp như mẫu vật, scrapbook và collage chống vẻ số trơn bóng.

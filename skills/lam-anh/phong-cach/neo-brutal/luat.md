# Style Neo-brutalism

Ảnh kiểu poster neo-brutalism: viền mực dày, bóng đặc lệch xuống phải không mờ, màu phẳng tươi, chữ in hoa khối to, các mảng hơi xoay như dán tay, vài ngôi sao và mũi tên. Hợp với ảnh vui, mạnh, rõ: một ý đơn giản cần nổi bật giữa bảng tin, danh sách ngắn, so sánh hai bên.

Bóng đặc lệch là chất chính của style này.

## Vì sao neo-brutalism nổi bật

- **Viền dày và bóng đặc** làm mỗi mảng như một vật cắt ra dán lên, có độ dày, mà không cần đổ bóng mờ hay phối cảnh.
- **Màu phẳng tươi, tương phản cao**, ít màu: một nền, hai ba màu mảng, mực đen cho viền.
- **Chữ là khối.** Chữ in hoa đậm, rộng, đặt trong nhãn có viền; chữ và hình cùng một luật.
- **Hơi lệch, hơi xoay.** Mảng xoay vài độ, xếp chồng không thẳng hàng, như làm bằng tay, nên không giống giao diện.
- **Vật thể thật.** Ẩn dụ là đồ vật đơn giản (băng dính, con dấu, viên gạch) vẽ bằng khối viền dày.

## Với thương hiệu mẫu (TensorLab)

- Nền Sun, Cream hay Blue. Logo đặt trong ô trắng viền dày có bóng đặc (`.nb-logo`), nên đúng luật logo trên nền trắng.
- Bóng luôn đặc, màu mực, lệch cùng một hướng trong cả ảnh; không mờ, không nhiều hướng.
- Neo-brutalism là trào lưu giao diện web, nên dễ thành ảnh trông như trang web: tránh hàng thẻ thẳng đều, nút bấm, thanh điều hướng. Xếp mảng chồng lên nhau, xoay, to nhỏ khác hẳn nhau.
- Câu chữ thật của thương hiệu.

## Bộ dựng

CSS trong [`neo-brutal.js`](neo-brutal.js): `.nb-ve` (khung SVG phủ ảnh), `.nb-khoi` (chữ khối in hoa), `.nb-nho`, `.nb-nhan` (nhãn viền dày bóng đặc; `.xanh`, `.vang`, `.kem`), `.nb-logo`. Biến `--vien` (độ dày viền), `--lech` (độ lệch bóng), `--nen-nb` (nền).

[`neo-brutal.js`](neo-brutal.js): hình SVG có `data-bong` được viền mực dày và thêm bóng đặc lệch (`data-bong="14"` là độ lệch, `data-vien` là độ dày viền).

## Lỗi đã gặp

- Bốn cam kết xếp thành bốn thẻ nhỏ cách đều nhau trông như danh sách trên web; xếp thành tháp bốn viên gạch to, chạm nhau, hơi lệch thì thành vật thể.
- Nhãn chữ dài xuống dòng trong khung hẹp làm chữ in hoa sát nhau; nhãn nên ngắn để nằm một dòng.

## Ví dụ

- [`vi-du/duyet.html`](vi-du/duyet.html): nền vàng, nhãn xanh "AI đề xuất", mũi tên trắng dày, con dấu tròn có dấu tích, nhãn "Người duyệt".

Ảnh khác đã dựng (chỉ giữ mô tả):

- Nền kem, tháp bốn viên gạch là bốn cam kết, viên dưới cùng "Dữ liệu đứng tên khách".
- Ảnh ngang nền xanh, hai khối phần mềm có khe, miếng băng dính sọc dán ngang khe, "Chỗ hỏng nằm giữa chúng."

## Nguồn

- Kiến thức chung về neo-brutalism trong thiết kế đồ hoạ và giao diện 2022–2025 (viền đen dày, bóng cứng lệch, màu phẳng bão hoà, chữ khối). Chưa đọc lại một nguồn cụ thể trong lần soạn này.

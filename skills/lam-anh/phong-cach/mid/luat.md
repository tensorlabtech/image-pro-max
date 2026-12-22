# Style Mid-century thân thiện

Ảnh như minh hoạ sách và quảng cáo thập niên 1950: hình cắt giấy mép hơi méo, nhân vật ghép từ vài hình đơn giản, nền một màu ấm, chữ bo tròn, vài ngôi sao và chấm trang trí. Hợp với cam kết, cách làm việc, bài giải thích một ý cho người chưa biết gì về AI, khi muốn ảnh vui và gần gũi.

Kiến thức rút từ các bài tổng hợp về thiết kế mid-century (nguồn ở cuối) và sách tranh, minh hoạ của Paul Rand, Charley Harper, Saul Bass.

## Vì sao kiểu này dễ mến

- **Hình rút gọn về khối đơn giản** (tròn, chữ nhật, tam giác) rồi ghép thành người, vật. Bớt chi tiết đến mức tối thiểu vẫn nhận ra.
- **Mép không hoàn hảo.** Hình cắt bằng kéo, xé giấy, nên cạnh hơi méo, góc không đều. Chính chỗ chưa thẳng làm ảnh có hơi người, khác hẳn hình vẽ máy.
- **Một ẩn dụ, một cảnh.** Ảnh kể một tình huống nhỏ: máy đưa giấy, người đóng dấu; cầu thang có cửa. Nhân vật là người bình thường, mặt chỉ có hai chấm mắt và một nét cười.
- **Màu phẳng, ít màu, nền đầy màu.** Màu đặt cạnh nhau tương phản mạnh, không đổ bóng, không chuyển màu.
- **Bố cục bất đối xứng**, chữ căn trái, cảnh tràn ra mép ảnh.
- **Chất liệu:** giấy in sẵn sọc, chấm, ô ca-rô được cắt ra dán vào; một vài mảng có hoa văn làm ảnh có chất in thật, khác hình phẳng của web.
- **Trang trí nhỏ:** ngôi sao bốn cánh, hình boomerang, chấm rải, dùng vài cái để lấp khoảng trống, không phủ kín.

## Với thương hiệu mẫu (TensorLab)

- Nền Sun, Blue hay Cream. Logo đặt trong một nhãn dán trắng bo tròn đủ to để đọc trên điện thoại, vì luật thương hiệu chỉ cho logo trên nền trắng.
- Áo nhân vật trắng hay xanh; tóc, mắt, nét cười màu mực. Mảng đen lớn làm cảnh nặng.
- Chữ Google Sans Flex với trục bo tròn `ROND` 100, đậm vừa (khoảng 550).
- Câu chữ lấy từ cam kết và câu chuyện thương hiệu.

## Bộ dựng

CSS trong [`mid.js`](mid.js): `.mc-tieu`, `.mc-nho`, `.mc-cat` (khung hình vẽ), `.mc-nhan-dan` (nhãn dán trắng chứa logo); đổi nền bằng `--nen-mc`.

[`mid.js`](mid.js): mọi hình có `data-cat="2"` trong `<svg class="mc-cat">` được vẽ lại mép hơi méo (số là độ méo). Chấm nhỏ, mắt, nét cười không gắn `data-cat`. Đổi `data-hat` trên `main` để ra kiểu méo khác. `data-van="soc"` hay `data-van="cham"` phủ sọc chéo hay chấm lên hình, `data-van-mau` đổi màu hoa văn.

## Lỗi đã gặp

- Vẽ AI thành con robot có mắt thì thành hình minh hoạ chung chung ai cũng dùng; một cái máy cụ thể (máy in phiếu, máy đóng dấu) kể đúng việc hơn.
- Logo trong nhãn tròn nhỏ không đọc được trên điện thoại; nhãn dạng viên thuốc cho logo ngang to hơn trên cùng diện tích.
- Chỉ toàn hình phẳng mép méo thì trông như tranh trẻ con; thêm hình học rõ ràng và vài mảng có hoa văn mới ra chất mid-century.

- Ẩn dụ "đá kê qua sông" với tấm ván về bờ: tấm ván đứng dưới hòn đá trông như cây nấm. Hình cần nhận ra ngay; cầu thang có cửa ở mỗi bậc rõ hơn.
- Tô một hình bằng màu có độ mờ trên nền màu khác ra một màu lạ (vàng mờ trên xanh thành xám xanh). Cắt giấy là màu đặc.
- Ba chìa khoá xoay quanh cùng một điểm thì chồng lên nhau thành một khối; xoè ra từ ba điểm trên vòng.

## Ví dụ

- [`vi-du/duyet.html`](vi-du/duyet.html): nền vàng, máy in phiếu xanh in ra tờ giấy, người áo trắng cầm con dấu, "AI đề xuất, người duyệt."

Ảnh khác đã dựng (chỉ giữ mô tả):

- Nền xanh, cầu thang vàng mỗi bậc một cánh cửa, người đang leo, cờ trên cùng, "Làm nhỏ, thắng trước. Mỗi bước đều có lối ra."
- Ảnh ngang nền kem, chùm ba chìa khoá có thẻ "Tên khách", "Dữ liệu và hệ thống đứng tên khách."

## Nguồn

- Creative Bloq, "Mid-century modern graphic design: a designer's guide": hình học đơn giản, màu tươi hoặc màu đất, chữ không chân hình học, bố cục bất đối xứng, minh hoạ rút gọn; Paul Rand, Saul Bass, Cipe Pineles.

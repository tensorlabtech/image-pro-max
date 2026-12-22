# Style Risograph

Ảnh trông như in bằng máy Risograph: giấy kem, hai mực Blue và Sun, mực có hạt, các lớp hơi lệch nhau, chỗ hai mực chồng lên nhau ra màu thứ ba. Hợp với ảnh cần ấm và có tay nghề hơn Swiss: bài đăng một ý, ảnh bìa, poster sự kiện, ảnh khoá học.

Kiến thức rút từ hướng dẫn in của các xưởng Riso và bài viết về kiểu in này (nguồn ở cuối). Thương hiệu mẫu vốn chỉ có hai màu chính, nên hợp với in hai mực.

## Máy Riso in thế nào, và vì sao trông như vậy

- **Mỗi mực một lớp.** Máy in từng màu một, như in lụa. File chia thành từng lớp xám, mỗi lớp một mực. Một mực dễ nhất, hai mực vẫn đơn giản; càng nhiều mực càng khó.
- **Mực hơi trong nên in chồng ra màu mới.** Xanh chồng vàng ra xanh lục, hồng chồng xanh ra tím. Phần lớn sức hút của Riso nằm ở chỗ chồng này: với hai mực đã có ba màu. Xưởng UX Pilot khuyên chọn cặp mực chồng lên nhau ra màu đẹp; hai mực đậm chồng nhau dễ ra màu bẩn.
- **Lệch 1–2 mm giữa các lớp.** Các lớp in lần lượt nên không khớp tuyệt đối. Lệch nhẹ trông có tay nghề; lệch ở chỗ cần khít (viền mảnh một màu bao quanh hình màu khác, chữ màu này nằm sát khung màu kia) trông như lỗi. Xưởng Oxford Green Print khuyên chừa khoảng 5 mm giữa hai thứ khác màu cần đứng sát nhau, hoặc làm chúng cùng một màu.
- **Mực ăn không đều, có hạt.** Mảng đặc lớn in dễ loang lổ; xưởng khuyên giữ độ phủ dưới khoảng 70% cho mảng lớn. In tram (lưới chấm) là cách cho mảng nhạt, mỗi mực một góc tram.
- **Chữ:** mực đậm (đen, xanh đậm) hợp với chữ nhỏ; mực nhạt (cam, hồng, vàng) không hợp với chữ nhỏ. Chữ trắng mảnh trên mảng mực dễ mất; chữ trắng to hay đậm thì ổn. Ở đây chữ in bằng mực xanh; chữ trên mảng xanh thì để hở giấy (màu kem).
- **Giấy là một phần của ảnh:** giấy không tráng, hơi ngà, mực thấm vào.

## Với thương hiệu mẫu (TensorLab)

- Giấy Cream, mực Blue và Sun. Blue chồng Sun ra một màu xanh lục không có trong bảng màu. `riso.js` trộn lớp xanh kiểu "darken" thay cho "multiply" để màu chồng sáng hơn, đỡ bẩn.
- Logo bản màu trên giấy kem đọc rõ, chấm vàng vẫn thấy.
- Riso hợp với hình đơn giản, mảng lớn, ẩn dụ dễ đọc: một hàng con dấu, một xấp giấy in nhiều bản, một vệt bút dạ trên bảng kê. Chỗ hai mực chồng nhau là chỗ đáng đặt ý nghĩa.

## Bộ in

[`riso.js`](riso.js) giả lập in: tô màu mực cho từng lớp `<svg class="ri-lop" data-muc="blue|sun">`, khoét hạt li ti và làm mực chỗ đậm chỗ nhạt, dời lớp vàng lệch vài px, trộn kiểu in chồng (multiply), in tram khi hình có `data-tram`. Chữ HTML có class `ri-chu` được in cùng hạt. Cú pháp ở đầu file. Phần CSS trong cùng file đặt giấy, chữ và lớp.

Muốn một phần của lớp sau không in đè lên hình phía trước (như xấp giấy bị tờ trên che), cắt phần đó bằng `clipPath` trong cùng lớp.

## Ví dụ

- [`vi-du/dong-dau.html`](vi-du/dong-dau.html): mười một con dấu xanh giống hệt nhau, một chỗ in vàng và con dấu lệch khỏi nó. "AI đóng dấu việc lặp, người xét chỗ khác thường."

Ảnh khác đã dựng (chỉ giữ mô tả):

- Một xấp phiếu in tram xanh xếp lệch như in nhiều bản, tờ trên cùng in vàng đặc, dòng kẻ xanh in chồng lên. "Một mẫu phiếu, gõ lại ba mươi lần."
- Hai bản kê in xanh đặt cạnh nhau, một vệt bút dạ vàng quét ngang dòng lệch. "Đối soát công nợ cuối tháng."

## Nguồn

- Dribbble, "An Intro to Risograph Printing": mỗi mực một lớp, in chồng ra màu mới, lệch và loang là đặc tính.
- Oxford Green Print, "Design for Riso": lệch 1–2 mm, chừa 5 mm giữa hai màu sát nhau, mảng lớn dưới 70%, mực nhạt kém cho chữ nhỏ, chữ trắng mảnh dễ mất.
- UX Pilot, mẫu poster "Riso Duo": giấy ngà, hai mực, lớp sau lệch khỏi lớp trước, chỗ chồng nhân màu.
- Các hướng dẫn chuẩn bị file Riso của MICA, MCAD, SAIC: tách lớp xám, góc tram.

## Đã rút ra qua góp ý

- Được duyệt ngay vòng đầu.

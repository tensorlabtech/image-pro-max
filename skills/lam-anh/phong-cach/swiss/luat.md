# Style Swiss

Hình khối đơn giản phối với nhau trên một lưới, làm nên một ẩn dụ cho thông điệp, chữ ít và gọn. Hợp với bài đăng nói một ý, thông báo, ảnh bìa, slide, thumbnail.

File này là kiến thức rút từ một bộ 20 poster Swiss, các poster kinh điển của Müller-Brockmann, Hofmann, Gerstner, và các vòng góp ý khi dựng.

## Học từ poster thật

- Nhân vật chính là hình, hoặc chữ phóng cực lớn, không phải tiêu đề to vừa đủ đọc.
- Hình là một hệ có quan hệ (đồng tâm, cùng nhịp, lặp, khớp nhau), không phải một vật đặt giữa khung.
- Hình khối đơn giản: tròn, nửa tròn, vòm, phần tư tròn, tam giác, ô vuông, vòng đồng tâm, sọc, lưới chấm. Ghép bằng cách lặp một nguyên tố và cho một ô khác đi, xoay cùng nguyên tố để tạo hướng, ghép khít và chừa một khe có chủ ý, hay chồng màu đặc lên nhau.
- Poster thật dám dùng nền màu phủ kín và khối hình màu lớn. Ít màu, mỗi màu một vai.
- Chữ nhỏ chia thành nhiều khối ngắn đứng theo cột, tạo nhịp; không phải một đoạn văn. Chữ đôi khi xoay dọc hay chéo để phá thế đứng.
- Lưới là bộ lọc: mọi thứ đứng trên các đường cột thì ảnh trông chủ ý. Nhánh Weingart (chữ lệch, chồng lớp) là phá lưới có chủ đích, khi ảnh cần biểu cảm.

## Với thương hiệu mẫu (TensorLab)

- Màu nền: xanh, kem hay trắng. Nền xanh thì chữ trắng, logo bản trắng; nền trắng hay kem thì chữ mực, logo bản màu. Nền navy hay mực thì luật thương hiệu không cho đặt logo.
- Chấm vàng mượn từ logo, đánh dấu chỗ AI đi vào, đọc rõ nhất khi chỉ có một. Vàng cũng làm được khối lớn.
- Ô vuông bo góc rỗng mượn từ vòng Orbit của logo, để kín, không kèm chấm, để không thành bản sao logo.

## Bộ dựng

[`swiss.js`](swiss.js) dựng nguyên tố hình trong một lưới module vuông (`data-luoi`, `data-o`, `data-co`, `data-hinh`, `data-xoay`, `data-mau`); cú pháp ở đầu file. Phần CSS trong cùng file dựng lưới cột (`--cot`), lề, khe và các class chữ.

## Ví dụ

Ba ảnh cùng một cách đặt: hình khối khoảng 2/3 trên, chữ khoảng 1/3 dưới.

- Hai hệ vòm khớp nhau, giữa hở một khe có chấm vàng: "chỗ hỏng nằm giữa" ([`vi-du/cho-hong.html`](vi-du/cho-hong.html)).

Ảnh khác đã dựng (chỉ giữ mô tả):

- Hàng lối phần tư tròn giống hệt nhau, một ô là chấm vàng: "bắt đầu từ việc lặp lại".
- Vòng đồng tâm như tâm ngắm, tâm vàng: "chẩn đoán trước".

## Đã rút ra qua góp ý

- bộ Swiss đầu: chữ đậm quá trông bẩn; nhiều ảnh toàn đen; poster thật dám dùng nền màu, khối hình màu, chữ xoay.
- lạm dụng icon; icon to không ổn.
- sau bộ 20 poster: style này phối các hình khối đơn giản với nhau. Duyệt hướng hình khối.

## Nguồn

- Một bộ 20 poster Swiss sưu tầm (không kèm trong repo).
- Poster House, "Swiss Grid": Citroën, Giselle, Weniger Lärm, Musica Viva, Schützenfest.
- ColorMe, "Swiss Design phần 1"; We and the Color, "Swiss style graphic design…".

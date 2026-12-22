# Style Isotype

Ảnh đếm bằng hình: mỗi hình đứng cho một số lượng cố định, nhiều hơn thì thêm hình. Nền màu đầy, hình đếm to, phẳng, lặp thành nhịp, một con số lớn, ít chữ. Hợp khi cần cho thấy một con số so với một con số khác: thời gian, giờ công, tiền, số người, số việc.

Kiến thức rút từ Isotype của Otto Neurath, Marie Neurath và Gerd Arntz (Vienna, từ 1925) (nguồn ở cuối).

## Vì sao hình đếm dễ hiểu

- **Thêm hình, không phóng to hình.** Đây là luật đầu tiên của Isotype. Mắt đếm và so độ dài hàng chính xác hơn nhiều so với so diện tích hai hình to nhỏ.
- **Mỗi hình một giá trị cố định trong cả ảnh**, ghi trong chú giải ("1 lịch = 1 tuần"), nên ai cũng kiểm lại được. Số lẻ thì cắt hình cuối theo phần lẻ.
- **Hình đơn giản, nhìn thẳng, không phối cảnh.** Arntz khắc hình trên gỗ, nên hình là bóng đặc, ít chi tiết, nhận ra ngay ở cỡ nhỏ. "Nhớ một hình đơn giản tốt hơn quên một con số chính xác."
- **Chữ đi kèm.** Isotype là ngôn ngữ phụ trợ: luôn có tiêu đề, nhãn hàng, chú giải. Nhãn đứng bên trái, hình chạy sang phải, các hàng thẳng mép trái để so độ dài.
- **Người chuyển (transformer).** Marie Neurath đọc số liệu thô rồi chọn một câu hỏi cho bảng trả lời. Một ảnh trả lời một câu, không bày hết số liệu.
- **Màu ít và có nghĩa:** màu phân loại (trước và sau, nhóm này nhóm kia), không để trang trí. Phần là một khoảng (có thể thêm) thì dùng cùng hình, màu nhạt hơn.

## Với thương hiệu mẫu (TensorLab)

- Hướng hiện đại: nền màu đầy (Blue hay Sun), hình đếm to chiếm phần lớn ảnh, ít chữ, một con số lớn. Hình lặp thành nhịp như hoa văn; ảnh giới thiệu hay ảnh không đếm thật có thể để hình tràn mép.
- Trên nền xanh: hình trắng, phần nhạt là trắng mờ. Trên nền vàng: hình xanh, phần nhạt là trắng đặc (`--mau-nhat: #fff; --nhat-do: 1`). Màu mờ trên nền màu khác (vàng mờ trên xanh, xanh mờ trên vàng) ra màu đục.
- Logo bản trắng trên nền xanh; trên nền vàng đặt logo trong ô trắng bo tròn (`.is-o-logo`).
- Hình đếm vẽ riêng trong `isotype.js`, phẳng và đặc như hình của Arntz; không dùng icon Solar làm hình đếm vì icon Solar là nét viền kiểu giao diện.
- Số phải thật (giá, thời gian, số người) hoặc ghi "Số minh hoạ". Đưa giá lên ảnh đăng công khai hay không là việc chủ thương hiệu quyết.

## Bộ dựng

CSS trong [`isotype.js`](isotype.js): `.is-so` (con số lớn), `.is-tieu`, `.is-nho`, `.is-nhan`, `.is-bang`, `.is-hang`, `.is-chu-giai`, `.is-o-logo`; đổi nền bằng `--nen-is`.

[`isotype.js`](isotype.js): `<div class="is-hang" data-hinh="lich" data-so="4" data-them="4" data-mau="sun" style="--co:120px">` sinh 4 lịch đặc và 4 lịch nhạt. `data-tong="14"` vẽ đủ 14 ô, `data-so` ô đầu đặc, phần còn lại nhạt (còn lại bao nhiêu trên tổng). `<span class="is-hinh-1" data-hinh="lich">` sinh một hình cho chú giải. Hình có sẵn: người, lịch, đồng hồ, tiền, giấy, máy tính.

## Lỗi đã gặp

- Bản đầu giấy trắng, hình đen nhỏ, nhãn bên trái: trông cũ và khô như slide infographic. Nền màu đầy, hình to, ít chữ mới ra chất graphic.
- Phần lẻ quá nhỏ (một buổi trên đơn vị tuần) chỉ còn một vạch, trông như thiếu hình.
- Kim đồng hồ vẽ bằng hai hình chồng nhau, khoét lỗ kiểu evenodd thì chỗ chồng bị lấp lại; vẽ kim thành một hình liền.
- Tờ tiền vẽ trong ô vuông thì thừa khoảng trống trên dưới; hình dẹt lấy dải giữa của ô.

## Ví dụ

- [`vi-du/tuan.html`](vi-du/tuan.html): ảnh ngang nền xanh, "5–10 tuần", chẩn đoán 1 lịch đặc 1 lịch mờ, chạy thử 4 đặc 4 mờ. Số của thương hiệu mẫu.

Ảnh khác đã dựng (chỉ giữ mô tả):

- Nền vàng, "70 → 16 giờ", 14 đồng hồ trong đó 3,2 đồng hồ xanh là giờ còn lại, phần trắng là giờ được trả lại. Số minh hoạ.
- Nền xanh, giá chẩn đoán, một phòng 4 tờ tiền vàng, cả công ty 8 tờ. Số của thương hiệu mẫu.

## Nguồn

- Wikipedia, "Isotype (picture language)": luật thêm hình không phóng to, giá trị cố định, không phối cảnh, chữ đi kèm, vai trò người chuyển.
- isotyperevisited.org (University of Reading), "Introduction": vai trò của Arntz, khắc gỗ, Marie Neurath là người chuyển.

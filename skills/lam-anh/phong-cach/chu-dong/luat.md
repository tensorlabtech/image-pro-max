# Style Chữ động

Chữ là hình chính: một chữ bị kéo căng, lặp lại nhiều dòng, đổi dần độ rộng và độ đậm, bị cắt lát lệch nhau, tràn khỏi mép ảnh. Kiểu poster chữ thử nghiệm đang thịnh trên Behance, Are.na và poster các studio vài năm nay. Hợp khi câu nói ngắn và tự nó là ý chính: khẩu hiệu, cam kết, một con số.

## Vì sao chữ động cuốn mắt

- **Một chữ, nhiều trạng thái.** Font biến thiên cho phép cùng một chữ đi từ hẹp mảnh tới rộng đậm. Đặt các trạng thái nối nhau thì ảnh tĩnh mà như đang chuyển động, và chính sự thay đổi kể ý ("nhỏ" lớn dần thành "thắng").
- **Lưới giữ, chữ phá.** Chữ bị kéo, méo, lệch, nhưng mép trái, hàng, khoảng cách vẫn đều. Có trật tự thì phần phá mới đọc thành ý đồ chứ không thành lỗi.
- **Kéo giãn hết khổ.** Chữ kéo cho chạm hai mép thành một khối, như chữ trên máy photocopy bị kéo; mắt đọc chữ như hình trước khi đọc nghĩa.
- **Lặp tạo nhịp.** Lặp một từ nhiều lần thành hoa văn, rồi phá một lần (đổi màu, đổi chữ, cắt lát) để chỗ đó thành điểm nhìn.
- **Tràn mép.** Chữ cắt ở mép ảnh làm khung như quá nhỏ cho chữ, tạo sức căng.
- **Ít màu, tương phản mạnh.** Thường hai màu: nền một màu và chữ một màu, thêm một màu nhấn cho chỗ phá.

## Với thương hiệu mẫu (TensorLab)

- Google Sans Flex có sẵn các trục cần: độ rộng `font-stretch` 25–151%, độ đậm 1–1000, độ bo `ROND`. Không cần font khác.
- Nền Blue (logo bản trắng), Sun hay trắng (logo bản màu; trên Sun đặt logo trong ô trắng). Màu nhấn Sun trên nền xanh, Blue trên nền vàng hay trắng.
- Kéo, ép, cắt, lệch đến đâu thì chữ vẫn phải đọc ra và dấu tiếng Việt vẫn còn nguyên. Đường cắt đi qua phần thân chữ, không đi qua dấu. Câu đầy đủ ghi thêm ở dòng chữ nhỏ.
- Câu chữ lấy từ nội dung thật của thương hiệu; số liệu thì ghi "Số minh hoạ" nếu không phải số thật.

## Bộ dựng

CSS trong [`chu-dong.js`](chu-dong.js): `.cd-nho`, `.cd-nhan`, `.cd-logo`; đổi nền bằng `--nen-cd`.

[`chu-dong.js`](chu-dong.js):
- `.cd-lap` sinh nhiều dòng cùng một chữ, độ rộng, độ đậm, cỡ đổi dần (`data-wdth`, `data-wght`, `data-co` dạng "đầu,cuối"); `data-cuoi` đổi chữ dòng cuối, `data-mau-cuoi` tô màu nó.
- `.cd-keo` co giãn chữ theo hai chiều cho vừa `data-rong` × `data-cao`.

Chữ cố ý tràn mép thì gắn class `tran` để bộ kiểm không báo tràn.

## Lỗi đã gặp

- Lặp chữ từ to xuống nhỏ thì chữ quan trọng nhất (dòng cuối) bé nhất; chỗ dừng mắt phải là chữ to nhất.
- Cắt chữ "giữa" thành lát lệch nhiều, đường cắt đi qua dấu ngã: mất dấu, không đọc ra chữ. Cắt hai lát ở phần dưới thân chữ, lệch ít, thì vẫn đọc được mà vẫn ra ý gãy.
- Bộ kiểm báo logo màu trên nền xanh nếu luật style khai nền xanh, trong khi style này có cả nền vàng và trắng; mỗi ảnh tự chọn đúng bản logo theo nền.

## Ví dụ

- [`vi-du/nho.html`](vi-du/nho.html): nền xanh, "nhỏ" lặp bảy dòng to và đậm dần, dòng cuối "thắng" màu vàng tràn mép.

Ảnh khác đã dựng (chỉ giữ mô tả):

- Nền vàng, hai dòng "phần mềm" kéo căng, "giữa" ép hẹp cắt hai lát lệch như chỗ nối gãy.
- Ảnh ngang nền trắng, năm chữ "giờ" nhẹ dần trên một cây thước, 70 giờ trước, 16 giờ sau. Số minh hoạ.

## Nguồn

- The Inspiration Grid, "Typographic tension: the experimental kinetic posters of Xtian Miller": xoắn, méo, chồng chữ; lưới chuyển động giữ trật tự; màu tương phản mạnh.

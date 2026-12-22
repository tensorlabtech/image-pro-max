# Style Báo in

Ảnh trông như một tờ báo giấy rẻ tiền in nhanh: giấy xám ngả vàng có hạt, dải tên báo màu, tít chữ không chân nén đậm, ảnh tram chấm thô, cột chữ có kẻ, nếp gấp ngang. Hợp với bản tin, tóm tắt tin trong tuần, số liệu bày như bảng giá chợ, ảnh bìa có tít lớn và các mẩu giới thiệu.

Kiến thức rút từ sách dàn trang báo và các trang báo thật (nguồn ở cuối).

## Vì sao trang báo dễ đọc

- **Tên báo (nameplate)** đứng đầu trang, to và ổn định; ngay dưới là dòng ngày (số, ngày, giá) kẹp giữa đường kẻ mảnh và đường kẻ đôi. Hai thứ này làm người xem nhận ra "đây là trang báo" trước khi đọc chữ nào.
- **Tít to theo độ quan trọng.** Bài chính có tít lớn nhất và chiếm nhiều cột nhất; bài phụ tít nhỏ dần. Người đọc biết thứ tự đọc chỉ nhờ cỡ tít.
- **Sa-pô (deck)** nằm giữa tít và thân bài, cỡ vừa, thường nghiêng, tóm câu chuyện trong một hai dòng.
- **Cột hẹp, đường kẻ cột.** Khe giữa cột rõ, đường kẻ mảnh đứng giữa. Đường kẻ ngang (cutoff rule) tách bài này khỏi bài kia.
- **Ảnh có chú thích (cutline)** ngay dưới, chữ nhỏ. Ảnh in báo là ảnh tram: chấm to nhỏ thay cho mảng xám.
- **Mép báo (ears)**: hai ô nhỏ hai bên tên báo, chứa dự báo thời tiết, khẩu hiệu hay một con số. Dải giới thiệu (teaser) phía trên hay dưới tên báo dẫn sang trang trong.
- **Bảng kiểu giá chợ**: tên mục bên trái, số căn phải, chấm dẫn hay đường kẻ nối giữa; mũi tên lên xuống và số chênh lệch bên cạnh.

## Với thương hiệu mẫu (TensorLab)

- Giấy báo pha từ màu thương hiệu: kem ngả về Sun một chút rồi xám đi bằng Ink (biến `--giay`). Mực Ink. Dải tên báo nền Blue chữ trắng, như các tờ báo lá cải dùng dải tên báo màu.
- Tít: Google Sans Flex nén (`font-stretch` khoảng 45–70%), đậm 650–800. Chữ nén cho tít dài nằm gọn hai dòng, đúng chất báo. Chữ thân, sa-pô: Fraunces.
- Ảnh tram: dựng hình đơn giản bằng mảng đặc rồi để `bao-in.js` đổi thành lưới chấm thô; chỗ đậm chấm to, chỗ nhạt chấm nhỏ. Chấm thô (khoảng cách chấm 13–17 trên khung rộng 1000) mới ra chất báo; chấm mịn trông như hoa văn.
- Logo đặt trong một ô trắng có viền (như ô quảng cáo trên trang báo), vì luật thương hiệu chỉ cho logo trên nền trắng.
- Nội dung phải là tin thật hoặc câu thật của thương hiệu. Trang dựng như bài báo mà nội dung là minh hoạ thì ghi rõ "Bản minh hoạ" hay "Số minh hoạ", vì chữ in như báo dễ bị tin là tin thật.
- Tên báo không mạo danh báo có thật.
- Chữ trên điện thoại: cột chữ ít mà to (từ khoảng 30px trên khổ 1080) đọc được hơn nhiều cột chữ nhỏ; cảm giác dày đặc đến từ đường kẻ, mục lục, số trang, không phải từ chữ li ti.

## Bộ dựng

CSS trong [`bao-in.js`](bao-in.js): `.bi-dai` (dải tên báo xanh), `.bi-ten` (tên báo nén), `.bi-dong-ngay`, `.bi-tit` (tít nén), `.bi-sapo`, `.bi-nhan` (nhãn in hoa nén), `.bi-nho`, `.bi-cot` (cột chữ có kẻ), `.bi-ke`, `.bi-o-trang` (ô trắng cho logo), `.bi-tram` (ảnh tram).

[`bao-in.js`](bao-in.js): đổi hình trong `<g class="nguon">` thành lưới chấm tram, thêm hạt giấy và nếp gấp ngang (`data-gap="khong"` để bỏ, `data-gap-y=".47"` để dời).

## Lỗi đã gặp

- Bản đầu dùng giấy kem, tên báo và tít chữ có chân, đường kẻ mảnh: đặt cạnh style Tạp chí thì na ná nhau. Thứ làm báo khác tạp chí là chất giấy rẻ, tít nén đậm, ảnh tram thô, dải tên báo màu.
- Giấy xám đậm quá trông bẩn; giấy báo nên ngả ấm và sáng, chỉ hơi xám.
- Ảnh tram một khối trừu tượng không ai nhận ra là ảnh; tram một vật nhận ra được (người, đồng hồ, tờ phiếu), hình to và nét dày vì chấm thô làm mất chi tiết nhỏ.
- Bản đầu có ba cột chữ 28px trên khổ 1080: xem trên điện thoại không đọc được.

- Chữ tiếng Việt căn đều hai bên trong cột hẹp sinh "dòng sông" trắng chạy dọc cột, vì từ ngắn và nhiều dấu cách. Cột hẹp thì căn trái.
- Tít dài tự xuống dòng có thể để một chữ lẻ ở dòng cuối; tít thì ngắt dòng bằng tay.

## Ví dụ

- [`vi-du/trang-nhat.html`](vi-du/trang-nhat.html): trang nhất dọc, dải tên báo, tít nén, ảnh tram hai phần mềm và chỗ nối gãy, hai cột chữ, mục lục số trang.

Ảnh khác đã dựng (chỉ giữ mô tả):

- Bảng kiểu trang giá cả "Giờ công mỗi tháng", thanh tram trước và sau, mũi tên giảm, số minh hoạ.
- Ảnh bìa ngang, mép báo nằm trong dải tên báo, tít "Đo trước, đo sau.", ảnh tram đồng hồ bấm giờ, dải giới thiệu ba mục.

## Nguồn

- Tim Harrower, *The Newspaper Designer's Handbook*: tên báo, sa-pô, chú thích ảnh, đường kẻ ngang, khe cột, cỡ tít theo độ quan trọng.
- Society for News Design, các trang nhất đoạt giải: mép báo, dải giới thiệu, ảnh tram.

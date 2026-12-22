# Style Swiss-punk

Lưới Thuỵ Sĩ bị bẻ có chủ ý: câu xếp bậc thang cắt qua lưới, chữ giãn rất rộng, thanh đặc dày mỏng xen nhau, một ký tự hay con số khổng lồ bị cắt mép làm nền, chữ dọc nhỏ, các lớp chồng lên nhau. Chữ là hình. Hợp với câu ngắn mạnh, con số, mốc thời gian, khi muốn ảnh có năng lượng mà vẫn chỉ dùng chữ.

## Swiss-punk là gì

- Wolfgang Weingart ở Basel từ những năm 1970 phá trật tự của Swiss Style ngay trong lòng nó; Letterform Archive gọi nhóm việc này là "Swiss Punk". Đặc điểm: khối chữ xếp bậc cắt ngang lưới, khối hình học dày đè lên chữ và bỏ qua lưới, nét dày mỏng xen nhau, bố cục lệch như chưa giải xong, chữ giãn rộng, hộp chữ đen dày, ảnh lệch chỗ, chồng nhiều lớp.
- Poster Thuỵ Sĩ ngày nay (theo Monocle): chữ vẫn đơn giản nhưng tinh thần vui và tự do hơn, màu bão hoà, poster đứng như một vật riêng chứ không chỉ để thông báo.
- Khác Swiss: Swiss giữ lưới và thứ bậc rõ; Swiss-punk giữ cùng chữ không chân nhưng để lưới hiện ra rồi bẻ nó. Khác Chữ động: Chữ động kéo giãn, biến hình con chữ; Swiss-punk giữ con chữ nguyên, chỉ xếp và chồng.

## Với thương hiệu mẫu (TensorLab)

- Nền vàng, xanh hay trắng; chữ mực hay trắng; thêm một màu nhấn (khối xanh trên vàng, số vàng trên xanh, nền vàng cho một chữ).
- Ký tự khổng lồ là thứ mang ý (số bước, số tuần, chữ cái đầu), không phải trang trí. Cắt mép thì gắn class `tran`.
- Câu chính phải đọc được trong một lần nhìn: xếp bậc, chồng lên khối màu được, nhưng không cắt hay đè lên dấu tiếng Việt. Chữ giãn rộng chỉ cho nhãn ngắn viết hoa.
- Logo trên nền trắng đặt thẳng, trên vàng thì trong ô trắng, trên xanh thì bản chữ trắng.

## Bộ dựng

CSS trong [`swiss-punk.js`](swiss-punk.js): mọi phần tử con đặt tuyệt đối; `.sp-chu` câu chính, `.sp-to` ký tự khổng lồ, `.sp-gian` nhãn giãn rộng, `.sp-doc` chữ dọc, `.sp-thanh` thanh đặc, `.sp-o-logo`; đổi nền bằng `--nen-sp`.

[`swiss-punk.js`](swiss-punk.js): `[data-bac="n"]` xếp các dòng con thành bậc thang, mỗi dòng lùi thêm n điểm ảnh.

## Lỗi đã gặp

- Chữ dọc đặt giữa cạnh phải đâm vào thanh ngang trên cùng; đưa chữ dọc xuống góc dưới và để logo sang trái.
- Bản đầu chỉ có câu xếp bậc và một khối xanh thì giống Swiss thường; thêm ký tự khổng lồ bị cắt làm lớp nền thì mới ra tinh thần punk.

- Khối màu đè lên đúng chữ cuối của câu chính làm chữ khó đọc; khối màu chồng lên chữ phụ hay ký tự khổng lồ thì được, câu chính thì không.

## Ví dụ

- [`vi-du/tra-den-do.html`](vi-du/tra-den-do.html): số 5 khổng lồ trắng, câu xếp bậc, khối xanh. "Làm đến đâu, trả đến đó."

Ảnh khác đã dựng (chỉ giữ mô tả):

- Nền xanh, "4–8" khổng lồ màu vàng cắt mép. "4–8 tuần chạy thử."
- Ảnh ngang, chữ "người" lặp lại xếp bậc. "Kèm từng người tại chỗ."

## Nguồn

- Letterform Archive, "Legacies of Swiss Style, Part 2: Wolfgang Weingart".
- Monocle, "In Switzerland, the poster refuses to become a relic": poster Thuỵ Sĩ hiện nay vui hơn, màu bão hoà, đứng như một vật riêng.

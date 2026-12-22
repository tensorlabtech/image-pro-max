# Style Hình lỏng

Hình như chất lỏng: các giọt hút vào nhau, kéo thành cầu mảnh, thắt cổ rồi tách ra, loang qua chỗ hẹp. Mép mềm nhưng sắc, màu đặc. Hợp với ý về dòng chảy, nối liền, tách ra tự lập, chỗ nghẽn, những thứ đang chuyển động.

## Hình lỏng hiện nay và cái bẫy của nó

- It's Nice That gọi tên "Blotch" trong xu hướng 2026: logo chảy, tan, loang như mực, trông như đang chuyển động.
- Bài xu hướng 2025 của Creative Bloq xếp "blob vô hồn" vào nhóm nên tránh: khối tròn méo không mang nghĩa gì chỉ là trang trí. Hình lỏng chỉ đáng dùng khi chính hành vi của chất lỏng là ý: hai thứ nối liền bằng cầu lỏng, giọt thắt cổ rồi rời ra, khối lỏng dồn qua cổ hẹp.
- Cách dựng là metaball: mỗi giọt góp một trường lực, chỗ tổng trường vượt ngưỡng là chất lỏng, nên hai giọt lại gần tự kéo thành cầu như thật.

## Với thương hiệu mẫu (TensorLab)

- Chất lỏng một màu đặc (Blue trên trắng, Blue trên Sun, Blue trên Navy); Sun cho một giọt hay một vòng khoanh mang ý.
- Cho vật một dấu hiệu nhận ra (thanh tiêu đề và dòng chữ trên cửa sổ phần mềm) để khối lỏng thành vật chứ không thành vết loang.
- Không dùng bộ lọc làm mờ kiểu "gooey": dựng trường bằng code nên mép sắc và không vi phạm luật cấm mờ.
- Chữ đặt trên vùng nền phẳng, không đè lên khối lỏng.

## Bộ dựng

CSS trong [`hinh-long.js`](hinh-long.js): `.hl-ve` (canvas hay svg phủ khung), `.hl-tieu`, `.hl-nho`, `.hl-logo`; đổi nền bằng `--nen-hl`.

[`hinh-long.js`](hinh-long.js): `Long.ve(canvas, [{mau, nguong, giot}])`, canvas ghi `data-rong`, `data-cao`. Giọt `{x, y, r}` hay thanh `{x, y, x2, y2, r}` (thanh dài làm khối gần vuông, thanh mảnh làm cầu). Mỗi lớp tính trường riêng, nên muốn hai nhóm giọt không hút sang nhau thì để hai lớp.

## Lỗi đã gặp

- Bản đầu là hai khối tròn nối nhau: một khúc xương xanh vô nghĩa, đúng thứ "blob vô hồn". Đổi thành hai cửa sổ phần mềm bằng chất lỏng nối bằng cầu lỏng.
- Làm mịn mép theo hằng số làm chỗ trường dốc ít bị mờ nhoè; chia độ lệch ngưỡng cho độ dốc của trường để mép đều một điểm ảnh.
- Giọt treo và giọt rơi xếp thẳng hàng thành dấu chấm than; lệch giọt rơi sang và cho nó hình giọt nước.
- Ba cặp giọt xếp chồng hút sang nhau và nhìn như một khuôn mặt; tách lớp và xếp ngang.

## Ví dụ

- [`vi-du/chep-tay.html`](vi-du/chep-tay.html): hai cửa sổ phần mềm lỏng nối bằng cầu, giọt vàng chảy qua. "Bớt chép tay giữa các phần mềm."

Ảnh khác đã dựng (chỉ giữ mô tả):

- Nền vàng, khối lỏng chảy từ trên, một giọt thắt cổ, một giọt đã rời. "Bàn giao để tự chạy."
- Ảnh ngang nền navy, khối lỏng dồn qua cổ hẹp có vòng vàng. "Chỗ nào đang mất thời gian?"

## Nguồn

- It's Nice That, xu hướng đồ hoạ 2026: "Blotch", logo chảy và loang.
- Creative Bloq, "10 graphic design trends to watch in 2025 (plus 4 to avoid)": nên tránh blob không mang nghĩa.

# Style Giấy nhiều lớp

Ảnh như mô hình giấy cắt xếp chồng: mỗi lớp là một tấm giấy cắt theo đường cong hay khung, các lớp đi từ sáng ra tối, mỗi lớp đổ một vệt bóng lên lớp sau nên có chiều sâu. Êm, sâu, chỉn chu. Hợp với ý về tầng lớp, đi sâu dần, các bước nối tiếp, chiều sâu của một vấn đề.

## Vì sao nhìn ra giấy

- Owen Gildersleeve xếp chồng từng lớp bìa; bóng giữa các lớp quan trọng ngang tờ giấy. Eiko Ojala làm ảnh số mà trông như giấy cắt ghép, màu bão hoà, tiêu điểm rõ.
- Chiều sâu đến từ ba thứ: lớp xa tối hơn hay sáng hơn đều đặn theo một thang, mép cắt cong mềm, và bóng nằm ở cùng một phía cho mọi lớp (ánh sáng một hướng).

## Với thương hiệu mẫu (TensorLab)

- Thang sắc độ của Blue, từ gần trắng tới Navy (`--x1` đến `--x7`). Sun để cho một điểm nhỏ mang ý (ô cửa, đồng xu, lá cờ), không làm cả một lớp.
- Không bóng mờ. Bóng là một bản sao đặc của lớp, lệch vài điểm, màu là sắc tối hơn của **mặt mà bóng rơi lên** (pha màu lớp dưới với Navy). Bóng Navy đặc trên lớp sáng trông như nét viền chứ không như bóng.
- Thứ tự vẽ theo vật: đường hầm thì vẽ lớp sâu trước, khung gần sau, bóng rơi vào trong lỗ ở mép trên. Núi, đồi, tầng đất thì vẽ lớp xa trước, lớp gần sau, bóng lệch lên trên mép lớp gần.
- Chữ đặt trên vùng phẳng của lớp đầu tiên hay lớp cuối, không đè lên mép cong.
- Logo trong nhãn trắng; trên lớp Navy thì dùng bản chữ trắng.

## Bộ dựng

CSS trong [`giay-lop.js`](giay-lop.js): thang `--x1`…`--x7`, `.gl2-ve`, `.gl2-tieu`, `.gl2-nho`, `.gl2-o-logo`; đổi nền bằng `--nen-g`.

[`giay-lop.js`](giay-lop.js): `Giay.chong(svg, [{d, mau, bong}], {dx, dy})` vẽ các lớp kèm bóng; `Giay.song({y, bien, chu_ky, pha, day, them})` tạo một lớp đồi hay sóng (`them(x)` cộng thêm độ cao, ví dụ một ngọn núi); `Giay.khung(x, y, w, h, r, lo)` tạo khung có lỗ; `Giay.ht` hình chữ nhật bo góc.

## Lỗi đã gặp

- Bóng Navy đặc đều cho mọi lớp thành nét viền đen quanh từng lớp; đổi sang sắc tối của mặt bên dưới.
- Vẽ khung gần trước, khung sâu sau thì thành chồng khay nhô lên chứ không phải đường hầm.

## Ví dụ

- [`vi-du/loi-ra.html`](vi-du/loi-ra.html): sáu khung lồng thành đường hầm, mỗi khung một ô cửa vàng. "Mỗi bước có lối ra."

Ảnh khác đã dựng (chỉ giữ mô tả):

- Mặt cắt tầng đất, đường dò cắm xuống đồng xu ở tầng sâu. "Tìm chỗ đang mất tiền."
- Ảnh ngang, núi lớn phía sau, đồi nhỏ phía trước đã cắm cờ. "Dự án đầu cần thắng hơn là cần lớn."

## Nguồn

- The Inspiration Grid, "Handcrafted worlds: layered papercut art by Owen Gildersleeve": lớp bìa xếp chồng, bóng giữa các lớp.
- Colossal, "Eiko Ojala: Current Affairs" (2024): ảnh số trông như giấy cắt ghép, màu đậm, tiêu điểm rõ.

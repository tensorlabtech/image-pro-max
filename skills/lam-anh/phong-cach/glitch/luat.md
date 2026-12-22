# Style Glitch

Ảnh như tín hiệu số bị hỏng có chủ ý: hình bị cắt thành dải ngang trượt lệch, tách thành bản màu lệch nhau, có vệt kéo dài và vạch quét. Hợp với ý về lỗi, rủi ro, hai thứ chạy cùng lúc, lời hứa không đáng tin; cái hỏng trên hình làm người xem dừng lại.

## Cách glitch hoạt động

- **Cắt lát:** hình chia thành dải ngang, vài dải trượt sang trái phải như dòng quét bị lệch. Dải có chiều cao khác nhau mới giống lỗi thật; dải đều nhau thành sọc trang trí.
- **Tách kênh:** bản sao đổ một màu nằm sau hình, lệch vài chục điểm. Ở màn hình là ba kênh đỏ, lục, lam lệch nhau; với TensorLab là bản Sun và bản Blue hoặc Navy, mỗi bản màu đặc, chồng lên nhau, không pha trong suốt (Sun trong suốt trên xanh ra màu đục).
- **Vệt kéo:** vài dải mảnh kéo dài từ mép hình ra ngoài, gợi kỹ thuật pixel sorting.
- **Vạch quét:** sọc ngang mảnh cùng màu nền đè lên hình, như màn hình CRT.
- **Hỏng một phần mới có nghĩa.** Hình hỏng toàn bộ thì người xem không nhận ra vật; để một phần sạch, hoặc chỉ làm hỏng một dải, thì cái hỏng mang ý. Bài của Adobe về glitch art cũng khuyên giữ hiệu ứng vừa phải để thông điệp không bị lấn.

## Với thương hiệu mẫu (TensorLab)

- Nền Navy hay Blue, hình trắng, bản tách kênh Sun và Blue (trên navy) hoặc Sun và Navy (trên xanh). Logo trắng.
- Chữ tiêu đề để sạch: cắt lát làm mất dấu tiếng Việt. Chỉ chữ không dấu (như tên style) mới làm hỏng được.
- Vật bị làm hỏng là mảnh UI công việc thật (bong bóng chat, phiếu đơn, biểu đồ), đúng tinh thần "UI thật" của thương hiệu mẫu.
- Dùng `shape-rendering="crispEdges"` và toạ độ cắt nguyên để giữa các dải không hiện đường viền mờ.

## Bộ dựng

CSS trong [`glitch.js`](glitch.js): `.gl-ve`, `.gl-tieu`, `.gl-nho`, `.gl-logo`; đổi nền bằng `--nen-gl`.

[`glitch.js`](glitch.js):
- `Glitch.tach(g, [{mau, dx, dy}])` chèn bản sao một màu lệch ra sau `g`, trả về nhóm chứa cả hai.
- `Glitch.cat(g, {lat, lech, hat, chi, ti_le})` cắt `g` thành dải ngang và trượt một phần số dải; `chi: [y0, y1]` giới hạn vùng cắt.
- `Glitch.keo(svg, g, {so, dai, cao, mau, hat})` vẽ vệt kéo từ mép phải của hình.
- `Glitch.quet(svg, {tu, den, cach, day, mau})` vẽ vạch quét.

## Lỗi đã gặp

- Cắt tại toạ độ lẻ để lại đường mờ giữa các dải; làm tròn toạ độ cắt và độ lệch.
- Bản đầu của ảnh "Không hứa tăng doanh số" là biểu đồ cột đi lên kèm mũi tên, glitch nhẹ: hình nói ngược câu, người lướt qua chỉ thấy lời hứa tăng. Đổi thành mũi tên chỉ sạch đoạn đầu, nửa trên vỡ thành dải lệch xa. Cái hỏng phải đặt vào đúng chỗ mang ý.
- Cắt quá nhiều dải với độ lệch lớn trên cả hình thì không còn nhận ra vật; để một đoạn sạch cho người xem bám vào.

## Ví dụ

- [`vi-du/sai.html`](vi-du/sai.html): bong bóng chat nửa trên lỗi, vạch vàng ở giữa, nửa dưới sạch. "AI trả lời sai với khách thì sao?"

Ảnh khác đã dựng (chỉ giữ mô tả):

- Ảnh ngang, mũi tên đi lên vỡ ở nửa trên. "Không hứa tăng doanh số."
- Phiếu đơn hiện hai bản lệch nhau, có dải xé và vạch quét. "Chạy song song cách cũ."

## Nguồn

- Adobe Express, "What is glitch art": colour shift, scan line, pixel hoá, nhiễu, hai lớp chồng; khuyên giữ hiệu ứng vừa phải, chữ đậm đơn giản, kiểm tra độ đọc.
- It's Nice That, xu hướng đồ hoạ 2026: quay lại chất số đầu những năm 2000 và chất thô, chống vẻ bóng bẩy.

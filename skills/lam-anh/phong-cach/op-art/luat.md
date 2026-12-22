# Style Op-art

Ảnh dùng ảo giác thị giác: sọc và vòng tương phản cao, bề rộng và vị trí của sọc biến thiên theo một hàm nên mặt phẳng như phồng, lõm, rung, bị hút. Đang được dùng lại nhiều trong poster và nhận diện thương hiệu vài năm gần đây, nhất là ảnh dựng bằng code. Hợp với một ý ngắn có hình ảnh rõ: một chỗ khác thường, mọi thứ dồn về một điểm, phóng to một chỗ nhỏ.

## Vì sao op-art cuốn mắt

- **Lặp đều rồi biến dạng.** Một mặt sọc đều tuyệt đối làm mắt quen nhịp; chỉ cần một vùng sọc dày lên, dạt ra, lệch nhau là mắt thấy phồng, lõm hay rung. Ẩn dụ nằm ở vùng biến dạng.
- **Tương phản cao, hai màu.** Bridget Riley, Victor Vasarely dùng đen trắng hay hai màu phẳng; độ tương phản tạo cảm giác chuyển động.
- **Hàm mượt.** Biến dạng theo một hàm liền (bướu, sin, cầu) thì ra khối; biến dạng ngẫu nhiên thì ra nhiễu.
- **Chữ đứng ngoài.** Chữ đặt trên mảng trơn, không đè lên sọc, vì sọc làm chữ rung không đọc được.

## Với thương hiệu mẫu (TensorLab)

- Sọc Blue trên trắng, hay trắng trên Blue; Sun cho một chấm nhấn. Không dùng đen trắng để tránh ảnh nặng.
- Logo và chữ đặt trên mảng trơn (dải nền cùng màu), không đặt trên sọc.
- Câu chữ thật của thương hiệu.

## Bộ dựng

CSS trong [`op-art.js`](op-art.js): `.op-ve`, `.op-tieu`, `.op-nho`, `.op-logo`; đổi nền bằng `--nen-op`.

[`op-art.js`](op-art.js): `OpArt.soc(svg, {huong, chu_ky, day, lech})` sọc song song có bề rộng `day(u,v)` và độ dời `lech(u,v)` theo vị trí; `OpArt.vong(svg, {cx, cy, chu_ky, day, lech})` vòng đồng tâm; `OpArt.mo(t)` bướu mềm để làm chỗ phồng.

## Lỗi đã gặp

- Logo đặt đè lên vòng sọc thì biến mất; chữ và logo cần một dải nền trơn.
- Biến dạng yếu (dời ít) thì chỉ thấy sọc cong lạ, không thấy khối phồng; kính lúp cần dời đủ mạnh và sọc dày lên ở tâm.

## Ví dụ

- [`vi-du/khe.html`](vi-du/khe.html): sọc ngang xanh trắng liền mạch hai bên, dải giữa sọc lệch và rung, "Chỗ hỏng nằm giữa chúng."

Ảnh khác đã dựng (chỉ giữ mô tả):

- Nền xanh, vòng trắng sít dần về một tâm vàng, "Dữ liệu khách về một chỗ."
- Ảnh ngang, sọc dọc xanh có một vùng phồng như soi kính lúp, "Làm nhỏ, thắng trước."

## Nguồn

- Domus, "What is optical art" (4/2025): op-art dùng hình học và quan hệ màu để tạo ảo giác chuyển động; người xem là người chủ động, "không gì đứng yên"; mẫu của Bridget Riley trông đơn giản mà mắt khó giữ yên; Vasarely, Le Parc; triển lãm "The Responsive Eye" của MoMA tròn 60 năm, Le Parc có triển lãm ở Tate Modern 2026–2027.
- Creative Boom, về sách "Optic" của Counter-Print: hiệu ứng quang học trong nhận diện thương hiệu hiện nay (cấu trúc lặp, hệ bị ngắt, nổi khối, sọc như sọc xanh trắng của Martini); bỏ bớt màu để dồn vào tương phản sáng tối; hợp với thương hiệu muốn khác lối mòn.

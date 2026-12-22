# Style Acid Y2K

Thẩm mỹ công nghệ đầu những năm 2000 làm lại: mặt crôm như kim loại có dải sáng tối, mặt sàn và quả cầu khung dây, khung HUD, ngôi sao bốn cánh, chữ rộng ngang, nhãn chữ máy viết hoa. Hợp với ý về AI, phần mềm, tự động hoá, nền tảng, khi muốn ảnh trông "tương lai" mà vẫn vui.

## Y2K năm 2026 khác gì

- Studio 2AM (2026): bản Y2K hiện nay coi crôm là chất liệu có trọng lượng chứ không phải bộ lọc cuối cùng; kết hợp crôm với tram điểm, khung HUD cứng cạnh, chữ bong bóng hay chữ méo như lỗi nén. Lời khuyên: dùng bộ công cụ như một ngữ pháp, ghép những thứ cùng logic thay vì chất đạo cụ (sticker hologram, lens flare); maximalism chỉ khi nó làm việc.
- AIGA Eye on Design về "acid graphics": chữ như kim loại lỏng nhỏ giọt, hình hữu cơ, hoạ tiết kiểu op-art, khoa học viễn tưởng, đồ hoạ rave thập niên 90.
- Monocle: poster Thuỵ Sĩ hiện nay cũng dùng sơn kim loại và neon, nhắc lại thập niên 80, 90.

## Với thương hiệu mẫu (TensorLab)

- Crôm pha từ màu thương hiệu: dải trắng, Blue, Navy xen kẽ, có một chỗ đổi gắt từ tối sang sáng (đó là thứ làm ra ánh kim loại; chuyển mềm đều thì thành gradient thường). Bản vàng: Navy, Sun, trắng. Đây là ngoại lệ gradient của style này.
- Khung dây Blue trên Navy, hoặc trắng trên Blue. Ngôi sao bốn cánh Sun hoặc trắng, một ngôi sao lớn là đủ.
- Vật trung tâm là thứ của công việc (bong bóng chat, bảng tính, quả cầu nền tảng), làm bằng crôm hay khung dây.
- Chữ tiêu đề Google Sans Flex giãn rộng 140% và đậm; nhãn nhỏ Google Sans Code viết hoa. Câu dài thì để chữ thường cho dễ đọc.
- Chữ đứng trên vùng phẳng: che mặt sàn khung dây ở dải chữ phía dưới.

## Bộ dựng

CSS trong [`acid-y2k.js`](acid-y2k.js): `.ac-ve`, `.ac-tieu`, `.ac-nho`, `.ac-ma`, `.ac-logo`; đổi nền bằng `--nen-ac`.

[`acid-y2k.js`](acid-y2k.js): `Acid.crom(svg, id, {goc, nen})`, `Acid.luoi(svg, {chan_troi, …})`, `Acid.cau(svg, {cx, cy, r, …})`, `Acid.sao(svg, {x, y, r, mau})`, `Acid.hud(svg, {x, y, w, h})`. Vành crôm quanh quả cầu: vẽ nửa sau trước quả cầu, nửa trước sau quả cầu.

## Lỗi đã gặp

- Nhãn nhỏ phía trên lặp lại đúng tiêu đề; nhãn nên nói nhóm việc ("AI trong vận hành"), không nhắc lại câu.
- Tiêu đề giãn rộng 140% chiếm chỗ hơn chữ thường nhiều; ảnh ngang cần ngắt câu thành hai dòng ngắn để không rơi một chữ xuống dòng ba.

## Ví dụ

- [`vi-du/tro-ly.html`](vi-du/tro-ly.html): bong bóng chat crôm trên mặt sàn khung dây. "Trợ lý theo dữ liệu công ty."

Ảnh khác đã dựng (chỉ giữ mô tả):

- Nền xanh, bảng tính khung dây nghiêng, ô tự điền tô vàng, ngôi sao crôm vàng. "Nhập liệu tự động."
- Ảnh ngang, quả cầu khung dây có vành crôm. "Nền tảng đổi, cập nhật theo."

## Nguồn

- Studio 2AM, "Y2K Graphic Design in 2026: What It Actually Looks Like Now".
- AIGA Eye on Design, "Acid Graphics Are the New Psychedelia, With a Heady Dose of Cynicism".
- Monocle, "In Switzerland, the poster refuses to become a relic".

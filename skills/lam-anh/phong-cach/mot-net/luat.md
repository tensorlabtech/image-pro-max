# Style Một nét

Hình vẽ bằng một đường liền không nhấc bút, đặt trên vài mảng màu phẳng lệch khỏi nét, xung quanh nhiều khoảng trống. Nhẹ, người, có chất tay. Hợp với ý về con người, sự liên tục, đồng hành, những việc làm cùng nhau.

## Vì sao một nét có duyên

- Nét liền chạy qua các vật như một hơi thở, đi từ vật này sang vật khác mà không đứt; người xem dò theo nét như đọc một câu.
- Bài của Linearity về line art: vẽ một nét liền cốt ở đường cong trôi chảy; khoảng trống là một phần của hình nên phải có chủ ý; thêm vài điểm màu để nét có cá tính; đừng thêm đổ bóng hay chi tiết thừa; tưởng dễ nhưng vẽ vội vài đường thì không thành hình.
- Mảng màu lệch khỏi nét (tròn vàng sau cốc, chữ nhật xanh sau màn hình) cho ảnh vẻ hiện đại, giống in lệch màu.

## Với thương hiệu mẫu (TensorLab)

- Nét Ink trên nền kem hay trắng; mảng màu Sun và Blue, phẳng, không viền, đặt lệch, không tô kín hình.
- Vật phải nhận ra ngay: ghế có tựa và mặt ngồi, máy tính có bản lề, cái tai có vành. Một vật đơn giản đọc rõ hơn một cảnh nhiều thứ. Giữa các vật, nét được phép đi qua mép bàn, mặt sàn hay thắt một nút.
- Chữ nhẹ (khoảng 500), nhiều khoảng trống, đúng tinh thần nét mảnh.
- Logo trong nhãn trắng trên nền kem; trên nền trắng thì đặt thẳng.

## Bộ dựng

CSS trong [`mot-net.js`](mot-net.js): `.mn-ve`, `.mn-tieu`, `.mn-nho`, `.mn-o-logo`; đổi nền bằng `--nen-mn`.

[`mot-net.js`](mot-net.js): `MotNet.ve(svg, diem, {net, cang, lac, hat})` nối các điểm thành đường cong liền; điểm ghi `[x, y, 'g']` là góc gấp (mép bàn, cạnh màn hình); `lac` cho nét run tay nhẹ. `MotNet.vong(x, y, r, chieu)` cho vài điểm làm một nút thắt.

## Lỗi đã gặp

- Hai cái cốc vẽ một nét trông như mảnh ghép hình; đổi sang hai cái ghế kê sát nhau, có khung tựa và mặt ngồi, mới đọc ra "ngồi cạnh". Vật nhỏ có quai, có khói thì một nét dễ thành hình khác.
- Điểm giữa trên một cạnh thẳng làm cạnh bị cong; cạnh thẳng chỉ để hai góc gấp ở hai đầu.
- Hình ngôi sao bắt đầu và kết thúc ở hai chỗ khác nhau làm nét cắt ngang ngôi sao; cho nét vào và ra cùng một đỉnh.

## Ví dụ

- [`vi-du/ngoi-canh.html`](vi-du/ngoi-canh.html): hai cái ghế kê sát nhau trước bàn có máy tính. "Ngồi cạnh đội anh chị."

Ảnh khác đã dựng (chỉ giữ mô tả):

- Nét đi như sóng âm rồi cuộn thành cái tai. "Buổi đầu chỉ nghe."
- Ảnh ngang, nét theo dõi chạy qua ba mảng tháng, cuối là dấu tích. "Theo dõi chất lượng mỗi tháng."

## Nguồn

- Linearity, "Creative ways to utilize the line art design trend": nét liền trôi chảy, độ dày nét, điểm màu, khoảng trống có chủ ý, tránh đổ bóng và chi tiết thừa.

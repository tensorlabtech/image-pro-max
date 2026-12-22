# Style Hoa văn code

Hình chính là hoa văn do code sinh ra: dòng chảy (flow field), lưới chấm, đường lặp. Mỗi ảnh có một quy tắc chạy khắp khổ và một chỗ quy tắc bị bẻ; chỗ bẻ là ẩn dụ. Đổi hạt giống là ra hình mới mà vẫn cùng tinh thần, nên rất hợp với ảnh dựng bằng code. Hợp với câu ngắn về dữ liệu, quy trình, trật tự và hỗn loạn, và làm ảnh nền cho tiêu đề.

## Vì sao hoa văn sinh bằng code đẹp

- **Một quy tắc đơn giản, lặp hàng nghìn lần.** Nét chạy theo trường góc: tại mỗi điểm có một hướng, nét bước một đoạn ngắn theo hướng đó rồi lặp lại. Trường mượt (góc thay đổi liền mạch) cho nét cong hữu cơ, không cắt nhau.
- **Bẻ quy tắc ở một chỗ.** Góc bị lượng tử hoá (chỉ còn bội số của 60°) hay xáo ngẫu nhiên cho vùng gãy, cứng; vật cản làm dòng uốn quanh hay đổ về. Mắt đi thẳng tới chỗ khác thường đó.
- **Độ dài nét quyết định chất liệu.** Nét ngắn giống lông, có mảng sáng tối; nét dài thành đường dẫn mắt.
- **Khoảng cách tối thiểu giữa các nét** cho mặt hoa văn đều, sạch; nét dừng khi chạm nét khác.
- **Điểm bắt đầu:** lưới thì trật tự mà cứng, ngẫu nhiên thì tự nhiên mà dễ vón cục.
- **Ít màu.** Một màu nét trên một màu nền, một màu nhấn cho chỗ bẻ.

## Với thương hiệu mẫu (TensorLab)

- Nền Cream, trắng hay Blue (logo bản trắng). Nét Ink hay trắng; chỗ bẻ tô Blue hay Sun.
- Mặt hoa văn toàn mực trên nền trắng dễ thành ảnh đen nặng; phần nền của hoa văn có thể pha xám (mực pha trắng) để chỗ nhấn nổi lên.
- Chữ đặt trong khoảng trống mà chính hoa văn chừa ra (nét và chấm né khung chữ), không đặt ô nền đè lên hoa văn.
- Giữ hạt giống trong file ảnh, để dựng lại vẫn ra đúng hình đã duyệt.

## Bộ dựng

CSS trong [`hoa-van.js`](hoa-van.js): `.hv-ve` (khung vẽ phủ cả ảnh), `.hv-tieu`, `.hv-nho`, `.hv-chu` (khối chữ để hoa văn né), `.hv-logo`; đổi nền bằng `--nen-hv`.

[`hoa-van.js`](hoa-van.js): `HoaVan.hat(n)` đặt hạt giống; `HoaVan.nhieu(x, y)` nhiễu mượt; `HoaVan.dong(svg, {goc, buoc, so_buoc, cach, so_diem, net, mau, dau})` vẽ dòng chảy; `HoaVan.cham(svg, {cach, r, lech, mau})` vẽ lưới chấm; `HoaVan.vung(svg, '.hv-chu', le)` đo từng chữ cái và ảnh trong khối chữ để truyền vào `tranh`. Ẩn dụ nằm trong hàm `goc`, `r`, `lech` mà ảnh tự viết.

## Lỗi đã gặp

- Đặt ô nền trắng đè lên hoa văn để lót chữ: trông như thẻ trên trang web. Cho hoa văn né vùng chữ thì chữ nằm trong khoảng trống tự nhiên.
- Nét dày đặc quá (khoảng cách tối thiểu nhỏ) làm mặt hoa văn rối, che mất chỗ bẻ.
- Chỗ bẻ làm bằng góc xáo ngẫu nhiên trông như nhiễu, không như chủ ý. Chỗ bẻ đẹp là một quy tắc thứ hai rõ ràng: hai trường tách nhau bằng một khe, mọi nét đổ về một tâm.
- Vùng né chữ đo theo cả khối chữ thì thành ô chữ nhật mép thẳng, vẫn trông như ô lót. Đo theo từng chữ cái, mép dao động theo nhiễu, chấm nhỏ dần khi tới gần chữ thì hoa văn ôm sát hình chữ.
- Chấm nền pha xám quá nhạt thì hoa văn mất lực; chỉ pha vừa đủ để chỗ nhấn nổi lên.

## Ví dụ

- [`vi-du/noi.html`](vi-du/noi.html): hai trường dòng chảy riêng (mực bên trái, xanh bên phải, mỗi bên một hạt giống) nên nét hai bên không nối được, khe trống ở giữa là chỗ hỏng, "Phần mềm không hỏng. Chỗ hỏng nằm giữa chúng."

Ảnh khác đã dựng (chỉ giữ mô tả):

- Nền xanh, dòng trắng từ khắp khổ xoáy về một tâm vàng, "Dữ liệu khách về một chỗ."
- Ảnh ngang, lưới chấm xám bị nhiễu xô lệch, một vòng nhỏ chấm xanh thẳng hàng, "Làm nhỏ, thắng trước."

## Nguồn

- Tyler Hobbs, "Flow Fields": lưới góc lớn hơn khung, nhiễu Perlin và cách bóp méo khác (lượng tử hoá góc), độ dài bước và số bước, cách chọn điểm bắt đầu, khoảng cách tối thiểu giữa nét, vật cản làm dòng uốn.

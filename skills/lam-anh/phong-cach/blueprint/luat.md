# Style Blueprint

Ảnh trông như một bản vẽ kỹ thuật in trên giấy xanh: nền Blue, nét và chữ trắng. Hợp với ảnh giải thích một quy trình, một cơ chế, so trước và sau.

File này là kiến thức về cách vẽ, rút từ quy ước bản vẽ kỹ thuật và các vòng góp ý khi dựng. Dùng để hiểu vì sao một bản vẽ trông đẹp và hợp lý, rồi tự quyết cho từng ảnh.

## Cái khó là vẽ

Một bản vẽ trông thật không nhờ nền xanh hay lưới, mà nhờ cái được vẽ và cách nó được ghi chú.

**Vẽ một vật, không vẽ sơ đồ ô chữ.** Các ô chữ nối bằng mũi tên trông như sơ đồ trên slide, dù nền có xanh. Bản vẽ kỹ thuật vẽ vật: một đoạn ống, một bàn xoay, một bánh răng, một cái van, một băng chuyền, một mặt cắt. Muốn nói về quy trình thì tìm một cơ cấu có cùng cấu trúc: dữ liệu chảy qua ống, các bước là trạm trên bàn xoay, chỗ tắc là đoạn ống chỉ có nét khuất. Vật được nhìn thẳng (từ trước, từ trên) hay cắt đôi, như bản vẽ thật.

**Nét có thứ bậc, và mỗi loại nét có nghĩa.** Bản vẽ kỹ thuật theo ISO 128 dùng nét đậm và nét mảnh, đậm gấp khoảng hai lần mảnh. Nét đậm là cạnh nhìn thấy của vật. Nét mảnh là mọi thứ ghi chú: đường kích thước, đường gióng, đường dẫn, gạch mặt cắt. Nét đứt mảnh là cạnh khuất, phần không thấy hay chưa có. Nét chấm gạch mảnh là đường tâm, trục đối xứng, vòng chia. Luật bản vẽ sáng chế của Mỹ nói gọn: chỉ đổi độ dày nét khi độ dày đó mang nghĩa. Bài của Kittl cũng cảnh báo độ dày lệch lung tung phá chất bản vẽ. Hai độ dày dùng nhất quán thì ra bản vẽ.

**Lớp nét mảnh làm nên độ dày dặn.** Bản vẽ thật có nhiều nét nhỏ: đường tâm xuyên qua vật, dấu tâm ở mỗi hình tròn, đường gãy ở chỗ vật bị cắt bớt, gạch chéo 45° ở mặt cắt, chuỗi kích thước, số khoanh dẫn ra bảng kê. Thiếu lớp này thì ảnh trông trống. Nhưng mỗi nét phải có nghĩa. Số đo là thông tin thật của thông điệp (thời gian, số bước, số người); số minh hoạ thì ghi rõ trên ảnh.

**Số khoanh và bảng kê thay cho nhãn dài.** Bản vẽ lắp ráp không viết tên lên hình. Mỗi phần có một số trong vòng tròn, đường dẫn từ số đến phần đó, tên nằm trong bảng kê. Hình nhờ vậy sạch, chữ dài có chỗ đứng.

## Ghi chú sao cho sạch

Phần lớn vẻ rối đến từ chú thích đè lên nhau. Các quy ước dưới đây có từ lâu để tránh đúng việc đó:

- **Kích thước đặt ngoài vật.** Đường gióng hở một chút ở chỗ chạm vật, vượt quá đường kích thước một chút. Kích thước nhỏ nằm gần vật, lớn nằm ngoài; nhiều kích thước liền nhau thì xếp thành chuỗi trên cùng một đường. Chữ số đo nằm ngang, đọc từ dưới lên.
- **Đường dẫn ngắn và xiên.** Không song song với cạnh vật để khỏi bị đọc nhầm là đường gióng. Không cắt đường dẫn khác. Đầu chỉ vào mặt thì là chấm, chỉ vào cạnh thì là mũi tên. Có một đoạn vai ngang trước chữ.
- **Chữ không chạm nét.** Không đặt chữ đè lên nét hay lên mặt gạch chéo.
- **Vòng chi tiết** là vòng mảnh bao một phần vật, kèm chữ cái, và hình phóng to của phần đó vẽ riêng ở chỗ khác. Vòng nét đứt khoanh để nhấn mạnh thì cắt ngang đường nối và mép khối, trông rối.
- **Đường nối** trong sơ đồ có nhánh đi vuông góc, tránh vật và chữ; các đường cùng xuất phát từ một chỗ đi chung một thân rồi mới tách.

## Tờ giấy, màu, chữ

- **Tờ giấy:** lưới mờ, viền trong, dấu cắt ở góc, dấu đăng ký giữa cạnh khiến ảnh số trông như một tờ in.
- **Màu:** xanh và trắng là cốt của style. luật thương hiệu cấm logo bản màu trên nền xanh, nên logo dùng bản trắng. Vàng là màu duy nhất còn lại, như chấm vàng trong logo; một chấm vàng đánh dấu một chỗ thì đọc rõ nhất.
- **Chữ:** bản vẽ dùng chữ đều nét. Google Sans Code cùng họ với Google Sans Flex, đã dựng thử dấu tiếng Việt ở cỡ 28 và 96px, không vỡ.

## Bộ vẽ

[`blueprint.js`](blueprint.js) vẽ tờ giấy, áp độ dày cho nét vẽ tay theo class (`dam`, `manh`, `an`, `tam`, `gach`), sinh các nét ghi chú từ thuộc tính (số khoanh, đường dẫn, kích thước, bán kính, dấu tâm, vòng chi tiết, khối có chữ, đường nối đặt tay hay tự tìm đường, chấm vàng). Cú pháp ở đầu file. Phần CSS trong cùng file đặt nền, chữ và hai độ dày `--dam`, `--manh`.

Vẽ vật thì viết thẳng SVG (`path`, `rect`, `circle`) với các class trên, mỗi vật trong một `<g>` riêng. Hình có nhiều phần lặp (trạm trên vòng, bu lông) thì tính toạ độ bằng một đoạn Python nhỏ.

## Máy kiểm

Sau khi vẽ, `blueprint.js` tự soát và `kiem.py` báo:

- **TRƯỢT:** chữ chạm nét hay chạm chữ khác; đường dẫn hay kích thước cắt nhau, cắt đường nối hay vòng chi tiết; đường nối cắt nhau hay cắt vật ngoài hai đầu; vòng chi tiết cắt khối có chữ; nét vượt viền; đường nối không tìm được đường.
- **CẢNH BÁO:** bản vẽ chiếm dưới 30% khung hay có ít hơn 3 chú thích, dễ trông trống.

## Ví dụ

- [`vi-du/cho-hong.html`](vi-du/cho-hong.html): một đường ống vẽ mặt cắt, hai đoạn ống thật bắt bích, đoạn giữa chỉ có nét khuất và chấm vàng. Chuỗi kích thước đo thời gian: vài giây, 2 ngày, vài giây. Số khoanh dẫn ra bảng kê.

Ảnh khác đã dựng (chỉ giữ mô tả):

- Đĩa chia sáu rãnh nhìn từ trên, mỗi rãnh một bước hợp tác của thương hiệu mẫu. Đường dẫn đi theo bán kính, chui vào đúng rãnh nên không cắt vành; vòng chia, dấu tâm, may ơ gạch mặt cắt, mũi tên chiều quay, bảng kê.
- Hai thước kẹp cùng loại đo một việc. Hôm nay hai ngàm mở ra 2 ngày, có AI khép lại 2 tiếng (đúng tỉ lệ 1/24); chấm vàng trên con trượt.

## Đã rút ra qua góp ý

- bộ đầu: đúng hướng. Vòng khoanh nét đứt cắt ngang đường nối và mép khối trông rối; ảnh vòng sáu bước giống sơ đồ slide hơn bản vẽ; còn ít nét mảnh nên trống. Thử thách của style này nằm ở việc vẽ sao cho đẹp và hợp lý.
- Bộ vẽ lại: được duyệt.

## Nguồn

- ISO 128 (các phần về nét và cách trình bày); McGill Engineering Design, "Principles of Dimensioning": nét đậm và mảnh tỉ lệ ít nhất 2:1, khoảng hở đường gióng, đường kích thước không cắt nhau, chữ đọc một chiều.
- Pressbooks, "Lines, lettering, and dimensions": các loại nét và nghĩa, đường dẫn xiên có vai ngang, chấm hay mũi tên ở đầu.
- 37 CFR 1.84 (luật bản vẽ sáng chế Mỹ): đường dẫn ngắn, không cắt nhau; chỉ đổi độ dày nét khi mang nghĩa; số tham chiếu tránh nét và mặt gạch.
- Kittl, "Blueprint graphic design trend"; GetIllustrations, "How to draw blueprint style illustrations": hai màu, chữ đều nét, hai độ dày.
- UX Pilot, mẫu poster Blueprint: lưới, dấu cắt, dấu đăng ký.
- Adaptagrams libavoid và ELK: định tuyến đường nối vuông góc giữa các vật cố định; `blueprint.js` dùng bản rút gọn (tìm đường trên lưới, phạt mỗi lần rẽ và mỗi chỗ cắt).

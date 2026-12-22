# Nguyên lý chung

Kiến thức dùng cho mọi style. Kiến thức riêng của từng style nằm trong `phong-cach/<style>/luat.md`. Phần "Sàn tay nghề" ở cuối là luật cứng.

## Vì sao ảnh AI hay xấu

AI vẽ theo cái nó thấy nhiều nhất, nên tự trôi về mặc định: tiêu đề kèm đoạn văn kèm chân trang như bài đăng doanh nghiệp, thẻ bo góc như trang web, icon phóng to, mỗi thứ một chút màu. Thứ kéo ảnh ra khỏi mặc định là hiểu một style thật kỹ từ ảnh thật, tìm một ẩn dụ bằng hình cho từng ảnh, và đặt ảnh cạnh ảnh mẫu để so.

## Điều đã học

- **Nhân vật chính là một ẩn dụ bằng hình.** Che chữ đi, hình vẫn kể được thông điệp. Ảnh chỉ có chữ to hay icon to thì không kể được gì.
- **Ảnh khác nhau nhờ ẩn dụ.** Cùng một style, mỗi thông điệp một hình riêng thì cả bộ vừa đồng nhất vừa không na ná.
- **Lưới làm ảnh trông chủ ý.** Lề, cột, khe dựng trước rồi đặt mọi thứ lên đó; chỗ lệch lưới thì lệch có lý do.
- **Chữ càng to càng nên nhẹ.** Chữ từ khoảng 80px mà đậm 700 trở lên trông nặng và bẩn. Thứ bậc tạo được bằng cỡ, vị trí, khoảng cách, độ mờ.
- **Màu thương hiệu cần một vai rõ.** Ảnh chỉ còn chữ đen trên nền trắng trông nhạt; nền màu, khối màu, một điểm màu nhấn cho ảnh sức sống.
- **Icon chỉ là chữ phụ.** Icon Solar (`{{ICON:ten}}`, 480 Design, CC BY 4.0) đọc tốt ở cỡ ngang chữ nhỏ, đi kèm mục của một danh sách. Icon phóng to làm hình chính trông rẻ.
- **Chữ thật, ít chữ.** Thông tin thật (việc, tiền, thời gian, nơi). Phần dài để trong bài viết.
- **Khoảng trống dồn thành khối** thì đẹp; rải thành khe lọt thỏm thì trông như chưa xong.
- **Nét vẽ tay, ghi chú tay, mũi tên cong giả bằng code** trông như chưa xong.
- **Thumbnail** được đọc ở rộng 160–320px: vài chữ, tương phản mạnh.

## Sàn tay nghề (luật cứng, mọi style)

- **Logo thật:** chỉ dùng file logo trong `thuong-hieu/` qua `{{LOGO_…}}`. Không lấy được thì dừng và báo, không tự vẽ lại. Nền tối dùng bản trắng `dung.py` dựng từ file gốc. Không xoay, kéo, đổi màu, đặt trên khối hình.
- **Màu:** năm màu trong `thuong-hieu/thuong-hieu.json` và trắng, hay pha từ chúng.
- **Dấu tiếng Việt:** đủ và không va dòng trên. Chữ hoa có dấu chồng cần khoảng dòng từ 1,05. Chữ cực lớn tràn mép thì không cắt mất dấu. Font mới phải dựng thử "ỖỮẶẲ ỗữặẳ" ở cỡ thật trước khi dùng.
- **Cỡ chữ:** không chữ nào nhỏ hơn `CHU_TOI_THIEU` của khổ (khổ 1080: 28px), để đọc được trên điện thoại.
- **Không tràn ngoài ý:** chữ nằm trong khung, trừ phần bọc `.tran`.

## Nguồn

- frontend-design, canvas-design (Anthropic): chống mặc định, viết hướng trước, soi lại sau.
- Impeccable (pbakaus), design-anti-patterns: dấu hiệu "trông như template".
- Các vòng góp ý khi dựng bộ style này.

## Tự soi trước khi giao

`scripts/kiem.py` kiểm phần máy làm được: màu ngoài bảng, logo, kích thước, cỡ chữ nhỏ nhất, chữ tràn, dấu dính dòng, chữ to quá đậm, icon to, và phần riêng của Blueprint (chữ chạm nét, nét cắt nhau). Phần dưới đây phải mở ảnh ra nhìn.

### Nhìn như người lạ

- Đặt ảnh cạnh ảnh giới thiệu và ví dụ của style (`scripts/ghep.py`). Ảnh mới có cùng đẳng cấp không, hay lộ ra là nghiệp dư? Gọi tên chỗ kém nhất và sửa.
- Thu nhỏ còn rộng khoảng 380px: trong 1 giây biết ảnh nói gì.
- Che chữ đi: hình vẫn kể được thông điệp.
- Mọi chữ đọc được, đủ dấu, không chữ nào trơ một mình một dòng.
- Không có thứ gì trông như chưa xong hay như trang web.
- Thử bỏ một thứ; ảnh không kém đi thì bỏ hẳn.

### Đúng lời

- Nói bằng việc, tiền, thời gian; không "cách mạng", "bứt phá", "nâng tầm". Không câu nào nghe như thay nhân viên.
- Số có nguồn, hoặc ghi rõ là minh hoạ. Không tên khách, không số liệu nội bộ, không số điện thoại, email hay link mạng xã hội của ai.

### Không na ná ảnh trước

- So với vài ảnh gần nhất cùng style trong nhật ký: ẩn dụ khác hẳn.

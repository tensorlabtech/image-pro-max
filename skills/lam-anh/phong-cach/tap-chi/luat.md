# Style Tạp chí

Ảnh trông như một trang tạp chí: chữ có chân cỡ lớn là hình chính, chữ nghiêng nhấn đúng một chữ, đường kẻ mảnh, nhiều khoảng trắng. Hợp với câu trích, bài quan điểm, mục lục, trang mở bài, khi câu chữ tự nó đã đủ mạnh.

Kiến thức rút từ các bài về thiết kế tạp chí (nguồn ở cuối).

## Vì sao trang tạp chí đẹp

- **Chữ là hình.** Không có ảnh thì tiêu đề chữ có chân cỡ thật lớn, nét thanh nét đậm tương phản, tự làm nên bố cục. Cỡ chênh nhau rất xa (tiêu đề gấp năm sáu lần chữ nhỏ) làm trang có điểm vào rõ.
- **Ít họ chữ.** Thường một chữ có chân cho tiêu đề và một chữ không chân cho chữ nhỏ; nhiều họ chữ làm trang rối.
- **Nghiêng để nhấn.** Một chữ hay một cụm nghiêng trong tiêu đề đổi giọng câu mà không cần thêm màu.
- **Khoảng trắng là chủ ý.** Tạp chí sang thường để trống khoảng một phần tư trang; khoảng trống làm tiêu đề nổi lên.
- **Điểm vào:** chữ hoa đầu đoạn (cao ba dòng), dấu ngoặc kép lớn, số La Mã đánh mục dẫn mắt vào trang. Ernest Journal dùng cùng một màu cho chữ hoa đầu đoạn, câu trích và tiêu đề, lặp qua các trang cho nhất quán.
- **Đường kẻ:** một đường kẻ đậm dưới đầu trang (tên mục, logo), đường kẻ mảnh chia mục, như khung của trang báo.
- **Lưới cột:** hai hay ba cột; ba cột mang chất tạp chí hơn. Thỉnh thoảng phá lưới cho trang mở bài.

## Với thương hiệu mẫu (TensorLab)

- Giấy trắng hay kem, chữ mực Ink, màu nhấn Blue cho dấu ngoặc kép, chữ hoa đầu đoạn hay số mục. Vạch dạ quang Sun dưới một cụm chữ theo đúng luật thương hiệu hiện có.
- Chữ có chân: Fraunces (đã dựng thử dấu tiếng Việt ở 28–120px, không vỡ); để trục `opsz` cao cho tiêu đề, độ đậm khoảng 340–380 vì chữ càng to càng nên nhẹ. Chữ nhỏ: Google Sans Flex.
- Câu chữ phải thật: lấy từ định vị, cam kết, câu chuyện thương hiệu hay bài đã đăng; trích lời ai thì ghi đúng nguồn.

## Bộ dựng

[`tap-chi.js`](tap-chi.js): `.tc-tieu` (tiêu đề chữ có chân), `.tc-serif`, `.tc-nhan` (nhãn in hoa giãn chữ), `.tc-nho`, `.tc-than` (chữ thân có chân), `.tc-ke` (đường kẻ), `.tc-hoa-dau` (chữ hoa đầu đoạn), `.tc-da-quang` (vạch dạ quang).

## Lỗi đã gặp

- Chữ hoa đầu đoạn tách chữ đầu ra khỏi phần còn lại của từ, nên đoạn mở bằng tên riêng hay tên thương hiệu thì tên bị gãy ("T" tách khỏi "ensorLab"). Đoạn có chữ hoa đầu đoạn thì mở bằng một từ thường.

## Ví dụ

- [`vi-du/trich.html`](vi-du/trich.html): dấu ngoặc kép xanh lớn, câu "Phần mềm không hỏng. Chỗ hỏng nằm giữa chúng.", chữ "giữa" nghiêng có vạch dạ quang.

Ảnh khác đã dựng (chỉ giữ mô tả):

- Trang mục lục bốn cam kết, số La Mã xanh, mỗi mục một dòng chữ có chân và một dòng chữ nhỏ.
- Trang mở bài "Làm nhỏ, thắng trước." cực lớn bên trái, cột chữ hẹp có chữ hoa đầu đoạn bên phải.

## Nguồn

- Creative Bloq, "10 rules for better editorial design": lưới có ngoại lệ, ít họ chữ, khoảng trắng, điểm vào.
- Smashing Magazine, "Inspired Design Decisions: Ernest Journal": chữ có chân tương phản cao, khoảng một phần tư trang để trống, hai hay ba cột, chữ hoa đầu đoạn và câu trích cùng một màu.

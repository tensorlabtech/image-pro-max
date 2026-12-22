# Bộ câu lệnh mẫu

`cau-lenh.json` là 10 câu người dùng hay gõ, kèm style mong đợi (một hoặc vài style hợp) và điều cần thấy ở ảnh ra.

Cách chạy, hiện làm bằng tay:

1. Mở một phiên mới của Claude Code (hoặc Codex) đã cài skill, gõ đúng `cau_lenh`.
2. Xem AI có dùng skill Làm ảnh không, chọn style nào, có viết câu ẩn dụ trước khi dựng không.
3. Chạy `kiem.py` trên ảnh ra (thường AI đã tự chạy) và mở ảnh xem theo `can_thay`.

Phần tự động hiện chỉ có `tests/dung-vi-du.sh`: dựng lại các ví dụ và chạy máy kiểm, chạy trên GitHub mỗi lần đẩy code. Chấm tự động việc chọn style và chất lượng ảnh thì chưa có.

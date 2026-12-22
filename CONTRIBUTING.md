# Đóng góp cho Làm ảnh

Cảm ơn bạn đã muốn góp một tay. Style mới, sửa lỗi, thêm ví dụ, sửa chữ trong tài liệu đều được.

- **Báo lỗi hay gợi ý style:** mở một issue, có mẫu sẵn.
- **Sửa nhỏ:** gửi thẳng pull request.
- **Style mới hay thay đổi lớn:** nên mở issue trước để bàn hướng, đỡ phải làm lại.

## Chuẩn bị máy

Cần Google Chrome, Python 3 có Pillow và mạng để tải font từ Google Fonts.

```
git clone https://github.com/<tài-khoản-của-bạn>/lam-anh.git
cd lam-anh
python3 -m pip install --user pillow
bash tests/dung-vi-du.sh
```

Lệnh cuối dựng lại mọi ví dụ rồi chạy máy kiểm. Ảnh ra ở `ket-qua/`.

## Thêm một style

Mỗi style là một thư mục `skills/lam-anh/phong-cach/<style>/`:

| File | Là gì |
| --- | --- |
| `luat.md` | Điều rút ra từ ảnh thật: vì sao style này đẹp, hợp khi nào, nguồn |
| `<style>.js` | Bộ dựng: CSS và phần vẽ trong một file |
| `vi-du/<tên>.html` | Một ví dụ dựng bằng bộ dựng đó |
| `gioi-thieu.png` | Ảnh giới thiệu, dựng bằng chính style |

Các bước:

1. Gom ảnh thật của style và xem vì sao chúng đẹp. [`swiss/luat.md`](skills/lam-anh/phong-cach/swiss/luat.md) là một ghi chú để tham khảo.
2. Viết bộ dựng và ví dụ, rồi dựng thử:

   ```
   mkdir -p anh/thu
   cp skills/lam-anh/phong-cach/<style>/vi-du/<tên>.html anh/thu/anh.html
   python3 skills/lam-anh/scripts/dung.py anh/thu/anh.html --kho vuong
   python3 skills/lam-anh/scripts/kiem.py anh/thu/anh.png
   ```

3. Đặt ảnh của bạn cạnh ảnh các style đã có. Trông na ná một style nào thì style mới chưa đủ riêng:

   ```
   python3 skills/lam-anh/scripts/ghep.py anh/thu/anh.png skills/lam-anh/phong-cach/swiss/gioi-thieu.png --ra anh/thu/so.png
   ```

4. Thêm style vào bảng trong `skills/lam-anh/SKILL.md`, bảng ảnh trong `README.md`, và một dòng `<style> <tên ví dụ> <khổ>` trong `tests/vi-du.txt`.

## Gửi pull request

1. Fork repo, tạo nhánh mới, sửa trên nhánh đó.
2. Chạy `bash tests/dung-vi-du.sh`. Có dòng TRƯỢT hay LỖI DỰNG thì sửa trước khi gửi.
3. Mở pull request, kèm ảnh trước và sau nếu thay đổi làm ảnh khác đi.

Máy kiểm chỉ bắt lỗi kỹ thuật như chữ nhỏ hay chữ tràn khung. Ảnh có đẹp không, ẩn dụ có hay không thì người xem góp ý trong pull request.

## Ảnh, font và logo

- Ảnh sưu tầm của người khác chỉ dùng để học. Ghi nguồn trong `luat.md`, đừng đưa file ảnh vào repo.
- Phần bạn gửi được phát hành theo [giấy phép MIT](LICENSE) như cả repo.
- Tên và logo TensorLab trong thương hiệu mẫu không thuộc giấy phép MIT.

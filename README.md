# Làm ảnh

Skill cho Claude Code và Codex làm ảnh tĩnh bằng code: bài đăng, poster, ảnh bìa, thumbnail, slide một trang. Mỗi ảnh theo một trong các style đồ hoạ, còn màu, font và logo lấy từ một file cấu hình thương hiệu.

[![Giấy phép: MIT](https://img.shields.io/badge/gi%E1%BA%A5y%20ph%C3%A9p-MIT-036AE5)](LICENSE)
[![Kiểm các ví dụ](https://github.com/tensorlabtech/lam-anh/actions/workflows/kiem.yml/badge.svg)](https://github.com/tensorlabtech/lam-anh/actions/workflows/kiem.yml)
[![Claude Code plugin](https://img.shields.io/badge/Claude%20Code-plugin-0A1A3A)](#cài)
[![Codex](https://img.shields.io/badge/Codex-skill-0A1A3A)](#cài)

![Các style của skill Làm ảnh](docs/gioi-thieu.png)

## Có gì

- **Nhiều style**, mỗi style một thư mục: ghi chú rút từ ảnh thật (`luat.md`), một bộ dựng CSS và JS, một ví dụ HTML, một ảnh giới thiệu dựng bằng chính style đó.
- **Dựng bằng Chrome:** `dung.py` biến một file HTML thành PNG hay PDF đúng khổ: vuông, dọc 4:5, story, ngang, bìa, slide, poster, thumbnail.
- **Tự kiểm:** `kiem.py` bắt chữ quá nhỏ để đọc trên điện thoại, chữ tràn khung, dấu tiếng Việt chạm dòng trên, màu ngoài bảng màu, logo sai nền.
- **Thương hiệu tách riêng:** một thư mục `thuong-hieu/` với `thuong-hieu.json` và hai file logo. Đổi thư mục này là mọi style đổi theo. Bản đi kèm là thương hiệu mẫu TensorLab.

## Các style

Bấm vào ảnh để đọc ghi chú của style.

<table>
<tr><td align="center"><a href="skills/lam-anh/phong-cach/swiss/luat.md"><img src="skills/lam-anh/phong-cach/swiss/gioi-thieu.png" width="260" alt="Swiss"></a><br><b>Swiss</b></td><td align="center"><a href="skills/lam-anh/phong-cach/riso/luat.md"><img src="skills/lam-anh/phong-cach/riso/gioi-thieu.png" width="260" alt="Risograph"></a><br><b>Risograph</b></td><td align="center"><a href="skills/lam-anh/phong-cach/blueprint/luat.md"><img src="skills/lam-anh/phong-cach/blueprint/gioi-thieu.png" width="260" alt="Blueprint"></a><br><b>Blueprint</b></td></tr>
<tr><td align="center"><a href="skills/lam-anh/phong-cach/neo-brutal/luat.md"><img src="skills/lam-anh/phong-cach/neo-brutal/gioi-thieu.png" width="260" alt="Neo-brutalism"></a><br><b>Neo-brutalism</b></td><td align="center"><a href="skills/lam-anh/phong-cach/gradient-hat/luat.md"><img src="skills/lam-anh/phong-cach/gradient-hat/gioi-thieu.png" width="260" alt="Gradient hạt"></a><br><b>Gradient hạt</b></td><td align="center"><a href="skills/lam-anh/phong-cach/tap-chi/luat.md"><img src="skills/lam-anh/phong-cach/tap-chi/gioi-thieu.png" width="260" alt="Tạp chí"></a><br><b>Tạp chí</b></td></tr>
<tr><td align="center"><a href="skills/lam-anh/phong-cach/glitch/luat.md"><img src="skills/lam-anh/phong-cach/glitch/gioi-thieu.png" width="260" alt="Glitch"></a><br><b>Glitch</b></td><td align="center"><a href="skills/lam-anh/phong-cach/collage/luat.md"><img src="skills/lam-anh/phong-cach/collage/gioi-thieu.png" width="260" alt="Collage"></a><br><b>Collage</b></td><td align="center"><a href="skills/lam-anh/phong-cach/acid-y2k/luat.md"><img src="skills/lam-anh/phong-cach/acid-y2k/gioi-thieu.png" width="260" alt="Acid Y2K"></a><br><b>Acid Y2K</b></td></tr>
<tr><td align="center"><a href="skills/lam-anh/phong-cach/isometric/luat.md"><img src="skills/lam-anh/phong-cach/isometric/gioi-thieu.png" width="260" alt="Isometric 3D"></a><br><b>Isometric 3D</b></td><td align="center"><a href="skills/lam-anh/phong-cach/swiss-punk/luat.md"><img src="skills/lam-anh/phong-cach/swiss-punk/gioi-thieu.png" width="260" alt="Swiss-punk"></a><br><b>Swiss-punk</b></td><td align="center"><a href="skills/lam-anh/phong-cach/mid/luat.md"><img src="skills/lam-anh/phong-cach/mid/gioi-thieu.png" width="260" alt="Mid-century"></a><br><b>Mid-century</b></td></tr>
<tr><td align="center"><a href="skills/lam-anh/phong-cach/op-art/luat.md"><img src="skills/lam-anh/phong-cach/op-art/gioi-thieu.png" width="260" alt="Op-art"></a><br><b>Op-art</b></td><td align="center"><a href="skills/lam-anh/phong-cach/isotype/luat.md"><img src="skills/lam-anh/phong-cach/isotype/gioi-thieu.png" width="260" alt="Isotype"></a><br><b>Isotype</b></td><td align="center"><a href="skills/lam-anh/phong-cach/chu-dong/luat.md"><img src="skills/lam-anh/phong-cach/chu-dong/gioi-thieu.png" width="260" alt="Chữ động"></a><br><b>Chữ động</b></td></tr>
<tr><td align="center"><a href="skills/lam-anh/phong-cach/mot-net/luat.md"><img src="skills/lam-anh/phong-cach/mot-net/gioi-thieu.png" width="260" alt="Một nét"></a><br><b>Một nét</b></td><td align="center"><a href="skills/lam-anh/phong-cach/pixel/luat.md"><img src="skills/lam-anh/phong-cach/pixel/gioi-thieu.png" width="260" alt="Pixel"></a><br><b>Pixel</b></td><td align="center"><a href="skills/lam-anh/phong-cach/bao-in/luat.md"><img src="skills/lam-anh/phong-cach/bao-in/gioi-thieu.png" width="260" alt="Báo in"></a><br><b>Báo in</b></td></tr>
<tr><td align="center"><a href="skills/lam-anh/phong-cach/hinh-long/luat.md"><img src="skills/lam-anh/phong-cach/hinh-long/gioi-thieu.png" width="260" alt="Hình lỏng"></a><br><b>Hình lỏng</b></td><td align="center"><a href="skills/lam-anh/phong-cach/hoa-van/luat.md"><img src="skills/lam-anh/phong-cach/hoa-van/gioi-thieu.png" width="260" alt="Hoa văn code"></a><br><b>Hoa văn code</b></td><td align="center"><a href="skills/lam-anh/phong-cach/giay-lop/luat.md"><img src="skills/lam-anh/phong-cach/giay-lop/gioi-thieu.png" width="260" alt="Giấy nhiều lớp"></a><br><b>Giấy nhiều lớp</b></td></tr>
</table>

## Cách skill làm việc

1. Hiểu ảnh dùng ở đâu, khổ nào, phải nói câu gì.
2. Đọc ghi chú của style, rồi nghĩ một ẩn dụ bằng hình cho câu đó và viết thành một câu.
3. Có ẩn dụ rồi mới mở ví dụ: ẩn dụ khớp thì sửa từ ví dụ, không khớp thì dựng mới và chỉ mượn bộ dựng.
4. Dựng ra PNG, chạy máy kiểm, mở ảnh ra xem và đặt cạnh ví dụ của style để so. Không xem được ảnh thì nói rõ là chưa xem.

## Cài

Máy cần Google Chrome, Python 3 có Pillow (`python3 -m pip install --user pillow`) và mạng để tải font từ Google Fonts.

**Claude Code**, qua marketplace:

```
/plugin marketplace add tensorlabtech/lam-anh
/plugin install lam-anh@lam-anh
```

Hoặc chép thẳng thư mục skill:

```
git clone https://github.com/tensorlabtech/lam-anh.git
cp -r lam-anh/skills/lam-anh ~/.claude/skills/
```

**Codex:** chép thư mục skill vào chỗ Codex đọc skill của người dùng:

```
git clone https://github.com/tensorlabtech/lam-anh.git
mkdir -p ~/.agents/skills && cp -r lam-anh/skills/lam-anh ~/.agents/skills/
```

Repo cũng có `.codex-plugin/plugin.json` cho ai cài theo dạng plugin của Codex.

## Dùng thương hiệu của mình

1. Chép `skills/lam-anh/thuong-hieu/` thành `thuong-hieu/` trong thư mục dự án của mình (hoặc `~/.lam-anh/thuong-hieu/`).
2. Thay hai file logo SVG, sửa `thuong-hieu.json`: năm vai màu (chính, nhấn, nền tối, chữ, nền sáng), font chính, cách dựng logo bản trắng, nền nào không đặt logo trực tiếp.
3. Sửa `README.md` trong đó thành luật thương hiệu của mình.

Skill lấy thư mục `thuong-hieu/` ở thư mục đang làm việc trước bản mẫu. Đổi thư mục khác bằng `--thuong-hieu` hay biến `LAM_ANH_THUONG_HIEU`.

## Thử

Gõ cho AI một câu như:

- "Làm ảnh vuông style Swiss cho câu: Làm nhỏ, thắng trước."
- "Làm poster Giáng sinh gửi đối tác, có logo."
- "Làm kiểu glitch cho câu: AI trả lời sai với khách thì sao?"

Mười câu mẫu kèm style mong đợi ở [`evals/cau-lenh.json`](evals/cau-lenh.json).

## Giới hạn

- Hướng dẫn, ghi chú style và chữ mẫu viết bằng tiếng Việt.
- Cần chạy được Chrome và Python. Trong chat trên web, skill chỉ viết được HTML theo hướng dẫn thay thế, chưa qua máy kiểm.
- Đã dùng thật với Claude Code. Cách cài cho Codex và lệnh `/plugin marketplace add` theo tài liệu, chưa thử trên repo đã đăng.
- Kiểm tự động chỉ kiểm các ví dụ có sẵn dựng được và qua máy kiểm. Đẹp hay không, ẩn dụ có hay không thì vẫn phải người xem.
- Mục "Với thương hiệu mẫu" trong ghi chú mỗi style viết cho TensorLab; với thương hiệu khác, AI đọc như một ví dụ.
- Style Chữ động cần một font biến thiên có trục độ rộng, như Google Sans Flex.
- Chỉ làm ảnh tĩnh. Ảnh chụp, ảnh người như thật, biểu đồ số liệu thật, thiết kế logo và video không thuộc skill này.

## Cấu trúc repo

```
.claude-plugin/        plugin và marketplace cho Claude Code
.codex-plugin/         plugin cho Codex
skills/lam-anh/
  SKILL.md             quy trình làm ảnh
  tham-my.md           nguyên lý chung, sàn tay nghề, tự soi
  thuong-hieu/         thương hiệu mẫu: thuong-hieu.json, logo, luật
  khung/               CSS và JS nền cho mọi style
  phong-cach/<style>/  luat.md, <style>.js, vi-du/, gioi-thieu.png
  scripts/             dung.py, kiem.py, ghep.py, chung.py
evals/                 câu lệnh mẫu
tests/                 dựng lại các ví dụ và chạy máy kiểm
docs/                  ảnh đầu trang
```

## Đóng góp

Thêm style mới theo mục "Thêm style mới" trong `SKILL.md`: gom ảnh thật, viết `luat.md`, dựng bộ dựng, một ví dụ và một ảnh giới thiệu. Trước khi gửi pull request, chạy `bash tests/dung-vi-du.sh` và thêm ví dụ của style vào `tests/vi-du.txt`.

## Giấy phép

MIT, xem [`LICENSE`](LICENSE).

Logo và tên TensorLab trong thương hiệu mẫu và trong các ảnh giới thiệu thuộc về TensorLab, không nằm trong giấy phép MIT.

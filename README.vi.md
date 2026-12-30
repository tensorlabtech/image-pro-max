# Image Pro Max

[English](README.md) · **Tiếng Việt**

Skill cho Claude Code, Codex và Gemini CLI làm ảnh tĩnh bằng code: bài đăng, poster, ảnh bìa, thumbnail, slide một trang. Mỗi ảnh theo một trong nhiều style đồ hoạ, nên trông như được thiết kế chứ không như ảnh AI làm vội. Màu, font và logo lấy từ một file thương hiệu nhỏ; chưa có thì dùng bộ màu trung tính có sẵn.

[![Giấy phép: MIT](https://img.shields.io/badge/gi%E1%BA%A5y%20ph%C3%A9p-MIT-036AE5)](LICENSE)
[![Kiểm các ví dụ](https://github.com/tensorlabtech/image-pro-max/actions/workflows/check.yml/badge.svg)](https://github.com/tensorlabtech/image-pro-max/actions/workflows/check.yml)

![Các style của Image Pro Max](docs/overview.png)

## Bắt đầu nhanh

Dán link repo này vào Claude Code, Codex hay Gemini CLI và nói:

> Setup cho tôi skill này: https://github.com/tensorlabtech/image-pro-max

AI sẽ tự cài, kiểm Chrome và Python, hỏi bạn có logo hay màu thương hiệu không, rồi làm thử một ảnh cho bạn xem. Sau đó cứ nhờ làm ảnh:

- "Làm ảnh vuông style Swiss cho câu: Làm nhỏ, thắng trước."
- "Làm poster Giáng sinh gửi đối tác, ấm áp, có logo."
- "Làm kiểu glitch cho câu: AI trả lời sai với khách thì sao?"

Bạn viết tiếng Việt thì AI trả lời và viết chữ trên ảnh bằng tiếng Việt, đủ dấu.

Phần hướng dẫn cho AI cài skill nằm trong [README tiếng Anh](README.md#for-the-ai-setting-this-up).

## Có gì

- **Nhiều style,** mỗi style một thư mục: ghi chú rút từ ảnh thật (`notes.md`), CSS và phần vẽ của style, một ví dụ HTML, một ảnh giới thiệu dựng bằng chính style đó.
- **Dựng bằng Chrome:** `render.py` biến một file HTML thành PNG hay PDF đúng khổ: vuông, dọc 4:5, story, ngang, bìa, slide, poster, thumbnail.
- **Tự kiểm:** `check.py` bắt chữ quá nhỏ để đọc trên điện thoại, chữ tràn khung, dấu tiếng Việt chạm dòng trên, màu ngoài bảng màu, logo sai bản so với nền.
- **Thương hiệu tách riêng:** một file `brand.json`, một màu là đủ, logo không bắt buộc. Đổi thương hiệu là mọi style đổi theo.

## Các style

Bấm vào ảnh để đọc ghi chú của style (tiếng Anh).

<table>
<tr><td align="center"><a href="skills/image-pro-max/styles/swiss/notes.md"><img src="skills/image-pro-max/styles/swiss/preview.png" width="260" alt="Swiss"></a><br><b>Swiss</b></td><td align="center"><a href="skills/image-pro-max/styles/risograph/notes.md"><img src="skills/image-pro-max/styles/risograph/preview.png" width="260" alt="Risograph"></a><br><b>Risograph</b></td><td align="center"><a href="skills/image-pro-max/styles/blueprint/notes.md"><img src="skills/image-pro-max/styles/blueprint/preview.png" width="260" alt="Blueprint"></a><br><b>Blueprint</b></td></tr>
<tr><td align="center"><a href="skills/image-pro-max/styles/neo-brutalism/notes.md"><img src="skills/image-pro-max/styles/neo-brutalism/preview.png" width="260" alt="Neo-brutalism"></a><br><b>Neo-brutalism</b></td><td align="center"><a href="skills/image-pro-max/styles/grain-gradient/notes.md"><img src="skills/image-pro-max/styles/grain-gradient/preview.png" width="260" alt="Grain gradient"></a><br><b>Grain gradient</b></td><td align="center"><a href="skills/image-pro-max/styles/editorial/notes.md"><img src="skills/image-pro-max/styles/editorial/preview.png" width="260" alt="Editorial"></a><br><b>Editorial</b></td></tr>
<tr><td align="center"><a href="skills/image-pro-max/styles/glitch/notes.md"><img src="skills/image-pro-max/styles/glitch/preview.png" width="260" alt="Glitch"></a><br><b>Glitch</b></td><td align="center"><a href="skills/image-pro-max/styles/collage/notes.md"><img src="skills/image-pro-max/styles/collage/preview.png" width="260" alt="Collage"></a><br><b>Collage</b></td><td align="center"><a href="skills/image-pro-max/styles/acid-y2k/notes.md"><img src="skills/image-pro-max/styles/acid-y2k/preview.png" width="260" alt="Acid Y2K"></a><br><b>Acid Y2K</b></td></tr>
<tr><td align="center"><a href="skills/image-pro-max/styles/isometric/notes.md"><img src="skills/image-pro-max/styles/isometric/preview.png" width="260" alt="Isometric 3D"></a><br><b>Isometric 3D</b></td><td align="center"><a href="skills/image-pro-max/styles/swiss-punk/notes.md"><img src="skills/image-pro-max/styles/swiss-punk/preview.png" width="260" alt="Swiss-punk"></a><br><b>Swiss-punk</b></td><td align="center"><a href="skills/image-pro-max/styles/mid-century/notes.md"><img src="skills/image-pro-max/styles/mid-century/preview.png" width="260" alt="Mid-century"></a><br><b>Mid-century</b></td></tr>
<tr><td align="center"><a href="skills/image-pro-max/styles/op-art/notes.md"><img src="skills/image-pro-max/styles/op-art/preview.png" width="260" alt="Op-art"></a><br><b>Op-art</b></td><td align="center"><a href="skills/image-pro-max/styles/isotype/notes.md"><img src="skills/image-pro-max/styles/isotype/preview.png" width="260" alt="Isotype"></a><br><b>Isotype</b></td><td align="center"><a href="skills/image-pro-max/styles/kinetic-type/notes.md"><img src="skills/image-pro-max/styles/kinetic-type/preview.png" width="260" alt="Kinetic type"></a><br><b>Kinetic type</b></td></tr>
<tr><td align="center"><a href="skills/image-pro-max/styles/one-line/notes.md"><img src="skills/image-pro-max/styles/one-line/preview.png" width="260" alt="One line"></a><br><b>One line</b></td><td align="center"><a href="skills/image-pro-max/styles/pixel/notes.md"><img src="skills/image-pro-max/styles/pixel/preview.png" width="260" alt="Pixel"></a><br><b>Pixel</b></td><td align="center"><a href="skills/image-pro-max/styles/newsprint/notes.md"><img src="skills/image-pro-max/styles/newsprint/preview.png" width="260" alt="Newsprint"></a><br><b>Newsprint</b></td></tr>
<tr><td align="center"><a href="skills/image-pro-max/styles/liquid/notes.md"><img src="skills/image-pro-max/styles/liquid/preview.png" width="260" alt="Liquid"></a><br><b>Liquid</b></td><td align="center"><a href="skills/image-pro-max/styles/code-pattern/notes.md"><img src="skills/image-pro-max/styles/code-pattern/preview.png" width="260" alt="Code pattern"></a><br><b>Code pattern</b></td><td align="center"><a href="skills/image-pro-max/styles/paper-layers/notes.md"><img src="skills/image-pro-max/styles/paper-layers/preview.png" width="260" alt="Paper layers"></a><br><b>Paper layers</b></td></tr>
<tr><td align="center"><a href="skills/image-pro-max/styles/screenshot/notes.md"><img src="skills/image-pro-max/styles/screenshot/preview.png" width="260" alt="Screenshot"></a><br><b>Screenshot</b></td><td align="center"><a href="skills/image-pro-max/styles/glass/notes.md"><img src="skills/image-pro-max/styles/glass/preview.png" width="260" alt="Glass"></a><br><b>Glass</b></td></tr>
</table>

## Cách skill làm việc

1. Hiểu ảnh dùng ở đâu, khổ nào, phải nói câu gì.
2. Đọc ghi chú của style, rồi nghĩ một ẩn dụ bằng hình cho câu đó và viết thành một câu.
3. Có ẩn dụ rồi mới mở ví dụ: khớp thì sửa từ ví dụ, không khớp thì dựng mới và chỉ mượn phần code của style.
4. Dựng ra PNG, chạy máy kiểm, mở ảnh ra xem và đặt cạnh ví dụ của style để so. AI không xem được ảnh thì nói rõ là chưa xem.

## Cài

Máy cần Google Chrome và Python 3. Font đi kèm skill. Pillow không bắt buộc (`python3 -m pip install --user pillow`), chỉ dùng để so logo với nền. Hoặc nhờ AI cài giúp như mục [Bắt đầu nhanh](#bắt-đầu-nhanh).

**Claude Code**, dạng plugin. Trong một phiên:

```
/plugin marketplace add tensorlabtech/image-pro-max
/plugin install image-pro-max@image-pro-max
```

hoặc từ dòng lệnh:

```
claude plugin marketplace add tensorlabtech/image-pro-max
claude plugin install image-pro-max@image-pro-max
```

Hoặc chép thẳng thư mục skill:

```
git clone https://github.com/tensorlabtech/image-pro-max.git
mkdir -p ~/.claude/skills && cp -r image-pro-max/skills/image-pro-max ~/.claude/skills/
```

**Codex:** chép thư mục skill vào chỗ Codex đọc skill:

```
git clone https://github.com/tensorlabtech/image-pro-max.git
mkdir -p ~/.agents/skills && cp -r image-pro-max/skills/image-pro-max ~/.agents/skills/
```

**Gemini CLI:** đọc skill ở `~/.gemini/skills/` hoặc `~/.agents/skills/`, nên bản chép cho Codex ở trên dùng được cho cả hai. Hoặc liên kết thư mục:

```
gemini skills link ./image-pro-max/skills/image-pro-max
```

App Gemini trên web không chạy được script, nên ở đó skill chỉ viết được HTML để bạn tự dựng.

## Thương hiệu của bạn

Không bắt buộc: chưa có thì ảnh dùng bộ màu trung tính, không logo.

Muốn dùng màu của mình thì tạo `~/.image-pro-max/brand/brand.json` (hoặc `brand/brand.json` trong thư mục dự án). Gọn nhất là một màu:

```json
{ "colors": { "primary": "#E4572E" } }
```

Có logo thì đặt `logo.svg` cạnh file đó và thêm `"logo": { "horizontal": "logo.svg" }`. Phần còn lại (năm vai màu, font, logo trắng cho nền tối, nền nào không đặt logo thẳng, từ nên tránh) ở [`skills/image-pro-max/brand/README.md`](skills/image-pro-max/brand/README.md).

`brand/tensorlab/` là thương hiệu mẫu đầy đủ, dùng cho các ví dụ và ảnh giới thiệu.

## Giới hạn

- Hướng dẫn và ghi chú style viết bằng tiếng Anh; AI vẫn làm ảnh tiếng Việt khi bạn viết tiếng Việt.
- Cần chạy được Chrome và Python. Trong chat trên web, skill chỉ viết được HTML, chưa qua máy kiểm.
- Đã dùng thật với Claude Code. Cách cài cho Codex, Gemini CLI và lệnh `claude plugin` theo tài liệu, chưa thử trên repo này.
- Kiểm tự động chỉ kiểm các ví dụ có sẵn dựng được và qua máy kiểm. Đẹp hay không, ẩn dụ có hay không thì vẫn phải người xem.
- Màu chính rất nhạt (vàng nhạt, hồng nhạt) thì chữ tự chuyển sang màu mực cho dễ đọc, nhưng vài style bị nhạt ở phần trang trí.
- Chỉ làm ảnh tĩnh. Ảnh chụp, ảnh người như thật, biểu đồ số liệu thật, thiết kế logo và video không thuộc skill này.

## Đóng góp và giấy phép

Xem [`CONTRIBUTING.md`](CONTRIBUTING.md). Giấy phép MIT, xem [`LICENSE`](LICENSE). Tên và logo TensorLab trong thương hiệu mẫu và các ảnh giới thiệu thuộc về TensorLab, không nằm trong giấy phép MIT.

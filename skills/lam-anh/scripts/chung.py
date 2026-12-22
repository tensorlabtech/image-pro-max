"""Hàm dùng chung cho skill lam-anh: tìm thư mục thương hiệu, đọc màu, font, file logo; khổ ảnh; Chrome."""
import json
import os
import re
import sys
from pathlib import Path

SKILL = Path(__file__).resolve().parent.parent
KHUNG = SKILL / "khung"
PHONG_CACH = SKILL / "phong-cach"
THUONG_HIEU_MAU = SKILL / "thuong-hieu"

# Khổ ảnh: (rộng, cao, tỉ lệ xuất mặc định). Kích thước tính bằng px CSS; PNG ra = rộng × tỉ lệ.
KHO = {
    "vuong":  (1080, 1080, 2, "Bài đăng vuông Facebook, Instagram, Zalo"),
    "fb-doc": (1080, 1350, 2, "Bài đăng dọc 4:5, chiếm nhiều màn điện thoại nhất"),
    "story":  (1080, 1920, 2, "Story, Reels, ảnh bìa video dọc"),
    "ngang":  (1200, 630, 2,  "Ảnh chia sẻ link, LinkedIn, bài blog"),
    "bia":    (1600, 900, 2,  "Ảnh bìa, banner ngang"),
    "slide":  (1920, 1080, 1, "Slide 16:9"),
    "poster": (1000, 1400, 3, "Poster, thiệp in"),
    "thumbnail": (1280, 720, 1.5, "Ảnh thu nhỏ video YouTube, Facebook"),
}

# Cỡ chữ nhỏ nhất (px CSS) cho mọi chữ trong ảnh, để đọc được ở cỡ hiển thị thật
# (ảnh mạng xã hội hiện rộng khoảng 360–400px trên điện thoại; thumbnail video có khi chỉ 160–320px).
# Đây là sàn tay nghề, không phải gu: chữ nào cũng phải đọc được. Số chữ tối đa là gợi ý.
CHU_TOI_THIEU = {"vuong": 28, "fb-doc": 28, "story": 30, "ngang": 26, "bia": 28, "slide": 28, "poster": 20, "thumbnail": 44}
SO_CHU_TOI_DA = {"vuong": 25, "fb-doc": 30, "story": 30, "ngang": 20, "bia": 20, "slide": 40, "poster": 60, "thumbnail": 6}

# Font đã dựng thử chuỗi có dấu chồng tiếng Việt (Ỗ Ữ Ặ Ẳ) và thấy đủ dấu, không va. Đây là gợi ý, không bắt buộc;
# font khác vẫn dùng được sau khi tự thử. Chữ trong logo luôn là file logo thật, không gõ lại.
FONT_DA_KIEM = {"Google Sans Flex", "Google Sans Code", "Noto Serif Display", "Fraunces"}

MAU = ("blue", "sun", "navy", "ink", "cream")   # năm vai màu; tên biến CSS giữ nguyên với mọi thương hiệu


def loi(msg):
    print(f"LỖI: {msg}", file=sys.stderr)
    sys.exit(1)


def tim_thuong_hieu(chi_dinh=None):
    """Thư mục chứa thuong-hieu.json. Thứ tự: --thuong-hieu, biến LAM_ANH_THUONG_HIEU, ./thuong-hieu ở thư mục
    đang làm việc, ~/.lam-anh/thuong-hieu, rồi thương hiệu mẫu đi kèm skill."""
    ung_vien = [chi_dinh, os.environ.get("LAM_ANH_THUONG_HIEU"), Path.cwd() / "thuong-hieu",
                Path.home() / ".lam-anh" / "thuong-hieu", THUONG_HIEU_MAU]
    for d in ung_vien:
        if d and (Path(d) / "thuong-hieu.json").exists():
            return Path(d).resolve()
    loi("Không thấy thuong-hieu.json. Truyền --thuong-hieu <thư mục> hoặc đặt biến LAM_ANH_THUONG_HIEU.")


def doc_thuong_hieu(thu_muc):
    th = doc_json(thu_muc / "thuong-hieu.json")
    mau = {}
    for ten in MAU:
        v = (th.get("mau") or {}).get(ten)
        hex_ = v.get("hex") if isinstance(v, dict) else v
        if not hex_ or not re.fullmatch(r"#[0-9A-Fa-f]{6}", hex_):
            loi(f"thuong-hieu.json thiếu màu {ten} dạng #RRGGBB.")
        mau[ten] = hex_.upper()
    th["_mau"] = mau
    th["_thu_muc"] = str(thu_muc)
    return th


LOGO = {"LOGO_NGANG": "ngang", "BIEU_TUONG": "bieu_tuong"}


def file_logo(th, khoa):
    """File logo thật của thương hiệu, hoặc None. Không có thì dừng và báo, không tự vẽ."""
    ten = (th.get("logo") or {}).get(LOGO[khoa])
    if not ten:
        return None
    p = Path(th["_thu_muc"]) / ten
    return p if p.exists() else None


def tim_chrome():
    if os.environ.get("CHROME"):
        return os.environ["CHROME"]
    for p in ["/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
              "/Applications/Chromium.app/Contents/MacOS/Chromium",
              "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser"]:
        if Path(p).exists():
            return p
    return None


def doc_json(p, mac_dinh=None):
    p = Path(p)
    return json.loads(p.read_text(encoding="utf-8")) if p.exists() else mac_dinh


# Bộ icon Solar (480 Design, CC BY 4.0) dạng Iconify JSON. Lấy một lần:
#   mkdir -p ~/.lam-anh/solar && cd ~/.lam-anh/solar && npm pack @iconify-json/solar && tar -xzf iconify-json-solar-*.tgz
# hoặc đặt biến LAM_ANH_SOLAR tới file icons.json.
def tim_solar():
    for p in [os.environ.get("LAM_ANH_SOLAR"), Path.home() / ".lam-anh/solar/package/icons.json",
              Path.home() / ".lam-anh/solar/icons.json"]:
        if p and Path(p).exists():
            return Path(p)
    return None


def svg_icon(ten):
    """SVG nội tuyến cỡ 1em, màu theo color của CSS (currentColor)."""
    p = tim_solar()
    if not p:
        loi("Chưa có bộ icon Solar trên máy. Lấy một lần: mkdir -p ~/.lam-anh/solar && cd ~/.lam-anh/solar && "
            "npm pack @iconify-json/solar && tar -xzf iconify-json-solar-*.tgz")
    d = doc_json(p)
    ic = d["icons"].get(ten)
    if not ic:
        goi_y = [k for k in d["icons"] if ten.split("-")[0] in k][:8]
        loi(f"Không có icon Solar tên {ten}. Gần giống: {', '.join(goi_y)}")
    w, h = ic.get("width", d.get("width", 24)), ic.get("height", d.get("height", 24))
    return (f'<svg class="icon" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 {w} {h}" '
            f'aria-hidden="true">{ic["body"]}</svg>')


def logo_trang(svg_text, th):
    """Bản chữ trắng cho nền tối, dựng từ file gốc theo logo.ban_trang trong thuong-hieu.json:
    các màu được nêu đổi thành trắng, các chuỗi được nêu bị bỏ; màu khác giữ nguyên."""
    cach = (th.get("logo") or {}).get("ban_trang") or {}
    t = svg_text
    for ten in cach.get("doi_sang_trang", []):
        t = re.sub(re.escape(th["_mau"][ten]), "#FFFFFF", t, flags=re.I)
    for s in cach.get("bo_chuoi", []):
        t = t.replace(s, "")
    return t

#!/usr/bin/env python3
"""Tự kiểm một ảnh đã dựng: logo, màu thương hiệu, chữ đọc được và không tràn.
Phần phải nhìn nằm trong mục "Tự soi trước khi giao" của tham-my.md và file luật của style.

Ví dụ: kiem.py anh/2026-12-21-cong-no/anh.png
Ra: TRƯỢT (phải sửa), CẢNH BÁO (xem lại), ĐẠT. Thoát mã 1 nếu có TRƯỢT.
"""
import re
import sys
from pathlib import Path

from PIL import Image

import chung

CAM = [
    (r"<img[^>]*(stock|unsplash|pexels|pixabay|shutterstock)", "ảnh stock"),
]
XAM_DUOC = {"#FFFFFF", "#FFF"}


def hex_trong(text):
    out = set()
    for h in re.findall(r"#[0-9A-Fa-f]{6}\b|#[0-9A-Fa-f]{3}\b", text):
        out.add(h.upper())
    return out


def main():
    if len(sys.argv) != 2:
        print(__doc__)
        sys.exit(2)
    png = Path(sys.argv[1]).resolve()
    meta = chung.doc_json(png.with_suffix(".dung.json"))
    if not meta:
        chung.loi("Không thấy file .dung.json cạnh ảnh: dựng bằng dung.py trước.")
    src = Path(meta["html"]).read_text(encoding="utf-8")
    mau = meta["mau"]
    th = chung.doc_thuong_hieu(Path(meta["thuong_hieu"]))
    luat_logo = th.get("logo") or {}
    truot, canh_bao = [], []

    # 1. Điều cấm trong code
    sach = re.sub(r"<!--.*?-->", "", src, flags=re.S)
    m_st = re.search(r'data-style="([a-z0-9-]+)"', sach)
    ten_st = m_st.group(1) if m_st else None
    for mau_re, ten in CAM:
        if re.search(mau_re, sach, re.I):
            truot.append(f"Có {ten}: skill này không dùng ảnh stock.")
    if re.search(r"class=\"[^\"]*logo[^\"]*\"[^>]*style=\"[^\"]*(transform|rotate|filter|opacity)", sach):
        truot.append("Logo bị xoay, lật, đổi màu hay mờ.")
    if "{{LOGO" not in src and "{{BIEU_TUONG" not in src:
        canh_bao.append("Ảnh không có logo. Ảnh đăng ra ngoài nên có logo hoặc biểu tượng (trừ khi cố ý).")

    chu = re.sub(r"<[^>]+>", " ", re.sub(r"<(style|script)[^>]*>.*?</\1>", " ", sach, flags=re.S | re.I)).lower()
    for tu in th.get("tu_tranh", []):
        if tu in chu:
            canh_bao.append(f"Chữ \"{tu}\": nằm trong danh sách từ nên tránh của thương hiệu (tu_tranh).")

    # 2. Màu ngoài bảng
    duoc = {v.upper() for v in mau.values()} | XAM_DUOC
    la = sorted(hex_trong(sach) - duoc)
    if la:
        truot.append("Màu ngoài bảng màu thương hiệu: " + ", ".join(la) + ". Dùng biến --blue, --sun, --ink, --cream, --navy, --xam, --net.")
    for ten in luat_logo.get("nen_phai_dung_ban_trang", []):
        if re.search(r"--nen(-[a-z0-9]+)?\s*:\s*var\(--" + ten + r"\)", sach) and re.search(r"\{\{(LOGO_NGANG|BIEU_TUONG)\}\}", sach):
            truot.append(f"Nền {ten} mà dùng logo bản màu: luật thương hiệu chỉ cho bản trắng; dùng {{{{LOGO_NGANG_TRANG}}}} hoặc {{{{BIEU_TUONG_TRANG}}}}.")
    for ten in luat_logo.get("nen_khong_dat_logo", []):
        if re.search(r"--nen(-sw)?\s*:\s*var\(--" + ten + r"\)", sach):
            truot.append(f"Nền {ten}: luật thương hiệu không cho đặt logo trực tiếp trên nền này; đặt logo trong ô hay nhãn trắng.")

    # 3. Chữ
    fonts = set(re.findall(r"font-family\s*:\s*([^;\"}]+)", sach))
    for f in fonts:
        ten = f.split(",")[0].strip().strip("'\"")
        if ten not in chung.FONT_DA_KIEM and ten not in ("inherit", "sans-serif", "serif", "cursive", "monospace"):
            canh_bao.append(f"Font {ten} chưa có trong danh sách đã kiểm dấu tiếng Việt: dựng thử chuỗi \"ỖỮẶẲ ỗữặẳ\" ở cỡ lớn, xem dấu đủ và không va, rồi thêm vào FONT_DA_KIEM.")
    # 4. Đo trong trình duyệt (dung.py ghi): cỡ chữ, số chữ, chữ tràn
    do = meta.get("do")
    if not do:
        canh_bao.append("Không đo được cỡ chữ trong trình duyệt: tự xem cỡ chữ theo tham-my.md.")
    else:
        toi_thieu = chung.CHU_TOI_THIEU[meta["kho"]]
        if do["co_chu_nho_nhat"] < toi_thieu:
            truot.append(f"Chữ nhỏ nhất {do['co_chu_nho_nhat']:.0f}px (\"{do['chu_nho_nhat']}\"), khổ {meta['kho']} cần từ {toi_thieu}px để đọc được trên điện thoại.")
        if do["so_chu"] > chung.SO_CHU_TOI_DA[meta["kho"]]:
            canh_bao.append(f"{do['so_chu']} chữ: ảnh khổ {meta['kho']} nên dưới {chung.SO_CHU_TOI_DA[meta['kho']]}, phần dài để trong bài viết.")
        if do.get("dau_chat"):
            truot.append("Chữ in hoa có dấu chồng mà dòng quá sát (dấu dễ chạm dòng trên): " + "; ".join(do["dau_chat"]) + ". Tăng line-height lên từ 1.05.")
        ve = do.get("ve")
        if ve:
            for x in ve.get("loi", []):
                truot.append("Bản vẽ: " + x + ".")
            if ve.get("phu", 1) < 0.3 or ve.get("chu_thich", 9) < 3:
                canh_bao.append(f"Bản vẽ chiếm {ve.get('phu', 0):.0%} khung, {ve.get('chu_thich', 0)} chú thích: dễ trông trống. Xem lại độ lớn của vật và lớp nét mảnh (kích thước, số khoanh, đường tâm).")
        if do.get("icon_lon_nhat", 0) > 1.6 * do["co_chu_nho_nhat"]:
            truot.append(f"Icon cao {do['icon_lon_nhat']}px, gấp hơn 1,6 lần chữ nhỏ nhất: icon chỉ dùng cỡ nhỏ đi kèm nhãn hay danh sách, không làm hình chính.")
        if do.get("dam_lon"):
            canh_bao.append("Chữ cỡ lớn mà đậm 700 trở lên, dễ trông nặng và bẩn: " + "; ".join(do["dam_lon"]) + ". Chữ càng to càng nên nhẹ đi (khoảng 400–600).")
        if do["tran"]:
            truot.append("Chữ tràn ra ngoài khung: " + "; ".join(do["tran"]) + ". Cố ý tràn thì bọc trong class tran.")

    # 5. Ảnh ra
    im = Image.open(png).convert("RGB")
    cho = (round(meta["rong"] * meta["ti_le"]), round(meta["cao"] * meta["ti_le"]))
    if im.size != cho:
        truot.append(f"Kích thước {im.size[0]}×{im.size[1]}, cần {cho[0]}×{cho[1]}.")

    # Báo cáo
    dong = [f"# Kiểm {png.name}", "", f"Style {ten_st} · khổ {meta['kho']} · {im.size[0]}×{im.size[1]}", ""]
    dong += [f"- TRƯỢT: {x}" for x in truot] + [f"- CẢNH BÁO: {x}" for x in canh_bao]
    if not truot and not canh_bao:
        dong.append("- ĐẠT phần máy kiểm.")
    dong += ["", "Còn phải tự soi theo mục \"Tự soi trước khi giao\" trong tham-my.md, đặt cạnh ảnh giới thiệu và ví dụ của style."]
    bao_cao = "\n".join(dong)
    png.with_suffix(".kiem.md").write_text(bao_cao + "\n", encoding="utf-8")
    print(bao_cao)
    sys.exit(1 if truot else 0)


if __name__ == "__main__":
    main()

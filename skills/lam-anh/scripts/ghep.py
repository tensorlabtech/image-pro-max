#!/usr/bin/env python3
"""Ghép vài ảnh thành một tấm để so (xem ba hướng cạnh nhau, hay xem cả loạt có na ná nhau không).

Ví dụ: ghep.py huong-1.png huong-2.png huong-3.png --ra so-sanh.png
"""
import argparse

from PIL import Image


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("anh", nargs="+")
    ap.add_argument("--ra", required=True)
    ap.add_argument("--cao", type=int, default=900, help="chiều cao mỗi ảnh trong tấm ghép")
    a = ap.parse_args()
    ims = []
    for p in a.anh:
        im = Image.open(p).convert("RGB")
        ims.append(im.resize((round(im.width * a.cao / im.height), a.cao), Image.LANCZOS))
    le = 40
    out = Image.new("RGB", (sum(i.width for i in ims) + le * (len(ims) + 1), a.cao + 2 * le), (228, 228, 231))
    x = le
    for im in ims:
        out.paste(im, (x, le))
        x += im.width + le
    out.save(a.ra)
    print(f"Tấm ghép → {a.ra}")


if __name__ == "__main__":
    main()

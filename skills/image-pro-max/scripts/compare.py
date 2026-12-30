#!/usr/bin/env python3
"""Put a few images side by side in one sheet, to compare directions or to see if a series looks too alike.

Example: compare.py idea-1.png idea-2.png idea-3.png --out compare.png
"""
import argparse
import tempfile
from pathlib import Path

import common as C
from render import shoot


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("images", nargs="+", help="PNG files")
    ap.add_argument("--out", required=True)
    ap.add_argument("--height", type=int, default=900, help="height of each image in the sheet")
    a = ap.parse_args()
    gap, x, tags = 40, 40, ""
    for p in a.images:
        w, h = C.png_size(p)
        width = round(w * a.height / h)
        tags += f'<img src="{Path(p).resolve().as_uri()}" style="left:{x}px;width:{width}px">'
        x += width + gap
    out = Path(a.out).resolve()
    with tempfile.TemporaryDirectory() as d:
        page = Path(d) / "compare.html"
        page.write_text(f"<!doctype html><style>body{{margin:0;background:#E4E4E7}}img{{position:absolute;top:{gap}px;"
                        f"height:{a.height}px}}</style>{tags}", encoding="utf-8")
        shoot(page, out, x, a.height + 2 * gap, 1, None)
    if not out.exists():
        C.fail("Chrome did not produce the sheet.")
    print(f"Sheet → {a.out}")


if __name__ == "__main__":
    main()

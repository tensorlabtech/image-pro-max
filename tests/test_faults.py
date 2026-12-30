#!/usr/bin/env python3
"""Faults that once reached users: a font that silently fell back to Arial, and shadows that turned with a rotated group."""
import json
import re
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent / "skills/image-pro-max"
sys.path.insert(0, str(ROOT / "scripts"))
sys.dont_write_bytecode = True
import render as R  # noqa: E402

FRAME, STYLE = (ROOT / "frame/frame.css").as_uri(), (ROOT / "styles/neo-brutalism/neo-brutalism.js").as_uri()
PAGE = """<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="%s">
<style>:root{--width:1080px;--height:1080px;--margin:65px;--ink:#111;--font-main:'%s'}</style></head>
<body><main class="frame" data-style="neo-brutalism">%s</main><script src="%s"></script></body></html>"""


def measured(tmp, font):
    page = PAGE % (FRAME, font, "<p>Sẵn sàng cho bước chuyển mình</p>", STYLE)
    f = tmp / "font.html"
    f.write_text(page, encoding="utf-8")
    return R.measure(page, f, 1080, 1080)["fallback"]


def shadow_offsets(tmp):
    box = '<rect x="-60" y="-30" width="120" height="60" fill="#fff" data-shadow="20"/>'
    art = "".join(f'<g transform="translate({200 + 200 * i} 400) {t}">{box}</g>' for i, t in
                  enumerate(["", "rotate(150)", "scale(2)", "scale(-1 1) rotate(40)"]))
    probe = """<script>document.fonts.ready.then(()=>setTimeout(()=>{const o=[];for(const h of document.querySelectorAll('[data-shadow]')){
const a=h.getBoundingClientRect(),b=h.previousElementSibling.getBoundingClientRect();o.push([Math.round(b.x-a.x),Math.round(b.y-a.y)]);}
document.documentElement.setAttribute('data-offsets',JSON.stringify(o));},0));</script></body>"""
    f, out = tmp / "shadow.html", tmp / "shadow-dom.html"
    f.write_text((PAGE % (FRAME, "Google Sans Flex", f'<svg class="nb-art" viewBox="0 0 1080 1080">{art}</svg>', STYLE))
                 .replace("</body>", probe), encoding="utf-8")
    R.shoot(f, out, 1080, 1080, 1, "dom")
    return json.loads(re.search(r'data-offsets="([^"]*)"', out.read_text(encoding="utf-8")).group(1))


with tempfile.TemporaryDirectory() as d:
    d = Path(d)
    assert measured(d, "Google Sans Flex") == [], "a font kept in the skill must load, with every Vietnamese letter"
    lost = measured(d, "No Such Font Anywhere")
    assert lost and lost[0]["all"], f"a font that did not load must be reported, got {lost}"
    offsets = shadow_offsets(d)
    assert offsets == [[20, 20]] * 4, f"shadows must fall down and to the right, got {offsets}"
print("PASS")

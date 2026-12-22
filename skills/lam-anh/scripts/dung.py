#!/usr/bin/env python3
"""Dựng một file HTML thành PNG (và PDF nếu cần) theo thương hiệu, bằng Chrome headless.

Trước khi dựng: đọc thuong-hieu.json, chèn màu và font thành biến CSS; thay {{KHUNG_CSS}}, {{PHONG_CACH}},
{{LOGO_NGANG}}, {{BIEU_TUONG}} (và bản trắng) bằng đường dẫn thật.

Ví dụ: dung.py anh/2026-12-21-cong-no/anh.html --kho fb-doc
       dung.py anh.html --kho poster --pdf
"""
import argparse
import html as H
import json
import re
import shlex
import subprocess
from pathlib import Path

import chung


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("html")
    ap.add_argument("--kho", required=True, choices=chung.KHO)
    ap.add_argument("--ti-le", type=float, help="nhân kích thước khi xuất PNG (mặc định theo khổ)")
    ap.add_argument("--ra", help="file PNG ra (mặc định cạnh file HTML, cùng tên)")
    ap.add_argument("--pdf", action="store_true", help="xuất thêm PDF cùng khổ (in ấn)")
    ap.add_argument("--thuong-hieu", help="thư mục chứa thuong-hieu.json (mặc định: xem chung.tim_thuong_hieu)")
    a = ap.parse_args()

    src = Path(a.html).resolve()
    rong, cao, ti_le_md, _ = chung.KHO[a.kho]
    ti_le = a.ti_le or ti_le_md
    th = chung.doc_thuong_hieu(chung.tim_thuong_hieu(a.thuong_hieu))
    mau = th["_mau"]
    le = round(min(rong, cao) * 0.06)

    page = src.read_text(encoding="utf-8")
    page = page.replace("{{KHUNG_CSS}}", (chung.KHUNG / "khung.css").as_uri())
    page = page.replace("{{KHUNG_JS}}", (chung.KHUNG / "khung.js").as_uri())
    page = page.replace("{{KHUNG}}", chung.KHUNG.as_uri())
    page = page.replace("{{PHONG_CACH}}", chung.PHONG_CACH.as_uri())  # vd {{PHONG_CACH}}/swiss/swiss.css
    # Bản trắng (cho nền tối): dựng từ file gốc khi dùng, theo logo.ban_trang trong thuong-hieu.json.
    for khoa, goc in (("LOGO_NGANG_TRANG", "LOGO_NGANG"), ("BIEU_TUONG_TRANG", "BIEU_TUONG")):
        if "{{" + khoa + "}}" in page:
            f = chung.file_logo(th, goc)
            if not f:
                chung.loi("Không thấy file logo thật của thương hiệu. Dừng và báo; không tự vẽ lại logo.")
            trang = src.with_name("_" + khoa.lower() + ".svg")
            trang.write_text(chung.logo_trang(f.read_text(encoding="utf-8"), th), encoding="utf-8")
            page = page.replace("{{" + khoa + "}}", trang.as_uri())
    page = re.sub(r"\{\{ICON:([a-z0-9-]+)\}\}", lambda m: chung.svg_icon(m.group(1)), page)
    for khoa in chung.LOGO:
        if "{{" + khoa + "}}" in page:
            f = chung.file_logo(th, khoa)
            if not f:
                chung.loi(f"Không thấy file logo thật ({chung.LOGO[khoa]}) của thương hiệu. Dừng và báo; không tự vẽ lại logo.")
            page = page.replace("{{" + khoa + "}}", f.as_uri())
    con = re.findall(r"\{\{[A-Z_]+\}\}", page)
    if con:
        chung.loi("Còn chỗ chưa thay trong HTML: " + ", ".join(sorted(set(con))))

    font = th.get("font") or {}
    token = (":root{" + "".join(f"--{t}:{mau[t]};" for t in chung.MAU)
             + (f"--font-chinh:'{font['chinh']}';" if font.get("chinh") else "")
             + f"--rong:{rong}px;--cao:{cao}px;--le:{le}px;}}"
             + f"@page{{size:{rong}px {cao}px;margin:0}}")
    # đặt token sau mọi <link>/<style> của trang để chắc chắn được dùng
    them = f'<link rel="stylesheet" href="{font["css"]}">\n' if font.get("css") else ""
    page = page.replace("</head>", f"{them}<style id=\"token-thuong-hieu\">{token}</style>\n</head>", 1)
    tam = src.with_name("_dung-" + src.name)
    tam.write_text(page, encoding="utf-8")

    png = Path(a.ra).resolve() if a.ra else src.with_suffix(".png")
    ra = [(png, None)]
    if a.pdf:
        ra.append((png.with_suffix(".pdf"), "pdf"))
    for out, kieu in ra:
        if out.exists():
            out.unlink()
        chup(tam, out, rong, cao, ti_le, kieu)
        if not out.exists():
            chung.loi(f"Chrome không tạo được {out.name}")
    do = do_luong(page, tam, rong, cao)
    (png.with_suffix(".dung.json")).write_text(json.dumps({
        "html": str(src), "kho": a.kho, "rong": rong, "cao": cao, "ti_le": ti_le, "le": le,
        "mau": mau, "thuong_hieu": th["_thu_muc"], "do": do}, ensure_ascii=False, indent=2), encoding="utf-8")
    tam.unlink()
    print(f"Ảnh → {png} ({int(rong * ti_le)}×{int(cao * ti_le)})" + (f", PDF → {png.with_suffix('.pdf')}" if a.pdf else ""))
    print("Tiếp: kiem.py", png)


DO_JS = """<script>document.fonts.ready.then(()=>{const W=__RONG__,H=__CAO__;let min=1e9,minChu='',tran=[],chu=[],chat=[],damLon=[];
for(const el of document.body.querySelectorAll('*')){const t=[...el.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join('').trim();
if(!t)continue;const cs=getComputedStyle(el);if(cs.visibility==='hidden'||cs.display==='none'||+cs.opacity===0)continue;
const f=parseFloat(cs.fontSize);if(f<min){min=f;minChu=t.slice(0,40);}
const r=el.getBoundingClientRect();if(!el.closest('.tran')&&(r.left<-1||r.top<-1||r.right>W+1||r.bottom>H+1))tran.push(t.slice(0,40));
chu.push(t);
if(f>=80&&+cs.fontWeight>=700)damLon.push(t.slice(0,30)+' ('+Math.round(f)+'px, '+cs.fontWeight+')');
if(/[ẤẦẨẪẬẮẰẲẴẶẾỀỂỄỆỐỒỔỖỘỚỜỞỠỢỨỪỬỮỰÃẼĨÕŨỸ]/.test(t.toUpperCase()===t?t:'')||(/[ẤẦẨẪẬẮẰẲẴẶẾỀỂỄỆỐỒỔỖỘỚỜỞỠỢỨỪỬỮỰ]/.test(t.toUpperCase())&&cs.textTransform==='uppercase')){const lh=parseFloat(cs.lineHeight)/f;if(lh&&lh<1.03&&r.height>f*1.6)chat.push(t.slice(0,30)+' ('+lh.toFixed(2)+')');}}
let icon=0;for(const ic of document.querySelectorAll('svg.icon'))icon=Math.max(icon,ic.getBoundingClientRect().height);
const kq={icon_lon_nhat:Math.round(icon),co_chu_nho_nhat:min,chu_nho_nhat:minChu,so_chu:chu.join(' ').split(/\\s+/).filter(Boolean).length,tran:tran.slice(0,5),dau_chat:chat.slice(0,5),dam_lon:damLon.slice(0,5)};
const sw=document.querySelector('[data-style]');if(sw){const cs=getComputedStyle(sw),r0=sw.getBoundingClientRect(),pl=parseFloat(cs.paddingLeft),g=parseFloat(cs.columnGap)||0;
const tr=cs.gridTemplateColumns.split(' ').map(parseFloat);let x=r0.left+pl,dau=[],cuoi=[];for(const w of tr){dau.push(x);cuoi.push(x+w);x+=w+g;}
const co=new Set(),dam=new Set(),giua=[],lech=[];
for(const el of sw.querySelectorAll('*')){if(el.closest("svg"))continue;const t=[...el.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join('').trim();if(!t)continue;let o=el;while(o.parentElement&&o.parentElement!==sw)o=o.parentElement;
const c=getComputedStyle(el);co.add(Math.round(parseFloat(c.fontSize)));dam.add(c.fontWeight);if(el.closest('.tran,.xoay'))continue;
if(c.textAlign==='center'||c.textAlign==='justify')giua.push(t.slice(0,30));
if(c.display!=='inline'){const r=o.getBoundingClientRect();if(!dau.some(v=>Math.abs(v-r.left)<=2)&&!cuoi.some(v=>Math.abs(v-r.right)<=2))lech.push(t.slice(0,30)+' (x='+Math.round(r.left)+')');}}
if(sw.dataset.veKiem)kq.ve=JSON.parse(sw.dataset.veKiem);
kq.style={ten:sw.dataset.style,chinh:sw.dataset.chinh||'chu',co_chu:[...co].sort((a,b)=>a-b),do_dam:[...dam],can_giua:giua.slice(0,5),lech_luoi:lech.slice(0,5),so_cot:tr.length};}
document.documentElement.setAttribute('data-do',JSON.stringify(kq));});</script>"""


def do_luong(page, tam, rong, cao):
    """Lượt hai: mở trang trong Chrome, đo cỡ chữ nhỏ nhất, số chữ, chữ tràn khung."""
    import tempfile
    trang = tam.with_name("_do-" + tam.name)
    # Đo chữ tràn theo khổ ảnh, không theo innerWidth/innerHeight: Chrome bản mới chạy --headless=new
    # có khung nhìn thấp hơn --window-size, đo theo khung nhìn sẽ báo nhầm chữ sát đáy là tràn.
    js = DO_JS.replace("__RONG__", str(rong)).replace("__CAO__", str(cao))
    trang.write_text(page.replace("</body>", js + "</body>", 1), encoding="utf-8")
    out = Path(tempfile.mkdtemp()) / "dom.html"
    try:
        chup(trang, out, rong, cao, 1, "dom")
        m = re.search(r"data-do=\"([^\"]*)\"", out.read_text(encoding="utf-8")) if out.exists() else None
        return json.loads(H.unescape(m.group(1))) if m else None
    finally:
        trang.unlink()


def chup(trang, out, rong, cao, ti_le, kieu):
    # CHROME_SHOT: lệnh thay thế khi máy không chạy được Chrome CLI, ví dụ "node shot.mjs {url} {out} {w} {h} {s}"
    import os
    mau_lenh = os.environ.get("CHROME_SHOT")
    if mau_lenh:
        lenh = mau_lenh.format(url=trang.as_uri(), out=out, w=rong, h=cao, s=ti_le)
        subprocess.run(shlex.split(lenh), capture_output=True, timeout=180)
        return
    chrome = chung.tim_chrome()
    if not chrome:
        chung.loi("Không thấy Google Chrome. Cài Chrome hoặc đặt biến CHROME tới file chạy của Chrome.")
    co = ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files",
          f"--window-size={rong},{cao}", "--virtual-time-budget=8000", "--run-all-compositor-stages-before-draw"]
    co += shlex.split(os.environ.get("CHROME_FLAGS", ""))   # cờ thêm, ví dụ --no-sandbox khi chạy bằng root
    if kieu == "dom":
        r = subprocess.run([chrome, *co, "--dump-dom", trang.as_uri()], capture_output=True, text=True, timeout=180)
        out.write_text(r.stdout, encoding="utf-8")
        return
    if kieu == "pdf":
        co += ["--no-pdf-header-footer", f"--print-to-pdf={out}"]
    else:
        co += [f"--force-device-scale-factor={ti_le}", f"--screenshot={out}"]
    subprocess.run([chrome, *co, trang.as_uri()], capture_output=True, timeout=180)


if __name__ == "__main__":
    main()

#!/usr/bin/env bash
# Dựng lại ví dụ của cả 21 style bằng thương hiệu mẫu rồi chạy máy kiểm.
# Thoát mã 1 nếu một ví dụ không dựng được hoặc máy kiểm báo TRƯỢT. Ảnh ra ở ket-qua/.
set -u
GOC="$(cd "$(dirname "$0")/.." && pwd)"
SK="$GOC/skills/lam-anh"
RA="$GOC/ket-qua"
mkdir -p "$RA"
loi=0
while read -r style ten kho; do
  [ -z "$style" ] && continue
  thu="$RA/$style"; mkdir -p "$thu"
  cp "$SK/phong-cach/$style/vi-du/$ten.html" "$thu/anh.html"
  if ! (cd "$thu" && python3 "$SK/scripts/dung.py" anh.html --kho "$kho" > dung.log 2>&1); then
    echo "LỖI DỰNG  $style"; sed 's/^/    /' "$thu/dung.log"; loi=1; continue
  fi
  if python3 "$SK/scripts/kiem.py" "$thu/anh.png" > "$thu/kiem.txt"; then
    echo "ĐẠT       $style ($(grep -c 'CẢNH BÁO' "$thu/kiem.txt") cảnh báo)"
  else
    echo "TRƯỢT     $style"; grep 'TRƯỢT' "$thu/kiem.txt" | sed 's/^/    /'; loi=1
  fi
done < "$GOC/tests/vi-du.txt"
exit $loi

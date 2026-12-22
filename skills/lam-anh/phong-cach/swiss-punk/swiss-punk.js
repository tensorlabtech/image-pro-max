/* Style swiss-punk: CSS và bộ vẽ trong một file. Nhúng bằng <script src="{{PHONG_CACH}}/swiss-punk/swiss-punk.js"></script>. */
(function () {
  const s = document.createElement('style');
  s.textContent = `
/* Style Swiss-punk (kiến thức: phong-cach/swiss-punk/luat.md). Lưới Thuỵ Sĩ bị bẻ: chữ xếp bậc thang, giãn chữ rất rộng,
   thanh đặc dày mỏng, khối chữ khổng lồ bị cắt mép, chữ dọc nhỏ, các lớp chữ chồng nhau. Dùng:
   <main class="khung" data-style="swiss-punk" style="--c-vua:…; --c-nho:…">; nạp {{PHONG_CACH}}/swiss-punk/swiss-punk.js nếu dùng [data-bac]. */
[data-style="swiss-punk"] {
  --m: calc(min(var(--rong), var(--cao)) / 16);
  --nen-sp: var(--sun);
  background: var(--nen-sp);
  color: var(--ink);
  padding: var(--m);
  position: relative;
  overflow: hidden;
}
[data-style="swiss-punk"] > * { position: absolute; }
.sp-chu { font-size: var(--c-vua); font-weight: 700; line-height: 0.98; letter-spacing: -0.03em; white-space: nowrap; }
.sp-to { font-weight: 800; line-height: 0.8; letter-spacing: -0.05em; white-space: nowrap; }
.sp-gian { font-size: var(--c-nho); font-weight: 600; letter-spacing: 0.42em; text-transform: uppercase; white-space: nowrap; }
.sp-nho { font-size: var(--c-nho); font-weight: 450; line-height: 1.3; }
.sp-doc { font-size: var(--c-nho); font-weight: 600; letter-spacing: 0.2em; text-transform: uppercase; white-space: nowrap; transform: rotate(-90deg); transform-origin: left top; }
.sp-thanh { background: var(--ink); }
.sp-bac > * { display: block; width: max-content; }
.sp-logo { height: 42px; display: block; }
.sp-o-logo { background: #fff; padding: 14px 22px; }
.sp-o-logo img { height: 38px; display: block; }
`;
  const l = [...document.querySelectorAll('link[rel=stylesheet]')].pop();
  if (l) l.after(s); else document.head.prepend(s);
})();

// Swiss-punk: [data-bac="n"] dịch dòng con thứ i sang phải i*n điểm ảnh (xếp bậc thang); data-bac-doc="1" thì lùi ngược lại.
document.querySelectorAll('[data-bac]').forEach(el => {
  const b = +el.dataset.bac, nguoc = el.dataset.bacDoc === '1';
  [...el.children].forEach((c, i) => { c.style.marginLeft = (nguoc ? (el.children.length - 1 - i) : i) * b + 'px'; });
});

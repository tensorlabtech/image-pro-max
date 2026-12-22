/* Style pixel: CSS và bộ vẽ trong một file. Nhúng bằng <script src="{{PHONG_CACH}}/pixel/pixel.js"></script>. */
(function () {
  const s = document.createElement('style');
  s.textContent = `
/* Style Pixel (kiến thức: phong-cach/pixel/luat.md). Hình dựng bằng ô vuông trên lưới, chuyển sáng tối bằng tram điểm
   (dither) chỉ với màu đặc, hình bitmap phóng to. Dùng: <main class="khung" data-style="pixel" style="--c-vua:…; --c-nho:…">,
   <svg class="px-ve" viewBox="0 0 W H" shape-rendering="crispEdges">, nạp {{PHONG_CACH}}/pixel/pixel.js rồi gọi Pixel.*. */
[data-style="pixel"] {
  --m: calc(min(var(--rong), var(--cao)) / 14);
  --nen-px: var(--blue);
  background: var(--nen-px);
  color: #fff;
  padding: var(--m);
  position: relative;
  overflow: hidden;
}
.px-ve { position: absolute; display: block; }
.px-tieu { position: relative; font-size: var(--c-vua); font-weight: 600; line-height: 1.04; letter-spacing: -0.02em; }
.px-nho { position: relative; font-size: var(--c-nho); font-weight: 450; line-height: 1.3; }
.px-logo { position: relative; height: 44px; display: block; }
`;
  const l = [...document.querySelectorAll('link[rel=stylesheet]')].pop();
  if (l) l.after(s); else document.head.prepend(s);
})();

/* Bộ vẽ Pixel. Mọi hình là ô vuông cạnh o (đơn vị viewBox), thẳng hàng lưới, màu đặc.
   Pixel.tram(svg, o)  tô cả vùng bằng tram điểm Bayer 4×4: o.o (cạnh ô), o.sang(x,y) độ "đậm" 0..1 tại ô,
                       o.mau (màu ô bật). Đậm 0 không bật ô nào, đậm 1 bật hết, giữa thì theo ngưỡng Bayer.
   Pixel.anh(svg, o)   vẽ hình bitmap từ mảng chuỗi o.hinh (mỗi ký tự một ô), o.x, o.y (góc trên trái), o.o (cạnh ô),
                       o.bang: { 'b': 'var(--blue)', ... } (ký tự không có trong bảng thì để trống). */
window.Pixel = (function () {
  const NS = 'http://www.w3.org/2000/svg';
  const B = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
  const o_vuong = (g, x, y, s, mau) => { const r = document.createElementNS(NS, 'rect');
    r.setAttribute('x', x); r.setAttribute('y', y); r.setAttribute('width', s); r.setAttribute('height', s); r.setAttribute('fill', mau); g.appendChild(r); };
  const tram = (svg, o) => {
    const v = svg.viewBox.baseVal, s = o.o || 12, g = document.createElementNS(NS, 'g'); svg.appendChild(g);
    for (let j = 0; j * s < v.height; j++) for (let i = 0; i * s < v.width; i++) {
      const x = v.x + i * s, y = v.y + j * s, d = o.sang(x + s / 2, y + s / 2);
      if (d > (B[j % 4][i % 4] + .5) / 16) o_vuong(g, x, y, s, typeof o.mau === 'function' ? o.mau(x, y) : (o.mau || '#fff'));
    }
  };
  const anh = (svg, o) => {
    const g = document.createElementNS(NS, 'g'); svg.appendChild(g); const s = o.o || 20;
    o.hinh.forEach((dong, j) => [...dong].forEach((c, i) => { if (o.bang[c]) o_vuong(g, o.x + i * s, o.y + j * s, s, o.bang[c]); }));
  };
  return { tram, anh };
})();

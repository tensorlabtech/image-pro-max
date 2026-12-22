/* Style giay-lop: CSS và bộ vẽ trong một file. Nhúng bằng <script src="{{PHONG_CACH}}/giay-lop/giay-lop.js"></script>. */
(function () {
  const s = document.createElement('style');
  s.textContent = `
/* Style Giấy nhiều lớp (kiến thức: phong-cach/giay-lop/luat.md). Các tấm giấy cắt hình cong xếp chồng, mỗi lớp một sắc độ,
   mỗi lớp đổ một vệt bóng đặc lên lớp dưới nên có chiều sâu. Dùng: <main class="khung" data-style="giay-lop" style="…">,
   <svg class="gl2-ve" viewBox="0 0 W H">, nạp {{PHONG_CACH}}/giay-lop/giay-lop.js rồi gọi Giay.*. */
[data-style="giay-lop"] {
  --m: calc(min(var(--rong), var(--cao)) / 14);
  /* thang sắc độ xanh, sáng sang tối */
  --x1: color-mix(in srgb, var(--blue) 18%, #fff);
  --x2: color-mix(in srgb, var(--blue) 38%, #fff);
  --x3: color-mix(in srgb, var(--blue) 62%, #fff);
  --x4: var(--blue);
  --x5: color-mix(in srgb, var(--blue) 62%, var(--navy));
  --x6: color-mix(in srgb, var(--blue) 30%, var(--navy));
  --x7: var(--navy);
  --nen-g: var(--x1);
  background: var(--nen-g);
  color: var(--ink);
  padding: var(--m);
  position: relative;
  overflow: hidden;
}
.gl2-ve { position: absolute; display: block; left: 0; top: 0; width: 100%; height: 100%; }
.gl2-tieu { position: relative; font-size: var(--c-vua); font-weight: 600; line-height: 1.06; letter-spacing: -0.02em; }
.gl2-nho { position: relative; font-size: var(--c-nho); font-weight: 450; line-height: 1.3; }
.gl2-logo { position: relative; height: 44px; display: block; }
.gl2-o-logo { position: relative; background: #fff; padding: 14px 22px; border-radius: 999px; display: inline-block; }
.gl2-o-logo img { height: 40px; display: block; }
`;
  const l = [...document.querySelectorAll('link[rel=stylesheet]')].pop();
  if (l) l.after(s); else document.head.prepend(s);
})();

// Giấy nhiều lớp. Mỗi lớp là một path; vẽ từ lớp xa đến lớp gần, lớp gần đổ bóng đặc lên lớp xa.
// Giay.chong(svg, [{d, mau, bong}], {dx, dy})  vẽ các lớp theo thứ tự; bong: màu vệt bóng (mặc định lớp tối hơn kế tiếp
//                                             trong danh sách hoặc var(--x7)); dx, dy: độ lệch bóng.
// Giay.song({x0, x1, y, bien, chu_ky, pha, day})  path một dải đồi/sóng: mép trên lượn, kéo xuống đáy `day`.
// Giay.khung(x, y, w, h, r, lo)  path hình chữ nhật bo góc có lỗ ở giữa (lo: [x, y, w, h, r]) để làm khung cửa xếp lớp.
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  function chong(svg, lop, o = {}) {
    const dx = o.dx ?? 6, dy = o.dy ?? 10, g = document.createElementNS(NS, 'g');
    lop.forEach(l => {
      if (l.bong !== false) {
        const b = document.createElementNS(NS, 'path');
        b.setAttribute('d', l.d); b.setAttribute('fill', l.bong || 'var(--x7)'); b.setAttribute('fill-rule', 'evenodd');
        b.setAttribute('transform', `translate(${l.dx ?? dx} ${l.dy ?? dy})`); g.appendChild(b);
      }
      const p = document.createElementNS(NS, 'path');
      p.setAttribute('d', l.d); p.setAttribute('fill', l.mau); p.setAttribute('fill-rule', 'evenodd'); g.appendChild(p);
    });
    svg.appendChild(g); return g;
  }
  function song({ x0 = -20, x1 = 1100, y, bien = 30, chu_ky = 400, pha = 0, day = 2000, buoc = 10, them }) {
    let d = `M${x0} ${day} L${x0} ${y}`;
    for (let x = x0; x <= x1; x += buoc) {
      const t = (x / chu_ky) * Math.PI * 2 + pha;
      const v = y - bien * (Math.sin(t) * 0.7 + Math.sin(t * 2.3 + 1.1) * 0.3) - (them ? them(x) : 0);
      d += ` L${x.toFixed(1)} ${v.toFixed(1)}`;
    }
    return d + ` L${x1} ${day} Z`;
  }
  const ht = (x, y, w, h, r) => `M${x + r} ${y} H${x + w - r} A${r} ${r} 0 0 1 ${x + w} ${y + r} V${y + h - r} A${r} ${r} 0 0 1 ${x + w - r} ${y + h} H${x + r} A${r} ${r} 0 0 1 ${x} ${y + h - r} V${y + r} A${r} ${r} 0 0 1 ${x + r} ${y} Z`;
  function khung(x, y, w, h, r, lo) { return ht(x, y, w, h, r) + (lo ? ' ' + ht(...lo) : ''); }
  window.Giay = { chong, song, khung, ht };
})();

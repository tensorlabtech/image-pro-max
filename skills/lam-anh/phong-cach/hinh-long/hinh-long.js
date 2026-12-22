/* Style hinh-long: CSS và bộ vẽ trong một file. Nhúng bằng <script src="{{PHONG_CACH}}/hinh-long/hinh-long.js"></script>. */
(function () {
  const s = document.createElement('style');
  s.textContent = `
/* Style Hình lỏng (kiến thức: phong-cach/hinh-long/luat.md). Hình như chất lỏng: các giọt hút vào nhau, kéo thành cầu,
   thắt lại rồi tách ra; mép mềm, màu đặc. Dùng: <main class="khung" data-style="hinh-long" style="…">,
   <canvas class="hl-ve" data-rong="W" data-cao="H"> và nạp {{PHONG_CACH}}/hinh-long/hinh-long.js rồi gọi Long.ve(…). */
[data-style="hinh-long"] {
  --m: calc(min(var(--rong), var(--cao)) / 14);
  --nen-hl: #fff;
  background: var(--nen-hl);
  color: var(--ink);
  padding: var(--m);
  position: relative;
  overflow: hidden;
}
.hl-ve { position: absolute; display: block; left: 0; top: 0; width: 100%; height: 100%; }
.hl-tieu { position: relative; font-size: var(--c-vua); font-weight: 600; line-height: 1.06; letter-spacing: -0.02em; }
.hl-nho { position: relative; font-size: var(--c-nho); font-weight: 450; line-height: 1.3; }
.hl-logo { position: relative; height: 44px; display: block; }
`;
  const l = [...document.querySelectorAll('link[rel=stylesheet]')].pop();
  if (l) l.after(s); else document.head.prepend(s);
})();

// Hình lỏng: vẽ "metaball" lên canvas. Mỗi phần tử góp một trường lực (r/d)²; chỗ tổng trường vượt ngưỡng là chất lỏng.
// Long.ve(canvas, lop) với lop = [{mau, giot: [...], nguong}], vẽ lần lượt (lớp sau đè lớp trước).
//   giot: {x, y, r} là giọt tròn; {x, y, x2, y2, r} là thanh (trường đo theo khoảng cách tới đoạn thẳng).
//   nguong mặc định 1: nhỏ hơn thì các giọt dễ hút vào nhau, lớn hơn thì gọn lại.
// Màu là tên biến CSS (var(--blue)) hay mã màu; mép làm mịn một điểm ảnh.
(function () {
  function mau(s, el) {
    const t = document.createElement('i'); t.style.color = s; el.appendChild(t);
    const c = getComputedStyle(t).color.match(/[\d.]+/g).map(Number); t.remove(); return c;
  }
  function truong(g, x, y) {
    let d2;
    if (g.x2 === undefined) d2 = (x - g.x) ** 2 + (y - g.y) ** 2;
    else {
      const vx = g.x2 - g.x, vy = g.y2 - g.y, t = Math.max(0, Math.min(1, ((x - g.x) * vx + (y - g.y) * vy) / (vx * vx + vy * vy)));
      d2 = (x - g.x - t * vx) ** 2 + (y - g.y - t * vy) ** 2;
    }
    return g.r * g.r / Math.max(d2, 1e-6);
  }
  function ve(cv, lop) {
    const W = +cv.dataset.rong, H = +cv.dataset.cao, s = 2;
    cv.width = W * s; cv.height = H * s;
    const ctx = cv.getContext('2d'), img = ctx.createImageData(W * s, H * s), d = img.data;
    lop.forEach(l => {
      const [R, G, B] = mau(l.mau, cv.parentNode), ng = l.nguong || 1;
      for (let j = 0; j < H * s; j++) for (let i = 0; i < W * s; i++) {
        const x = i / s, y = j / s, h = 1 / s;
        let f = 0; for (const g of l.giot) f += truong(g, x, y);
        if (f < ng * 0.6) continue;
        if (f > ng * 3) { const k = (j * W * s + i) * 4; d[k] = R; d[k + 1] = G; d[k + 2] = B; d[k + 3] = 255; continue; }
        // làm mịn mép đúng một điểm ảnh: chia độ lệch khỏi ngưỡng cho độ dốc của trường
        let fx = 0, fy = 0; for (const g of l.giot) { fx += truong(g, x + h, y); fy += truong(g, x, y + h); }
        const doc = Math.hypot(fx - f, fy - f) || 1e-6;
        const a = Math.max(0, Math.min(1, (f - ng) / doc + 0.5));
        if (a <= 0) continue;
        const k = (j * W * s + i) * 4, cu = d[k + 3] / 255;
        if (cu === 0) { d[k] = R; d[k + 1] = G; d[k + 2] = B; d[k + 3] = 255 * a; continue; }
        const ra = a + cu * (1 - a);
        d[k] = (R * a + d[k] * cu * (1 - a)) / ra; d[k + 1] = (G * a + d[k + 1] * cu * (1 - a)) / ra; d[k + 2] = (B * a + d[k + 2] * cu * (1 - a)) / ra;
        d[k + 3] = 255 * ra;
      }
    });
    ctx.putImageData(img, 0, 0);
  }
  window.Long = { ve };
})();

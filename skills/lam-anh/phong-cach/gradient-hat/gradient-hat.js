/* Style gradient-hat: CSS và bộ vẽ trong một file. Nhúng bằng <script src="{{PHONG_CACH}}/gradient-hat/gradient-hat.js"></script>. */
(function () {
  const s = document.createElement('style');
  s.textContent = `
/* Style Gradient hạt (kiến thức: phong-cach/gradient-hat/luat.md). Mảng màu chuyển mềm pha từ màu thương hiệu,
   phủ hạt nhiễu, hình khối trừu tượng tròn mềm. Gradient là chất chính của style.
   Dùng: <main class="khung" data-style="gradient-hat" style="--c-vua:…; --c-nho:…">, cuối trang thêm
   <script src="{{PHONG_CACH}}/gradient-hat/gradient-hat.js"></script> để phủ hạt. */
[data-style="gradient-hat"] {
  --m: calc(min(var(--rong), var(--cao)) / 13);
  background: var(--blue);
  color: #fff;
  padding: var(--m);
  position: relative;
  overflow: hidden;
}
/* Khối mềm: đặt position, kích thước và background (radial-gradient pha từ --blue, --sun, --navy, --cream) trong ảnh */
.gh-khoi { position: absolute; border-radius: 50%; }
.gh-tieu { position: relative; font-size: var(--c-vua); font-weight: 480; line-height: 1.04; letter-spacing: -0.025em; }
.gh-nho { position: relative; font-size: var(--c-nho); font-weight: 420; line-height: 1.3; }
.gh-logo { position: relative; height: 46px; display: block; }
`;
  const l = [...document.querySelectorAll('link[rel=stylesheet]')].pop();
  if (l) l.after(s); else document.head.prepend(s);
})();

/* Phủ hạt nhiễu lên cả ảnh: một lớp SVG nhiễu fractal đơn sắc, hoà kiểu overlay, nên chỗ sáng sáng thêm, chỗ tối tối thêm
   như ảnh in hay phim. data-hat="0.5" trên main đổi độ đậm của hạt (mặc định 0.8; hạt phải thấy rõ khi xem cỡ điện thoại). */
document.fonts.ready.then(function () {
  const main = document.querySelector('[data-style="gradient-hat"]');
  if (!main) return;
  const NS = 'http://www.w3.org/2000/svg', W = main.clientWidth, H = main.clientHeight, k = Math.min(W, H) / 1080;
  const el = (t, a, c) => { const e = document.createElementNS(NS, t); for (const x in a) e.setAttribute(x, a[x]); if (c) c.appendChild(e); return e; };
  const svg = el('svg', { width: W, height: H, style: 'position:absolute;left:0;top:0;pointer-events:none;mix-blend-mode:overlay' }, main);
  const f = el('filter', { id: 'gh-hat', x: 0, y: 0, width: '100%', height: '100%', 'color-interpolation-filters': 'sRGB' }, el('defs', {}, svg));
  el('feTurbulence', { type: 'fractalNoise', baseFrequency: 0.38 / k, numOctaves: 2, seed: +(main.dataset.hatGiong || 3), stitchTiles: 'stitch' }, f);
  el('feColorMatrix', { type: 'saturate', values: 0 }, f);
  // Tăng tương phản của nhiễu để hạt ra hẳn đốm sáng tối, còn thấy khi ảnh bị thu nhỏ trên điện thoại
  const ct = el('feComponentTransfer', {}, f);
  for (const c of ['feFuncR', 'feFuncG', 'feFuncB']) el(c, { type: 'linear', slope: 3.2, intercept: -1.1 }, ct);
  el('rect', { width: W, height: H, filter: 'url(#gh-hat)', opacity: +(main.dataset.hat || .8) }, svg);
});

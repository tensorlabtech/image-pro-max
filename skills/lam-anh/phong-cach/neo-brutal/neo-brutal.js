/* Style neo-brutal: CSS và bộ vẽ trong một file. Nhúng bằng <script src="{{PHONG_CACH}}/neo-brutal/neo-brutal.js"></script>. */
(function () {
  const s = document.createElement('style');
  s.textContent = `
/* Style Neo-brutalism (kiến thức: phong-cach/neo-brutal/luat.md). Viền mực dày, bóng đặc lệch không mờ, màu phẳng tươi,
   chữ to khối, hình hơi xoay như dán tay. Bóng đặc lệch là chất chính của style.
   Dùng: <main class="khung" data-style="neo-brutal" style="--c-vua:…; --c-nho:…">, hình trong <svg class="nb-ve">,
   cuối trang thêm <script src="{{PHONG_CACH}}/neo-brutal/neo-brutal.js"></script>. */
[data-style="neo-brutal"] {
  --m: calc(min(var(--rong), var(--cao)) / 14);
  --vien: 7px;
  --lech: 14px;
  --nen-nb: var(--sun);
  background: var(--nen-nb);
  color: var(--ink);
  padding: var(--m);
  position: relative;
  overflow: hidden;
}
.nb-ve { position: absolute; left: 0; top: 0; width: 100%; height: 100%; overflow: visible; }
/* Chữ khối: rộng, đậm, dòng sát */
.nb-khoi { font-stretch: 112%; font-weight: 760; line-height: 1.05; letter-spacing: -0.02em; text-transform: uppercase; }
.nb-nho { font-size: var(--c-nho); font-weight: 520; line-height: 1.3; }
/* Nhãn: chữ trong khung viền dày có bóng đặc */
.nb-nhan { position: absolute; display: inline-block; background: #fff; border: var(--vien) solid var(--ink); box-shadow: var(--lech) var(--lech) 0 var(--ink); padding: .18em .4em .12em; }
.nb-nhan.xanh { background: var(--blue); color: #fff; }
.nb-nhan.vang { background: var(--sun); }
.nb-nhan.kem { background: var(--cream); }
.nb-logo { position: absolute; background: #fff; border: var(--vien) solid var(--ink); box-shadow: var(--lech) var(--lech) 0 var(--ink); padding: 18px 26px; }
.nb-logo img { height: 46px; display: block; }
`;
  const l = [...document.querySelectorAll('link[rel=stylesheet]')].pop();
  if (l) l.after(s); else document.head.prepend(s);
})();

/* Bộ bóng đặc cho hình SVG trong style Neo-brutalism. Mọi hình có data-bong trong <svg class="nb-ve"> được thêm một
   bản sao màu mực lệch xuống phải (data-bong="14" là độ lệch, mặc định 14) nằm ngay sau nó, và được viền mực dày
   (data-vien đổi độ dày, mặc định 7). Hình không có data-bong giữ nguyên. */
document.fonts.ready.then(function () {
  for (const h of document.querySelectorAll('svg.nb-ve [data-bong]')) {
    const d = +(h.dataset.bong || 14), v = +(h.dataset.vien || 7);
    const b = h.cloneNode(true); b.removeAttribute('data-bong');
    b.setAttribute('fill', 'var(--ink)'); b.setAttribute('stroke', 'var(--ink)'); b.setAttribute('stroke-width', v);
    const t = h.getAttribute('transform') || '';
    b.setAttribute('transform', `translate(${d} ${d}) ${t}`);
    h.parentNode.insertBefore(b, h);
    h.setAttribute('stroke', 'var(--ink)'); h.setAttribute('stroke-width', v); h.setAttribute('stroke-linejoin', 'round');
  }
});

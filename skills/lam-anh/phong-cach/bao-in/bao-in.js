/* Style bao-in: CSS và bộ vẽ trong một file. Nhúng bằng <script src="{{PHONG_CACH}}/bao-in/bao-in.js"></script>. */
(function () {
  const s = document.createElement('style');
  s.textContent = `
/* Style Báo in (kiến thức: phong-cach/bao-in/luat.md). Giấy báo xám ngả vàng, mực đen, dải tên báo xanh,
   tít chữ không chân nén đậm, ảnh tram thô, cột chữ dày có kẻ cột, nếp gấp giấy.
   Dùng: <main class="khung" data-style="bao-in" style="--c-vua:…; --c-nho:…">, cuối trang thêm
   <script src="{{PHONG_CACH}}/bao-in/bao-in.js"></script> để có hạt giấy, nếp gấp và ảnh tram. */
@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..700;1,9..144,300..700&display=block');

[data-style="bao-in"] {
  --m: calc(min(var(--rong), var(--cao)) / 16);
  /* Giấy báo: kem ngả vàng một chút rồi xám đi, pha từ màu thương hiệu */
  --giay: color-mix(in srgb, color-mix(in srgb, var(--cream) 84%, var(--sun) 16%) 92%, var(--ink) 8%);
  --muc: var(--ink);
  background: var(--giay);
  color: var(--muc);
  padding: var(--m);
  position: relative;
  overflow: hidden;
}
/* Tít: chữ không chân nén, đậm, dòng sát */
.bi-tit { font-size: var(--c-vua); font-stretch: 62%; font-weight: 700; line-height: .98; letter-spacing: -0.01em; }
/* Dải tên báo: nền xanh, chữ trắng nén */
.bi-dai { background: var(--blue); color: #fff; display: flex; align-items: center; justify-content: space-between; }
.bi-ten { font-stretch: 58%; font-weight: 800; letter-spacing: -0.01em; line-height: .9; }
/* Dòng ngày */
.bi-dong-ngay { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid var(--muc); padding: 8px 0; }
.bi-sapo { font-family: 'Fraunces', serif; font-variation-settings: 'opsz' 24; font-weight: 500; line-height: 1.22; }
.bi-nhan { font-size: var(--c-nho); font-stretch: 80%; font-weight: 700; letter-spacing: .04em; text-transform: uppercase; }
.bi-nho { font-size: var(--c-nho); font-weight: 400; line-height: 1.3; }
/* Cột chữ: chữ có chân, căn trái (căn đều cột hẹp tiếng Việt sinh dòng sông), kẻ giữa cột */
.bi-cot { font-family: 'Fraunces', serif; font-variation-settings: 'opsz' 12; font-size: var(--c-nho); line-height: 1.28; text-align: left; column-gap: 28px; column-rule: 1px solid var(--muc); }
.bi-cot p { margin: 0; }
.bi-cot p + p { text-indent: 1em; }
.bi-ke { border: 0; border-top: 1px solid var(--muc); margin: 0; }
.bi-ke.dam { border-top-width: 5px; }
/* Ô trắng (ô quảng cáo, ô logo): logo đặt trên nền trắng */
.bi-o-trang { background: #fff; border: 2px solid var(--muc); }
/* Ảnh tram: <svg class="bi-tram" viewBox=… data-o="16" [data-goc="45"]><g class="nguon">hình có data-dam="0..1" [data-mau="blue"]</g></svg> */
.bi-tram { display: block; width: 100%; height: auto; }
`;
  const l = [...document.querySelectorAll('link[rel=stylesheet]')].pop();
  if (l) l.after(s); else document.head.prepend(s);
})();

/* Bộ in cho style Báo in.
   ẢNH TRAM: <svg class="bi-tram" viewBox="…" data-o="16" [data-goc="45"]> với <g class="nguon"> chứa hình
     (rect, circle, path…) có data-dam="0..1" (độ đậm) và tuỳ chọn data-mau="blue". bao-in.js thay các hình bằng
     lưới chấm tròn: chỗ đậm chấm to, chỗ nhạt chấm nhỏ, như ảnh in trên giấy báo. Hình sau đè hình trước.
     data-o: khoảng cách chấm theo đơn vị viewBox (càng lớn càng thô).
   GIẤY: tự thêm hạt mực li ti và một nếp gấp ngang (bỏ nếp gấp: data-gap="khong" trên main). */
document.fonts.ready.then(function () {
  const NS = 'http://www.w3.org/2000/svg';
  const main = document.querySelector('[data-style="bao-in"]');
  if (!main) return;
  const el = (tag, at, cha) => { const e = document.createElementNS(NS, tag); for (const a in at) e.setAttribute(a, at[a]); if (cha) cha.appendChild(e); return e; };
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  for (const svg of main.querySelectorAll('svg.bi-tram')) {
    const nguon = svg.querySelector('.nguon'); if (!nguon) continue;
    const hinh = [...nguon.querySelectorAll('[data-dam]')];
    const vb = svg.viewBox.baseVal, o = +(svg.dataset.o || 16), goc = (+(svg.dataset.goc || 45)) * Math.PI / 180;
    const c = Math.cos(goc), s = Math.sin(goc), cx = vb.x + vb.width / 2, cy = vb.y + vb.height / 2, R = Math.hypot(vb.width, vb.height) / 2;
    const g = el('g', {}, svg), p = svg.createSVGPoint();
    for (let i = -R; i <= R; i += o) for (let j = -R; j <= R; j += o) {
      const x = cx + i * c - j * s, y = cy + i * s + j * c;
      if (x < vb.x || y < vb.y || x > vb.x + vb.width || y > vb.y + vb.height) continue;
      let dam = 0, mau = 'ink'; p.x = x; p.y = y;
      for (const h of hinh) if (h.isPointInFill(p)) { dam = +h.dataset.dam; mau = h.dataset.mau || 'ink'; }
      if (dam <= 0) continue;
      const r = Math.min(o * .5 * Math.sqrt(dam) * 1.18 * (0.88 + rnd() * .24), o * .62);
      el('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: r.toFixed(2), fill: `var(--${mau})` }, g);
    }
    nguon.remove();
  }

  // Hạt giấy và nếp gấp, phủ trên cả trang
  const W = main.clientWidth, H = main.clientHeight, k = Math.min(W, H) / 1080;
  const phu = el('svg', { width: W, height: H, style: 'position:absolute;left:0;top:0;pointer-events:none;mix-blend-mode:multiply' }, main);
  const f = el('filter', { id: 'bi-hat', x: 0, y: 0, width: '100%', height: '100%' }, el('defs', {}, phu));
  el('feTurbulence', { type: 'fractalNoise', baseFrequency: 0.75 / k, numOctaves: 2, seed: 4, result: 'n' }, f);
  el('feColorMatrix', { in: 'n', type: 'matrix', values: '0 0 0 0 0.07  0 0 0 0 0.07  0 0 0 0 0.09  0 0 0 -2.6 1.45' }, f);
  el('rect', { width: W, height: H, filter: 'url(#bi-hat)', opacity: .5 }, phu);
  if (main.dataset.gap !== 'khong') {
    const y = Math.round(H * (+(main.dataset.gapY || .5)));
    el('rect', { x: 0, y: y - 1, width: W, height: 2, fill: 'var(--ink)', opacity: .1 }, phu);
    el('rect', { x: 0, y: y + 1, width: W, height: 6 * k, fill: 'var(--ink)', opacity: .035 }, phu);
  }
});

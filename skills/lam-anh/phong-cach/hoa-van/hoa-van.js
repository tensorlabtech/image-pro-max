/* Style hoa-van: CSS và bộ vẽ trong một file. Nhúng bằng <script src="{{PHONG_CACH}}/hoa-van/hoa-van.js"></script>. */
(function () {
  const s = document.createElement('style');
  s.textContent = `
/* Style Hoa văn code (kiến thức: phong-cach/hoa-van/luat.md). Hình chính là hoa văn do code sinh: dòng chảy
   (flow field), lưới chấm, đường. Một quy tắc và một hạt giống ngẫu nhiên; ẩn dụ nằm ở chỗ quy tắc bị bẻ.
   Dùng: <main class="khung" data-style="hoa-van" style="--c-nho:…">, <svg class="hv-ve" viewBox="0 0 W H"></svg>,
   nạp <script src="{{PHONG_CACH}}/hoa-van/hoa-van.js"></script> rồi gọi HoaVan.* trong script của ảnh. */
[data-style="hoa-van"] {
  --m: calc(min(var(--rong), var(--cao)) / 14);
  --nen-hv: var(--cream);
  background: var(--nen-hv);
  color: var(--ink);
  padding: var(--m);
  position: relative;
  overflow: hidden;
}
.hv-ve { position: absolute; left: 0; top: 0; width: 100%; height: 100%; display: block; }
.hv-tren { position: relative; }
.hv-tieu { font-size: var(--c-vua); font-weight: 500; line-height: 1.06; letter-spacing: -0.02em; }
.hv-nho { font-size: var(--c-nho); font-weight: 450; line-height: 1.3; }
/* Khối chữ: gắn class hv-chu rồi truyền HoaVan.vung(svg, '.hv-chu') vào o.tranh để hoa văn chừa chỗ */
.hv-chu { display: inline-block; }
.hv-logo { height: 44px; display: block; }
`;
  const l = [...document.querySelectorAll('link[rel=stylesheet]')].pop();
  if (l) l.after(s); else document.head.prepend(s);
})();

/* Bộ sinh hoa văn. Mọi hàm nhận svg (phần tử <svg class="hv-ve"> có viewBox) và một bảng tuỳ chọn.
   HoaVan.hat(so)            đặt hạt giống: cùng hạt ra cùng hình, đổi hạt ra hình khác.
   HoaVan.nhieu(x, y)        nhiễu mượt (value noise) trong khoảng -1..1, dùng để làm trường góc.
   HoaVan.dong(svg, o)       dòng chảy: o.goc(x,y) trả góc (radian) tại điểm; o.buoc, o.so_buoc (độ dài nét),
                             o.cach (khoảng cách tối thiểu giữa các nét), o.diem: 'luoi'|'ngau' và o.so_diem,
                             o.net (độ dày), o.mau(x,y) trả màu nét (chuỗi CSS), o.dau(x,y) false thì bỏ điểm đó,
                             o.vung(x,y) false thì nét dừng (giữ nét trong một vùng), o.tranh: vùng chữ để né.
   HoaVan.cham(svg, o)       lưới chấm: o.cach (bước lưới), o.r(x,y) bán kính (0 thì bỏ), o.lech(x,y) trả [dx,dy],
                             o.mau(x,y). Trả số chấm đã vẽ. */
window.HoaVan = (function () {
  const NS = 'http://www.w3.org/2000/svg';
  let s = 1;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  let P = [];
  const hat = (so) => { s = (so * 7919) % 2147483646 + 1; P = Array.from({ length: 512 }, () => rnd() * 2 - 1); };
  hat(1);
  const h = (i, j) => P[((i * 73856093) ^ (j * 19349663)) & 511];
  const tron = (t) => t * t * (3 - 2 * t);
  const nhieu = (x, y) => {
    const i = Math.floor(x), j = Math.floor(y), fx = tron(x - i), fy = tron(y - j);
    const a = h(i, j), b = h(i + 1, j), c = h(i, j + 1), d = h(i + 1, j + 1);
    return (a + (b - a) * fx) * (1 - fy) + (c + (d - c) * fx) * fy;
  };
  const vb = (svg) => svg.viewBox.baseVal;
  // Khung chữ: [x, y, rộng, cao, lề]. Mép vùng né không thẳng: lề dao động theo nhiễu nên khoảng trống có hình tự nhiên,
  // không thành ô chữ nhật như ô lót.
  const vung = (svg, sel, le = 30) => { const v = vb(svg), r0 = svg.getBoundingClientRect(), k = v.width / r0.width, kq = [];
    const them = (r) => { if (r.width && r.height) kq.push([v.x + (r.left - r0.left) * k, v.y + (r.top - r0.top) * k, r.width * k, r.height * k, le]); };
    for (const e of document.querySelectorAll(sel)) {
      // Đo từng chữ cái (và từng ảnh, như logo) thay vì cả khối: vùng né ôm sát hình chữ, không thành ô chữ nhật
      const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT); let n, co = false;
      while ((n = w.nextNode())) for (let i = 0; i < n.length; i++) {
        if (!n.data[i].trim()) continue; const rg = document.createRange(); rg.setStart(n, i); rg.setEnd(n, i + 1); them(rg.getBoundingClientRect()); co = true; }
      for (const im of e.querySelectorAll('img, svg')) { them(im.getBoundingClientRect()); co = true; }
      if (!co) them(e.getBoundingClientRect());
    }
    return kq; };
  const xa = (t, x, y) => { let m = Infinity; if (!t) return m;
    for (const [a, b, w, hh, le] of t) { const dx = Math.max(a - x, 0, x - a - w), dy = Math.max(b - y, 0, y - b - hh);
      m = Math.min(m, Math.hypot(dx, dy) - le * (0.3 + 1.5 * (nhieu(x / 70 + 3, y / 70) + 1) / 2)); }
    return m; };
  const trong = (t, x, y) => xa(t, x, y) < 0;
  const dong = (svg, o) => {
    const v = vb(svg), cach = o.cach || 8, buoc = o.buoc || 4, n = o.so_buoc || 80, o_luoi = cach / 1.5;
    const luoi = new Map(), k = (x, y) => Math.floor(x / o_luoi) + ',' + Math.floor(y / o_luoi);
    const gan = (x, y) => { const cx = Math.floor(x / o_luoi), cy = Math.floor(y / o_luoi);
      for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) { const l = luoi.get((cx + i) + ',' + (cy + j)); if (l) for (const p of l) if ((p[0] - x) ** 2 + (p[1] - y) ** 2 < cach * cach) return true; } return false; };
    const ghi = (pts) => { for (const p of pts) { const kk = k(p[0], p[1]); if (!luoi.has(kk)) luoi.set(kk, []); luoi.get(kk).push(p); } };
    const diem = [];
    if (o.diem === 'luoi') { const b = o.buoc_diem || cach * 2; for (let y = v.y; y < v.y + v.height; y += b) for (let x = v.x; x < v.x + v.width; x += b) diem.push([x + rnd() * b * .5, y + rnd() * b * .5]); }
    else for (let i = 0; i < (o.so_diem || 1500); i++) diem.push([v.x + rnd() * v.width, v.y + rnd() * v.height]);
    const g = document.createElementNS(NS, 'g'); svg.appendChild(g);
    for (const [x0, y0] of diem) {
      if (o.dau && !o.dau(x0, y0)) continue;
      if (trong(o.tranh, x0, y0)) continue;
      if (o.vung && !o.vung(x0, y0)) continue;
      if (gan(x0, y0)) continue;
      const pts = [[x0, y0]]; let x = x0, y = y0;
      for (let i = 0; i < n; i++) {
        const a = o.goc(x, y); x += Math.cos(a) * buoc; y += Math.sin(a) * buoc;
        if (x < v.x - 20 || y < v.y - 20 || x > v.x + v.width + 20 || y > v.y + v.height + 20) break;
        if (gan(x, y) || trong(o.tranh, x, y) || (o.vung && !o.vung(x, y))) break;
        pts.push([x, y]);
      }
      if (pts.length < (o.ngan_nhat || 4)) continue;
      ghi(pts);
      const p = document.createElementNS(NS, 'path');
      p.setAttribute('d', 'M' + pts.map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L'));
      p.setAttribute('fill', 'none'); p.setAttribute('stroke', o.mau ? o.mau(x0, y0) : 'var(--ink)');
      p.setAttribute('stroke-width', o.net || 2); p.setAttribute('stroke-linecap', 'round'); p.setAttribute('stroke-linejoin', 'round');
      g.appendChild(p);
    }
  };
  const cham = (svg, o) => {
    const v = vb(svg), b = o.cach || 24, g = document.createElementNS(NS, 'g'); svg.appendChild(g); let dem = 0;
    for (let y = v.y + b / 2; y < v.y + v.height; y += b) for (let x = v.x + b / 2; x < v.x + v.width; x += b) {
      let r = o.r ? o.r(x, y) : b / 4;
      const [dx, dy] = o.lech ? o.lech(x, y) : [0, 0];
      const d = xa(o.tranh, x + dx, y + dy); if (d < 0) continue;
      if (d < b * 1.6) r *= d / (b * 1.6);   // chấm nhỏ dần khi tới gần chữ
      if (r <= 0.4) continue;
      const c = document.createElementNS(NS, 'circle');
      c.setAttribute('cx', (x + dx).toFixed(1)); c.setAttribute('cy', (y + dy).toFixed(1)); c.setAttribute('r', r.toFixed(2));
      c.setAttribute('fill', o.mau ? o.mau(x, y) : 'var(--ink)'); g.appendChild(c); dem++;
    }
    return dem;
  };
  return { hat, nhieu, dong, cham, vung, rnd: () => rnd() };
})();

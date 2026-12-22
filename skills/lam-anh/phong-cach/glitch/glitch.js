/* Style glitch: CSS và bộ vẽ trong một file. Nhúng bằng <script src="{{PHONG_CACH}}/glitch/glitch.js"></script>. */
(function () {
  const s = document.createElement('style');
  s.textContent = `
/* Style Glitch (kiến thức: phong-cach/glitch/luat.md). Hình lỗi tín hiệu có chủ ý: cắt lát lệch ngang, tách kênh màu,
   vệt kéo dài, vạch quét. Dùng: <main class="khung" data-style="glitch" style="--c-vua:…; --c-nho:…">,
   <svg class="gl-ve" viewBox="0 0 W H">, vẽ hình vào <g>, nạp {{PHONG_CACH}}/glitch/glitch.js rồi gọi Glitch.*. */
[data-style="glitch"] {
  --m: calc(min(var(--rong), var(--cao)) / 14);
  --nen-gl: var(--navy);
  background: var(--nen-gl);
  color: #fff;
  padding: var(--m);
  position: relative;
  overflow: hidden;
}
.gl-ve { position: absolute; display: block; }
.gl-tieu { position: relative; font-size: var(--c-vua); font-weight: 600; line-height: 1.06; letter-spacing: -0.02em; }
.gl-nho { position: relative; font-size: var(--c-nho); font-weight: 450; line-height: 1.3; }
.gl-logo { position: relative; height: 44px; display: block; }
`;
  const l = [...document.querySelectorAll('link[rel=stylesheet]')].pop();
  if (l) l.after(s); else document.head.prepend(s);
})();

// Glitch: các phép làm hỏng có chủ ý trên một nhóm SVG đã vẽ sẵn. Mọi phép dùng màu đặc, không trong suốt.
// Glitch.tach(g, [{mau, dx, dy}, …])   chèn bản sao đổ một màu, lệch đi, nằm sau g (tách kênh).
// Glitch.cat(g, {lat, lech, hat, chi})  cắt g thành các dải ngang, dải được chọn trượt ngang ±lech (hat: hạt ngẫu nhiên;
//                                        chi: [y0,y1] chỉ cắt trong khoảng này; lat: số dải).
// Glitch.keo(svg, g, {so, dai, cao, mau, huong, hat})  vệt kéo từ mép hình ra ngoài, như pixel sorting.
// Glitch.quet(svg, {cach, day, mau, tu, den})           vạch quét ngang mảnh.
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  function ngauNhien(hat) { let a = hat >>> 0 || 1; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function to(el, mau) {
    el.querySelectorAll('*').forEach(c => {
      for (const k of ['fill', 'stroke']) { const v = c.getAttribute(k); if (v && v !== 'none') c.setAttribute(k, mau); }
      if (c.style) { if (c.style.fill && c.style.fill !== 'none') c.style.fill = mau; if (c.style.stroke && c.style.stroke !== 'none') c.style.stroke = mau; }
    });
  }
  function tach(g, lop) {
    const nhom = document.createElementNS(NS, 'g'); g.parentNode.insertBefore(nhom, g);
    lop.forEach(l => {
      const b = g.cloneNode(true); b.removeAttribute('id'); to(b, l.mau);
      b.setAttribute('transform', `translate(${l.dx || 0} ${l.dy || 0}) ${g.getAttribute('transform') || ''}`);
      nhom.appendChild(b);
    });
    nhom.appendChild(g); return nhom;
  }
  let dem = 0;
  function cat(g, o) {
    const svg = g.ownerSVGElement, vb = svg.viewBox.baseVal, r = ngauNhien(o.hat || 7);
    const [y0, y1] = o.chi || [vb.y, vb.y + vb.height];
    let defs = svg.querySelector('defs'); if (!defs) { defs = document.createElementNS(NS, 'defs'); svg.prepend(defs); }
    const lat = o.lat || 14, cuts = [y0];
    for (let i = 1; i < lat; i++) cuts.push(Math.round(y0 + (y1 - y0) * (i / lat + (r() - 0.5) * 0.7 / lat)));
    cuts.push(y1); cuts.sort((a, b) => a - b);
    const ngoai = document.createElementNS(NS, 'g'); g.parentNode.insertBefore(ngoai, g);
    const vung = [[vb.y, y0], ...cuts.slice(0, -1).map((c, i) => [c, cuts[i + 1]]), [y1, vb.y + vb.height]];
    vung.forEach(([a, b], i) => {
      if (b - a < 0.5) return;
      const id = 'gl-cat-' + (dem++), cp = document.createElementNS(NS, 'clipPath'); cp.id = id;
      const re = document.createElementNS(NS, 'rect');
      Object.entries({ x: vb.x - 4000, y: a, width: vb.width + 8000, height: b - a }).forEach(([k, v]) => re.setAttribute(k, v));
      cp.appendChild(re); defs.appendChild(cp);
      const trong = i > 0 && i < vung.length - 1, dx = trong && r() < (o.ti_le ?? 0.6) ? Math.round((r() * 2 - 1) * o.lech) : 0;
      const w = document.createElementNS(NS, 'g'); w.setAttribute('clip-path', `url(#${id})`);
      const c = g.cloneNode(true); c.removeAttribute('id'); c.setAttribute('transform', `translate(${dx} 0) ${g.getAttribute('transform') || ''}`);
      w.appendChild(c); ngoai.appendChild(w);
    });
    g.remove(); return ngoai;
  }
  function trongHinh(g, x, y) {
    const p = g.ownerSVGElement.createSVGPoint(); p.x = x; p.y = y;
    return [...g.querySelectorAll('path,rect,circle,ellipse,polygon')].some(e => e.isPointInFill && e.isPointInFill(p));
  }
  function keo(svg, g, o) {
    const r = ngauNhien(o.hat || 3), bb = g.getBBox(), huong = o.huong || 1, nhom = document.createElementNS(NS, 'g');
    for (let k = 0; k < (o.so || 12); k++) {
      const y = bb.y + r() * bb.height, cao = (o.cao || 10) * (0.5 + r());
      let x = huong > 0 ? bb.x + bb.width : bb.x, buoc = huong > 0 ? -2 : 2, thay = false;
      for (let i = 0; i < bb.width / 2; i++, x += buoc) if (trongHinh(g, x, y + cao / 2)) { thay = true; break; }
      if (!thay) continue;
      const dai = (o.dai || 300) * (0.25 + r()), re = document.createElementNS(NS, 'rect');
      Object.entries({ x: huong > 0 ? x : x - dai, y, width: dai, height: cao, fill: Array.isArray(o.mau) ? o.mau[k % o.mau.length] : (o.mau || '#fff') }).forEach(([a, v]) => re.setAttribute(a, v));
      nhom.appendChild(re);
    }
    if (g.getAttribute('transform')) nhom.setAttribute('transform', g.getAttribute('transform'));
    g.parentNode.insertBefore(nhom, g); return nhom;
  }
  function quet(svg, o) {
    const vb = svg.viewBox.baseVal, nhom = document.createElementNS(NS, 'g');
    for (let y = o.tu ?? vb.y; y < (o.den ?? vb.y + vb.height); y += o.cach || 8) {
      const re = document.createElementNS(NS, 'rect');
      Object.entries({ x: vb.x, y, width: vb.width, height: o.day || 2, fill: o.mau || 'var(--ink)' }).forEach(([k, v]) => re.setAttribute(k, v));
      nhom.appendChild(re);
    }
    svg.appendChild(nhom); return nhom;
  }
  window.Glitch = { tach, cat, keo, quet };
})();

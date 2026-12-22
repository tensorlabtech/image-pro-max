/* Style isometric: CSS và bộ vẽ trong một file. Nhúng bằng <script src="{{PHONG_CACH}}/isometric/isometric.js"></script>. */
(function () {
  const s = document.createElement('style');
  s.textContent = `
/* Style Isometric 3D (kiến thức: phong-cach/isometric/luat.md). Khối dựng theo góc isometric 30°, mỗi mặt một sắc độ phẳng
   (trên sáng, trái vừa, phải tối), không bóng mờ. Dùng: <main class="khung" data-style="isometric" style="…">,
   <svg class="is3-ve" viewBox="0 0 W H">, nạp {{PHONG_CACH}}/isometric/isometric.js rồi gọi Iso.*. */
[data-style="isometric"] {
  --m: calc(min(var(--rong), var(--cao)) / 14);
  --nen-iso: var(--cream);
  background: var(--nen-iso);
  color: var(--ink);
  padding: var(--m);
  position: relative;
  overflow: hidden;
}
.is3-ve { position: absolute; display: block; left: 0; top: 0; width: 100%; height: 100%; }
.is3-tieu { position: relative; font-size: var(--c-vua); font-weight: 600; line-height: 1.06; letter-spacing: -0.02em; }
.is3-nho { position: relative; font-size: var(--c-nho); font-weight: 450; line-height: 1.3; }
.is3-o-logo { position: relative; background: #fff; padding: 14px 22px; border-radius: 999px; display: inline-block; }
.is3-o-logo img { height: 40px; display: block; }
`;
  const l = [...document.querySelectorAll('link[rel=stylesheet]')].pop();
  if (l) l.after(s); else document.head.prepend(s);
})();

// Isometric: toạ độ thế giới (x sang phải-xuống, y sang trái-xuống, z lên trên), một đơn vị = s điểm ảnh.
// const I = Iso.tao(svg, {ox, oy, s})   gốc toạ độ trên màn hình và cỡ một ô.
// I.khoi({x, y, z, w, d, h, mau, k})   hộp chữ nhật (k: ép thứ tự vẽ, ví dụ -1e5 cho tấm sàn); mau là màu gốc, ba mặt tự lấy sắc độ (trên sáng, trái gốc, phải tối);
//                                       hoặc mau: {tren, trai, phai}. Gọi I.ve() sau cùng: các khối được xếp xa trước gần sau.
// I.nen({x, y, w, d, mau, z})          mặt phẳng nằm (ô sàn).
// I.duong([[x,y,z], …], {mau, net})    đường nối trên sàn (lối đi, dòng chảy).
// I.diem(x, y, z)                      trả toạ độ màn hình để đặt chữ hay ghim.
(function () {
  const C = Math.cos(Math.PI / 6), S = 0.5;
  function sac(m) {
    if (typeof m === 'object') return m;
    // Sun pha với Navy ra màu nâu đục: mặt tối của khối vàng chỉ pha rất ít
    if (m === 'var(--sun)') return { tren: 'color-mix(in srgb, var(--sun) 45%, #fff)', trai: m, phai: 'color-mix(in srgb, var(--sun) 84%, var(--navy))' };
    return { tren: `color-mix(in srgb, ${m} 62%, #fff)`, trai: m, phai: `color-mix(in srgb, ${m} 70%, var(--navy))` };
  }
  function tao(svg, o) {
    const { ox, oy, s } = o, ds = [];
    const P = (x, y, z) => [ox + (x - y) * C * s, oy + (x + y) * S * s - z * s];
    const poly = (pts, fill) => `<path d="M${pts.map(p => P(...p).map(n => n.toFixed(1)).join(' ')).join(' L')} Z" fill="${fill}"/>`;
    return {
      diem: P,
      nen({ x, y, w, d, mau, z = 0 }) { ds.push({ k: x + y - 1e4 + z, html: poly([[x, y, z], [x + w, y, z], [x + w, y + d, z], [x, y + d, z]], mau) }); },
      khoi({ x, y, z = 0, w, d, h, mau, k }) {
        const m = sac(mau);
        const html = poly([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]], m.tren)
          + poly([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]], m.trai)
          + poly([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]], m.phai);
        ds.push({ k: k ?? (x + y + w / 2 + d / 2 + z * 0.01), html });
      },
      duong(pts, { mau = 'var(--blue)', net = 6, z = 0 } = {}) {
        ds.push({ k: -5e3, html: `<polyline points="${pts.map(([x, y, zz]) => P(x, y, zz ?? z).join(',')).join(' ')}" fill="none" stroke="${mau}" stroke-width="${net}" stroke-linecap="round" stroke-linejoin="round"/>` });
      },
      ve() { ds.sort((a, b) => a.k - b.k); svg.insertAdjacentHTML('beforeend', ds.map(d => d.html).join('')); }
    };
  }
  window.Iso = { tao, sac };
})();

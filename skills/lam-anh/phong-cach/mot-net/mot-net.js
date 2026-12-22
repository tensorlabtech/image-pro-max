/* Style mot-net: CSS và bộ vẽ trong một file. Nhúng bằng <script src="{{PHONG_CACH}}/mot-net/mot-net.js"></script>. */
(function () {
  const s = document.createElement('style');
  s.textContent = `
/* Style Một nét (kiến thức: phong-cach/mot-net/luat.md). Hình vẽ bằng một nét liền không nhấc bút, đặt trên vài mảng màu
   phẳng lệch khỏi nét, nhiều khoảng trống. Dùng: <main class="khung" data-style="mot-net" style="…">,
   <svg class="mn-ve" viewBox="0 0 W H">, nạp {{PHONG_CACH}}/mot-net/mot-net.js rồi gọi MotNet.ve(svg, diem, …). */
[data-style="mot-net"] {
  --m: calc(min(var(--rong), var(--cao)) / 14);
  --nen-mn: var(--cream);
  background: var(--nen-mn);
  color: var(--ink);
  padding: var(--m);
  position: relative;
  overflow: hidden;
}
.mn-ve { position: absolute; display: block; left: 0; top: 0; width: 100%; height: 100%; }
.mn-tieu { position: relative; font-size: var(--c-vua); font-weight: 500; line-height: 1.08; letter-spacing: -0.02em; }
.mn-nho { position: relative; font-size: var(--c-nho); font-weight: 400; line-height: 1.3; }
.mn-logo { position: relative; height: 44px; display: block; }
.mn-o-logo { position: relative; background: #fff; padding: 14px 22px; border-radius: 999px; display: inline-block; }
.mn-o-logo img { height: 40px; display: block; }
`;
  const l = [...document.querySelectorAll('link[rel=stylesheet]')].pop();
  if (l) l.after(s); else document.head.prepend(s);
})();

// Một nét: biến một dãy điểm thành một đường cong liền (Catmull-Rom sang Bézier), nét tròn đầu.
// MotNet.ve(svg, diem, {net, mau, cang, lac, hat})
//   diem: [[x, y], …]; một điểm ghi [x, y, 'g'] là góc gấp (đường đi qua mà không uốn tròn).
//   net: độ dày nét (mặc định 7); cang: độ căng 0..1 (mặc định 0.5, càng nhỏ càng mềm);
//   lac: độ run tay, dịch mỗi điểm ngẫu nhiên tối đa chừng ấy điểm ảnh (mặc định 0).
// MotNet.vong(x, y, r, chieu)  trả về vài điểm tạo một vòng xoắn nhỏ quanh (x, y), chèn vào giữa dãy để nét có nút thắt.
(function () {
  function ngauNhien(hat) { let a = hat >>> 0 || 1; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function duong(p, cang) {
    const k = (1 - cang) / 6 * 2;
    let d = `M${p[0][0]} ${p[0][1]}`;
    for (let i = 0; i < p.length - 1; i++) {
      const p0 = p[i - 1] || p[i], p1 = p[i], p2 = p[i + 1], p3 = p[i + 2] || p2;
      const g1 = p1[2] === 'g', g2 = p2[2] === 'g';
      const c1 = g1 ? p1 : [p1[0] + (p2[0] - p0[0]) * k, p1[1] + (p2[1] - p0[1]) * k];
      const c2 = g2 ? p2 : [p2[0] - (p3[0] - p1[0]) * k, p2[1] - (p3[1] - p1[1]) * k];
      d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
    }
    return d;
  }
  function ve(svg, diem, o = {}) {
    const r = ngauNhien(o.hat || 9), lac = o.lac || 0;
    const p = diem.map(([x, y, g]) => [x + (r() * 2 - 1) * lac, y + (r() * 2 - 1) * lac, g]);
    const e = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    e.setAttribute('d', duong(p, o.cang ?? 0.5));
    Object.entries({ fill: 'none', stroke: o.mau || 'var(--ink)', 'stroke-width': o.net || 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }).forEach(([k, v]) => e.setAttribute(k, v));
    svg.appendChild(e); return e;
  }
  function vong(x, y, r, chieu = 1) {
    const a = [];
    for (let i = 0; i <= 6; i++) { const t = -Math.PI / 2 + chieu * i / 6 * Math.PI * 2; a.push([x + r * Math.cos(t), y + r + r * Math.sin(t)]); }
    return a;
  }
  window.MotNet = { ve, vong };
})();

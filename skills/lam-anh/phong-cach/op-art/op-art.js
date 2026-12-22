/* Style op-art: CSS và bộ vẽ trong một file. Nhúng bằng <script src="{{PHONG_CACH}}/op-art/op-art.js"></script>. */
(function () {
  const s = document.createElement('style');
  s.textContent = `
/* Style Op-art (kiến thức: phong-cach/op-art/luat.md). Sọc và vòng tương phản cao, bề rộng và vị trí sọc biến thiên theo
   một hàm nên mặt phẳng như phồng, lõm, rung. Dùng: <main class="khung" data-style="op-art" style="--c-vua:…; --c-nho:…">,
   <svg class="op-ve" viewBox="0 0 W H"> rồi gọi OpArt.* trong script của ảnh (nạp {{PHONG_CACH}}/op-art/op-art.js). */
[data-style="op-art"] {
  --m: calc(min(var(--rong), var(--cao)) / 14);
  --nen-op: #fff;
  background: var(--nen-op);
  color: var(--ink);
  padding: var(--m);
  position: relative;
  overflow: hidden;
}
.op-ve { position: absolute; display: block; }
.op-tieu { position: relative; font-size: var(--c-vua); font-weight: 560; line-height: 1.02; letter-spacing: -0.03em; }
.op-nho { position: relative; font-size: var(--c-nho); font-weight: 450; line-height: 1.3; }
.op-logo { position: relative; height: 44px; display: block; }
`;
  const l = [...document.querySelectorAll('link[rel=stylesheet]')].pop();
  if (l) l.after(s); else document.head.prepend(s);
})();

/* Bộ vẽ Op-art. Mọi hàm vẽ vào một <svg> có viewBox, màu sọc là o.mau (chuỗi CSS), nền là màu nền của svg/khung.
   OpArt.soc(svg, o)  sọc song song. o.huong 'ngang' | 'doc'; o.chu_ky (khoảng cách hai sọc);
                      o.day(u, v) phần sọc trong một chu kỳ (0..1) tại toạ độ u dọc sọc, v ngang sọc;
                      o.lech(u, v) dời sọc theo chiều ngang sọc (đơn vị viewBox); o.buoc (độ mịn, mặc định 4).
   OpArt.vong(svg, o) vòng đồng tâm quanh (o.cx, o.cy). o.chu_ky; o.day(r, goc), o.lech(r, goc) như trên; o.r_max.
   OpArt.mo(t) bướu mềm: 1 ở tâm, 0 ở xa (dùng để làm chỗ phồng). */
window.OpArt = (function () {
  const NS = 'http://www.w3.org/2000/svg';
  const path = (svg, d, mau) => { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); p.setAttribute('fill', mau); svg.appendChild(p); };
  const mo = (t) => (t >= 1 ? 0 : (1 - t * t) * (1 - t * t));
  const soc = (svg, o) => {
    const v = svg.viewBox.baseVal, P = o.chu_ky || 24, b = o.buoc || 4, ngang = (o.huong || 'ngang') === 'ngang';
    const U0 = ngang ? v.x : v.y, U1 = ngang ? v.x + v.width : v.y + v.height, V0 = (ngang ? v.y : v.x) - 2 * P, V1 = (ngang ? v.y + v.height : v.x + v.width) + 2 * P;
    const day = o.day || (() => .5), lech = o.lech || (() => 0), xy = (u, w) => ngang ? `${u.toFixed(1)} ${w.toFixed(1)}` : `${w.toFixed(1)} ${u.toFixed(1)}`;
    let d = '';
    for (let k = V0; k < V1; k += P) {
      const tren = [], duoi = [];
      for (let u = U0 - b; u <= U1 + b; u += b) { const w0 = k + lech(u, k); tren.push(xy(u, w0)); duoi.push(xy(u, w0 + P * Math.max(0, Math.min(1, day(u, k))))); }
      d += 'M' + tren.join('L') + 'L' + duoi.reverse().join('L') + 'Z';
    }
    path(svg, d, o.mau || 'var(--blue)');
  };
  const vong = (svg, o) => {
    const P = o.chu_ky || 24, R = o.r_max || 1500, day = o.day || (() => .5), lech = o.lech || (() => 0), n = o.so_goc || 180;
    let d = '';
    for (let r = 0; r < R; r += P) {
      const ngoai = [], trong = [];
      for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2, r0 = Math.max(0, r + lech(r, a)), r1 = r0 + P * Math.max(0, Math.min(1, day(r, a)));
        trong.push(`${(o.cx + Math.cos(a) * r0).toFixed(1)} ${(o.cy + Math.sin(a) * r0).toFixed(1)}`); ngoai.push(`${(o.cx + Math.cos(a) * r1).toFixed(1)} ${(o.cy + Math.sin(a) * r1).toFixed(1)}`); }
      d += 'M' + ngoai.join('L') + 'Z M' + trong.reverse().join('L') + 'Z';
    }
    const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); p.setAttribute('fill', o.mau || 'var(--blue)'); p.setAttribute('fill-rule', 'evenodd'); svg.appendChild(p);
  };
  return { soc, vong, mo };
})();

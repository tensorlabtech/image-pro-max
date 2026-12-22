/* Style acid-y2k: CSS và bộ vẽ trong một file. Nhúng bằng <script src="{{PHONG_CACH}}/acid-y2k/acid-y2k.js"></script>. */
(function () {
  const s = document.createElement('style');
  s.textContent = `
@import url('https://fonts.googleapis.com/css2?family=Google+Sans+Code:wght@300..800&display=block');
/* Style Acid Y2K (kiến thức: phong-cach/acid-y2k/luat.md). Mặt crôm pha từ màu thương hiệu, lưới khung dây phối cảnh,
   khung HUD, ngôi sao bốn cánh, chữ rộng ngang. Dùng: <main class="khung" data-style="acid-y2k" style="…">,
   <svg class="ac-ve" viewBox="0 0 W H">, nạp {{PHONG_CACH}}/acid-y2k/acid-y2k.js rồi gọi Acid.*. */
[data-style="acid-y2k"] {
  --m: calc(min(var(--rong), var(--cao)) / 14);
  --nen-ac: var(--navy);
  background: var(--nen-ac);
  color: #fff;
  padding: var(--m);
  position: relative;
  overflow: hidden;
}
.ac-ve { position: absolute; display: block; left: 0; top: 0; width: 100%; height: 100%; }
.ac-tieu { position: relative; font-size: var(--c-vua); font-weight: 750; font-stretch: 140%; line-height: 1.04; letter-spacing: -0.01em; }
.ac-nho { position: relative; font-size: var(--c-nho); font-weight: 450; line-height: 1.3; }
.ac-ma { position: relative; font-family: 'Google Sans Code', monospace; font-size: var(--c-nho); font-weight: 500; letter-spacing: 0.04em; text-transform: uppercase; }
.ac-logo { position: relative; height: 44px; display: block; }
`;
  const l = [...document.querySelectorAll('link[rel=stylesheet]')].pop();
  if (l) l.after(s); else document.head.prepend(s);
})();

// Acid Y2K. Mọi hàm vẽ vào một <svg>.
// Acid.crom(svg, id, {goc, nen})   thêm gradient crôm (dải sáng tối xen kẽ từ Navy, Blue, trắng; nen: 'xanh' hay 'vang').
//                                   Dùng fill="url(#id)". Ánh crôm là dải sáng tối đổi gắt, không phải chuyển mềm.
// Acid.luoi(svg, {chan_troi, day, so_doc, so_ngang, mau, net})  mặt sàn khung dây phối cảnh, tụ về giữa chân trời.
// Acid.cau(svg, {cx, cy, r, kinh, vi, mau, net})                quả cầu khung dây (kinh tuyến, vĩ tuyến là ellip).
// Acid.sao(svg, {x, y, r, mau, eo})                            ngôi sao bốn cánh eo thắt.
// Acid.hud(svg, {x, y, w, h, mau, goc, net})                   khung HUD: bốn góc vuông, không nối cạnh.
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  const them = (svg, html) => { svg.insertAdjacentHTML('beforeend', html); return svg.lastElementChild; };
  function defs(svg) { let d = svg.querySelector('defs'); if (!d) { d = document.createElementNS(NS, 'defs'); svg.prepend(d); } return d; }
  function crom(svg, id, o = {}) {
    const vang = o.nen === 'vang';
    const dai = vang
      ? [['0', 'var(--navy)'], ['0.38', 'var(--sun)'], ['0.46', '#fff'], ['0.5', 'var(--sun)'], ['0.52', 'var(--navy)'], ['0.7', 'var(--sun)'], ['1', '#fff']]
      : [['0', '#fff'], ['0.36', 'var(--blue)'], ['0.48', 'var(--navy)'], ['0.5', '#fff'], ['0.56', 'var(--blue)'], ['0.8', '#fff'], ['1', 'var(--blue)']];
    const g = o.goc ?? 90, r = g * Math.PI / 180, x = Math.cos(r) / 2, y = Math.sin(r) / 2;
    defs(svg).insertAdjacentHTML('beforeend', `<linearGradient id="${id}" x1="${0.5 - x}" y1="${0.5 - y}" x2="${0.5 + x}" y2="${0.5 + y}">${dai.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`);
  }
  function luoi(svg, o) {
    const vb = svg.viewBox.baseVal, W = vb.width, ct = o.chan_troi, day = o.day ?? vb.height, mau = o.mau || 'var(--blue)', n = o.net || 2.5;
    let s = '';
    const sd = o.so_doc || 16;
    for (let i = -sd; i <= sd; i++) { const xd = W / 2 + i * (W / sd) * 1.6; s += `<line x1="${W / 2 + i * 6}" y1="${ct}" x2="${xd}" y2="${day}"/>`; }
    const sn = o.so_ngang || 10;
    for (let k = 1; k <= sn; k++) { const t = Math.pow(k / sn, 2.2), y = ct + (day - ct) * t; s += `<line x1="0" y1="${y}" x2="${W}" y2="${y}"/>`; }
    return them(svg, `<g stroke="${mau}" stroke-width="${n}" fill="none">${s}</g>`);
  }
  function cau(svg, o) {
    const { cx, cy, r } = o, mau = o.mau || '#fff', n = o.net || 2.5; let s = `<circle cx="${cx}" cy="${cy}" r="${r}"/>`;
    for (let i = 1; i < (o.kinh || 6); i++) { const rx = r * Math.abs(Math.cos(i * Math.PI / (o.kinh || 6))); s += `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${r}"/>`; }
    for (let j = 1; j < (o.vi || 6); j++) { const y = -r + 2 * r * j / (o.vi || 6), rx = Math.sqrt(r * r - y * y); s += `<ellipse cx="${cx}" cy="${cy + y}" rx="${rx}" ry="${rx * 0.18}"/>`; }
    return them(svg, `<g stroke="${mau}" stroke-width="${n}" fill="none">${s}</g>`);
  }
  function sao(svg, o) {
    const { x, y, r } = o, e = r * (o.eo ?? 0.16);
    return them(svg, `<path d="M${x} ${y - r} C${x + e} ${y - e} ${x + e} ${y - e} ${x + r} ${y} C${x + e} ${y + e} ${x + e} ${y + e} ${x} ${y + r} C${x - e} ${y + e} ${x - e} ${y + e} ${x - r} ${y} C${x - e} ${y - e} ${x - e} ${y - e} ${x} ${y - r} Z" fill="${o.mau || '#fff'}"/>`);
  }
  function hud(svg, o) {
    const { x, y, w, h } = o, g = o.goc || 30, mau = o.mau || '#fff', n = o.net || 3;
    const d = `M${x} ${y + g} V${y} H${x + g} M${x + w - g} ${y} H${x + w} V${y + g} M${x + w} ${y + h - g} V${y + h} H${x + w - g} M${x + g} ${y + h} H${x} V${y + h - g}`;
    return them(svg, `<path d="${d}" stroke="${mau}" stroke-width="${n}" fill="none"/>`);
  }
  window.Acid = { crom, luoi, cau, sao, hud };
})();

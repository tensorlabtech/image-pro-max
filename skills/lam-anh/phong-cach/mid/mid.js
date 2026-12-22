/* Style mid: CSS và bộ vẽ trong một file. Nhúng bằng <script src="{{PHONG_CACH}}/mid/mid.js"></script>. */
(function () {
  const s = document.createElement('style');
  s.textContent = `
/* Style Mid-century thân thiện (kiến thức: phong-cach/mid/luat.md). Hình cắt giấy mép hơi méo, nhân vật ghép từ
   hình đơn giản, nền màu ấm, chữ bo tròn. Dùng: <main class="khung" data-style="mid" style="--c-vua:…; --c-nho:…">,
   hình vẽ trong <svg class="mc-cat">, cuối trang thêm <script src="{{PHONG_CACH}}/mid/mid.js"></script>. */
[data-style="mid"] {
  --m: calc(min(var(--rong), var(--cao)) / 13);
  --nen-mc: var(--sun);
  background: var(--nen-mc);
  color: var(--ink);
  padding: var(--m);
  position: relative;
  overflow: hidden;
  font-variation-settings: 'ROND' 100;
}
.mc-tieu { font-size: var(--c-vua); font-weight: 560; line-height: 1.04; letter-spacing: -0.02em; font-variation-settings: 'ROND' 100; }
.mc-nho { font-size: var(--c-nho); font-weight: 450; line-height: 1.3; font-variation-settings: 'ROND' 100; }
.mc-cat { display: block; overflow: visible; }
/* Nhãn dán trắng bo tròn chứa logo (logo chỉ đặt trên nền trắng) */
.mc-nhan-dan { background: #fff; border-radius: 999px; display: flex; align-items: center; justify-content: center; padding: 26px 40px; }
.mc-nhan-dan img { height: 54px; width: auto; display: block; }
`;
  const l = [...document.querySelectorAll('link[rel=stylesheet]')].pop();
  if (l) l.after(s); else document.head.prepend(s);
})();

/* Bộ cắt giấy cho style Mid-century. Mọi hình trong <svg class="mc-cat"> có thuộc tính data-cat được vẽ lại mép
   hơi méo, như cắt bằng kéo: data-cat="2" là độ méo theo đơn vị viewBox (0 = giữ nguyên). Đổi data-hat trên main
   để ra một kiểu méo khác. Hình không có data-cat giữ nét đều (dùng cho chấm nhỏ, mắt).
   CHẤT LIỆU: thêm data-van="soc" (sọc chéo) hoặc data-van="cham" (chấm) để phủ hoa văn lên hình,
   data-van-mau="ink|cream|blue|sun|trang" đổi màu hoa văn (mặc định ink). */
document.fonts.ready.then(function () {
  const main = document.querySelector('[data-style="mid"]');
  if (!main) return;
  const NS = 'http://www.w3.org/2000/svg';
  let seed = +(main.dataset.hat || 3) * 7919 + 1;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (const el of main.querySelectorAll('svg.mc-cat [data-cat]')) {
    const amp = +el.dataset.cat; if (!amp || !el.getTotalLength) continue;
    const L = el.getTotalLength(), n = Math.max(28, Math.round(L / 7));
    const k1 = 2 + Math.floor(rnd() * 3), k2 = 5 + Math.floor(rnd() * 4), p1 = rnd() * 6.28, p2 = rnd() * 6.28;
    const d = [];
    for (let i = 0; i < n; i++) {
      const t = i / n * L, a = el.getPointAtLength(t), b = el.getPointAtLength(Math.min(t + 0.5, L));
      let nx = -(b.y - a.y), ny = b.x - a.x; const m = Math.hypot(nx, ny) || 1; nx /= m; ny /= m;
      const u = i / n * 6.2832, off = amp * (0.6 * Math.sin(u * k1 + p1) + 0.4 * Math.sin(u * k2 + p2) + (rnd() - .5) * .35);
      d.push(`${i ? 'L' : 'M'}${(a.x + nx * off).toFixed(1)} ${(a.y + ny * off).toFixed(1)}`);
    }
    const p = document.createElementNS(NS, 'path');
    for (const at of el.attributes) if (!['d', 'x', 'y', 'width', 'height', 'rx', 'ry', 'cx', 'cy', 'r', 'points', 'data-cat'].includes(at.name)) p.setAttribute(at.name, at.value);
    p.setAttribute('d', d.join('') + 'Z');
    el.replaceWith(p);
  }
  // Hoa văn sọc và chấm phủ lên hình, như giấy in sẵn hoa văn rồi cắt ra
  const MAU = { ink: 'var(--ink)', cream: 'var(--cream)', blue: 'var(--blue)', sun: 'var(--sun)', trang: '#fff' };
  for (const svg of main.querySelectorAll('svg.mc-cat')) {
    const van = svg.querySelectorAll('[data-van]'); if (!van.length) continue;
    const defs = svg.querySelector('defs') || svg.insertBefore(document.createElementNS(NS, 'defs'), svg.firstChild);
    for (const h of van) {
      const kieu = h.dataset.van, mau = h.dataset.vanMau || 'ink', id = `mc-${kieu}-${mau}`;
      if (!svg.querySelector('#' + id)) {
        const pt = document.createElementNS(NS, 'pattern');
        pt.setAttribute('id', id); pt.setAttribute('patternUnits', 'userSpaceOnUse');
        pt.setAttribute('width', 18); pt.setAttribute('height', 18);
        if (kieu === 'soc') pt.setAttribute('patternTransform', 'rotate(45)');
        pt.innerHTML = kieu === 'soc' ? `<rect width="6" height="18" fill="${MAU[mau]}"/>` : `<circle cx="9" cy="9" r="3.2" fill="${MAU[mau]}"/>`;
        defs.appendChild(pt);
      }
      const c = h.cloneNode(); c.removeAttribute('data-van'); c.setAttribute('fill', `url(#${id})`); c.removeAttribute('stroke');
      h.after(c);
    }
  }
});

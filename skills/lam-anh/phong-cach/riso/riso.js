/* Style riso: CSS và bộ vẽ trong một file. Nhúng bằng <script src="{{PHONG_CACH}}/riso/riso.js"></script>. */
(function () {
  const s = document.createElement('style');
  s.textContent = `
/* Style Risograph (kiến thức: phong-cach/riso/luat.md). Giấy kem, hai mực Blue và Sun in chồng, có hạt, lệch nhẹ.
   Dùng: <main class="khung" data-style="riso" style="--c-vua:…px; --c-nho:…px"> và nạp riso.js ở cuối body. */
[data-style="riso"] {
  --m: calc(min(var(--rong), var(--cao)) / 12);
  background: var(--cream);
  color: var(--blue);
  padding: var(--m);
  font-family: var(--font-chinh), sans-serif;
}
/* Mỗi lớp mực là một SVG phủ cả khung; riso.js tô màu mực, thêm hạt, dời lệch, trộn kiểu in chồng */
.ri-lop { position: absolute; left: 0; top: 0; mix-blend-mode: multiply; }
/* Mực xanh in chồng lên vàng: lấy màu tối hơn của từng kênh thay vì nhân, ra xanh lục sáng hơn, đỡ bẩn */
.ri-lop[data-muc="blue"] { mix-blend-mode: darken; }
.ri-giay { position: absolute; left: 0; top: 0; pointer-events: none; }
/* Chữ in bằng mực xanh, có hạt như mọi lớp khác */
.ri-chu { color: var(--blue); filter: url(#ri-hat-chu); }
.ri-tieu { font-size: var(--c-vua); font-weight: 500; line-height: 1.08; letter-spacing: -0.015em; }
.ri-nho { font-size: var(--c-nho); font-weight: 400; line-height: 1.3; }
`;
  const l = [...document.querySelectorAll('link[rel=stylesheet]')].pop();
  if (l) l.after(s); else document.head.prepend(s);
})();

/* Bộ in cho style Risograph. Giả lập in hai mực trên giấy: mỗi mực một lớp, lớp in chồng thì màu trộn
   (xanh chồng vàng ra xanh lục đậm), mực ăn không đều nên có hạt, các lớp lệch nhau vài px.

   LỚP MỰC: <svg class="ri-lop" data-muc="blue|sun" [data-lech="x,y"]> chứa hình vẽ không tô màu.
     riso.js tô màu mực cho mọi hình, gắn hạt, dời lớp theo data-lech (mặc định: blue 0,0; sun 3,-2 theo khổ 1080).
     Trên từng hình: data-tram="30" in tram (lưới chấm) 30% thay vì in đặc; data-goc="45" đổi góc tram.
     Hình chỉ có viền: gắn class "vien" (nét dày theo --net-ri).
   GIẤY: <svg class="ri-giay"></svg> (tuỳ chọn) rắc vài đốm mực li ti như giấy in thật.
   CHỮ: class "ri-chu" cho chữ HTML in bằng mực xanh, có hạt. */
document.fonts.ready.then(function () {
  const NS = 'http://www.w3.org/2000/svg';
  const main = document.querySelector('[data-style="riso"]');
  if (!main) return;
  const W = main.clientWidth, H = main.clientHeight, k = Math.min(W, H) / 1080;
  const cs = getComputedStyle(document.documentElement);
  const MUC = { blue: cs.getPropertyValue('--blue').trim() || '#036AE5', sun: cs.getPropertyValue('--sun').trim() || '#FFC53D' };
  const LECH = { blue: [0, 0], sun: [3 * k, -2 * k] };
  const el = (tag, at, cha) => { const e = document.createElementNS(NS, tag); for (const a in at) e.setAttribute(a, at[a]); if (cha) cha.appendChild(e); return e; };

  // Bộ lọc hạt: nhiễu mịn khoét lỗ li ti trên mực, nhiễu thô làm mực chỗ đậm chỗ nhạt
  const kho = el('svg', { width: 0, height: 0, style: 'position:absolute' }, document.body);
  const defs = el('defs', {}, kho);
  const hat = (id, manh, seed, tho) => {
    const f = el('filter', { id, x: 0, y: 0, width: '100%', height: '100%', 'color-interpolation-filters': 'sRGB' }, defs);
    el('feTurbulence', { type: 'fractalNoise', baseFrequency: 0.9 / k, numOctaves: 2, seed, result: 'min' }, f);
    el('feColorMatrix', { in: 'min', type: 'matrix', values: `0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  ${-manh} 0 0 0 ${manh * .5 + 1}`, result: 'lo' }, f);
    el('feTurbulence', { type: 'fractalNoise', baseFrequency: 0.006 / k, numOctaves: 2, seed: seed + 7, result: 'tho' }, f);
    el('feColorMatrix', { in: 'tho', type: 'matrix', values: `0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  ${-tho} 0 0 0 ${1 + tho * .45}`, result: 'deu' }, f);
    el('feComposite', { in: 'lo', in2: 'deu', operator: 'arithmetic', k1: 1, k2: 0, k3: 0, k4: 0, result: 'mat' }, f);
    el('feComposite', { in: 'SourceGraphic', in2: 'mat', operator: 'in' }, f);
  };
  hat('ri-hat-blue', 3, 3, .45); hat('ri-hat-sun', 2.6, 11, .4); hat('ri-hat-chu', 1.6, 5, 0);

  // Tram: lưới chấm, độ phủ theo phần trăm, mỗi mực một góc như máy in thật
  const tram = (svg, mau, pt, goc) => {
    const id = `ri-tram-${mau.slice(1)}-${pt}-${goc}`;
    if (!svg.querySelector('#' + id)) {
      const g = 9 * k, r = g * Math.sqrt(pt / 100 / Math.PI);
      const p = el('pattern', { id, width: g, height: g, patternUnits: 'userSpaceOnUse', patternTransform: `rotate(${goc})` }, svg.querySelector('defs') || el('defs', {}, svg));
      el('circle', { cx: g / 2, cy: g / 2, r: Math.min(r, g * .72), fill: mau }, p);
    }
    return `url(#${id})`;
  };

  for (const svg of document.querySelectorAll('svg.ri-lop')) {
    const muc = svg.dataset.muc || 'blue', mau = MUC[muc] || MUC.blue;
    const [dx, dy] = svg.dataset.lech ? svg.dataset.lech.split(',').map(Number) : LECH[muc] || [0, 0];
    svg.setAttribute('width', W); svg.setAttribute('height', H); svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.style.transform = `translate(${dx}px, ${dy}px)`;
    const g = el('g', { filter: `url(#ri-hat-${muc === 'sun' ? 'sun' : 'blue'})` });
    while (svg.firstChild) g.appendChild(svg.firstChild);
    svg.appendChild(g);
    for (const h of g.querySelectorAll('path,rect,circle,ellipse,polygon,polyline,text')) {
      if (h.closest('clipPath,mask,pattern')) continue;
      if (h.classList.contains('vien')) {
        h.setAttribute('fill', 'none'); h.setAttribute('stroke', mau);
        if (!h.getAttribute('stroke-width')) h.setAttribute('stroke-width', parseFloat(getComputedStyle(main).getPropertyValue('--net-ri')) || 10 * k);
      } else h.setAttribute('fill', h.dataset.tram ? tram(svg, mau, +h.dataset.tram, +(h.dataset.goc || (muc === 'sun' ? 15 : 45))) : mau);
    }
  }

  // Giấy: vài đốm mực li ti
  for (const svg of document.querySelectorAll('svg.ri-giay')) {
    svg.setAttribute('width', W); svg.setAttribute('height', H); svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const f = el('filter', { id: 'ri-dom', x: 0, y: 0, width: '100%', height: '100%' }, el('defs', {}, svg));
    el('feTurbulence', { type: 'fractalNoise', baseFrequency: 0.7 / k, numOctaves: 1, seed: 21 }, f);
    el('feColorMatrix', { type: 'matrix', values: `0 0 0 0 0.01  0 0 0 0 0.42  0 0 0 0 0.9  12 0 0 0 -8.4` }, f);
    el('rect', { width: W, height: H, filter: 'url(#ri-dom)', opacity: .35 }, svg);
  }
});

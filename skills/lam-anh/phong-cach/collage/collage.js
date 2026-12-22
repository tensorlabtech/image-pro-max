/* Style collage: CSS và bộ vẽ trong một file. Nhúng bằng <script src="{{PHONG_CACH}}/collage/collage.js"></script>. */
(function () {
  const s = document.createElement('style');
  s.textContent = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..600;1,9..144,300..600&family=Google+Sans+Code:wght@300..800&display=block');
/* Style Collage (kiến thức: phong-cach/collage/luat.md). Mảnh giấy, mảnh UI cắt ra dán chồng lên nhau, nghiêng vài độ,
   mép xé, băng dính, chữ cắt từ nhiều nguồn. Dùng: <main class="khung" data-style="collage" style="--c-vua:…; --c-nho:…">,
   mỗi mảnh là .cl-manh đặt tuyệt đối (left/top/width/height, --xoay), nạp {{PHONG_CACH}}/collage/collage.js. */
[data-style="collage"] {
  --m: calc(min(var(--rong), var(--cao)) / 14);
  --nen-cl: var(--blue);
  background: var(--nen-cl);
  color: var(--ink);
  padding: var(--m);
  position: relative;
  overflow: hidden;
}
.cl-manh { position: absolute; transform: rotate(var(--xoay, 0deg)); background: #fff; }
.cl-manh > * { position: relative; }
.cl-dan { border: 10px solid #fff; }          /* mảnh kiểu sticker: viền trắng dày */
.cl-bang { position: absolute; background: var(--cream); height: 40px; transform: rotate(var(--xoay, 0deg)); z-index: 5; }
.cl-gim { position: absolute; width: 46px; height: 8px; background: var(--ink); transform: rotate(var(--xoay, 0deg)); z-index: 6; }
.cl-tieu { position: relative; font-size: var(--c-vua); font-weight: 600; line-height: 1.12; letter-spacing: -0.01em; }
.cl-nho { position: relative; font-size: var(--c-nho); font-weight: 450; line-height: 1.3; }
.cl-chu { display: inline-flex; flex-wrap: wrap; gap: 6px 4px; align-items: center; }
.cl-chu > .tu { display: inline-flex; gap: 4px; white-space: nowrap; }
.cl-chu .tu > span { display: inline-block; padding: 0.04em 0.12em 0.1em; line-height: 1.15; }
.cl-chu > .cach { width: 0.3em; padding: 0; }
.cl-logo { position: absolute; background: #fff; padding: 14px 22px; transform: rotate(var(--xoay, 0deg)); }
.cl-logo img { height: 40px; display: block; }
`;
  const l = [...document.querySelectorAll('link[rel=stylesheet]')].pop();
  if (l) l.after(s); else document.head.prepend(s);
})();

// Collage: chạy khi font đã nạp.
// [data-xe="t r b l"]  xé mép các cạnh được nêu (clip-path răng cưa ngẫu nhiên); data-xe-do: độ sâu vết xé (mặc định 9).
// .cl-bang             băng dính, hai đầu răng cưa.
// .cl-chu[data-chu]    chữ cắt từng ký tự, mỗi ký tự một mảnh màu, một kiểu chữ, nghiêng nhẹ. data-hat đổi lần cắt.
// [data-ke]            giấy kẻ dòng: data-ke="cách dòng", data-ke-mau, data-le (lề đỏ thì đừng: dùng màu thương hiệu).
(function () {
  function ngauNhien(hat) { let a = hat >>> 0 || 1; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function xe(el, r) {
    const w = el.offsetWidth, h = el.offsetHeight, canh = (el.dataset.xe || '').split(/\s+/), d = +(el.dataset.xeDo || 9), p = [];
    const doan = (x0, y0, x1, y1, co, nx, ny) => {
      const dai = Math.hypot(x1 - x0, y1 - y0), n = co ? Math.max(2, Math.round(dai / 14)) : 1;
      for (let i = 0; i < n; i++) { const t = i / n, s = co ? r() * d : 0; p.push([x0 + (x1 - x0) * t + nx * s, y0 + (y1 - y0) * t + ny * s]); }
    };
    doan(0, 0, w, 0, canh.includes('t'), 0, 1); doan(w, 0, w, h, canh.includes('r'), -1, 0);
    doan(w, h, 0, h, canh.includes('b'), 0, -1); doan(0, h, 0, 0, canh.includes('l'), 1, 0);
    el.style.clipPath = `polygon(${p.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(',')})`;
  }
  function bang(el, r) {
    const w = el.offsetWidth, h = el.offsetHeight, p = [];
    for (let i = 0; i <= 6; i++) p.push([r() * 6, h * i / 6]);
    const q = []; for (let i = 6; i >= 0; i--) q.push([w - r() * 6, h * i / 6]);
    el.style.clipPath = `polygon(${[...p.reverse(), ...q.reverse()].map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(',')})`;
  }
  const KIEU = [
    { ff: "'Google Sans Flex'", fw: 700, fs: '100%' }, { ff: "'Google Sans Flex'", fw: 500, fs: '60%' },
    { ff: "'Google Sans Flex'", fw: 800, fs: '140%' }, { ff: "'Fraunces'", fw: 600, fs: '100%' },
    { ff: "'Fraunces'", fw: 400, fs: '100%', it: 1 }, { ff: "'Google Sans Code'", fw: 500, fs: '100%' }];
  const MAU = [['#fff', 'var(--ink)'], ['var(--sun)', 'var(--ink)'], ['var(--ink)', '#fff'], ['var(--cream)', 'var(--blue)'], ['var(--navy)', 'var(--sun)'], ['#fff', 'var(--blue)']];
  function chu(el, r) {
    const s = el.dataset.chu, mau = el.dataset.mau ? el.dataset.mau.split(',').map(Number) : MAU.map((_, i) => i);
    el.textContent = '';
    // giữ từng từ trên một dòng: ký tự của một từ nằm chung một nhóm không xuống dòng
    s.split(' ').forEach((tu, j) => {
      if (j) { const c = document.createElement('span'); c.className = 'cach'; el.appendChild(c); }
      const nhom = document.createElement('span'); nhom.className = 'tu'; el.appendChild(nhom);
      [...tu].forEach(c => {
        const sp = document.createElement('span');
        const k = KIEU[Math.floor(r() * KIEU.length)], m = MAU[mau[Math.floor(r() * mau.length)]];
        sp.textContent = c;
        Object.assign(sp.style, { fontFamily: k.ff, fontWeight: k.fw, fontStretch: k.fs, fontStyle: k.it ? 'italic' : 'normal', background: m[0], color: m[1], transform: `rotate(${((r() * 2 - 1) * 5).toFixed(1)}deg) translateY(${((r() * 2 - 1) * 4).toFixed(1)}px)` });
        nhom.appendChild(sp);
      });
    });
  }
  function ke(el) {
    const cach = +el.dataset.ke || 34, svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), h = el.offsetHeight, w = el.offsetWidth;
    svg.setAttribute('width', w); svg.setAttribute('height', h);
    Object.assign(svg.style, { position: 'absolute', left: 0, top: 0 });
    for (let y = cach; y < h; y += cach) svg.insertAdjacentHTML('beforeend', `<rect x="0" y="${y}" width="${w}" height="2" fill="${el.dataset.keMau || 'var(--blue)'}"/>`);
    el.prepend(svg);
  }
  async function chay() {
    await Promise.all(['600 40px Fraunces', 'italic 400 40px Fraunces', "500 40px 'Google Sans Code'"].map(f => document.fonts.load(f).catch(() => 0)));
    const r = ngauNhien(+(document.querySelector('[data-hat]')?.dataset.hat || 5));
    document.querySelectorAll('[data-ke]').forEach(ke);
    document.querySelectorAll('.cl-chu[data-chu]').forEach(e => chu(e, r));
    document.querySelectorAll('[data-xe]').forEach(e => xe(e, r));
    document.querySelectorAll('.cl-bang').forEach(e => bang(e, r));
  }
  document.fonts.ready.then(chay);
})();

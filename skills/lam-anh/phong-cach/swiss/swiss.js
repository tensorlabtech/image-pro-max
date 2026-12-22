/* Style swiss: CSS và bộ vẽ trong một file. Nhúng bằng <script src="{{PHONG_CACH}}/swiss/swiss.js"></script>. */
(function () {
  const s = document.createElement('style');
  s.textContent = `
/* Style Swiss (luật: phong-cach/swiss/luat.md). Dùng: <main class="khung" data-style="swiss" style="--cot:6; --c-vua:…px; --c-nho:…px">
   Lưới: lề --m = 1/12 cạnh ngắn, --cot cột (6 khổ vuông/dọc, 12 khổ ngang), khe --khe = --m/3.
   Đặt khối bằng grid-column / grid-row; không dùng position tự do trừ khối tràn mép (.tran). */
[data-style="swiss"] {
  --m: calc(min(var(--rong), var(--cao)) / 12);
  --khe: calc(var(--m) / 3);
  display: grid;
  grid-template-columns: repeat(var(--cot, 6), minmax(0, 1fr));
  column-gap: var(--khe);
  padding: var(--m);
  background: var(--nen-sw, #FFFFFF);
  color: var(--ink);
  font-family: var(--font-chinh), sans-serif;
  font-variation-settings: 'wdth' 100, 'ROND' 0;
}
[data-style="swiss"] * { text-align: left; margin: 0; }

/* Ba cỡ chữ, hai độ đậm (500 và 400: chữ càng to càng không cần đậm). Cỡ lớn ≥ 4 lần cỡ nhỏ; cỡ nhỏ = CHU_TOI_THIEU của khổ. */
.sw-lon { font-size: var(--c-lon); font-weight: 500; line-height: 1.08; letter-spacing: -0.02em; }
.sw-vua { font-size: var(--c-vua); font-weight: 500; line-height: 1.2; letter-spacing: -0.01em; }
.sw-nho { font-size: var(--c-nho); font-weight: 400; line-height: 1.35; }
.sw-nho b { font-weight: 500; }

/* Chữ phụ cùng màu, mờ hơn */
.sw-phu { color: var(--muc-70); }

/* Kẻ, khối, chấm */
.sw-ke { border-top: 2px solid var(--ink); padding-top: calc(var(--khe) * .8); }
.sw-xanh { color: var(--blue); }
.sw-khoi-xanh { background: var(--blue); }
.sw-cham { display: inline-block; width: .2em; height: .2em; border-radius: 50%; background: var(--sun); vertical-align: baseline; }
.sw-logo { height: calc(var(--c-nho) * 1.5); width: auto; display: block; }

/* Nền: đặt --nen-sw trên main, ví dụ style="--nen-sw: var(--blue)"; chữ trên nền xanh dùng .sw-trang và logo {{LOGO_NGANG_TRANG}}. */
.sw-trang { color: #FFFFFF; }
.sw-muc { color: var(--ink); }
.sw-khoi-vang { background: var(--sun); }
.sw-khoi-kem { background: var(--cream); }

/* Chữ xoay: chỉ 90° (đọc từ dưới lên) theo một đường cột, hoặc một góc chéo đặt bằng --goc cho cả khối.
   Bọc trong .xoay để máy kiểm bỏ qua phép bám cột. */
.xoay-doc { writing-mode: vertical-rl; transform: rotate(180deg); }
.xoay-cheo { transform: rotate(var(--goc, -12deg)); transform-origin: left bottom; }

/* Icon Solar chỉ cỡ chữ nhỏ, đi kèm mục danh sách: <span class="sw-icon">{{ICON:ten-linear}}</span> */
.sw-icon { font-size: calc(var(--c-nho) * 1.3); line-height: 1; }
`;
  const l = [...document.querySelectorAll('link[rel=stylesheet]')].pop();
  if (l) l.after(s); else document.head.prepend(s);
})();

/* Bộ nguyên tố hình cho style Swiss (phong-cach/swiss/swiss.js). Nạp ở cuối body: <script src="{{PHONG_CACH}}/swiss/swiss.js"></script>. Ghép hình theo lưới module, không vẽ tay từng path.
   Cách dùng:
   <svg class="hinh-swiss" data-luoi="4x4" viewBox="0 0 900 900" width="900" height="900">
     <g data-o="0,0" data-hinh="phan-tu" data-xoay="90" data-mau="trang"></g>
     <g data-o="1,2" data-co="2" data-hinh="tron" data-mau="sun"></g>
   </svg>
   data-luoi  "cột x hàng" của lưới module, mỗi ô vuông bằng nhau.
   data-o     "cột,hàng" (đếm từ 0) của góc trên trái.
   data-co    số ô mỗi cạnh (mặc định 1); hình luôn vuông.
   data-hinh  vuong | tron | nua-tron | vom | phan-tu | tam-giac | vong | cung | soc | cham | o-bo
   data-xoay  0 | 90 | 180 | 270, quay quanh tâm ô.
   data-mau   blue | sun | ink | cream | navy | trang
   data-so    số vòng, sọc hay chấm mỗi cạnh (vong, cung, soc, cham); mặc định 5.
   Màu đặc, không độ trong, không gradient. Chồng hình bằng thứ tự trong SVG (sau đè trước). */
(function () {
  const MAU = { blue: 'var(--blue)', sun: 'var(--sun)', ink: 'var(--ink)', cream: 'var(--cream)', navy: 'var(--navy)', trang: '#FFFFFF' };
  const NS = 'http://www.w3.org/2000/svg';
  function el(tag, at) { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); return e; }
  // Mỗi hình vẽ trong ô đơn vị 0..1, sau đó phóng theo cỡ ô.
  function ve(hinh, so, mau) {
    const f = { fill: mau };
    const s = { fill: 'none', stroke: mau };
    switch (hinh) {
      case 'vuong': return [el('rect', { x: 0, y: 0, width: 1, height: 1, ...f })];
      case 'tron': return [el('circle', { cx: .5, cy: .5, r: .5, ...f })];
      case 'nua-tron': return [el('path', { d: 'M0 1 A.5 .5 0 0 1 1 1 Z', ...f })];            // nửa tròn, đường kính ở đáy
      case 'vom': return [el('path', { d: 'M0 1 L0 .5 A.5 .5 0 0 1 1 .5 L1 1 Z', ...f })];   // vòm: nửa tròn trên một nửa ô vuông
      case 'phan-tu': return [el('path', { d: 'M0 1 L0 0 A1 1 0 0 1 1 1 Z', ...f })];          // phần tư tròn, tâm ở góc dưới trái
      case 'tam-giac': return [el('path', { d: 'M0 1 L0 0 L1 1 Z', ...f })];
      case 'vong': {   // các vòng đồng tâm
        const w = .5 / (2 * so), out = [];
        for (let i = 0; i < so; i++) out.push(el('circle', { cx: .5, cy: .5, r: .5 - w / 2 - i * 2 * w, 'stroke-width': w, ...s }));
        return out;
      }
      case 'cung': {   // các cung phần tư đồng tâm, tâm ở góc dưới trái
        const w = 1 / (2 * so), out = [];
        for (let i = 0; i < so; i++) { const r = 1 - w / 2 - i * 2 * w; out.push(el('path', { d: `M0 ${1 - r} A${r} ${r} 0 0 1 ${r} 1`, 'stroke-width': w, ...s })); }
        return out;
      }
      case 'soc': {    // sọc ngang
        const h = 1 / (2 * so), out = [];
        for (let i = 0; i < so; i++) out.push(el('rect', { x: 0, y: i * 2 * h, width: 1, height: h, ...f }));
        return out;
      }
      case 'cham': {   // lưới chấm
        const c = 1 / so, out = [];
        for (let i = 0; i < so; i++) for (let j = 0; j < so; j++) out.push(el('circle', { cx: c * (i + .5), cy: c * (j + .5), r: c * .32, ...f }));
        return out;
      }
      case 'o-bo': {   // ô vuông bo góc rỗng, mượn từ vòng Orbit (kín, không hở, không chấm)
        const w = .14;
        return [el('rect', { x: w / 2, y: w / 2, width: 1 - w, height: 1 - w, rx: .3, 'stroke-width': w, ...s })];
      }
    }
    return [];
  }
  for (const svg of document.querySelectorAll('svg[data-luoi]')) {
    const [cot, hang] = svg.dataset.luoi.split('x').map(Number);
    const vb = svg.viewBox.baseVal, o = vb.width / cot;
    for (const g of svg.querySelectorAll('g[data-hinh]')) {
      const [c, r] = g.dataset.o.split(',').map(Number), co = +(g.dataset.co || 1), xoay = +(g.dataset.xoay || 0);
      const kt = o * co, x = c * o, y = r * o;
      g.setAttribute('transform', `translate(${x} ${y}) rotate(${xoay} ${kt / 2} ${kt / 2}) scale(${kt})`);
      for (const e of ve(g.dataset.hinh, +(g.dataset.so || 5), MAU[g.dataset.mau] || MAU.ink)) g.appendChild(e);
    }
  }
})();

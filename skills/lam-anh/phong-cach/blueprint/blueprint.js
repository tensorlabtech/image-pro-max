/* Style blueprint: CSS và bộ vẽ trong một file. Nhúng bằng <script src="{{PHONG_CACH}}/blueprint/blueprint.js"></script>. */
(function () {
  const s = document.createElement('style');
  s.textContent = `
/* Style Blueprint (kiến thức: phong-cach/blueprint/luat.md). Nền xanh Blue, nét và chữ trắng.
   Dùng: <main class="khung" data-style="blueprint" style="--c-vua:…px; --c-nho:…px"> và nạp blueprint.js ở cuối body. */
@import url('https://fonts.googleapis.com/css2?family=Google+Sans+Code:wght@300..800&display=block');

[data-style="blueprint"] {
  --m: calc(min(var(--rong), var(--cao)) / 12);     /* lề mặc định của tờ giấy, khớp blueprint.js */
  --o: calc(var(--m) / 3);                            /* ô lưới nhỏ */
  --dam: 4px;                                         /* nét đậm: cạnh nhìn thấy của vật */
  --manh: 2px;                                        /* nét mảnh: chú thích, kích thước, đường tâm, nét khuất */
  background: var(--blue);
  color: #FFFFFF;
  padding: var(--m);
  font-family: var(--font-chinh), sans-serif;
}

.bp-tieu { font-size: var(--c-vua); font-weight: 500; line-height: 1.1; letter-spacing: -0.01em; }
.bp-nhan { font-family: 'Google Sans Code', monospace; font-size: var(--c-nho); font-weight: 400; line-height: 1.3; }
.bp-nhan.hoa { text-transform: uppercase; letter-spacing: .06em; }

/* Lớp tờ giấy và lớp hình: SVG phủ cả khung, toạ độ bằng px của khung */
.bp-to, .bp-hinh { position: absolute; left: 0; top: 0; }
.bp-hinh text { font-family: 'Google Sans Code', monospace; fill: #FFFFFF; }
`;
  const l = [...document.querySelectorAll('link[rel=stylesheet]')].pop();
  if (l) l.after(s); else document.head.prepend(s);
})();

/* Bộ vẽ cho style Blueprint. Toạ độ tính bằng px của khung ảnh. Chạy sau khi font đã tải, vì cần đo chữ.
   Đây là bộ công cụ, không phải khuôn: dùng thứ nào ảnh cần.

   TỜ GIẤY: <svg class="bp-to" data-ve="luoi vien dau-cat dang-ky"> vẽ những gì được liệt kê.
     luoi: lưới nhỏ và lưới lớn mờ · vien: viền trong · dau-cat: dấu cắt bốn góc · dang-ky: dấu đăng ký giữa cạnh.
     data-le="90" đặt lề (mặc định 1/12 cạnh ngắn).

   NÉT VẼ TAY: trong <svg class="bp-hinh">, vẽ path, line, circle, rect… và gắn class:
     dam  nét liền đậm: cạnh nhìn thấy của vật        manh  nét liền mảnh
     an   nét đứt mảnh: cạnh khuất, phần chưa có       tam   nét chấm gạch mảnh: đường tâm, trục, vòng chia
     gach hình kín được gạch chéo 45° (mặt cắt); thêm dam nếu muốn cả viền
   Mỗi vật vẽ trong một <g> riêng ở cấp đầu; máy kiểm coi mọi nét trong cùng một <g> cấp đầu là một vật.

   NÉT SINH TỰ ĐỘNG (thuộc tính trên một <g> rỗng):
     data-bong="3" data-xy="x,y" data-tro="x,y" [data-dau="cham|mui|khong"]   số khoanh tròn và đường dẫn tới chỗ nó chỉ
     data-dan="x,y x,y" data-nhan="dòng 1|dòng 2" [data-dau]                   đường dẫn chú thích: điểm chỉ, điểm gãy, vai ngang, chữ
     data-kt="x1,y1 x2,y2" data-tai="v" data-nhan="2 ngày" [data-huong="ngang|doc"] [data-ben="tren|duoi|trai|phai"] [data-ngoai="1"]
                                                                              đường kích thước: đường gióng, mũi tên, số đo
     data-r="cx,cy,r,goc" data-nhan="R40"                                    kích thước bán kính
     data-tam-dau="cx,cy,r"                                                  dấu tâm: hai đường tâm cắt nhau
     data-chi-tiet="cx,cy,r" data-ten="A"                                    vòng chi tiết, chữ cái bên cạnh
     data-khoi="x,y,w,h" data-nhan="Tên|dòng 2" [data-net="an"]               khối có chữ
     data-noi="x,y x,y …" [data-mui="1"] [data-net="an"]                     đường nối đặt tay
     data-tuyen="x1,y1 x2,y2" [data-ra="d|t|n|b"] [data-vao="d|t|n|b"] [data-mui="1"]
                                                                              đường nối tự tìm đường vuông góc, tránh vật và chữ
                                                                              (hướng: d phải, t trái, n xuống, b lên)
     data-chu="x,y" data-nhan="…" [data-neo="start|middle|end"]                chữ tự do
     data-cham="cx,cy[,r]"                                                   chấm vàng

   KIỂM VA CHẠM: sau khi vẽ, script ghi kết quả vào data-ve-kiem trên khung; dung.py đọc, kiem.py báo.
     Lỗi: chữ chạm nét hay chạm chữ khác; chú thích cắt chú thích, đường nối hay vòng chi tiết;
     đường nối cắt nhau hay cắt vật ngoài hai đầu; vòng chi tiết cắt đường nối, khối có chữ hay chữ; nét vượt viền. */
document.fonts.ready.then(function () {
  const NS = 'http://www.w3.org/2000/svg', TRANG = '#FFFFFF';
  const main = document.querySelector('[data-style="blueprint"]');
  if (!main) return;
  const cs = getComputedStyle(main), W = main.clientWidth, H = main.clientHeight;
  const bien = (v, d) => parseFloat(cs.getPropertyValue(v)) || d;
  const to = document.querySelector('svg.bp-to');
  const m = to && to.dataset.le ? +to.dataset.le : Math.min(W, H) / 12;
  const o = m / 3, co = bien('--c-nho', 28), D = bien('--dam', 4), M = bien('--manh', 2);
  const el = (tag, at, cha) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); if (cha) cha.appendChild(e); return e; };
  const so = s => s.split(',').map(Number);
  const diem = s => s.trim().split(/\s+/).map(so);
  const NET = {
    dam: { 'stroke-width': D },
    manh: { 'stroke-width': M },
    an: { 'stroke-width': M, 'stroke-dasharray': `${M * 6} ${M * 3}` },
    tam: { 'stroke-width': M, 'stroke-dasharray': `${M * 16} ${M * 3} ${M * 2} ${M * 3}` },
  };
  const net = (k, loai) => ({ fill: 'none', stroke: TRANG, 'stroke-linecap': 'butt', 'stroke-linejoin': 'miter', ...NET[k], ...(loai ? { 'data-loai': loai } : {}) });
  const pts = p => p.map(q => q.join(',')).join(' ');
  const chu = (g, x, y, t, neo) => { const e = el('text', { x, y, 'font-size': co, 'text-anchor': neo || 'start', 'dominant-baseline': 'central' }, g); e.textContent = t; return e; };
  const nhieuDong = (g, x, y, s, neo) => s.split('|').forEach((t, i) => chu(g, x, y + i * co * 1.3, t, neo));
  const mui = (g, tip, goc, loai) => {                                   // mũi tên kín, góc 30°, tô trắng
    const L = co * .6, b = L * .27, c = Math.cos(goc), s = Math.sin(goc);
    el('polygon', { points: pts([tip, [tip[0] - L * c - b * s, tip[1] - L * s + b * c], [tip[0] - L * c + b * s, tip[1] - L * s - b * c]]), fill: TRANG, 'data-loai': loai }, g);
  };
  const dau = (g, p, goc, kieu, loai) => {                               // đầu đường dẫn: chấm (chỉ vào mặt), mũi tên (chỉ vào cạnh), không
    if (kieu === 'khong') return;
    if (kieu === 'mui') mui(g, p, goc, loai);
    else el('circle', { cx: p[0], cy: p[1], r: M * 2.5, fill: TRANG, 'data-loai': loai }, g);
  };

  // 1. Tờ giấy
  const veTo = to ? (to.dataset.ve || 'luoi vien dau-cat dang-ky').split(/\s+/) : [];
  if (to) {
    to.setAttribute('width', W); to.setAttribute('height', H); to.setAttribute('viewBox', `0 0 ${W} ${H}`);
    if (veTo.includes('luoi')) {
      const g = el('g', { stroke: TRANG, 'stroke-width': 1, opacity: .14 }, to);
      for (let x = m, i = 0; x <= W - m + .5; x += o, i++) el('line', { x1: x, y1: m, x2: x, y2: H - m, opacity: i % 5 ? .5 : 1 }, g);
      for (let y = m, i = 0; y <= H - m + .5; y += o, i++) el('line', { x1: m, y1: y, x2: W - m, y2: y, opacity: i % 5 ? .5 : 1 }, g);
    }
    if (veTo.includes('vien')) el('rect', { x: m, y: m, width: W - 2 * m, height: H - 2 * m, ...net('dam') }, to);
    if (veTo.includes('dau-cat')) {
      const d = m * .45, k = m * .2;
      for (const [x, y, sx, sy] of [[m, m, -1, -1], [W - m, m, 1, -1], [m, H - m, -1, 1], [W - m, H - m, 1, 1]]) {
        el('line', { x1: x + sx * k, y1: y, x2: x + sx * (k + d), y2: y, ...net('manh') }, to);
        el('line', { x1: x, y1: y + sy * k, x2: x, y2: y + sy * (k + d), ...net('manh') }, to);
      }
    }
    if (veTo.includes('dang-ky')) {
      const r = m * .16;
      for (const [x, y] of [[W / 2, m / 2], [W / 2, H - m / 2], [m / 2, H / 2], [W - m / 2, H / 2]]) {
        el('circle', { cx: x, cy: y, r, ...net('manh') }, to);
        el('line', { x1: x - r * 1.7, y1: y, x2: x + r * 1.7, y2: y, ...net('manh') }, to);
        el('line', { x1: x, y1: y - r * 1.7, x2: x, y2: y + r * 1.7, ...net('manh') }, to);
      }
    }
  }

  const hinh = [...document.querySelectorAll('svg.bp-hinh')];
  for (const svg of hinh) { svg.setAttribute('width', W); svg.setAttribute('height', H); svg.setAttribute('viewBox', `0 0 ${W} ${H}`); }

  // 2. Nét vẽ tay: áp độ dày theo class; gạch mặt cắt
  let soClip = 0;
  for (const svg of hinh) for (const e of [...svg.querySelectorAll('.dam,.manh,.an,.tam,.gach')]) {
    const k = ['dam', 'manh', 'an', 'tam'].find(c => e.classList.contains(c));
    if (k) for (const [a, v] of Object.entries(net(k))) e.setAttribute(a, v);
    if (!e.dataset.loai) e.dataset.loai = !k ? 'gach' : k === 'tam' ? 'tam' : 'vat';
    if (e.classList.contains('gach')) {
      if (!k) { e.setAttribute('fill', 'none'); e.setAttribute('stroke', 'none'); }
      const id = 'bp-cat-' + (++soClip), cp = el('clipPath', { id }, svg);
      const ban = e.cloneNode(); ban.removeAttribute('class'); cp.appendChild(ban);
      const b = e.getBBox(), s = o * .38, g = el('g', { 'clip-path': `url(#${id})` }, e.parentNode);
      for (let t = b.x - b.height; t < b.x + b.width; t += s)
        el('line', { x1: t, y1: b.y + b.height, x2: t + b.height, y2: b.y, ...net('manh', 'gach') }, g);
    }
  }

  // 3. Nét sinh tự động (đường nối tự tìm đường vẽ sau cùng, để tránh được mọi thứ khác)
  const tuyen = [];
  for (const svg of hinh) for (const g of [...svg.querySelectorAll('g')]) {
    const ds = g.dataset;
    if (ds.khoi) {
      const [x, y, w, h] = so(ds.khoi);
      el('rect', { x, y, width: w, height: h, rx: Math.min(w, h) * .12, ...net(ds.net === 'an' ? 'an' : 'dam', 'khoi'), fill: 'var(--blue)' }, g);
      if (ds.nhan) { const a = ds.nhan.split('|'); a.forEach((t, i) => chu(g, x + w / 2, y + h / 2 + (i - (a.length - 1) / 2) * co * 1.3, t, 'middle')); }
    }
    if (ds.noi) {
      const p = diem(ds.noi);
      el('polyline', { points: pts(p), ...net(ds.net === 'an' ? 'an' : 'manh', 'noi') }, g);
      if (ds.mui) { const [a, b] = p.slice(-2); mui(g, b, Math.atan2(b[1] - a[1], b[0] - a[0]), 'noi'); }
    }
    if (ds.tuyen) tuyen.push(g);
    if (ds.bong) {
      const [x, y] = so(ds.xy), [tx, ty] = so(ds.tro), r = co * .85, gc = Math.atan2(ty - y, tx - x);
      el('circle', { cx: x, cy: y, r, ...net('manh', 'chu-thich') }, g);
      chu(g, x, y, ds.bong, 'middle');
      el('line', { x1: x + r * Math.cos(gc), y1: y + r * Math.sin(gc), x2: tx, y2: ty, ...net('manh', 'chu-thich') }, g);
      dau(g, [tx, ty], gc, ds.dau, 'chu-thich');
    }
    if (ds.dan) {
      const [t, e] = diem(ds.dan), ben = e[0] >= t[0] ? 1 : -1, vai = [e[0] + ben * o * .8, e[1]];
      el('polyline', { points: pts([t, e, vai]), ...net('manh', 'chu-thich') }, g);
      dau(g, t, Math.atan2(t[1] - e[1], t[0] - e[0]), ds.dau, 'chu-thich');
      if (ds.nhan) nhieuDong(g, vai[0] + ben * o * .3, vai[1], ds.nhan, ben > 0 ? 'start' : 'end');
    }
    if (ds.kt) {
      const [p1, p2] = diem(ds.kt), v = +ds.tai, gap = o * .25, vuot = o * .35;
      const ngang = ds.huong ? ds.huong === 'ngang' : Math.abs(p2[0] - p1[0]) >= Math.abs(p2[1] - p1[1]);
      const a = ngang ? [p1[0], v] : [v, p1[1]], b = ngang ? [p2[0], v] : [v, p2[1]];
      for (const [p, q] of [[p1, a], [p2, b]]) {                          // đường gióng: hở một chút ở vật, vượt qua đường kích thước một chút
        const d = ngang ? q[1] - p[1] : q[0] - p[0], s = Math.sign(d);
        if (Math.abs(d) < gap) continue;
        el('line', ngang ? { x1: p[0], y1: p[1] + s * gap, x2: p[0], y2: q[1] + s * vuot } : { x1: p[0] + s * gap, y1: p[1], x2: q[0] + s * vuot, y2: p[1] }, g);
      }
      for (const l of g.querySelectorAll('line')) for (const [k, val] of Object.entries(net('manh', 'chu-thich'))) l.setAttribute(k, val);
      el('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], ...net('manh', 'chu-thich') }, g);
      const gc = Math.atan2(b[1] - a[1], b[0] - a[0]);
      if (ds.ngoai) {                                                      // kích thước nhỏ: mũi tên đặt ngoài chỉ vào, số đo đứng ngoài đầu phải
        const L = co * .6, c = Math.cos(gc), s = Math.sin(gc), dau2 = [b[0] + c * L * 3, b[1] + s * L * 3];
        el('line', { x1: a[0] - c * L * 2, y1: a[1] - s * L * 2, x2: dau2[0], y2: dau2[1], ...net('manh', 'chu-thich') }, g);
        mui(g, a, gc, 'chu-thich'); mui(g, b, gc + Math.PI, 'chu-thich');
        if (ds.nhan) chu(g, dau2[0] + o * .3, dau2[1], ds.nhan, 'start');
      } else {
      mui(g, b, gc, 'chu-thich'); mui(g, a, gc + Math.PI, 'chu-thich');
      }
      if (ds.nhan && !ds.ngoai) {
        const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
        if (ngang) nhieuDong(g, mx, my + (ds.ben === 'duoi' ? co * .9 : -co * .9), ds.nhan, 'middle');
        else nhieuDong(g, mx + (ds.ben === 'trai' ? -o * .5 : o * .5), my - (ds.nhan.split('|').length - 1) * co * .65, ds.nhan, ds.ben === 'trai' ? 'end' : 'start');
      }
    }
    if (ds.r) {
      const [cx, cy, r, goc] = so(ds.r), a = goc * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
      const ngoai = [cx + (r + o * 1.2) * c, cy + (r + o * 1.2) * s], ben = c >= 0 ? 1 : -1, vai = [ngoai[0] + ben * o * .8, ngoai[1]];
      el('polyline', { points: pts([[cx, cy], ngoai, vai]), ...net('manh', 'chu-thich') }, g);
      mui(g, [cx + r * c, cy + r * s], a, 'chu-thich');
      if (ds.nhan) chu(g, vai[0] + ben * o * .3, vai[1], ds.nhan, ben > 0 ? 'start' : 'end');
    }
    if (ds.tamDau) {
      const [cx, cy, r, them] = so(ds.tamDau), L = r + (them || o * .8);
      el('line', { x1: cx - L, y1: cy, x2: cx + L, y2: cy, ...net('tam', 'tam') }, g);
      el('line', { x1: cx, y1: cy - L, x2: cx, y2: cy + L, ...net('tam', 'tam') }, g);
    }
    if (ds.chiTiet) {
      const [cx, cy, r] = so(ds.chiTiet);
      el('circle', { cx, cy, r, ...net('manh', 'chi-tiet') }, g);
      if (ds.ten) chu(g, cx + (r + o * .7) * .7071, cy - (r + o * .7) * .7071, ds.ten, 'middle');
    }
    if (ds.chu) { const [x, y] = so(ds.chu); nhieuDong(g, x, y, ds.nhan || '', ds.neo); }
    if (ds.cham) { const [cx, cy, r] = so(ds.cham); el('circle', { cx, cy, r: r || co * .45, fill: 'var(--sun)', 'data-loai': 'cham' }, g); }
  }

  // 4. Lấy hình học: nét lấy mẫu thành đoạn thẳng, chữ lấy khung bao
  const toCap = e => { let g = e; while (g.parentNode && !(g.parentNode.matches && g.parentNode.matches('svg.bp-hinh'))) g = g.parentNode; return g; };
  const r0 = main.getBoundingClientRect();
  const layChu = () => {
    const ra = [];
    for (const svg of hinh) for (const t of svg.querySelectorAll('text')) {
      const b = t.getBoundingClientRect();
      ra.push({ t: t.textContent, x: b.left - r0.left, y: b.top - r0.top, w: b.width, h: b.height, chu: toCap(t) });
    }
    for (const e of main.querySelectorAll('*')) {
      if (e.closest('svg')) continue;
      for (const n of e.childNodes) if (n.nodeType === 3 && n.textContent.trim()) {
        const rg = document.createRange(); rg.selectNodeContents(n);
        for (const b of rg.getClientRects()) ra.push({ t: n.textContent.trim().slice(0, 30), x: b.left - r0.left, y: b.top - r0.top, w: b.width, h: b.height, chu: e });
      }
    }
    for (const e of main.querySelectorAll('img')) { const b = e.getBoundingClientRect(); ra.push({ t: 'logo', x: b.left - r0.left, y: b.top - r0.top, w: b.width, h: b.height, chu: e }); }
    return ra;
  };
  const layNet = () => {
    const ra = [];
    for (const svg of hinh) for (const e of svg.querySelectorAll('path,line,polyline,polygon,circle,rect,ellipse')) {
      if (e.closest('clipPath')) continue;
      const loai = e.dataset.loai || 'vat';
      if (loai === 'gach') continue;
      const L = e.getTotalLength(), n = Math.max(2, Math.ceil(L / 3)), p = [], mt = e.getCTM();
      for (let i = 0; i <= n; i++) { const q = e.getPointAtLength(L * i / n), z = new DOMPoint(q.x, q.y).matrixTransform(mt); p.push([z.x, z.y]); }
      ra.push({ e, loai, chu: toCap(e), p, dau: [p[0], p[p.length - 1]] });
    }
    return ra;
  };

  // 5. Đường nối tự tìm đường: A* trên lưới bước o/2, phạt mỗi lần rẽ, tránh khung bao vật, khối và chữ
  if (tuyen.length) {
    const s = o / 2, nx = Math.floor((W - 2 * m) / s) + 1, ny = Math.floor((H - 2 * m) / s) + 1;
    const cam = new Uint8Array(nx * ny), dong = [new Int16Array(nx * ny), new Int16Array(nx * ny)], daVe = [];   // dong[0]: đường ngang đã đi qua ô, dong[1]: đường dọc
    const chan = (x, y, w, h, pad) => {
      for (let i = Math.max(0, Math.floor((x - pad - m) / s)); i <= Math.min(nx - 1, Math.ceil((x + w + pad - m) / s)); i++)
        for (let j = Math.max(0, Math.floor((y - pad - m) / s)); j <= Math.min(ny - 1, Math.ceil((y + h + pad - m) / s)); j++) cam[j * nx + i] = 1;
    };
    for (const n of layNet()) if (n.loai !== 'tam') for (const [x, y] of n.p) chan(x, y, 0, 0, s * .9);
    for (const t of layChu()) chan(t.x, t.y, t.w, t.h, s);
    const HUONG = { d: [1, 0], t: [-1, 0], n: [0, 1], b: [0, -1] }, DS = Object.values(HUONG);
    const key = (i, j, d) => (j * nx + i) * 5 + d + 1, tu = (i, j) => i >= 0 && j >= 0 && i < nx && j < ny;
    const gan2 = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]) < 2;
    for (const g of tuyen) {
      const [A, B] = diem(g.dataset.tuyen), oLuoi = p => [Math.round((p[0] - m) / s), Math.round((p[1] - m) / s)];
      const a = oLuoi(A), b = oLuoi(B), ra = HUONG[g.dataset.ra], vao = HUONG[g.dataset.vao];
      const tho = (i, j) => Math.hypot(i - a[0], j - a[1]) <= 3 || Math.hypot(i - b[0], j - b[1]) <= 3 || !cam[j * nx + i];
      const k0 = key(a[0], a[1], -1), gia = new Map([[k0, 0]]), truoc = new Map(), mo = [[0, 0, a[0], a[1], -1]];
      let het = null;
      while (mo.length) {
        let k = 0; for (let i = 1; i < mo.length; i++) if (mo[i][0] < mo[k][0]) k = i;
        const [, c, i, j, d] = mo.splice(k, 1)[0];
        if (c > (gia.get(key(i, j, d)) ?? 1e9)) continue;
        if (i === b[0] && j === b[1] && (!vao || (d >= 0 && DS[d][0] === vao[0] && DS[d][1] === vao[1]))) { het = key(i, j, d); break; }
        DS.forEach(([di, dj], nd) => {
          const ni = i + di, nj = j + dj;
          if (!tu(ni, nj) || !tho(ni, nj)) return;
          if (d < 0 && ra && (di !== ra[0] || dj !== ra[1])) return;
          if (d >= 0 && DS[d][0] === -di && DS[d][1] === -dj) return;
          const doc = dj !== 0 ? 1 : 0, cung = dong[doc][nj * nx + ni], ngang = dong[1 - doc][nj * nx + ni];
          const chung = id => id && (daVe[id - 1].some(q => gan2(q, A) || gan2(q, B)));   // cùng gốc hay cùng đích: được đi chung thân
          const them = (ngang ? 30 : 0) + (cung ? (chung(cung) ? .2 : 25) : 0);
          const nc = c + 1 + (d >= 0 && d !== nd ? 8 : 0) + them, kk = key(ni, nj, nd);
          if (nc < (gia.get(kk) ?? 1e9)) { gia.set(kk, nc); truoc.set(kk, key(i, j, d)); mo.push([nc + Math.abs(ni - b[0]) + Math.abs(nj - b[1]), nc, ni, nj, nd]); }
        });
      }
      let duong = [A, B];
      if (het !== null) {
        const o2 = [];
        for (let k = het; k !== undefined; k = truoc.get(k)) { const c = Math.floor(k / 5); o2.push([m + (c % nx) * s, m + Math.floor(c / nx) * s]); if (k === k0) break; }
        o2.reverse();
        for (let u = 1; u < o2.length; u++) {                            // ghi ô đã đi, theo hướng, để đường sau biết chỗ đi chung hay cắt
          const [p, q] = [o2[u - 1], o2[u]], doc = Math.abs(p[0] - q[0]) < .1 ? 1 : 0;
          for (const z of [p, q]) dong[doc][Math.round((z[1] - m) / s) * nx + Math.round((z[0] - m) / s)] = daVe.length + 1;
        }
        daVe.push([A, B]);
        // A, B lệch lưới: dời cả đoạn thẳng đầu và cuối về đúng hàng hay cột của A, B, để đoạn đầu và cuối vẫn vuông góc
        const doi = (dau, P) => {
          const idx = dau ? [...o2.keys()] : [...o2.keys()].reverse(), k0_ = idx[0], k1_ = idx[1];
          if (k1_ === undefined) return;
          const ngang = Math.abs(o2[k0_][1] - o2[k1_][1]) < .1, v0 = o2[k0_][ngang ? 1 : 0];
          for (const k of idx) { if (Math.abs(o2[k][ngang ? 1 : 0] - v0) > .1) break; o2[k][ngang ? 1 : 0] = P[ngang ? 1 : 0]; }
          o2[k0_] = [...P];
        };
        doi(true, A); doi(false, B);
        duong = o2.filter((p, i, a2) => i === 0 || i === a2.length - 1 ||
          !((Math.abs(a2[i - 1][0] - p[0]) < .1 && Math.abs(a2[i + 1][0] - p[0]) < .1) || (Math.abs(a2[i - 1][1] - p[1]) < .1 && Math.abs(a2[i + 1][1] - p[1]) < .1)));
      } else g.dataset.veLoi = 'Không tìm được đường nối';
      el('polyline', { points: pts(duong), ...net('manh', 'noi') }, g);
      if (g.dataset.mui) { const [p, q] = duong.slice(-2); mui(g, q, Math.atan2(q[1] - p[1], q[0] - p[0]), 'noi'); }
    }
  }

  // 6. Kiểm va chạm
  const N = layNet(), T = layChu(), loi = [], tol = Math.max(o * .6, 8), sat = Math.max(M * 2, 4);
  const ten = n => { const d = (n.chu && n.chu.dataset) || {}; return d.nhan ? `"${d.nhan.split('|')[0]}"` : d.bong ? `số ${d.bong}` : d.ten ? `vòng ${d.ten}` : d.kt ? `kích thước ${d.kt}` : d.tuyen ? `nối ${d.tuyen}` : (n.chu && n.chu.id ? '#' + n.chu.id : n.e.tagName); };
  const r = v => Math.round(v), gan = (p, q, k) => Math.hypot(p[0] - q[0], p[1] - q[1]) <= k;
  const cat = (a, b, c, d) => {                                       // giao điểm hai đoạn thẳng; song song thì bỏ qua
    const r1 = [b[0] - a[0], b[1] - a[1]], r2 = [d[0] - c[0], d[1] - c[1]], x = r1[0] * r2[1] - r1[1] * r2[0];
    if (Math.abs(x) < 1e-9) return null;
    const t = ((c[0] - a[0]) * r2[1] - (c[1] - a[1]) * r2[0]) / x, u = ((c[0] - a[0]) * r1[1] - (c[1] - a[1]) * r1[0]) / x;
    return t >= 0 && t <= 1 && u >= 0 && u <= 1 ? [a[0] + t * r1[0], a[1] + t * r1[1]] : null;
  };
  const CAM_CAT = { 'chu-thich': ['chu-thich', 'noi', 'chi-tiet'], noi: ['noi', 'vat', 'khoi', 'chi-tiet'], 'chi-tiet': ['khoi'], khoi: ['khoi'] };
  const camCat = (a, b) => (CAM_CAT[a.loai] || []).includes(b.loai) || (CAM_CAT[b.loai] || []).includes(a.loai);
  const daBao = new Set(), bao = (k, s) => { if (!daBao.has(k)) { daBao.add(k); loi.push(s); } };
  for (let i = 0; i < N.length; i++) for (let j = i + 1; j < N.length; j++) {
    const a = N[i], b = N[j];
    if (a.chu === b.chu || !camCat(a, b)) continue;
    if (a.loai === 'noi' && b.loai === 'noi' && a.dau.some(p => b.dau.some(q => gan(p, q, 2)))) continue;   // cùng gốc hay cùng đích
    outer: for (let u = 1; u < a.p.length; u++) for (let v = 1; v < b.p.length; v++) {
      const x = cat(a.p[u - 1], a.p[u], b.p[v - 1], b.p[v]);
      if (!x) continue;
      if ([a, b].some(n => (n.loai === 'noi' || n.loai === 'chu-thich') && n.dau.some(q => gan(q, x, tol)))) continue;
      bao(`${i}-${j}`, `${a.loai} ${ten(a)} cắt ${b.loai} ${ten(b)} tại ${r(x[0])},${r(x[1])}`); break outer;
    }
  }
  for (let i = 0; i < T.length; i++) {
    const t = T[i], x0 = t.x - sat, y0 = t.y - sat, x1 = t.x + t.w + sat, y1 = t.y + t.h + sat;
    for (const n of N) {
      const sinh = n.chu.dataset && Object.keys(n.chu.dataset).some(k => k !== 'veLoi');   // nhóm do blueprint.js sinh: chữ được nằm sát nét của chính nó
      if ((n.chu === t.chu && sinh) || (t.chu.contains && t.chu.contains(n.e) && t.chu !== n.chu)) continue;
      const q = n.p.find(([x, y]) => x > x0 && x < x1 && y > y0 && y < y1);
      if (q) bao('t' + i + '-' + N.indexOf(n), `Chữ "${t.t}" chạm nét ${n.loai} ${ten(n)} tại ${r(q[0])},${r(q[1])}`);
    }
    for (let j = i + 1; j < T.length; j++) {
      const u = T[j];
      if (t.chu === u.chu) continue;
      if (t.x < u.x + u.w && u.x < t.x + t.w && t.y < u.y + u.h && u.y < t.y + t.h) bao(`tt${i}-${j}`, `Chữ "${t.t}" đè chữ "${u.t}"`);
    }
  }
  if (veTo.includes('vien')) for (const n of N) {
    const q = n.p.find(([x, y]) => x < m - 1 || y < m - 1 || x > W - m + 1 || y > H - m + 1);
    if (q) bao('v' + N.indexOf(n), `Nét ${n.loai} ${ten(n)} vượt viền tại ${r(q[0])},${r(q[1])}`);
  }
  for (const g of main.querySelectorAll('[data-ve-loi]')) loi.push(`${g.dataset.veLoi}: ${g.dataset.tuyen}`);

  // độ phủ của bản vẽ và số chú thích, để máy kiểm nhắc khi ảnh trống
  let bx0 = 1e9, by0 = 1e9, bx1 = -1e9, by1 = -1e9;
  for (const n of N) if (['vat', 'khoi', 'noi', 'tam'].includes(n.loai)) for (const [x, y] of n.p) { bx0 = Math.min(bx0, x); by0 = Math.min(by0, y); bx1 = Math.max(bx1, x); by1 = Math.max(by1, y); }
  const phu = bx1 > bx0 ? (bx1 - bx0) * (by1 - by0) / ((W - 2 * m) * (H - 2 * m)) : 0;
  const chuThich = new Set(N.filter(n => n.loai === 'chu-thich').map(n => n.chu)).size;
  main.dataset.veKiem = JSON.stringify({ loi: loi.slice(0, 12), phu: Math.round(phu * 100) / 100, chu_thich: chuThich });
});

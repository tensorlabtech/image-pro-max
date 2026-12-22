/* Style isotype: CSS và bộ vẽ trong một file. Nhúng bằng <script src="{{PHONG_CACH}}/isotype/isotype.js"></script>. */
(function () {
  const s = document.createElement('style');
  s.textContent = `
/* Style Isotype (kiến thức: phong-cach/isotype/luat.md). Hình đếm kiểu Neurath và Arntz: mỗi hình một giá trị cố định,
   nhiều hơn thì thêm hình chứ không phóng to hình. Giấy trắng, hình phẳng một màu, chữ nhãn bên trái.
   Dùng: <main class="khung" data-style="isotype" style="--c-vua:…; --c-nho:…">, cuối trang thêm
   <script src="{{PHONG_CACH}}/isotype/isotype.js"></script>. */
[data-style="isotype"] {
  --m: calc(min(var(--rong), var(--cao)) / 14);
  --nen-is: var(--blue);
  background: var(--nen-is);
  color: #fff;
  padding: var(--m);
  position: relative;
  overflow: hidden;
}
/* Số lớn đi kèm hình đếm */
.is-so { font-size: var(--c-vua); font-weight: 450; line-height: .95; letter-spacing: -0.04em; }
/* Ô trắng cho logo bản màu trên nền vàng */
.is-o-logo { background: #fff; border-radius: 999px; padding: 18px 28px; display: inline-flex; }
.is-o-logo img { height: 40px; display: block; }
.is-tieu { font-size: var(--c-vua); font-weight: 500; line-height: 1.08; letter-spacing: -0.015em; }
.is-nho { font-size: var(--c-nho); font-weight: 400; line-height: 1.3; }
.is-nhan { font-size: var(--c-nho); font-weight: 600; line-height: 1.15; }
/* Bảng hình đếm: cột nhãn bên trái, cột hình bên phải */
.is-bang { display: grid; grid-template-columns: auto 1fr; column-gap: 40px; row-gap: 30px; align-items: center; }
/* Một hàng hình: <div class="is-hang" data-hinh="lich" data-so="4" [data-them="4"] [data-mau="blue"] style="--co:70px">.
   data-so có phần lẻ thì hình cuối bị cắt theo phần lẻ. data-them: số hình nhạt (phần có thể thêm, khi số là một khoảng). */
.is-hang { display: flex; flex-wrap: wrap; gap: var(--khe, 10px); align-items: flex-end; color: #fff; }
.is-hang[data-mau="blue"] { color: var(--blue); }
.is-hang[data-mau="ink"] { color: var(--ink); }
.is-hang[data-mau="sun"] { color: var(--sun); }
/* Nhạt: cùng màu, mờ đi, cho nhóm làm nền so sánh (trước, cách cũ) để màu đậm dành cho chỗ cần nhấn */
.is-hang[data-nhat] .is-hinh, .is-hinh.vien { opacity: var(--nhat-do, .3); color: var(--mau-nhat, currentColor); }
.is-hinh { width: var(--co, 64px); height: var(--co, 64px); display: block; flex: none; }
.is-chu-giai { display: flex; align-items: center; gap: 14px; }
.is-chu-giai .is-hinh { --co: 40px; }
`;
  const l = [...document.querySelectorAll('link[rel=stylesheet]')].pop();
  if (l) l.after(s); else document.head.prepend(s);
})();

/* Bộ hình đếm cho style Isotype. Hình phẳng, nhìn thẳng, không phối cảnh, vẽ trong ô 100×100.
   <div class="is-hang" data-hinh="TÊN" data-so="N" [data-them="M"]> sinh N hình đặc (phần lẻ thì cắt hình cuối)
   và M hình nhạt. data-tong="T": vẽ đủ T ô, N ô đầu đặc, phần còn lại nhạt (cho "còn lại bao nhiêu trên tổng"). <span class="is-hinh-1" data-hinh="TÊN"></span> sinh đúng một hình (cho chú giải).
   Hình có sẵn: nguoi, lich, dong-ho, tien, giay, may. Thêm hình: thêm một đường vào HINH, dùng fill-rule evenodd để khoét lỗ. */
(function () {
  const tron = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
  const hcn = (x, y, w, h) => `M${x} ${y}h${w}v${h}h${-w}Z`;
  const HINH = {
    nguoi: tron(50, 17, 15) + 'M27 37H73C79 37 82 41 82 47V68H70V100H55V74H45V100H30V68H18V47C18 41 21 37 27 37Z',
    lich: hcn(10, 16, 80, 78) + hcn(20, 44, 16, 14) + hcn(42, 44, 16, 14) + hcn(64, 44, 16, 14) + hcn(20, 68, 16, 14) + hcn(42, 68, 16, 14) + hcn(64, 68, 16, 14) + hcn(25, 4, 10, 20) + hcn(65, 4, 10, 20),
    'dong-ho': tron(50, 56, 43) + 'M45 26H55V52L71 62L66 70L45 58Z' + hcn(41, 0, 18, 10) + hcn(46, 8, 8, 6),
    tien: hcn(4, 24, 92, 52) + tron(50, 50, 13) + hcn(12, 32, 10, 8) + hcn(78, 60, 10, 8),
    giay: 'M18 4H62L84 26V96H18Z' + hcn(28, 40, 46, 7) + hcn(28, 56, 46, 7) + hcn(28, 72, 30, 7),
    may: hcn(4, 12, 92, 66) + hcn(13, 21, 74, 48) + 'M40 78H60V88H74V96H26V88H40Z',
  };
  const NS = 'http://www.w3.org/2000/svg';
  // Hình dẹt (tờ tiền) chỉ lấy dải giữa của ô 100×100 để không thừa khoảng trống trên dưới
  const DAI = { tien: [20, 60] };
  const ve = (ten, phan, vien) => {
    const s = document.createElementNS(NS, 'svg'), [y0, cao] = DAI[ten] || [0, 100];
    s.setAttribute('viewBox', `0 ${y0} ${100 * phan} ${cao}`);
    s.setAttribute('class', 'is-hinh' + (vien ? ' vien' : ''));
    if (phan < 1) s.style.width = `calc(var(--co, 64px) * ${phan})`;
    if (cao < 100) s.style.height = `calc(var(--co, 64px) * ${cao / 100})`;
    const p = document.createElementNS(NS, 'path');
    p.setAttribute('d', HINH[ten]); p.setAttribute('fill', 'currentColor'); p.setAttribute('fill-rule', 'evenodd');
    s.appendChild(p); return s;
  };
  // Hình nửa đặc nửa nhạt: phần đặc theo tỉ lệ, phần còn lại nhạt, chồng lên nhau trong cùng một ô
  const ghep = (ten, phan) => {
    const o = document.createElement('span'); o.style.cssText = 'position:relative;display:block;flex:none;width:var(--co,64px);height:var(--co,64px)';
    const a = ve(ten, 1, true), b = ve(ten, phan); a.style.position = b.style.position = 'absolute'; a.style.left = b.style.left = '0';
    o.append(a, b); return o;
  };
  for (const h of document.querySelectorAll('.is-hang[data-hinh]')) {
    const ten = h.dataset.hinh, so = +h.dataset.so || 0, them = +h.dataset.them || 0, tong = +h.dataset.tong || 0;
    const nguyen = Math.floor(so + 1e-9), le = so - nguyen;
    for (let i = 0; i < nguyen; i++) h.appendChild(ve(ten, 1));
    if (le > 0.02) h.appendChild(tong ? ghep(ten, le) : ve(ten, le));
    for (let i = 0; i < them; i++) h.appendChild(ve(ten, 1, true));
    if (tong) for (let i = Math.ceil(so - 1e-9); i < tong; i++) h.appendChild(ve(ten, 1, true));
  }
  for (const h of document.querySelectorAll('.is-hinh-1[data-hinh]')) { const s = ve(h.dataset.hinh, 1, h.dataset.vien === '1'); if (h.getAttribute('style')) s.setAttribute('style', h.getAttribute('style')); h.replaceWith(s); }
})();

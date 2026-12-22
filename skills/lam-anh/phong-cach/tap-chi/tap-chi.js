/* Style tap-chi: CSS và bộ vẽ trong một file. Nhúng bằng <script src="{{PHONG_CACH}}/tap-chi/tap-chi.js"></script>. */
(function () {
  const s = document.createElement('style');
  s.textContent = `
/* Style Tạp chí (kiến thức: phong-cach/tap-chi/luat.md). Chữ có chân Fraunces cho tiêu đề, Google Sans Flex cho chữ nhỏ,
   giấy trắng hoặc kem, mực đen, một màu nhấn. Dùng: <main class="khung" data-style="tap-chi" style="--c-vua:…; --c-nho:…">. */
@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..600;1,9..144,300..600&display=block');

[data-style="tap-chi"] {
  --m: calc(min(var(--rong), var(--cao)) / 12);
  --giay-tc: #FFFFFF;
  background: var(--giay-tc);
  color: var(--ink);
  padding: var(--m);
}
.tc-serif { font-family: 'Fraunces', serif; font-variation-settings: 'opsz' 144, 'SOFT' 0, 'WONK' 0; }
.tc-tieu { font-family: 'Fraunces', serif; font-variation-settings: 'opsz' 144; font-size: var(--c-vua); font-weight: 360; line-height: 1.04; letter-spacing: -0.02em; }
.tc-tieu em, .tc-serif em { font-style: italic; }
.tc-nhan { font-size: var(--c-nho); font-weight: 500; letter-spacing: .12em; text-transform: uppercase; }
.tc-nho { font-size: var(--c-nho); font-weight: 400; line-height: 1.35; }
.tc-than { font-family: 'Fraunces', serif; font-variation-settings: 'opsz' 14; font-size: var(--c-nho); font-weight: 400; line-height: 1.45; }
.tc-ke { border: 0; border-top: 2px solid var(--ink); }
.tc-ke.manh { border-top-width: 1px; }
/* Chữ hoa đầu đoạn: cao ba dòng */
.tc-hoa-dau::first-letter { font-family: 'Fraunces', serif; font-variation-settings: 'opsz' 144; float: left; font-size: 4.1em; line-height: .82; font-weight: 340; padding: .06em .08em 0 0; color: var(--blue); }
/* Vạch dạ quang dưới một cụm chữ: Sun theo luật thương hiệu */
.tc-da-quang { text-decoration: underline; text-decoration-color: var(--sun); text-decoration-thickness: .3em; text-underline-offset: -.32em; text-decoration-skip-ink: none; }
`;
  const l = [...document.querySelectorAll('link[rel=stylesheet]')].pop();
  if (l) l.after(s); else document.head.prepend(s);
})();

/* Style chu-dong: CSS và bộ vẽ trong một file. Nhúng bằng <script src="{{PHONG_CACH}}/chu-dong/chu-dong.js"></script>. */
(function () {
  const s = document.createElement('style');
  s.textContent = `
/* Style Chữ động (kinetic type) (kiến thức: phong-cach/chu-dong/luat.md). Chữ là hình chính: kéo giãn, lặp lại,
   đổi dần độ rộng và độ đậm, cắt mép. Dùng các trục của Google Sans Flex (wdth 25–151, wght 1–1000, ROND).
   Dùng: <main class="khung" data-style="chu-dong" style="--c-nho:…">, cuối trang thêm <script src="{{PHONG_CACH}}/chu-dong/chu-dong.js"></script>. */
[data-style="chu-dong"] {
  --m: calc(min(var(--rong), var(--cao)) / 14);
  --nen-cd: var(--blue);
  background: var(--nen-cd);
  color: #fff;
  padding: var(--m);
  position: relative;
  overflow: hidden;
}
.cd-nho { font-size: var(--c-nho); font-weight: 450; line-height: 1.3; }
.cd-nhan { font-size: var(--c-nho); font-weight: 600; letter-spacing: .02em; }
/* Hàng chữ lặp: <div class="cd-lap" data-chu="nhỏ" data-lan="7" data-wdth="25,151" data-wght="120,900"
   data-co="40,220" [data-cuoi="thắng"] [data-mau-cuoi="sun"]> sinh 7 dòng, trục đổi dần từ dòng đầu tới dòng cuối. */
.cd-lap { display: flex; flex-direction: column; line-height: .92; }
.cd-lap > span { display: block; white-space: nowrap; letter-spacing: -0.02em; }
/* Chữ kéo: <div class="cd-keo" data-rong="900" [data-cao="400"]> co giãn chữ cho vừa khung đã cho */
.cd-keo { display: inline-block; white-space: nowrap; transform-origin: 0 0; line-height: 1; }
.cd-logo { height: 46px; display: block; }
`;
  const l = [...document.querySelectorAll('link[rel=stylesheet]')].pop();
  if (l) l.after(s); else document.head.prepend(s);
})();

/* Bộ chữ động. Chạy sau khi font tải xong.
   cd-lap: sinh N dòng chữ, độ rộng (wdth), độ đậm (wght), cỡ (co) đổi tuyến tính từ giá trị đầu tới giá trị cuối;
     data-cuoi thay chữ dòng cuối, data-mau-cuoi tô màu dòng cuối (sun, blue, ink, cream, trang).
   cd-keo: đo chữ rồi co giãn theo hai chiều cho vừa data-rong × data-cao (px), như chữ bị kéo trên máy photocopy. */
document.fonts.ready.then(function () {
  const MAU = { sun: 'var(--sun)', blue: 'var(--blue)', ink: 'var(--ink)', cream: 'var(--cream)', trang: '#fff' };
  const cap = (s, a) => (s || a).split(',').map(Number);
  for (const h of document.querySelectorAll('.cd-lap')) {
    const n = +(h.dataset.lan || 6), w = cap(h.dataset.wdth, '100,100'), g = cap(h.dataset.wght, '400,400'), c = cap(h.dataset.co, '60,60');
    for (let i = 0; i < n; i++) {
      const t = n === 1 ? 1 : i / (n - 1), s = document.createElement('span');
      s.textContent = i === n - 1 && h.dataset.cuoi ? h.dataset.cuoi : h.dataset.chu;
      s.style.fontStretch = (w[0] + (w[1] - w[0]) * t) + '%';
      s.style.fontWeight = Math.round(g[0] + (g[1] - g[0]) * t);
      s.style.fontSize = (c[0] + (c[1] - c[0]) * t) + 'px';
      if (i === n - 1 && h.dataset.mauCuoi) s.style.color = MAU[h.dataset.mauCuoi];
      h.appendChild(s);
    }
  }
  for (const h of document.querySelectorAll('.cd-keo')) {
    const r = h.getBoundingClientRect(), W = +h.dataset.rong || r.width, H = +h.dataset.cao || r.height;
    h.style.transform = `scale(${W / r.width}, ${H / r.height})`;
    h.style.width = r.width + 'px'; h.style.height = r.height + 'px';
    const o = h.parentElement; if (o && o.classList.contains('cd-o-keo')) { o.style.width = W + 'px'; o.style.height = H + 'px'; }
  }
});

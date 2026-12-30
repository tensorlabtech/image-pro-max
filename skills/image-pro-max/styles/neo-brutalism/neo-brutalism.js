/* Style neo-brutalism: CSS and drawing code in one file. Load with <script src="{{STYLES}}/neo-brutalism/neo-brutalism.js"></script>. */
(function () {
  const s = document.createElement('style');
  s.textContent = `
/* Neo-brutalism style (knowledge: styles/neo-brutalism/notes.md). Thick ink outlines, hard offset shadows with no blur,
   bright flat colors, big block type, shapes slightly rotated as if stuck on by hand. The hard offset shadow is the core of the style.
   Use: <main class="frame" data-style="neo-brutalism" style="--size-m:…; --size-s:…">, shapes in <svg class="nb-art">,
   and at the end of the page <script src="{{STYLES}}/neo-brutalism/neo-brutalism.js"></script>. */
[data-style="neo-brutalism"] {
  --m: calc(min(var(--width), var(--height)) / 14);
  --border: 7px;
  --offset: 14px;
  --bg-nb: var(--accent);
  background: var(--bg-nb);
  color: var(--on-accent);
  padding: var(--m);
  position: relative;
  overflow: hidden;
}
.nb-art { position: absolute; left: 0; top: 0; width: 100%; height: 100%; overflow: visible; }
/* Block type: wide, bold, tight lines */
.nb-block { font-stretch: 112%; font-weight: 760; line-height: 1.05; letter-spacing: -0.02em; text-transform: uppercase; }
.nb-small { font-size: var(--size-s); font-weight: 520; line-height: 1.3; }
/* Label: text in a thick-outlined box with a hard shadow */
.nb-label { position: absolute; display: inline-block; background: #fff; color: var(--ink); border: var(--border) solid var(--ink); box-shadow: var(--offset) var(--offset) 0 var(--ink); padding: .18em .4em .12em; }
.nb-label.primary { background: var(--primary); color: var(--on-primary); }
.nb-label.accent { background: var(--accent); color: var(--on-accent); }
.nb-label.light { background: var(--light); }
.nb-logo { position: absolute; background: #fff; border: var(--border) solid var(--ink); box-shadow: var(--offset) var(--offset) 0 var(--ink); padding: 18px 26px; }
/* Covers the hairline a rotated box leaves between its border and its shadow */
.nb-label, .nb-logo { outline: 2px solid var(--ink); outline-offset: -1px; }
.nb-logo img { height: 46px; display: block; }
`;
  const l = [...document.querySelectorAll('link[rel=stylesheet]')].pop();
  if (l) l.after(s); else document.head.prepend(s);
})();

/* Hard shadows for SVG shapes in the Neo-brutalism style. Every shape with data-shadow inside <svg class="nb-art"> gets an
   ink-colored copy offset down and to the right (data-shadow="14" is the offset, default 14) placed right behind it, and a
   thick ink outline (data-border changes its width, default 7). Shapes without data-shadow stay as they are.
   The offset and the outline are measured on the final image: rotating, flipping or scaling a shape or any group around it
   does not turn the shadow or change its size.
   An object made of several shapes: put data-shadow on the <g> that holds them. The whole object gets one shadow, and every
   shape inside gets the outline unless it has its own stroke attribute (stroke="none" for a part without one). */
document.fonts.ready.then(function () {
  const SHAPES = 'path,rect,circle,ellipse,polygon,polyline,line,text';
  const size = m => Math.sqrt(Math.abs(m.a * m.d - m.b * m.c)) || 1;
  const drawn = x => !x.closest('clipPath,mask,pattern,defs');
  for (const svg of document.querySelectorAll('svg.nb-art')) {
    const toSvg = svg.getScreenCTM().inverse();
    for (const h of svg.querySelectorAll('[data-shadow]')) {
      if (h.parentNode.closest('[data-shadow]')) continue;   // already inside an object that has a shadow
      const d = +(h.dataset.shadow || 14), v = +(h.dataset.border || 7), group = h.tagName.toLowerCase() === 'g';
      const parts = e => group ? [...e.querySelectorAll(SHAPES)].filter(drawn) : [e];
      const widths = parts(h).map(x => v / size(toSvg.multiply(x.getScreenCTM())));
      const around = toSvg.multiply(h.parentNode.getScreenCTM()).inverse();
      const dx = (around.a + around.c) * d, dy = (around.b + around.d) * d;
      const b = h.cloneNode(true);
      b.removeAttribute('data-shadow'); b.removeAttribute('id');
      parts(b).forEach((x, i) => {
        x.removeAttribute('data-shadow'); x.removeAttribute('id');
        x.style.removeProperty('fill'); x.style.removeProperty('stroke');
        if (x.getAttribute('fill') !== 'none') x.setAttribute('fill', 'var(--ink)');
        if (!group || !x.hasAttribute('stroke')) x.setAttribute('stroke-width', widths[i]);
        if (x.getAttribute('stroke') !== 'none') x.setAttribute('stroke', 'var(--ink)');
        x.setAttribute('stroke-linejoin', 'round');
      });
      b.setAttribute('transform', `translate(${dx} ${dy}) ${h.getAttribute('transform') || ''}`);
      h.parentNode.insertBefore(b, h);
      parts(h).forEach((x, i) => {
        if (group && x.hasAttribute('stroke')) return;
        x.setAttribute('stroke', 'var(--ink)'); x.setAttribute('stroke-width', widths[i]); x.setAttribute('stroke-linejoin', 'round');
      });
    }
  }
});

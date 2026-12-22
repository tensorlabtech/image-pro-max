/* Style glass: CSS and drawing code in one file. Load with <script src="{{STYLES}}/glass/glass.js"></script>. */
(function () {
  const s = document.createElement('style');
  s.textContent = `
/* Glass style (knowledge: styles/glass/notes.md). Clear, thick glass laid over a flat, bold picture: the glass bends
   what is under it, hardest at the rim, with thin colored fringes and a bright edge.
   Use: <main class="frame" data-style="glass" style="--size-m:…; --size-s:…">
          <div class="gl-under">…the flat picture: big type, shapes…</div>
          <div class="gl-lens" style="left:…; top:…; width:…; height:…"></div>   (one or more)
          <div class="gl-top">…text that must stay sharp…</div>
        </main> */
[data-style="glass"] { --gl-bg: var(--light); background: var(--gl-bg); color: var(--ink); overflow: hidden; }
.gl-under, .gl-top { position: absolute; inset: 0; }
.gl-under { background: var(--gl-bg); }
.gl-top { padding: var(--margin); pointer-events: none; z-index: 3; }
.gl-title { font-size: var(--size-m); font-weight: 500; line-height: 1.02; letter-spacing: -0.03em; }
.gl-small { font-size: var(--size-s); line-height: 1.35; }

/* The glass: a circle by default; give it a border-radius for a slab or a pill. --gl-power bends more or less (default 1),
   --gl-zoom magnifies the middle (default 1.25). The rim light and the shadow are drawn on top. */
.gl-lens { position: absolute; z-index: 2; border-radius: 50%; overflow: hidden; isolation: isolate;
  box-shadow: 0 calc(var(--height) * .03) calc(var(--height) * .05) color-mix(in oklab, var(--dark) 22%, transparent); }
.gl-lens > .gl-view { position: absolute; inset: 0; overflow: hidden; background: var(--gl-bg); }
.gl-lens > .gl-view > .gl-under { inset: auto; }
.gl-lens::after { content: ''; position: absolute; inset: 0; border-radius: inherit; pointer-events: none;
  box-shadow: inset 0 0 0 1.5px color-mix(in oklab, white 70%, transparent),
              inset 3px 4px 2px -1px color-mix(in oklab, white 85%, transparent),
              inset -6px -8px 14px -6px color-mix(in oklab, var(--dark) 30%, transparent),
              inset 0 0 calc(var(--gl-edge, 30px) * 1.2) color-mix(in oklab, white 18%, transparent);
  background: radial-gradient(60% 45% at 30% 18%, color-mix(in oklab, white 28%, transparent), transparent 70%); }
.gl-lens.gl-dark::after { box-shadow: inset 0 0 0 1.5px color-mix(in oklab, white 55%, transparent),
              inset 3px 4px 2px -1px color-mix(in oklab, white 75%, transparent),
              inset -6px -8px 14px -6px color-mix(in oklab, black 50%, transparent); }
`;
  const l = [...document.querySelectorAll('link[rel=stylesheet]')].pop();
  if (l) l.after(s); else document.head.prepend(s);
})();

/* Refraction: each lens gets a copy of .gl-under lined up with the original, seen through an SVG displacement map
   drawn for its shape. Red, green and blue are bent by slightly different amounts, which gives the colored fringe. */
document.fonts.ready.then(function () {
  const main = document.querySelector('[data-style="glass"]');
  const under = main && main.querySelector(':scope > .gl-under');
  if (!main || !under) return;
  const NS = 'http://www.w3.org/2000/svg';
  const defs = document.createElementNS(NS, 'svg');
  defs.setAttribute('width', 0); defs.setAttribute('height', 0); defs.style.position = 'absolute';
  main.appendChild(defs);
  const box = main.getBoundingClientRect();
  [...main.querySelectorAll('.gl-lens')].forEach(function (lens, i) {
    const r = lens.getBoundingClientRect();
    const W = Math.round(r.width), H = Math.round(r.height);
    const cs = getComputedStyle(lens);
    const power = parseFloat(cs.getPropertyValue('--gl-power')) || 1;
    const zoom = parseFloat(cs.getPropertyValue('--gl-zoom')) || 1.25;
    const rad = Math.min(parseFloat(cs.borderTopLeftRadius) || 0, W / 2, H / 2);
    const round = cs.borderTopLeftRadius.trim().endsWith('%') && parseFloat(cs.borderTopLeftRadius) >= 50;
    const edge = Math.min(W, H) * (round ? .5 : .22);
    lens.style.setProperty('--gl-edge', Math.round(edge * .4) + 'px');
    /* The map: for each point, where to look. Middle: closer to the centre (magnified). Near the rim: further out,
       the way thick glass bends at its edge. The copy under the glass is drawn wider than the glass by M on every
       side, so what the rim reaches for is really there. */
    const bendMax = edge * 1.05 * power, M = Math.ceil(bendMax + 4), VW = W + 2 * M, VH = H + 2 * M;
    const N = 2, cw = VW * N, chh = VH * N, dx = new Float32Array(cw * chh), dy = new Float32Array(cw * chh);
    const sdf = function (x, y) { /* distance inside the glass shape (a rounded rectangle), positive inside */
      const qx = Math.abs(x - W / 2) - (W / 2 - rad), qy = Math.abs(y - H / 2) - (H / 2 - rad);
      return -(Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - rad);
    };
    let maxOff = 1;
    for (let py = 0; py < chh; py++) for (let px = 0; px < cw; px++) {
      const x = px / N - M, y = py / N - M, k = py * cw + px, inside = sdf(x, y);
      if (inside <= 0) continue;
      const t = Math.max(0, 1 - inside / edge);                    /* 0 deep inside, 1 at the rim */
      const ex = sdf(x + .5, y) - sdf(x - .5, y), ey = sdf(x, y + .5) - sdf(x, y - .5);
      const len = Math.hypot(ex, ey) || 1, nx = -ex / len, ny = -ey / len; /* outward normal */
      const bend = Math.pow(t, 3) * bendMax;
      dx[k] = nx * bend - (x - W / 2) * (1 - 1 / zoom);
      dy[k] = ny * bend - (y - H / 2) * (1 - 1 / zoom);
      maxOff = Math.max(maxOff, Math.abs(dx[k]), Math.abs(dy[k]));
    }
    const c = document.createElement('canvas'); c.width = cw; c.height = chh;
    const g = c.getContext('2d'), img = g.createImageData(cw, chh), d = img.data;
    for (let k = 0; k < cw * chh; k++) {
      d[k * 4] = 128 + dx[k] / maxOff * 127; d[k * 4 + 1] = 128 + dy[k] / maxOff * 127; d[k * 4 + 2] = 128; d[k * 4 + 3] = 255;
    }
    g.putImageData(img, 0, 0);
    const id = 'gl-f' + i, S = maxOff * 2;
    const f = document.createElementNS(NS, 'filter');
    f.setAttribute('id', id); f.setAttribute('filterUnits', 'userSpaceOnUse'); f.setAttribute('primitiveUnits', 'userSpaceOnUse');
    f.setAttribute('x', 0); f.setAttribute('y', 0); f.setAttribute('width', VW); f.setAttribute('height', VH);
    f.setAttribute('color-interpolation-filters', 'sRGB');
    const ch = (m, name) => `<feColorMatrix in="SourceGraphic" type="matrix" values="${m} 0 0 0 1 0" result="${name}"/>`;
    const dm = (inp, sc, name) => `<feDisplacementMap in="${inp}" in2="map" scale="${sc}" xChannelSelector="R" yChannelSelector="G" result="${name}"/>`;
    f.innerHTML = `<feImage href="${c.toDataURL()}" x="0" y="0" width="${VW}" height="${VH}" preserveAspectRatio="none" result="map"/>`
      + ch('1 0 0 0 0  0 0 0 0 0  0 0 0 0 0 ', 'r') + ch('0 0 0 0 0  0 1 0 0 0  0 0 0 0 0 ', 'g') + ch('0 0 0 0 0  0 0 0 0 0  0 0 1 0 0 ', 'b')
      + dm("r", S * .95, "rd") + dm('g', S, 'gd') + dm("b", S * 1.06, "bd")
      + '<feBlend in="rd" in2="gd" mode="screen" result="rg"/><feBlend in="rg" in2="bd" mode="screen"/>';
    defs.appendChild(f);
    const view = document.createElement('div'); view.className = 'gl-view';
    view.style.inset = (-M) + 'px';
    const copy = under.cloneNode(true);
    copy.removeAttribute('id'); copy.dataset.copy = ''; copy.setAttribute('aria-hidden', 'true');
    copy.style.width = box.width + 'px'; copy.style.height = box.height + 'px';
    copy.style.left = (box.left - r.left + M) + 'px'; copy.style.top = (box.top - r.top + M) + 'px';
    view.appendChild(copy); view.style.filter = `url(#${id})`;
    lens.prepend(view);
  });
});

# Neo-brutalism

Neo-brutalist poster images: thick ink outlines, hard shadows offset down and to the right with no blur, bright flat colors, big bold uppercase type, pieces slightly rotated as if stuck on by hand, a few stars and arrows. Suits fun, strong, clear images: one simple idea that has to stand out in a feed, a short list, a two-sided comparison.

The hard offset shadow is the core of this style.

## Why neo-brutalism stands out

- **Thick outlines and hard shadows** make each piece look like a cut-out stuck onto the page, with real thickness, without soft drop shadows or perspective.
- **Bright flat colors, high contrast**, few colors: one background, two or three fill colors, black ink for outlines.
- **Type is a block.** Bold, wide uppercase type set inside outlined labels; type and shapes follow the same rules.
- **Slightly off, slightly turned.** Pieces are rotated a few degrees and stacked out of line, as if made by hand, so it does not look like a user interface.
- **Real objects.** The metaphor is a simple object (tape, a stamp, a brick) drawn as thick-outlined blocks.

## Rules, with any brand

- The shadow is always solid, ink-colored and offset in the same direction across the whole image; no blur, no mixed directions.
- Neo-brutalism is a web UI trend, so images easily end up looking like a web page: avoid straight, even rows of cards, buttons, navigation bars. Stack pieces on top of each other, rotate them, make their sizes clearly different.
- One big object and one big line of type. Extra labels compete with both; two or three at most.

## With the sample brand (TensorLab)

- Accent, light or primary background. The logo sits in a white box with a thick outline and a hard shadow (`.nb-logo`), which keeps to the rule of the logo on white.
- Use the brand's real wording.

## Building blocks

CSS in [`neo-brutalism.js`](neo-brutalism.js): `.nb-art` (SVG layer over the whole image), `.nb-block` (uppercase block type), `.nb-small`, `.nb-label` (thick-outlined label with a hard shadow; `.primary`, `.accent`, `.light`), `.nb-logo`. Variables `--border` (outline width), `--offset` (shadow offset), `--bg-nb` (background); text sizes from `--size-m` and `--size-s` on `main`.

[`neo-brutalism.js`](neo-brutalism.js): SVG shapes with `data-shadow` get a thick ink outline and a hard offset shadow (`data-shadow="14"` is the offset, `data-border` is the outline width). The offset is measured on the final image, so rotating a shape or its group does not turn the shadow.

**An object made of several shapes** (a pencil, a brush, a machine) goes in one `<g data-shadow="16">`: the whole object gets one shadow and every part gets the outline. Give a part `stroke="none"` if it needs no outline.

## Mistakes seen

- Four commitments laid out as four small, evenly spaced cards looked like a list on a website; stacked as a tower of four big bricks, touching and slightly off, they became an object.
- A pencil drawn with a shadow on each part, inside a rotated group: the shadow came out up and to the left and the tip looked doubled. One object, one shadow on its `<g>`.
- A black pencil lead on a black shadow: the two merge and the tip looks doubled again. Give a pointed or thin end a color, never ink.
- One side of an object painted the same color as the background: it reads as a hole. Every part needs a fill that differs from what is behind it.
- A long label wrapping inside a narrow box crams the uppercase lines together; keep labels short so they stay on one line.

## Example

- [`examples/approve.html`](examples/approve.html): yellow background, a blue "AI suggests" label, a thick white arrow, a round stamp with a check mark, a "You approve" label.

Other images made (description only):

- Light background, a tower of four bricks as four commitments, the bottom brick "The data is in the client's name".
- Landscape image on a blue background, two software blocks with a gap between them, a strip of striped tape stuck across the gap, "The break is between them."

## Sources

- General knowledge of neo-brutalism in graphic and interface design 2022–2025 (thick black outlines, hard offset shadows, saturated flat colors, block type). No specific source was re-read for this write-up.

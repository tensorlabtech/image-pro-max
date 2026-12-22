# Glass

Thick, clear glass laid over a flat, bold picture: a lens, a few bubbles, a rounded bar. The glass is only interesting because of what it does to what lies under it: it magnifies the middle, bends and squeezes things at its rim, splits a thin fringe of color there and catches a bright edge. Good for "look closer", seeing something clearly, a detail that matters, AI and software topics; a short line or one word with the glass as the picture.

Learned from liquid-glass posters and type work on Behance (a lens over a line of type, glass rings over big type, bubbles over a bold glyph, glass bars over stripes) and from how Apple describes Liquid Glass (a material that reflects and refracts what is around it, with specular highlights that follow the light).

## Why it looks good

- **Something to bend.** The best pieces put the glass over something flat, bold and regular: big type, stripes, a grid, a single shape. Lines that run straight outside and curve inside are what tell the eye "glass". Over an empty background the glass disappears.
- **The rim does the work.** The middle is calm and a little magnified; the last part toward the edge squeezes and pulls the image outward, and red and blue separate there by a hair. That edge is where it looks real.
- **Light on the edge.** A thin bright line along the rim, a soft highlight on the side facing the light, a slightly darker edge opposite, and a soft shadow under the glass on light grounds.
- **Few pieces.** One big lens, one bar, or a small family of bubbles in different sizes. Lots of identical glass panels is the frosted "glassmorphism" look, which has become a cliché.
- **Clear, not frosted.** The glass stays sharp and transparent. A blurred, milky panel on a purple gradient is a different and tired look.
- **Calm ground.** Off-white or one dark color, with the picture under the glass in the brand colors.

## What stays and what changes

Stays: clear glass, a flat bold picture under it, bending strongest at the rim, a bright edge.

Changes: the shape of the glass (circle, bubbles, a pill or a rounded slab), what lies under it (type, stripes, tiles, a brand shape), light or dark ground, how strongly it bends (`--gl-power`) and magnifies (`--gl-zoom`).

Text that must be read sits outside the glass, or the glass covers only part of it; reading through the rim is hard.

## With the sample brand (TensorLab)

- Stripes, tiles or a big word in the primary blue under the glass; yellow for one small detail; light paper or the dark navy ground.
- Metaphors that fit what TensorLab says: looking closer at the gaps between tools, seeing the same data more clearly.

## Building blocks

[`glass.js`](glass.js):

- `.gl-under` the flat picture under the glass (fills the frame). Draw everything that should be bent in here.
- `.gl-lens` a piece of glass, placed with `left`, `top`, `width`, `height`; round by default, give it a `border-radius` for a bar or a slab. `--gl-power` and `--gl-zoom` tune it. `.gl-dark` for glass on a dark ground.
- `.gl-top` the layer above the glass for text and the logo, which stay sharp. `.gl-title`, `.gl-small`.
- Set `--gl-bg` on the frame for the ground color.

How it works: each lens gets a copy of `.gl-under` lined up with the original and seen through an SVG displacement map drawn for its shape; red, green and blue are bent by slightly different amounts for the fringe. It needs Chrome, which the render script uses.

## Examples

- [`examples/slab.html`](examples/slab.html): a thick glass bar across blue stripes, bending them at its rounded ends; "Look at what sits between your tools."

Other images made while building the style (description only):

- A lens over a row of four app-like tiles, magnifying the space between two of them; "The time goes between the tools."
- Four bubbles of different sizes over a blue disc crossed by a yellow bar, on navy; "Same data, a clearer look."
- The stripes and bar with a Vietnamese line, "Nhìn rõ chỗ hở giữa các công cụ", to check the diacritics.

## Sources

- Behance: Cuong Nguyen, "OCT_2X26 | Motion Posters" (a lens over a line of type); "Liquid Glass Texture Pack" cover (glass rings over big type); Ben Fearnley, "Type & Distortion" (bubbles over a bold glyph); Sandy X, "Liquid Glass" (rings over a gradient).
- Apple Newsroom, June 2025, "Apple introduces a delightful and elegant new software design": Liquid Glass reflects and refracts its surroundings, reacts to movement with specular highlights.
- ekino, "Liquid glass in CSS and SVG" (Medium): building refraction with an SVG displacement map.

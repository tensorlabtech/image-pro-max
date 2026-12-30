# Image Pro Max

**English** · [Tiếng Việt](README.vi.md)

A skill for Claude Code, Codex and Gemini CLI that makes still images in code: social posts, posters, covers, thumbnails, one-page slides. Each image follows one of many graphic styles, so it looks designed rather than AI-generated. Colors, font and logo come from a small brand file, or a neutral default if you have none.

[![License: MIT](https://img.shields.io/badge/license-MIT-036AE5)](LICENSE)
[![Check the examples](https://github.com/tensorlabtech/image-pro-max/actions/workflows/check.yml/badge.svg)](https://github.com/tensorlabtech/image-pro-max/actions/workflows/check.yml)
[![Claude Code plugin](https://img.shields.io/badge/Claude%20Code-plugin-0A1A3A)](#install)
[![Codex](https://img.shields.io/badge/Codex-skill-0A1A3A)](#install)
[![Gemini CLI](https://img.shields.io/badge/Gemini%20CLI-skill-0A1A3A)](#install)

![The styles of Image Pro Max](docs/overview.png)

## Quick start

Paste this repo's link into Claude Code, Codex or Gemini CLI and say:

> Set up this skill for me: https://github.com/tensorlabtech/image-pro-max

The AI installs it, checks Chrome and Python, asks whether you have a logo or brand colors, and makes a first image for you. Then just ask for images:

- "Make a square Swiss-style image for: Start small, win first."
- "A warm Christmas poster for our partners, with our logo."
- "Glitch style for: What if the AI answers a customer wrong?"

It answers, and writes the text on the image, in the language you write in.

## For the AI: setting this up

When someone asks you to set up or install this skill, the result should be:

1. **The skill is installed** where your tool reads skills (see [Install](#install)). In Claude Code you can run the two `claude plugin` commands from a shell; if that isn't available, copy `skills/image-pro-max` into `~/.claude/skills/`. Codex and Gemini CLI both read `~/.agents/skills/`.
2. **It can render:** Google Chrome is installed (or Chromium; set `CHROME` to its path if it isn't found), and Python 3. Pillow is optional (`python3 -m pip install --user pillow`), for checking a logo against its background. Tell the user plainly about anything you couldn't install.
3. **The brand is set, or skipped:** ask the user one question: do they have a logo or brand colors? If yes, create `~/.image-pro-max/brand/` with a `brand.json` (and their logo files) as described in [`skills/image-pro-max/brand/README.md`](skills/image-pro-max/brand/README.md); one main color is enough. If no, skip it: the neutral default works with no logo.
4. **They see a first image:** render one example with their brand (or the default), for instance `styles/swiss/examples/gap.html` copied to a working folder, run `check.py` on it, and show them the PNG.

Don't put a brand folder inside the skill folder, so updates don't overwrite it.

## What's in it

- **Many styles,** one folder each: notes drawn from real work (`notes.md`), the style's CSS and drawing code, one HTML example, and a preview made in the style itself.
- **Rendered in Chrome:** `render.py` turns an HTML file into a PNG or PDF at the right size: square, 4:5 portrait, story, landscape, cover, slide, poster, thumbnail.
- **Checks itself:** every render runs `check.py`, which catches fonts that did not load, letters the font lacks, text too small to read on a phone, text running out of the frame, Vietnamese diacritics touching the line above, colors outside the palette, the wrong logo version for the background.
- **Brand kept separate:** one `brand.json`, one color is enough, the logo is optional. Change the brand and every style follows.

## The styles

Click a picture to read the style's notes.

<table>
<tr><td align="center"><a href="skills/image-pro-max/styles/swiss/notes.md"><img src="skills/image-pro-max/styles/swiss/preview.png" width="260" alt="Swiss"></a><br><b>Swiss</b></td><td align="center"><a href="skills/image-pro-max/styles/risograph/notes.md"><img src="skills/image-pro-max/styles/risograph/preview.png" width="260" alt="Risograph"></a><br><b>Risograph</b></td><td align="center"><a href="skills/image-pro-max/styles/blueprint/notes.md"><img src="skills/image-pro-max/styles/blueprint/preview.png" width="260" alt="Blueprint"></a><br><b>Blueprint</b></td></tr>
<tr><td align="center"><a href="skills/image-pro-max/styles/neo-brutalism/notes.md"><img src="skills/image-pro-max/styles/neo-brutalism/preview.png" width="260" alt="Neo-brutalism"></a><br><b>Neo-brutalism</b></td><td align="center"><a href="skills/image-pro-max/styles/grain-gradient/notes.md"><img src="skills/image-pro-max/styles/grain-gradient/preview.png" width="260" alt="Grain gradient"></a><br><b>Grain gradient</b></td><td align="center"><a href="skills/image-pro-max/styles/editorial/notes.md"><img src="skills/image-pro-max/styles/editorial/preview.png" width="260" alt="Editorial"></a><br><b>Editorial</b></td></tr>
<tr><td align="center"><a href="skills/image-pro-max/styles/glitch/notes.md"><img src="skills/image-pro-max/styles/glitch/preview.png" width="260" alt="Glitch"></a><br><b>Glitch</b></td><td align="center"><a href="skills/image-pro-max/styles/collage/notes.md"><img src="skills/image-pro-max/styles/collage/preview.png" width="260" alt="Collage"></a><br><b>Collage</b></td><td align="center"><a href="skills/image-pro-max/styles/acid-y2k/notes.md"><img src="skills/image-pro-max/styles/acid-y2k/preview.png" width="260" alt="Acid Y2K"></a><br><b>Acid Y2K</b></td></tr>
<tr><td align="center"><a href="skills/image-pro-max/styles/isometric/notes.md"><img src="skills/image-pro-max/styles/isometric/preview.png" width="260" alt="Isometric 3D"></a><br><b>Isometric 3D</b></td><td align="center"><a href="skills/image-pro-max/styles/swiss-punk/notes.md"><img src="skills/image-pro-max/styles/swiss-punk/preview.png" width="260" alt="Swiss-punk"></a><br><b>Swiss-punk</b></td><td align="center"><a href="skills/image-pro-max/styles/mid-century/notes.md"><img src="skills/image-pro-max/styles/mid-century/preview.png" width="260" alt="Mid-century"></a><br><b>Mid-century</b></td></tr>
<tr><td align="center"><a href="skills/image-pro-max/styles/op-art/notes.md"><img src="skills/image-pro-max/styles/op-art/preview.png" width="260" alt="Op-art"></a><br><b>Op-art</b></td><td align="center"><a href="skills/image-pro-max/styles/isotype/notes.md"><img src="skills/image-pro-max/styles/isotype/preview.png" width="260" alt="Isotype"></a><br><b>Isotype</b></td><td align="center"><a href="skills/image-pro-max/styles/kinetic-type/notes.md"><img src="skills/image-pro-max/styles/kinetic-type/preview.png" width="260" alt="Kinetic type"></a><br><b>Kinetic type</b></td></tr>
<tr><td align="center"><a href="skills/image-pro-max/styles/one-line/notes.md"><img src="skills/image-pro-max/styles/one-line/preview.png" width="260" alt="One line"></a><br><b>One line</b></td><td align="center"><a href="skills/image-pro-max/styles/pixel/notes.md"><img src="skills/image-pro-max/styles/pixel/preview.png" width="260" alt="Pixel"></a><br><b>Pixel</b></td><td align="center"><a href="skills/image-pro-max/styles/newsprint/notes.md"><img src="skills/image-pro-max/styles/newsprint/preview.png" width="260" alt="Newsprint"></a><br><b>Newsprint</b></td></tr>
<tr><td align="center"><a href="skills/image-pro-max/styles/liquid/notes.md"><img src="skills/image-pro-max/styles/liquid/preview.png" width="260" alt="Liquid"></a><br><b>Liquid</b></td><td align="center"><a href="skills/image-pro-max/styles/code-pattern/notes.md"><img src="skills/image-pro-max/styles/code-pattern/preview.png" width="260" alt="Code pattern"></a><br><b>Code pattern</b></td><td align="center"><a href="skills/image-pro-max/styles/paper-layers/notes.md"><img src="skills/image-pro-max/styles/paper-layers/preview.png" width="260" alt="Paper layers"></a><br><b>Paper layers</b></td></tr>
<tr><td align="center"><a href="skills/image-pro-max/styles/screenshot/notes.md"><img src="skills/image-pro-max/styles/screenshot/preview.png" width="260" alt="Screenshot"></a><br><b>Screenshot</b></td><td align="center"><a href="skills/image-pro-max/styles/glass/notes.md"><img src="skills/image-pro-max/styles/glass/preview.png" width="260" alt="Glass"></a><br><b>Glass</b></td></tr>
</table>

## How the skill works

1. Work out where the image goes, its format, and the one thing it must say.
2. Read the style's notes, then find a visual metaphor for that one thing and write it as a sentence.
3. Only then open the example: if the metaphor fits, edit from the example; if not, build new and borrow only the style's code.
4. Render the PNG, run the checker, open the image and compare it with the style's example. If the AI can't view images, it says so.

## Install

You need Google Chrome and Python 3. The fonts come with the skill. Pillow is optional (`python3 -m pip install --user pillow`), for checking a logo against its background. Or just ask your AI to set it up (see [Quick start](#quick-start)).

**Claude Code**, as a plugin. In a session:

```
/plugin marketplace add tensorlabtech/image-pro-max
/plugin install image-pro-max@image-pro-max
```

or from a shell:

```
claude plugin marketplace add tensorlabtech/image-pro-max
claude plugin install image-pro-max@image-pro-max
```

Or copy the skill folder:

```
git clone https://github.com/tensorlabtech/image-pro-max.git
mkdir -p ~/.claude/skills && cp -r image-pro-max/skills/image-pro-max ~/.claude/skills/
```

**Codex:** copy the skill folder to where Codex reads your skills:

```
git clone https://github.com/tensorlabtech/image-pro-max.git
mkdir -p ~/.agents/skills && cp -r image-pro-max/skills/image-pro-max ~/.agents/skills/
```

The repo also has `.codex-plugin/plugin.json` for installing it as a Codex plugin.

**Gemini CLI:** it reads skills from `~/.gemini/skills/` or `~/.agents/skills/`, so the Codex copy above works for both. Or link the folder:

```
git clone https://github.com/tensorlabtech/image-pro-max.git
gemini skills link ./image-pro-max/skills/image-pro-max
```

The Gemini app on the web can't run the scripts, so there the skill can only write HTML for you to render.

## Your brand

You don't need one: without a brand the images use a neutral palette and no logo.

To use your own, create `~/.image-pro-max/brand/brand.json` (or `brand/brand.json` in a project folder). The smallest one is a single color:

```json
{ "colors": { "primary": "#E4572E" } }
```

Add a logo by putting `logo.svg` next to it and adding `"logo": { "horizontal": "logo.svg" }`. Everything else (five color roles, font, white logo for dark backgrounds, where the logo may sit, words to avoid) is in [`skills/image-pro-max/brand/README.md`](skills/image-pro-max/brand/README.md). You can also point at a brand folder with `--brand` or `$IMAGE_PRO_MAX_BRAND`.

`brand/tensorlab/` is a full sample brand, used for the examples and previews.

## Try it

Ten sample prompts with the styles we'd expect are in [`evals/prompts.json`](evals/prompts.json).

## Limits

- Needs Chrome and Python. In a web chat the skill can only write HTML from the fallback instructions, without the checker.
- The skill has been used for real with Claude Code. The Codex and Gemini CLI installs and the `claude plugin` shell commands follow their documentation and haven't been tried on this repo yet.
- The automatic check only proves the bundled examples render and pass the checker. Whether an image is good, and whether the metaphor works, still takes a person.
- The "With the sample brand (TensorLab)" section in each style's notes is written for the sample brand; with another brand, the AI reads it as an example.
- With a very light main color (pale yellow, light pink), most text switches to ink to stay readable, but some styles lose contrast in their decorative parts.
- Kinetic type needs a variable font with a width axis, such as Google Sans Flex.
- Still images only. Photos, photorealistic people, charts of real data, logo design and video are not part of this skill.

## Repo map

```
.claude-plugin/          Claude Code plugin and marketplace
.codex-plugin/           Codex plugin
skills/image-pro-max/
  SKILL.md               how the skill makes an image
  design.md              shared principles, craft floor, look-before-you-deliver
  brand/                 brand format; default/ (neutral, no logo), tensorlab/ (sample)
  frame/                 base CSS and JS for every style
  styles/<style>/        notes.md, <style>.js, examples/, preview.png
  scripts/               render.py, check.py, compare.py, common.py
evals/                   sample prompts
tests/                   render every example and run the checker
docs/                    the overview image
```

## Contributing

See [`CONTRIBUTING.md`](CONTRIBUTING.md). New styles are welcome: collect real references, write `notes.md`, build the style's code, one example and a preview. Before a pull request, run `bash tests/render-examples.sh` and add your example to `tests/examples.txt`.

## License

MIT, see [`LICENSE`](LICENSE).

The TensorLab name and logo in the sample brand and in the preview images belong to TensorLab and are not covered by the MIT license.

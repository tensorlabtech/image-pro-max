# Contributing to Image Pro Max

Thanks for wanting to lend a hand. New styles, bug fixes, new examples and fixes to the docs are all welcome.

- **Bug reports and style ideas:** open an issue; there are templates for both.
- **Small fixes:** send a pull request straight away.
- **A new style or a big change:** best to open an issue first so we can agree on the direction and save you rework.

## Set up

You need Google Chrome, Python 3 with Pillow, and a network connection to load fonts from Google Fonts.

```
git clone https://github.com/<your-account>/image-pro-max.git
cd image-pro-max
python3 -m pip install --user pillow
bash tests/render-examples.sh
```

The last command re-renders every example and runs the checker on it. The images go to `results/`.

## Add a style

Each style is a folder `skills/image-pro-max/styles/<style>/`:

| File | What it is |
| --- | --- |
| `notes.md` | What was learned from real images: why the style looks good, when it fits, sources |
| `<style>.js` | The builder: CSS and drawing code in one file |
| `examples/<name>.html` | One example built with that builder |
| `preview.png` | The preview image, made in the style itself |

Steps:

1. Collect real images of the style and work out why they look good. [`swiss/notes.md`](skills/image-pro-max/styles/swiss/notes.md) is a note you can use as a reference.
2. Write the builder and an example, then render it:

   ```
   mkdir -p images/test
   cp skills/image-pro-max/styles/<style>/examples/<name>.html images/test/image.html
   python3 skills/image-pro-max/scripts/render.py images/test/image.html --format square
   python3 skills/image-pro-max/scripts/check.py images/test/image.png
   ```

3. Put your image next to the existing styles. If it looks like one of them, the new style isn't distinct enough yet:

   ```
   python3 skills/image-pro-max/scripts/compare.py images/test/image.png skills/image-pro-max/styles/swiss/preview.png --out images/test/compare.png
   ```

4. Add the style to the table in `skills/image-pro-max/SKILL.md`, to the image table in `README.md`, and add a line `<style> <example name> <format>` to `tests/examples.txt`.

## Send a pull request

1. Fork the repo, create a new branch and make your changes there.
2. Run `bash tests/render-examples.sh`. If any line says FAIL or NO RENDER, fix it before sending.
3. Open a pull request, with before and after images if your change makes an image look different.

The checker only catches technical problems, like text that is too small or runs outside the frame. Whether an image looks good and whether its metaphor works is for reviewers to comment on in the pull request.

## Images, fonts and logos

- Images collected from other people are for learning only. Credit the source in `notes.md`; don't add the image files to the repo.
- What you contribute is released under the [MIT license](LICENSE), like the rest of the repo.
- The TensorLab name and logo in the sample brand are not covered by the MIT license.

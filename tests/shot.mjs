// Puppeteer screenshot for CI: the viewport is exactly the image size. render.py calls it through CHROME_SHOT:
//   node tests/shot.mjs {url} {out} {w} {h} {s}
// An .html out writes the DOM after scripts ran (the measuring pass), .pdf prints a PDF, anything else is a PNG.
import puppeteer from 'puppeteer';
import fs from 'fs';
const [,, url, out, w, h, scale] = process.argv;
const browser = await puppeteer.launch({ headless: true, args: ['--allow-file-access-from-files', '--no-sandbox'] });
const page = await browser.newPage();
await page.setViewport({ width: +w, height: +h, deviceScaleFactor: +(scale || 1) });
await page.goto(url, { waitUntil: 'networkidle0', timeout: 60000 });
await page.evaluate(() => document.fonts.ready);
await new Promise(r => setTimeout(r, 300));
if (out.endsWith('.html')) fs.writeFileSync(out, await page.content());
else if (out.endsWith('.pdf')) await page.pdf({ path: out, width: w + 'px', height: h + 'px', printBackground: true, pageRanges: '1' });
else await page.screenshot({ path: out });
await browser.close();

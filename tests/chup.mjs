// Chụp trang bằng Puppeteer cho CI: khung nhìn đúng bằng khổ ảnh. dung.py gọi qua biến CHROME_SHOT:
//   node tests/chup.mjs {url} {out} {w} {h} {s}
// out đuôi .html thì ghi DOM sau khi chạy script (lượt đo), .pdf thì in PDF, còn lại chụp PNG.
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

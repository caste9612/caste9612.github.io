// Draws the image files of the logo from the SVG drawings in brand/logo/, with the Chrome installed
// on the computer (playwright-core does not download browsers). Run it when a drawing changes:
//   npm run brand
// It writes:
//   brand/png/                   the logo as PNG, for the places that do not take SVG
//   public/favicon.svg           the icon of the site, a copy of brand/logo/favicon.svg
//   public/apple-touch-icon.png  the icon phones use for bookmarks and the home screen
//   public/brand/signature.png   the image of the mail signature, which mail programs load from the site
import { chromium } from 'playwright-core';
import { copyFile, mkdir, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const root = new URL('..', import.meta.url);
const drawing = (name) => readFile(new URL(`brand/logo/${name}.svg`, root), 'utf8');
const viewBox = (svg) => svg.match(/viewBox="([\d.\s-]+)"/)[1].split(/\s+/).map(Number);
const inner = (svg) => svg.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');

// a full square of one colour with the mark in the middle, k of the side wide: the ink of the mark
// is centred at 32.08, 32 of its 64 × 64 box
const square = (mark, k, bg) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="${bg}"/>` +
  `<g transform="translate(${32 - 32.08 * k} ${32 - 32 * k}) scale(${k})">${inner(mark)}</g></svg>`;

const mark = await drawing('mark-on-dark');
const jobs = [
  // [svg, width in pixels, file]
  [mark, 1024, 'brand/png/mark-on-dark.png'],
  [await drawing('mark-on-light'), 1024, 'brand/png/mark-on-light.png'],
  [await drawing('mark-white'), 1024, 'brand/png/mark-white.png'],
  [await drawing('mark-black'), 1024, 'brand/png/mark-black.png'],
  [await drawing('tile'), 1024, 'brand/png/tile.png'],
  [await drawing('lockup-on-dark'), 2150, 'brand/png/lockup-on-dark.png'],
  [await drawing('lockup-on-light'), 2150, 'brand/png/lockup-on-light.png'],
  // profile pictures are cut into a circle: the mark stays well inside it
  [square(mark, 0.62, '#000000'), 1024, 'brand/png/avatar.png'],
  [square(mark, 0.66, '#000000'), 180, 'public/apple-touch-icon.png'],
  // shown 52 px wide in the signature; four times as many pixels for dense screens
  [await drawing('tile'), 208, 'public/brand/signature.png'],
];

for (const dir of ['brand/png/', 'public/brand/']) await mkdir(new URL(dir, root), { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
try {
  for (const [svg, width, file] of jobs) {
    const [, , w, h] = viewBox(svg);
    const height = Math.round((width * h) / w);
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
    await page.setContent(
      `<body style="margin:0">${svg.replace('<svg ', `<svg width="${width}" height="${height}" style="display:block" `)}`,
    );
    // without the page's white background, so the PNG is transparent where the drawing is
    await page.screenshot({ path: fileURLToPath(new URL(file, root)), omitBackground: true });
    await page.close();
    console.log(`[brand] ${file}  ${width} × ${height}`);
  }
} finally {
  await browser.close();
}

await copyFile(new URL('brand/logo/favicon.svg', root), new URL('public/favicon.svg', root));
console.log('[brand] public/favicon.svg');

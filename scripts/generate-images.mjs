/**
 * Draws the social preview images (public/og) and the icon files from the built site.
 * Run after changing a title or the name:  npm run build && npm run images && npm run build
 */
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { chromium } from '@playwright/test';

const dist = new URL('../dist/', import.meta.url);
const output = new URL('../public/', import.meta.url);

const attribute = (html, pattern) => html.match(pattern)?.[1] ?? '';
const files = (await readdir(dist, { recursive: true })).filter((file) => file.endsWith('.html'));

// Each page names its own image, so the pages decide which images exist.
const cards = new Map();
for (const file of files) {
  const html = await readFile(new URL(file, dist), 'utf8');
  if (html.includes('content="noindex"')) continue;
  const image = attribute(html, /property="og:image" content="https:\/\/[^/]+\/(og\/[^"]+)"/);
  if (!image) continue;
  const heading = attribute(html, /<h1[^>]*>([^<]+)<\/h1>/).trim();
  const serbian = html.includes('<html lang="sr-Latn"');
  const home = image.endsWith('/home.png');
  cards.set(image, {
    heading,
    line: home
      ? serbian
        ? 'Tehnički projektni menadžer i vođa razvojnog tima'
        : 'Technical Project Manager &amp; Engineering Lead'
      : serbian
        ? 'Uroš Polovina'
        : 'Uros Polovina',
    home,
  });
}

const font = async (name) =>
  (await readFile(new URL(`../src/assets/fonts/${name}.woff2`, import.meta.url))).toString(
    'base64',
  );
const fontFace = (data, range) =>
  `@font-face{font-family:Archivo;src:url(data:font/woff2;base64,${data});font-weight:400 700;font-stretch:100% 115%;unicode-range:${range}}`;
const styles = `
  ${fontFace(await font('archivo-latin'), 'U+0020-00FF')}
  ${fontFace(await font('archivo-serbian'), 'U+0100-017F')}
  *{box-sizing:border-box;margin:0}
  body{width:1200px;height:630px;padding:72px 80px;background:#0b1220;color:#f1f5f9;font-family:Archivo;display:flex;flex-direction:column;justify-content:space-between}
  h1{font-weight:600;font-stretch:112%;letter-spacing:-.035em;line-height:1.02;text-wrap:balance}
  p{font-size:34px;color:#b6c2d2}
  footer{display:flex;justify-content:space-between;align-items:end;font-size:26px;color:#93a1b5}
  svg{display:block}`;
const mark =
  '<svg width="260" height="66" viewBox="0 0 260 66"><path fill="#64748b" d="M0 0h195v14H0z"/><path fill="#f1f5f9" d="M150 26h22v14h-22z"/><path fill="#60a5fa" d="M173 52h87v14h-87z"/></svg>';

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [image, { heading, line, home }] of cards) {
  await page.setContent(
    `<style>${styles}</style><div><h1 style="font-size:${home ? 138 : 104}px">${heading}</h1><p style="margin-top:28px">${line}</p></div><footer><span>urospolovina.com</span>${mark}</footer>`,
  );
  await page.evaluate(() => document.fonts.ready);
  const file = new URL(image, output);
  await mkdir(new URL('.', file), { recursive: true });
  await page.screenshot({ path: file.pathname });
}

const icon = await readFile(new URL('favicon.svg', output), 'utf8');
const drawIcon = async (size, square) => {
  await page.setViewportSize({ width: size, height: size });
  // iOS rounds the corners itself, so its icon is a full square.
  const svg = (square ? icon.replace(' rx="5"', '') : icon).replace(
    '<svg',
    `<svg width="${size}" height="${size}" style="display:block"`,
  );
  await page.setContent(`<style>body{margin:0;background:none}</style>${svg}`);
  return page.screenshot({ omitBackground: true });
};
await writeFile(new URL('apple-touch-icon.png', output), await drawIcon(180, true));

// An .ico file may hold a PNG: a 6-byte header, one 16-byte entry, then the image.
const png = await drawIcon(32, false);
const header = Buffer.alloc(22);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(1, 4);
header.writeUInt8(32, 6);
header.writeUInt8(32, 7);
header.writeUInt16LE(1, 10);
header.writeUInt16LE(32, 12);
header.writeUInt32LE(png.length, 14);
header.writeUInt32LE(22, 18);
await writeFile(new URL('favicon.ico', output), Buffer.concat([header, png]));

await browser.close();
console.log(`Wrote ${cards.size} social images and 2 icon files.`);

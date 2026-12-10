import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Resvg } from '@resvg/resvg-js';
import AdmZip from 'adm-zip';
import {
  PALETTES,
  STORE_ICONS,
  STORE_BADGES,
  buildMarkSvg,
  buildMicroMarkSvg,
  buildVerticalLockupSvg,
  buildHorizontalLockupSvg,
  buildIconSvg,
  buildBadgeSvg,
  buildPatternSvg,
  buildOpenGraphSvg
} from './brand-data.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const FONTS_DIR = path.join(ROOT, 'assets', 'fonts');

const FONT_FILES = fs
  .readdirSync(FONTS_DIR)
  .filter((f) => f.endsWith('.ttf'))
  .map((f) => path.join(FONTS_DIR, f));

function ensureDir(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
}

function writeText(filePath, content) {
  ensureDir(path.dirname(filePath));
  fs.writeFileSync(filePath, content.trimStart(), 'utf8');
}

function renderPngBuffer(svgString, width) {
  const resvg = new Resvg(svgString, {
    fitTo: { mode: 'width', value: width },
    font: {
      fontFiles: FONT_FILES,
      loadSystemFonts: false,
      defaultFontFamily: 'IBM Plex Sans Arabic'
    }
  });
  const rendered = resvg.render();
  return rendered.asPng();
}

function writePng(filePath, svgString, width) {
  ensureDir(path.dirname(filePath));
  const buf = renderPngBuffer(svgString, width);
  fs.writeFileSync(filePath, buf);
  return buf;
}

/**
 * Builds a valid multi-size ICO binary wrapping PNG frames (16, 32, 48px)
 */
function buildIcoFromPngs(entries) {
  const count = entries.length;
  const headerSize = 6;
  const dirSize = 16 * count;
  let offset = headerSize + dirSize;

  const header = Buffer.alloc(headerSize);
  header.writeUInt16LE(0, 0); // Reserved
  header.writeUInt16LE(1, 2); // Icon type = 1
  header.writeUInt16LE(count, 4);

  const dirBuffers = [];
  const dataBuffers = [];

  for (const { size, buffer } of entries) {
    const dir = Buffer.alloc(16);
    dir.writeUInt8(size >= 256 ? 0 : size, 0); // Width
    dir.writeUInt8(size >= 256 ? 0 : size, 1); // Height
    dir.writeUInt8(0, 2); // Palette
    dir.writeUInt8(0, 3); // Reserved
    dir.writeUInt16LE(1, 4); // Color planes
    dir.writeUInt16LE(32, 6); // BPP
    dir.writeUInt32LE(buffer.length, 8); // Data size
    dir.writeUInt32LE(offset, 12); // Offset
    dirBuffers.push(dir);
    dataBuffers.push(buffer);
    offset += buffer.length;
  }

  return Buffer.concat([header, ...dirBuffers, ...dataBuffers]);
}

function addDirToZip(zip, srcDir, zipFolder) {
  if (!fs.existsSync(srcDir)) return;
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    const full = path.join(srcDir, entry.name);
    const target = zipFolder ? `${zipFolder}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      addDirToZip(zip, full, target);
    } else {
      zip.addLocalFile(full, zipFolder);
    }
  }
}

console.log('>> Generating AL MUKHTAR Brand & E-Commerce Assets...');
let fileCount = 0;

// 1. Logos & Stamps
const paletteKeys = Object.keys(PALETTES);
for (const key of paletteKeys) {
  const markSvg = buildMarkSvg(key);
  const vertSvg = buildVerticalLockupSvg(key);
  const horizSvg = buildHorizontalLockupSvg(key);

  writeText(path.join(ROOT, 'assets/logos/svg', `mark-${key}.svg`), markSvg);
  writeText(path.join(ROOT, 'assets/logos/svg', `vertical-${key}.svg`), vertSvg);
  writeText(path.join(ROOT, 'assets/logos/svg', `horizontal-${key}.svg`), horizSvg);

  writePng(path.join(ROOT, 'assets/logos/png', `mark-${key}.png`), markSvg, 1000);
  writePng(path.join(ROOT, 'assets/logos/png', `vertical-${key}.png`), vertSvg, 1200);
  writePng(path.join(ROOT, 'assets/logos/png', `horizontal-${key}.png`), horizSvg, 1400);
  fileCount += 6;
}

// Micro Marks & Cutout Stamps
for (const key of ['dark', 'light', 'crimson']) {
  const microSvg = buildMicroMarkSvg(key, { roundedBg: true });
  writeText(path.join(ROOT, 'assets/logos/svg', `micro-${key}.svg`), microSvg);
  fileCount++;
}
for (const key of ['mono-black', 'mono-white', 'crimson']) {
  const stampSvg = buildMarkSvg(key, { withBg: false });
  writeText(path.join(ROOT, 'assets/logos/svg', `stamp-${key}.svg`), stampSvg);
  writePng(path.join(ROOT, 'assets/logos/png', `stamp-${key}.png`), stampSvg, 1000);
  fileCount += 2;
}

// 2. Store & PC Hardware Icons (24 Icons x SVG + Duotone + 3 PNG sizes)
for (const icon of STORE_ICONS) {
  const monoSvg = buildIconSvg(icon, { stroke: 'currentColor', accent: 'currentColor' });
  const duoDarkSvg = buildIconSvg(icon, { stroke: '#0F0D0E', accent: '#B01E2B' });
  const duoLightSvg = buildIconSvg(icon, { stroke: '#E9E4DA', accent: '#B01E2B' });

  writeText(path.join(ROOT, 'assets/icons/svg', `${icon.id}.svg`), monoSvg);
  writeText(path.join(ROOT, 'assets/icons/duotone-dark', `${icon.id}.svg`), duoDarkSvg);
  writeText(path.join(ROOT, 'assets/icons/duotone-light', `${icon.id}.svg`), duoLightSvg);

  writePng(path.join(ROOT, 'assets/icons/png/24', `${icon.id}.png`), duoDarkSvg, 24);
  writePng(path.join(ROOT, 'assets/icons/png/48', `${icon.id}.png`), duoDarkSvg, 48);
  writePng(path.join(ROOT, 'assets/icons/png/96', `${icon.id}.png`), duoDarkSvg, 96);
  fileCount += 6;
}

// 3. Official PC Store Badges
for (const badge of STORE_BADGES) {
  const bSvg = buildBadgeSvg(badge);
  writeText(path.join(ROOT, 'assets/badges/svg', `${badge.id}.svg`), bSvg);
  writePng(path.join(ROOT, 'assets/badges/png', `${badge.id}.png`), bSvg, 900);
  fileCount += 2;
}

// 4. Patterns
writeText(path.join(ROOT, 'assets/pattern/almukhtar-pattern-dark.svg'), buildPatternSvg('dark'));
writeText(path.join(ROOT, 'assets/pattern/almukhtar-pattern-light.svg'), buildPatternSvg('light'));
fileCount += 2;

// 5. Social Avatars (1080x1080) & Product Watermarks
for (const key of ['dark', 'light', 'crimson']) {
  const avatarSvg = buildMarkSvg(key, { withBg: true, padding: 52 });
  writePng(path.join(ROOT, 'assets/social', `avatar-${key}-1080.png`), avatarSvg, 1080);
  fileCount++;
}
const wmWhite = buildHorizontalLockupSvg('mono-white');
const wmBlack = buildHorizontalLockupSvg('mono-black');
writePng(path.join(ROOT, 'assets/social/watermark-white-900.png'), wmWhite, 900);
writePng(path.join(ROOT, 'assets/social/watermark-black-900.png'), wmBlack, 900);
fileCount += 2;

// 6. Web, PWA & OpenGraph Pack
const favSvg = buildMicroMarkSvg('dark', { roundedBg: true });
writeText(path.join(ROOT, 'assets/web/favicon.svg'), favSvg);

const ico16 = renderPngBuffer(buildMicroMarkSvg('dark', { roundedBg: true }), 16);
const ico32 = renderPngBuffer(buildMicroMarkSvg('dark', { roundedBg: true }), 32);
const ico48 = renderPngBuffer(buildMarkSvg('dark', { withBg: true, padding: 36 }), 48);
const icoBuffer = buildIcoFromPngs([
  { size: 16, buffer: ico16 },
  { size: 32, buffer: ico32 },
  { size: 48, buffer: ico48 }
]);
ensureDir(path.join(ROOT, 'assets/web'));
fs.writeFileSync(path.join(ROOT, 'assets/web/favicon.ico'), icoBuffer);

const appIconSvg = buildMarkSvg('dark', { withBg: true, padding: 48 });
writePng(path.join(ROOT, 'assets/web/apple-touch-icon.png'), appIconSvg, 180);
writePng(path.join(ROOT, 'assets/web/icon-192.png'), appIconSvg, 192);
writePng(path.join(ROOT, 'assets/web/icon-512.png'), appIconSvg, 512);

const ogSvg = buildOpenGraphSvg();
writeText(path.join(ROOT, 'assets/web/og-image.svg'), ogSvg);
writePng(path.join(ROOT, 'assets/web/og-image.png'), ogSvg, 1200);
fileCount += 7;

// site.webmanifest at project root
const manifest = {
  name: 'المختار للحواسيب والتجميعات — AL MUKHTAR',
  short_name: 'المختار',
  description: 'نظام الهوية البصرية وأصول متجر المختار للحواسيب وتجميعات الأداء العالي',
  start_url: './',
  display: 'standalone',
  background_color: '#0F0D0E',
  theme_color: '#0F0D0E',
  icons: [
    { src: './assets/web/icon-192.png', sizes: '192x192', type: 'image/png' },
    { src: './assets/web/icon-512.png', sizes: '512x512', type: 'image/png' }
  ]
};
writeText(path.join(ROOT, 'site.webmanifest'), JSON.stringify(manifest, null, 2));

// 7. Build Real Downloadable ZIP Archives
ensureDir(path.join(ROOT, 'downloads'));

// ZIP 1: Logos Pack
const logosZip = new AdmZip();
addDirToZip(logosZip, path.join(ROOT, 'assets/logos'), 'logos');
addDirToZip(logosZip, path.join(ROOT, 'tokens'), 'tokens');
logosZip.writeZip(path.join(ROOT, 'downloads/almukhtar-logos-pack.zip'));

// ZIP 2: Store Icons & Badges Pack
const iconsZip = new AdmZip();
addDirToZip(iconsZip, path.join(ROOT, 'assets/icons'), 'icons');
addDirToZip(iconsZip, path.join(ROOT, 'assets/badges'), 'badges');
addDirToZip(iconsZip, path.join(ROOT, 'assets/pattern'), 'pattern');
iconsZip.writeZip(path.join(ROOT, 'downloads/almukhtar-store-icons.zip'));

// ZIP 3: Web & PWA Pack
const webZip = new AdmZip();
addDirToZip(webZip, path.join(ROOT, 'assets/web'), 'web');
webZip.addLocalFile(path.join(ROOT, 'site.webmanifest'));
webZip.writeZip(path.join(ROOT, 'downloads/almukhtar-web-pwa-pack.zip'));

// ZIP 4: Full Corporate Brand Kit
const fullZip = new AdmZip();
addDirToZip(fullZip, path.join(ROOT, 'assets/logos'), '01-logos');
addDirToZip(fullZip, path.join(ROOT, 'assets/icons'), '02-store-icons');
addDirToZip(fullZip, path.join(ROOT, 'assets/badges'), '03-store-badges');
addDirToZip(fullZip, path.join(ROOT, 'assets/social'), '04-social-watermarks');
addDirToZip(fullZip, path.join(ROOT, 'assets/pattern'), '05-patterns');
addDirToZip(fullZip, path.join(ROOT, 'assets/web'), '06-web-pwa');
addDirToZip(fullZip, path.join(ROOT, 'tokens'), '07-design-tokens');
fullZip.addLocalFile(path.join(ROOT, 'site.webmanifest'), '06-web-pwa');
fullZip.writeZip(path.join(ROOT, 'downloads/almukhtar-brand-kit-full.zip'));

console.log(`>> Done! Generated ${fileCount} asset files + 4 ZIP bundles in downloads/.`);

// Builds every logo asset from the final logo (logo.jpg, black text + gradient
// triangle on white). Re-run after replacing the logo: node scripts/build-brand.mjs
//
// Outputs
//   public/brand/logo-{wordmark,lockup}-{light,dark}.webp  header / footer lockups
//   brand-kit/mark.png                               triangle only (transparent)
//   public/favicon.svg, favicon-16/32.png, apple-touch-icon.png, icon-512.png
//   public/og-default.png                               1200×630 link-preview image
//   brand-kit/*.png                                     1080² profile pictures (WhatsApp,
//                                                       Instagram, Google Business) — not deployed
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const SRC = 'logo.jpg';
// Regions measured on the 1307×601 source (x, y, w, h).
const BOX = {
  mark: { left: 10, top: 3, width: 229, height: 205 },
  wordmark: { left: 10, top: 3, width: 1274, height: 205 },
  lockup: { left: 2, top: 3, width: 1305, height: 308 }, // wordmark + tagline (footer)
  full: { left: 2, top: 3, width: 1305, height: 560 }, // + CREATIVE • DIGITAL • BUSINESS
};
// Gradient of the triangle (sampled top → bottom) for the vector favicon.
const GRAD_TOP = '#ee39ff';
const GRAD_BOTTOM = '#2523ff';

mkdirSync('public/brand', { recursive: true });
mkdirSync('brand-kit', { recursive: true });

/**
 * Colour-to-alpha against white: every pixel becomes the most transparent
 * colour that, composited on white, gives back the original. Anti-aliased
 * edges stay smooth. `dark` turns the near-grey (text) pixels white.
 */
async function unmatte(box, { dark = false } = {}) {
  const { data, info } = await sharp(SRC).extract(box).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const out = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0, o = 0; i < data.length; i += 3, o += 4) {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    const a = Math.max(255 - r, 255 - g, 255 - b) / 255;
    if (a < 0.03) continue; // fully transparent
    let R = 255 - (255 - r) / a, G = 255 - (255 - g) / a, B = 255 - (255 - b) / a;
    const sat = Math.max(r, g, b) - Math.min(r, g, b);
    if (dark && sat < 40) R = G = B = 255; // black text → white
    out[o] = R; out[o + 1] = G; out[o + 2] = B; out[o + 3] = Math.round(a * 255);
  }
  return sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } }).png();
}

const webp = (img, height) => img.resize({ height }).webp({ quality: 90, alphaQuality: 90, effort: 6 });

// Header wordmark: displayed 32 px tall → 2x = 64. Footer lockup: displayed ~56 px tall → 2x = 112.
for (const dark of [false, true]) {
  const t = dark ? 'dark' : 'light';
  await webp(sharp(await (await unmatte(BOX.wordmark, { dark })).toBuffer()), 64).toFile(`public/brand/logo-wordmark-${t}.webp`);
  await webp(sharp(await (await unmatte(BOX.lockup, { dark })).toBuffer()), 112).toFile(`public/brand/logo-lockup-${t}.webp`);
}
const markPng = await (await unmatte(BOX.mark)).toBuffer();
await sharp(markPng).resize({ height: 256 }).png({ compressionLevel: 9 }).toFile('brand-kit/mark.png');

/** Square canvas with the mark centred at `scale` of the side. */
async function square(size, bg, scale = 0.72) {
  const inner = Math.round(size * scale);
  const m = await sharp(markPng).resize({ width: inner, height: inner, fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).toBuffer();
  return sharp({ create: { width: size, height: size, channels: 4, background: bg } })
    .composite([{ input: m, gravity: 'centre' }])
    .png({ compressionLevel: 9 });
}
const WHITE = '#ffffff';
const INK = '#17121f';
await (await square(16, { r: 0, g: 0, b: 0, alpha: 0 }, 1)).toFile('public/favicon-16.png');
await (await square(32, { r: 0, g: 0, b: 0, alpha: 0 }, 0.96)).toFile('public/favicon-32.png');
await (await square(180, WHITE, 0.7)).toFile('public/apple-touch-icon.png');
await (await square(512, WHITE, 0.6)).toFile('public/icon-512.png'); // maskable safe zone

// Vector favicon: the triangle as a plain gradient (the wave detail is invisible at 16–32 px).
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${GRAD_TOP}"/><stop offset="1" stop-color="${GRAD_BOTTOM}"/></linearGradient></defs><path d="M24 3 46 43H2Z" fill="url(#g)"/></svg>\n`;
await import('node:fs').then((fs) => fs.writeFileSync('public/favicon.svg', svg));

// Link-preview image: full lockup on the site's paper colour with a purple base bar.
const fullLight = await sharp(await (await unmatte(BOX.full)).toBuffer()).resize({ width: 900 }).png().toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 4, background: '#fbfaff' } })
  .composite([
    { input: fullLight, gravity: 'centre' },
    { input: Buffer.from('<svg width="1200" height="14"><rect width="1200" height="14" fill="#6421a6"/></svg>'), top: 616, left: 0 },
  ])
  .png({ compressionLevel: 9 })
  .toFile('public/og-default.png');

// Profile pictures (1080²): WhatsApp group, WhatsApp Business, Instagram, Google Business.
await (await square(1080, WHITE, 0.62)).toFile('brand-kit/profile-mark-white.png');
await (await square(1080, INK, 0.62)).toFile('brand-kit/profile-mark-dark.png');
await sharp(await (await unmatte(BOX.full)).toBuffer()).resize({ width: 1600 }).png().toFile('brand-kit/logo-full-transparent.png');
await sharp(await (await unmatte(BOX.full, { dark: true })).toBuffer()).resize({ width: 1600 }).png().toFile('brand-kit/logo-full-white-transparent.png');

console.log('brand assets written: public/brand, favicons, og-default.png, brand-kit/');

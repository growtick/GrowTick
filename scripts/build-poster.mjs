// Renders GROWTICK_GST_Compliance_Poster.html with headless Chrome/Edge and saves the
// evergreen top part (headline, learn points, artwork — no date, fee or QR) as WebP for
// the Academy page's featured GST card. Run: node scripts/build-poster.mjs
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import sharp from 'sharp';

const SRC = resolve('GROWTICK_GST_Compliance_Poster.html');
const browsers = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean);
const browser = browsers.find((b) => existsSync(b));
if (!browser) throw new Error('No Chrome/Edge found — set CHROME_PATH');

const dir = mkdtempSync(join(tmpdir(), 'gt-poster-'));
const shot = join(dir, 'poster.png');
try {
  // 2x for a crisp image; at 1100 px wide the poster renders unscaled at x=50, y=12.
  execFileSync(browser, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=2',
    '--window-size=1100,1500', '--virtual-time-budget=4000', `--screenshot=${shot}`, pathToFileURL(SRC).href,
  ], { stdio: 'ignore' });

  // Evergreen region of the 1000×1414 poster: top 845 px (above "Event details").
  const crop = { left: 50 * 2, top: 12 * 2, width: 1000 * 2, height: 845 * 2 };
  mkdirSync('public/academy', { recursive: true });
  for (const w of [640, 1000]) {
    await sharp(shot).extract(crop).resize({ width: w }).webp({ quality: 80, effort: 6 }).toFile(`public/academy/gst-poster-${w}.webp`);
  }
  console.log('written public/academy/gst-poster-{640,1000}.webp (1000×845 aspect)');
} finally {
  rmSync(dir, { recursive: true, force: true });
}

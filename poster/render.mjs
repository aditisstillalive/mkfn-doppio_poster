// Renders poster.html to doppio-poster.png at 1080x1350 with Playwright's Chromium, after the web fonts load.
// Usage: node poster/render.mjs   (needs the playwright package resolvable, e.g. NODE_PATH=~/.makefun/tools/node_modules)
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const here = dirname(fileURLToPath(import.meta.url));

// CHROME may point at a specific Chromium binary (e.g. ~/.cache/ms-playwright/chromium-1223/chrome-linux64/chrome).
const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
const page = await browser.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
await page.goto(pathToFileURL(join(here, 'poster.html')).href, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
const ok = await page.evaluate(() => document.fonts.check('700 50px Outfit') && document.fonts.check('800 84px "Plus Jakarta Sans"'));
if (!ok) throw new Error('web fonts did not load');
await page.screenshot({ path: join(here, 'doppio-poster.png') });
await browser.close();
console.log('wrote poster/doppio-poster.png');

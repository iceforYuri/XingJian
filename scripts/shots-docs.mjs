// README 展示截图：精选页面，视口尺寸（非全页），输出到 docs/screenshots/
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

const BASE = process.env.BASE ?? 'http://127.0.0.1:4322';
const OUT = 'docs/screenshots';

const jobs = [
  { path: '/', name: 'home-desktop', vp: { width: 1440, height: 1040 } },
  { path: '/blog/dignity-of-footnotes', name: 'post-desktop', vp: { width: 1440, height: 900 } },
  { path: '/archive', name: 'archive-desktop', vp: { width: 1440, height: 900 } },
  { path: '/categories', name: 'categories-desktop', vp: { width: 1440, height: 900 } },
  { path: '/links', name: 'links-desktop', vp: { width: 1440, height: 900 } },
  { path: '/', name: 'home-mobile', vp: { width: 375, height: 812 } },
  { path: '/blog/dignity-of-footnotes', name: 'post-mobile', vp: { width: 375, height: 812 } },
];

mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();
for (const job of jobs) {
  const page = await browser.newPage({ viewport: job.vp });
  const res = await page.goto(BASE + job.path, { waitUntil: 'networkidle' });
  const title = await page.title();
  if (!title.includes('行间')) throw new Error(`wrong site at ${job.path}: ${title}`);
  if (res?.status() !== 200) throw new Error(`HTTP ${res?.status()} at ${job.path}`);
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${OUT}/${job.name}.png` });
  await page.close();
  console.log('ok', job.name);
}
await browser.close();

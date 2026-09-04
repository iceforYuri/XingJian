// 截图验证脚本：多页面 × 多视口，输出到 shots/
// 每次拍摄前断言页面身份（标题含「行间」），防止拍到同端口的其他服务。
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

const BASE = process.env.BASE ?? 'http://127.0.0.1:4322';
const jobs = [
  { path: '/', name: 'home' },
  { path: '/archive', name: 'archive' },
  { path: '/tags', name: 'tags' },
  { path: '/tags/写作', name: 'tag-detail' },
  { path: '/categories', name: 'categories' },
  { path: '/categories/notes', name: 'category-detail' },
  { path: '/links', name: 'links' },
  { path: '/blog/dignity-of-footnotes', name: 'post' },
  { path: '/blog/very-long-title-stress-test', name: 'post-long-title' },
  { path: '/nonexistent-page', name: '404', expect404: true },
];
const viewports = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'laptop', width: 1366, height: 768 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'mobile', width: 375, height: 812 },
];

mkdirSync('shots', { recursive: true });

const browser = await chromium.launch();
let failures = 0;
for (const vp of viewports) {
  const page = await browser.newPage({ viewport: { width: vp.width, height: vp.height } });
  for (const job of jobs) {
    const res = await page.goto(BASE + job.path, { waitUntil: 'networkidle' });
    const status = res?.status();
    const title = await page.title();
    const identityOk = title.includes('行间');
    if (!identityOk) {
      failures++;
      console.log(`!! wrong site at ${job.path} (${vp.name}): title="${title}" status=${status}`);
    }
    if (status !== (job.expect404 ? 404 : 200)) {
      failures++;
      console.log(`!! HTTP ${status} on ${job.path} (expected ${job.expect404 ? 404 : 200})`);
    }
    await page.waitForTimeout(400);
    await page.screenshot({ path: `shots/${vp.name}-${job.name}.png`, fullPage: true });
  }
  await page.close();
}
await browser.close();
console.log(failures === 0 ? 'OK: all identity & status checks passed' : `FAILURES: ${failures}`);

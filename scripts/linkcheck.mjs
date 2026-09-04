// 链接完整性检查：抓取 sitemap 中所有 URL + 站内 a[href] 全量校验
import { chromium } from 'playwright';

const BASE = process.env.BASE ?? 'http://127.0.0.1:4322';

const sm = await (await fetch(`${BASE}/sitemap-0.xml`)).text();
const urls = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);

const bad = [];
for (const u of urls) {
  const res = await fetch(BASE + u);
  if (res.status !== 200) bad.push(`${res.status} ${u}`);
}
console.log(`sitemap urls: ${urls.length}, bad: ${bad.length}`);
bad.forEach((b) => console.log('  ' + b));

// RSS
const rss = await fetch(`${BASE}/rss.xml`);
const rssText = await rss.text();
const itemCount = (rssText.match(/<item>/g) ?? []).length;
console.log(`rss.xml: ${rss.status}, items: ${itemCount}, lang ok: ${rssText.includes('<language>zh-CN</language>')}`);

// 站内链接抽查：从首页、归档、文章页收集全部内部 href 并验证
const browser = await chromium.launch();
const page = await browser.newPage();
const hrefs = new Set();
for (const u of ['/', '/archive', '/tags', '/categories', '/links', '/blog/dignity-of-footnotes', '/blog/night-ferry']) {
  await page.goto(BASE + u);
  for (const h of await page.$$eval('a[href]', (as) => as.map((a) => a.getAttribute('href')))) {
    if (h && h.startsWith('/')) hrefs.add(h.split('#')[0]);
  }
}
await browser.close();
const badLinks = [];
for (const h of hrefs) {
  if (h === '/rss.xml') continue;
  const res = await fetch(BASE + h);
  if (res.status !== 200) badLinks.push(`${res.status} ${h}`);
}
console.log(`internal hrefs: ${hrefs.size}, bad: ${badLinks.length}`);
badLinks.forEach((b) => console.log('  ' + b));

---
title: 上线与订阅：部署、RSS 与搜索引擎
description: 把刊物搬到公网上的最后一步：构建产物是什么、RSS 和 Sitemap 如何工作、部署到常见平台分别要注意什么。
pubDate: 2026-09-07
category: notes
tags: [模板, 部署, RSS]
---

这份模板构建出来的是纯静态文件——`dist/` 目录里只有 HTML、CSS、字体和图片。这意味着它可以放在几乎任何静态托管服务上，没有服务器要维护，没有数据库要备份。

## 构建

```bash
npm run build
```

构建会同时完成几件事：生成全部页面、把文章图片压缩成 WebP、生成 `rss.xml` 和 `sitemap-index.xml`、给所有静态资源加上内容哈希以便长期缓存。

**上线前唯一必须改的地方**是 `astro.config.mjs` 里的 `site` 字段：

```js
export default defineConfig({
  site: 'https://你的真实域名.com',
  // ……
});
```

RSS 里的文章链接、Sitemap 里的 URL、页面头部的 canonical，全部由这一个字段推导。填错了，搜索引擎会把你索引到别人的域名上去。

## RSS 与 Sitemap

- **`/rss.xml`**：自动包含全部已发布文章（草稿除外），含标题、摘要、日期和标签。页眉和页脚都有入口，浏览器订阅按钮也能自动发现。
- **`/sitemap-index.xml`**：自动列出全部页面，包括每个标签页和分辑页。
- **`/robots.txt`**：已允许全部抓取并指向 Sitemap。

上线后可以把 Sitemap 地址提交给 Google Search Console 或 Bing Webmaster Tools。不提交也会被发现，只是慢一些。

## 部署到常见平台

| 平台 | 构建命令 | 输出目录 | 备注 |
| --- | --- | --- | --- |
| Vercel | `npm run build` | `dist` | 导入仓库即自动识别 Astro |
| Netlify | `npm run build` | `dist` | 同上 |
| Cloudflare Pages | `npm run build` | `dist` | 同上 |
| GitHub Pages | `npm run build` | `dist` | 需用 Actions 工作流，域名要带仓库名前缀时改 `base` |
| 自己的服务器 | `npm run build` | `dist` | 用 Nginx/Caddy 指过去即可 |

## 验证清单

每次部署后，仓库里的两个脚本可以帮你做体检：

```bash
# 本地预览构建结果
npm run preview

# 检查 Sitemap 全部 URL、RSS、站内链接
node scripts/linkcheck.mjs

# 四个视口 × 全部页面的截图存档
node scripts/shots.mjs
```

建议养成习惯：改完配置或换主题之后，先跑一遍这两个脚本再推送。刊物是长期的东西，而长期的东西最怕在没人注意的角落里悄悄坏掉。

# 行间 · XINGJIAN

一份用 [Astro](https://astro.build) 构建的个人博客模板。它的设计语言来自当代独立出版物——文学期刊、建筑事务所出版物与艺术书目录——纸的触感、细线、编号与留白，但首先是一个属于当代互联网的数字出版物。

它不是简历站，不是作品集，也不是营销落地页。它是一处可以长期写字的地方。

![首页 · 桌面端](docs/screenshots/home-desktop.png)

## 设计语言

- **纸**：暖灰白纸底（非米黄做旧），一层约 5% 透明度的算法噪点纤维，性能友好且对屏幕阅读器不可见
- **墨**：正文油墨黑 `#211f1b` 而非纯黑，次级文字三级灰阶
- **朱**：唯一的强调色 `#b23c2a`，只出现在导航当前态、索引编号、引用边线与细小标记上
- **线**：1px 印刷分隔线组织版面；全站无圆角卡片、无阴影堆叠、无渐变
- **编号**：期号、索引序号、日期戳、目录编号构成装饰系统
- **字**：思源宋体标题 + 思源黑体正文 + Newsreader / Inter 拉丁字体，全部自托管，不依赖在线字体服务

![文章页 · 桌面端](docs/screenshots/post-desktop.png)

## 功能

| 模块 | 说明 |
| --- | --- |
| 首页 | 编辑式身份区 + 近期文章目录，首屏即内容，无营销 Hero |
| `/archive` | 按年份分组的出版总目，年份为大号边注 |
| `/tags` | 主题词索引（编号 + 词频 + 最新文章），含每个标签的详情页 |
| `/categories` | 「分辑」体系：有编号、有说明的固定栏目，含详情页 |
| `/links` | 友邻目录，支持「久未更新 / 暂无法访问」诚实状态与空状态 |
| 文章页 | 宽屏题录 + 目录边栏（随阅读进度高亮），移动端自动重组为折叠目录 |
| 404 | 「此页付缺」缺页设计，延续出版物语言 |
| RSS / Sitemap / SEO | 全自动生成，含 canonical、Open Graph、Twitter Card |

内容全部由 Astro Content Collections 驱动，带 Schema 校验；归档、标签、分类页面自动从文章数据生成，无需手工维护任何列表。

<p>
  <img src="docs/screenshots/home-mobile.png" width="280" alt="首页 · 移动端" />
  <img src="docs/screenshots/post-mobile.png" width="280" alt="文章页 · 移动端" />
</p>

## 快速开始

```bash
npm install
npm run dev      # http://localhost:4321
```

在 `src/content/blog/` 新建一个 `.md` 文件即可发文。完整的上手与配置教程随模板附带，构建后可在站内直接阅读：

1. 《用这份模板开始你自己的刊物：十分钟快速上手》
2. 《站点配置完全指南：一个文件管理你的刊物》
3. 《写作指南：Frontmatter、草稿、封面与排版约定》
4. 《上线与订阅：部署、RSS 与搜索引擎》

```bash
npm run build    # 生产构建 → dist/
npm run preview  # 本地预览构建结果
```

## 目录结构

```
src/
├── config/site.ts        # 站名、简介、导航、分辑：所有个人信息只在这里
├── data/links.ts         # 友邻目录数据
├── content.config.ts     # 文章 Schema（title/description/pubDate/category/tags/draft/cover）
├── content/blog/         # 文章（.md / .mdx）与配图 assets/
├── layouts/BaseLayout.astro
├── components/           # SiteHeader / EditorialIntro / PostIndexRow / ArchiveYearGroup
│                         # TaxonomyIndex / LinkDirectory / ArticleMeta / TableOfContents
│                         # PreviousNextNavigation / PaperTexture / SiteFooter …
├── pages/                # index / archive / tags / categories / links / blog / 404 / rss.xml
├── styles/global.css     # 全部设计令牌与排版规则
└── utils/posts.ts        # 文章查询、分组、索引、字数统计
scripts/
├── gen-assets.mjs        # 生成文章配图素材（纯 Node 标准库，无依赖）
├── shots.mjs             # 4 视口 × 全页面截图存档
├── shots-docs.mjs        # README 展示截图
└── linkcheck.mjs         # Sitemap / RSS / 站内链接完整性检查
```

## 定制要点

- **改身份**：只动 `src/config/site.ts`（站名、简介、期号、导航、分辑）与 `src/data/links.ts`（友邻）
- **改域名**：`astro.config.mjs` 的 `site` 字段，RSS / Sitemap / canonical 自动跟随
- **改配色**：`src/styles/global.css` 顶部 `:root` 设计令牌，强调色只有 `--accent` 一处
- **草稿**：frontmatter 里 `draft: true`，开发可见、构建排除

## 技术栈

Astro 5 · TypeScript strict · Content Collections · View Transitions · 自托管字体（fontsource）· 无前端框架、无状态管理库、零客户端 JS（仅目录高亮一处几行的 IntersectionObserver）

## 无障碍与动效

语义化 HTML、完整标题层级、键盘可达导航、可见焦点态；所有动效 ≤ 650ms 且支持 `prefers-reduced-motion`，关闭动效不影响任何阅读与导航。

---

Set in type, not in haste.

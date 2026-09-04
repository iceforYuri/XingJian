---
title: 写作指南：Frontmatter、草稿、封面与排版约定
description: 一篇文章的完整字段说明，以及这套模板替你处理好的排版细节——你只需要专注于写字本身。
pubDate: 2026-09-06
category: notes
tags: [模板, 写作]
---

这份模板的文章都是 `src/content/blog/` 下的 Markdown 或 MDX 文件。文件名即网址（`hello.md` → `/blog/hello`），建文件即发文，删文件即撤稿。

## 完整的字段表

```yaml
---
title: 标题                     # 必填
description: 一句话摘要          # 必填，用于列表、SEO、分享卡片
pubDate: 2026-09-06             # 必填，刊出日期
updatedDate: 2026-09-07         # 可选，修订日期，会在题录中显示
category: notes                 # 必填，填分辑的 slug
tags: [模板, 写作]               # 可选，主题词
draft: true                     # 可选，草稿，构建时不发布
cover: ./assets/cover.png       # 可选，题图
---
```

所有字段都会经过 Schema 校验：类型写错，构建会直接报错并指出文件名，不会出现"页面悄悄坏掉"的情况。

## 草稿机制

`draft: true` 的文章在开发服务器里正常可见（方便你预览），但在 `npm run build` 时会被完全排除——不生成页面，不进归档，不进 RSS。写了一半的长文可以放心留在仓库里。

## 封面与插图

题图和正文插图都放在 `src/content/blog/assets/` 里，用相对路径引用。模板会自动把它们压缩成 WebP 并按视口宽度生成多档尺寸。

普通插图直接用 Markdown 语法，说明文字写在 alt 里：

```markdown
![雪地里晾线的老人](./assets/dyeing.png)
```

如果你需要带图注的 figure（图片下方一行小字说明），把文章后缀改为 `.mdx`，然后：

```mdx
import { Image } from 'astro:assets';
import figure from './assets/dyeing.png';

<figure>
  <Image src={figure} alt="雪地里晾线的老人" />
  <figcaption>山形县，老人在雪地里晾茜草染的线。</figcaption>
</figure>
```

## 排版约定

模板替你处理好了这些事，不需要手写任何 HTML：

- **目录**：文中的 `##` 和 `###` 标题会自动生成宽屏边栏目录和移动端折叠目录，并随阅读进度高亮当前节。
- **脚注**：标准 Markdown 脚注语法 `[^1]`，渲染为跳转式，RSS 阅读器里也可用。
- **题录**：日期、分辑、主题词、字数由模板自动统计生成，不用手写。
- **上一篇 / 下一篇**：按日期自动衔接，不用手工维护。

## 一条写作建议

`description` 是这份模板里被低估的字段。它出现在文章列表、搜索引擎摘要和社交分享卡片里，是读者决定要不要点进来的全部依据。把它当成文章的副标题来写，而不是从正文里随便摘一句。

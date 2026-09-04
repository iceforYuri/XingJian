---
title: 站点配置完全指南：一个文件管理你的刊物
description: 站名、简介、导航、分辑、友邻目录——所有需要个性化的信息都集中在两个文件里。逐个字段说明，并解释为什么这样设计。
pubDate: 2026-09-05
category: notes
tags: [模板, 配置]
---

这份模板有一条硬规定：**个人信息不出现在页面和组件里**。所有需要改名字、改简介、改链接的地方，都收口到 `src/config/site.ts` 和 `src/data/links.ts` 两个文件。页面只引用配置，不硬编码。

## site.ts：刊物的身份

```ts
export const site = {
  name: '行间',              // 站名，出现在页眉与标题后缀
  nameLatin: 'XINGJIAN',     // 拉丁名，用于页眉顶线与页脚
  tagline: '一份私人刊物',    // 首页戳记与标题
  description: '……',         // 默认 SEO 描述
  url: 'https://xingjian.blog',
  author: {
    name: '陈默',
    bio: '……',               // 首页简介，建议 3–5 行
  },
  issue: { volume: '卷一', number: 'NO. 06', year: '二〇二六' },
  nav: [ /* 导航项 */ ],
  social: [ /* 页脚社交链接 */ ],
  categories: [ /* 分辑，见下文 */ ],
};
```

`issue` 是装饰性的期号信息，出现在页眉顶线和首页。它不影响任何功能，可以放心改成你喜欢的任何格式——刊物的仪式感有时候就值这三行字。

## 分辑：categories

分类在这份模板里叫「辑」，是有编号、有说明的固定栏目：

```ts
categories: [
  {
    slug: 'essays',        // 文章的 category 字段填这个
    name: '随笔',           // 显示名
    ordinal: '第一辑',      // 编号，装饰用
    description: '散漫的观察与想法。',
  },
  // ……
]
```

改分辑只需要改这一个数组。`/categories` 页面和每个分辑的详情页会自动生成。**注意**：如果你删掉某个分辑，记得同时处理归在下面的文章，否则那些文章的分类链接会成为孤儿。

## links.ts：友邻目录

友邻目录在 `src/data/links.ts`，每条四个字段：

```ts
{
  name: '地下丝绒',
  url: 'https://……',
  note: '一位建筑师的城市观察笔记。',   // 一句实话，别写客套话
  kind: '博客',                        // 博客 / 刊物 / 工具 / 朋友
  status: 'active',                    // active / quiet / broken
}
```

`status` 是个小小的诚实机制：`quiet` 会标注"久未更新"，`broken` 会把名字置灰、移除链接并标注"暂无法访问"。把数组清空，页面上会显示一句体面的留白提示。

## 视觉系统改不改

配色和字体定义在 `src/styles/global.css` 顶部的 `:root` 里。如果你要换强调色，只改 `--accent` 一处。但要提醒一句：这套设计的克制感来自"强调色极少出现"，换色容易，守住用量难。

字体默认自托管（思源宋体、思源黑体、Newsreader、Inter），不依赖任何在线字体服务，在国内网络环境下也能稳定加载。如果你要换字体，改 `src/layouts/BaseLayout.astro` 顶部的 fontsource 引入即可。

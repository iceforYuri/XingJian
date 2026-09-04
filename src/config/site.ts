/**
 * 站点集中配置：站名、作者、简介、导航、社交与分类元信息。
 * 页面与组件只引用这里，不硬编码任何个人信息。
 */

export const site = {
  name: '行间',
  nameLatin: 'XINGJIAN',
  tagline: '一份私人刊物',
  description:
    '写字的人的私人刊物：关于城市、书籍、工具与工作方式的长期记录。',
  url: 'https://xingjian.blog',
  author: {
    name: '陈默',
    handle: '@chenmo',
    bio: '陈默，写字的人。白天做信息架构相关的工作，晚上读书、散步、整理笔记。关注城市的细节、纸质出版物与工具的脾气。相信缓慢的写作比快速的表达更有保存价值。',
  },
  issue: {
    volume: '卷一',
    number: 'NO. 06',
    year: '二〇二六',
  },
  nav: [
    { href: '/', label: '首页', labelLatin: 'Index' },
    { href: '/archive', label: '归档', labelLatin: 'Archive' },
    { href: '/tags', label: '标签', labelLatin: 'Tags' },
    { href: '/categories', label: '分类', labelLatin: 'Sections' },
    { href: '/links', label: '友邻', labelLatin: 'Links' },
  ],
  social: [
    { label: 'RSS', href: '/rss.xml' },
    { label: 'GitHub', href: 'https://github.com/chenmo' },
    { label: 'Email', href: 'mailto:hi@xingjian.blog' },
  ],
  /** 分类元信息：分类即刊物的「辑」，编号与说明集中维护 */
  categories: [
    {
      slug: 'essays',
      name: '随笔',
      ordinal: '第一辑',
      description: '散漫的观察与想法，不成体系，但足够诚实。',
    },
    {
      slug: 'reading',
      name: '读书',
      ordinal: '第二辑',
      description: '阅读笔记与重读记录，抄书多于评论。',
    },
    {
      slug: 'notes',
      name: '手记',
      ordinal: '第三辑',
      description: '关于方法、工具与工作方式的备忘，写给未来的自己。',
    },
    {
      slug: 'walks',
      name: '行走',
      ordinal: '第四辑',
      description: '城市、路途与观看方式的记录。',
    },
  ],
} as const;

export type SiteConfig = typeof site;

export function getCategory(slug: string) {
  return site.categories.find((c) => c.slug === slug);
}

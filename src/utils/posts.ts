import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/** 全部已发布文章（生产环境过滤草稿），按日期倒序 */
export async function getPublishedPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', ({ data }) => {
    return import.meta.env.PROD ? !data.draft : true;
  });
  return posts.sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());
}

/** 按年份分组（倒序），用于归档页 */
export function groupByYear(posts: Post[]): Map<number, Post[]> {
  const groups = new Map<number, Post[]>();
  for (const post of posts) {
    const year = post.data.pubDate.getFullYear();
    if (!groups.has(year)) groups.set(year, []);
    groups.get(year)!.push(post);
  }
  return groups;
}

export interface TaxonomyEntry {
  name: string;
  count: number;
  posts: Post[];
}

/** 标签 → 文章 的索引，按文章数倒序、同数按名称排序 */
export function buildTagIndex(posts: Post[]): TaxonomyEntry[] {
  const map = new Map<string, Post[]>();
  for (const post of posts) {
    for (const tag of post.data.tags) {
      if (!map.has(tag)) map.set(tag, []);
      map.get(tag)!.push(post);
    }
  }
  return [...map.entries()]
    .map(([name, list]) => ({ name, count: list.length, posts: list }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'zh-Hans-CN'));
}

export function buildCategoryIndex(posts: Post[]): TaxonomyEntry[] {
  const map = new Map<string, Post[]>();
  for (const post of posts) {
    const c = post.data.category;
    if (!map.has(c)) map.set(c, []);
    map.get(c)!.push(post);
  }
  return [...map.entries()].map(([name, list]) => ({
    name,
    count: list.length,
    posts: list,
  }));
}

/** 上一篇 / 下一篇（按时间倒序数组中的相邻项） */
export function getNeighbors(posts: Post[], current: Post) {
  const index = posts.findIndex((p) => p.id === current.id);
  return {
    newer: index > 0 ? posts[index - 1] : undefined,
    older: index >= 0 && index < posts.length - 1 ? posts[index + 1] : undefined,
  };
}

/** 估算字数：中日韩字符逐字计数，拉丁按词计数 */
export function wordCount(body: string): number {
  const stripped = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/[#>*`\-[\]()!|]/g, ' ')
    .replace(/\$\$?[\s\S]*?\$\$?/g, ' ');
  const cjk = stripped.match(/[一-鿿぀-ヿ]/g)?.length ?? 0;
  const latinWords = stripped.match(/[A-Za-z0-9]+(?:[-'][A-Za-z0-9]+)*/g)?.length ?? 0;
  return cjk + latinWords;
}

export function formatDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatMonthDay(date: Date): string {
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${m}-${d}`;
}

/** 中文数字年份，用于期号等装饰场景 */
export function chineseYear(year: number): string {
  const digits = ['〇', '一', '二', '三', '四', '五', '六', '七', '八', '九'];
  return String(year)
    .split('')
    .map((d) => digits[Number(d)])
    .join('');
}

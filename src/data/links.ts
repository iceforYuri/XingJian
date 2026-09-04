/**
 * 友邻目录数据：集中维护，页面不硬编码。
 * status: active 正常；quiet 久未更新；broken 暂无法访问（仍会展示，但标记状态）。
 */

export interface FriendLink {
  name: string;
  url: string;
  note: string;
  kind: '博客' | '刊物' | '工具' | '朋友';
  status?: 'active' | 'quiet' | 'broken';
}

export const friendLinks: FriendLink[] = [
  {
    name: '地下丝绒',
    url: 'https://velvet-underground.example.com',
    note: '一位建筑师的城市观察笔记，写骑楼、菜场和天桥底下的事。',
    kind: '博客',
    status: 'active',
  },
  {
    name: 'Sample&Hold',
    url: 'https://sample-hold.example.com',
    note: '关于合成器与声音的月刊，更新很慢，但每一期都值得等。',
    kind: '刊物',
    status: 'active',
  },
  {
    name: '白日梦文库',
    url: 'https://daydream-lib.example.com',
    note: '短篇小说的自留地，偶尔也登朋友的稿子。',
    kind: '朋友',
    status: 'quiet',
  },
  {
    name: '标点符号研究所',
    url: 'https://punct.institute.example.com',
    note: '一本正经地研究逗号的网站，我读得津津有味。',
    kind: '博客',
    status: 'active',
  },
  {
    name: 'Paper Trail',
    url: 'https://papertrail.example.com',
    note: '独立杂志的扫描档案，找绝版刊物时总会先来这里。',
    kind: '工具',
    status: 'active',
  },
  {
    name: '夜航西飞',
    url: 'https://westnight.example.com',
    note: '曾经的飞行日志，去年域名过期后一直没有恢复。',
    kind: '博客',
    status: 'broken',
  },
];

/**
 * 生成文章配图：暖纸底 + 印刷制版风格的细线网格 PNG。
 * 纯 Node 标准库实现（zlib + 手写 PNG 块），无第三方依赖。
 * 用法：node scripts/gen-assets.mjs
 */
import { deflateSync } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
}

function encodePNG(width, height, paint) {
  const raw = Buffer.alloc((width * 3 + 1) * height);
  for (let y = 0; y < height; y++) {
    const row = y * (width * 3 + 1);
    raw[row] = 0;
    for (let x = 0; x < width; x++) {
      const [r, g, b] = paint(x, y, width, height);
      const i = row + 1 + x * 3;
      raw[i] = r;
      raw[i + 1] = g;
      raw[i + 2] = b;
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 2; // truecolor
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

// 简单确定性伪随机（避免每次构建输出抖动）
function prng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 0xffffffff;
  };
}

const PAPER = [239, 236, 228];
const INK = [31, 30, 26];
const RED = [178, 60, 42];

/** 纸底 + 噪点 + 网格细线 + 一条朱红规线 */
function plate({ seed, grid = 48, redLineY = 0.62 }) {
  const rand = prng(seed);
  const noise = [];
  for (let i = 0; i < 4096; i++) noise.push(rand());
  return (x, y, w, h) => {
    const n = noise[(x * 7 + y * 13) & 4095] * 10 - 5;
    let [r, g, b] = [PAPER[0] + n, PAPER[1] + n, PAPER[2] + n];
    if (x % grid === 0 || y % grid === 0) {
      r = r * 0.82;
      g = g * 0.82;
      b = b * 0.8;
    }
    if (Math.abs(y - h * redLineY) < 2) [r, g, b] = RED;
    if (x === 24 && y > h * 0.2 && y < h * 0.8) [r, g, b] = INK;
    return [r, g, b].map((v) => Math.max(0, Math.min(255, Math.round(v))));
  };
}

/** 行距示意：等距横线，行间一条红色基线 */
function leading({ seed }) {
  const rand = prng(seed);
  const noise = [];
  for (let i = 0; i < 4096; i++) noise.push(rand());
  return (x, y, w, h) => {
    const n = noise[(x * 5 + y * 11) & 4095] * 8 - 4;
    let [r, g, b] = [PAPER[0] + n, PAPER[1] + n, PAPER[2] + n];
    const step = Math.round(h / 12);
    if (y % step === 0 && x > 40 && x < w - 40) {
      r = 120;
      g = 117;
      b = 108;
    }
    if (Math.abs(y - step * 7) < 2 && x > 40 && x < w * 0.72) [r, g, b] = RED;
    return [r, g, b].map((v) => Math.max(0, Math.min(255, Math.round(v))));
  };
}

const outDir = join(root, 'src/content/blog/assets');
mkdirSync(outDir, { recursive: true });

writeFileSync(join(outDir, 'cover-typesetting.png'), encodePNG(1200, 630, plate({ seed: 42 })));
writeFileSync(join(outDir, 'figure-leading.png'), encodePNG(960, 540, leading({ seed: 7 })));
console.log('assets generated:', outDir);

import { readFile } from 'node:fs/promises';
import { setTimeout as wait } from 'node:timers/promises';
import { publicationDigest } from '../src/data/publication.ts';
import { parseIndex } from '../src/data/theme-index.ts';

async function snapshot(name) {
  const file = new URL(`../src/data/snapshots/${name}.json`, import.meta.url);
  return JSON.parse(await readFile(file, 'utf8'));
}

async function production() {
  const url = new URL('https://gridea.pro/publication.json');
  url.searchParams.set('check', Date.now());
  const response = await fetch(url, { signal: AbortSignal.timeout(10000) });
  if (!response.ok) throw new Error(`官网数据检查失败 HTTP ${response.status}`);
  const data = await response.json();
  if (!Number.isFinite(Date.parse(data.build)) || !data.digest) throw new Error('官网构建信息不完整');
  return data;
}

const expected = publicationDigest(parseIndex(await snapshot('themes')), await snapshot('releases'));
const previous = process.env.PREVIOUS_BUILD;
if (!previous) {
  const current = await production();
  console.log(`build=${new Date(current.build).toISOString()}`);
  console.log(`changed=${current.digest !== expected}`);
} else {
  // 部署钩子只确认请求已排队，等生产域名切换后再验证实际发布的数据。
  const deadline = Date.now() + 7 * 60 * 1000;
  while (Date.now() < deadline) {
    await wait(10000);
    try {
      const current = await production();
      if (Date.parse(current.build) > Date.parse(previous) && current.digest === expected) {
        console.log('官网已更新，主题和版本数据一致', current.build);
        process.exit(0);
      }
    } catch (error) {
      console.warn(error.message);
    }
  }
  throw new Error('官网未在预期时间内发布最新主题及版本数据');
}

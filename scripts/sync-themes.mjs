// 工作流用快照比对上游变化并触发重建。仓库里的兜底快照通过独立 PR 更新。
import { readFile, writeFile } from 'node:fs/promises';
import { fetchIndex } from '../src/data/theme-index.ts';

const snapshot = new URL('../src/data/snapshots/themes.json', import.meta.url);
const { data } = await fetchIndex(process.env.GITHUB_TOKEN);
const next = JSON.stringify(data, null, 2) + '\n';
if ((await readFile(snapshot, 'utf8')) !== next) {
  await writeFile(snapshot, next);
  console.log('changed');
} else {
  console.log('unchanged');
}

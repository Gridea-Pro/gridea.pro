// 只在主题索引变化时更新快照，由官网仓库现有部署流程重建静态页面。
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

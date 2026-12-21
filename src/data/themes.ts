import snapshot from './snapshots/themes.json';
import { fetchIndex, parseIndex, type Theme } from './theme-index';
export type { Theme } from './theme-index';

async function load(): Promise<Theme[]> {
  try {
    return (await fetchIndex()).themes;
  } catch (err) {
    console.warn(`[themes] 无法读取主题索引，使用快照。 ${(err as Error).message}`);
    return parseIndex(snapshot);
  }
}

let cache: Promise<Theme[]> | undefined;
export function getThemes(): Promise<Theme[]> {
  return cache ??= load();
}

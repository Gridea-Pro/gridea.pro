import { createHash } from 'node:crypto';
import type { Release } from './releases';
import type { Theme } from './theme-index';

// GitHub 的完整响应含实时下载次数等额外字段，只比对站点快照使用的数据。
export function releaseSnapshot(releases: Release[]) {
  return releases.filter((release) => !release.draft).map(({ tag_name, name, published_at, prerelease, draft, html_url, body, assets }) => ({
    tag_name, name, published_at, prerelease, draft, html_url, body,
    assets: assets.map(({ name, size, browser_download_url }) => ({ name, size, browser_download_url })),
  }));
}

export function publicationDigest(themes: Theme[], releases: Release[]) {
  const data = JSON.stringify({ themes, releases: releaseSnapshot(releases) });
  return createHash('sha256').update(data).digest('hex');
}

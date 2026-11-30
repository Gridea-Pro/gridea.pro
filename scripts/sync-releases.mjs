/**
 * Refresh src/data/snapshots/releases.json from GitHub Releases.
 *
 * The changelog and download pages read GitHub Releases at build time and fall back to this
 * snapshot when the API is unavailable. Committing a refreshed snapshot also triggers the Vercel
 * rebuild, which is how a new Gridea Pro release reaches the site.
 *
 * Usage: node scripts/sync-releases.mjs   (set GITHUB_TOKEN to avoid the anonymous rate limit)
 * Prints "changed" or "unchanged" so the workflow can decide whether to commit.
 */
import { readFileSync, writeFileSync } from 'node:fs';

const API = 'https://api.github.com/repos/Gridea-Pro/gridea-pro/releases?per_page=100';
const SNAPSHOT = new URL('../src/data/snapshots/releases.json', import.meta.url);

// Same fields as the Release / Asset interfaces in src/data/releases.ts.
const RELEASE_FIELDS = ['tag_name', 'name', 'published_at', 'prerelease', 'draft', 'html_url', 'body', 'assets'];
const ASSET_FIELDS = ['name', 'size', 'browser_download_url'];

const pick = (obj, keys) => Object.fromEntries(keys.map((k) => [k, obj[k]]));

const headers = { Accept: 'application/vnd.github+json' };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

const res = await fetch(API, { headers, signal: AbortSignal.timeout(30000) });
if (!res.ok) throw new Error(`GitHub API ${res.status}: ${await res.text()}`);

const releases = (await res.json())
  .filter((r) => !r.draft)
  .map((r) => ({ ...pick(r, RELEASE_FIELDS), assets: r.assets.map((a) => pick(a, ASSET_FIELDS)) }));
if (releases.length === 0) throw new Error('GitHub returned no published releases; refusing to wipe the snapshot');

// Matches the existing file: one-space indent, no trailing newline.
const next = JSON.stringify(releases, null, 1);
const prev = readFileSync(SNAPSHOT, 'utf8');
if (next === prev) {
  console.log('unchanged');
} else {
  writeFileSync(SNAPSHOT, next);
  console.log('changed');
}

/**
 * Refresh src/data/snapshots/releases.json from GitHub Releases.
 *
 * The changelog and download pages read GitHub Releases at build time and fall back to this
 * snapshot when the API is unavailable. The workflow requests a Vercel rebuild when
 * data changes. Maintainers update the fallback snapshot separately by pull request.
 *
 * Usage: node scripts/sync-releases.mjs   (set GITHUB_TOKEN to avoid the anonymous rate limit)
 * Prints "changed" or "unchanged" relative to the checked-in snapshot.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { releaseSnapshot } from '../src/data/publication.ts';

const API = 'https://api.github.com/repos/Gridea-Pro/gridea-pro/releases?per_page=100';
const SNAPSHOT = new URL('../src/data/snapshots/releases.json', import.meta.url);

const headers = { Accept: 'application/vnd.github+json' };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

const res = await fetch(API, { headers, signal: AbortSignal.timeout(30000) });
if (!res.ok) throw new Error(`GitHub API ${res.status}: ${await res.text()}`);

const releases = releaseSnapshot(await res.json());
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

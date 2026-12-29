# 官网维护与工程标准 / Website engineering standards

本规范适用于 Gridea Pro 官网及官方文档。目标不是追逐框架版本，而是让用户在任何受支持的设备上快速、可靠地找到准确答案并完成任务。

## 1. Technical baseline / 技术基线

- Astro 7, Starlight 0.43, Vercel adapter 12; exact direct dependencies and `package-lock.json` are the source of truth. Node 24 is the CI baseline. Package version decisions are based on verified current stable releases and peer/engine compatibility.
- Google Chrome [Modern Web Guidance v1.0.5](https://github.com/GoogleChrome/modern-web-guidance/tree/f86bda736bdb4cf7391e097b74adb0c2c8b700d0/skills/modern-web-guidance), Apache-2.0, is the browser-platform reference. For each UI change identify relevant guidelines (HTML, CSS, JS, accessibility, performance, security), use native features and progressive enhancement. The reference is pinned and may be reviewed as new releases arrive; never automatically execute unpinned commands.
- Use the [Astro upgrade guides](https://docs.astro.build/en/guides/upgrade-to/v7/) and relevant official primary documentation for framework, tooling and API changes. The web guidance is not a substitute for backend or infrastructure standards.
- Prefer simple typed functions, shared components and facts, semantic HTML, meaningful names, explicit boundaries, stable URLs, and a restrained visual system. Avoid excessive abstractions, duplicated logic, opaque values and hidden side effects. Keep accessibility, keyboard operation, OS text scaling, reduced motion, and dark/light themes in the design review.
- Browser policy: choose Baseline widely available features by default. Test modern desktop and mobile; preserve existing CSS compatibility targets (including Safari/iOS 16.4) until a deliberate support decision is made. For newer features, feature-detect and provide a graceful fallback rather than hiding core content. Local browser simulations do not replace actual Safari or iOS tests.

## 2. Docs as code / 文档质量

- Product release/tag, actual asset, or reproducible isolated product behavior is the source for claims. Main-only development features are next drafts. One fact source drives descriptions and public machine output.
- Each guide has one primary user task, requirements, applicable version, steps, observable success, failure guidance and related links. Dangerous commands require a safe alternative and explicit prerequisites; never recommend blanket security bypasses.
- Preserve existing URLs with accurate migration notes or explicit redirects. A missing translation must remain honestly absent, not a misleading fallback. New paired localizations have stable identity, matching version and links, human-readable natural translation and structured pair review. Add a build-time pairing gate before enabling the full English documentation collection.
- No duplicate SEO copy, false ratings or manufactured claims; metadata and structured data must match accessible content. Measure actual availability, search/AI answers and performance; do not treat indexing or ranking as guaranteed.

## 3. Dependency maintenance / 依赖治理

Every week, inspect `npm outdated` and security advisories; record real findings and prioritize exploitability, affected functions and supported version windows. Evaluate new versions together with peer dependencies, runtime compatibility, package integrity, license and lifecycle scripts. Update compatible stable versions through a focused PR with exact direct versions and the lockfile; only add dependencies justified by actual usage. Do not blind-update, bypass peer conflicts, use unpinned install scripts, or conflate all transitive package versions with the latest of each independent package. For major upgrades, compare all existing routes, content, code examples and interaction before and after. Revert through an ordinary PR if the upgraded production build fails.

## 4. Definition of done / 验收

1. A small PR states the user-facing objective, affected routes/files, formal-version evidence, risk and rollback. A significant architecture/configuration or permission change needs owner decision; regular content and maintenance follow the established contributor workflow.
2. Check source changes, exact package versions, tests and build. Use a clean install and the existing lockfile. Run:
   - `npm ci --no-audit --no-fund`
   - `npm run build`
   - `npm run test:site` (synthetic positive and negative tests)
   - `npm run check:site` (Python 3.11+ standard library, no network).
3. Static artifact verifier checks canonical, language, title, description, headings, structured data syntax, same-site route/anchor targets, sitemap consistency, and Pagefind files. It intentionally does not prove external URLs, actual translations, real rich-result eligibility, or browser behavior.
4. For a UI or major framework change, verify viewport boundaries, keyboard/focus, search, theme toggles, navigation and actual content with desktop/mobile browser tests. Compare against a known-good baseline, and document any intentional diffs; never fake an untested device.
5. Existing GitHub validation and Vercel preview must pass. Independently review security-sensitive, migration, thematic, localization and contract changes; do not make the release/theme automatic snapshot writers fail by imposing an untested policy. Publish only after quality checks; verify actual production content and links after merge, not merely a successful build.
6. Keep work logs by task, acceptance status, follow-up and deadline. Daily review open P0/P1; weekly rotate dependency/security, documentation pair, accessibility and crawl checks; monthly revisit debt, current guidance, performance and information architecture. Fix genuine signals rather than rewriting working components for novelty.

A deterministic gate catches known regressions; it is not proof of universal best practice. Record exceptions, evidence, owner and review date, and remove exceptions once the constraint is gone.

### 官网数据更新

主程序发布版本时会通知官网重建。每六小时，`Refresh website data` 还会对照正式站点的 `/publication.json` 检查主题和版本。工作流仅在 `main` 使用 `website-refresh` 环境的部署钩子。重新构建后，必须在官网读到新的构建时间和匹配的内容摘要才算成功。部署失败后可在 Actions 中重跑，勾选强制构建可重新发布同一批数据。

兜底快照有变化时，从该次运行下载 `website-snapshots`，核对上游内容后将两个 JSON 文件放入 `src/data/snapshots/`，单独提交 PR。也可用 Node 24 执行 `node scripts/sync-themes.mjs` 和 `node scripts/sync-releases.mjs` 生成最新快照。更新快照的 PR 可以独立审核，官网发布无需等待合并。

### Current dependency risk register (2026-12-25)

Registry `npm audit --omit=dev` comparison: previous lockfile 31 findings (3 critical / 20 high / 7 moderate / 1 low), new compatible stable lockfile after an explicitly scoped security override 9 (0 critical / 3 high / 6 moderate). These are audit package findings, not a count of exploits affecting the deployed site.

- **Temporary scoped override:** `@vercel/routing-utils` pins vulnerable `path-to-regexp` 6.1.0; same-major 6.3.0 fixes [GHSA-9wv6-86v2-598j](https://github.com/advisories/GHSA-9wv6-86v2-598j). Recheck generated Vercel routes, build and preview before merge. Remove the override when upstream consumes a fixed compatible version.
- **Remaining upstream advisories:** `tar` (via Vercel NFT/node-pre-gyp), `domutils` and `css-select` (via Astro/SVGO) and related moderate findings. No compatible fixed parent release was identified on the then-latest direct versions. The site's public output is static; these chains principally operate during build/processing, which does not imply the build supply chain is safe. Keep untrusted archives out of build inputs, review contributed HTML/SVG and asset URLs, avoid executing package lifecycle scripts when not required, and re-evaluate the actual reachability when adding server routes. Do not force unrelated major versions or an audit-suggested downgrade without isolated migration and regression.
- Owner: website maintainer. Recheck security advisories and upstream release constraints by 2026-12-31 and weekly thereafter, sooner on new relevant disclosure. If a practical supported fix exists, prioritize a focused PR. The quality gate must not declare the site vulnerability-free.

The `Validate website` workflow runs the production build, selected output artifact checks, `test:site`, and `check:site` on pull requests and main pushes. Run these checks locally before review; GitHub must report the actual workflow successful before merging ordinary maintainer PRs. This workflow does not modify branch protection or the existing release/theme automation permissions.

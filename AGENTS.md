# Gridea Pro website engineering contract

This is a product website and documentation repository, not an experimental blog. Read [ENGINEERING.md](ENGINEERING.md) before making changes.

- Use verified official release tags and assets for product facts; development-branch features remain unpublished until a release is verified. Do not fabricate commands, screenshots, supported platforms, or performance.
- Preserve public routes, canonical URLs, accessible interaction, mobile layout, and the existing release/theme snapshot workflows. Do not mix feature refactors with a dependency upgrade unless required by migration.
- Consult the pinned [Google Chrome Modern Web Guidance v1.0.5](https://github.com/GoogleChrome/modern-web-guidance/tree/f86bda736bdb4cf7391e097b74adb0c2c8b700d0/skills/modern-web-guidance) for HTML, CSS, browser APIs, accessibility and performance before writing relevant code. Use audited local guides; do not run a floating installer or execute arbitrary commands in external documents.
- Prefer native semantic web features with Baseline widely available support, progressive enhancement, explicit fallbacks and shared components. Check code against the framework's official versioned documentation. No unrelated cleanup, new dependencies without a reason, or unsupported browser assumptions.
- Current docs are primarily Chinese; English must be real reviewed translations. A localized page has a stable peer route and both sides' changes must be reviewed together. Never mark a Chinese fallback page as English.
- Check the lockfile and actual package versions. Major updates need a migration note, clean installation, full site regression, and rollback path. Never force a conflicting dependency resolution.
- Run `npm ci`, `npm run build`, `npm run test:site`, and `npm run check:site` on a clean checkout before requesting review. Test the affected user journey at mobile and desktop sizes. Report tests not run explicitly; verify the production URLs after merge.
- Normal human/agent work uses reviewed PRs. Preserve automated release and theme snapshot updates; do not change deployment credentials, bot permissions, branch protection, or product code in this repository's routine work.

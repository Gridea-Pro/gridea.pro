<p align="center">
  <img src="public/appicon.png" alt="Gridea Pro" width="128">
</p>

<h1 align="center">Gridea Pro</h1>

<p align="center">
  <strong>一个简洁的开源跨平台桌面端静态博客写作客户端</strong>
</p>

<p align="center">
  <a href="https://gridea.pro">官网</a> &nbsp;|&nbsp;
  <a href="https://gridea.pro/docs/">文档</a> &nbsp;|&nbsp;
  <a href="https://gridea.pro/download/">下载</a> &nbsp;|&nbsp;
  <a href="https://gridea.pro/themes/">主题</a> &nbsp;|&nbsp;
  <a href="https://gridea.pro/changelog/">更新日志</a>
</p>

---

此仓库是 **Gridea Pro** 官方网站的源代码。Gridea Pro 是 [Gridea](https://github.com/getgridea/gridea) 的下一代版本 —— 一个在 GitHub 上获得 10,000+ Stars 的桌面端静态博客写作客户端。

## 功能特性

- 内置 Markdown 编辑器，所见即所得
- 多主题支持，一键切换
- 一键部署到 GitHub Pages、Vercel、Netlify 等平台
- 文章、闪念、分类、标签、评论管理
- 支持 **macOS** · **Windows** · **Linux** 三大平台

## 项目结构

- `astro.config.mjs`：Astro、Starlight、Vercel 适配器与文档导航。
- `src/pages/`、`src/components/`、`src/layouts/`：官网营销页面与共享组件。
- `src/content/docs/`：Starlight Markdown / MDX 文档。
- `src/data/`：产品实体、发行版与主题快照。
- `scripts/`：快照同步与站点质量验证。
- `public/`：公开静态资源。

## 本地开发

使用 Node.js 24 和 npm；产物验证另需 Python 3.11+。从锁定的依赖安装，不必安装全局 Astro：

```bash
git clone https://github.com/Gridea-Pro/gridea.pro.git
cd gridea.pro
npm ci
npm run dev
npm run build
npm run check:site
```

开发预览通常为 http://localhost:4321 。请参阅 [ENGINEERING.md](ENGINEERING.md) 的工程标准及 [AGENTS.md](AGENTS.md) 的协作约定。

## 参与贡献

欢迎通过 [Issues](https://github.com/Gridea-Pro/gridea.pro/issues) 反馈问题或提交 Pull Request。

## 开源协议

本项目基于 [GPL-3.0](https://www.gnu.org/licenses/gpl-3.0.html) 协议开源。

---

<p align="center">
  &copy; 2026 Gridea Pro Contributors
</p>

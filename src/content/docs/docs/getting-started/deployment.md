---
title: 发布部署
description: 将 Gridea Pro 生成的静态博客一键部署到 GitHub Pages、Vercel、Netlify 或自定义服务器。
---

写好文章后，只需一键即可将博客部署到线上。Gridea Pro 支持多种部署方式。

## 一键部署流程

1. 在左侧边栏的 **配置** 页中，按照[基础配置](/docs/getting-started/configuration/)连接并启用需要发布的平台，确认域名及该平台的仓库、项目或服务器信息。
2. 保存准备发布的文章，使用本地预览确认主题和内容。
3. 点击左侧边栏底部的 **同步** 按钮。v1.4.0 会重新渲染静态站点，并对已启用的平台分别调用相应的发布实现；启用 CDN 且配置了令牌时还会处理媒体文件上传；具体上传结果取决于实际配置和平台响应。
4. 查看应用的部署结果；如果启用了多个平台，要分别确认各平台的实际站点。Git 仓库推送成功不等于 GitHub Pages 等服务的最终网站已经更新，仍需检查托管平台状态和公开页面。

:::note
GitHub/Coding 推送静态产物到目标 Git 分支；其他内置平台采用对应平台 API 或文件传输。支持线上版本核验（如 ESA、EdgeOne）的实现可在确认线上发行版本与内容一致时跳过本次平台发布流程；其他平台仍可能通过缓存或文件差异检查减少上传。实际耗时和传输内容视平台、内容和网络而定。
:::

## 支持的部署平台

v1.4.0 设置页提供八个内置入口：

| 平台 | 发布机制 | 详细指南 |
|------|----------|----------|
| GitHub Pages | Git | [GitHub Pages](/docs/deployment/github-pages/) |
| Netlify | API | [Netlify](/docs/deployment/netlify/) |
| Vercel | API | [Vercel](/docs/deployment/vercel/) |
| Cloudflare | 静态资源上传 | [Cloudflare](/docs/deployment/cloudflare/) |
| ESA Pages | 静态资源上传 | [ESA Pages](/docs/deployment/esa/) |
| EdgeOne Pages | 静态资源上传 | [EdgeOne Pages](/docs/deployment/edgeone/) |
| Coding Pages | Git | [Coding Pages](/docs/deployment/coding/) |
| SFTP / FTP | 文件传输 | [SFTP / FTP](/docs/deployment/sftp/) |

也可以导出静态站点 ZIP，[自行部署到服务器](/docs/deployment/custom-server/)。详见[部署方式概述](/docs/deployment/)。

## 部署前检查

- 目标平台已经启用，凭据有效，仓库、项目或服务器信息正确。
- 所用域名正确，预览时主题和文章正常。
- 对 GitHub 与 Coding，请再次核对配置的目标分支。根据 v1.4.0 Git 发布实现，产物推送使用强制推送；建议使用只存放生成文件的发布分支，勿覆盖源文件与非生成提交。请勿在推送被拒时直接手动强推。

若同步失败，先查看具体错误并参阅[常见问题](/docs/faq/#同步部署失败)，不要把认证错误、目标错误和分支拒绝混为一谈。

## 自定义域名

如果你有自己的域名，可以将其绑定到博客：

1. 在部署平台绑定自定义域名，按该平台给出的实际记录要求配置 DNS。
2. 在 Gridea Pro 的目标平台配置中填写站点域名。
3. 等待平台确认域名及 HTTPS 可用；访问实际地址检查。

## 部署输出结构

以下是典型静态输出结构示例，实际子路径和页面随主题、站点路由及内容配置变化：

```
output/
├── index.html              # 首页
├── page/2/index.html       # 分页
├── post/<slug>/index.html  # 文章详情页
├── archives/index.html     # 归档页
├── tags/index.html         # 标签汇总页
├── tag/<name>/index.html   # 单个标签页
├── about/index.html        # 关于页
├── styles/                 # CSS 文件
├── media/                  # 图片等媒体文件
└── 404.html                # 错误页面
```

:::note
静态资源路径中不包含 `assets/` 前缀。主题目录中的 `assets/styles/main.css` 在输出中变为 `/styles/main.css`。详见[主题架构文档](/docs/themes/)。
:::

更多部署细节请查阅[部署方式概述](/docs/deployment/)。

**版本依据：** [同步按钮与发布回执](https://github.com/Gridea-Pro/gridea-pro/blob/v1.4.0/frontend/src/layouts/MainLayout.vue)、[部署服务](https://github.com/Gridea-Pro/gridea-pro/blob/v1.4.0/backend/internal/service/deploy_service.go)、[平台配置入口](https://github.com/Gridea-Pro/gridea-pro/blob/v1.4.0/frontend/src/views/settings/components/BasicSetting.vue)。

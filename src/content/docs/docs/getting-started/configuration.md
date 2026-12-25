---
title: 基础配置
description: 配置 Gridea Pro 的站点信息、远程仓库连接和主题选择，让博客准备就绪。
---

首次启动 Gridea Pro 后，你需要完成几项基础配置，包括站点信息、发布目标与主题选择。以下以 v1.4.0 为准。

## 站点信息

在 Gridea Pro 左侧边栏点击 **主题**，切换到 **基础配置** 标签页：

| 配置项 | 说明 | 示例 |
|--------|------|------|
| 网站名称 | 博客的显示名称 | `我的技术博客` |
| 网站描述 | 一句话介绍，用于 SEO | `记录编程学习与思考` |
| 头像 | 博主头像图片 | 上传图片 |
| 网站作者 | 作者显示名称 | `我的名字` |
| 站点语言 | 用于 RSS、PWA 等语言元数据 | 简体中文 |

:::tip
发布域名在左侧边栏的 **配置** 页选择具体平台设置。v1.4.0 渲染时如果已经有主题域名配置，则优先用该值；否则使用当前发布设置的 CNAME（非空时）或平台域名，生成 RSS、SEO 等绝对链接时以此口径为基础。配置后请通过预览/实际发布核对。
:::

## 远程仓库配置

Gridea Pro 通过 Git、平台 API 或 SFTP/FTP 将生成的静态文件发布到目标托管服务。在左侧边栏 **配置** 页中，每个平台都是一张独立的卡片，你可以在同一个应用里同时配置多个平台。

### OAuth 一键授权（推荐）

在 v1.4.0 中，GitHub、Netlify、Vercel、Cloudflare 和 EdgeOne Pages 支持授权登录。各平台自动创建仓库或项目、回填字段的行为不同；请按对应部署指南补齐所需信息。Gitee Pages 已退役，旧站参见[迁移指南](/docs/deployment/gitee/)。

下面以使用本地回调的授权流程为例：

1. Gridea Pro 在本地 `127.0.0.1` 启动一次性回调服务。
2. 用系统默认浏览器打开平台的授权页面。
3. 你登录并点 **同意授权**，平台把浏览器跳回本地回调。
4. Gridea Pro 完成授权后使用其本地凭据存储机制保存授权信息；不同系统的凭据后端及可用性可能不同。不要将实际令牌写进公开文章或发布仓库。
5. 支持相应回填的字段会自动填入卡片；其他字段须按照平台指南手动配置。

每个平台的具体差异（固定端口 vs 随机端口、是否自动建仓、哪些字段需要手填、如何取消授权等）请参见 [OAuth 授权总览](/docs/deployment/oauth/) 以及对应平台的部署文档：

- [GitHub Pages OAuth 授权](/docs/deployment/github-pages/#使用-oauth-授权推荐)
- [Netlify OAuth 授权](/docs/deployment/netlify/#使用-oauth-授权)
- [Vercel OAuth 授权](/docs/deployment/vercel/#使用-oauth-授权)
- [Cloudflare 授权登录](/docs/deployment/cloudflare/#使用授权登录推荐)
- [EdgeOne Pages 登录授权](/docs/deployment/edgeone/#使用登录授权推荐)

### 手动配置 Token

如果所在网络无法完成 OAuth 流程（例如回调端口被占用、无法打开平台登录页）或者需要在 GitHub 使用手动凭据（例如私有仓库），可在平台卡片点击 **手动配置**。字段是按平台变化的，以下为 GitHub/Coding 的 Git 类型示例：

1. **仓库地址** — 格式如 `https://github.com/<用户名>/<仓库>`
2. **分支** — 填写实际目标仓库的发布分支，例如 `main`
3. **用户名 / 邮箱** — 作为 Git 提交的 author
4. **令牌** — 从平台后台生成的个人访问令牌；若平台认证要求令牌用户名，填写相应字段

#### GitHub 手动配置示例

```
平台: GitHub
仓库: https://github.com/username/username.github.io
分支: main
Token: <你的实际令牌>
域名: https://username.github.io
```

:::caution
GitHub 经典 Personal Access Token 的权限需满足真实目标仓库访问；私有仓库使用经典令牌时请按 [GitHub Pages 手动配置说明](/docs/deployment/github-pages/) 核对 `repo` 权限。凭据应妥善保存，不公开、不放进站点源备份文档。对于 Git 发布，v1.4.0 向配置的目标分支强制推送生成产物，建议使用专用发布分支。
:::

:::tip
手动配置后检查卡片的已配置状态并确保平台已启用。支持 OAuth 的五种平台可以按对应指南改用授权登录；Coding、ESA 与 SFTP/FTP 走其实际手动配置流程。
:::

## 导航菜单

在左侧边栏 **菜单** 页中管理导航链接。每个菜单项对应模板变量中的 `menu.name` 和 `menu.link`。

推荐配置以下基础菜单：

- 首页 -- `/`
- 归档 -- `/archives`
- 标签 -- `/tags`
- 关于 -- `/about`

## 主题选择

在左侧边栏 **主题** 的主题选择页浏览和切换主题。Gridea Pro 内置了几款默认主题，你也可以安装社区主题。

每个主题可能有独立的配置选项（例如 Jinja2/Pongo2 模板可通过 `theme_config` 访问相应自定义值），切换主题后请检查主题设置面板，根据需要调整颜色、布局等选项。

:::note
站点共用配置与各主题的自定义配置分别保存。不同引擎的模板变量访问方式见对应主题文档。详见[模板变量参考](/docs/reference/template-variables/)。
:::

## 数据存储位置

v1.4.0 的默认站点源路径是用户主目录下的 `Documents/Gridea Pro`；如果偏好设置的站点列表中已配置有效活跃站点，应用使用该站点的实际路径。以下为默认路径示例：

| 平台 | 默认路径 |
|------|----------|
| macOS | `~/Documents/Gridea Pro` |
| Windows | `C:\Users\<用户名>\Documents\Gridea Pro` |
| Linux | `~/Documents/Gridea Pro` |

站点源目录包含 `posts/`、`themes/`、图片与 `config/` 等；可通过侧栏底部齿轮「设置」打开偏好设置，在「站点」页添加、选中实际目录。建议备份完整源数据，不仅备份 `output/`。账号凭据、应用全局站点列表和第三方评论等不一定都在站点目录里，不应仅以目录备份证明完整恢复。详见[从 Gridea 迁移](/docs/getting-started/migration/)。

完成配置后，前往[写第一篇文章](/docs/getting-started/first-post/)开始创作。

**版本依据：** [主题基础配置界面](https://github.com/Gridea-Pro/gridea-pro/blob/v1.4.0/frontend/src/views/theme/components/SiteInfoSetting.vue)、[侧边栏路由](https://github.com/Gridea-Pro/gridea-pro/blob/v1.4.0/frontend/src/layouts/MainLayout.vue)、[平台配置界面](https://github.com/Gridea-Pro/gridea-pro/blob/v1.4.0/frontend/src/views/settings/components/BasicSetting.vue)、[站点启动目录](https://github.com/Gridea-Pro/gridea-pro/blob/v1.4.0/backend/pkg/boot/boot.go)、[域名解析规则](https://github.com/Gridea-Pro/gridea-pro/blob/v1.4.0/backend/internal/domain/setting.go)、[RSS 生成](https://github.com/Gridea-Pro/gridea-pro/blob/v1.4.0/backend/internal/engine/seo_generator.go)、[PWA 语言元数据](https://github.com/Gridea-Pro/gridea-pro/blob/v1.4.0/backend/internal/engine/pwa_generator.go)。

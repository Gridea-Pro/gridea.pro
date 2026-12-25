---
title: 常见问题
description: Gridea Pro 常见问题与解答：Gridea Pro 是什么、由谁开发、与 Gridea 的关系，以及安装、使用、主题开发和部署中的常见问题。
---

## 关于 Gridea Pro

### Gridea Pro 是什么？

Gridea Pro 是一款开源、免费、跨平台的桌面端静态博客写作客户端，支持 macOS、Windows 与 Linux。它由 Eliauk（GitHub：[@Tespera](https://github.com/Tespera)）创建并主导维护，社区贡献者共同参与。Gridea Pro 基于 Go、Wails 与 Vue 3 从零重写了自 2022 年起停止维护的开源博客客户端 Gridea（原作者 EryouHao），兼容 Gridea 的站点数据与主题，以 GPL-3.0 协议开源。

### Gridea Pro 由谁开发？

Gridea Pro 由 Eliauk 创建并主导维护，社区贡献者共同参与。Eliauk 是一名软件产品经理，也是原版 Gridea 的长期用户，Gridea Pro 的产品思考与技术设计记录在其个人博客[「述尔」](https://are.ink/)。详见[关于 Gridea Pro](/about/)。

### Gridea Pro 和 Gridea 是什么关系？

Gridea Pro 是 Gridea 的从零重写版本，独立开发，并非 Gridea 原团队出品。它延续了 Gridea「让每个人都能轻松拥有博客」的理念，兼容 Gridea 的站点数据与主题，可以直接从 Gridea 迁移，参见[从 Gridea 迁移](/docs/getting-started/migration/)。

### Gridea Pro 收费吗？

Gridea Pro 完全免费，源代码以 GPL-3.0 协议公开在 [GitHub](https://github.com/Gridea-Pro/gridea-pro)。v1.4.0 客户端内置 AI 每日最多 20 次、每分钟最多 5 次；自定义模型不受这项客户端限额约束，但服务商的费用与用量限制仍适用。详见 [AI 助手](/docs/features/ai-assistant/)。

### Gridea Pro 与 Hugo、Hexo 有什么区别？

Hugo 与 Hexo 是面向开发者的命令行工具，需要使用终端、编辑配置文件并自行配置部署流程。Gridea Pro 是图形界面的桌面应用，内置 Markdown 编辑器、可视化主题配置与一键发布，面向希望专注写作、不愿接触命令行的写作者。


## 安装相关

### Linux 上启动后白屏或崩溃

先确认安装的是实际系统和架构匹配的官方包。v1.4.0 Linux 发行资产仅 x86_64，DEB 面向 Ubuntu 24.04+，RPM 面向 Fedora 39+，应用需要 WebKit2GTK 4.1。旧的 WebKit2GTK 4.0 不满足该版本依赖。

按[安装指南](/docs/getting-started/installation/#linux)检查包管理器依赖或 AppImage 的系统环境。如果仍无法启动，请记录系统版本、安装包名称及终端错误，不要强制忽略依赖。

### macOS 提示"已损坏，无法打开"

先确认安装包来自[官网](/download/)或官方 GitHub Releases，并按[安装指南](/docs/getting-started/installation/#校验下载文件)核对 SHA-256。校验失败时应重新下载，不要解除系统防护；确认文件完整却仍有问题时，请记录具体错误并反馈。针对未签名应用的单次系统提示，请参阅同一[安装指南](/docs/getting-started/installation/#macos)。

### Windows SmartScreen 拦截

本版本 Windows 安装包暂未签名。先确认来源、架构和 SHA-256，阅读 Windows 的警告，不关闭全局系统保护。若缺少 WebView2 或无法启动，请参阅[Windows 安装步骤](/docs/getting-started/installation/#windows)。

## 使用相关

### 文章预览和实际部署效果不一致

检查以下几点：
1. 站点域名 (`config.domain`) 是否正确配置
2. 静态资源路径是否使用了 `assets/` 前缀（不应该使用，详见[主题系统概述](/docs/themes/)）
3. 是否有依赖绝对路径的资源链接

### 同步部署失败

常见原因和解决方案：

| 错误信息 | 原因 | 解决方案 |
|----------|------|----------|
| 401 Unauthorized | 平台未接受当前凭据 | 核对对应平台凭据状态，按平台说明重新授权或更新令牌 |
| 403 Forbidden | 平台拒绝此次请求 | 按具体错误检查平台、目标资源访问权限及对应认证方式；并非所有平台都使用 GitHub 的 `repo` 权限 |
| 远程仓库不存在 | 仓库地址写错 | 核对仓库完整 URL |
| push rejected（GitHub / Coding） | 远端拒绝此次 Git 推送；原因以完整远端错误为准 | 检查实际目标仓库、分支、凭据、平台分支规则；不要直接手动强推或关闭保护规则 |

在 v1.4.0 中，GitHub / Coding 将本地生成的 `output/` 推送到配置的远程分支，使用强制推送，并非普通的非快进合并流程（[Git 发布源码](https://github.com/Gridea-Pro/gridea-pro/blob/v1.4.0/backend/internal/deploy/git_deployer.go)）。如果目标保存了手工提交或源文件，请先保留其备份，核对是否选错目标；建议另用专门发布生成产物的分支。GitHub Pages 的实际发布来源设置见 [GitHub 官方说明](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)。

### 图片无法显示

- 确认图片已通过编辑器上传（而非仅插入外部链接）
- 检查图片路径是否正确
- 部署后检查图片文件是否存在于输出目录中

## 主题开发相关

### 模板渲染输出空白或 `<no value>`

**Jinja2：** 最可能是变量名拼写错误。对照[模板变量表](/docs/reference/template-variables/)逐字核对。

**Go Templates：** 变量名必须使用 PascalCase。`.config.siteName` 应为 `.Config.SiteName`。

:::tip
善用[易错变量速查表](/docs/reference/template-variables/#易错变量速查)，它列出了最常见的拼写错误。
:::

### Jinja2 模板报 "filter not found" 错误

Pongo2 的过滤器参数使用冒号语法，不是括号：

```jinja2
{# 正确 #}
{{ value|default:"fallback" }}

{# 错误 -- 会报 filter 解析错误 #}
{{ value|default("fallback") }}
```

### Go Templates 渲染 panic

几乎所有 panic 都是因为访问了 nil 对象的字段。务必在访问嵌套字段前判空：

```go-template
{{ if .Post }}{{ .Post.Title }}{{ end }}
```

### post.date 使用 date 过滤器报错

`post.date` 已经是格式化后的字符串，不是 `time.Time` 对象。直接输出即可：

```jinja2
{# 正确 #}
{{ post.date }}

{# 错误 #}
{{ post.date|date:"2006-01-02" }}
```

只有 `now` 变量是 `time.Time` 对象，可以使用 `|date` 过滤器。

### 自定义 CSS/JS 被转义为纯文本

在 Jinja2 中输出 HTML/CSS/JS 内容时必须使用 `|safe` 过滤器：

```jinja2
{{ theme_config.customCss|safe }}
{{ theme_config.headerScript|safe }}
```

在 Go Templates 中使用 `safeHTML` 或 `safeCSS` 函数。

## 部署相关

### GitHub Pages 部署后 CSS 样式丢失

如果使用 `<用户名>.github.io/<仓库名>/` 形式的地址，需要确保站点域名配置中包含仓库名路径，或在模板中使用相对路径引用资源。

### Vercel/Netlify 部署后 404

确认 Build Command 留空，Publish Directory 设置为 `.`（根目录），因为 Gridea Pro 已经生成了完整的静态文件。

---

如果以上内容未能解决你的问题，请在 [GitHub Issues](https://github.com/getgridea/gridea-pro/issues) 中提交反馈。

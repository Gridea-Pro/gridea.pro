---
title: 评论系统
description: 了解 v1.4.0 的七种评论平台配置、主题兼容性和桌面端评论管理范围。
---

Gridea Pro v1.4.0 提供七种评论平台的配置入口。实际博客上的评论框由所选主题渲染；客户端管理评论的功能则取决于该平台的后端实现和你填写的配置。**支持配置不等于支持应用内回复、删除或完整审核。**

## 支持的评论平台

| 平台 | 评论数据或服务 | 应用内查看 | 应用内回复 | 应用内删除 |
| --- | --- | --- | --- | --- |
| Gitalk（Issue 模式） | GitHub Issues | 近期公开仓库评论 | 未实现 | 未实现 |
| Giscus | GitHub Discussions | 未实现 | 未实现 | 未实现 |
| Disqus | Disqus 服务 | 未实现 | 未实现 | 未实现 |
| Valine | LeanCloud | 支持 | 支持 | 需要 Master Key |
| Waline | Waline 后端 | 支持；认证失败可能降级 | 支持 | 需要有效管理员令牌 |
| Twikoo | Twikoo 后端 | 近期评论 | 支持 | 未实现 |
| Cusdis | Cusdis 服务 | 未实现 | 未实现 | 未实现 |

表格依据 v1.4.0 的桌面端评论提供者实现；**支持**表示接口已实现，不保证所有第三方托管版本、权限配置或网络条件下请求都会成功。未实现的管理功能请使用相应平台自己的后台。

## 基本配置

1. 在左侧导航进入 **评论** 页面，点击右上角齿轮，打开 **评论配置**。
2. 开启 **启用评论**，选择评论平台并填写其参数。七种平台的配置分别保存，切换通常不清空其他平台的值，也不会迁移已有评论。
3. 点击 **保存**。客户端会刷新评论列表；列表出现不代表生成站点的评论组件已正确加载。
4. 选择确实支持该平台的主题，预览文章页、检查配置与网络，再发布站点。发布后访问实际文章检查评论框及允许的管理功能。

## 各平台配置详解

每个平台的服务创建、权限及版本要求以其官方文档为准。以下字段是 Gridea Pro v1.4.0 的实际配置入口。

### Gitalk

此版采用旧式 GitHub Issue 评论集成配置：Client ID、Client Secret、仓库（repo）、所有者（owner）及管理员（admin）。不同主题可能以不同方式使用这些公开前端配置。

:::danger
v1.4.0 部分内置主题会将 Gitalk 的 Client Secret 写入生成文章的浏览器端脚本，包括 inotes。启用前必须确认主题和 OAuth 方案的安全性，不要将需要保持机密的应用凭据填入会公开渲染的配置。若已使用此方式公开过真实密钥，应核查发布产物并在原平台撤销或轮换受影响的密钥；仅删除页面上的字串不能撤销已暴露凭据。新站若没有已验证安全的集成，优先选择不需要将这类密钥写入前端的方案。
:::

原有 Issue 模式的客户端仅实现近期公开评论读取；回复、删除请使用 GitHub 的管理界面。不同 Gitalk 上游版本的授权方式不一定与此版主题相同，参见 [Gitalk 官方项目](https://github.com/gitalk/gitalk)，不要将更高版本的功能视为已内置。

### Giscus

在支持 Giscus 的主题中配置 GitHub Discussions 评论。按 [Giscus 官方配置](https://giscus.app/) 确认仓库公开、启用 Discussions 并安装 Giscus App，获取以下字段：

- Repository（`owner/repo`）和 Repository ID。
- Category 和 Category ID。

v1.4.0 的应用配置没有独立的 Mapping 或 Theme 选择字段，这类参数由主题决定。管理评论请前往 GitHub Discussions，桌面端管理尚未实现。

### Disqus

在 [Disqus](https://disqus.com/) 创建或管理站点并获取 Shortname。客户端还提供 API 和 API Key 字段，主题可选择如何使用。v1.4.0 Disqus 的桌面端查看、回复、删除均未实现；请使用 Disqus 自己的后台。

### Valine

参见 [Valine 官方文档](https://valine.js.org/)，配置 LeanCloud 应用的 App ID、App Key 和 Server URLs。Master Key 用于应用内删除评论；只使用你有权限管理的服务，把管理员信息与公开组件需要的字段区分开来。具体权限规则由 LeanCloud 应用配置决定。

### Waline

按照 [Waline 官方文档](https://waline.js.org/) 准备可访问的服务端。v1.4.0 的实际客户端配置为：

- **Server URLs**：Waline 服务地址，供主题前端连接。
- **Master Key**：自己的 Waline 服务管理员令牌，用于应用内管理。Waline 模式的配置表单要求填写此项才能启用并保存。请通过自己已授权的管理账号按应用内说明配置，切勿将管理员令牌放在主题或公开前端。

若应用内只有近期公开留言，不能证明已获得管理权限；v1.4.0 的管理列表遇到 401 认证失败时，可能降级为公开近期评论。检查管理员令牌及服务端访问策略，再执行回复与删除。无需在实际发布站点中暴露管理令牌。

### Twikoo

按照 [Twikoo 官方文档](https://twikoo.js.org/) 创建并运行适用的后端，再在 Gridea Pro 填入 **Env ID**。若希望使用应用内查看与回复，必须填写完整、可访问的 Twikoo 服务 URL（建议 HTTPS），因为此版桌面提供者直接请求该地址；仅云环境标识即使兼容主题可以使用，也不能作为桌面管理请求地址。此版客户端尚未实现应用内删除，也没有完整的后台分页支持；请使用 Twikoo 自身的管理后台。

### Cusdis

在 [Cusdis](https://cusdis.com/) 创建站点或配置你自己的服务，填写 App ID 和 Host。使用兼容主题生成评论区。此版没有应用内 Cusdis 管理提供者，请在 Cusdis 后台处理留言。

## 评论管理

应用内评论页具有查看、分页、回复和删除界面，但能否执行由上表的平台实现决定。Gitalk 和 Twikoo 的列表是近期评论，并非完整的后台分页。删除评论可能无法恢复；先确认目标、权限和内容，再执行操作。

如果用 [MCP 服务](/docs/reference/cli/) 管理评论，`list_comments`、`reply_comment`、`delete_comment` 调用的也是同一个平台服务。删除需要明确确认；回复和删除可能直接作用于远端评论，即使未启用站点部署工具。评论读取也可能返回邮箱等不应公开的访客资料，而非仅公开留言正文；不要给未获授权的外部助手读取或写入权限，向模型发送信息前应限制数据范围并保护访客隐私。

## 主题集成

Gridea Pro 将选中平台的模板配置传给主题；并不保证任意主题都渲染七种评论系统。例如 v1.4.0 的 inotes 模板只包含 Gitalk、Disqus 的文章评论区，而 amore-jinja2 提供 Waline 集成。先查主题支持，再用本地预览核对真实生成的内容，并在发布后验证。

各平台配置保存在站点源目录 `config/comment.json`，并非系统钥匙串。MCP 读取配置会遮蔽密钥，但磁盘原文件仍含配置原值，不能直接公开分享。发布前确认生成的 HTML 和 JS 无任何不应公开的凭据；不要将源配置或私人数据误作静态发布产物上传。

**版本依据：** [正式 v1.4.0](https://github.com/Gridea-Pro/gridea-pro/releases/tag/v1.4.0)、[评论配置界面](https://github.com/Gridea-Pro/gridea-pro/blob/v1.4.0/frontend/src/views/comments/components/CommentSettings.vue)、[平台实现](https://github.com/Gridea-Pro/gridea-pro/tree/v1.4.0/backend/internal/comment)、[配置存储](https://github.com/Gridea-Pro/gridea-pro/blob/v1.4.0/backend/internal/repository/comment_repo.go)、[模板数据](https://github.com/Gridea-Pro/gridea-pro/blob/v1.4.0/backend/internal/engine/data_builder.go)、[内置主题](https://github.com/Gridea-Pro/gridea-pro/tree/v1.4.0/frontend/public/default-files/themes)及 [MCP 评论工具](https://github.com/Gridea-Pro/gridea-pro/blob/v1.4.0/backend/internal/mcp/tool_comment.go)。

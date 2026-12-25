---
title: 部署方式概述
description: Gridea Pro 支持的所有部署方式一览，帮助你选择最适合的静态博客托管方案。
---

Gridea Pro 生成的是纯静态 HTML 文件，可以部署到任何支持静态文件托管的平台。本章介绍各种部署方式的配置方法。

## 部署方式对比

以下为 **v1.4.0** 设置页的八个内置部署入口；平台实际套餐、域名条件与开通情况以各平台为准。

| 平台 | 连接方式 | 发布机制 |
|------|----------|----------|
| [GitHub Pages](/docs/deployment/github-pages/) | 授权登录或手动 Token | Git 仓库 |
| [Vercel](/docs/deployment/vercel/) | 授权登录或手动 Token | 平台 API |
| [Netlify](/docs/deployment/netlify/) | 授权登录或手动 Token | 平台 API |
| [Cloudflare](/docs/deployment/cloudflare/) | 授权登录或手动令牌 | 静态资源直接上传 |
| [腾讯云 EdgeOne Pages](/docs/deployment/edgeone/) | 授权登录或手动令牌 | 静态资源直接上传 |
| [阿里云 ESA Pages](/docs/deployment/esa/) | AccessKey | 静态资源直接上传 |
| [Coding Pages](/docs/deployment/coding/) | 手动配置 | Git 仓库 |
| [SFTP / FTP](/docs/deployment/sftp/) | 服务器连接配置 | 文件传输 |

也可[手动部署到自定义服务器](/docs/deployment/custom-server/)或导出静态站点 ZIP 后自行托管。

:::caution[旧 Gitee Pages 用户]
Gitee Pages 从 v1.2.2 起不再属于内置部署平台。请阅读[退役与迁移指南](/docs/deployment/gitee/)，不要继续配置旧 Pages 授权或令牌。
:::

:::tip
GitHub / Netlify / Vercel / Cloudflare / EdgeOne 五个平台支持 **授权登录**（具体流程因平台而异），免去了手动创建 Token、复制粘贴的环节。推荐首次配置时直接走 OAuth，详见 [OAuth 授权总览](/docs/deployment/oauth/)。
:::

:::tip
在 v1.4.0 中，可同时启用多个平台，点击同步时向所有启用的平台发布。GitHub 与 Coding 的 Git 发布按顺序执行，其余平台可并行。支持线上版本核验的部署实现（如 ESA、EdgeOne）在确认线上发行版本与内容一致时可跳过本次平台发布流程。其他平台仍可能利用缓存或文件差异检查减少上传；不能据此保证每次都跳过未变化的内容。
:::

## 通用部署流程

无论选择哪个平台，Gridea Pro 的部署流程都遵循相同的核心步骤：

1. **配置目标平台** -- 在设置中连接并启用目标平台，按平台填写仓库、项目或服务器信息
2. **编写内容** -- 创建和编辑文章
3. **点击同步** -- Gridea Pro 自动渲染并向启用的平台发布
4. **核对发布结果** -- 检查部署日志、实际站点和地址，Git 平台按其 Pages 设置提供静态站点，直接上传平台无需 Git 仓库

## 部署前检查清单

在首次部署前，确认以下配置：

- [ ] 所选平台的站点域名已正确设置
- [ ] 所选平台的凭据有效，项目、仓库或服务器配置正确
- [ ] 主题在预览中正常工作
- [ ] 所有文章已保存（非草稿状态的文章才会发布）

:::note
v1.4.0 的 GitHub 与 Coding 使用同一 Git 部署实现，将生成的 `output/` 提交推送到配置的远程分支（强制推送）。因此建议将目标分支专用于可再生成的静态产物，勿与需要保留历史的源文件或手工提交混用。[Git 推送失败时的排查](/docs/faq/#同步部署失败)。非 Git 部署入口不以远程 Git 仓库为前提。
:::

## 自定义域名通用步骤

域名配置因平台、根域名与子域名而异：

1. 在托管平台绑定域名，并查看该域名对应的 DNS 记录要求。
2. 按实际记录类型与目标配置 DNS，不假定所有域名都使用 CNAME。
3. 在 Gridea Pro 目标平台配置中填写站点域名；如平台有 CNAME 字段，按对应部署指南填写。
4. 等待平台确认域名及 HTTPS 状态，再访问实际地址核验。

## 输出目录结构

了解 Gridea Pro 的输出结构有助于排查部署问题：

```
output/
├── index.html                # 首页
├── page/2/index.html         # 分页页面
├── post/<slug>/index.html    # 各文章详情页
├── archives/index.html       # 归档页
├── tags/index.html           # 标签汇总
├── tag/<name>/index.html     # 各标签页
├── styles/                   # CSS（从 assets/styles/ 复制，去除 assets/ 前缀）
├── media/                    # 媒体文件
└── 404.html                  # 错误页面
```

详细的部署指南请选择你的目标平台继续阅读。

**版本依据：** [v1.4.0 部署服务](https://github.com/Gridea-Pro/gridea-pro/blob/v1.4.0/backend/internal/service/deploy_service.go)、[Git 发布实现](https://github.com/Gridea-Pro/gridea-pro/blob/v1.4.0/backend/internal/deploy/git_deployer.go)、[线上版本核验实现](https://github.com/Gridea-Pro/gridea-pro/blob/v1.4.0/backend/internal/deploy/release.go)。

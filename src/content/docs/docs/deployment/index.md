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
对于大多数个人博客，GitHub Pages 是最简单的起步方案。如果需要更快的全球访问速度，推荐 Cloudflare、Vercel 或 Netlify；读者主要在国内时，可以考虑 EdgeOne Pages 或阿里云 ESA。

可以同时启用多个平台，Gridea Pro 部署时会并行上传到所有已启用的平台，内容与线上一致的平台自动跳过。
:::

## 通用部署流程

无论选择哪个平台，Gridea Pro 的部署流程都遵循相同的核心步骤：

1. **配置目标平台** -- 在设置中连接并启用目标平台，按平台填写仓库、项目或服务器信息
2. **编写内容** -- 创建和编辑文章
3. **点击同步** -- Gridea Pro 自动渲染并向启用的平台发布
4. **核对发布结果** -- 检查部署日志、实际站点和地址，Git 平台按其 Pages 设置提供静态站点，直接上传平台无需 Git 仓库

## 部署前检查清单

在首次部署前，确认以下配置：

- [ ] 站点域名已正确设置（`config.domain`）
- [ ] 所选平台的凭据有效，项目、仓库或服务器配置正确
- [ ] 主题在预览中正常工作
- [ ] 所有文章已保存（非草稿状态的文章才会发布）

:::note
使用 Git 仓库型部署时，请确保目标分支专门用于博客静态文件发布，不要与其他项目源码混用。直接上传及文件传输型平台不需要单独的 Git 仓库。
:::

## 自定义域名通用步骤

大部分平台的自定义域名配置流程相似：

1. 在域名 DNS 管理中添加 CNAME 记录，指向平台提供的域名
2. 在 Gridea Pro 设置中将站点域名改为你的自定义域名
3. 在托管平台的项目设置中添加自定义域名
4. 等待 DNS 生效和 HTTPS 证书签发（通常几分钟到几小时）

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

---
title: Cloudflare
description: 将 Gridea Pro 博客部署到 Cloudflare。介绍授权登录与手动令牌两种连接方式、项目名称与默认网址、自定义域名绑定。
---

Cloudflare 的全球边缘网络可以免费托管静态网站。Gridea Pro 在本机生成网站后，直接把文件上传到 Cloudflare，不需要 GitHub 仓库，也不需要安装 Wrangler 等命令行工具。每次部署只上传有变化的文件，内容与线上一致时会直接跳过。

:::caution[需要新版本]
Cloudflare 部署需要 Gridea Pro **v1.4.0 及以上**。如果设置里的部署平台还没有「Cloudflare」，请先在「检查更新」里升级。
:::

:::note
Gridea Pro 使用 Cloudflare Workers 的静态资源托管（Cloudflare 目前为新项目推荐的方式），站点在 Cloudflare 后台的 **Workers 和 Pages** 中显示为一个 Worker。整个站点都是静态文件，不运行任何脚本。
:::

## 连接 Cloudflare

打开 Gridea Pro，进入 **设置 › 网络**，找到 **Cloudflare** 卡片。

### 使用授权登录（推荐）

1. 点击 **OAuth 授权**，系统默认浏览器会打开 Cloudflare 的授权页面。
2. 登录 Cloudflare 账号，页面上会显示 Gridea Pro 申请的权限，确认后点击允许。
3. 浏览器提示授权成功后回到 Gridea Pro，卡片会显示为已连接。

Gridea Pro 申请的权限只有：编辑 Workers（上传和发布站点）、读取域名列表（绑定自定义域名）、读取账户和用户信息（确定部署到哪个账户）。令牌保存在系统钥匙串中，过期前会自动续期。

### 手动配置令牌

不方便使用授权登录时，可以改用 API 令牌：

1. 打开 Cloudflare 后台的 [API 令牌](https://dash.cloudflare.com/profile/api-tokens) 页面，点击 **创建令牌**。
2. 选择 **编辑 Cloudflare Workers** 模板，账户资源选择你要部署到的账户，创建后复制令牌。
3. 在 Gridea Pro 的 Cloudflare 卡片上点击 **手动配置**，填入 **API 令牌**。

## 填写部署信息

| 字段 | 填写说明 |
|------|----------|
| 项目名称 | 站点在 Cloudflare 上的名称，只能使用小写字母、数字和连字符。不存在时第一次部署会自动创建 |
| 账户 ID | 令牌只能访问一个账户时可以留空；能访问多个账户时，填写要部署到的账户 ID |
| 自定义域名 | 可选，读者访问博客使用的域名，详见下方「自定义域名」 |
| 网站地址 | 可留空。检测远程连接或保存时，会自动填入平台分配的默认网址 |

填好后点击 **检测远程连接** 确认可用，打开 Cloudflare 的启用开关，再点击侧栏的 **同步** 开始部署。

部署完成后，站点可以通过 `项目名称.你的子域.workers.dev` 访问。

## 自定义域名

1. 先把域名添加到**同一个 Cloudflare 账户**，并按提示把域名的 DNS 服务器改为 Cloudflare。
2. 在 Gridea Pro 的「自定义域名」中填写要使用的域名，例如 `blog.example.com`。
3. 部署时，Gridea Pro 会自动把域名绑定到站点，并由 Cloudflare 签发 HTTPS 证书，不需要到后台手动操作。

## 限制

- 单个文件不能超过 25 MB，这是 Cloudflare 的平台限制。超过的文件需要压缩，或改放到图床、CDN。

## 停用与撤销

- **暂停部署到 Cloudflare**：在 Gridea Pro 中关闭 Cloudflare 的启用开关。连接会保留，之后可以随时重新打开。
- **断开连接**：在 Cloudflare 卡片上断开连接，本机保存的令牌会被删除。
- **在 Cloudflare 侧撤销**：手动令牌在 [API 令牌](https://dash.cloudflare.com/profile/api-tokens) 页面删除；授权登录的，在 Cloudflare 后台撤销对 Gridea Pro 的授权。撤销后本机保存的令牌立即失效。

## 常见问题

**部署时提示授权已失效**

授权在 Cloudflare 侧被撤销，或令牌权限不足。重新点击 **OAuth 授权**，或换一个用「编辑 Cloudflare Workers」模板创建的令牌。

**提示找不到账户或有多个账户**

令牌能访问多个账户时，需要在「账户 ID」中指定一个。登录 Cloudflare 后台后，浏览器地址 `dash.cloudflare.com/` 后面紧跟的那一串字符就是当前账户的 ID。

更多通用问题，请参阅[部署方式概述](/docs/deployment/)和[常见问题](/docs/faq/)。

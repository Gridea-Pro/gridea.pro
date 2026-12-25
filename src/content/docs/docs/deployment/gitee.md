---
title: Gitee Pages（已下线）
description: Gridea Pro v1.2.2 起移除 Gitee Pages；旧站点如何备份并迁移到仍受支持的静态托管平台。
---

:::caution[此部署方式已退役]
从 [Gridea Pro v1.2.2](https://github.com/Gridea-Pro/gridea-pro/releases/tag/v1.2.2)（2026 年 6 月 4 日）起，应用不再提供 Gitee Pages 部署选项。Gitee 的[官方帮助中心](https://gitee.com/help.com/)也将 Pages 与 Pages Pro 标为已下线。此页保留旧链接，供迁移用户参考，不再是配置教程。
:::

<span id="前提条件"></span>

## 我原来的博客怎么办？

Gitee 的 Git 代码仓库与 Pages 网站托管是不同的服务。Pages 退役不意味着你本地的 Gridea Pro 文章或站点配置被删除。已有 Gitee 配置不会因为 v1.2.2 升级而被改写；但应用已移除该发布入口，不能依靠它继续更新网站。若仓库仍可访问，可另行保留仓库内已有文件。

## 选择新的托管平台

Gridea Pro v1.4.0 支持的现行部署入口见[部署方式概述](/docs/deployment/)。可根据读者区域、已有账号和平台要求选择：

- [GitHub Pages](/docs/deployment/github-pages/)：通过 Git 仓库发布。适合已经熟悉 GitHub 的用户。
- [Cloudflare](/docs/deployment/cloudflare/)、[Vercel](/docs/deployment/vercel/) 或 [Netlify](/docs/deployment/netlify/)：适合希望使用平台静态托管的用户。
- [腾讯云 EdgeOne Pages](/docs/deployment/edgeone/) 或 [阿里云 ESA Pages](/docs/deployment/esa/)：可按实际访问区域及域名要求选择；涉及中国大陆区域时，先核对平台备案与域名要求。请以平台实时规则与账户实际开通情况为准。
- [SFTP / FTP](/docs/deployment/sftp/)：适合有自己的服务器且能够维护静态文件服务的用户。

<span id="部署"></span>
<span id="开启-gitee-pages-服务"></span>
<span id="自定义域名"></span>
<span id="注意事项"></span>

## 从旧站迁移

1. **备份源数据**：先在应用中确认本地站点数据目录，复制文章、主题、图片和配置到安全位置。若仍能访问旧仓库，也保存其中已有的静态产物。不要把私人令牌或密钥写入公开仓库。
2. **备份可读站点**：在当前版本设置页点击「导出」，重新渲染并保存站点 ZIP。它是静态文件备份，不替代可编辑的本地源数据，也不保证找回外部图片、评论或第三方服务的数据。
3. **并行准备新站**：选择上面的一个现行平台，在应用内按对应指南配置并启用。先使用目标平台的临时访问地址（如果平台提供），发布并检查首页、文章、分页、图片、CSS、RSS 和旧文章路径；不要先删除旧仓库。
4. **切换域名**：有自定义域名时，在新平台按其指南完成域名绑定、DNS 和 HTTPS，更新 Gridea Pro 的站点域名并重新生成发布；检查正式页面、canonical 和 RSS URL 确实指向新域名。如果使用的是平台原有 `gitee.io` 地址，不能假定能继续控制该地址或设置重定向，需另选新网址并更新外部链接。
5. **确认与清理**：确认新网站及源数据能够恢复后再清理旧配置。不要为了迁移而删除文章、主题、旧仓库或其他平台的凭据。

旧版 Gridea 数据格式迁移另见[迁移指南](/docs/getting-started/migration/)。更换托管平台与迁移应用数据是两件不同的事。

<span id="使用-oauth-授权推荐"></span>
<span id="授权步骤"></span>
<span id="oauth-权限-scopes"></span>
<span id="授权成功后自动回填的字段"></span>
<span id="取消-gitee-授权"></span>
<span id="使用手动私人令牌"></span>
<span id="1-创建-gitee-仓库"></span>
<span id="2-生成私人令牌"></span>
<span id="3-在-gridea-pro-中填写"></span>

## 旧版授权与凭据处理

现行 Gridea Pro 不再发起 Gitee Pages OAuth 授权，也不提供它的手动令牌入口。如果确认不再使用旧授权，可自行在 [Gitee 账号的第三方应用管理](https://gitee.com/profile/applications)核对并撤销对应授权；旧令牌若还用于自己的其他仓库或自动化，先确认影响范围，不要无差别撤销。使用其他现行平台时，请创建该平台需要的凭据，不复用 Gitee 令牌。

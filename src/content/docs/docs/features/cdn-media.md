---
title: CDN 与图片管理
description: 了解 Gridea Pro v1.4.0 的 GitHub 与 jsDelivr 媒体 CDN、自定义 CDN 基础 URL，以及 S.EE 图床配置。
---

Gridea Pro v1.4.0 提供两种不同的媒体处理方式：**CDN** 将生成站点中的本地媒体地址改写为 CDN 地址，**图床** 则在上传图片时返回图床上的图片 URL。它们是独立的设置，不是同一套存储服务。

## 支持的 CDN 服务

| 选项 | 用途 |
|------|------|
| **jsDelivr** | 使用 GitHub 仓库存储站点媒体，通过 jsDelivr 地址访问 |
| **自定义** | 指定由你管理的 CDN 基础 URL，用于生成资源链接；不提供通用对象存储上传接口 |

图床设置另外支持 [S.EE](https://s.ee/)，通过 API Key 上传、浏览及管理图片。

## 配置 CDN

1. 打开 **设置 → CDN**。
2. 开启 **启用 CDN**，选择 jsDelivr 或自定义。
3. 按下方对应参数配置服务地址和可用的媒体存储。
4. jsDelivr 模式填写 GitHub Token 后，才会显示 **测试上传** 按钮；测试会先保存当前配置，再向目标 GitHub 仓库写入测试文本文件。
5. 点击 **保存**；在有测试仓库或备份的前提下生成、部署并检查实际资源链接、部署日志和图片访问情况。

:::caution
测试上传不是无副作用的连接检查。它会先保存设置，并在指定仓库上传 `gridea-test.txt`（路径由保存路径模板决定）；测试文件在远端可能保留。它也不等于已验证所有 CDN 节点可访问。
:::

## 各服务配置

### GitHub

选择 CDN 服务商 **jsDelivr**：

| 字段 | 说明 |
|------|------|
| GitHub 用户名 | 媒体仓库的所有者 |
| GitHub 仓库名 | 要存储媒体的仓库名 |
| GitHub 分支 | 默认 main；使用存在且有写入权限的分支 |
| GitHub Token | 必须具有目标仓库内容的读写权限，使用最小必要权限 |
| 保存路径 | 支持年份、月份、日期、文件名、随机字符串及扩展名变量；测试上传会按此模板生成路径 |

地址形如 `https://cdn.jsdelivr.net/gh/owner/repo@main/post-images/example.png`。jsDelivr 需要可公开获取的媒体资源；建议创建专门存放可公开媒体的仓库，不使用含私人文件或配置凭据的仓库。

<span id="自定义-s3-兼容"></span>

### 自定义 CDN

「自定义」配置只显示 **CDN 基础 URL**，如 `https://cdn.example.com`，以及保存路径选项。填写后，生成 HTML 的站内媒体链接会加上此基础地址。v1.4.0 不提供 S3 Endpoint、Access Key、Secret Key 或 Bucket 等专用配置，也不会因填了 URL 自动把本地媒体同步到任意 S3 服务。先自行准备与站点源媒体相同相对路径的可访问镜像，再启用并核对实际生成结果。

<span id="又拍云"></span>
<span id="cloudinary"></span>

### 其他媒体服务

v1.4.0 没有又拍云、Cloudinary 或 S3 的独立上传接口。若已有自建的可访问媒体镜像，可以使用自定义 CDN 基础 URL，但上传、图片转换及媒体同步仍由你管理。

## 工作流程

### 部署时自动上传

在 GitHub CDN 配置有效且开启时：

1. 生成静态站点。渲染后处理会改写指向 `/post-images/`、`/images/`、`/media/` 的站内 `src` 与 `href` 链接；部分仅存在于输出目录的 PWA 资源除外。
2. 部署流程扫描源目录中上述三个媒体目录（跳过隐藏文件和目录），按相对于源目录的路径上传至 GitHub。扫描的是目录内全部非隐藏文件，并非仅已发布文章引用的文件；使用公开 CDN 前先检查是否含草稿或私人媒体。部署扫描使用源相对路径，而非为每个媒体文件重新套用测试上传的保存路径模板。
3. 根据本地 `.cdn-manifest.json` 的内容指纹跳过未变文件，必要时查询或更新目标 GitHub 文件。
4. 本地已删除的媒体若在既有上传记录中，部署过程中可能清理相应远端文件；不要把这套仓库与不受管理的重要媒体共用。
5. 上传结果汇总至部署日志；大量失败时部署可能中止。发布后检查实际媒体地址，不把单个成功提示当成全站图片可用。

自定义 CDN 若未配置 GitHub Token，不走自动上传流程，但 HTML 改写可以发生；需要提前准备好镜像。若此前使用 jsDelivr，旧 GitHub Token 可能仍保存在配置中：此版部署上传的判断依据是启用状态与 GitHub Token，而不是服务商名称。若不希望继续写入原 GitHub 仓库，请临时将服务商选回 jsDelivr，在不点击测试或部署的情况下清空 GitHub Token，再切回自定义并保存。它不构成 S3 或其他提供商的原生上传支持。

:::caution
切换 GitHub 所有者、仓库或分支前先停止部署，并备份源文件与 `.cdn-manifest.json`。v1.4.0 的上传记录只按相对路径和内容指纹保存，未区分目标仓库或分支；直接切换可能跳过新仓库缺少的文件，或对新目标执行沿用旧记录的清理。建议使用独立的空媒体仓库或新分支，备份后将原上传记录移出源目录（保留备份），以便下次部署重新检查上传；确认目标和访问链接后再发布。
:::

### 编辑器中上传

图床是独立的 **设置 → 图床**。启用后填写 S.EE API Key 并保存，可以在图片浏览器中刷新列表、复制图片 URL、删除图片。删除远端图片可能使已引用它的文章失去图片，应先检查引用关系。

桌面端的文件选择、粘贴和拖拽插图与正式版 MCP 的 `upload_image` 采用相同规则：开启图床且 API Key 非空时调用 S.EE 上传并返回远端 URL；未启用或未填写 API Key 时保存到站点本地媒体目录（开启本地图片优化时可转换为 WebP）。已配置的远端上传失败会报错，不会静默改用本地存储。文章中的本地媒体与远端图片 URL 应区分处理；启用 CDN 不会重新上传已在图床上的图片。

## 注意事项

:::caution
v1.4.0 的 CDN Token 与图床 API Key 存在各自的本地 JSON 配置中，不是系统钥匙串储存。不要把它们连同源码公开上传、共享原始配置或写入公开文章；备份需要保护这些配置。MCP 的设置读取会遮蔽密钥，但磁盘原始文件仍须按敏感数据处理。
:::

:::note
如果不开启 CDN，本地媒体仍可随生成站点一起部署。对于媒体不多的博客，先保持本站资源路径是合理选择，不必为了使用 CDN 增加外部依赖。
:::

## 数据存储

- CDN 配置：站点源目录下的 `config/cdn_setting.json`。
- S.EE 图床配置：`config/image_hosting.json`。
- CDN 上传记录：站点源目录下的 `.cdn-manifest.json`。

**版本依据：** [正式 v1.4.0](https://github.com/Gridea-Pro/gridea-pro/releases/tag/v1.4.0)、[CDN 设置](https://github.com/Gridea-Pro/gridea-pro/blob/v1.4.0/frontend/src/views/settings/components/CdnSetting.vue)、[CDN 上传及测试](https://github.com/Gridea-Pro/gridea-pro/blob/v1.4.0/backend/internal/service/cdn_upload_service.go)、[HTML 后处理](https://github.com/Gridea-Pro/gridea-pro/blob/v1.4.0/backend/internal/engine/html_postprocessor.go)、[图床设置](https://github.com/Gridea-Pro/gridea-pro/blob/v1.4.0/frontend/src/views/settings/components/ImageHostingSetting.vue)、[CDN 配置存储](https://github.com/Gridea-Pro/gridea-pro/blob/v1.4.0/backend/internal/repository/cdn_setting_repo.go)、[图床配置存储](https://github.com/Gridea-Pro/gridea-pro/blob/v1.4.0/backend/internal/repository/image_hosting_repo.go)。

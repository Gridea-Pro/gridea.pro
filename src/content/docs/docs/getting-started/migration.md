---
title: 从 Gridea 迁移
description: 以 Gridea Pro v1.4.0 为例，说明如何保留原站点备份、添加旧站点副本、检查本地数据迁移及重新配置部署。
---

如果你正在从 Gridea 迁移到 Gridea Pro，先复制旧站点的完整源文件目录，再用 Gridea Pro 打开副本。新版兼容部分旧格式，并在启动时检查和修复历史数据，但不同旧版、主题和外部服务的兼容情况可能不同。本文以 **v1.4.0** 为准。

:::caution
不要直接在唯一的旧站点目录上做首次迁移。保留一份不参与迁移的完整备份，后续如需回到旧版使用该备份，而非已经被新版重写的数据文件。
:::

## 数据结构差异

### 1. 实体 ID 规范化

v1.4.0 启动迁移会检查分类、标签、菜单、友链、闪念和文章的 ID。缺失或不符合 6 位字母数字格式的 ID 会被重新生成；部分旧 JSON 配置中的 `_id` 键会迁移为 `id`。

### 2. 文章关联方式变更

旧文章可能按分类或标签名称记录关联，以下是旧格式示例：

```yaml
---
title: 我的第一篇文章
date: "2021-06-01 12:00:00"
tags:
  - 技术
categories:
  - 随笔
published: true
---
```

新版文章在 Markdown frontmatter 中使用 `tag_ids` 和 `category_ids` 保存关联 ID，同时保留标签和分类字段。下面是新格式示例，ID 仅作示例：

```yaml
---
id: kGUBpB
title: 我的第一篇文章
createdAt: "2021-06-01 12:00:00"
updated: "2021-06-01 12:00:00"
tags:
  - 技术
tag_ids:
  - abc123
categories:
  - 随笔
category_ids:
  - jjTYMA
published: true
---
```

迁移时分类会按 Slug、名称或已有合法 ID 尝试建立关联；标签会按名称或已有合法 ID 查找。无法建立匹配的旧关联需在迁移后检查，不应假定缺失的分类或标签会自动创建。

### 3. 时间字段重命名

文章读取优先使用 `createdAt`，缺失时读取旧 `date`；最后修改时间的 Markdown 字段为 `updated`，若该字段缺失或无效则读取创建时间。来源日期不符合程序接受的本地时间格式时，可能无法保留原日期，须核对迁移后的时间。

## 自动迁移机制

在 v1.4.0 中，桌面程序启动时会初始化当前站点并运行历史数据迁移；普通切站会初始化目录和重新读取站点，但并不直接调用启动时的 DataMigrator。因此切换到旧站点副本后建议重新启动应用，让它对当前站点执行启动迁移。

### 第一阶段：基础数据 ID 补全

涉及 `config/tags.json`、`categories.json`、`menus.json`、`links.json` 和 `memos.json`。迁移会先处理旧 `_id` 键，再补全或修复 ID。基础数据持久化失败可能中止后续迁移，应检查具体错误，不将部分成功误作全部迁移成功。

### 第二阶段：文章关联关系转换

程序扫描 `posts/` 内的 Markdown 文件，检查文章 ID、分类及标签关联。需要修改时，通过文章仓库重新写入 frontmatter 和正文；旧数据的正文内容需要迁移后验证。不要承诺文件字节、空白或旧版所有自定义元数据都完全不变。

v1.4.0 初始化时还支持旧 `config/config.json` 主题设置：在没有新版 `theme_setting.json` 时尝试读取旧格式并生成新版主题设置文件，旧配置文件保留。具体主题渲染与自定义项仍应以实际预览为准。

## 迁移前准备

### 1. 备份数据目录

关闭原版 Gridea，找到它当前使用的实际站点源文件夹，复制整个目录至独立备份位置，再从备份制作一份供 Gridea Pro 使用的迁移副本。不要只备份 `output/`，它是生成的静态发布产物，不能替代可编辑源文件。

### 2. 确认数据目录结构

v1.4.0 的站点目录包含以下典型内容（具体主题和站点可能有额外文件）：

```text
site/
├── config/
│   ├── categories.json
│   ├── tags.json
│   ├── menus.json
│   ├── links.json
│   ├── memos.json
│   ├── setting.json
│   └── theme_setting.json
├── posts/               # Markdown 源文章
├── post-images/         # 文章图片
├── images/              # 站点图片
├── themes/              # 主题源文件
├── static/              # 原样发布的静态文件
└── output/              # 渲染后生成的静态站点
```

旧版主题配置可能使用 `config/config.json`。新版读取的文章目录是 `posts/`；检查你的旧站点副本是否包含文章、主题和图片源文件，而非只有生成后的 HTML。不同历史版本或自行调整的目录不能一概而论。

## 迁移步骤

### 第一步：备份源数据目录

制作一份独立的迁移副本，保留原备份不动。

### 第二步：下载并安装 Gridea Pro

从[下载页](/download/)或[官方 GitHub Releases](https://github.com/Gridea-Pro/gridea-pro/releases)获取适合系统的正式安装包。详见[安装指南](/docs/getting-started/installation/)。

### 第三步：首次打开，自动迁移

首次使用且没有已登记站点时，v1.4.0 默认站点路径是用户主目录下的 `Documents/Gridea Pro`，并不意味着它会自动找到原版 Gridea 的站点。按以下步骤选择迁移副本：

1. 打开应用，点击侧边栏底部的齿轮「设置」，打开偏好设置。
2. 在「站点」页点击「添加站点」，填写名称、选择迁移副本的源文件夹并保存。
3. 打开对应站点的开关，将它切换为当前站点。新增站点时默认不自动激活。
4. 重新启动应用，对当前站点执行启动迁移。正常无修复时迁移可能不输出汇总；有需要修复的条目时可出现 DataMigrator 汇总，错误另有日志。初始化可能补充缺失的默认资源、主题或示例内容，请核对新增文件，不直接把全部文件数当作原站点数量。

### 第四步：验证数据完整性

- 在「文章」页核对原有文章数量、标题、日期、正文和发布状态，分开识别新增的默认示例内容。
- 在「分类」「标签」中核对原有关联，确认缺失或无法匹配的分类标签得到修复。
- 在「主题」中确认当前主题及其基础、自定义配置，核对原有图片、静态资源和链接。
- 点击侧边栏底部「预览」检查实际页面，再按下面的部署和评论配置说明操作，不要未验收就发布到旧站点。

## 需要重新配置的部分

### 部署平台设置

v1.4.0 使用按平台组织的 `config/setting.json` 配置，凭据另有保存机制。不要假定旧版令牌、仓库、目标分支或域名自动完整迁移。进入侧边栏「配置」页，核对并在必要时重新连接和启用实际目标平台。

如果旧站使用 Gitee Pages，v1.2.2 起该入口已移除，参阅[退役与托管迁移说明](/docs/deployment/gitee/)。当前八个内置入口、Git 发布和平台差异见[发布部署](/docs/getting-started/deployment/)及[部署方式概述](/docs/deployment/)。

### 评论系统

v1.4.0 评论配置页提供 Gitalk、Giscus、Disqus、Valine、Waline、Twikoo 与 Cusdis。检查原评论服务、实际地址、必要配置与主题支持；评论数据可能由外部服务托管，复制本地源文件不等于备份或者迁移外部全部评论。详见[评论系统](/docs/features/comments/)。

## 常见问题

### 迁移后能否退回 Gridea？

保留完整旧目录备份，在旧版应用中使用未经过新版迁移的备份。不要以新旧格式完全互通为前提，尤其是已经重写的文章元数据及配置。

### 迁移会修改文章正文内容吗？

启动迁移针对 ID 和关联修复，但需要修改的文章会由新版文章仓库重新序列化。迁移前后应核对正文以及自定义 frontmatter、首尾空白等对你重要的内容；不能保证文件逐字节不变。

### 有几百篇文章，迁移会很慢吗？

耗时取决于数据量、文件系统、主题及需要执行的修复。没有统一的固定耗时；如果读取或写入异常，保留备份并查看实际错误。

### 数据目录不在默认位置怎么办？

在偏好设置的「站点」页添加实际源文件夹路径，切换相应站点，再按迁移步骤核对。新版默认目录不限制自定义站点位置。

### 迁移后标签或分类显示有问题？

先核对原站点备份及新版分类、标签对应的名称、Slug 和 ID。使用客户端管理页面进行确认或修改；若仍有问题，请提供脱敏的最小复现样本、版本及实际错误，在 [GitHub Issues](https://github.com/Gridea-Pro/gridea-pro/issues) 反馈。

## 迁移总结

| 事项 | 说明 |
|------|------|
| 迁移方式 | 桌面程序启动检查并修复当前站点的部分历史格式 |
| 需要用户操作 | 备份、选择并激活迁移副本、重新启动、实际验收 |
| 文章内容 | 可能重新写入 Markdown；核对正文及元数据 |
| 回退 | 使用未修改的原站点完整备份 |
| 部署与评论 | 检查实际目标、授权、域名和第三方数据；必要时重配 |

**版本依据：** [启动和站点切换](https://github.com/Gridea-Pro/gridea-pro/blob/v1.4.0/backend/internal/app/app.go)、[站点默认路径](https://github.com/Gridea-Pro/gridea-pro/blob/v1.4.0/backend/pkg/boot/boot.go)、[历史数据迁移](https://github.com/Gridea-Pro/gridea-pro/blob/v1.4.0/backend/internal/service/data_migrator.go)、[文章源文件读写](https://github.com/Gridea-Pro/gridea-pro/blob/v1.4.0/backend/internal/repository/post_repo.go)、[站点管理界面](https://github.com/Gridea-Pro/gridea-pro/blob/v1.4.0/frontend/src/views/preferences/index.vue)、[主题设置旧格式兼容](https://github.com/Gridea-Pro/gridea-pro/blob/v1.4.0/backend/internal/domain/theme_setting_file.go)。

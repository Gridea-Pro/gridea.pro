---
title: 快速上手
description: 从正式安装包开始，完成 Gridea Pro 安装、站点配置、第一篇文章及发布。
---

Gridea Pro 是一款跨平台桌面静态博客客户端，基于 **Go + Wails v2** 构建，前端使用 Vue 3。它提供内置 Markdown 编辑器、多引擎主题系统和一键部署能力，让你专注于写作本身。

## 核心特性

- **跨平台支持** -- 支持下表所列 macOS、Windows 和 Linux 正式发行包
- **内置编辑器** -- Tiptap 富文本与 CodeMirror Markdown 源码两种编辑模式
- **三引擎主题系统** -- 支持 Pongo2（Jinja2 风格）、Go Templates、EJS 三种模板引擎
- **一键部署** -- v1.4.0 提供八个内置部署入口，详见[部署方式概述](/docs/deployment/)
- **本地优先** -- 文章、主题及站点源文件保存在本地，预览与生成静态站点可在本地进行；发布和部分可选功能需要网络或外部服务

## 快速开始路径

按照以下顺序完成一个从安装到公开发布的流程；具体耗时取决于设备、网络和平台配置：

1. [安装 Gridea Pro](/docs/getting-started/installation/) -- 下载并安装到你的操作系统
2. [基础配置](/docs/getting-started/configuration/) -- 设置站点名称、描述、头像等基本信息
3. [写第一篇文章](/docs/getting-started/first-post/) -- 使用内置编辑器创建并预览文章
4. [发布部署](/docs/getting-started/deployment/) -- 将博客部署到线上

:::tip
如果你是主题开发者，完成基础上手后可以直接前往[主题开发文档](/docs/themes/)深入了解三引擎架构。
:::

## 系统要求

以下系统要求依据 [v1.4.0 正式版 README 的安装表](https://github.com/Gridea-Pro/gridea-pro/blob/v1.4.0/README.md#L175-L177)，架构及安装包以对应正式发行资产为准：

| 操作系统 | 系统要求 | 官方架构 |
|----------|----------|----------|
| macOS | macOS 12+ | Intel（amd64）、Apple 芯片（arm64） |
| Windows | Windows 10+、WebView2 运行时 | x64（amd64）、ARM64 |
| Linux | DEB：Ubuntu 24.04+；RPM：Fedora 39+；AppImage：需 WebKit2GTK 4.1 | x86_64（amd64） |

:::caution
Linux 用户请务必阅读[安装指南](/docs/getting-started/installation/)中的依赖安装部分，核对实际发行包的 WebKit2GTK 4.1 依赖，不强制安装不兼容的旧版。
:::

## 技术架构

Gridea Pro 采用 Go 后端 + Vue 3 前端的混合架构，通过 Wails v2 框架实现桌面端原生体验：

- **后端 (Go)** -- 文章管理、模板渲染、静态站点生成、各平台发布实现
- **前端 (Vue 3)** -- 编辑器界面、设置面板、主题预览
- **渲染引擎** -- Pongo2 (Jinja2)、Go 标准库 text/template、EJS

生成站点时，Gridea Pro 读取 Markdown 文章和主题模板，输出静态 HTML 及相关资源。生成结果可以发布到能够托管这些静态文件的服务；内置部署入口以当前版本的实现为准。

**版本依据：** [正式 v1.4.0 发行说明](https://github.com/Gridea-Pro/gridea-pro/releases/tag/v1.4.0)、[安装指南](/docs/getting-started/installation/)、[编辑器实现](https://github.com/Gridea-Pro/gridea-pro/blob/v1.4.0/frontend/src/components/editor/index.vue)、[八平台配置](https://github.com/Gridea-Pro/gridea-pro/blob/v1.4.0/frontend/src/views/settings/components/BasicSetting.vue)。

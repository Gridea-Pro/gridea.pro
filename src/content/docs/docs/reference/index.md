---
title: API 参考概述
description: Gridea Pro 的技术参考文档索引，包含模板变量、自定义函数和 MCP 自动化入口。
---

本章汇集 Gridea Pro 的所有技术参考文档，供主题开发者和高级用户查阅。

## 参考文档一览

| 文档 | 说明 | 适用场景 |
|------|------|----------|
| [完整模板变量表](/docs/reference/template-variables/) | 所有模板变量的类型、说明和三引擎语法对照 | 编写主题模板时查阅 |
| [自定义模板函数](/docs/reference/custom-functions/) | Gridea Pro 提供的额外模板函数和过滤器 | 需要数据处理和格式化时 |
| [CLI 与 MCP 自动化](/docs/reference/cli/) | MCP 配置及命令行支持范围 | AI 助手管理博客时 |

## 快速导航

### 主题开发者

如果你正在开发主题，以下是推荐的阅读顺序：

1. [主题系统概述](/docs/themes/) -- 了解三引擎架构和目录结构
2. **[完整模板变量表](/docs/reference/template-variables/)** -- 最重要的参考，80% 的渲染错误源于变量名拼写
3. 选择引擎指南 -- [Jinja2](/docs/themes/jinja2/)、[Go Templates](/docs/themes/go-templates/) 或 [EJS](/docs/themes/ejs/)
4. [主题配置 Schema](/docs/themes/config-schema/) -- 定义 GUI 设置面板
5. [自定义模板函数](/docs/reference/custom-functions/) -- 扩展模板能力

### 自动化用户

如果你希望通过 AI 助手或其他 MCP 客户端管理 Gridea Pro：

1. [CLI 与 MCP 自动化](/docs/reference/cli/) -- MCP 配置与发布权限边界
2. [部署方式概述](/docs/deployment/) -- 各平台的部署配置

:::tip
在开发主题的过程中遇到问题？建议先检查[模板变量表](/docs/reference/template-variables/)中的"易错变量速查"部分，大部分问题都能在那里找到答案。
:::

## 版本说明

本参考文档基于 Gridea Pro 最新版本编写。如果你使用的是旧版本，部分功能可能不可用。建议始终更新到最新版以获得完整功能支持。

:::note
Gridea Pro 保持向后兼容。旧版主题（特别是 EJS 主题）可以在新版本中正常工作。但新引入的模板变量和函数可能仅在特定版本之后可用。
:::

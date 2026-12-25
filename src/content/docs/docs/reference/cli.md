---
title: CLI 与 MCP 自动化
description: Gridea Pro v1.4.0 的自动化入口、MCP 服务配置以及命令行发布的支持边界。
---

截至 Gridea Pro v1.4.0，应用未提供通用的 `gridea build`、`gridea serve`、`gridea deploy` 等独立 CLI 命令，也没有官方的 `install-cli.sh` 安装脚本。不要使用旧文档中的这些命令或将它们加入 CI/CD。

使用桌面应用完成渲染、预览与发布；需要 AI 助手管理博客时，使用安装包随附的 MCP 服务。

## 使用 MCP 管理博客

[MCP（Model Context Protocol）](https://modelcontextprotocol.io/) 让支持该协议的 AI 助手连接 Gridea Pro。v1.4.0 提供独立的 `gridea-pro-mcp` 程序，默认列出 41 个工具，涵盖文章、闪念、分类、标签、主题、设置及渲染等能力。只有显式设置 `DEPLOY_ENABLED=true` 时才会额外注册 `deploy_site`（共 42 个工具）。

### 配置 MCP 客户端

先从[官网下载页](/download/)安装 Gridea Pro，打开应用并确认站点数据目录。然后按你的 MCP 客户端配置格式添加服务；以下是 macOS 上支持 `mcpServers` 格式的配置示例。

```json
{
  "mcpServers": {
    "gridea-pro": {
      "command": "/Applications/Gridea Pro.app/Contents/MacOS/gridea-pro-mcp",
      "env": {
        "DEPLOY_ENABLED": "false"
      }
    }
  }
}
```

Windows 默认安装路径示例：`C:\Program Files\Gridea Pro\gridea-pro-mcp.exe`（在 JSON 中需要转义反斜杠）。实际位置取决于安装目录。

| 环境变量 | 用途 |
|---|---|
| `SOURCE_DIR` | 指定站点数据目录；不填时使用桌面应用当前打开的站点 |
| `DEPLOY_ENABLED` | 是否允许 MCP 触发发布，默认关闭 |

重新加载 MCP 客户端后，先查看文章列表确认连接的站点正确。

:::caution
MCP 提供的不只是只读查询，也包含修改及删除内容的工具。启用发布前应明确操作范围，并备份站点数据。开启 `DEPLOY_ENABLED=true` 后，发布与桌面应用的发布操作一致，会处理各个已开启的发布平台。请勿将发布凭据写入公开配置文件。
:::

## 构建与部署

当前稳定版可通过桌面客户端的发布功能，或已经授权的 MCP 发布能力进行发布。它不等同于可直接加入任意 CI 环境的无状态命令行构建器。

需要独立托管静态站点时，选择[已支持的部署方式](/docs/deployment/)。主题开发者请阅读[主题系统概述](/docs/themes/)及[模板变量参考](/docs/reference/template-variables/)，不要依赖未发布的主题 CLI 命令。

## 版本与来源

本页以 [v1.4.0 发布版](https://github.com/Gridea-Pro/gridea-pro/releases/tag/v1.4.0) 为准。MCP 的安装位置、配置项和工具范围可核对[该版本的 README](https://github.com/Gridea-Pro/gridea-pro/blob/v1.4.0/README.md)；独立程序入口见[对应源代码](https://github.com/Gridea-Pro/gridea-pro/tree/v1.4.0/backend/cmd/mcp)。

---
title: AI 助手
description: 了解 Gridea Pro v1.4.0 的内置 AI 额度、自定义模型接入、编辑器辅助及独立 MCP 工作流。
---

Gridea Pro v1.4.0 提供两类 AI 能力：客户端内的文章 Slug 生成、续写、润色和摘要，以及通过独立 MCP 服务由外部 AI 助手完成的博客工作流。两者的模型、权限和用量不应混为一谈。

## 使用模式

### 内置免费模型

默认使用内置模型，不需要自己填写 API Key。v1.4.0 内置两个文本模型：`glm-4.7-flash` 和 `glm-4-flash-250414`，客户端在请求时自动选择其中一个；具体可用性还取决于模型服务。

- 每个自然日最多 20 次调用。
- 每个自然分钟最多 5 次调用。
- 续写、润色、摘要和 Slug 生成共用上述额度，而非每种功能各有 20 次。

### 自定义模型

使用自有 API Key 和指定模型。客户端不对自定义模式施加上述内置额度限制；实际可用模型、速率、费用及服务条款由接入的服务商和账号决定。

v1.4.0 提供以下 13 个预设厂商以及两个自定义兼容入口（不是 15 个模型）：

| 类型 | 厂商或入口 |
| --- | --- |
| 国际 | OpenAI、Anthropic、Google Gemini、xAI (Grok) |
| 国内 | DeepSeek、GLM（智谱）、Kimi、通义千问、豆包、小米 MiMo |
| 其他 | OpenRouter、Mistral AI、Groq |
| 自定义兼容 | OpenAI 兼容、Anthropic 兼容 |

服务商预设模型列表是这个发布版本自带的示例选择，不代表服务商当前仍提供每一个模型。可通过刷新列表或输入实际可用的模型 ID 更新配置。自部署服务若具备相应兼容接口，可使用自定义入口；Ollama 和 Cohere 没有独立的预设厂商入口。

## 配置 AI 助手

1. 打开 **偏好设置 → AI 配置**；选择 **内置模型** 或 **自定义模型**。
2. 选择自定义模式时，先选择厂商、填写自己的 API Key。若选择自定义兼容入口，还需要填写 Base URL。
3. 对预设厂商，可选择内置列表中的模型、点击 **刷新模型列表** 请求服务商的可用模型，或勾选 **使用自定义模型 ID** 手动输入。自定义兼容入口直接输入模型 ID。
4. 点击 **测试连接**。客户端会向服务商发送一次简短的实际生成请求（而非纯本地验证），可能产生服务商用量或费用。
5. 测试成功后点击 **保存**。切换厂商不会自动清除此前为其他厂商填写的配置。

| 自定义入口 | Base URL 示例（虚构地址） |
| --- | --- |
| OpenAI 兼容 | `https://api.example.invalid/v1` |
| Anthropic 兼容 | `https://api.example.invalid`（填写根地址，客户端追加 `/v1/messages`） |

:::caution
v1.4.0 将 AI 配置保存在应用级 `config.json` 的 `aiSetting` 字段，跨站点共享，并非系统钥匙串。API Key 是文件中的敏感配置，不要公开、分享原始配置或提交到 Git。站点目录与应用级配置的区别见[基础配置](/docs/getting-started/configuration/)。
:::

## AI 功能

### 智能生成 Slug

填写文章标题，在文章设置面板的 Slug 字段旁点击 **AI 生成 Slug**。生成的结果填入 Slug 输入框，可继续编辑；它不是自动推荐标题。确认已有文章的链接是否需要保留，再修改正式链接。

<span id="标题建议"></span>

### 内容摘要

在文章编辑器工具栏的「更多」菜单选择 **AI 摘要**。摘要在对话框中生成，可以编辑、重新生成、复制或选择 **插入文首**。插入时若没有 `<!-- more -->` 分隔符会补充分隔符，以供使用该摘要的主题读取。

长文摘要在 v1.4.0 至多向模型提供开头 6000 个 Unicode 字符，因此应检查是否遗漏文章后面的关键信息；不要直接把它当成完整覆盖全文的结论。

### 写作辅助

- **AI 续写（富文本模式）**：在行尾编辑或移动光标后短暂停顿，符合条件时请求并展示灰色建议。按 Tab 接受，Esc 或继续编辑可清除建议。
- **AI 润色**：在富文本或源码模式选中文本，点击工具栏 **AI 润色**。成功后替换选区；请检查替换结果，必要时撤销。

这些功能会把用于生成的标题、选区、文章内容或光标前后文本发送给已配置模型服务，富文本续写可能自动发起请求。编辑隐私或敏感内容前，请确认服务商的数据处理方式；不要假定内置模式是纯本地推理。

<span id="标签推荐"></span>

## 工作流 Prompt

以下五个模板是独立 [MCP 服务](/docs/reference/cli/) 注册的 Prompt，不是客户端 AI 配置中五个自动执行的按钮。需在支持 MCP Prompt 的外部 AI 客户端连接 Gridea Pro 后使用。外部客户端负责模型调用，能否执行编辑或发布取决于其权限、工具和你的授权。默认 MCP 配置不开放发布工具。

### 1. 写作助手

`blog_writing_assistant`：指定主题（可选语气），引导 AI 参考站点标签和分类、拟定大纲并生成文章。创建文章和渲染静态站点与部署上线是不同的操作。

### 2. 闪念成文

`memo_to_post`：从 [闪念笔记](/docs/features/memos) 中整理素材，可选主题，生成结构化文章。

### 3. 内容审核

`content_review`：检查现有文章的 SEO、标签完整性和内容质量，产生审查建议；不保证每条建议都正确。

### 4. 站点健康检查

`site_health_check`：引导外部助手检查草稿、标签、分类、配置等问题，输出诊断信息。

### 5. 文章翻译

`translate_post`：指定文章文件名与目标语言，提示外部助手翻译并创建新文章；检查翻译、链接和发布状态。

客户端没有独立的标题建议、标签推荐按钮或一键文章翻译入口；如需这类协助，可以通过外部 AI 助手和上述工具工作流完成。

## 代理设置

如果请求需要代理，在 **设置 → 配置** 的平台配置抽屉内设置 **HTTP 代理**。客户端 AI 服务读取当前站点的代理启用状态和地址，启用时使用该代理发送生成、模型列表及测试连接请求。外部 MCP 客户端调用自身模型的网络设置不由这里控制。

## 用量追踪

内置模式在调用前检查并保存共享用量，按本机自然日和自然分钟重置计数；当额度用完或调用过频时相应请求被拒绝。上游服务也可能另外返回限流或不可用错误，不能保证每一天都能成功完成 20 次生成。客户端内部额度不包含外部 MCP 客户端的模型请求；自定义模型仍遵守服务商自身的额度、费用与限制。

**版本依据：** [正式 v1.4.0](https://github.com/Gridea-Pro/gridea-pro/releases/tag/v1.4.0)、[AI 配置界面](https://github.com/Gridea-Pro/gridea-pro/blob/v1.4.0/frontend/src/views/preferences/index.vue)、[模型厂商注册表](https://github.com/Gridea-Pro/gridea-pro/blob/v1.4.0/backend/internal/service/ai/registry.go)、[AI 调用服务](https://github.com/Gridea-Pro/gridea-pro/blob/v1.4.0/backend/internal/service/ai_service.go)、[AI 配置存储](https://github.com/Gridea-Pro/gridea-pro/blob/v1.4.0/backend/internal/repository/ai_setting_repo.go)、[MCP Prompt](https://github.com/Gridea-Pro/gridea-pro/blob/v1.4.0/backend/internal/mcp/prompts.go)。

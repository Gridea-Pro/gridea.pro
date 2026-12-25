---
title: Coding Pages 部署
description: 将 Gridea Pro 博客部署到 Coding Pages 静态网站托管。
---

Gridea Pro v1.4.0 设置页提供 Coding Pages 入口，采用手动配置与 Git 推送生成的静态站点文件。CODING 侧的静态托管可用性、开通条件、控制台入口和费用以平台当前实际提供的服务为准。

## 前提条件

- 注册 [Coding](https://coding.net) 账号
- 创建一个项目和代码仓库

## 配置步骤

### 1. 创建 Coding 项目和仓库

1. 登录 Coding，创建新项目
2. 在项目中创建代码仓库
3. 仓库将用于存放博客静态文件

### 2. 生成访问令牌

1. 进入 **个人设置** > **访问令牌**
2. 创建新的个人访问令牌
3. 勾选代码仓库相关权限
4. 保存生成的令牌

### 3. 在 Gridea Pro 中配置

1. 打开 Gridea Pro，进入 **设置 > 配置**。
2. 启用 **Coding Pages**，选择手动配置。
3. 填写配置信息：
   - **仓库地址** — Coding 仓库地址（格式如 `https://e.coding.net/team/project/repo.git`）
   - **分支** — 部署分支
   - **用户名** — Coding 用户名
   - **邮箱** — 注册邮箱
   - **令牌用户名** — 在平台令牌认证要求不同用户名时填写；留空时使用用户名
   - **令牌** — 个人访问令牌
   - **域名** — 实际静态站点地址

4. 保存设置，并确认平台处于已启用状态。

:::caution
v1.4.0 的 Coding 与 GitHub 使用同一 Git 发布实现，向所配置的分支强制推送生成的静态文件；未填写分支时后端回退为 `gh-pages`。建议使用专门用于静态产物的分支，不要混用待保留的博客源文件或其他手工提交；被拒时[先排查实际错误](/docs/faq/#同步部署失败)。
:::

### 4. 部署

1. 点击 Gridea Pro 侧边栏底部的 **同步** 按钮
2. 等待渲染和推送完成

### 5. 开启静态网站

Git 推送只负责将已生成的静态文件写进仓库。若你的 CODING 项目提供静态网站服务，请按其当前控制台配置实际推送的仓库和分支，发布生成文件（Gridea Pro 已完成静态渲染，无需再次用 Gridea 构建）。托管配置及发布状态在平台侧确认。

## 自定义域名

1. 在 Coding 静态网站设置中添加自定义域名
2. 在 DNS 服务商处按平台实际要求添加对应记录
3. 按平台提供的实际证书及域名校验步骤检查 HTTPS 状态

## 注意事项

- Coding 的仓库地址格式为 `e.coding.net`，注意区分
- 静态网站托管功能可能需要在项目中单独开启
- 具体操作界面可能随 Coding 平台更新而变化，请以 Coding 官方文档为准

**版本依据：** [Coding 配置字段](https://github.com/Gridea-Pro/gridea-pro/blob/v1.4.0/frontend/src/views/settings/components/BasicSetting.vue)、[部署实现选择](https://github.com/Gridea-Pro/gridea-pro/blob/v1.4.0/backend/internal/deploy/factory.go)、[Git 发布实现](https://github.com/Gridea-Pro/gridea-pro/blob/v1.4.0/backend/internal/deploy/git_deployer.go)。

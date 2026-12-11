---
title: 阿里云 ESA Pages
description: 将 Gridea Pro 博客发布到阿里云 ESA（边缘安全加速）Pages。介绍如何开通 ESA、创建只有 ESA 权限的 AccessKey，以及在 Gridea Pro 中完成配置和绑定自定义域名。
---

阿里云 ESA（边缘安全加速）的「函数和 Pages」可以托管静态网站，国内访问速度快。Gridea Pro 在本机生成网站后，把整站打包直接上传到 ESA，不需要 GitHub 仓库，也不需要安装任何命令行工具。

:::caution[需要新版本]
ESA 部署需要 Gridea Pro **v1.4.0 及以上**。如果设置里的部署平台还没有「ESA Pages」，请先在「检查更新」里升级。
:::

:::note[为什么 ESA 不能一键授权]
阿里云的 OAuth 不向第三方应用开放调用云服务所需的权限（目前只开放给阿里云官方命令行工具），所以 Gridea Pro 无法像 Cloudflare、EdgeOne 那样提供授权登录，只能使用 AccessKey。按下面的步骤创建一个**只有 ESA 权限的子账号 AccessKey**，即使泄露，影响范围也只限于 ESA。
:::

## 准备工作

### 1. 开通 ESA

1. 打开 [ESA 控制台](https://esa.console.aliyun.com/)。
2. 第一次进入会提示开通，选择**免费版**套餐即可。
3. 在左侧菜单 **边缘计算和 AI › 函数和 Pages** 中，确认能看到项目列表页；页面上有开通按钮就点开通。

### 2. 创建只有 ESA 权限的 AccessKey

不要使用阿里云主账号的 AccessKey。主账号 AccessKey 拥有账号下所有资源的权限，一旦泄露，后果远超一个博客。

1. 打开 [RAM 用户管理](https://ram.console.aliyun.com/users)，点击 **创建用户**。
2. 登录名称随意，例如 `gridea-publisher`；访问方式**只勾选「使用永久 AccessKey 访问」**，不要勾选控制台登录。
3. 创建完成后，页面会显示 **AccessKey ID** 和 **AccessKey Secret**。Secret 只显示这一次，请立即复制保存。
4. 回到用户列表，在刚创建的用户那一行点击 **添加权限**，搜索并勾选 `AliyunESAFullAccess`，确认。

:::caution
AccessKey Secret 离开创建页面后就无法再次查看。忘记保存的话，只能在该用户的「认证管理」里删除旧的、重新创建一个。
:::

## 在 Gridea Pro 中配置

1. 打开 Gridea Pro，进入 **设置 › 网络**，在 **ESA Pages** 卡片上点击 **手动配置**。
2. 填写以下字段：

| 字段 | 填写说明 |
|------|----------|
| 项目名称 | ESA「函数和 Pages」中的项目名，只能使用小写字母、数字和连字符。项目不存在时，第一次发布会自动创建 |
| AccessKey ID | 上一步创建的 AccessKey ID |
| AccessKey Secret | 上一步创建的 AccessKey Secret。保存在系统钥匙串中，不会写入站点配置文件 |
| 自定义域名 | 读者访问博客使用的域名，例如 `blog.example.com`，详见下方「自定义域名」 |
| 网站地址 | 可留空。检测远程连接或保存时，会自动填入自定义域名 |

3. 点击 **检测远程连接**，确认 AccessKey 可用。
4. 打开 ESA Pages 的启用开关，再点击侧栏的 **同步** 开始部署。

## 自定义域名

ESA 为项目分配的默认域名只用于预览，访问时需要附带临时访问令牌，**不能直接给读者使用**。要让读者正常访问，需要绑定自己的域名：

1. 先在 ESA 控制台，把这个域名（或它的上级域名）接入**同一个阿里云账号**的 ESA，并完成 DNS 配置。
2. 在 Gridea Pro 的「自定义域名」中填写该域名。
3. 发布时，Gridea Pro 会自动把域名绑定到项目上，不需要到控制台手动操作。

:::tip
如果域名还没有接入 ESA，网站内容仍会上传，但这次发布会提示「绑定自定义域名失败」。接入完成后重新发布一次，即可完成绑定。
:::

## 版本数量

ESA 每发布一次就会生成一个新版本，每个项目的版本数量有上限，达到上限后就无法再发布。Gridea Pro 每次发布后会自动清理旧版本，上传中途失败时也会回收刚创建的版本，一般不需要手动管理。

## 停用与撤销

- **暂停发布到 ESA**：在 Gridea Pro 中关闭 ESA Pages 的启用开关。凭证会保留，之后可以随时重新打开。
- **彻底撤销**：到 [RAM 用户管理](https://ram.console.aliyun.com/users) 删除对应的 AccessKey，或直接删除这个子账号。AccessKey 在阿里云侧删除后立即失效。

## 常见问题

**检测远程连接时提示 AccessKey 无效**

确认 AccessKey ID 和 Secret 复制时没有多带空格，并且该 AccessKey 没有在 RAM 控制台被禁用或删除。

**提示没有权限**

确认已给这个子账号添加 `AliyunESAFullAccess` 权限。权限变更通常几秒内生效，稍后再试一次。

**单独打开 `.webp` 图片时浏览器直接下载**

这是 ESA 对 `.webp` 文件返回的文件类型导致的。图片嵌在文章页面中可以正常显示，不影响读者阅读。

更多通用问题，请参阅[部署方式概述](/docs/deployment/)和[常见问题](/docs/faq/)。

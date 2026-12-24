---
title: 安装指南
description: 从官方发行版选择并校验 macOS、Windows 和 Linux 安装包，了解系统要求、WebView2、WebKit2GTK 4.1 与常见启动问题。
---

Gridea Pro 是桌面应用。普通用户无需安装 Go、Node.js、Git 或编译源码即可使用。请从 [官网下载页](/download/) 或 [官方 GitHub Releases](https://github.com/Gridea-Pro/gridea-pro/releases/latest) 选择适合系统及处理器的正式安装包。

下列系统要求和文件类型已根据 [v1.4.0 正式发行版](https://github.com/Gridea-Pro/gridea-pro/releases/tag/v1.4.0) 核对。以后版本请以对应发行说明和下载页为准。

## 选择安装包

| 系统 | 支持的架构 | 正式发行资产 | 系统要求 |
| --- | --- | --- | --- |
| macOS | Apple 芯片（arm64）、Intel（amd64） | DMG、ZIP | macOS 12 或更高版本 |
| Windows | x64（amd64）、ARM64 | 安装版 EXE、便携版 EXE | Windows 10 或更高版本，需 WebView2 运行时 |
| Linux | x86_64（amd64） | DEB、RPM、AppImage | DEB：Ubuntu 24.04+；RPM：Fedora 39+；AppImage 需 WebKit2GTK 4.1 |

从官网下载时，根据系统和芯片选择文件；也可以直接从 Releases 下载对应资产。便携 Windows 版本是独立 EXE，而非 ZIP。Linux 此版不提供 ARM64 官方安装包。

## 校验下载文件

在同一个正式 Release 中下载你要安装的文件以及 `SHA256SUMS`。核对文件名与对应 SHA-256 值，确保一致后再运行。

以 v1.4.0 的 Linux DEB 为例，在两个下载文件所在目录执行：

```bash
sha256sum Gridea.Pro_v1.4.0_linux_amd64.deb
```

macOS 终端使用 `shasum -a 256 文件名`；Windows PowerShell 可以使用 `Get-FileHash -Algorithm SHA256 -Path .\文件名`。将计算出的哈希与 `SHA256SUMS` 中**该文件名所在行**的哈希比较。这里的示例文件名要按实际下载版本替换。

:::caution
哈希不一致时不要安装，请重新从官方下载；哈希一致只能确认文件与发布校验值相符，不等于代码签名或独立安全认证。不要从不明镜像下载，或全局关闭操作系统安全防护。
:::

## macOS

1. 打开苹果菜单中的「关于本机」，确认是 Apple 芯片还是 Intel。
2. 下载对应架构的 DMG，双击打开，将 Gridea Pro 拖入「应用程序」文件夹。ZIP 也是官方发行资产，解压后可将应用移入「应用程序」。
3. 在「应用程序」中启动。

如果系统拦截未签名应用，先核对下载来源和 SHA-256，并阅读系统提供的提示。macOS 可能在「系统设置 > 隐私与安全性」提供针对该应用的单次处理入口；仅在你确认信任该来源且愿意承担风险时使用。如果是文件损坏、校验失败或系统提示已知恶意软件，请不要强行打开。

详见[常见安装问题](/docs/faq/#安装相关)。

## Windows

1. 在「设置 > 系统 > 关于」确认系统类型（x64 或 ARM64）。
2. 下载官方安装版 `_setup.exe`，按安装程序提示操作；如果只想直接运行，下载对应架构的 `_portable.exe`。
3. 从开始菜单、桌面快捷方式或便携版 EXE 启动应用。

应用需要 Microsoft Edge WebView2 运行时。如果缺少，请从 [Microsoft 官方 WebView2 下载页](https://developer.microsoft.com/microsoft-edge/webview2/) 安装适合系统的 Evergreen Runtime，再启动应用。不要因为安装或启动失败就默认使用管理员权限。

若 SmartScreen 拦截未签名的安装包，请先校验文件、确认下载来源，并阅读系统警告。不要关闭整个系统的 SmartScreen 防护，也不要运行校验失败的文件。

## Linux

### Ubuntu 24.04 及以上

从官网下载 `_linux_amd64.deb` 后，在下载目录安装本地包。以 v1.4.0 为例：

```bash
sudo apt update
sudo apt install ./Gridea.Pro_v1.4.0_linux_amd64.deb
```

使用实际下载的文件名。APT 会尝试按包元数据解析依赖。v1.4.0 DEB 声明依赖 `libwebkit2gtk-4.1-0` 与 `libgtk-3-0`；Ubuntu 24.04 的实际库包名可能包含 `t64`。不要用 WebKit2GTK 4.0 替代 4.1，也不要强制忽略缺失依赖。

Ubuntu 22.04 或其他 Debian 系发行版不在该 DEB 的已声明支持范围内。若需要使用，请先核对当地发行版能否提供 WebKit2GTK 4.1 与兼容运行环境，不应照搬 Ubuntu 24.04 的命令强装。

### Fedora 39 及以上

在下载目录使用 DNF 安装官方 RPM，例如：

```bash
sudo dnf install ./Gridea.Pro_v1.4.0_linux_amd64.rpm
```

DNF 会尝试安装所需依赖，发行版须提供 WebKit2GTK 4.1。其他 RPM 系统的兼容性请以该版本发行说明及系统实际依赖为准。

### AppImage

在符合依赖条件的 x86_64 Linux 系统上，也可以选择官方 AppImage：

```bash
chmod +x Gridea.Pro_v1.4.0_linux_amd64.AppImage
./Gridea.Pro_v1.4.0_linux_amd64.AppImage
```

AppImage 并不内置所有系统库，需要 WebKit2GTK 4.1，也可能需要系统的 FUSE 兼容组件。若执行时出现 FUSE 错误，请参阅所用发行版的软件包文档；不要随机安装不匹配的库。

## 验证安装

启动应用，确认窗口能够正常显示，然后选择或新建站点目录。建议在首次正式发布之前完成本地预览，确认文章、主题与资源均正常。

下一步：[基础配置](/docs/getting-started/configuration/)。如无法启动，记录系统版本、CPU 架构、安装包文件名和具体错误，参阅[常见问题](/docs/faq/#安装相关)或在[官方 Issue](https://github.com/Gridea-Pro/gridea-pro/issues)反馈。

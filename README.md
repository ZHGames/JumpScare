# JumpScare

第一人称走廊恐怖游戏。沿着昏暗走廊前进，经历灯光变化与突发惊吓，找到出口并逃离。

## 功能

- 第一人称移动与视角控制。
- 分段熄灯、环境音效与序列帧惊吓动画。
- 出口解锁、开门交互及通关流程。
- 主菜单、暂停菜单与通关后视频播放。

## JumpScare Windows运行包

Windows 64 位版本，无需安装 Unreal Engine。下载 `THE LAST LIGHT.7z`，完整解压后进入 `THE LAST LIGHT` 文件夹，双击 `THE LAST LIGHT.exe` 启动游戏。请保留解压后的完整目录结构。

[下载 Windows 运行包（约 56 MB）](https://github.com/ZHGames/JumpScare/releases/download/windows-build-20261206/THE.LAST.LIGHT.7z) · [发布页面](https://github.com/ZHGames/JumpScare/releases/tag/windows-build-20261206)

## JumpScare网页版运行包

已打包的浏览器运行版本，无需安装 Unreal Engine。下载 `Upload.zip` 后解压并部署到支持 WebGPU 及所需响应头的 Web 服务器，通过浏览器访问；不能直接双击 HTML 文件运行。

[下载运行包（Upload.zip，约 98 MB）](https://github.com/ZHGames/JumpScare/releases/download/web-build-20261206/Upload.zip) · [发布页面](https://github.com/ZHGames/JumpScare/releases/tag/web-build-20261206)

## 版本与环境

| 项目 | 版本 / 要求 |
| --- | --- |
| 游戏版本 | 1.0.0 |
| 引擎版本 | Unreal Engine 5.9 |
| 开发环境 | Windows，需安装 Unreal C++ 编译工具链 |

## 工程启动

1. 下载或克隆项目。
2. 右键 `JumpScare.uproject`，选择“切换 Unreal Engine 版本”，关联本机 UE 5.9。
3. 生成项目文件并编译 `JumpScareEditor`，或打开工程后按提示编译。
4. 打开地图 `/Game/Maps/GhostCorridor`，点击运行。

## 操作

| 按键 | 功能 |
| --- | --- |
| W / A / S / D | 移动 |
| 鼠标 | 调整视角 |
| E | 与出口门交互 |
| Esc | 暂停 / 菜单（编辑器运行时可能用于停止试玩） |

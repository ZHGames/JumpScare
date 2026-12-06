# JumpScare / THE LAST LIGHT

基于 Unreal Engine 的第一人称走廊恐怖游戏。该仓库整理自 GhostRush59 项目，保留原工程名称 `GhostRush55.uproject`，以保持模块和资源引用一致。

## 打开项目

1. 安装与项目匹配的 Unreal Engine 5.9，以及 C++ 编译工具链。
2. 右键 `GhostRush55.uproject`，选择切换引擎版本，关联本机引擎。工程当前保存的是原机器的引擎注册标识。
3. 生成项目文件并编译 `GhostRush55Editor`，或打开工程后按提示编译。
4. 打开 `/Game/Maps/GhostCorridor`，点击运行。

操作：WASD 移动，鼠标环顾，E 交互。

源码使用 `Unreal5_9`、`BuildSettingsVersion.V8` 及 Wasm 构建接口；其他引擎版本可能需要移植。网页构建需要带 Wasm/WebGPU 支持的匹配引擎和 SDK，不能假定任意 UE 安装都支持。

## 仓库内容

- `Content/`：地图、蓝图、UI、材质、音频和视频等原始游戏资源。
- `Config/`、`Platforms/`：项目和 Wasm 平台配置。
- `Source/`：游戏模块与构建目标。
- `Plugins/GhostWeb/`：浏览器视频兼容插件源码。
- `Build/Wasm/Template/`：自定义网页入口、脚本和视频；视频与 `Content/Movies/` 对应素材内容相同，保留其模板路径以兼容现有网页流程。
- `Build/Wasm/PipelinePrewarm/`：网页预热数据。
- `Build/Windows/Application.ico`：Windows 应用图标。

缓存、编译中间文件、打包成品、备份、浏览器测试配置、截图和临时修复脚本未纳入版本控制。未修改游戏资源，未包含本机 Android 文件服务器调试令牌。原始工作目录不受整理影响。

本次整理只验证上传内容和资源一致性，没有重新编译或运行游戏。仓库未新增开源许可证；第三方音乐、视频、字体等素材的使用和分发条件需以各自授权为准。

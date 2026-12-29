# 星际漫游 · Cocosmos Web

**原作：圣子（DuskyHuang）· 星空守望者团队｜Web 版：Xtaiyang 基于原作继续开发**

[作者自述](https://mp.weixin.qq.com/s/RmKFeaEBpmWWoUg4CgXXFg) · [原工程](https://gitcode.com/cocos_projects/xkswz) · [原作演示](https://www.bilibili.com/video/BV1u46uYmEks/) · [原作与开源许可](NOTICE)

本仓库在圣子（DuskyHuang）和星空守望者团队开源的《掌中宇宙》参赛工程基础上继续开发，面向浏览器和天文科普。原作实现了从行星近景到可观测宇宙的连续缩放。本社区版延续原作的天体模拟、相机和交互逻辑，增加 WebGL 构建、快捷漫游和可定制的启动页。它不是原站备份，也不代表原作者或 Cocos 官方。

**[直接查看原作源码及本版修改](cocos-project/assets)** · [相机控制](cocos-project/assets/cosmos/scripts/components/relative-camera.ts) · [宇宙尺度](cocos-project/assets/cosmos/scripts/proxies/cosmos-proxy.ts) · [天体实现](cocos-project/assets/cosmos/res/prefabs)

WebGL 开发分支收录了原工程全部 152 个 TypeScript 文件（含 6 个类型声明）、37 个着色器源文件及相应元数据。**网页从这里的 TypeScript 编译项目逻辑，不使用参赛包中的 JavaScript。** 同仓库的 [原工程备份分支](https://github.com/Xtaiyang/cocosmos-web/tree/upstream/xkswz) 保存完整的 Creator 工程（含场景、预制体、材质和模型），以及可恢复原始提交记录和 HAP 的 Git 备份。运行网页不需要 OpenHarmony、DevEco Studio 或 Cocos Creator 编辑器。

## 在 Mac 上运行

准备 Git、Node.js 22+（推荐 24 LTS，包含 npm）、Python 3.9+、带 MP3 编码器的 FFmpeg 和支持 WebGL 的浏览器。已装 Homebrew 时，可按需执行 `brew install git node@24 python ffmpeg`，确认 `node -v` 可用。

在克隆的仓库根目录执行：

```sh
npm ci --ignore-scripts
npm run setup
npm run build
npm test
npm start
```

打开 <http://127.0.0.1:8173/>。按 `Ctrl+C` 停止。首次安装还需访问 npm 和 GitHub 获取依赖与引擎，建议预留 4 GB 磁盘空间。后续启动只需 `npm start`。

如果只克隆了开发分支，请先执行 `git fetch origin upstream/xkswz:refs/remotes/origin/upstream/xkswz`，再运行 `npm run setup`。也可以把完整 Git 备份放到 `.upstream/xkswz.bundle` 后运行 `npm run setup`。

滚轮或触控板滚动缩放，轻滑可微调，拖动旋转。手机按横屏设计，单指旋转，双指缩放。右上角「快速漫游」可以跳转，左下角可查找天体。为便于看清，部分星体显示尺寸有放大，实际倍率以界面为准。

构建时会按资源包合并图片描述，并将每个动画及其数据块打包为 Cocos 支持的 `.cconb`。本地预览通过 gzip 压缩脚本、JSON、动画和模型数据。使用其他静态服务器时，需为 `.js`、`.json`、`.cconb` 和 `.bin` 启用 gzip 或 Brotli，才能获得相应的传输量节省。

## 修改原作逻辑

在仓库根目录执行 `npm ci --ignore-scripts` 后就能编辑和编译脚本，不必先下载素材。首次完整预览按上节操作。**编辑 `cocos-project/`，不要修改 `.upstream/` 或 `dist/`。**

例如，打开 [cosmos-proxy.ts](cocos-project/assets/cosmos/scripts/proxies/cosmos-proxy.ts)，将 `TRANS_SPEED_ZOOM_UP` 从 `2` 改为 `3.25`，保存后运行：

```sh
npm run typecheck
npm run scripts
```

刷新已启动的预览，从地球切换到土星时镜头会更快拉远。修改 `TRANS_SPEED_ZOOM_IN` 则会影响接近目标的速度。无需重编引擎或重新打包贴图。

| 想改什么 | 源码入口 |
| --- | --- |
| 滚轮、触控、旋转 | [relative-camera.ts](cocos-project/assets/cosmos/scripts/components/relative-camera.ts) |
| 缩放范围、银河系等尺度 | [cosmos-proxy.ts](cocos-project/assets/cosmos/scripts/proxies/cosmos-proxy.ts) |
| 天体间的镜头切换 | [cosmos-controller.ts](cocos-project/assets/cosmos/scripts/controllers/cosmos-controller.ts) |
| 太阳系、银河系、大尺度结构 | [cosmos](cocos-project/assets/cosmos/res/prefabs/cosmos) |
| 星座、星名与时间 | [proxies](cocos-project/assets/cosmos/scripts/proxies) |
| 原作菜单与信息面板 | [ui](cocos-project/assets/cosmos/res/prefabs/ui) |
| 巡游逻辑 | [patroller.ts](cocos-project/assets/stories/patrol/patroller.ts) |
| 原作框架、资源和事件 | [cfw](cocos-project/assets/cfw) |

保留已有脚本旁的 `.ts.meta`：场景通过其中的 UUID 识别组件。新增运行时脚本也需同名元数据与唯一 UUID；新增组件不会自动挂在旧场景上。

## 定制一次漫游

修改 [site.json](site.json)，执行 `npm run page` 并刷新浏览器。不必重新编译引擎。例如，可以把首页改成一趟由近及远的旅程：

```json
{
  "title": "从地球出发",
  "heightAngle": 25,
  "zoom": -4.48,
  "destinations": {
    "Earth": "故乡",
    "Mars": "火星",
    "Sun": "太阳系全景",
    "MilkyWay": "银河系",
    "Observable": "可观测宇宙"
  }
}
```

`heightAngle` 是初始仰角（-89 到 89 度），`zoom` 是原工程的对数尺度（-9 到 11.3，越大越远）。初始中心是太阳。若设置得过近，镜头会停在当前放大倍率下太阳允许的最近位置。目的地按书写顺序排列，右侧可自由命名，左侧可选：

- 天体：`Mercury`、`Venus`、`Earth`、`Mars`、`Jupiter`、`Saturn`、`Uranus`、`Neptune`、`Sun`。
- 尺度：`Stellar`、`MilkyWay`、`LocalGG`、`VirgoSC`、`Laniakea`、`Observable`。

| 想修改什么 | 入口 | 修改后运行 |
| --- | --- | --- |
| 启动页、样式、快捷导航 | [index.html](index.html) | `npm run page` |
| 合成配乐、点击声 | [tools/sound.cjs](tools/sound.cjs) | `npm run web` |
| 场景资源打包 | [tools/pack.py](tools/pack.py) | `npm run web` |
| UI 合批 | [batch.ts](cocos-project/assets/cfw/utils/cc/batch.ts) | `npm run scripts` |
| 引擎模块 | [tools/engine.cjs](tools/engine.cjs) | `npm run build` |

## 构建边界

`setup` 优先从本地 Git 备份还原固定版本的参赛工程。没有备份时从 [GitCode 原工程](https://gitcode.com/cocos_projects/xkswz/tree/8cba60886f0edaaf30045d45b4281ea799ea3d07) 下载。`setup` 同时将固定版本的 [Cocos Engine 3.8.3](https://github.com/cocos/cocos-engine/tree/3.8.3) 放入 `.upstream/`。`build` 从源码编译 HTML5 引擎，校验参赛 HAP 的摘要，提取场景和资源，跳过其中的 JavaScript、原音频与原生库。

[脚本构建器](tools/scripts.cjs) 读取本仓库的 TypeScript、模块别名和组件 UUID，用 Babel 与 Rollup 生成 SystemJS 模块。`npm run scripts` 只更新这些模块。`npm test` 运行类型检查，并检查组件注册、启动配置、音频和许可文件。

**资源编辑**：从备份分支取出完整的 Creator 工程进行编辑。WebGL 的场景、预制体、材质和着色器来自参赛包内导出的资源。修改这些文件后需要重新导出并接入网页资源构建流程。`npm run scripts` 只编译 TypeScript。

## 许可与贡献

本仓库代码沿用 [Apache-2.0](LICENSE)，科普用途是项目目标，不是附加许可限制。请保留原作者署名、许可及修改说明。欢迎提交新路线、界面改进和可验证授权的资源替代方案。

**公开源代码不等于已取得全部素材的发布许可。** 本地生成的 `dist/` 仍包含上游第三方内容，非商业使用也可能需要署名或另行授权。请先阅读 [素材说明](credits.txt)，逐项确认或替换后再对外分发。请勿把 `.upstream/`、`dist/` 或 HAP 提交到 GitHub，也不要把仓库根目录当作网站目录。

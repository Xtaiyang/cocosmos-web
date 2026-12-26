# 星际漫游 · Cocosmos Web

**原作者：圣子（DuskyHuang）｜参赛团队：星空守望者｜原作：《掌中宇宙》**

[作者自述](https://mp.weixin.qq.com/s/RmKFeaEBpmWWoUg4CgXXFg) · [原工程](https://gitcode.com/cocos_projects/xkswz) · [原作演示](https://www.bilibili.com/video/BV1u46uYmEks/) · [许可与致谢](NOTICE)

从土星环附近拉远，穿过太阳系、银河系和本星系群，直到可观测宇宙的边界。这个非官方社区项目希望让更多人能用浏览器体验原作，学习它的多尺度渲染，并定制自己的天文漫游路线。项目以科普和交流为目的，不代表原作者或 Cocos，也不是原站备份。

**本仓库只分发 Web 移植代码和构建工具。** 不包含上游场景包、图像、字库、原声或构建产物。首次构建时从原仓库获取素材用于本地预览；运行不需要 OpenHarmony、DevEco Studio 或 Cocos Creator 编辑器。

## 在 Mac 上运行

准备 Git、Node.js（推荐 24 LTS，包含 npm）、Python 3.9+、带 MP3 编码器的 FFmpeg 和支持 WebGL 的浏览器。已装 Homebrew 时，可按需执行 `brew install git node@24 python ffmpeg`，确认 `node -v` 可用。

在克隆的仓库根目录执行：

```sh
npm ci --ignore-scripts
npm run setup
npm run build
npm test
npm start
```

打开 <http://127.0.0.1:8173/>，不要双击 HTML。按 `Ctrl+C` 停止。首次获取上游需要能访问 GitCode 和 GitHub，建议预留 2 GB 磁盘空间。后续启动只需 `npm start`。

滚轮缩放，拖动旋转。手机按横屏设计，单指旋转，双指缩放。右上角「快速漫游」可以跳转，左下角可查找天体。为便于看清，部分星体显示尺寸有放大，实际倍率以界面为准。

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
| 场景打包、镜头速度、UI 合批 | [tools/pack.py](tools/pack.py)、[tools/batch.cjs](tools/batch.cjs) | `npm run web` |
| 引擎模块 | [tools/engine.cjs](tools/engine.cjs) | `npm run build` |

## 构建边界

`setup` 将固定版本的 [参赛工程](https://gitcode.com/cocos_projects/xkswz/tree/8cba60886f0edaaf30045d45b4281ea799ea3d07) 和 [Cocos Engine 3.8.3](https://github.com/cocos/cocos-engine/tree/3.8.3) 放入 `.upstream/`。`build` 从源码编译 HTML5 引擎，校验仓库所附 HAP 的摘要，取出可移植资源和已编译脚本，另从 TypeScript 重编 UI 合批模块。不会运行 HAP 或加载其原生库。

这并非将原始 Creator 工程全部重新导出。除 `batch.ts` 外，在上游直接编辑 TS、场景或贴图不会自动进入网页。深度修改需在移植层接入替换资源或重新导出上游工程。升级上游前先核对脚本匹配、资源标识和许可。

`npm test` 检查本地构建结果和配置渲染，不替代真机和浏览器交互测试。若出现版本不匹配，请先备份修改，把相应的 `.upstream/` 子目录移走后再执行 `npm run setup`。

## 许可与贡献

本仓库代码沿用 [Apache-2.0](LICENSE)，科普用途是项目目标，不是附加许可限制。请保留原作者署名、许可及修改说明。欢迎提交新路线、界面改进和可验证授权的资源替代方案。

**公开源代码不等于已取得全部素材的发布许可。** 本地生成的 `dist/` 仍包含上游第三方内容，非商业使用也可能需要署名或另行授权。请先阅读 [素材说明](credits.txt)，逐项确认或替换后再对外分发。请勿把 `.upstream/`、`dist/` 或 HAP 提交到 GitHub，也不要把仓库根目录当作网站目录。

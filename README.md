# 《掌中宇宙》原工程备份

原作：圣子（DuskyHuang）· 星空守望者团队｜Web 版：Xtaiyang 基于原作继续开发

本分支保存 [GitCode 参赛工程](https://gitcode.com/cocos_projects/xkswz) 的 `master` 版本 `8cba60886f0edaaf30045d45b4281ea799ea3d07`。浏览器版的修改在同一仓库的 [WebGL 开发分支](https://github.com/Xtaiyang/cocosmos-web/tree/devin/1798304859-webgl-port)。

- [原工程](xkswz/cocos-project) 包含上游提交的全部 2,234 个 Creator 工程文件，可用 Cocos Creator 3.8.3-oh 打开。
- [宇宙主场景](xkswz/cocos-project/assets/cosmos/cosmos.scene) · [预加载场景](xkswz/cocos-project/assets/preload/preload.scene) · [预制体](xkswz/cocos-project/assets/cosmos/res/prefabs) · [原作说明与演示](xkswz/README.md)
- [原作许可](xkswz/license) 为 Apache 2.0。第三方音乐、图像、字体与文案的授权范围仍需单独核实。

## 还原全部 13 次原始提交

原始签名 HAP 约 153 MiB，超过 GitHub 普通 Git 单文件上限。`xkswz/` 直接展示其余 2,280 个原文件。[备份分片](backup) 保存含 HAP 的完整 Git 历史，恢复后共 2,281 个文件。以下命令在本分支根目录执行，不需要访问 GitCode。

```sh
cat backup/xkswz.bundle.?? > ../xkswz.bundle
echo '98f5808e9dd0b9e500acb5b6b8a608a15c8b802e90fc28a5564f5382cfc5bec2  ../xkswz.bundle' | shasum -a 256 -c -
git bundle verify ../xkswz.bundle
git clone ../xkswz.bundle ../xkswz-original
git -C ../xkswz-original rev-parse HEAD
```

最后一行应输出上方的原始版本号。完整签名包位于恢复目录的 `openharmony/entry-default-signed.hap`。WebGL 构建只读取其中的场景与资源，应用逻辑由开发分支的 TypeScript 编译。

#cocosmos-3.8.4


## 项目结构:

### scripts 代码

#### components 组件类
+ deep-sky-camera.ts        深空摄像机组件（绘制深空群星、星座背景）
+ gradient-pervasion.ts     渐进弥散器组件（模拟无穷无尽的空间粒子、纹理）
+ gravitational-lens.ts     引力透镜组件（实现黑洞的光线弯曲效果）
+ relative-camera.ts        相对变换摄像机组件（实现相对变换和镜头交互控制的球面相机）
+ relative-scalar.ts        相对变换器组件（实现无视精读无穷尽的视野缩放）

#### controllers 控制器类
+ cocosmos-controller.ts    宇宙控制器（场景切换的核心逻辑）
+ enter-controller.ts       进场控制器

#### defines 定义相关
+ cc.d.ts                   Cocos扩展定义
+ cosmos.d.ts               天文学相关定义
+ maths.d.ts                数学以及计算量相关定义
+ misc.d.ts                 其他如渲染相关定义
+ solar.d.ts                天体参数与渲染相关定义

#### mediators 中介者类
+ deep-sky-builder.ts       深空天体构造器（构造星云、星团、河外星系）
+ hud-builder.ts            文本标签组构建器（为3D物体添加2D标签管理）
+ layers-mediator.ts        层级管理器
+ mute-preloader.ts         静默预加载器

#### misc 辅助与其他
+ algorithms.ts             数学和算法辅助（如坐标转换等）
+ cc.ts                     Cocos扩展功能（如几何绘制等）
+ const.ts                  常量定义（如天文尺度等）
+ helpers.ts                绘制辅助函数（如网格绘制等）
+ notifications.ts          全局通知定义

#### proxies 代理类
+ const-stars-proxy.ts      星座恒星数据代理（单例）
+ cosmos-proxy.ts           宇宙数据代理（单例）
+ deep-galaxies-proxy.ts    银河星系数据代理（单例）
+ gizmos-proxy.ts           绘制数据代理（单例）
+ planetary-proxy.ts        行星系数据代理（单例）
+ solar-proxy.ts            太阳系数据代理（单例）
+ timer-proxy.ts            时间数据代理（单例）
+ ui-proxy.ts               UI视图数据代理（单例）
+ user-proxy.ts             用户数据代理（单例）
+ visit-proxy.ts            访问数据代理（单例）

#### renderers 绘制器类
+ geo-renderer.ts           地理系统绘制器（绘制坐标系统等）
+ grids-renderer.ts         网格绘制器（绘制网格、尺度圈等）
+ indicative-renderer.ts    指示绘制器（绘制引线、标识线等）
+ tracks-renderer.ts        轨迹绘制器（绘制天体轨迹等）

### res （预加载）资源

#### anims 动画文件
> 此文件夹下皆为*.anim文件，动画文件不赘述。

#### audio 音频文件
> 此文件夹下皆为*.mp3文件，音频文件不赘述。

#### configs 配置文件
> 此文件夹下皆为*.json文件，配置文件不赘述。

#### effects 着色器文件
##### ~ reserved 废弃保留文件
##### gizmos 指示绘制着色器
+ grids-endless.effect          无限网格着色器
+ indicative-unlit.effect       纯色指示物着色器
+ magnetic-lines.effect         磁场磁力线着色器
+ plane-like.effect             星系盘着色器
+ sphere-grids.effect           球形网格着色器
##### instancing 实例化着色器
+ fixed-particle-gpu.effect     修正GPU粒子着色器
##### solar 太阳系天体着色器
+ asteroid-belt-unlit.effect    无光照小行星带着色器
+ celestial-pbr-solid.effect    固态天体物理表面着色器
+ celestial-quad.effect         天体简单形着色器
+ celestial-unlit.effect        天体无光照表面着色器
+ planet-atmosphere.effect      行星大气着色器
+ planet-clouds-duplex.effect   云层双面着色器
+ planet-pbr-duplex.effect      行星双纹理着色器
+ sun-flare.effect              太阳光耀着色器
+ sun-halo.effect               太阳色球层着色器
+ sun-periphery.effect          日冕着色器
+ sun-surface-duplex.effect     太阳表面着色器
##### specific 特殊结构着色器
+ cloud-like-pcg.effect         云雾状着色器（程序化噪音）
+ cloud-like-tex.effect         云雾状着色器（纹理噪音）
+ cluster-like.effect           聚集状着色器
+ comet-like.effect             彗星状着色器
+ culture-combine.effect        星座文化组合着色器
+ disk-like.effect              星系盘着色器
+ messier-combine.effect        梅西耶天体组合着色器
+ skyback-renderer.effect       星空背景着色器
##### stellar 星系天体着色器
+ accretion-disk.effect         吸积盘状着色器
+ accretion-vortex.effect       卷吸盘状着色器
+ relative-jet.effect           （相对论）喷流着色器
+ star-lod0-surface.effect      恒星表面着色器
+ star-precise.effect           精确化恒星着色器
##### ui 界面着色器
+ label-gradient.effect         渐进文字着色器

#### fonts 字体文件
> 此文件夹下皆为*.fnt+*.png文件，字体文件不赘述。

#### materials 材质文件
> 此文件夹下皆为*.mtl文件，材质文件基本会与着色器文件（.effect）对应，不赘述。
> 其中effect文件夹对应效果材质、galactic文件夹对应星系材质、gizmos文件夹对应指示绘制材质、helio文件夹对应太阳系外围材质、solar文件夹对应太阳系内部材质、stellar文件夹对应星际空间材质。

#### models 模型文件
> 此文件夹下皆为*.fbx，模型文件不赘述。

#### prefabs 预制体文件
> 此文件夹下只对*.ts（功能实现）文件做描述，*.prefab（资源描述）基本与之一一对应。
##### cosmos 绘制尺度结构
+ cosmic-scope.ts           宇宙尺度范围
+ helio-local-bubble.ts     本地泡对象实体
+ laniakea-complex.ts       拉尼亚凯亚超结构体
+ local-group-galaxy.ts     本星系群对象实体
+ milky-way.ts              银河系对象实体
+ observable-cosmos.ts      可观测宇宙对象实体
+ planetary-system.ts       行星系统实体
+ solar-system.ts           恒星系统实体
+ specific-system.ts        特殊天体系统（双星、黑洞等）
+ stellar-gould-belt.ts     恒星云-古尔德带
+ virgo-super-cluster.ts    本超星系团对象实体
##### entities 实例化实体
+ customized-lod.ts         自定义层级细节
+ deep-sky-fixed.ts         深空天体实体（星团、星云、河外星系等）
##### gizmos 指示器实体
+ astronomical.ts           天文学描述实体（黄道面、白道面、赤道面等）
+ coordinate.ts             天文学坐标系实体（地平坐标系、时角坐标系、银道坐标系等）
+ cylinder-scope.ts         天文学星域范围实体
+ magnetics.ts              行星磁场范围实体
##### skybox 天空盒实体
+ skybox-cube.ts            自定义天空盒
##### solar 太阳系实体
+ asteroid.ts               小行星实体
+ belts.ts                  小行星带实体
+ comet.ts                  彗星实体
+ dsm.ts                    矮行星实体
+ orbiter.ts                轨道物实体
+ planet.ts                 行星实体
+ sun.ts                    太阳实体
##### stellar 星际实体
+ black-hole.ts             黑洞实体
+ culture-quad.ts           星空形象实体
+ star-precise.ts           精确恒星实体
+ star-companion.ts         伴星实体
+ sun-precise.ts            精确太阳实体
+ star.ts                   恒星实体
##### ui UI界面组件
+ label-i18n.ts             UI-多语言文本
+ tip-line.ts               UI-提示行
###### base 基础组件
+ foot-bar.ts               UI-基础件-底部栏
+ left-menu.ts              UI-基础件-左侧栏
+ right-menu.ts             UI-基础件-右侧栏
+ scale-bar.ts              UI-基础件-尺度条
+ setting-menu.ts           UI-基础件-设置栏
+ state-bar.ts              UI-基础件-状态栏
+ visit-menu.ts             UI-基础件-访问栏
###### effects 效果组件
+ sun-flare.ts              UI-功能类-太阳光耀
+ target-indicator.ts       UI-功能类-目标指引圈
###### items 项目元素组件
+ celestial-icon.ts         UI-条目组件-天体图标
+ celestial-label.ts        UI-条目组件-天体标签
+ intro-line.ts             UI-条目组件-介绍面板行
+ pop-info-line.ts          UI-条目组件-信息弹出条
+ tab-card.ts               UI-条目组件-面板页签
###### panels 面板组件
+ guide-panel.ts            UI-面板-新手引导面板
+ intro-panel.ts            UI-面板-介绍面板
+ lens-panel.ts             UI-面板-镜头设置面板
+ visit-panel.ts            UI-面板-访问面板

#### textures 纹理文件
> 此文件夹下皆为*.png/jpg/webp，纹理图片，UI图标等（用于图集合并）不赘述。


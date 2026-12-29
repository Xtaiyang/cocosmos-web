// Blender:世界单位cm,模型绘制m级(x100)
// Blender:使用-Y为前方向,导入cocos提升一级后前方向为-Z
// Blender:设置平滑着色,导出时仅需要法线
// Blender:导出时应用变换,-Z向前,Y向上

// 球体
sphere.lod2     8x6     sun.lod2, planet.lod2, dsm.lod2, asteroid.lod2
sphere.lod1     16x8    sun.lod1, planet.lod1, dsm.lod1, milky-cloud.lod1
prim.sphere     35x35   sun.lod0; planet.lod0.atoms&cloud; dsm.lod0; local-bubble; observable;
sphere.lod0     72x36   planet.lod0; coordinate;

// 特殊
sphere.acantho          sphere-acantho; // 刺球
sphere.angular          sphere-acantho; // 棱角球

// 水滴
drop.hd         32x16   comet-hd;
drop.lod0       16x9    comet.lod0;
drop.lod1       8x5     comet.lod1;
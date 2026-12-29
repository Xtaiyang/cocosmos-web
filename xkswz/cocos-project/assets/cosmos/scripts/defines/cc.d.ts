/**
 * @definitions Cocos扩展定义
 * @author DuskyHuang 圣子
*/

declare module 'cc' {
    interface GeometryRenderer {
        addTrackCurve: (
            center: Vec3, radius: number, color: Color, segments = 32, depthTest = true,
            useTransform = false, transform = new Mat4(),
            startRad: num.deg, anticlockwise: boolean = false, arcPercent: num.pct = 0.75,
        ) => void;
        addFadeLine: (
            from: Vec3, to: Vec3, color: Color, segments = 32, depthTest = true
        ) => void;
        addFloatingDashLine: (
            from: Vec3, to: Vec3, color: Color, segments = 8, depthTest = true, pct: num.pct, speed: num.ratio = 1
        ) => void;
    }
}
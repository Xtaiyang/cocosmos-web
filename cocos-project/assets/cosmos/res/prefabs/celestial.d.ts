import { TransformEnum } from "const";
import { Camera, Component, Vec3, Node } from "cc";

export interface ICelestial extends Component {
    readonly cat: into | 'asteroid';
    readonly nearest?: pow10;        // 最近观察点
    readonly suggest?: pow10;        // 推荐观察点
    readonly panorama?: pow10;       // 轨道观察点
    readonly config?: celestialConfig;
    readonly belong?: any;
    loadConfig?: (config: celestialConfig | beltConfig, viewer: Camera, BASE_POW10?: pow10, belong?: ICelestial) => void;
    preloadRes?: () => void;
}

export interface ICelestialSpecific extends Component, ICelestial {
    readonly farthest: pow10;       // 星际观察点
    readonly refer: Node;           // 相对参照物
    readonly scalar: scalar;        // 参照物所在范围
    readonly config: starConfig | blackHoleConfig;
    loadReference: (precise?: Component & ICulling) => void;
}

export interface ITransformInfo {
    name: celestial;                // 目标名称
    into: into;                     // 目标类型
    target: ICelestial;             // 目标
    transEnum: TransformEnum;       // 切换方式
    from: ICelestial;               // 源（对于specific同类型互转原会不准确，使用stellar.from）
    mediator?: ICelestial;          // 中介者(eg: sun to sat, mediator=planet|dwarf)
    stellar?: {
        cat: into, name: celestial, farthest: pow10
        refers: { to: Node, from: Node, temp?: Node }
    }
}

export interface IIconData {
    into: into;
    name: string;
    label?: string;
    tag?: string;
    effect?: string;
    pop?: 'visit-cd';
}

export type tag = keyof IMainData | keyof IAstronomicalData | keyof IPhysicalData;

// 介绍面板行数据
export declare type IIntroLineData = {
    tag?: tag | 'overview' | 'astronomical' | 'physical' | 'structure';
    value?: i18nKey | i18nConfig
};

// 天体数据
export interface IAstronomicalData {
    aid?: num.idx;          // 小行星编号（小行星,部分卫星）
    cid?: string;           // 彗星编号（彗星）
    type?: string;          // 轨道类型（矮行星,小行星有）
    radius?: `${ykm | mkm} km`;// 轨道半径
    lon?: `${num.deg}°`;    // 升交点黄经
    obl?: `${num.deg}°`;    // 轨道倾斜角
    ecc?: num.pct;          // 轨道离心率
    prd?: time.day;         // 公转周期
    nra?: `${num.deg}°`;    // 北极赤经
    nd?: `${num.deg}°`;     // 北极赤纬
    _obl?: `${num.deg}°`;   // 转轴倾斜角
    _prd?: time.day | 'sync';// 自转周期
    evl?: `evl@${string}`;  // 演化阶段
    swz?: `${km} km`;       // 史瓦西
    csr?: `${ykm} km`;      // 伴星半径
}

// 物理数据
export interface IPhysicalData {
    s: string;   // Surface Area 表面积 (km^2)
    v: string;   // Volume 体积 (km^3)
    m: string;   // Mass 质量 (kg)
    d: string;   // Mean Density 平均密度 (g/cm^3)
    g: string;   // Surface gravity 表面中立（m/s2，g）
    e: string;   // Escape Velocity 逃逸速度 (m/s)
    r: string;   // Albedo Reflection 表面反射率
    t: string;   // Temperature 表面最高温度
    a: string;   // Apparent Magnitude 视星等
}

// 数据介绍
export interface IMainData {
    name: celestial;            // 名称
    cat: orbit | 'star';        // 类型（所有）
    nick?: string;              // 神话昵称（行/矮/小/卫）
    belongs?: celestial;        // 母星（卫星）
    seq?: num.idx;              // 序号（行星/卫星）
    diam: `${ykm | mkm} km`;    // 赤道直径（所有）
    sphere?: boolean;           // 流体静力平衡（小/卫）
    date?: string;              // 首次发现日期（所有）
    disc?: string;              // 首次发现者（所有）
    ksn?: num.posInt | 0;       // 已知卫星数量（行/矮）
    max?: i18nKey;              // 已知最大天体
    total?: string;             // 天体数
    weight?: string;            // 总质量
    distances?: string;         // 距离范围
    // for star
    ab?: `${cst}-${alphabet}`;  // 拜耳编号
    cst?: cst;                  // 所属星座
    dist?: ly;                  // 距离
    spec?: string;              // 恒星光谱
    fid?: string;               // 弗兰斯蒂德命名
    hd?: string;                // 亨利·德雷伯星表编号
    hip?: string;               // 依巴谷|第谷星表编号
    brc?: num.posInt;           // 星座内恒星亮度排名
    brs?: num.posInt;           // 全天恒星亮度排名
    mag?: number;               // 视星等
    abs?: string;               // 绝对星等
    ra?: string;                // 深空赤经
    dec?: string;               // 深空赤纬
    lum?: luminosity;           // 亮度分类
    cls?: classified;           // 哈弗分类
    mul?: i18nConfig;           // 多星系统描述
}

export type CelestialNameMap = Partial<StarNameType | DeepNameType, string | i18nConfig>;

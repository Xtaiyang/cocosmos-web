/**
 * @definitions 天体参数与渲染相关定义
 * @author DuskyHuang 圣子
 * @description 天体的渲染是通过读取配置项的。
*/

// 天体表面参数
declare type surfaceConfig = {
    // 地表参数
    land: {
        brightness?: num.pct;   // 地表亮度 → Surface.Material.AlbedoScale
        tint?: rgb16;           // 星表颜色（因为反照率贴图已经带有颜色所以目前只用在LOD3染色上）-> LOD3.tint
        mountains?: {           // 表面山体（只有类地行星、矮行星、卫星等固体固体有）
            strength?: num.pct; // 法向强度 → Surface.Material.NormalStrength
        };
        wind?: boolean;         // 地表风速 → Surface.Material.WindMap（只有非固态行星有）
    };
    // 大气参数
    atmosphere?: {
        scale: num.ratio;       // 大气层厚度 → Atmosphere.Scale
        color?: rgb16;          // 大气反射颜色 → Atmosphere.Material.AtmosphereColor.rgb
        thickness?: num.pct;    // 大气浓度 → Atmosphere.Material.AtmosphereColor.a
        clouds?: {              // 云层参数
            color?: rgb16;      // 云层偏色 → Clouds.Material.Albedo.rgb
            strength?: num.pct; // 云层强度 → Clouds.Material.AlbedoScale
            speed?: num.deg;    // 云风强度 → Clouds.Rotate
        }
    }
    // 反射参数
    reflect?: {                 // 地表反射参数
        color: rgb16;           // 菲涅尔颜色 → Surface.Material.FresnelColor.rgb
        strength?: num.pct;     // 菲涅尔强度 → Surface.Material.FresnelColor.a
        night?: {               // 夜景面发光（目前只有地球有）
            strength?: num.pct; // 夜光强度
        };
        sea?: boolean;          // 自动计算海平面反射（目前只有地球有） → Surface.Material.roughness
    };
    ring?: boolean;             // 含有行环
}

// 轨道天体参数
declare type orbiterConfig = {
    // 公转参数
    orbital: {
        radius: ykm | mkm;      // 轨道半径
        lon?: num.deg;          // 升交点黄经
        obliquity?: num.deg;    // 轨道倾斜角
        eccentricity?: num.pct; // 轨道离心率
        period?: time.day;      // 公转周期
        angle?: num.deg;        // 初始春分角
    };
    // 自转参数
    rotate: {
        nra: num.deg;           // 北极赤经
        nd?: num.deg;           // 北极赤纬
        obliquity?: num.deg;    // 转轴倾斜角
        period?: time.day | 'sync';  // 自转周期（sync=同步，潮汐锁定）
        angle?: num.deg;        // 初始黎明角
    };
}

// 天体参数
declare type celestialConfig = {
    name: celestial,            // 英文名称
    cname: string,              // 中文名称
    nick?: i18nKey,             // 神话昵称
    diam: ykm | mkm;            // 赤道直径（只有卫星使用mkm）
    xyz?: vec3<num.ratio>       // 三维比例
    orbiter?: orbiterConfig;    // 轨道参数
    surface?: surfaceConfig;    // 星表参数
    date?: string,              // 首次发现日期
    disc?: string,              // 首次发现者
    desc?: [i18nKey, num.int];  // 天体描述
    physical?: physical;        // 物理描述
}

declare type planetConfig = celestialConfig & {
    seq: num.idx;              // 轨道序号 
    lod: num.idx;              // LOD纹理索引
    orbiter: orbiterConfig;    // 轨道参数
    surface: surfaceConfig;    // 星表参数
    ksn: num.posInt | 0;       // 已知卫星数量
    satellites?: satellite[]   // 卫星
    magnetics?: magneticsConfig;// 行星磁场
}

declare type magnetic = [
    scale?: num.ratio,
    mainColor?: vec4<bit8>,
    lineColor?: vec4<bit8>,
    lineStrength?: float01,
    lineDensity?: num.posInt,
    lineSpeed?: number,
    noiseStrength?: float01
];

declare type magneticsConfig = {
    spindle?: magnetic,
    closes?: { inner?: magnetic, middle?: magnetic, outer?: magnetic },
    opens?: { inner?: magnetic, outer?: magnetic }
}

declare type dsmConfig = celestialConfig & {
    sheet: num.idx;            // 图集编号
    lod: num.idx;              // LOD纹理索引
    seq?: num.idx;             // 轨道序号（卫星有）
    orbiter: orbiterConfig;    // 轨道参数
    surface: surfaceConfig['land'];// 星表参数
    sphere: boolean;           // 是否自身引力达到流体静力平衡成球形
    belongs?: planet | dwarf;  // 围绕行星（卫星有）
    type?: i18nKey,            // 类型（矮行星、小行星）
    aid?: num.idx;             // 小行星编号（小行星，部分卫星有）
    ksn?: num.posInt | 0;      // 已知卫星数量（部分矮行星有）
    satellites?: satellite[]   // 卫星（部分矮行星有）
    seed?: number;             // 随机纹理参数（缺少真实纹理的小行星）
}

declare type cometConfig = celestialConfig & {
    cid?: string;               // 彗星编号
    type?: i18nKey,             // 类型
    tint?: rgb16;               // 彗发颜色
    orbiter: Exclude<orbiterConfig, 'rotate'>;  // 轨道参数
}

declare type beltConfig = {
    name: string,              // 英文名称
    cname: string,             // 中文名称
    num: num.posInt,           // 随机数量
    ranges: {
        dist: vec2<ykm>,        // 轨道范围（注意：线速度会由轨道半径决定）
        diam: vec2<ykm>,        // 直径范围
        scale: vec2<num.ratio>, // 三维范围
        angular: vec2<num.deg>, // 自旋角速度范围
    },
    max: i18nKey,               // 已知最大天体
    total: string,              // 天体数
    weight: string,             // 总质量
    distances: string,          // 距离范围
    desc: [i18nKey, num.int];   // 天体描述
}

// declare type into = Exclude<orbit, 'asteroid'> | 'sun';

declare type physical = `${physicalKey}:${string}`;

declare type orbit = i18nKey & ('planet' | 'satellite' | 'dwarf' | 'minor' | 'comet' | 'belts' | 'asteroid');

declare type sun = i18nKey & ('Sun');

declare type planet = i18nKey & ('Mercury' | 'Venus' | 'Earth' | 'Mars' | 'Jupiter' | 'Saturn' | 'Uranus' | 'Neptune');

declare type satellite = i18nKey & ('Moon' | 'Deimos' | 'Phobos' | "Io" | "Europa" | "Ganymede" | "Callisto" |
    "Mimas" | "Enceladus" | "Tethys" | "Dione" | "Rhea" | "Titan" | "Hyperion" | "Iapetus" | "Ariel" |
    "Umbriel" | "Titania" | "Oberon" | "Miranda" | "Puck" | "Triton" | "Proteus" | "Charon");

declare type dwarf = i18nKey & ('Pluto' | 'Ceres' | 'Eris' | 'Haumea' | 'Makemake');

declare type minor = i18nKey & ('Pallas' | 'Juno' | 'Vesta' | 'Varuna' | 'Ixion' | 'Quaoar' | 'Orcus');

declare type belt = i18nKey & ('Asteroid Belt' | 'Kuiper Belt');

declare type comet = i18nKey & ('');

declare type celestial = sun | planet | satellite | dwarf | minor | belt | comet;

declare type physicalKey =
    i18nKey & ('s' | 'v' | 'm' | 'd' | 'g' | 'e' | 'r' | 't' | 'a' | 'p' | 'h' | 'x' | 'z' | 'n' | 'c' | 'b');
    // s:   Surface area        表面积
    // v:   Volume              体积
    // m:   Mass                质量
    // d:   Mean density        平均密度
    // g:   Surface gravity     表面重力
    // e:   Escape velocity     逃逸速度
    // r:   Albedo reflection   表面反射率
    // t:   Average temperature 表面平均温度
    // a:   Apparent magnitude  视星等
    /** 彗星 **/
    // p:   Period of return    周期
    // h:   Brightest apparent magnitude 最亮视星等
    // x:   Next return\nyear   下次回归年
    // z:   Perihelion\ndate    近日点日期
    // n:   Most recent return date    最近回归
    // c:   Number of returns   回归次数
    // b:   Semi-major axis     半长轴
    /** 恒星 **/
    // o:   Radial velocity     径向速度
    // l:   Luminosity          亮度
    // i:   Rotational velocity 自转速度
    /** 黑洞 */
    // k:   Companion Mass      伴星质量
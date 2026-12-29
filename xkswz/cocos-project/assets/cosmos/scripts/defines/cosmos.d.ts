/**
 * @definitions 天文学相关定义
 * @author DuskyHuang 圣子
*/

declare type into =
    'planet' | 'satellite' | 'dwarf' | 'minor' | 'comet' | 'belts' | 'artificial' |
    // 'sun' |
    'star' | 'constellation' | 'nebula' | 'cluster' | 'galaxy' | 'blackhole';

/** 
 * @define
 * 全天88星座 
 **/
declare type cst =
    'Ari' | 'Tau' | 'Gem' | 'Cnc' | 'Leo' | 'Vir' | 'Lib' | 'Sco' | 'Sgr' | 'Cap' | 'Aqr' | 'Psc' | 'Oph' |// 黄道星宫（12+1）
    'Boo' | 'Cam' | 'CVn' | 'Com' | 'CrB' | 'Dra' | 'LMi' | 'Lyn' | 'UMa' | 'UMi' |   // 大熊星座族
    'Aql' | 'Ara' | 'Cen' | 'CrA' | 'Crv' | 'Aql' | 'Crt' | 'Cru' | 'Cyg' | 'Her' | 'Hya' | 'Lup' | 'Lyr' | 'Sge' | 'Sct' | 'Ser' | 'Sex' | 'TrA' | 'Vul' |// 武仙族
    'And' | 'Aur' | 'Cas' | 'Cep' | 'Cet' | 'Lac' | 'Peg' | 'Per' | 'Tri' | // 英仙族
    'CMa' | 'CMi' | 'Lep' | 'Mon' | 'Ori' | // 猎户族
    'Car' | 'Col' | 'Del' | 'Equ' | 'Eri' | 'PsA' | 'Pup' | 'Pyx' | 'Vel' |  // 幻水
    'Aps' | 'Cha' | 'Dor' | 'Gru' | 'Hyi' | 'Mus' | 'Pav' | 'Phe' | 'Tuc' | 'Vol' | // 拜耳
    'Ant' | 'Cae' | 'Cir' | 'For' | 'Nor' | 'Hor' | 'Men' | 'Mic' | 'Oct' | 'Pic' | 'Ret' | 'Scl' | 'Tel';// 拉卡伊

declare type starLine = `${ab | fid | `${gid} G.`},${cname},${fid | gid},${hd},${hip},${hms},${hms},${mag},${abs},${dist},${spec},${bias}`;

/** 
 * @define
 * 星座很行配置 
 **/
declare type cstStarConfig = {
    ab: alphabet,   // 拜耳编号
    cname: string,  // 中国星官
    fid: string,    // 弗兰斯蒂德编号/古德命名法编号
    HD: num.int | null,    // 亨利·德雷伯星表
    HIP: num.int | null,   // 依巴谷星表和第谷星表
    RA: time.hour,  // 赤经（角度）
    ra_hms: hms,    // 赤经（时分秒）
    Dec: num.deg,   // 赤纬（角度）
    dec_hms: hms,   // 赤纬（时分秒）
    mag: magnitude, // 视等
    abs: magnitude, // 绝对星等
    dist: lightyear,// 距离（光年）
    spec: string,   // 光谱类型
    bias?: string,  // 英文名
};

declare type polar = 'S' | 'N';

declare type channel = 'R' | 'G' | 'B';

/** 
 * @define
 * 星座配置 
 **/
declare type constellationConfig = {
    cst: cst;
    name: string;
    cname: string;
    area: number;
    quad: `${polar}Q${'1' | '2' | '3' | '4'}`;
    group: number;
    center: [ra: number, dec: number];
    stars: string[];
    // 只有古德编号而没有弗氏编号，基本为南天星座，数字拜耳编号以G.结尾
    gd: boolean;
    lines: string;
    culture?: {
        scale: num.ratio;
        angle?: num.deg;
        offset?: vec2<number>;
        tex: `${polar}-${channel}-${1 | 2 | 3}-${num.index}`
    },
    size: num.px;
};

declare type scalar =
    'Planetary' |
    'Specific' |
    'Solar' |
    'Helio' |
    'Stellar' |
    'MilkyWay' |
    'LocalGG' |
    'VirgoSC' |
    'Laniakea' |
    'Observable';

// 范围尺寸参数
declare type scope = [from: pow10, to: pow10, real: pow10,
    cylinder?: [x: number, y: number, z: number], offset?: IVec3];

declare type sec = number; // 秒度

/** 
 * @define
 * 深空天体配置 
 **/
declare type deepSkyConfig = {
    NGC: number | null, // NGC天体表编号，既《星云和星团新总表》编号 （New General Catalogue of Nebulae and Clusters of Stars）
    IC?: number,    // 索引星表编号，既《星云和星团索引星表》编号（Index Catalogue of Nebulae and Clusters of Stars）
    nick?: string,  // 中文昵称
    bias?: string,  // 英文昵称
    dso: number,    // 类型枚举
    type: string,   // 类型描述
    dist: kly,      // 距离（千光年）
    diam: lightyear,// 直径（光年）
    mag: magnitude, // 视等
    abs: magnitude, // 绝对星等
    const: string,  // 所属星座
    RA: time.hour,  // 赤经（角度）
    ra_hms: hms,    // 赤经（时分秒）
    Dec: num.deg,   // 赤纬（角度）
    dec_hms: hms,   // 赤纬（时分秒）
    appD: sec | [width: sec, height: sec],   // 视尺寸（秒度）
    tex: [idx: num.posInt, span: num.posInt] // 纹理位置,
    cent?: 'milky' | 'M33' | 'M31'   // 卫星星系的中心星系
};

/** 
 * @define
 * 群集星系 
 **/
declare type groupConfigs = {
    cname: string,
    name: string,
    abell?: string,
    sci?: string,
    num?: number,
    dist?: mly,
    au?: au,            // helio距离
    pos: vec3,
    scale: vec3,
    ra_hms?: hms,       // 赤经（时分秒）
    dec_hms?: hms,      // 赤纬（时分秒）
    rotate?: vec3,
    desc?: string;
    // @deprecated RA: time.hour,   // 赤经（角度）
    // @deprecated Dec: num.deg,    // 赤纬（角度）
};

// 恒星亮度等级
declare type luminosity = '0' | 'i' | 'ii' | 'ii' | 'iii' | 'iv' | 'v' | 'vi' | 'vii';
// 恒星赫罗图分类
declare type classified = 'o' | 'b' | 'b' | 'f' | 'g' | 'k' | 'm' | 'c' | 'd';

/** 
 * @define
 * 恒星配置 
 **/
declare type starConfig = celestialConfig & {
    diam: ykm,
    ab: alphabet,
    cst: cst,
    dist: ly,
    mag: magnitude,
    abs: TypeOrArr<magnitude>,
    ra: string,
    dec: string,
    brc: number,
    brs: number,
    lon: string,
    spec: string,
    lum: luminosity,
    cls: classified,
    color: `${main},${spots},${rimLight}`;
    noisy: `${strong},${density},${spot},${speed}`;
    halo: `${halo},${scale},${density},${speed}`;
    prom: `${prom},${scale}`;
    corona: `${corona},${speed}`;
    disk: `${disk},${scale},${alpha}`;
    diskAtt: attenuation,
    mul?: `${en}&${cn}`,
    post?: string,
};


/** 
 * @define
 * 黑洞配置 
 **/
declare type blackHoleConfig = celestialConfig & {
    diam: ykm,                  // 实际渲染半径
    dist: ly,
    ab: `&${alphabet}`,         // 位置引用拜耳编号
    ra: string,
    dec: string,
    cst: cst,
    swz: km,                    // 史瓦西半径
    csr: ykm,                   // 伴星半径
    evl: `evl@${string}`,
    /** 吸积盘 */
    disk: {
        colors: [rgb16, rgb16],
        att: attenuation,
        bri: num.pct,
        cst: num.ratio,
        dens: vec2,
        flow: vec2,
    },
    /** 相对论喷流 */
    jet?: {
        colors: [rgb16, rgb16], // 渐变颜色
        flow: vec2,             // 流动速度
        scale: vec2,            // 缩放尺度
    },
    /** 黑洞撕裂伴星 */
    star?: Pick<starConfig,
        'diam'
        | 'color'
        | 'noisy'
        | 'halo'
        | 'prom'
        | 'corona'
    >,
    /** 卷吸盘 */
    vortex?: {
        colors: [rgb16, rgb16],
        att: attenuation,
        bri: num.pct,
        cst: num.ratio,
        speed: number,
    },
};
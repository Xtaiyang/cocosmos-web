/**
 * @definitions 数学以及计算量相关定义
 * @author DuskyHuang 圣子
*/

declare type lightyear = number;
declare type ly = lightyear;            // 光年
declare type kly = number;
declare type mly = number;              // 百万光年
declare type au = number;               // 天文单位
declare type km = number;
declare type kkm = number;
declare type ykm = number;              // 亿公里
declare type mkm = number;
declare type magnitude = number;        // 星等
declare type mag = magnitude;
declare type pow10 = number;
declare type bit8 = number;
declare type float01 = number;

// Web port: the published @dusky/ts-def lacks the upstream's generic tuples.
declare type vec2<T extends number = number> = [T, T];
declare type vec3<T extends number = number> = [T, T, T];
declare type vec4<T extends number = number> = [T, T, T, T];
declare type tiling = vec4;

declare type hms = `${h}:${m}:${s}`;    // 球面坐标
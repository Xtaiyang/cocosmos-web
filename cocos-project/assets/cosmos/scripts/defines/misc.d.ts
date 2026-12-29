/**
 * @definitions 其他如渲染相关定义
 * @author DuskyHuang 圣子
*/

declare type style =
    'planetary' | 'solar' |
    'stars' | 'const' | 'nebula' | 'cluster' | 'milky' |
    'galaxy' | 'coord' | 'ruler' | 'struct';

declare type attenuation =
    [from: number, to: number] |
    [inFrom: number, inTo: number, outFrom: number, outTo: number];

declare interface IColor {
    r: number, g: number, b: number, a?: number
}

declare interface IRendererLike {
    position?: Required<IVec3>,
    scale?: Required<IVec3>,
    euler?: Required<IVec3>,
}

declare interface IParticleLike extends IRendererLike {
    num: num.posInt,
    sizes?: [min: number, max: number],
    colors?: [from: IColor, to: IColor],
    color?: IColor;
    radius?: number;
    thickness?: number;
    random?: num.ratio;
}

declare interface ICloudLike extends IRendererLike {
    worldPosition?: Required<IVec3>,
}

declare interface LensPanelParams {
    hover: boolean,
    pitch: boolean,
    zoom: boolean,
    lock: boolean,
    showLensVel: boolean,
    showCivLvl: boolean,
    showEscVel: boolean,
    az?: num.deg,
    ha?: num.deg,
    pow10?: num.deg,
    haRange?: vec2<num.deg>
}

declare type language = 'en' | 'cn' | null;

declare type structure = [cn: string, en: string, offset: IVec3, main: boolean];

declare interface IStructureLike {
    readonly structureLabels: any[];
    readonly substructures?: any[];
    claimStructureLabelsIfNotExist(...args: any[]): void;
    freeStructureLabels(): void;
}

declare type substructures = 'arms' | 'subgroups' | 'groups' | 'clusters' | 'great-walls' | 'helios';

declare interface ICulling {
    readonly routing: boolean; // 主路径上的节点一定不会被剪裁
    readonly culling: boolean;
}

declare type handle = number;

declare type rgb16 = `#${string}`;

declare type matKey = 'albedo' | 'normal' | 'emissive' | 'clouds' | 'pbr';

declare type TypeOrArr<T = any> = T | T[];

declare type i18nConfig = Partial<Record<language, string>>;

declare type i18nKey = string | `${string}@${string}`;

declare type sort = 'dist' | 'vol' | 'type';

declare type visitTabConfigs = Record<into, {
    icons: celestial[];
    sorts: tabSort[];
    desc?: string;
}>;

declare interface tabSort {
    by: sort;
    cards: tabCard[];
}

declare interface tabCard {
    title?: i18nKey;
    indexes: num.idx[];
}

declare type alphabet = Lowercase & (
    'α' | 'β' | 'γ' | 'δ' | 'ε' | 'ζ' | 'η' | 'θ' | 'ι' | 'κ' | 'λ' |
    'μ' | 'ν' | 'ξ' | 'ο' | 'π' | 'ρ' | 'σ' | 'τ' | 'υ' | 'φ' | 'χ' | 'ψ' | 'ω');
declare type Alphabet = Uppercase & (
    'Α' | 'Β' | 'Γ' | 'Δ' | 'Ε' | 'Ζ' | 'Η' | 'Θ' | 'Ι' | 'Κ' | '∧' |
    'Μ' | 'Ν' | 'Ξ' | 'Ο' | '∏' | 'Ρ' | '∑' | 'Τ' | 'Υ' | 'Φ' | 'Χ' | 'Ψ' | 'Ω');


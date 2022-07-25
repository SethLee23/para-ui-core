import React, {ReactNode} from "react";

export interface SelectorAnyJson {
    _paraui_selector_node?: SelectorNodeProps;

    [name: string]: any;
}

/** 常量 */
export interface SelectorConstData {
    /** 所有数据的json */
    jsonData: {};

    [name: string]: any;
}

/** 节点信息 */
export interface SelectorNodeProps {
    /** 禁用 */
    disabled?: boolean;
    /** 是否可选 */
    checked?: boolean;
    /** 是否叶子节点, 不是叶子节点就是分支节点 */
    isLeaf?: boolean;

    [name: string]: any;
}

/** 字段配置,对应数据字段 */
export interface SelectorFieldConfigProps {
    /** 主标题, 默认label */
    mainTitle?: string;
    /** 辅助信息 */
    subTitle?: string;
    /** 标签 */
    tag?: string;
    /** 图片 */
    img?: string;
    /** 下级字段,默认children */
    children?: string;
    /** 父级默认字段,默认parentId */
    parentId?: string;
}

/** 节点接口定义 */
export interface SelectorLeafBranchNodeProps {
    /** className */
    className?: string;
    /** 样式 */
    style?: React.CSSProperties;
    /** 使用场景 列表选择/已选择列表 */
    useCase?: 'view' | 'edit';
    /** 选择模式 radio单选 check复选 undefined不存在选择 */
    selectMode?: 'radio' | 'check';
    /** 图标地址 string为图标地址 其他为dom */
    img?: ReactNode;
    /** 主标题 */
    mainTitle?: ReactNode;
    /** 副标题 */
    subTitle?: ReactNode;
    /** 标签 */
    tag?: ReactNode;
    /** 详情 */
    detail?: boolean;
    /** 是否存在下级 */
    level?: boolean;
    /** 是否关闭 */
    close?: boolean;

    [name: string]: any;
}

/** 主体接口定义 */
export interface SelectorMainProps {
    /** className */
    className?: string;
    /** 样式 */
    style?: React.CSSProperties;
    /** 节点模式, 叶子节点 / 分支节点 */
    nodeMode?: 'leaf' | 'branch',
    /** 加载更多 */
    loadMore?: boolean;
    /** 是否全选 */
    isAllCheck?: boolean;
    /** 渲染数据 */
    list?: SelectorAnyJson[];
    /** 禁用 */
    disabled?: string[] | boolean;


    [name: string]: any;
}

/** 组件props */
export interface SelectorProps {
    /** className */
    className?: string;
    /** 样式 */
    style?: React.CSSProperties;
    /** 唯一值,默认key */
    rowKey?: string;
    /** 布局方式 左右 / 上下 / 无选中数据 */
    layout?: 'lr' | 'tb';
    /** 选择模式 radio单选 check复选 undefined不存在选择 */
    selectMode?: 'radio' | 'check';
    /** 节点模式, 叶子节点 / 分支节点 */
    nodeMode?: 'leaf' | 'branch',
    /** 请求上下文 */
    ctx?: string;
    /** 请求地址 */
    url?: string;
    /** 请求方式 */
    method?: 'Post' | 'Get';
    /** 本地数据源 */
    data?: any;
    /** 是否懒加载 */
    isLazy?: boolean;
    /** 是否分页 */
    pagination?: boolean;
    /** 一页条数 */
    size?: number;
    /** 搜索条件 */
    search?: Record<string, any> | string;
    /** checkable 状态下节点选择完全受控（父子节点选中状态不再关联) 只有不是懒加载(全量数据)的才生效 */
    checkStrictly?: boolean;
    /** 禁用 */
    disabled?: string[] | boolean;
    /** 字段配置,对应数据字段 */
    fieldConfig?: SelectorFieldConfigProps;
    /** 处理节点信息 */
    handNodeInfo?: (item: SelectorAnyJson) => SelectorAnyJson
}

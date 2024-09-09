
import React, { ReactNode } from 'react';

export interface AnchorMap {
    [key: string]: AnchorItem;
}

export interface AnchorItem {
    /** 锚点名称 */
    name: string;
    /** 锚点Id */
    id: string;
    children?: AnchorItem[];
    parentId?: string;
    // 是否展开
    expanded?: boolean;
}
export interface AnchorProps {
    /** 数据源 */
    list: AnchorItem[];
    /** 样式 */
    style?: React.CSSProperties;
    /** 类名 */
    className?: string;
    /** 标题 */
    title?: string;
    /** 滚动盒子Id */
    scrollId?: string;
    /** 子元素 */
    children?: ReactNode;
    /** 锚点列表类名 */
    listClassName?: string;
    /** 内容类名 */
    scrollClassName?: string;
    /** 位置 */
    placement?: 'left' | 'right';
    /** 默认展示的锚点 */
    // defaultAnchorId?: string;
    /** 自定义前缀符号 */
    customPrefixIcon?: ReactNode;
    /** 全部展开功能是否开启 */
    allExpanded?: boolean;
    /** 是否带目录搜索 */
    search?: boolean;
    /** 菜单宽度 */
    listWidth?: number;
}

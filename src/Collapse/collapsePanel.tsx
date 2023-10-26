/**
 * @author linhd
 * @date 2022/3/7 4:12 PM
 * @description 折叠面板
 */
import React, { FunctionComponent } from 'react';
import RcCollapse from 'rc-collapse';
import { $rcPrefixCls } from '../GlobalContext/constant';

export type CollapsibleType = 'header' | 'disabled';

export interface CollapsePanelProps {
    /** className */
    className?: string;
    /** 样式 */
    style?: React.CSSProperties;
    /** 对应 activeKey */
    key: string | number;
    /** 面板头内容 */
    header: React.ReactNode;
    /** @deprecated Use `collapsible="disabled"` instead */
    disabled?: boolean;
    /** 是否展示当前面板上的箭头 */
    showArrow?: boolean;
    /** 被隐藏时是否渲染 DOM 结构 */
    forceRender?: boolean;
    id?: string;
    /** 自定义渲染每个面板右上角的内容 */
    extra?: React.ReactNode;
    /** 是否可折叠或指定可折叠触发区域 */
    collapsible?: CollapsibleType;
}

export const CollapsePanelProps: FunctionComponent<CollapsePanelProps> = (props: CollapsePanelProps) => {
    const { className = '', showArrow = true } = props;

    /** 处理className */
    const handClass = () => {
        let str: string = '';
        if (className) str += className;
        if (!showArrow) str += ' collapse-panel-no-arrow';
        return str;
    };

    return (
        <RcCollapse.Panel
            {...props}
            className={handClass()}
            prefixCls={`${$rcPrefixCls}-collapse`}
        />
    );
};

export default CollapsePanelProps;

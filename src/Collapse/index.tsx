/**
 * @author linhd
 * @date 2022/3/7 4:03 PM
 * @description 折叠面板
 */
import React from 'react';
import RcCollapse from 'rc-collapse';
import CollapsePanel, {CollapsibleType} from './collapsePanel';
import {cloneElement, toArray, omit} from './util';
import Right from "@para-ui/icons/Right";
import collapseMotion from './motion';
import {CSSMotionProps} from 'rc-motion';
import {$prefixCls, $rcPrefixCls} from '../GlobalContext/constant';
import './index.scss';

export type ExpandIconPosition = 'left' | 'right' | undefined;

export interface CollapseProps {
    /** className */
    className?: string;
    /** 样式 */
    style?: React.CSSProperties;
    /** 初始化选中面板的 key */
    defaultActiveKey?: Array<string | number> | string | number;
    /** 当前激活 tab 面板的 key */
    activeKey?: Array<string | number> | string | number;
    /** 手风琴模式 */
    accordion?: boolean;
    /** 所有子面板是否可折叠或指定可折叠触发区域 */
    collapsible?: CollapsibleType;
    /** 销毁折叠隐藏的面板 */
    destroyInactivePanel?: boolean;
    /** 自定义切换图标 */
    expandIcon?: (panelProps: PanelProps) => React.ReactNode;
    /** 设置图标位置 */
    expandIconPosition?: ExpandIconPosition;
    /** onChange */
    onChange?: (key: string | string[]) => void;
    children?: any;
}

interface PanelProps {
    /** 是否展开 */
    isActive?: boolean;
    /** 面板头内容 */
    header?: React.ReactNode;
    /** className */
    className?: string;
    /** style */
    style?: React.CSSProperties;
    /** 是否展示当前面板上的箭头 */
    showArrow?: boolean;
    /** 被隐藏时是否渲染 DOM 结构 */
    forceRender?: boolean;
    /** @deprecated Use `collapsible="disabled"` instead */
    disabled?: boolean;
    /** 自定义渲染每个面板右上角的内容 */
    extra?: React.ReactNode;
    /** 是否可折叠或指定可折叠触发区域 */
    collapsible?: CollapsibleType;
}

interface CollapseInterface extends React.FC<CollapseProps> {
    Panel: typeof CollapsePanel;
}

export const Collapse: CollapseInterface = props => {
    const {
        className = '',
        expandIconPosition = 'left'
    } = props;

    /** 处理字内容 */
    const getItems = () => {
        const {children} = props;
        return toArray(children).map((child: any, index: number) => {
            if (child.props?.disabled) {
                const key = child.key || String(index);
                const {disabled, collapsible} = child.props;
                const childProps: CollapseProps & { key: React.Key } = {
                    ...omit(child.props, ['disabled']),
                    key,
                    collapsible: collapsible ?? (disabled ? 'disabled' : undefined),
                };
                return cloneElement(child, childProps);
            }
            return child;
        });
    };

    /** 处理展开图标 */
    const renderExpandIcon = (panelProps: PanelProps = {}) => {
        const {expandIcon} = props;
        const icon = (
            expandIcon ? (
                expandIcon(panelProps)
            ) : (
                <Right className="collapse-expand-svg" />
            )
        ) as React.ReactNode;

        return (
            <div className="collapse-svg-box">
                {icon}
            </div>
        );
    };

    /** 处理className */
    const handClass = () => {
        let str: string = $prefixCls + '-collapse';
        if (className) str += ' ' + className;
        if (expandIconPosition) str += ` ${$prefixCls}-collapse-svg-${expandIconPosition}`;
        return str;
    }

    /** 处理过度动画 */
    const openMotion: CSSMotionProps = {
        ...collapseMotion,
        motionAppear: false,
        leavedClassName: `collapse-content-hidden`,
    };

    return (
        <RcCollapse
            openMotion={openMotion}
            {...(props as any)}
            expandIcon={renderExpandIcon}
            prefixCls={$rcPrefixCls + '-collapse'}
            className={handClass()}
        >
            {getItems()}
        </RcCollapse>
    )
}

Collapse.Panel = CollapsePanel;

export default Collapse;

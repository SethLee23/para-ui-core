/**
 * @author Hanz
 * @date 2022/5/25 下午7:16
 * @description
 */
import React from "react";
import {TooltipProps as RcTooltipProps} from "rc-tooltip/lib/Tooltip";

//tooltip 位置
export type TooltipPlacement =
    | 'top'
    | 'left'
    | 'right'
    | 'bottom'
    | 'topLeft'
    | 'topRight'
    | 'bottomLeft'
    | 'bottomRight'
    | 'leftTop'
    | 'leftBottom'
    | 'rightTop'
    | 'rightBottom'
    //遗留写法
    | 'bottom-end'
    | 'bottom-start'
    | 'left-end'
    | 'left-start'
    | 'right-end'
    | 'right-start'
    | 'top-end'
    | 'top-start';

export interface TooltipProps extends Partial<Omit<RcTooltipProps, 'children'>> {
    /** 提示文字 */
    title?: React.ReactNode;
    /** style */
    style?: React.CSSProperties;
    /** cls */
    className?: string;
    /** 位置 */
    placement?: TooltipPlacement;
    /** 箭头是否指向目标元素中心 */
    arrowPointAtCenter?: boolean;
    /** 被遮挡时自动调整位置 */
    autoAdjustOverflow?: boolean;
    /** 渲染容器 */
    getPopupContainer?: (triggerNode: HTMLElement) => HTMLElement;
    /** 子节点 */
    children?: React.ReactNode;
    /** 是否显示箭头 */
    arrow?: boolean;
    /** 控制浮层是否显示 */
    open?: boolean;
    /** 跟随光标移动 */
    followCursor?: boolean;
    /** 容器最大宽度 */
    maxWidth?: number | string;

    [name: string]: any;
}


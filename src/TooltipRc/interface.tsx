/**
 * @author Hanz
 * @date 2022/5/25 下午7:16
 * @description
 */
import React from "react";
import {TooltipProps as RcTooltipProps} from "rc-tooltip/lib/Tooltip";
import {placements as Placements} from "rc-tooltip/lib/placements";
import {AdjustOverflow} from "./utils";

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
    title?: React.ReactNode;
    style?: React.CSSProperties;
    className?: string;
    placement?: TooltipPlacement;
    builtinPlacements?: typeof Placements;
    arrowPointAtCenter?: boolean;
    autoAdjustOverflow?: boolean | AdjustOverflow;
    getPopupContainer?: (triggerNode: HTMLElement) => HTMLElement;
    children?: React.ReactNode;
    arrow?: boolean;
    open?: boolean;

    [name: string]: any;
}


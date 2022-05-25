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
    | 'rightBottom';

export interface AbstractTooltipProps extends Partial<Omit<RcTooltipProps, 'children'>> {
    style?: React.CSSProperties;
    className?: string;
    placement?: TooltipPlacement;
    builtinPlacements?: typeof Placements;
    arrowPointAtCenter?: boolean;
    autoAdjustOverflow?: boolean | AdjustOverflow;
    getPopupContainer?: (triggerNode: HTMLElement) => HTMLElement;
    children?: React.ReactNode;
}

export interface TooltipPropsWithOverlay extends AbstractTooltipProps {
    title?: React.ReactNode;
    overlay: React.ReactNode;
}

export interface TooltipPropsWithTitle extends AbstractTooltipProps {
    title: React.ReactNode;
    overlay?: React.ReactNode;
}

export declare type TooltipProps = TooltipPropsWithTitle | TooltipPropsWithOverlay;

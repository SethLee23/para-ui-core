/**
 * @author Hanz
 * @date 2021/8/9 下午3:47
 * @description tooltip
 */
import React, {FunctionComponent} from 'react';
import {
    Tooltip as MuiTooltip,
    TooltipProps as MuiTooltipProps
} from '@material-ui/core';
import clsx from "clsx";
// import './index.scss';

//tooltip props
export type TooltipProps = MuiTooltipProps & {
    className?: string;
    boundariesElement?: 'scrollParent' | typeof window | 'viewport';
};

//Tooltip
export const Tooltip: FunctionComponent<TooltipProps> = (props: TooltipProps) => {
    const {
        placement = 'top-start',
        className,
        arrow = true,
        PopperProps,
        boundariesElement = 'scrollParent',
        ...restProps
    } = props;

    let clsObj = {
        ...props.classes,
        popper: clsx('paraui-tooltip', className, props.classes?.popper, {
            'paraui-tooltip-left-right': placement?.includes('left') || placement?.includes('right'),
            'paraui-tooltip-top-bottom': placement?.includes('top') || placement?.includes('bottom')
        })
    };

    return (
        <MuiTooltip
            {...restProps}
            enterTouchDelay={0}
            arrow={arrow}
            placement={placement}
            classes={clsObj}
            PopperProps={{
                ...PopperProps,
                modifiers: {
                    preventOverflow: {
                        boundariesElement
                    }
                }
            }}
        />
    );
};

export default Tooltip;

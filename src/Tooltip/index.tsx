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
import './index.scss';

//tooltip props
export type TooltipProps = MuiTooltipProps;

//Tooltip
export const Tooltip: FunctionComponent<TooltipProps> = (props: TooltipProps) => {
    const {placement = 'top-start', PopperProps} = props;

    let clsObj = {
        ...props.classes,
        popper: clsx('paraui-tooltip', props.classes?.popper, {
            'paraui-tooltip-left-right': placement?.includes('left') || placement?.includes('right'),
            'paraui-tooltip-top-bottom': placement?.includes('top') || placement?.includes('bottom')
        })
    };

    return (
        <MuiTooltip arrow={true}
                    placement={placement}
                    {...props}
                    classes={clsObj}
                    PopperProps={{
                        ...PopperProps,
                        popperOptions: {
                            modifiers: {
                                arrow: {
                                    enabled: true
                                },
                                preventOverflow: {
                                    boundariesElement: window
                                }
                            }
                        }
                    }}
        />
    );
};

export default Tooltip;

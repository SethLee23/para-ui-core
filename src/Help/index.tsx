/**
 * @author Hanz
 * @date 2021/8/27 下午1:29
 * @description help
 */
import React, {FunctionComponent} from 'react';
import Tooltip, {TooltipProps} from '../Tooltip';
import HelpIcon from "@para-ui/icons/Help";
import clsx from "clsx";
import './index.scss';

//help 属性
export interface HelpProps extends Omit<TooltipProps, 'children'> {
    title: NonNullable<React.ReactNode>;
    arrow?: boolean;
    interactive?: boolean;
    leaveDelay?: number;
    placement?: 'bottom-end'
        | 'bottom-start'
        | 'bottom'
        | 'left-end'
        | 'left-start'
        | 'left'
        | 'right-end'
        | 'right-start'
        | 'right'
        | 'top-end'
        | 'top-start'
        | 'top';
    className?: string;
    style?: React.CSSProperties;
    children?: React.ReactNode;
}

//help
const Help: FunctionComponent<HelpProps> = (props: HelpProps) => {
    const {title = '', children, arrow = true, interactive = true, className, placement = 'top-start', ...restProps} = props;

    return (
        <Tooltip title={title} arrow={arrow} interactive={interactive} placement={placement} {...restProps}>
            <span className={clsx('paraui-help', className)}>
                {children || <HelpIcon/>}
            </span>
        </Tooltip>
    );
};

export default Help;

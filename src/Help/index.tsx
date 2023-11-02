/**
 * @author Hanz
 * @date 2021/8/27 下午1:29
 * @description help
 */
import React, { FunctionComponent } from 'react';
import Tooltip, { TooltipProps } from '../Tooltip';
import HelpIcon from '@para-ui/icons/Help';
import clsx from 'clsx';
import { $prefixCls } from '../GlobalContext/constant';
import './index.scss';

//help 属性
export interface HelpProps extends Omit<TooltipProps, 'children'> {
    /** 提示文字 */
    title: NonNullable<React.ReactNode>;
    /** 是否显示箭头 */
    arrow?: boolean;
    /** 位置 */
    placement?:
        | 'bottom-end'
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
    /** cls */
    className?: string;
    /** style */
    style?: React.CSSProperties;
    /** 子节点 */
    children?: React.ReactNode;
}

//help
const Help: FunctionComponent<HelpProps> = (props: HelpProps) => {
    const { title = '', children, arrow = true, className, placement = 'top-start', ...restProps } = props;

    return (
        <Tooltip
            title={title}
            arrow={arrow}
            placement={placement}
            {...restProps}
        >
            <span className={clsx(`${$prefixCls}-help`, className)}>{children || <HelpIcon />}</span>
        </Tooltip>
    );
};

export default Help;

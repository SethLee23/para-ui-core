/**
 * @author Hanz
 * @date 2022/6/9 下午7:27
 * @description
 */
import React, { ReactNode } from 'react';
import clsx from 'clsx';
import { $rcPrefixCls } from '../GlobalContext/constant';

export interface TimelineItemProps {
    /** item cls */
    className?: string;
    /** 自定义色值 */
    color?: string;
    /** 自定义时间轴点 */
    dot?: React.ReactNode;
    /** 是否pending */
    pending?: boolean;
    /** 自定义节点位置 */
    position?: string;
    /** style */
    style?: React.CSSProperties;
    /** 设置标签 */
    label?: React.ReactNode;
    /** 时间轴点图标 */
    dotIcon?: ReactNode;
    /** 时间轴内容 */
    content?: ReactNode;
    /** 是否禁用 */
    disabled?: boolean;
}

//TimelineItem
const TimelineItem: React.FC<TimelineItemProps> = props => {
    const { className, color, dot, pending = false, position, label, children, ...restProps } = props;

    const prefixCls = `${$rcPrefixCls}-timeline`;
    //item cls
    const itemClassName = clsx(
        {
            [`${prefixCls}-item`]: true,
            [`${prefixCls}-item-pending`]: pending
        },
        className
    );
    //dot cls
    const dotClassName = clsx({
        [`${prefixCls}-item-head`]: true,
        [`${prefixCls}-item-head-custom`]: !!dot,
        [`${prefixCls}-item-head-${color}`]: color
    });

    return (
        <li
            {...restProps}
            className={itemClassName}
        >
            {label && <div className={`${prefixCls}-item-label`}>{label}</div>}
            <div className={`${prefixCls}-item-tail`} />
            <div
                className={dotClassName}
                style={{ borderColor: color, color: color }}
            >
                {dot}
            </div>
            <div className={`${prefixCls}-item-content`}>{children}</div>
        </li>
    );
};

export default TimelineItem;

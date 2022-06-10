/**
 * @author Hanz
 * @date 2022/6/9 下午7:27
 * @description
 */
import React, {ReactNode} from 'react';
import clsx from 'clsx';

export interface TimelineItemProps {
    className?: string;
    color?: string;
    dot?: React.ReactNode;
    pending?: boolean;
    position?: string;
    style?: React.CSSProperties;
    label?: React.ReactNode;
    /** 时间轴点图标 */
    dotIcon?: ReactNode;
    /** 时间轴内容 */
    content?: ReactNode;
    /** 是否禁用 */
    disabled?: boolean;
}

//TimelineItem
const TimelineItem: React.FC<TimelineItemProps> = (props) => {
    const {
        className,
        color = 'blue',
        dot,
        pending = false,
        position,
        label,
        children,
        ...restProps
    } = props;

    const prefixCls = 'paraui-timeline';
    const itemClassName = clsx(
        {
            [`${prefixCls}-item`]: true,
            [`${prefixCls}-item-pending`]: pending,
        },
        className,
    );

    const dotClassName = clsx({
        [`${prefixCls}-item-head`]: true,
        [`${prefixCls}-item-head-custom`]: !!dot,
        [`${prefixCls}-item-head-${color}`]: true,
    });

    return (
        <li {...restProps} className={itemClassName}>
            {label && <div className={`${prefixCls}-item-label`}>{label}</div>}
            <div className={`${prefixCls}-item-tail`}/>
            <div className={dotClassName} style={{borderColor: color, color: color}}>
                {dot}
            </div>
            <div className={`${prefixCls}-item-content`}>{children}</div>
        </li>
    );
};

export default TimelineItem;

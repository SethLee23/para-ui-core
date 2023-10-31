/**
 * @author Hanz
 * @date 2022/6/9 下午7:21
 * @description Timeline
 */
import React from 'react';
import clsx from 'clsx';
import TimelineItem, { TimelineItemProps } from './TimelineItem';
import { $prefixCls, $rcPrefixCls } from '../GlobalContext/constant';
import './index.scss';

export interface TimelineProps {
    /** cls */
    className?: string;
    /** 指定最后一个幽灵节点是否存在或内容 */
    pending?: React.ReactNode;
    /** 当最后一个幽灵节点存在時，指定其时间图点 */
    pendingDot?: React.ReactNode;
    /** style */
    style?: React.CSSProperties;
    /** 节点排序 */
    reverse?: boolean;
    /** 改变时间轴和内容的相对位置 */
    mode?: 'left' | 'alternate' | 'right' | 'double';
    align?: 'left' | 'alternate' | 'right' | 'double';
    /** timeline item */
    data?: TimelineItemProps[];
    [name: string]: any;
}

interface TimelineType extends React.FC<TimelineProps> {
    /** 时间项 */
    Item: React.FC<TimelineItemProps>;
}

//Timeline
export const Timeline: TimelineType = props => {
    const {
        pending = null,
        pendingDot,
        children,
        className,
        reverse = false,
        mode = 'left',
        align,
        data,
        ...restProps
    } = props;
    const prefixCls = `${$prefixCls}-timeline`;
    const innerMode = align ?? mode; //时间轴和内容相对位置
    const pendingNode = typeof pending === 'boolean' ? null : pending; //是否有幽灵节点

    //pending节点项
    const pendingItem = pending ? (
        <TimelineItem
            pending={!!pending}
            dot={pendingDot}
        >
            {pendingNode}
        </TimelineItem>
    ) : null;

    const timeLineItems = React.Children.toArray(children);
    timeLineItems.push(pendingItem as any);
    if (reverse) {
        //取反
        timeLineItems.reverse();
    }
    //position cls
    const getPositionCls = (ele: React.ReactElement<any> | null, idx: number) => {
        if (innerMode === 'alternate') {
            if (ele?.props?.position === 'right') return `${$rcPrefixCls}-timeline-item-right`;
            if (ele?.props?.position === 'left') return `${$rcPrefixCls}-timeline-item-left`;
            return idx % 2 === 0 ? `${$rcPrefixCls}-timeline-item-left` : `${$rcPrefixCls}-timeline-item-right`;
        }
        if (innerMode === 'left') return `${$rcPrefixCls}-timeline-item-left`;
        if (innerMode === 'right') return `${$rcPrefixCls}-timeline-item-right`;
        if (innerMode === 'double') return `${$rcPrefixCls}-timeline-item-double`;
        if (ele?.props?.position === 'right') return `${$rcPrefixCls}-timeline-item-right`;
        return '';
    };
    //实际渲染项
    const truthyItems = timeLineItems.filter(item => !!item);
    const itemsCount = React.Children.count(truthyItems);
    const lastCls = `${$rcPrefixCls}-timeline-item-last`;
    const items = React.Children.map(truthyItems as any, (ele: React.ReactElement<any>, idx) => {
        const pendingClass = idx === itemsCount - 2 ? lastCls : '';
        const readyClass = idx === itemsCount - 1 ? lastCls : '';
        return React.cloneElement(ele, {
            className: clsx([
                ele.props.className,
                !reverse && !!pending ? pendingClass : readyClass,
                getPositionCls(ele, idx)
            ])
        });
    });
    //label
    const hasLabelItem = timeLineItems.some((item: any) => !!item?.props?.label);
    //classname
    const makeCls = clsx(
        prefixCls,
        {
            [`${prefixCls}-pending`]: !!pending,
            [`${prefixCls}-reverse`]: !!reverse,
            [`${prefixCls}-${innerMode}`]: !!innerMode && !hasLabelItem,
            [`${prefixCls}-label`]: hasLabelItem
        },
        className
    );

    //渲染items
    const renderItems = () => {
        if (!data?.length) return items;
        const itemsCount = data.length;
        const lastCls = `${$rcPrefixCls}-timeline-item-last`;
        return data.map((item: TimelineItemProps, idx: number) => {
            const { dotIcon, content, disabled = false, className, label } = item;
            const pendingClass = idx === itemsCount - 2 ? lastCls : '';
            const readyClass = idx === itemsCount - 1 ? lastCls : '';
            return (
                <TimelineItem
                    label={innerMode === 'double' && label}
                    key={idx}
                    dot={dotIcon}
                    className={clsx([
                        className,
                        { [`${$rcPrefixCls}-timeline-item-disabled`]: disabled },
                        !reverse && !!pending ? pendingClass : readyClass,
                        getPositionCls(null, idx)
                    ])}
                >
                    {content}
                </TimelineItem>
            );
        });
    };

    return (
        <ul
            {...restProps}
            className={makeCls}
        >
            {renderItems()}
        </ul>
    );
};

Timeline.Item = TimelineItem;

export default Timeline;

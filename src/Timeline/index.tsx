import React, {FunctionComponent, ReactNode, isValidElement} from 'react';
import {
    Timeline as MuiTimeline,
    TimelineItem,
    TimelineSeparator,
    TimelineConnector,
    TimelineContent,
    TimelineDot
} from '@material-ui/lab';
import clsx from "clsx";
import './index.scss';

//数据项
interface DataItem {
    /** 时间轴点图标 */
    dotIcon?: ReactNode;
    /** 时间轴内容 */
    content: ReactNode;
    /** 是否禁用 */
    disabled?: boolean;
}

//时间轴接口
export interface TimelineProps {
    /** 排列方向 */
    align?: 'alternate' | 'left' | 'right';
    /** 数据列表 */
    data: DataItem[];
    /** 类名 */
    className?: string;
    /** style */
    style?: React.CSSProperties;
}

//时间线
export const Timeline: FunctionComponent<TimelineProps> = (props: TimelineProps) => {
    const {align = 'left', data, className, style} = props;

    //dot cls
    const makeDotCls = ({dotIcon, disabled}: DataItem) => {
        return clsx({
            'paraui-timeline-dot': !dotIcon,
            'paraui-timeline-dot-custom': isValidElement(dotIcon),
            'paraui-timeline-dot--disabled': disabled
        });
    };

    //渲染时间线item
    const renderItems = () => {
        if (!data?.length) return null;
        return data.map((item: DataItem, index: number) => {
            const {dotIcon, content, disabled = false} = item;
            let dotCls = makeDotCls(item);
            //最后一个
            const lastIdx: boolean = index === data.length - 1;
            return (
                <TimelineItem key={index} classes={{alignAlternate: 'paraui-timeline-alternate'}}>
                    <TimelineSeparator>
                        <TimelineDot className={dotCls}>
                            {dotIcon}
                        </TimelineDot>
                        {!lastIdx ? <TimelineConnector className={'paraui-timeline-connector'}/> : null}
                    </TimelineSeparator>
                    <TimelineContent
                        className={clsx('paraui-timeline-content', {
                            'paraui-timeline-content--disabled': disabled,
                            'paraui-timeline-content-dot': !dotIcon
                        })}>
                        {content}
                    </TimelineContent>
                </TimelineItem>
            );
        });
    };

    return (
        <MuiTimeline align={align} className={clsx('paraui-timeline', className)} style={style}>
            {renderItems()}
        </MuiTimeline>
    );
};

export default Timeline;

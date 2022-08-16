/**
 * @author Hanz
 * @date 2022/6/7 上午10:54
 * @description popover
 */
import React, {FC} from 'react';
import Tooltip from '../Tooltip';
import {TooltipProps} from '../Tooltip/interface';
import {$prefixCls, $rcPrefixCls} from '../GlobalContext/constant';
import clsx from 'clsx';
import './index.scss'

export interface PopoverProps extends TooltipProps {
    /** 标题 */
    title?: React.ReactNode;
    /** 内容 */
    content?: React.ReactNode;
}

//popover
export const Popover: FC<PopoverProps> = React.forwardRef<unknown, PopoverProps>((props, ref) => {
        const {title, content, ...restProps} = props;

        //渲染到输出位置
        const getPopupContainer = (triggerNode: HTMLElement) => {
            let container: HTMLElement;
            if (!props.getPopupContainer) {
                container = document.body;
            } else {
                container = props.getPopupContainer(triggerNode) || document.body;
            }
            return container;
        };
        //浮层
        const getOverlay = (prefixCls: string) => {
            if (!title && !content) return null;
            return (
                <>
                    {title && <div className={`${prefixCls}-title`}>{title}</div>}
                    <div className={`${prefixCls}-inner-content`}>{content}</div>
                </>
            );
        };
        const prefixCls = `${$rcPrefixCls}-popover`;

        return (
            <Tooltip
                {...restProps}
                isPopover={true}
                prefixCls={prefixCls}
                overlayClassName={clsx(`${$prefixCls}-popover`, props.overlayClassName)}
                ref={ref}
                title={getOverlay(prefixCls)}
                transitionName={`${$rcPrefixCls}-popover-zoom-big`}
                getPopupContainer={getPopupContainer}
            />
        );
    }
);

Popover.displayName = 'Popover';

Popover.defaultProps = {
    placement: 'bottom',
    trigger: 'click',
    mouseEnterDelay: 0.1,
    mouseLeaveDelay: 0.1,
    arrow: false
};

export default Popover;

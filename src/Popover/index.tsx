/**
 * @author Hanz
 * @date 2022/6/7 上午10:54
 * @description popover
 */
import React, {FC} from 'react';
import Tooltip from '../TooltipRc';
import {TooltipProps} from '../TooltipRc/interface';
import './index.scss'

export interface PopoverProps extends TooltipProps {
    title?: React.ReactNode;
    content?: React.ReactNode;
}

//popover
export const Popover: FC<PopoverProps> = React.forwardRef<unknown, PopoverProps>((props, ref) => {
        const {title, content, ...restProps} = props;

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
        const prefixCls = 'paraui-popover';

        return (
            <Tooltip
                {...restProps}
                prefixCls={prefixCls}
                ref={ref}
                title={getOverlay(prefixCls)}
                transitionName={'paraui-popover-zoom-big'}
            />
        );
    },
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

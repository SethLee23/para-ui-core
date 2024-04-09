/**
 * @author Hanz
 * @date 2022/5/25 下午6:02
 * @description tooltip
 */
import React, { FC } from 'react';
import RcTooltip from 'rc-tooltip';
import { TooltipProps } from './interface';
import getPlacements, { getDisabledCompatibleChildren, mapLegacyPlacement } from './utils';
import clsx from 'clsx';
import { $prefixCls, $rcPrefixCls } from '../GlobalContext/constant';
import Forbid from '@para-ui/icons/Forbid';
import './index.scss';
import { AlignType } from 'rc-trigger/lib/interface';

//tooltip
export const Tooltip: FC<TooltipProps> = React.forwardRef<unknown, TooltipProps>((props, ref) => {
    const [visible, setVisible] = React.useState<boolean>(props.defaultVisible!); //是否显示
    const wrapRef = React.useRef<any>(); //锚点
    const tRef = React.useRef<any>(); //实例
    const [targetOffset, setTargetOffset] = React.useState<number[]>([0, 0]);

    React.useEffect(() => {
        if ('visible' in props || 'open' in props) {
            setVisible(!!(props.visible ?? props.open));
        }
    }, [props.visible ?? props.open]);

    //no title
    const isUntitled = () => {
        const { title } = props;
        return !title && title !== 0;
    };

    //浮层切换时回调
    const onVisibleChange = (vis: boolean) => {
        if (!('visible' in props || 'open' in props)) {
            setVisible(isUntitled() ? false : vis);
        }

        if (!isUntitled()) {
            props.onVisibleChange?.(vis);
        }
    };

    //tooltip 弹出位置
    const getTooltipPlacements = () => {
        const { builtinPlacements, autoAdjustOverflow } = props;
        return builtinPlacements || getPlacements({ autoAdjustOverflow });
    };

    // 动态设置动画点
    const onPopupAlign = (domNode: HTMLElement, align: any) => {
        const placements: any = getTooltipPlacements();
        // 当前返回的位置
        const placement = Object.keys(placements).find(
            (key: string) =>
                placements[key].points[0] === align.points[0] && placements[key].points[1] === align.points[1]
        );
        if (!placement) {
            return;
        }
        // 根据当前坐标设置动画点
        const rect = domNode.getBoundingClientRect();
        const transformOrigin = {
            top: '50%',
            left: '50%'
        };
        if (placement.indexOf('top') >= 0 || placement.indexOf('Bottom') >= 0) {
            transformOrigin.top = `${rect.height - align.offset[1]}px`;
        } else if (placement.indexOf('Top') >= 0 || placement.indexOf('bottom') >= 0) {
            transformOrigin.top = `${-align.offset[1]}px`;
        }
        if (placement.indexOf('left') >= 0 || placement.indexOf('Right') >= 0) {
            transformOrigin.left = `${rect.width - align.offset[0]}px`;
        } else if (placement.indexOf('right') >= 0 || placement.indexOf('Left') >= 0) {
            transformOrigin.left = `${-align.offset[0]}px`;
        }
        domNode.style.transformOrigin = `${transformOrigin.left} ${transformOrigin.top}`;
    };

    //跟随光标
    const handleMouseMove = (e: React.MouseEvent) => {
        if (wrapRef.current) {
            const popupHeight = tRef.current?.popupRef?.current?.getElement()?.offsetHeight || 0;
            const cursorSpace = popupHeight === 0 ? 60 : 30;
            const { x, y, width } = wrapRef.current.getBoundingClientRect();
            const newX = e.clientX - (x + width / 2);
            const newY = e.clientY - y + popupHeight + cursorSpace;
            setTimeout(() => {
                setTargetOffset([-newX, -newY]);
            });
        }
    };

    const {
        prefixCls = `${$rcPrefixCls}-tooltip`,
        getPopupContainer,
        overlayClassName,
        overlayInnerStyle,
        overlayStyle,
        children,
        title,
        placement,
        isPopover,
        followCursor,
        maxWidth,
        disabled,
        ...restProps
    } = props;

    let tempVisible: boolean = visible;
    if (!('visible' in props || 'open' in props) && isUntitled()) {
        //没有title必然不可见
        tempVisible = false;
    }
    //overlayCls
    const overlayCls = clsx(!isPopover && `${$prefixCls}-tooltip`, overlayClassName);
    const mergeOverlayStyle: React.CSSProperties = { ...overlayStyle };
    if (maxWidth) {
        mergeOverlayStyle.maxWidth = maxWidth;
    }
    const align: AlignType = { targetOffset };
    if (props.offset) {
        align.offset = props.offset;
    }
    return (
        <RcTooltip
            {...restProps}
            prefixCls={prefixCls}
            placement={followCursor ? 'top' : mapLegacyPlacement(placement!)}
            overlayClassName={overlayCls}
            getTooltipContainer={getPopupContainer}
            ref={ref || tRef}
            builtinPlacements={getTooltipPlacements()}
            overlay={
                <>
                    {disabled && <Forbid className={'disabled-svg'} />}
                    {title}
                </>
            }
            visible={tempVisible}
            align={align}
            onVisibleChange={onVisibleChange}
            onPopupAlign={onPopupAlign}
            overlayStyle={mergeOverlayStyle}
            overlayInnerStyle={overlayInnerStyle}
            arrowContent={null}
            motion={{
                motionName: `${$rcPrefixCls}-tooltip-zoom-big-fast`,
                motionDeadline: 1000
            }}
        >
            {followCursor ? (
                <div
                    style={{ display: 'inline-block' }}
                    ref={wrapRef}
                    onMouseMove={handleMouseMove}
                >
                    {getDisabledCompatibleChildren(children)}
                </div>
            ) : (
                getDisabledCompatibleChildren(children)
            )}
        </RcTooltip>
    );
});

Tooltip.displayName = 'Tooltip';

Tooltip.defaultProps = {
    placement: 'topLeft',
    mouseEnterDelay: 0.1,
    mouseLeaveDelay: 0.1,
    autoAdjustOverflow: true,
    defaultVisible: false,
    followCursor: false,
    maxWidth: 500
};

export type { TooltipProps };

export default Tooltip;

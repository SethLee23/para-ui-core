/**
 * @author Hanz
 * @date 2022/5/25 下午6:02
 * @description tooltip
 */
import React, {FC} from 'react';
import RcTooltip from 'rc-tooltip';
import {TooltipProps} from './interface';
import getPlacements, {getDisabledCompatibleChildren, mapLegacyPlacement, getAlignOffset} from './utils';
import clsx from "clsx";
import './index.scss';

//tooltip
export const Tooltip: FC<TooltipProps> = React.forwardRef<unknown, TooltipProps>((props, ref) => {
    const [visible, setVisible] = React.useState<boolean>(props.defaultVisible!);

    React.useEffect(() => {
        if ('visible' in props || 'open' in props) {
            setVisible(!!(props.visible ?? props.open));
        }
    }, [props.visible ?? props.open]);

    const isUntitled = () => {
        const {title} = props;
        return !title && title !== 0;
    };

    const onVisibleChange = (vis: boolean) => {
        if (!('visible' in props || 'open' in props)) {
            setVisible(isUntitled() ? false : vis);
        }

        if (!isUntitled()) {
            props.onVisibleChange?.(vis);
        }
    };

    const getTooltipPlacements = () => {
        const {builtinPlacements, arrowPointAtCenter, autoAdjustOverflow} = props;
        return (
            builtinPlacements ||
            getPlacements({
                arrowPointAtCenter,
                autoAdjustOverflow,
            })
        );
    };

    // 动态设置动画点
    const onPopupAlign = (domNode: HTMLElement, align: any) => {
        const placements: any = getTooltipPlacements();
        // 当前返回的位置
        const placement = Object.keys(placements).find((key: string) =>
            placements[key].points[0] === align.points[0] && placements[key].points[1] === align.points[1]);
        if (!placement) {
            return;
        }
        // 根据当前坐标设置动画点
        const rect = domNode.getBoundingClientRect();
        const transformOrigin = {
            top: '50%',
            left: '50%',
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

    const {
        prefixCls = 'paraui-tooltip',
        getTooltipContainer,
        getPopupContainer,
        overlayClassName,
        overlayInnerStyle,
        children,
        title,
        placement,
        ...restProps
    } = props;

    let tempVisible: boolean = visible;
    if (!('visible' in props || 'open' in props) && isUntitled()) {
        tempVisible = false;
    }

    return (
        <RcTooltip
            {...restProps}
            placement={mapLegacyPlacement(placement!)}
            prefixCls={prefixCls}
            overlayClassName={clsx(overlayClassName, !props.arrow && 'paraui-tooltip-hide-arrow')}
            getTooltipContainer={getPopupContainer || getTooltipContainer}
            ref={ref}
            builtinPlacements={getTooltipPlacements()}
            overlay={title}
            visible={tempVisible}
            align={{offset: getAlignOffset(placement!).offset}}
            onVisibleChange={onVisibleChange}
            onPopupAlign={onPopupAlign}
            overlayInnerStyle={overlayInnerStyle}
            arrowContent={props.arrow ? <span className={`${prefixCls}-arrow-content`}/> : null}
            motion={{
                motionName: 'paraui-tooltip-zoom-big-fast',
                motionDeadline: 1000,
            }}
        >
            {getDisabledCompatibleChildren(children)}
        </RcTooltip>
    );
});

Tooltip.displayName = 'Tooltip';

Tooltip.defaultProps = {
    placement: 'top',
    mouseEnterDelay: 0.1,
    mouseLeaveDelay: 0.1,
    arrowPointAtCenter: false,
    autoAdjustOverflow: true,
    arrow: true,
    defaultVisible: false
};

export type {TooltipProps};

export default Tooltip;

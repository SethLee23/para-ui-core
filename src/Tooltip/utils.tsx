import {placements} from 'rc-tooltip/lib/placements';
import {BuildInPlacements} from 'rc-trigger';
import React from "react";
import clsx from "clsx";
import {TooltipPlacement} from './interface';
import {$rcPrefixCls} from '../GlobalContext/constant';

//自动调整位置
const autoAdjustOverflowEnabled = {
    adjustX: 1,
    adjustY: 1,
};
//非自动调整位置
const autoAdjustOverflowDisabled = {
    adjustX: 0,
    adjustY: 0,
};

const targetOffset = [0, 0];

//0:禁用，1:启用
interface AdjustOverflow {
    adjustX?: 0 | 1;
    adjustY?: 0 | 1;
}

//位置配置项
interface PlacementsConfig {
    arrowWidth?: number;
    horizontalArrowShift?: number;
    verticalArrowShift?: number;
    arrowPointAtCenter?: boolean;
    autoAdjustOverflow?: boolean | AdjustOverflow;
}

//获得调整位置选项
function getOverflowOptions(autoAdjustOverflow?: boolean | AdjustOverflow) {
    if (typeof autoAdjustOverflow === 'boolean') {
        return autoAdjustOverflow ? autoAdjustOverflowEnabled : autoAdjustOverflowDisabled;
    }
    return {
        ...autoAdjustOverflowDisabled,
        ...autoAdjustOverflow,
    };
}

//tooltip placement
export default function getPlacements(config: PlacementsConfig) {
    const {
        arrowWidth = 4,
        horizontalArrowShift = 16,
        verticalArrowShift = 8,
        autoAdjustOverflow,
        arrowPointAtCenter,
    } = config;
    const placementMap: BuildInPlacements = {
        left: {
            points: ['cr', 'cl'],
            offset: [-8, 0],
        },
        right: {
            points: ['cl', 'cr'],
            offset: [8, 0],
        },
        top: {
            points: ['bc', 'tc'],
            offset: [0, -8],
        },
        bottom: {
            points: ['tc', 'bc'],
            offset: [0, 8],
        },
        topLeft: {
            points: ['bl', 'tc'],
            offset: [-(horizontalArrowShift + arrowWidth), -8],
        },
        leftTop: {
            points: ['tr', 'cl'],
            offset: [-8, -(verticalArrowShift + arrowWidth)],
        },
        topRight: {
            points: ['br', 'tc'],
            offset: [horizontalArrowShift + arrowWidth, -8],
        },
        rightTop: {
            points: ['tl', 'cr'],
            offset: [8, -(verticalArrowShift + arrowWidth)],
        },
        bottomRight: {
            points: ['tr', 'bc'],
            offset: [horizontalArrowShift + arrowWidth, 8],
        },
        rightBottom: {
            points: ['bl', 'cr'],
            offset: [8, verticalArrowShift + arrowWidth],
        },
        bottomLeft: {
            points: ['tl', 'bc'],
            offset: [-(horizontalArrowShift + arrowWidth), 8],
        },
        leftBottom: {
            points: ['br', 'cl'],
            offset: [-8, verticalArrowShift + arrowWidth],
        },
    };
    Object.keys(placementMap).forEach(key => {
        placementMap[key] = arrowPointAtCenter
            ? {
                ...placementMap[key],
                overflow: getOverflowOptions(autoAdjustOverflow),
                targetOffset,
            }
            : {
                ...placements[key],
                offset: getAlignOffset(key as any).offset,
                overflow: getOverflowOptions(autoAdjustOverflow),
            };

        placementMap[key].ignoreShake = true;
    });
    return placementMap;
}

const splitObject = (obj: any, keys: string[]) => {
    const picked: any = {};
    const omitted: any = {...obj};
    keys.forEach(key => {
        if (obj && key in obj) {
            picked[key] = obj[key];
            delete omitted[key];
        }
    });
    return {picked, omitted};
};

//兼容禁用title
export function getDisabledCompatibleChildren(child: React.ReactNode) {
    let element = React.isValidElement(child) ? child : <span>{child}</span>;
    if (element.type === 'button' && element.props.disabled) {
        const {picked, omitted} = splitObject(element.props.style, [
            'position',
            'left',
            'right',
            'top',
            'bottom',
            'float',
            'display',
            'zIndex',
        ]);
        const spanStyle = {
            display: 'inline-block',
            ...picked,
            cursor: 'not-allowed',
            width: element.props.block ? '100%' : null,
        };
        const buttonStyle = {
            ...omitted,
            pointerEvents: 'none',
        };
        const child = React.cloneElement(element, {
            style: buttonStyle,
            className: null,
        });
        return (
            <span
                style={spanStyle}
                className={clsx(element.props.className, `${$rcPrefixCls}-tooltip-disabled-compatible-wrapper`)}
            >
            {child}
            </span>
        );
    }
    return element;
}

//映射placement
export function mapLegacyPlacement(place: TooltipPlacement) {
    const legacyPlacement: Record<string, string> = {
        'bottom-end': 'bottomRight',
        'bottom-start': 'bottomLeft',
        'left-end': 'leftBottom',
        'left-start': 'leftTop',
        'right-end': 'rightBottom',
        'right-start': 'rightTop',
        'top-end': 'topRight',
        'top-start': 'topLeft',
    };
    return legacyPlacement[place] || place;
}

//浮层偏移量
function getAlignOffset(place: TooltipPlacement) {
    const mPlace = mapLegacyPlacement(place);
    const offsetMap: Record<string, any> = {
        left: {
            offset: [-8, 0]
        },
        right: {
            offset: [8, 0]
        },
        top: {
            offset: [0, -8]
        },
        bottom: {
            offset: [0, 8]
        },
        topLeft: {
            offset: [0, -8],
        },
        leftTop: {
            offset: [-8, 0]
        },
        topRight: {
            offset: [0, -8]
        },
        rightTop: {
            offset: [8, 0]
        },
        bottomRight: {
            offset: [0, 8]
        },
        rightBottom: {
            offset: [8, 0]
        },
        bottomLeft: {
            offset: [0, 8]
        },
        leftBottom: {
            offset: [-8, 0]
        }
    };
    return offsetMap[mPlace];
}

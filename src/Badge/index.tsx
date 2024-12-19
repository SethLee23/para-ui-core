/**
 * @author linhd
 * @date 2023/10/23 14:19
 * @description 消息角标
 */
import React, {FunctionComponent, ReactNode, useRef} from 'react';
import {$prefixCls} from '../GlobalContext/constant';
import clsx from 'clsx';

import './index.scss';

export interface BadgeProps {
    /** 样式class */
    className?: string;
    /** style */
    style?: React.CSSProperties;
    /** 内容 */
    children?: ReactNode;
    /** 标记内容, 不传为圆点类型, null不显示 */
    sign?: ReactNode;
    /** 背景色 */
    backgroundColor?: string;
    /** 文字色 */
    color?: string;
    /** 偏移量 */
    offset?: [number, number];
    /** 定位方向 默认 top-right */
    placement?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
}

interface ConstDataProps {
    offsetPos: {
        [name: string]: {
            offsetX: string;
            offsetY: string;
        }
    }
}

export const Badge: FunctionComponent<BadgeProps> = (props: BadgeProps) => {
    const {
        className,
        style,
        children,
        sign,
        backgroundColor,
        color,
        offset,
        placement = 'top-right'
    } = props;
    const constData = useRef<ConstDataProps>({
        offsetPos: {
            'top-left': {
                offsetX: 'left',
                offsetY: 'top',
            },
            'top-right': {
                offsetX: 'right',
                offsetY: 'top',
            },
            'bottom-left': {
                offsetX: 'left',
                offsetY: 'bottom',
            },
            'bottom-right': {
                offsetX: 'right',
                offsetY: 'bottom',
            }
        }
    })

    // 判断数据类型
    const handleType = (): string => {
        const type = typeof sign;
        if (type === 'undefined') return 'dot';
        if (type === 'number') return 'number';
        if (sign === null) {
            return 'null'
        }
        return 'text';
    };

    const type = handleType();

    // 标记内容
    const handleSign = () => {
        if (type === null) return null;
        const styleSign: any = {backgroundColor, color}
        if (offset) {
            const offsetX = constData.current.offsetPos[placement].offsetX;
            const offsetY = constData.current.offsetPos[placement].offsetY;
            styleSign[offsetX] = -offset[0] + 'px';
            styleSign[offsetY] = offset[1] + 'px';
        }
        return (
            <span
                className={`pos-box ${type}`}
                style={styleSign}
            >
                {type === 'number' && <span>{handleNumber()}</span>}
                {type === 'text' && <span>{sign}</span>}
            </span>
        );
    };

    // 处理number
    const handleNumber = () => {
        if (Number(sign) > 999) return '999+';
        return sign;
    };

    return (
        <span
            className={clsx(`${$prefixCls}-badge ${$prefixCls}-badge-${type} ${$prefixCls}-badge-${placement}`, className)}
            style={style}
        >
            {children}
            {handleSign()}
        </span>
    );
};

export default Badge;

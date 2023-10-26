/**
 * @author linhd
 * @date 2023/10/23 14:19
 * @description 消息角标
 */
import React, {FunctionComponent, ReactNode} from 'react';
import {$prefixCls} from '../GlobalContext/constant';
import clsx from "clsx";

import './index.scss';

export interface BadgeProps {
    /** 样式class */
    className?: string;
    /** style */
    style?: React.CSSProperties;
    /** 内容 */
    children?: ReactNode;
    /** 标记内容, 不传为圆点类型 */
    sign?: ReactNode;
    /** 背景色 */
    backgroundColor?: string;
    /** 文字色 */
    color?: string;
}

export const Badge: FunctionComponent<BadgeProps> = (props: BadgeProps) => {
    const {
        className,
        style,
        children,
        sign,
        backgroundColor,
        color
    } = props;

    // 判断数据类型
    const handleType = (): string => {
        const type = typeof sign;
        if (type === "undefined") return 'dot';
        if (type === "number") return 'number';
        return 'text';
    }

    const type = handleType();

    // 标记内容
    const handleSign = () => {
        return (
            <span className={`pos-box ${type}`} style={{backgroundColor, color}}>
                {type === "number" && <span>{handleNumber()}</span>}
                {type === "text" && <span>{sign}</span>}
            </span>
        )
    }

    // 处理number
    const handleNumber = () => {
        if (Number(sign) > 999) return '999+';
        return sign;
    }

    return (
        <span className={
            clsx(
                `${$prefixCls}-badge`,
                `${$prefixCls}-badge-${type}`,
                className
            )
        } style={style}>
            {children}
            {handleSign()}
        </span>
    )
}

export default Badge;

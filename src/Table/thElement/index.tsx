/**
 * @author linhd
 * @date 2022/4/26 11:00 AM
 * @description 表格th元素
 */
import React, {FunctionComponent} from "react";
import {$prefixCls} from '../../GlobalContext/constant';
import './index.scss';

export interface ThElementProps {
    className?: string;
    style?: React.CSSProperties;
    children?: any;

    [name: string]: any;
}

export const ThElement: FunctionComponent<ThElementProps> = (props: ThElementProps) => {
    const {
        className,
        style,
        children,
        ...otherProps
    } = props;

    const handClass = () => {
        let str: string = $prefixCls + '-th-element';
        if (className) str += ' ' + className;
        return str;
    }

    return (
        <th
            className={handClass()}
            style={style}
            {...otherProps}
        >
            {children}
        </th>
    )
}

export default ThElement;

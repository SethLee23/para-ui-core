/**
 * @author linhd
 * @date 2022/4/26 11:00 AM
 * @description 表格tr元素
 */
import React, {FunctionComponent} from "react";
import {$prefixCls} from '../../GlobalContext/constant';
import './index.scss';

export interface TrElementProps {
    className?: string;
    style?: React.CSSProperties;
    children?: any;

    [name: string]: any;
}

export const TrElement: FunctionComponent<TrElementProps> = (props: TrElementProps) => {
    const {
        className,
        style,
        children,
        ...otherProps
    } = props;

    const handClass = () => {
        let str: string = $prefixCls + '-tr-element';
        if (className) str += ' ' + className;
        return str;
    }

    return (
        <tr
            className={handClass()}
            style={style}
            {...otherProps}
        >
            {children}
        </tr>
    )
}

export default TrElement;

/**
 * @author linhd
 * @date 2022/4/26 11:00 AM
 * @description 表格td元素
 */
import React, {FunctionComponent} from "react";
import {$prefixCls} from '../../GlobalContext/constant';
import './index.scss';

export interface TdElementProps {
    className?: string;
    style?: React.CSSProperties;
    children?: any;

    [name: string]: any;
}

export const TdElement: FunctionComponent<TdElementProps> = (props: TdElementProps) => {
    const {
        className,
        style,
        children,
        ...otherProps
    } = props;

    const handClass = () => {
        let str: string = $prefixCls + '-td-element';
        if (className) str += ' ' + className;
        return str;
    }

    return (
        <td
            className={handClass()}
            style={style}
            {...otherProps}
        >
            {children}
        </td>
    )
}

export default TdElement;

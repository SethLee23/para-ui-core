/**
 * @author linhd
 * @date 2022/4/26 11:00 AM
 * @description 表格body元素
 */
import React, {FunctionComponent} from "react";
import {$prefixCls} from '../../GlobalContext/constant';
import './index.scss';

export interface TableBodyElementProps {
    className?: string;
    style?: React.CSSProperties;
    children?: any;

    [name: string]: any;
}

export const TableBodyElement: FunctionComponent<TableBodyElementProps> = (props: TableBodyElementProps) => {
    const {
        className,
        style,
        children,
        ...otherProps
    } = props;

    const handClass = () => {
        let str: string = $prefixCls + '-table-body-element';
        if (className) str += ' ' + className;
        return str;
    }

    return (
        <tbody
            className={handClass()}
            style={style}
            {...otherProps}
        >
        {children}
        </tbody>
    )
}

export default TableBodyElement;

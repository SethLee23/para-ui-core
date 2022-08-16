/**
 * @author linhd
 * @date 2022/4/26 11:00 AM
 * @description 表格表头元素
 */
import React, {FunctionComponent} from "react";
import {$prefixCls} from '../../GlobalContext/constant';
import './index.scss';

export interface TableHeadElementProps {
    className?: string;
    style?: React.CSSProperties;
    children?: any;

    [name: string]: any;
}

export const TableHeadElement: FunctionComponent<TableHeadElementProps> = (props: TableHeadElementProps) => {
    const {
        className,
        style,
        children,
        ...otherProps
    } = props;

    const handClass = () => {
        let str: string = $prefixCls + '-table-head-element';
        if (className) str += ' ' + className;
        return str;
    }

    return (
        <thead
            className={handClass()}
            style={style}
            {...otherProps}
        >
        {children}
        </thead>
    )
}

export default TableHeadElement;

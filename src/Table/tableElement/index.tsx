/**
 * @author linhd
 * @date 2022/4/26 11:00 AM
 * @description 表格元素
 */
import React, {FunctionComponent} from "react";
import {$prefixCls} from '../../GlobalContext/constant';
import './index.scss';

export interface TableElementProps {
    className?: string;
    style?: React.CSSProperties;
    /** 是否固定表格 */
    sticky?: boolean;
    children?: any;

    [name: string]: any;
}

export const TableElement: FunctionComponent<TableElementProps> = (props: TableElementProps) => {
    const {
        className,
        style,
        sticky,
        children,
        ...otherProps
    } = props;

    const handClass = () => {
        let str: string = $prefixCls + '-table-element';
        if (sticky) str += ` ${$prefixCls}-table-element-sticky`;
        if (className) str += ' ' + className;
        return str;
    }

    return (
        <table
            className={handClass()}
            style={style}
            {...otherProps}
        >
            {children}
        </table>
    )
}

export default TableElement;

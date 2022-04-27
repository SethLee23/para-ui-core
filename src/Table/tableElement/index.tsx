/**
 * @author linhd
 * @date 2022/4/26 11:00 AM
 * @description 表格元素
 */
import React, {FunctionComponent} from "react";
import './index.scss';

export interface TableElementProps {
    className?: string;
    style?: React.CSSProperties;
    /** 是否固定头部 */
    stickyHeader?: boolean;
    children?: any;

    [name: string]: any;
}

export const TableElement: FunctionComponent<TableElementProps> = (props: TableElementProps) => {
    const {
        className,
        style,
        stickyHeader,
        children,
        ...otherProps
    } = props;

    const handClass = () => {
        let str: string = 'paraui-table-element';
        if (stickyHeader) str += ' paraui-table-element-sticky-header';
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

/**
 * @author linhd
 * @date 2022/4/26 11:00 AM
 * @description 表格元素
 */
import React, {FunctionComponent} from 'react';
import './index.scss';

export interface TableElementProps {
    className?: string;
    style?: React.CSSProperties;
    /** 是否具有固定列 */
    fixedColumn?: boolean;
    children?: any;
    cRef?: any;

    [name: string]: any;
}

export const TableElement: FunctionComponent<TableElementProps> = (props: TableElementProps) => {
    const {className, style, fixedColumn, children, cRef, ...otherProps} = props;

    const handClass = () => {
        let str: string = 'table-element';
        if (fixedColumn) str += ' table-element-fixed-column';
        if (className) str += ` ${className}`;
        return str;
    };

    return (
        <table
            className={handClass()}
            style={style}
            ref={cRef}
            {...otherProps}
        >
            {children}
        </table>
    );
};

export default TableElement;

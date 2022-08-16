/**
 * @author linhd
 * @date 2022/4/26 11:00 AM
 * @description 表格容器
 */
import React, {FunctionComponent} from "react";
import {$prefixCls} from '../../GlobalContext/constant';
import './index.scss';

export interface TableContainerProps {
    cRef?: any;
    className?: string;
    style?: React.CSSProperties;
    children?: any;

    [name: string]: any;
}

export const TableContainer: FunctionComponent<TableContainerProps> = (props: TableContainerProps) => {
    const {
        cRef,
        className,
        style,
        children,
        ...otherProps
    } = props;

    const handClass = () => {
        let str: string = $prefixCls + '-table-container';
        if (className) str += ' ' + className;
        return str;
    }

    return (
        <div
            className={handClass()}
            style={style}
            ref={cRef}
            {...otherProps}
        >
            {children}
        </div>
    )
}

export default TableContainer;

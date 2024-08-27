/**
 * @author linhd
 * @date 2022/4/26 11:00 AM
 * @description 表格body元素
 */
import React, {FunctionComponent} from 'react';
import {ReactSortable} from 'react-sortablejs';
import './index.scss';

export interface TableBodyElementProps {
    className?: string;
    style?: React.CSSProperties;
    children?: any;
    list?: any;
    handle?: any;
    drag?: boolean;
    onDrag?: any;
    onChoose?: any;

    [name: string]: any;
}

export const TableBodyElement: FunctionComponent<TableBodyElementProps> = (props: TableBodyElementProps) => {
    const {className, style, children, drag, handle, onDrag, onChoose, list, ...otherProps} = props;

    const handClass = () => {
        let str: string = 'table-body-element';
        if (className) str += ` ${className}`;
        return str;
    };

    if (drag) {
        return (
            <ReactSortable
                {...otherProps}
                className={handClass()}
                style={style}
                list={list as any || []}
                handle={handle}
                animation={300}
                setList={() => {
                }}
                onEnd={onDrag}
                onChoose={onChoose}
                tag={'tbody'}
            >{children}</ReactSortable>
        )
    }

    return (
        <tbody
            className={handClass()}
            style={style}
            {...otherProps}
        >
        {children}
        </tbody>
    );
};

export default TableBodyElement;

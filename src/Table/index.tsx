/**
 * @author linhd
 * @date 2022/5/5 3:13 PM
 * @description 表格
 */
import React, {FunctionComponent} from 'react';
import {TableProps} from './interface';
import ComBox from '../ComBox';
import TableCom from './tableCom';

export const Table: FunctionComponent<TableProps> = (props: TableProps) => {
    return (
        <ComBox
            Com={TableCom}
            comProps={props}
            comName={'Table'}
        />
    )
}

export default Table;

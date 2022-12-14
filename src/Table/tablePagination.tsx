/**
 * @author linhd
 * @date 2021/8/6 11:07
 * @description 表格分页
 */
import React, {FunctionComponent} from 'react';
import Pagination from '../Pagination';
import {TablePaginationProps} from './tablePaginationInterface';

export const TableHead: FunctionComponent<TablePaginationProps> = (props: TablePaginationProps) => {
    const {
        paginationType,
        flippingArrow,
        autoPagination,
        total,
        page,
        rowsPerPage,
        currentRowsPerPage,
        changePage,
        changeRowsPerPage,
    } = props;

    // 改变页面
    const changePageCom = (num: number | undefined) => {
        changePage && changePage(num);
    }

    // 改变每页显示条数
    const changeRowsPerPageCom = (num: number) => {
        changeRowsPerPage && changeRowsPerPage(num);
    }

    return (
        <div
            className={'table-pagination'}
        >
            <Pagination
                type={paginationType}
                autoType={autoPagination}
                flippingArrow={flippingArrow}
                total={total}
                page={page}
                rowsPerPage={rowsPerPage}
                currentRowsPerPage={currentRowsPerPage}
                changePage={changePageCom}
                changeRowsPerPage={changeRowsPerPageCom}
                getPopupContainer={() => document.body}
            />
        </div>
    )
}

export default TableHead;

/**
 * @author linhd
 * @date 2021/8/6 11:07
 * @description 表格分页
 */
import React, { FunctionComponent, useEffect, useState } from 'react';
import Refresh from '@para-ui/icons/Refresh';
import Checkbox from '../Checkbox';
import Button from '../Button';
import Pagination from '../Pagination';
import { TablePaginationProps } from './tablePaginationInterface';
import useFormatMessage from '../GlobalContext/useFormatMessage';
import localeJson from './lang';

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
        refreshInside,
        checkCount,
        onRefresh,
        selectAll,
        selectStatus,
        checkNumber = 0,
        currentPageTotal = 0,
        resizePaginationLine
    } = props;
    const intl = useFormatMessage('Table', localeJson);
    const [indeterminate, setIndeterminate] = useState<boolean>(false); // 半选中
    const [checked, setChecked] = useState<boolean>(false); // 选中

    useEffect(() => {
        // 全选
        if (selectStatus === 'all') {
            setChecked(true);
            setIndeterminate(false);
        }
        // 半选
        if (selectStatus === 'half') {
            setChecked(false);
            setIndeterminate(true);
        }
        // 不选
        if (selectStatus === 'not') {
            setChecked(false);
            setIndeterminate(false);
        }
    }, [selectStatus]);

    /**
     * 全选 / 全不选
     * @param event 操作元素
     * @param bol 选中 / 不选中
     */
    const onSelectAll = (event: React.ChangeEvent<HTMLInputElement>, bol: boolean) => {
        if (selectAll) selectAll(event, bol);
    };

    // 改变页面
    const changePageCom = (num: number | undefined) => {
        changePage && changePage(num);
    };

    // 改变每页显示条数
    const changeRowsPerPageCom = (num: number) => {
        changeRowsPerPage && changeRowsPerPage(num);
    };

    // 刷新
    const clickRefresh = () => {
        onRefresh && onRefresh();
    };

    // 处理分页右侧
    const handlePaginationRight = () => {
        if (!checkCount) return null;
        return (
            <div className={'table-pagination-right'}>
                <Checkbox
                    indeterminate={indeterminate}
                    checked={checked}
                    onChange={onSelectAll}
                />
                <span className={'all-select'}>{intl('selectAll')}</span>
                <span className={'line'}></span>
                <span className={'check-number'}>
                    {checkNumber} / {currentPageTotal}
                </span>
            </div>
        );
    };

    // 处理样式
    const handleClass = () => {
        const str = 'table-pagination';
        return str;
    };

    return (
        <div className={handleClass()}>
            {handlePaginationRight()}
            <Pagination
                className={'table-pagination-com'}
                pageMaxLimit={false}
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
                resizeLine={resizePaginationLine}
            />
            {refreshInside && (
                <Button.IconButton
                    className={'refresh-btn'}
                    variant="outlined"
                    onClick={clickRefresh}
                >
                    <Refresh />
                </Button.IconButton>
            )}
        </div>
    );
};

export default TableHead;

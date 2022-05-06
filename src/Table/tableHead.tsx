/**
 * @author linhd
 * @date 2021/8/6 11:06
 * @description 表格头部
 */
import React, {FunctionComponent, useEffect, useState, useMemo} from 'react';
import TableHeadElement from './tableHeadElement';
import TableRow from './trElement';
import TableCell from './thElement';
import Popover from '../Popover';
import Checkbox from '../Checkbox';
import Button from '../Button';
import AutoTips from '../AutoTips';
import {TableHeadProps} from './tableHeadInterface';
import {HeadDataProps} from './interface';
import {DeepClone} from '@paraview/lib';
import Screen from '@para-ui/icons/ScreenF';
import SolidArrowUp from '@para-ui/icons/UpTriangleF';
import SolidArrowDown from '@para-ui/icons/DownTriangleF';
import Panel from '@para-ui/icons/Panel';
import localeJson from './lang';
import useFormatMessage from "../GlobalContext/useFormatMessage";

export const TableHead: FunctionComponent<TableHeadProps> = (props: TableHeadProps) => {
    const {
        headData = [],
        sortTable,
        filter,
        expandable,
        check,
        radio,
        onRequestSort,
        orderFieldArr = [],
        orderTypeArr = [],
        selectAll,
        selectStatus,
        align,
        showList = [],
        changeShowList,
        selectFilter,
        changeFilter,
        operate,
        showColumns,
        hideShowColumns,
        outsideShowColumns,
        fixedTable,
        posFixed,
        beyondText
    } = props;
    const [indeterminate, setIndeterminate] = useState<boolean>(false); // 半选中
    const [checked, setChecked] = useState<boolean>(false); // 选中
    const [anchorElColums, setAnchorElColums] = useState<HTMLTableCellElement | HTMLButtonElement | null>(null); // 显示列定位元素
    const [anchorElFilter, setAnchorElFilter] = useState<HTMLSpanElement | null>(null); // 过滤定位元素
    const [headDataJson, setHeadDataJson] = useState<any>({}); // 显示列json
    const [filterHead, setFilterHead] = useState<any>({}); // 过滤项当前表头数据
    const [selectFilterCom, setSelectFilterCom] = useState<any>({}); // 过滤项当前选中值

    const intl = useFormatMessage('Table', localeJson);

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
    }, [selectStatus])

    useEffect(() => {
        if (headData) {
            const json: any = [];
            for (let i = 0, l = headData.length; i < l; i++) {
                const item: any = headData[i];
                json[item.name] = item;
            }
            setHeadDataJson(json);
        }
    }, [headData])

    useEffect(() => {
        if (selectFilter)
            setSelectFilterCom(DeepClone(selectFilter));
    }, [selectFilter])

    useEffect(() => {
        if (showColumns === 'outside' && outsideShowColumns !== undefined) setAnchorElColums(outsideShowColumns);
    }, [outsideShowColumns])

    /**
     * 表格排序
     * @param name 排序列
     * @param event 当前排序元素
     */
    const createSortHandler = (name: any, item: any) => (event: React.MouseEvent<unknown>) => {
        // 不存在排序,不触发事件
        if (!(sortTable && item.name && (item.sort !== false))) return;
        if (onRequestSort) onRequestSort(event, name);
    };

    /**
     * 全选 / 全不选
     * @param event 操作元素
     * @param bol 选中 / 不选中
     */
    const onSelectAll = (event: React.ChangeEvent<HTMLInputElement>, bol: boolean) => {
        if (selectAll) selectAll(event, bol);
    }

    /**
     * 点击显示选择列
     * @param event 点击元素
     */
    const clickShowColums = (event: React.MouseEvent<HTMLTableCellElement>) => {
        setAnchorElColums(event.currentTarget);
    }

    // 点击隐藏选择列
    const clickHideColums = () => {
        if (showColumns === 'outside') {
            hideShowColumns && hideShowColumns();
            return;
        }
        setAnchorElColums(null);
    }

    /**
     * 点击显示列 列表
     * @param item 详细
     */
    const clickColumsList = (item: any) => () => {
        const name: string = item.name;
        const itemHead: any = headDataJson[name];
        if (itemHead) {
            // 取消勾选
            delete headDataJson[name];
            const arr: any = Object.keys(headDataJson);
            const arr1: any = [];
            for (let i = 0, l = arr.length; i < l; i++) {
                const name: any = arr[i];
                arr1.push(headDataJson[name]);
            }
            changeShowList && changeShowList(arr1, false, item);
        } else {
            headData.push(item);
            changeShowList && changeShowList(headData, false, item);
        }
    }

    // 重置显示列
    const resetShowList = () => {
        changeShowList && changeShowList(headData, true);
    }

    /**
     * 点击显示过滤
     * @param headCell 当前列信息
     * @param event 元素
     */
    const clickShowFilter = (headCell: HeadDataProps) => (event: React.MouseEvent<HTMLSpanElement>) => {
        setFilterHead(headCell)
        setAnchorElFilter(event.currentTarget);
        setSelectFilterCom({...selectFilter});
    }

    // 点击隐藏过滤
    const clickHideFilter = () => {
        setFilterHead({});
        setAnchorElFilter(null);
        setSelectFilterCom({...selectFilter});
    }

    // 点击过滤
    const clickFilter = (item: any) => () => {
        const name: string = filterHead.name;
        let filterValue: any[] = DeepClone(selectFilterCom[name] || []);
        const index: number = filterValue.indexOf(item.value);
        if (index !== -1) {
            // 勾选 -> 不勾选
            filterValue.splice(index, 1);
        } else {
            // 不勾选 -> 勾选
            filterValue.push(item.value);
        }
        const filterRadio = filterHead.filterRadio;
        if (filterRadio) {
            // 过滤单个
            const num: number = filterValue.indexOf(item.value);
            if (num !== -1) {
                filterValue = [filterValue[num]]
            }
        }
        selectFilterCom[name] = filterValue;
        setSelectFilterCom({...selectFilterCom});
    }

    /**
     * 重置 / 确定过滤
     * @param type {'reset' | 'confirm'}  重置 / 确定过滤
     */
    const filterFunc = (type: 'reset' | 'confirm') => () => {
        if (type === 'confirm') {
            // 确定
            changeFilter && changeFilter({...selectFilterCom});
            setAnchorElFilter(null);
            setFilterHead({});
        } else {
            // 重置
            const json: any = DeepClone(selectFilterCom);
            delete json[filterHead.name];
            setSelectFilterCom(json);
        }
    }

    /**
     * 处理TableCell
     * @param item 当前列信息
     */
    const handCellClass = (item: any): string => {
        let str: string = 'table-header-box';
        // 排序
        if (sortTable && item.name && (item.sort !== false)) {
            str += ' table-header-box-sort';
            const index: number = orderFieldArr.indexOf(item.name);
            if (index !== -1) {
                // 升序
                if (orderTypeArr[index] === 'asc') {
                    str += ' table-header-box-sort-asc';
                }
                // 降序
                if (orderTypeArr[index] === 'desc') {
                    str += ' table-header-box-sort-desc';
                }
            }
        }
        // 过滤
        if (filter && item.name && item.filter) {
            str += ' table-header-box-filter';
        }
        return str;
    }

    // 复选框memo
    const TableCheckMemo = useMemo(() => {
        if (check) {
            const handCls = (): string => {
                let str: string = 'table-checkbox table-head-btn paraui-table-fixed-dom-left';
                // 左边没有定位,且没有单选,没有嵌套表格
                if (!posFixed?.leftBol && !radio && !expandable) {
                    str += ' paraui-table-fixed-dom-left-last';
                }
                return str;
            }

            return (
                <TableCell
                    align="center"
                    className={handCls()}
                >
                    <Checkbox
                        indeterminate={indeterminate}
                        checked={checked}
                        onChange={onSelectAll} />
                </TableCell>
            )
        }
    }, [check, indeterminate, checked, selectAll, posFixed, radio, expandable])

    // 单选框memo
    const TableRadioMemo = useMemo(() => {
        if (radio) {
            const handCls = (): string => {
                let str: string = 'table-radio table-head-btn paraui-table-fixed-dom-left';
                // 左边没有定位,没有嵌套表格
                if (!posFixed?.leftBol && !expandable) {
                    str += ' paraui-table-fixed-dom-left-last';
                }
                return str;
            }

            return (
                <TableCell align="center" className={handCls()}></TableCell>
            )
        }
    }, [radio, posFixed, expandable])

    // 嵌套表格memo
    const TableExpandableMemo = useMemo(() => {
        if (expandable) {
            const handCls = (): string => {
                let str: string = 'table-expandable table-head-btn paraui-table-fixed-dom-left';
                // 左边没有定位,没有嵌套表格
                if (!posFixed?.leftBol) {
                    str += ' paraui-table-fixed-dom-left-last';
                }
                return str;
            }
            return (
                <TableCell align="center"
                    className={handCls()}></TableCell>
            )
        }
    }, [expandable, posFixed])

    // 内容列memo
    const TableContentMemo = useMemo(() => {
        // 处理过滤的class
        const handFilterClass = (item: HeadDataProps) => {
            let str: string = 'table-header-filter';
            if (filterHead.name === item.name) str += ' table-header-filter-show';
            if (item.name && selectFilterCom[item.name] && selectFilterCom[item.name].length > 0) str += ' table-header-filter-select';
            return str;
        }
        const handCls = (item: HeadDataProps): string => {
            let str: string = '';
            if (item.fixed) {
                str = 'paraui-table-fixed-dom-' + item.fixed;
                // 固定左边,判断是否是最后一个
                if (item.fixed === 'left' && item.paraui_fixed_left_last) {
                    str += ' paraui-table-fixed-dom-left-last';
                }
                // 固定右边,判断是否是第一个
                if (item.fixed === 'right' && item.paraui_fixed_right_first) {
                    str += ' paraui-table-fixed-dom-right-first';
                }
            }
            return str;
        }
        const handStyle = (item: HeadDataProps) => {
            let json: any = {
                width: item.width
            };
            if (item.fixed && item.width) {
                if (item.fixed === 'left') {
                    json.left = item.paraui_left_width + 'px';
                }
                if (item.fixed === 'right') {
                    json.right = item.paraui_right_width + 'px';
                }
            }
            return {...json, ...item.style};
        }
        return (
            headData.map((headCell: HeadDataProps, index: number) => (
                <TableCell
                    className={handCls(headCell)}
                    key={headCell.name || index}
                    align={headCell.align || align}
                    style={handStyle(headCell)}>
                    <div className={handCellClass(headCell)}>
                        <div className="table-header-title" onClick={createSortHandler(headCell.name, headCell)}>
                            <span className="table-header-title-label">
                                <AutoTips
                                    beyondText={headCell.beyondText === undefined ? beyondText : headCell.beyondText}
                                >{headCell.label}</AutoTips>
                            </span>
                            {
                                sortTable && headCell.name && (headCell.sort !== false) && (
                                    <span className="table-sort-svg">
                                            <SolidArrowUp className="up-svg" />
                                            <SolidArrowDown className="down-svg" />
                                        </span>
                                )
                            }
                        </div>
                        {/* 过滤 */}
                        {
                            filter && headCell.name && headCell.filter && (
                                <span
                                    className={handFilterClass(headCell)}
                                    onClick={clickShowFilter(headCell)}
                                >
                                    <Screen />
                                </span>
                            )
                        }
                    </div>
                </TableCell>
            ))
        )
    }, [headData, sortTable, filter, orderFieldArr, orderTypeArr, align, filterHead, selectFilterCom, beyondText])

    // 操作栏memo
    const TableOperateMemo = useMemo(() => {
        if (operate) {
            const handCls = (): string => {
                let str: string = 'table-operate paraui-table-fixed-dom-right';
                if (operate.operateBtnRender) str += ' table-operate-small';
                if (!posFixed?.rightBol) {
                    str += ' paraui-table-fixed-dom-right-first';
                }
                return str;
            }
            const handStyle = () => {
                let json: any = {
                    width: operate.width,
                    right: showColumns === "inside" ? '56px' : '0px'
                };
                return {...json, ...operate.style};
            }

            return (
                <TableCell
                    align={operate.align || align}
                    style={handStyle()}
                    className={handCls()}
                >
                    <div className="table-header-box">
                        <div className="table-header-title">
                            <span className="table-header-title-label">
                                <AutoTips
                                    beyondText={operate.beyondText === undefined ? beyondText : operate.beyondText}
                                >{operate.label}</AutoTips>
                            </span>
                        </div>
                    </div>
                </TableCell>
            )
        }
    }, [operate, align, posFixed, showColumns, posFixed, beyondText])

    // 显示列memo
    const TableShowList = useMemo(() => {
        const handCls = (): string => {
            let str: string = 'show-colums paraui-table-fixed-dom-right';
            if (!operate && !posFixed?.rightBol) {
                str += ' paraui-table-fixed-dom-right-first';
            }
            return str;
        }
        return (
            showColumns === 'inside' && <TableCell
                align="center"
                className={handCls()}
                onClick={clickShowColums}
            >
                <Panel />
            </TableCell>
        )
    }, [showColumns, posFixed, operate])

    // 显示列弹窗
    const ShowListPopover = useMemo(() => {
        return (
            showColumns && <Popover
                open={Boolean(anchorElColums)}
                anchorEl={anchorElColums}
                onClose={clickHideColums}
                anchorOrigin={{
                    vertical: 'bottom',
                    horizontal: 'right',
                }}
                transformOrigin={{
                    vertical: 'top',
                    horizontal: 'right',
                }}
                className={'paraui-table-show-colums-popover paraui-scrollbar-small'}
            >
                <div className="show-colums-select">
                    <div className="show-colums-select-box">
                        {
                            showList.map((item: any, index: number) => {
                                const checked: boolean = Boolean(headDataJson[item.name]);
                                return (
                                    <div
                                        key={index}
                                        onClick={clickColumsList(item)}
                                        className={checked ? 'show-colums-select-item  show-colums-select-item-select' : 'show-colums-select-item'}
                                    >
                                        <Checkbox
                                            checked={checked}
                                        />
                                        <span>
                                            <AutoTips>{item.label}</AutoTips>
                                        </span>
                                    </div>
                                )
                            })
                        }
                    </div>
                    <div className="show-colums-select-footer">
                        {/* 恢复默认 */}
                        <Button
                            variant="outlined"
                            onClick={resetShowList}
                        >{intl({id: 'restoreDefault'})}</Button>
                    </div>
                </div>
            </Popover>
        )
    }, [anchorElColums, showList, headDataJson, showColumns])

    // 过滤弹窗
    const FilterPopover = useMemo(() => {
        return (
            filter && <Popover
                open={Boolean(anchorElFilter)}
                anchorEl={anchorElFilter}
                onClose={clickHideFilter}
                anchorOrigin={{
                    vertical: 'bottom',
                    horizontal: 'right',
                }}
                transformOrigin={{
                    vertical: 'top',
                    horizontal: 'right',
                }}
                className={'paraui-filter-popover paraui-scrollbar-small'}
            >
                <div className="filter-select">
                    <div className="filter-select-box">
                        {
                            (() => {
                                const arr: any[] = filterHead.enums || [];
                                const name: string = filterHead.name;
                                const filterValue: any[] = selectFilterCom[name] || [];
                                return arr.map((item: any, index: number) => {
                                    const checked: boolean = filterValue.indexOf(item.value) !== -1;
                                    return (
                                        <div
                                            key={index}
                                            onClick={clickFilter(item)}
                                            className={checked ? 'filter-select-item filter-select-item-select' : 'filter-select-item'}
                                        >
                                            <Checkbox
                                                checked={checked}
                                            />
                                            <span>
                                                <AutoTips>{item.displayName}</AutoTips>
                                            </span>
                                        </div>
                                    )
                                })
                            })()
                        }
                    </div>
                    <div className="filter-select-footer">
                        {/* 清空 */}
                        <Button onClick={filterFunc('reset')}
                            variant="outlined">{intl({id: 'empty'})}</Button>
                        {/* 确定 */}
                        <Button onClick={filterFunc('confirm')}
                            variant="outlined">{intl({id: 'determine'})}</Button>
                    </div>
                </div>
            </Popover>
        )
    }, [anchorElFilter, selectFilter, filterHead, selectFilterCom, filter])

    // 处理class
    const handClass = (): string => {
        let str: string = 'table-head';
        if (showColumns === 'inside') str += ' table-head-inside';
        if (showColumns === 'outside') str += ' table-head-outside';
        if (!fixedTable) str += ' table-head-scroll';
        // 没有 复选框,单选框,展开 按钮
        if (!check && !radio && !expandable) str += ' table-head-no-btn';
        return str;
    }

    return (
        <TableHeadElement
            className={handClass()}
        >
            <TableRow>
                {/* 复选框 */}
                {TableCheckMemo}
                {/* 单选 */}
                {TableRadioMemo}
                {/* 嵌套表格 */}
                {TableExpandableMemo}
                {/* 内容列 */}
                {TableContentMemo}
                {/* 操作栏 */}
                {TableOperateMemo}
                {/* 显示列 */}
                {TableShowList}
                {/* 显示列弹窗 */}
                {ShowListPopover}
                {/* 过滤弹框 */}
                {FilterPopover}
            </TableRow>
        </TableHeadElement>
    )
}

export default TableHead;

/**
 * @author linhd
 * @date 2021/8/6 11:06
 * @description 表格头部
 */
import React, {FunctionComponent, useEffect, useState, useMemo} from 'react';
import TableHeadElement from './tableHeadElement';
import TableRow from './trElement';
import TableCell, {DragResultProps} from './thElement';
import Popover from '../Popover';
import Checkbox from '../Checkbox';
import Button from '../Button';
import AutoTips from '../AutoTips';
import {TableHeadProps} from './tableHeadInterface';
import {FilterEnumsProps, HeadDataProps} from './interface';
import {DeepClone} from '@paraview/lib';
import Screen from '@para-ui/icons/ScreenF';
import SolidArrowUp from '@para-ui/icons/UpTriangleF';
import SolidArrowDown from '@para-ui/icons/DownTriangleF';
import Panel from '@para-ui/icons/Panel';
import localeJson from './lang';
import useFormatMessage from '../GlobalContext/useFormatMessage';
import {$prefixCls} from '../GlobalContext/constant';
import Empty from '../Empty';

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
        fixedTable,
        fixedColumn,
        posFixed,
        beyondText,
        lineWidth,
        dragColumn,
        dragRow,
        changeColumnWidth,
        headDataConfig,
        getPopupContainer,
        tipMaxWidth
    } = props;
    const [indeterminate, setIndeterminate] = useState<boolean>(false); // 半选中
    const [checked, setChecked] = useState<boolean>(false); // 选中
    const [anchorElColums, setAnchorElColums] = useState<HTMLTableCellElement | null>(null); // 显示列定位元素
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
    }, [selectStatus]);

    useEffect(() => {
        if (headData) {
            const json: any = [];
            for (let i = 0, l = headData.length; i < l; i++) {
                const item: any = headData[i];
                json[item.name] = item;
            }
            setHeadDataJson(json);
        }
    }, [headData]);

    useEffect(() => {
        if (selectFilter) setSelectFilterCom(DeepClone(selectFilter));
    }, [selectFilter]);

    /**
     * 表格排序
     * @param name 排序列
     * @param event 当前排序元素
     */
    const createSortHandler = (name: any, item: any) => (event: React.MouseEvent<unknown>) => {
        // 不存在排序,不触发事件
        if (!(sortTable && item.name && item.sort !== false)) return;
        if (onRequestSort) onRequestSort(event, name);
    };

    /**
     * 全选 / 全不选
     * @param event 操作元素
     * @param bol 选中 / 不选中
     */
    const onSelectAll = (event: React.ChangeEvent<HTMLInputElement>, bol: boolean) => {
        if (selectAll) selectAll(event, bol);
    };

    /**
     * 点击显示选择列
     * @param event 点击元素
     */
    const clickShowColums = (event: React.MouseEvent<HTMLTableCellElement>) => {
        setAnchorElColums(event.currentTarget);
    };

    // 点击隐藏选择列
    const clickHideColums = (bol: boolean) => {
        if (bol) return;
        setAnchorElColums(null);
    };

    /**
     * 点击显示列 列表
     * @param item 详细
     */
    const clickColumsList = (item: HeadDataProps) => () => {
        if (item.disabledSelection) return;
        const name: string = item.name!;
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
    };

    // 重置显示列
    const resetShowList = () => {
        changeShowList && changeShowList(headData, true);
    };

    /**
     * 点击显示过滤
     * @param headCell 当前列信息
     * @param event 元素
     */
    const clickShowFilter = (headCell: HeadDataProps) => (event: React.MouseEvent<HTMLSpanElement>) => {
        setFilterHead(headCell);
        setSelectFilterCom({...selectFilter});
    };

    // 点击隐藏过滤
    const clickHideFilter = (bol: boolean) => {
        if (bol) return;
        setFilterHead({});
        setSelectFilterCom({...selectFilter});
    };

    // 点击过滤
    const clickFilter = (item: FilterEnumsProps) => () => {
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
                filterValue = [filterValue[num]];
            }
        }
        selectFilterCom[name] = filterValue;
        setSelectFilterCom({...selectFilterCom});
    };

    /**
     * 重置 / 确定过滤
     * @param type {'reset' | 'confirm'}  重置 / 确定过滤
     */
    const filterFunc = (type: 'reset' | 'confirm') => () => {
        if (type === 'confirm') {
            // 确定
            changeFilter && changeFilter({...selectFilterCom});
            setFilterHead({});
        } else {
            // 重置
            const json: any = DeepClone(selectFilterCom);
            delete json[filterHead.name];
            setSelectFilterCom(json);
            changeFilter && changeFilter({...json});
            setFilterHead({});
        }
    };

    /**
     * 自定义过滤确定
     * @param val {[name: string]: any[]}
     * */
    const filterCustomConfirm = (val: { [name: string]: any[] } = {}) => {
        changeFilter && changeFilter({...val});
        setFilterHead({});
    };

    /**
     * 处理TableCell
     * @param item 当前列信息
     */
    const handCellClass = (item: any): string => {
        let str: string = 'table-header-box';
        // 排序
        if (sortTable && item.name && item.sort !== false) {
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
    };

    // 复选框memo
    const TableCheckMemo = useMemo(() => {
        if (check) {
            const handCls = (): string => {
                let str: string = 'table-checkbox table-head-btn';
                if (fixedColumn) {
                    str += ' table-fixed-dom-left';
                    // 左边没有定位,且没有单选,没有嵌套表格
                    if (!posFixed?.leftBol && !radio && !expandable) {
                        str += ' table-fixed-dom-left-last';
                    }
                }
                return str;
            };

            return (
                <TableCell
                    align="center"
                    className={handCls()}
                    draggable={false}
                >
                    <div className="table-header-box">
                        <Checkbox
                            indeterminate={indeterminate}
                            checked={checked}
                            onChange={onSelectAll}
                        />
                    </div>
                </TableCell>
            );
        }
    }, [check, indeterminate, checked, selectAll, posFixed, radio, expandable, fixedColumn]);

    // 单选框memo
    const TableRadioMemo = useMemo(() => {
        if (radio) {
            const handCls = (): string => {
                let str: string = 'table-radio table-head-btn';
                if (fixedColumn) {
                    str += ' table-fixed-dom-left';
                    // 左边没有定位,没有嵌套表格
                    if (!posFixed?.leftBol && !expandable) {
                        str += ' table-fixed-dom-left-last';
                    }
                }
                return str;
            };

            return (
                <TableCell
                    align="center"
                    className={handCls()}
                    draggable={false}
                >
                    <div className="table-header-box"></div>
                </TableCell>
            );
        }
    }, [radio, posFixed, expandable, fixedColumn]);

    // 嵌套表格memo
    const TableExpandableMemo = useMemo(() => {
        if (expandable) {
            const handCls = (): string => {
                let str: string = 'table-expandable table-head-btn';
                if (fixedColumn) {
                    str += ' table-fixed-dom-left';
                    // 左边没有定位,没有嵌套表格
                    if (!posFixed?.leftBol) {
                        str += ' table-fixed-dom-left-last';
                    }
                }
                return str;
            };
            return (
                <TableCell
                    align="center"
                    className={handCls()}
                    draggable={false}
                >
                    <div className="table-header-box"></div>
                </TableCell>
            );
        }
    }, [expandable, posFixed, fixedColumn]);

    // 过滤弹窗内容
    const filterPopoverContent = () => {
        const name: string = filterHead.name;
        if (!name) return;
        const filterValue: any[] = selectFilterCom[name] || [];
        if (filterHead.filterRender) {
            // 自定义渲染过滤
            return filterHead.filterRender({
                filterValue,
                selectFilter: selectFilterCom,
                filterHead,
                setFilter: filterCustomConfirm
            });
        }
        const arr: FilterEnumsProps[] = filterHead.enums || [];
        let str: string = 'filter-select';
        if (arr.length === 0) str += ' filter-select-none';
        return (
            <div className={str}>
                {arr.length === 0 ? (
                    <Empty
                        size={'small'}
                        imageStyle={{width: '80px', height: '80px'}}
                    />
                ) : (
                    <>
                        <div className="filter-select-box">
                            {arr.map((item: any, index: number) => {
                                const checked: boolean = filterValue.indexOf(item.value) !== -1;
                                return (
                                    <div
                                        key={index}
                                        onClick={clickFilter(item)}
                                        className={
                                            checked
                                                ? 'filter-select-item filter-select-item-select'
                                                : 'filter-select-item'
                                        }
                                    >
                                        <Checkbox checked={checked} />
                                        <span>
                                            <AutoTips tipMaxWidth={tipMaxWidth}>{item.displayName}</AutoTips>
                                        </span>
                                    </div>
                                );
                            })}
                        </div>
                        <div className="filter-select-footer">
                            {/* 清空 */}
                            <Button
                                onClick={filterFunc('reset')}
                                variant="text"
                            >
                                {intl({id: 'empty'})}
                            </Button>
                            {/* 确定 */}
                            <Button
                                onClick={filterFunc('confirm')}
                                variant="text"
                            >
                                {intl({id: 'determine'})}
                            </Button>
                        </div>
                    </>
                )}
            </div>
        );
    };

    // 表格列拖拽放下
    const onDragDown = (headCell: HeadDataProps) => (result: DragResultProps) => {
        changeColumnWidth && changeColumnWidth(headCell, result);
    };

    // 获取宽度
    const getWidth = (item: HeadDataProps): string => {
        let w: string = (item.width as string) || '';
        const name = item.name || '';
        const wDrag = headDataConfig[name] && headDataConfig[name].width;
        if (wDrag) w = `${wDrag}px`;
        return w;
    };

    // 内容列memo
    const TableContentMemo = useMemo(() => {
        // 处理过滤的class
        const handFilterClass = (item: HeadDataProps) => {
            let str: string = 'table-header-filter';
            if (filterHead.name === item.name) str += ' table-header-filter-show';
            if (item.name && selectFilterCom[item.name] && selectFilterCom[item.name].length > 0)
                str += ' table-header-filter-select';
            return str;
        };
        const handCls = (item: HeadDataProps): string => {
            let str: string = '';
            if (item.className) str += item.className;
            if (fixedColumn && item.fixed) {
                str += ` table-fixed-dom-${item.fixed}`;
                // 固定左边,判断是否是最后一个
                if (item.fixed === 'left' && item.paraui_fixed_left_last) {
                    str += ' table-fixed-dom-left-last';
                }
                // 固定右边,判断是否是第一个
                if (item.fixed === 'right' && item.paraui_fixed_right_first) {
                    str += ' table-fixed-dom-right-first';
                }
            }
            return str;
        };
        const handStyle = (item: HeadDataProps) => {
            const json: React.CSSProperties = {
                width: getWidth(item)
            };
            if (fixedColumn && item.fixed && item.width) {
                if (item.fixed === 'left') {
                    json.left = `${item.paraui_left_width}px`;
                }
                if (item.fixed === 'right') {
                    json.right = `${item.paraui_right_width}px`;
                }
            }
            return {...json, ...item.style};
        };
        // 处理拖拽
        const handDrag = (item: HeadDataProps) => {
            if (item.name === 'table-serial-number') return false; // 序号不拖拽
            if (dragColumn && item.drag !== false) return true;
            return false;
        };
        return headData.map((headCell: HeadDataProps, index: number) => {
            let str: string = `${$prefixCls}-filter-popover ${$prefixCls}-scrollbar-small`;
            if (!headCell.filterRender) str += ` ${$prefixCls}-filter-popover-default`;
            return (
                <TableCell
                    className={handCls(headCell)}
                    key={headCell.name || index}
                    align={headCell.align || align}
                    style={handStyle(headCell)}
                    draggable={handDrag(headCell)}
                    headCell={headCell}
                    onDragDown={onDragDown(headCell)}
                    lineWidth={lineWidth}
                >
                    <Popover
                        //key={headCell.name}
                        placement="bottom-start"
                        visible={headCell.name !== undefined && filterHead.name === headCell.name}
                        content={headCell.name !== undefined && filterHead.name === headCell.name && filterPopoverContent()}
                        onVisibleChange={clickHideFilter}
                        overlayClassName={str}
                        getPopupContainer={getPopupContainer ? getPopupContainer : () => document.body}
                        maxWidth={headCell.filterMaxWidth}
                    >
                        <div className={handCellClass(headCell)}>
                            <div className="table-header-title">
                                <span className="table-header-title-label">
                                    <AutoTips
                                        beyondText={
                                            headCell.beyondText === undefined ? beyondText : headCell.beyondText
                                        }
                                        tipMaxWidth={
                                            headCell.tipMaxWidth !== undefined ? headCell.tipMaxWidth : tipMaxWidth
                                        }
                                    >
                                        {headCell.label}
                                    </AutoTips>
                                </span>
                            </div>
                            {/* 过滤 */}
                            {filter && headCell.name && headCell.filter && (
                                <div
                                    className={handFilterClass(headCell)}
                                    onClick={clickShowFilter(headCell)}
                                >
                                    <span>
                                        <Screen />
                                    </span>
                                </div>
                            )}
                            {/* 排序 */}
                            {sortTable && headCell.name && headCell.sort !== false && (
                                <div className="table-sort-svg">
                                    <span onClick={createSortHandler(headCell.name, headCell)}>
                                        <SolidArrowUp className="up-svg" />
                                        <SolidArrowDown className="down-svg" />
                                    </span>
                                </div>
                            )}
                        </div>
                    </Popover>
                </TableCell>
            );
        });
    }, [
        headData,
        sortTable,
        filter,
        orderFieldArr,
        orderTypeArr,
        align,
        filterHead,
        selectFilterCom,
        beyondText,
        selectFilter,
        fixedColumn,
        lineWidth,
        dragColumn,
        changeColumnWidth,
        headDataConfig,
        getPopupContainer,
        tipMaxWidth
    ]);

    // 操作栏memo
    const TableOperateMemo = useMemo(() => {
        if (operate) {
            const handCls = (): string => {
                let str: string = 'table-operate';
                if (operate.operateBtnRender) str += ' table-operate-small';
                if (showColumns === false) str += ' table-operate-not-columns';
                if (dragRow) str += ' table-operate-drag-row'
                if (fixedColumn) {
                    str += ' table-fixed-dom-right';
                    // 存在显示列,且没有右侧固定列
                    if (!posFixed?.rightBol) {
                        str += ' table-fixed-dom-right-first';
                    }
                }
                return str;
            };
            const handStyle = () => {
                const json: any = {
                    width: operate.width
                };
                if (fixedColumn) {
                    json.right = showColumns === 'inside' ? '53px' : '0px';
                }
                return {...json, ...operate.style};
            };
            return (
                <TableCell
                    align={operate.align || align}
                    style={handStyle()}
                    className={handCls()}
                    draggable={false}
                >
                    <div className="table-header-box">
                        <div className="table-header-title">
                            <span className="table-header-title-label">
                                <AutoTips
                                    beyondText={operate.beyondText === undefined ? beyondText : operate.beyondText}
                                    tipMaxWidth={tipMaxWidth}
                                >
                                    {operate.label}
                                </AutoTips>
                            </span>
                        </div>
                    </div>
                </TableCell>
            );
        }
    }, [operate, align, posFixed, showColumns, posFixed, beyondText, fixedColumn, tipMaxWidth, dragRow]);

    // 显示列弹窗内容
    const showListContent = () => {
        return (
            <div className="show-colums-select">
                <div className="show-colums-select-box">
                    {showList.map((item: HeadDataProps, index: number) => {
                        const checked: boolean = Boolean(headDataJson[item.name!]);
                        let str: string = 'show-colums-select-item';
                        if (checked) str += ' show-colums-select-item-select';
                        if (item.disabledSelection) str += ' show-colums-select-item-disabled';
                        return (
                            <div
                                key={index}
                                onClick={clickColumsList(item)}
                                className={str}
                            >
                                <Checkbox
                                    checked={checked}
                                    disabled={item.disabledSelection}
                                />
                                <span>
                                    <AutoTips tipMaxWidth={tipMaxWidth}>{item.label}</AutoTips>
                                </span>
                            </div>
                        );
                    })}
                </div>
                <div className="show-colums-select-footer">
                    {/* 恢复默认 */}
                    <Button
                        variant="text"
                        onClick={resetShowList}
                    >
                        {intl({id: 'restoreDefault'})}
                    </Button>
                </div>
            </div>
        );
    };

    // 显示列memo
    const TableShowList = useMemo(() => {
        const handCls = (): string => {
            let str: string = 'show-colums table-fixed-dom-right';
            // 没有固定列参数 或者 没有操作栏且没有右侧固定列
            if (!fixedColumn || (!operate && !posFixed?.rightBol)) {
                str += ' table-fixed-dom-right-first';
            }
            return str;
        };
        return (
            showColumns === 'inside' && (
                <Popover
                    placement="bottom-end"
                    visible={Boolean(anchorElColums)}
                    content={showListContent()}
                    onVisibleChange={clickHideColums}
                    overlayClassName={`${$prefixCls}-table-show-colums-popover ${$prefixCls}-scrollbar-small`}
                    getPopupContainer={getPopupContainer ? getPopupContainer : () => document.body}
                >
                    <TableCell
                        align="center"
                        className={handCls()}
                        onClick={clickShowColums}
                        draggable={false}
                    >
                        <div className="table-header-box">
                            <Panel />
                        </div>
                    </TableCell>
                </Popover>
            )
        );
    }, [showColumns, posFixed, operate, anchorElColums, showList, headDataJson, getPopupContainer, tipMaxWidth]);

    // 拖动行
    const TbaleDragRow = useMemo(() => {
        if (!dragRow || operate || showColumns === 'inside') return null;
        const handCls = (): string => {
            let str: string = 'drag-row table-fixed-dom-right';
            // 没有固定列参数 或者 没有操作栏且没有右侧固定列
            if (!fixedColumn || (!operate && !posFixed?.rightBol)) {
                str += ' table-fixed-dom-right-first';
            }
            return str;
        };
        return (
            <TableCell
                align="center"
                className={handCls()}
                draggable={false}
            >
            </TableCell>
        )
    }, [operate, showColumns, fixedColumn, posFixed, dragRow])

    // 处理class
    const handClass = (): string => {
        let str: string = 'table-head';
        if (showColumns === 'inside') str += ' table-head-inside';
        if (!fixedTable) str += ' table-head-scroll'; // 防止长度过长
        // 没有 复选框,单选框,展开 按钮
        if (!check && !radio && !expandable) str += ' table-head-no-btn';
        return str;
    };

    return (
        <TableHeadElement className={handClass()}>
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
                {/* 拖动行 */}
                {TbaleDragRow}
            </TableRow>
        </TableHeadElement>
    );
};

export default TableHead;

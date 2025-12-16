/**
 * @author linhd
 * @date 2021/8/6 11:06
 * @description 表格内容
 */
import React, {FunctionComponent, useEffect, useState, Fragment, useMemo, useCallback} from 'react';
import TableBodyElement from './tableBodyElement';
import TableRow from './trElement';
import TableCell from './tdElement';
import Checkbox from '../Checkbox';
import Radio from '../Radio';
import AutoTips from '../AutoTips';
import Empty from '../Empty';
import OperateBtn, {OperateBtnProps} from '../OperateBtn';
import Down from '@para-ui/icons/Down';
import {Anyjson, ExpandableRow, ExpandableStatus, ExpandableRowItem, HeadDataProps} from './interface';
import {TableBodyProps} from './tableBodyInterface';
import useFormatMessage from '../GlobalContext/useFormatMessage';
import localeJson from './lang';
import Drag from "@para-ui/icons/Drag";
import Button from '../Button';

export const TableBody: FunctionComponent<TableBodyProps> = (props: TableBodyProps) => {
    const {
        url,
        emptyProps,
        rowData = [],
        rowKey = 'key',
        check,
        radio,
        tableCell,
        expandable,
        headData = [],
        disabledJson = {},
        disabledArrStatus,
        checkJson = {},
        radioValue,
        selectCheck,
        selectRadio,
        align,
        operate,
        showColumns,
        fixedTable,
        fixedColumn,
        formatter,
        orderFieldArr = [],
        orderTypeArr = [],
        sortTable,
        loadState,
        loadMore,
        loadMoreRender,
        onClickMore,
        total,
        page,
        currentRowsPerPage,
        changePage,
        loadMoreUrl,
        expandMultiple = false,
        expandValue = [],
        disabledExpand = [],
        defaultExpandAllRows = false,
        onExpand,
        onRefresh,
        posFixed,
        beyondText,
        onClickRow,
        rowClassMapping,
        tipMaxWidth,
        lineHeight,
        dragRow,
        onDragRow,
        virtualIndex,
        virtual
    } = props;
    const [expandableColSpan, setExpandableColSpan] = useState<number>(0); // 嵌套表格合并列数
    const [expandableRow, setExpandableRow] = useState<ExpandableRow>({}); // 当前哪行展开表格嵌套
    const [showMoreBtn, setShowMoreBtn] = useState<boolean>(true); // 加载更多
    const [disabledExpandJson, setDisabledExpand] = useState<{ [name: string]: boolean }>({}); // 禁用加减部分嵌套
    const [dragBol, setDragBol] = useState<boolean>(false);
    const intl = useFormatMessage('Table', localeJson);

    // 默认是否展开所有
    useEffect(() => {
        if (!defaultExpandAllRows) {
            setExpandableRow({});
            return;
        }
        const json: any = {};
        for (let i = 0, l = rowData.length; i < l; i++) {
            const item: any = rowData[i] || {};
            const id: string = item[rowKey];
            json[id] = {
                id,
                status: 'develop'
            };
        }
        setExpandableRow(json);
    }, [defaultExpandAllRows, rowData, rowKey]);

    // 监听展开表格
    // 如果直接写expandMultiple, expandValue会死循环
    useEffect(() => {
        if (props.expandValue === undefined) return;
        const json: any = {};
        let expandValueHand: string[] = expandValue;
        // 只展开一个,去第一个值
        if (!expandMultiple && expandValue.length > 0) {
            expandValueHand = [expandValue[0]];
        }
        for (let i = 0, l = expandValueHand.length; i < l; i++) {
            const id: string = expandValueHand[i];
            json[id] = {
                id,
                status: 'develop'
            };
        }
        setExpandableRow(json);
    }, [props.expandMultiple, props.expandValue, rowData]);

    // 监听禁用嵌套 props.disabledExpand 防止死循环
    useEffect(() => {
        const json: { [name: string]: boolean } = {};
        for (let i = 0, l = disabledExpand.length; i < l; i++) {
            const id: string = disabledExpand[i];
            json[id] = true;
        }
        setDisabledExpand(json);
    }, [props.disabledExpand]);

    useEffect(() => {
        if (loadMoreUrl) {
            const bol: boolean = Number(total) > Number(page) * Number(currentRowsPerPage);
            setShowMoreBtn(bol);
        }
    }, [loadMoreUrl, total, page, currentRowsPerPage]);

    // 处理嵌套表格合并列数
    useEffect(() => {
        let num: number = headData.length;
        if (expandable) num += 1;
        if (check) num += 1;
        if (radio) num += 1;
        if (operate) num += 1;
        if (showColumns === 'inside') num += 1;
        setExpandableColSpan(num);
    }, [headData, expandable, check, radio]);

    // 展开/收起嵌套表格
    const handClickNestTable = (row: any) => (event: any) => {
        const id: string = row[rowKey];
        let expandItem: ExpandableRowItem = expandableRow[id] || {};
        let status: ExpandableStatus = 'develop';
        if (expandItem.status === 'develop') status = 'retract';
        expandItem = {
            id,
            status
        };
        if (expandMultiple) {
            // 展开多个
            expandableRow[id] = expandItem;
            setExpandableRow({...expandableRow});
        } else {
            // 展开一个
            setExpandableRow({
                [id]: expandItem
            });
        }
        onExpand && onExpand(row, status);
        event.stopPropagation();
    };

    // 处理class
    const handClass = (): string => {
        let str: string = 'table-body';
        if (!fixedTable) str += ' table-body-scroll';
        // 没有 复选框,单选框,展开 按钮
        if (!check && !radio && !expandable) str += ' table-body-no-btn';
        return str;
    };

    // 处理嵌套表格class
    const handExpandClass = (row: any): string => {
        const id: string = row[rowKey];
        const expandItem: ExpandableRowItem = expandableRow[id] || {};
        let str: string = 'retract';
        if (expandItem.status === 'develop') {
            str = 'expand';
        }
        return str;
    };

    // 点击加载更多
    const clickMore = () => {
        if (loadMoreUrl) changePage && changePage();
        onClickMore && onClickMore();
    };

    // 暂无数据memo
    const NodataMemo = useMemo(() => {
        // 处理刷新按钮
        const handRefreshBtn = () => {
            if (emptyProps?.showRefresh !== undefined) {
                return emptyProps?.showRefresh;
            }
            if (url && Number(page) <= 1) {
                return true;
            }
            return false;
        };

        // 处理非首页非空状态
        const handleDescription = () => {
            if (emptyProps?.description) return emptyProps?.description;
            if (Number(page) > 1) {
                return (
                    <div className={'no-home-page-empty'}>
                        <div className={'empty-desc'}>
                            {intl({id: 'noHomePageEmpty'})}
                        </div>
                        <div className={'return-prev-page'}>
                            <Button variant={"text"} size={"small"} onClick={() => {
                                changePage && changePage(Number(page) - 1);
                            }}>{intl({id: 'returnPrevPage'})}</Button>
                        </div>
                    </div>
                )
            }
        }

        // 处理className
        const handClassNoData = () => {
            let str: string = 'table-no-data';
            if (emptyProps?.size) str += ` table-no-data-${emptyProps?.size}`;
            return str;
        };

        return (
            <TableRow className={handClassNoData()}>
                {/* 暂无数据 */}
                <TableCell
                    align="center"
                    colSpan={expandableColSpan}
                    key={expandableColSpan}
                >
                    {/*暂无数据*/}
                    <Empty
                        {...emptyProps}
                        description={handleDescription()}
                        showRefresh={handRefreshBtn()}
                        onRefresh={(event: React.MouseEvent) => {
                            if (emptyProps?.onRefresh) {
                                emptyProps?.onRefresh(event);
                                return;
                            }
                            onRefresh && onRefresh();
                        }}
                    />
                </TableCell>
            </TableRow>
        );
    }, [expandableColSpan, emptyProps, url, onRefresh, page, changePage]);

    // 复选框useCallback
    const TableCheckCallback = useCallback((row: any) => {
        if (check) {
            const handId = row[rowKey];
            const disabledHand: boolean = Boolean(disabledJson[handId]);
            let checkHand: boolean = checkJson[handId] || false;
            let showCheck = true;
            if (disabledHand && disabledArrStatus) {
                // 选中
                if (disabledArrStatus[handId] === true) {
                    checkHand = true;
                }
                // 不选中
                if (disabledArrStatus[handId] === false) {
                    checkHand = false;
                }
                // 不显示
                if (disabledArrStatus[handId] === null) {
                    showCheck = false;
                }
            }
            const handCls = (): string => {
                let str: string = 'table-checkbox table-body-btn';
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
                >
                    {showCheck && (
                        <Checkbox
                            disabled={disabledHand}
                            checked={checkHand}
                            onChange={(event: React.ChangeEvent<HTMLInputElement>, bol: boolean) => {
                                event.stopPropagation();
                                selectCheck && selectCheck(event, bol, row[rowKey]);
                            }}
                        />
                    )}
                </TableCell>
            );
        }
    }, [
        check,
        disabledJson,
        rowKey,
        checkJson,
        selectCheck,
        disabledArrStatus,
        posFixed,
        expandable,
        radio,
        fixedColumn
    ]);

    // 单选框useCallback
    const TableRadioCallback = useCallback((row: any) => {
        if (radio) {
            const handId = row[rowKey];
            const disabledHand: boolean = Boolean(disabledJson[handId]);
            let checkHand: boolean = radioValue === row[rowKey];
            let showRadio = true;
            if (disabledHand && disabledArrStatus) {
                // 选中
                if (disabledArrStatus[handId] === true) {
                    checkHand = true;
                }
                // 不选中
                if (disabledArrStatus[handId] === false) {
                    checkHand = false;
                }
                // 不显示
                if (disabledArrStatus[handId] === null) {
                    showRadio = false;
                }
            }

            const handCls = (): string => {
                let str: string = 'table-radio table-body-btn';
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
                >
                    {showRadio && (
                        <Radio
                            disabled={disabledHand}
                            checked={checkHand}
                            onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                                event.stopPropagation();
                                selectRadio && selectRadio(event, row[rowKey]);
                            }}
                        />
                    )}
                </TableCell>
            );
        }
    }, [radio, disabledJson, radioValue, rowKey, selectRadio, disabledArrStatus, expandable, posFixed, fixedColumn]);

    // 嵌套加减useCallback
    const TableExpandableMemo = useCallback((row: any) => {
        if (!expandable) return null;
        const expandableDemo: any = expandable(row);
        // 禁用一行表格展开 或者 展开表格返回值为false,返回空列
        if (disabledExpandJson[row[rowKey]] || expandableDemo === false) return <TableCell></TableCell>;
        const handCls = (): string => {
            let str: string = 'table-expandable table-body-btn';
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
            >
                <Down
                    className={handExpandClass(row)}
                    onClick={handClickNestTable(row)}
                />
            </TableCell>
        );
    }, [expandable, expandableRow, rowKey, disabledExpandJson, onExpand, fixedColumn]);

    // 表格一行内容useCallback
    const TableContentUseCallback = useCallback((row: any, rowIndex: number) => {
        const params: any = {
            orderFieldArr,
            orderTypeArr
        };

        const handContentClass = (item: any) => {
            let str = 'table-content-columms';
            if (item.className) str += ` ${item.className}`;
            // 排序
            if (sortTable && item.name && item.sort !== false) {
                const index: number = orderFieldArr.indexOf(item.name);
                if (index !== -1) {
                    // 升序
                    if (orderTypeArr[index] === 'asc') {
                        str += ' table-content-columms-asc';
                    }
                    // 降序
                    if (orderTypeArr[index] === 'desc') {
                        str += ' table-content-columms-desc';
                    }
                }
            }
            if (item.fixed && fixedColumn) {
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
            const json: any = {};
            if (fixedColumn && item.fixed && item.width) {
                if (item.fixed === 'left') {
                    json.left = `${item.paraui_left_width}px`;
                }
                if (item.fixed === 'right') {
                    json.right = `${item.paraui_right_width}px`;
                }
            }
            return json;
        };

        return tableCell
            ? tableCell(row, params)
            : headData.map((item: any, index: number) => {
                let text: any = row[item.name];
                let colSpan = 1;
                if (item.render) text = item.render(row, item, row[item.name], index, rowIndex);
                if (formatter) text = formatter(row, item, row[item.name], index, rowIndex);
                const itemStyle = handStyle(item);
                // 存在显示列,最后一列占两格
                if (showColumns === 'inside' && !operate && index === headData.length - 1 && !dragRow) {
                    colSpan = 2;
                    if (itemStyle.right) {
                        itemStyle.right = '0px';
                    }
                }
                return (
                    <TableCell
                        align={item.align || align}
                        key={item.name || index}
                        className={handContentClass(item)}
                        colSpan={colSpan}
                        style={itemStyle}
                    >
                        {item.autoTips === undefined || item.autoTips === true ? (
                            <AutoTips
                                beyondText={item.beyondText === undefined ? beyondText : item.beyondText}
                                tipMaxWidth={item.tipMaxWidth !== undefined ? item.tipMaxWidth : tipMaxWidth}
                            >
                                {text}
                            </AutoTips>
                        ) : (
                            text
                        )}
                    </TableCell>
                );
            });
    }, [
        tableCell,
        headData,
        align,
        formatter,
        orderFieldArr,
        orderTypeArr,
        sortTable,
        showColumns,
        operate,
        beyondText,
        fixedColumn,
        tipMaxWidth,
        dragRow
    ]);

    // 操作栏useCallback
    const TableOperateUseCallback = useCallback((row: any, rowIndex: number) => {
        if (operate || dragRow) {
            let colSpan = 1;
            if (showColumns === 'inside' && operate) colSpan = 2;

            const handOperate = () => {
                if (operate?.render) return operate.render(row);
                if (operate?.operateBtnRender) {
                    const operateConfig: OperateBtnProps = operate.operateBtnRender(row, rowIndex);
                    return <OperateBtn {...operateConfig} />;
                }
            };

            const handStyle = () => {
                const json: any = {
                    right: '0'
                };
                return json;
            };

            const handCls = (): string => {
                let str: string = 'table-operate';
                if (!operate) str += ' table-operate-center';
                if (fixedColumn) {
                    str += ' table-fixed-dom-right';
                    if (!posFixed?.rightBol) {
                        str += ' table-fixed-dom-right-first';
                    }
                }
                return str;
            };

            return (
                <TableCell
                    align={operate?.align || align}
                    className={handCls()}
                    colSpan={colSpan}
                    style={handStyle()}
                >
                    <div className={'table-operate-box'}>
                        {handOperate()}
                        {
                            dragRow && (
                                <>
                                    {operate && <span className={'drag-btn-line'}></span>}
                                    <Button.IconButton
                                        className={'drag-row-btn'}
                                        variant={'text'}
                                        toolTipTitle={!dragBol && intl({id: 'dragSort'})}
                                        TooltipProps={{
                                            placement: 'bottom-end',
                                            arrow: false
                                        }}
                                    >
                                        <Drag />
                                    </Button.IconButton>
                                </>
                            )
                        }
                    </div>
                </TableCell>
            );
        }
    }, [operate, align, showColumns, posFixed, fixedColumn, dragRow, onDragRow, dragBol]);

    // 嵌套表格useCallback
    const TableExpandableContentUseCallback = useCallback((row: any) => {
        const id: string = row[rowKey];
        const expandItem: ExpandableRowItem = expandableRow[id] || {};
        if (expandable && expandItem.status === 'develop') {
            const expandableDemo: any = expandable(row);
            if (expandableDemo === false) return null; // 展开表格返回值为false,不展示这一行
            return (
                <TableRow
                    key={Math.random()}
                    className="table-body-expand-row"
                >
                    <TableCell
                        align="center"
                        colSpan={expandableColSpan}
                    >
                        {expandableDemo}
                    </TableCell>
                </TableRow>
            );
        }
    }, [expandable, expandableRow, expandableColSpan, rowKey]);

    // 加载更多
    const MoreMemo = useMemo(() => {
        if (!loadMore || !showMoreBtn) return null;
        return (
            <TableRow
                className="more-table-row"
                style={{height: `${lineHeight}px`}}
                onClick={clickMore}
            >
                {/* 加载更多 */}
                <TableCell
                    align="center"
                    colSpan={expandableColSpan}
                >
                    {loadMoreRender ? loadMoreRender : <span className="more-btn">{intl({id: 'loadMore'})}</span>}
                </TableCell>
            </TableRow>
        );
    }, [expandableColSpan, loadMore, loadMoreRender, onClickMore, showMoreBtn, changePage, loadMoreUrl, lineHeight]);

    const TableBodySubjectContentMemo = useMemo(() => {
        let rowDataCom = rowData;
        if (virtual) {
            rowDataCom = rowDataCom.slice(virtualIndex[0], virtualIndex[1]);
        }
        return (
            <>
                {rowDataCom.map((row: Anyjson, idx: number) => {
                    let str: string = 'table-body-row';
                    if (rowClassMapping && rowClassMapping[row[rowKey]]) {
                        str += ` ${rowClassMapping[row[rowKey]]}`;
                    }
                    const index = idx + virtualIndex[0];
                    return (
                        <Fragment key={index}>
                            <TableRow
                                key={row[rowKey]}
                                className={str}
                                style={{height: `${lineHeight}px`}}
                                onClick={(e: any) => {
                                    onClickRow && onClickRow(row, e);
                                }}
                            >
                                {/*复选框*/}
                                {TableCheckCallback(row)}
                                {/*  单选框*/}
                                {TableRadioCallback(row)}
                                {/*嵌套加减*/}
                                {TableExpandableMemo(row)}
                                {/*
                                   表格一行内容
                                    tableCell: 函数型
                                    render
                                */}
                                {TableContentUseCallback(row, index)}
                                {/* 操作栏 */}
                                {TableOperateUseCallback(row, index)}
                            </TableRow>
                            {/*嵌套表格*/}
                            {TableExpandableContentUseCallback(row)}
                        </Fragment>
                    );
                })}
            </>
        );
    }, [
        rowData,
        rowKey,
        disabledJson,
        checkJson,
        radio,
        radioValue,
        expandable,
        expandableRow,
        tableCell,
        headData,
        align,
        operate,
        expandableColSpan,
        selectCheck,
        selectRadio,
        disabledExpandJson,
        onExpand,
        disabledArrStatus,
        showColumns,
        onClickRow,
        rowClassMapping,
        tipMaxWidth,
        lineHeight,
        dragRow,
        onDragRow,
        dragBol,
        virtualIndex,
        virtual
    ]);

    // 内容memo
    const TableBodyContentMemo = useMemo(() => {
        return (
            <Fragment>
                {/* 内容 */}
                {TableBodySubjectContentMemo}
                {/* 加载更多 */}
                {MoreMemo}
                {/* 虚拟滚动占位 */}
                {virtual && <TableRow className={'virtual-scroll-height'}></TableRow>}
            </Fragment>
        );
    }, [
        rowData,
        rowKey,
        disabledJson,
        checkJson,
        radio,
        radioValue,
        expandable,
        expandableRow,
        tableCell,
        headData,
        align,
        operate,
        expandableColSpan,
        selectCheck,
        selectRadio,
        loadMore,
        loadMoreRender,
        onClickMore,
        changePage,
        loadMoreUrl,
        disabledExpandJson,
        onExpand,
        showMoreBtn,
        disabledArrStatus,
        showColumns,
        onClickRow,
        rowClassMapping,
        tipMaxWidth,
        lineHeight,
        dragRow,
        onDragRow,
        dragBol,
        virtualIndex,
        virtual
    ]);

    // 处理内容
    const handContent = () => {
        // 无数据,且不再请求,显示暂无数据
        if (rowData.length === 0 && !loadState) return NodataMemo;
        return TableBodyContentMemo;
    };

    const handleRowData = () => {
        const arr: any[] = [];
        if (dragRow) {
            rowData.forEach((item: any) => {
                const obj: any = {};
                obj[rowKey] = item[rowKey];
                arr.push(obj)
            })
        }
        return arr;
    }

    const onChoose = () => {
        setDragBol(true);
    }

    const onDragRowCom = (evt: any) => {
        setDragBol(false);
        onDragRow && onDragRow(evt);
    }

    const handleStyle = () => {
        const obj: React.CSSProperties = {};
        if (virtual) {
            obj.height = rowData.length * lineHeight! + 'px';
            obj.position = 'relative';
            obj.top = virtualIndex[0] * lineHeight! + 'px'
        }
        return obj;
    }

    return <TableBodyElement
        className={handClass()}
        drag={dragRow}
        handle={'.drag-row-btn'}
        list={handleRowData()}
        onDrag={onDragRowCom}
        onChoose={onChoose}
        style={handleStyle()}
    >{handContent()}</TableBodyElement>;
};

export default TableBody;

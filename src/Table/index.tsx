/**
 * @author linhd
 * @date 2021/8/6 11:05
 * @description 表格
 */
import React, {FunctionComponent, useEffect, useState, useMemo, useRef} from 'react';
import TableContainer from './tableContainer';
import TableElement from './tableElement';
import TableHead from './tableHead';
import TableBody from './tableBody';
import TablePagination from './tablePagination';
import Button from '../Button';
import Loading from '../Loading';
import SolidArrowDown from '@para-ui/icons/DownTriangleF';
import {TableProps, OrderType, SelectStatus, Anyjson, HeadDataProps, ReqProps} from './interface';
import {ArrayToObject, Get, Post, DeepClone, Cancel} from '@paraview/lib';
import './index.scss';

/**
 * 发送请求
 * @param obj {ReqProps} 请求信息
 */
const requestFunc = (obj: ReqProps) => {
    const {
        method,
        url,
        ctx,
        data,
        ...otherProps
    } = obj;
    if (method === 'Get') {
        return Get({
            url: url,
            ctx,
            ...otherProps
        })
    }
    if (method === 'Post') {
        return Post({
            url: url,
            ctx,
            data,
            ...otherProps
        })
    }
}

/**
 * 处理get请求地址
 * @param obj {ReqProps} 请求信息
 * @return string get请求地址参数
 */
const handGetReqParams = (obj: ReqProps): string => {
    let str: string = obj.url;
    const params: any = obj.data || {};
    const arrKey: any = Object.keys(params);
    const paramsArr: string[] = [];
    for (let i = 0, l = arrKey.length; i < l; i++) {
        const key: string = arrKey[i];
        let val: any = params[key];
        if (typeof val === 'object') {
            val = encodeURIComponent(JSON.stringify(val));
        } else {
            val = encodeURIComponent(val);
        }
        paramsArr.push(key + '=' + val);
    }
    const paramsStr: string = paramsArr.join('&');
    const pos: number = str.indexOf('?');
    if (pos !== -1) {
        str += (pos === str.length - 1 ? '' : '&') + paramsStr;
    } else {
        str += '?' + paramsStr;
    }
    return str;
}

// 常量配置
interface TableConstDataProps {
    /** 用来判断加载更多请求是否放在表格里面 */
    loadMoreUrl?: any;
    /** 第一次初始化 */
    initReq?: boolean;
    /** 表格数据 */
    historyData?: any[];
    /** 请求定时器 */
    reqTimer?: any;
    /** 所有标头对象 */
    headDataJson?: any
}

export const Table: FunctionComponent<TableProps> = (props: TableProps) => {
    const {
        url,
        ctx,
        emptyProps,
        method = 'Get',
        data,
        page = 1,
        size = 10,
        sizeArr = [10, 20, 30],
        search,
        pagination = true,
        paginationType = 'complex',
        autoPagination = true,
        tableCell,
        requestCallback,
        checkDefaultValue,
        setCheck,
        radioDefaultValue,
        setRadio,
        refresh,
        disabledArr,
        disabledArrStatus,
        headData = [],
        sortTableRadio,
        sortTable = false,
        filter = false,
        expandable,
        rowKey = 'key',
        check = false,
        radio = false,
        checkRememberPage = false,
        align = 'left',
        paramsCallback,
        operate,
        showColumns = 'inside',
        fixedTable = true,
        formatter,
        lineHeight = 56,
        autoSize = true,
        loadMore = false,
        loadMoreRender,
        onClickMore,
        expandValue,
        expandMultiple,
        disabledExpand,
        onExpand,
        defaultExpandAllRows = false,
        onClickColumns,
        className,
        style
    } = props;
    const [pageCom, setPageCom] = useState<number | null>(null); // 页数
    const [sizeCom, setSizeCom] = useState<number | null>(null); // 每页条数
    const [sizeArrCom, setSizeArrCom] = useState<number[]>(sizeArr); // 每页条数数组
    const [total, setTotal] = useState<number>(0); // 总数
    const [rowData, setRowData] = useState<any[]>([]); // 当前页数据
    const [rowDataJson, setRowDataJson] = useState<any>({}); // 当前页数据对象
    const [totalDataJson, setTotalDataJson] = useState<any>({}); // 数据总数对象--用来分页记录数据的
    const [orderTypeArr, setOrderTypeArr] = useState<OrderType[]>([]); // 排序类型
    const [orderFieldArr, setOrderFieldArr] = useState<string[]>([]); // 排序字段
    const [headSelectStatus, setHeadSelectStatus] = useState<SelectStatus>('not'); // 表格头复选框状态
    const [checkJson, setCheckJson] = useState<Anyjson>({}); // 多选 选中的数据
    const [radioValue, setRadioValue] = useState<any>(); // 单选 选中的数据
    const [disabledJson, setDisabledJson] = useState<Anyjson>({}); // 禁用对象
    const [originalHead, setOriginalHead] = useState<any>({}); // 接口原数据表头json
    const [showHeadList, setShowHeadList] = useState<any[]>([]); // 显示列下拉值 所有头部的配置
    const [headDataCom, setHeadDataCom] = useState<HeadDataProps[]>([]); // 表格当前显示列
    const [selectFilterCom, setSelectFilterCom] = useState<any>({}); // 过滤值
    const [outsideColumnsDom, setOutsideColumnsDom] = useState<HTMLButtonElement | null>(null); // 外部显示列定位元素
    const [loadState, setLoadState] = useState<boolean>(true); // 加载进度条状态
    const [loadMoreUrl, setLoadMoreUrl] = useState<boolean>(false);
    const [reqId] = useState<string>(Math.random().toString());
    const [refreshCom, setRefreshCom] = useState<any>();
    const containerRef: any = useRef(); // 表格内容高度
    const [constData] = useState<TableConstDataProps>({}); // 存储常量

    constData.loadMoreUrl = loadMore && url; // 用来判断加载更多请求是否放在表格里面

    useEffect(() => {
        setLoadMoreUrl(Boolean(loadMore && url));
    }, [loadMore, url])

    // 监听page
    useEffect(() => {
        setPageCom(page);
    }, [page])

    // 自动计算表格一页展示条数
    useEffect(() => {
        if (!autoSize) return setSizeCom(size);
        if (props.size) {
            setSizeCom(size);
        } else {
            if (containerRef && containerRef.current) {
                const height: number = containerRef.current.clientHeight - 50;
                const num: number = Math.floor(height / lineHeight);
                const columnsNUmber: number = num < 1 ? size : num;
                if (sizeArr.indexOf(columnsNUmber) === -1) {
                    sizeArr.unshift(columnsNUmber);
                    // 数组排序
                    sizeArr.sort((a: number, b: number) => {
                        return a - b;
                    })
                    setSizeArrCom(sizeArr);
                }
                setSizeCom(columnsNUmber);
            }
        }
    }, [size, autoSize])

    // 处理表格头部
    useEffect(() => {
        if (props.headData !== undefined) {
            const headShowArr: any[] = []; // 表格显示列
            const headArr: any[] = []; // 显示列列表
            const json: any = {};
            for (let i = 0, l = headData.length; i < l; i++) {
                const item: any = headData[i];
                item.orderNum = i;
                if (showColumns === false) item.selected = true; // 如果不显示选择列,全部显示
                if (item.selected) {
                    headShowArr.push(item);
                }
                headArr.push(item);
                json[item.name] = item;
            }
            setHeadDataCom(headShowArr);
            setShowHeadList(headArr);
            constData.headDataJson = json;
        }
    }, [headData])

    // 设置总数对象
    useEffect(() => {
        if (data) {
            const handTotalDataJson = ArrayToObject(rowKey, data);
            setTotalDataJson(handTotalDataJson);
        }
    }, [data])

    useEffect(() => {
        // 第一次初始化不设置
        if (!constData.initReq) return;
        setPageCom(1);
        constData.historyData = [];
    }, [search])

    // 表格数据获取赋值
    useEffect(() => {
        clearTimeout(constData.reqTimer);
        constData.reqTimer = setTimeout(() => {
            constData.initReq = true;
            if (url) {
                // 提交参数
                let postBody: any = {};
                if (pagination) {
                    if (pageCom === null || sizeCom === null) return;
                    postBody.size = sizeCom;
                    postBody.page = pageCom;
                }
                if (orderFieldArr.length > 0) {
                    postBody.orderField = orderFieldArr;
                    postBody.orderType = orderTypeArr;
                    // 单个排序
                    if (props.sortTableRadio) {
                        postBody.orderField = orderFieldArr[0]
                        postBody.orderType = orderTypeArr[0]
                    }
                }
                if (selectFilterCom && Object.keys(selectFilterCom).length > 0) {
                    postBody.filter = handFilterReq();
                }
                if (search) {
                    if (typeof search === 'object') {
                        postBody = {...postBody, ...search};
                    }
                }
                const obj: ReqProps = {url, ctx, method, data: postBody};
                // get 请求
                if (method === 'Get') {
                    if (paramsCallback) {
                        paramsCallback(obj, (handObj: ReqProps) => {
                            const handUrl: string = handGetReqParams(handObj);
                            requestData({...handObj, url: handUrl, ctx, method});
                        })
                    } else {
                        const handUrl: string = handGetReqParams(obj);
                        requestData({url: handUrl, ctx, method});
                    }
                }
                // post 请求
                if (method === 'Post') {
                    if (paramsCallback)
                        paramsCallback(obj, (handObj: ReqProps) => {
                            requestData(handObj);
                        })
                    else
                        requestData(obj);
                }
            }
            if (data) {
                let dataT: any = [];
                if (data instanceof Array) {
                    dataT = data;
                } else {
                    dataT = data.list;
                }
                if (pagination) {
                    if (pageCom === null || sizeCom === null) return;
                    // 分页
                    const sliceData = dataT.slice((pageCom - 1) * sizeCom, (pageCom - 1) * sizeCom + sizeCom);
                    setNowPageData(sliceData);
                    setTotal(dataT.length);
                } else {
                    // 不分页
                    setNowPageData(dataT);
                }
                setLoadState(false);
            }
        }, 50)
    }, [pageCom, sizeCom, orderTypeArr, orderFieldArr, refresh, data, selectFilterCom, search, url, refreshCom])

    // 单选赋值默认值
    useEffect(() => {
        if (radioDefaultValue !== undefined && radioDefaultValue !== radioValue) {
            setRadioValue(radioDefaultValue);
        }
    }, [radioDefaultValue])

    // 复选框赋默认值
    useEffect(() => {
        if (checkDefaultValue) {
            const json: Anyjson = {};
            for (let i = 0, l = checkDefaultValue.length; i < l; i++) {
                const item: any = checkDefaultValue[i];
                json[item] = true;
            }
            setCheckJson(json);
        }
    }, [checkDefaultValue])

    // 设置禁用对象
    useEffect(() => {
        if (disabledArr) {
            const json: Anyjson = {};
            for (let i = 0, l = disabledArr.length; i < l; i++) {
                const item = disabledArr[i];
                json[item] = true;
            }
            setDisabledJson(json);
        }
    }, [disabledArr]);

    // 计算复选框状态
    useEffect(() => {
        if (Object.keys(checkJson).length === 0) {
            // 全不选
            setHeadSelectStatus('not');
        } else {
            const arr = Object.keys(rowDataJson);
            if (arr.length === 0) {
                return setHeadSelectStatus('not');
            }
            let numTotal = arr.length;
            let num = 0;
            for (let i = 0, l = arr.length; i < l; i++) {
                const key = arr[i];
                if (disabledJson[key]) {
                    numTotal--;
                } else {
                    if (checkJson[key] !== undefined) {
                        num++
                    }
                }
            }
            if (num === 0) { // 全不选
                return setHeadSelectStatus('not');
            }
            if (num === numTotal) { // 全选
                return setHeadSelectStatus('all');
            }
            if (num < numTotal) { // 半选
                return setHeadSelectStatus('half');
            }
        }
    }, [checkJson, rowData, disabledJson])

    /**
     * 处理过滤请求数据
     * */
    const handFilterReq = () => {
        const json: any = {};
        const arr = Object.keys(selectFilterCom);
        const headDataJson = constData.headDataJson || {};
        for (let i = 0, l = arr.length; i < l; i++) {
            const name: string = arr[i];
            const itemValue: any[] = selectFilterCom[name];
            const item = headDataJson[name];
            if (item && item.filterRadio) {
                json[name] = itemValue[0]
            } else {
                json[name] = itemValue;
            }
        }
        return json;
    }

    /**
     * 发送请求
     * @param obj {ReqProps} 请求信息
     */
    const requestData = async (obj: ReqProps) => {
        setLoadState(true);
        Cancel(reqId);
        obj.uuid = reqId;
        let {data, err}: any = await requestFunc(obj);
        setLoadState(false);
        if (err) {
            setRowData([]);
            setTotal(0);
            setRowDataJson({});
            return false;
        }
        if (requestCallback) {
            requestCallback(data, (handData: any) => {
                if (handData) {
                    if (handData.data) handData = handData.data;
                    handReqData(handData);
                }
            })
        } else {
            if (data.data) data = data.data;
            handReqData(data);
        }
    }

    /**
     * 设置请求数据
     * @param data {any} 请求信息
     */
    const handReqData = (data: any) => {
        if (data.columns && props.headData === undefined) {
            const str: any = JSON.stringify(data.columns);
            if (str !== JSON.stringify(originalHead)) {
                setOriginalHead(data.columns);
                const arr: any = Object.keys(data.columns);
                const headShowArr: any[] = []; // 表格显示列
                const headArr: any[] = []; // 显示列列表
                const json: any = {};
                for (let i = 0, l = arr.length; i < l; i++) {
                    const key: string = arr[i];
                    const item: any = data.columns[key];
                    item.label = item.displayName;
                    item.name = key;
                    item.filter = item.filterFlag;
                    item.filterRadio = item.filterRadioFlag;
                    item.sort = item.orderFlag;
                    item.selected = item.selectedFlag;
                    if (item && item.selected) { // 当前显示字段
                        headShowArr.push(item);
                    }
                    headArr.push(item);
                    json[item.name] = item;
                }
                headShowArr.sort((a: any, b: any) => {
                    return a.orderNum - b.orderNum;
                })
                headArr.sort((a: any, b: any) => {
                    return a.orderNum - b.orderNum;
                })
                setHeadDataCom(headShowArr);
                setShowHeadList(headArr);
                constData.headDataJson = json;
            }
        }
        if (pagination) {
            // 分页 data是对象
            setNowPageData(data.list || []);
            setTotal(data.total);
        } else {
            let handData1: any[] = [];
            if (data instanceof Array) {
                handData1 = data;
            } else {
                handData1 = data.list || [];
            }
            setNowPageData(handData1);
        }
    }

    /**
     * 设置当前页数据
     * @param nowPageData {any} 当前页数据
     */
    const setNowPageData = (nowPageData: any) => {
        // 加载更多请求放在里面
        if (constData.loadMoreUrl) {
            const historyData: any[] = constData.historyData || [];
            if (historyData.length > 0) {
                nowPageData = [...historyData, ...nowPageData];
            }
        }
        const handDataJson = ArrayToObject(rowKey, nowPageData);
        constData.historyData = nowPageData;
        setRowDataJson(handDataJson);
        setRowData(nowPageData);
        // 设置总数对象
        if (url) {
            setTotalDataJson({...totalDataJson, ...handDataJson});
        }
    }

    /**
     * 改变页数
     * @param num {number | undefined} 页数
     */
    const changePage = (num: number | undefined) => {
        if (num !== undefined) setPageCom(num);
        clearCheckValue();
    }

    /**
     * 改变每页条数
     * @param num {number | undefined} 条数
     */
    const changeRowsPerPage = (num: number | undefined) => {
        if (num !== undefined) setSizeCom(num);
        setPageCom(1);
    }

    /**
     * 排序
     * @param event 元素
     * @param name 当前列name
     */
    const handleRequestSort = (event: React.MouseEvent<unknown>, name: string) => {
        // asc 升序 ->  desc降序 ->  undefined 无序
        const index: number = orderFieldArr.indexOf(name);
        if (index !== -1) {
            // 排序过
            const orderType: OrderType = orderTypeArr[index];
            if (orderType === 'asc') {
                orderTypeArr[index] = 'desc';
            }
            if (orderType === 'desc') {
                orderFieldArr.splice(index, 1);
                orderTypeArr.splice(index, 1);
            }
            if (orderType === undefined) {
                orderTypeArr[index] = 'asc';
            }

        } else {
            // 没有排序过
            orderFieldArr.push(name);
            orderTypeArr.push('asc');
        }
        let orderFieldArrHand = [...orderFieldArr];
        let orderTypeArrHand = [...orderTypeArr];
        // 单个排序
        if (sortTableRadio) {
            const num: number = orderFieldArrHand.indexOf(name);
            if (num !== -1) {
                orderFieldArrHand = [orderFieldArrHand[num]];
                orderTypeArrHand = [orderTypeArrHand[num]];
            }
        }
        setOrderFieldArr(orderFieldArrHand);
        setOrderTypeArr(orderTypeArrHand);
    };

    /**
     * 处理复选框往外抛值
     * @param json 当前选中值
     */
    const handCheckValue = (json: any) => {
        const arr = Object.keys(json);
        if (setCheck) {
            const selectData = [];
            for (let i = 0, l = arr.length; i < l; i++) {
                if (totalDataJson[arr[i]]) selectData.push(totalDataJson[arr[i]]);
            }
            setCheck(arr, selectData);
        }
    }

    /**
     * 复选框 - 全选 / 全不选
     * @param event 选择的元素
     * @param bol 全选 / 全不选
     */
    const setAllCheck = (event: React.ChangeEvent<HTMLInputElement>, bol: boolean) => {
        const checkJsonDeep = {...checkJson}; // 解决直接使用checkJson, 复选框会一闪
        for (let i = 0, l = rowData.length; i < l; i++) {
            const key = rowData[i][rowKey];
            if (!disabledJson[key]) {
                if (bol) {
                    checkJsonDeep[key] = true;
                } else {
                    if (checkJsonDeep[key]) delete checkJsonDeep[key];
                }
            }
        }
        handCheckValue(checkJsonDeep);
    }

    /**
     * 复选框 - 选择
     * @param event 选择的元素
     * @param bol  选 / 不选
     * @param key 当前行key
     */
    const selectCheck = (event: React.ChangeEvent<HTMLInputElement>, bol: boolean, key: any) => {
        checkJson[key] = bol;
        if (checkJson[key] === false) delete checkJson[key]; // 确保json里面的数据都是选中的
        handCheckValue(checkJson);
    }

    /**
     * 单选 - 选择
     * @param event 选择的元素
     * @param item  当前行数据
     */
    const selectRadio = (event: React.ChangeEvent<HTMLInputElement>, val: any) => {
        if (setRadio) setRadio(val, totalDataJson[val]);
    };

    /**
     * 清空复选框选中值
     */
    const clearCheckValue = () => {
        if (!checkRememberPage) {
            handCheckValue({});
        }
    }

    /**
     * 改变显示列 bol true重置
     * @param headShowArr 当前显示列
     * @param bol  重置
     * @param item  当前点击项
     */
    const changeShowList = (headShowArr: any, bol?: boolean, item?: any) => {
        if (bol) {
            const arr: any[] = [];
            for (let i = 0, l = showHeadList.length; i < l; i++) {
                const item: any = showHeadList[i];
                if (item && item.selected) { // 当前显示字段
                    arr.push(item);
                }
            }
            setHeadDataCom(arr);
            onClickColumns && onClickColumns(arr, item);
            return;
        }
        headShowArr.sort((a: any, b: any) => {
            return a.orderNum - b.orderNum;
        })
        const headShowArrHand: any[] = [...headShowArr];
        setHeadDataCom(headShowArrHand);
        onClickColumns && onClickColumns(headShowArrHand, item);
    }

    /**
     * 改变过滤
     */
    const changeFilter = (val: any) => {
        setSelectFilterCom(DeepClone(val));
    }

    /**
     * 点击显示选择列
     * @param event 当前点击元素
     */
    const clickShowColumns = (event: React.MouseEvent<HTMLButtonElement>) => {
        setOutsideColumnsDom(event.currentTarget);
    }

    /**
     * 加载更多,点击改变分页
     */
    const changePageMore = () => {
        const pageHnad: number = Number(pageCom) + 1;
        setPageCom(pageHnad);
    }

    // 点击隐藏显示列
    const hideShowColumns = () => {
        setOutsideColumnsDom(null);
    }

    // 表格头部memo
    const TableHeadMemo = useMemo(() => {
        return (
            <TableHead
                orderTypeArr={orderTypeArr}
                orderFieldArr={orderFieldArr}
                sortTable={sortTable}
                filter={filter}
                expandable={expandable}
                check={check}
                selectStatus={headSelectStatus}
                radio={radio}
                align={align}
                showList={showHeadList}
                headData={headDataCom}
                selectFilter={selectFilterCom}
                operate={operate}
                onRequestSort={handleRequestSort}
                selectAll={setAllCheck}
                changeShowList={changeShowList}
                changeFilter={changeFilter}
                showColumns={showColumns}
                hideShowColumns={hideShowColumns}
                outsideShowColumns={outsideColumnsDom}
                rowKey={rowKey}
                fixedTable={fixedTable}
            />
        )
    }, [totalDataJson, outsideColumnsDom, showColumns, rowKey, rowData, checkJson, disabledJson, orderTypeArr,
        orderFieldArr, sortTable, filter, expandable, check, headSelectStatus, radio, align, showHeadList,
        headDataCom, selectFilterCom, operate, onClickColumns, sortTableRadio, fixedTable])

    // 表格内容memo
    const TableBodyMemo = useMemo(() => {
        return (
            <TableBody
                url={url}
                emptyProps={emptyProps}
                changePage={changePageMore}
                loadMoreUrl={loadMoreUrl}
                total={total}
                page={pageCom}
                currentRowsPerPage={sizeCom}
                loadState={loadState}
                loadMore={loadMore}
                loadMoreRender={loadMoreRender}
                onClickMore={onClickMore}
                rowData={rowData}
                headData={headDataCom}
                expandable={expandable}
                check={check}
                radio={radio}
                checkJson={checkJson}
                radioValue={radioValue}
                disabledJson={disabledJson}
                disabledArrStatus={disabledArrStatus}
                align={align}
                tableCell={tableCell}
                operate={operate}
                showColumns={showColumns}
                formatter={formatter}
                orderTypeArr={orderTypeArr}
                orderFieldArr={orderFieldArr}
                sortTable={sortTable}
                selectCheck={selectCheck}
                selectRadio={selectRadio}
                rowKey={rowKey}
                expandMultiple={expandMultiple}
                expandValue={expandValue}
                disabledExpand={disabledExpand}
                onExpand={onExpand}
                defaultExpandAllRows={defaultExpandAllRows}
                onRefresh={() => setRefreshCom(Math.random())}
            />
        )
    }, [showColumns, formatter, rowKey, rowData, headDataCom, expandable, check, radio, checkJson, sortTable,
        orderTypeArr, orderFieldArr, radioValue, disabledJson, align, tableCell, operate, setRadio, setCheck,
        totalDataJson, loadMore, loadMoreRender, onClickMore, total, pageCom, sizeCom, loadMoreUrl, expandValue,
        expandMultiple, disabledExpand, onExpand, defaultExpandAllRows, loadState, emptyProps, url, disabledArrStatus])

    // 表格分页memo
    const TablePaginationMemo = useMemo(() => {
        if (pageCom === null || sizeCom === null || loadMore) return;
        return (
            pagination && (
                <TablePagination
                    paginationType={paginationType}
                    autoPagination={autoPagination}
                    total={total}
                    page={pageCom}
                    currentRowsPerPage={sizeCom}
                    rowsPerPage={sizeArrCom}
                    changePage={changePage}
                    changeRowsPerPage={changeRowsPerPage}
                />
            )
        )
    }, [total, pageCom, sizeCom, sizeArrCom, pagination, loadMore, autoPagination, paginationType])

    const TableShowColumns = useMemo(() => {
        return (
            showColumns === 'outside' && <div className="table-head-top">
                <div className="table-head-top-columns">
                    <Button
                        variant="contained"
                        color="primary"
                        endIcon={<SolidArrowDown />}
                        onClick={clickShowColumns}
                    >显示列</Button>
                </div>
            </div>
        )
    }, [showColumns])

    // 处理class
    const handClass = (): string => {
        let str: string = 'table paraui-table';
        if (showColumns === 'inside') str += ' table-columns-inside';
        if (showColumns === 'outside') str += ' table-columns-outside';
        if (pagination) str += ' table-pagination';
        if (fixedTable) str += ' fixed-table';
        if (className) str += ' ' + className;
        return str;
    }

    return (
        <div
            className={handClass()}
            style={style}
        >
            {/* 显示列外部 */}
            {TableShowColumns}
            {/* 表格内容 */}
            <TableContainer className="table-contain" cRef={containerRef}>
                <TableElement stickyHeader style={fixedTable ? {tableLayout: 'fixed'} : {}}>
                    {/* 表格头部 */}
                    {TableHeadMemo}
                    {/* 表格内容 */}
                    {TableBodyMemo}
                </TableElement>
                {/* loading */}
                {loadState && <Loading />}
            </TableContainer>
            {/* 表格分页 */}
            {TablePaginationMemo}
        </div>
    )
}

export default Table;

/**
 * @author linhd
 * @date 2022/5/5 3:13 PM
 * @description 表格
 */
import React, {FunctionComponent, useEffect, useMemo, useRef, useState} from 'react';
import {
    Anyjson,
    HeadDataConfigProps,
    HeadDataProps,
    HeadDataReqProps,
    HeadLocalStorageItem,
    OrderType,
    PosFixedProps,
    ReqProps,
    SelectStatus,
    SetLocalStorageProps,
    TableProps
} from './interface';
import {ArrayToObject, Cancel, DeepClone, GetBrowserClass, UUID} from '@paraview/lib';
import {
    getLocalStorageSelectHead,
    getStringInNumber,
    handGetReqParams,
    requestFunc,
    setLocalStorageSelectHead
} from './util';
import TableHead from './tableHead';
import TableBody from './tableBody';
import TablePagination from './tablePagination';
import TableContainer from './tableContainer';
import TableElement from './tableElement';
import Loading from '../Loading';
import useGlobalProps from '../Hooks/useGlobalProps';
import {$prefixCls} from '../GlobalContext/constant';
import useFormatMessage from '../GlobalContext/useFormatMessage';
import localeJson from './lang';
import {DragResultProps} from './thElement';
import {SortBoxListItemProps} from "../SortBox";
import ScrollBar from "../ScrollBar";
import './index.scss';
import useResizeObserver from "../Utils/Hooks/useResizeObserver";

// 常量配置
interface TableConstDataProps {
    /** 页码 */
    page?: number;
    size?: number;
    sizeCom?: number | null;
    search?: Anyjson | string;
    url?: string;
    orderTypeArr?: OrderType[];
    orderFieldArr?: string[];
    selectFilterCom?: string[];
    data?: Anyjson | [];

    /** 用来判断加载更多请求是否放在表格里面 */
    loadMoreUrl?: any;
    /** 第一次初始化 */
    initReq?: boolean;
    /** 表格数据 */
    historyData?: any[];
    /** 请求定时器 */
    reqTimer?: any;
    /** 所有表头对象 */
    headDataJson?: any;
    /** loading定时器 */
    loadingTimer?: any;
    /** 表头配置 */
    headDataConfig: HeadDataConfigProps;
    /** searchKey匹配字段,用来本地搜索 */
    searchKeyName?: string[];
    /**
     * 本地搜索过滤事件回调 true符合条件,false过滤数据
     * item当前行数据
     * condition条件
     *  search: 查询条件
     *  filter: 过滤条件
     */
    filterSearchCallback?: (item: any, condition: { search?: any; filter?: any }) => boolean;
    /** 判断组件是否销毁 */
    isDestroy?: boolean;
    /** 接口错误回调
     * 返回true,走组件内部错误处理
     * 不返回或者返回false，走外部逻辑
     * */
    onError?: (err: any) => Promise<boolean | void> | (boolean | void);
    /** 虚拟滚动 嵌套表格不适用 */
    virtual?: boolean;
    /** 是否嵌套 */
    expandable?: Function;
}

const Table: FunctionComponent<TableProps> = (propsInit: TableProps) => {
    const props: TableProps = useGlobalProps<TableProps>(propsInit, 'Table');
    // 判断浏览器
    const Browser = GetBrowserClass();
    if (Browser === 'ie') {
        // IE浏览器没有固定列
        props.fixedColumn = false;
    }
    const {
        className,
        style,
        url,
        ctx,
        emptyProps,
        method = 'Get',
        data,
        page = 1,
        size = 10,
        sizeArr = [10, 20, 50, 100],
        search,
        pagination = true,
        paginationType = 'complex',
        flippingArrow,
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
        fixedColumn = true,
        dragColumn = true,
        dragRow,
        formatter,
        lineHeight = 48,
        lineWidth = 80,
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
        beyondText = true,
        tipMaxWidth = 500,
        loading,
        defaultSortValue,
        defaultFilterValue,
        searchKeyName,
        filterSearchCallback,
        onClickRow,
        rowClassMapping,
        getPopupContainer,
        onSort,
        onError,
        refreshInside = props.url ? true : false,
        checkCount = props.check ? true : false,
        onDragRow,
        virtual = false,
        columnsInfoEvent,
        onRefreshCallback
    } = props;
    const intl = useFormatMessage('Table', localeJson);
    const dayNum: number = props.expirationTime ? (props.expirationTime === 0 ? 100000000 : props.expirationTime) : 7; // 过期天数
    const [pageCom, setPageCom] = useState<number | null>(props.page !== undefined ? props.page : 1); // 页数
    const [sizeCom, setSizeCom] = useState<number | null>(null); // 每页条数
    const [sizeArrCom, setSizeArrCom] = useState<number[]>(sizeArr); // 每页条数数组
    const [total, setTotal] = useState<number>(0); // 总数
    const [rowData, setRowData] = useState<any[]>([]); // 当前页数据
    const [rowDataJson, setRowDataJson] = useState<any>({}); // 当前页数据对象
    const [totalDataJson, setTotalDataJson] = useState<any>({}); // 数据总数对象--用来分页记录数据的
    const [orderTypeArr, setOrderTypeArr] = useState<OrderType[]>(Object.values(defaultSortValue || {})); // 排序类型
    const [orderFieldArr, setOrderFieldArr] = useState<string[]>(Object.keys(defaultSortValue || {})); // 排序字段
    const [headSelectStatus, setHeadSelectStatus] = useState<SelectStatus>('not'); // 表格头复选框状态
    const [checkJson, setCheckJson] = useState<Anyjson>({}); // 多选 选中的数据
    const [radioValue, setRadioValue] = useState<any>(); // 单选 选中的数据
    const [disabledJson, setDisabledJson] = useState<Anyjson>({}); // 禁用对象
    const [originalHead, setOriginalHead] = useState<any>({}); // 接口原数据表头json
    const [showHeadList, setShowHeadList] = useState<HeadDataProps[]>([]); // 显示列下拉值 所有头部的配置
    const [headDataCom, setHeadDataCom] = useState<HeadDataProps[]>([]); // 表格当前显示列 集合本地数据
    const [selectFilterCom, setSelectFilterCom] = useState<any>({...defaultFilterValue}); // 过滤值
    const [loadState, setLoadState] = useState<boolean>(true); // 加载进度条状态
    const [loadMoreUrl, setLoadMoreUrl] = useState<boolean>(false);
    const [reqId] = useState<string>(Math.random().toString());
    const [refreshCom, setRefreshCom] = useState<any>();
    const [tableMinWidth, setTableMinWidth] = useState<number>(0); // 表格最小width
    const [posFixed, setPosFixed] = useState<PosFixedProps>({}); // 固定位置
    const [headDataConfig, setHeadDataConfig] = useState<HeadDataConfigProps>({}); // 表头配置
    const [virtualCom, setVirtualCom] = useState<boolean>(false);
    const [virtualIndex, setVirtualIndex] = useState<[number, number]>([0, 0]);
    const [scrollTop, setScrollTop] = useState<number>(0);
    const [resizePaginationLine, setResizePaginationLine] = useState<string>();
    const containerRef: any = useRef(); // 表格内容高度
    const tableRef: any = useRef(); // 表格
    const tableEleRef: any = useRef(); // 表格元素
    const constData = useRef<TableConstDataProps>({
        page: props.page !== undefined ? props.page : 1,
        headDataConfig: {}
    }); // 存储常量

    useResizeObserver({
        dom: tableRef.current,
        cb: () => changeResize()
    });

    constData.current.loadMoreUrl = loadMore && url; // 用来判断加载更多请求是否放在表格里面
    constData.current.search = search;
    constData.current.url = url;
    constData.current.orderTypeArr = orderTypeArr;
    constData.current.orderFieldArr = orderFieldArr;
    constData.current.selectFilterCom = selectFilterCom;
    constData.current.data = data;
    constData.current.searchKeyName = searchKeyName;
    constData.current.filterSearchCallback = filterSearchCallback;
    constData.current.onError = onError;
    constData.current.sizeCom = sizeCom;
    constData.current.virtual = virtual;
    constData.current.expandable = expandable;

    useEffect(() => {
        return () => {
            constData.current.isDestroy = true;
            clearTimeout(constData.current.reqTimer);
            clearTimeout(constData.current.loadingTimer);
            Cancel(reqId);
        };
    }, []);

    useEffect(() => {
        if (loading !== undefined) {
            clearTimeout(constData.current.loadingTimer);
            constData.current.loadingTimer = setTimeout(() => {
                setLoadState(loading);
            }, 50);
        }
    }, [loading]);

    useEffect(() => {
        setLoadMoreUrl(Boolean(loadMore && url));
    }, [loadMore, url]);

    // 监听page
    useEffect(() => {
        if (props.page !== undefined) {
            handPage(props.page);
        }
    }, [page]);

    // 自动计算表格一页展示条数
    useEffect(() => {
        if (!autoSize) return handSize(size);
        if (props.size) {
            handSize(size);
        } else {
            if (containerRef && containerRef.current) {
                const columnsNUmber: number = getVisibleWinNum();
                if (sizeArr.indexOf(columnsNUmber) === -1) {
                    sizeArr.unshift(columnsNUmber);
                    // 数组排序
                    sizeArr.sort((a: number, b: number) => {
                        return a - b;
                    });
                    setSizeArrCom([...sizeArr]);
                }
                handSize(columnsNUmber);
            }
        }
    }, [size, autoSize]);

    // 处理表格头部
    useEffect(() => {
        if (props.headData !== undefined) {
            handInitHead(headData, false);
        }
    }, [headData]);

    // 设置总数对象
    useEffect(() => {
        if (data) {
            constData.current.historyData = [];
            const dataHand = handLocalData();
            const handTotalDataJson = ArrayToObject(rowKey, dataHand);
            setTotalDataJson(handTotalDataJson);
            setRefreshCom(Math.random());
        }
    }, [data]);

    useEffect(() => {
        // 第一次初始化不设置
        if (!constData.current.initReq) return;
        handPage(1);
        constData.current.historyData = [];
    }, [search, url]);

    useEffect(() => {
        if (constData.current.loadMoreUrl) {
            constData.current.historyData = [];
            handPage(1);
        } else {
            setRefreshCom(Math.random());
        }
    }, [refresh]);

    // 表格数据获取赋值
    useEffect(() => {
        clearTimeout(constData.current.reqTimer);
        if (constData.current.url) Cancel(reqId);
        constData.current.reqTimer = setTimeout(() => {
            constData.current.initReq = true;
            if (constData.current.url) {
                // 提交参数
                let postBody: any = {};
                if (pagination) {
                    if (constData.current.page === null || constData.current.size === null) return;
                    postBody.size = constData.current.size;
                    postBody.page = constData.current.page;
                }
                if (orderFieldArr.length > 0) {
                    postBody.orderField = orderFieldArr;
                    postBody.orderType = orderTypeArr;
                    // 单个排序
                    if (props.sortTableRadio) {
                        postBody.orderField = orderFieldArr[0];
                        postBody.orderType = orderTypeArr[0];
                    }
                }
                if (selectFilterCom && Object.keys(selectFilterCom).length > 0) {
                    const filterValue = handFilterReq();
                    if (Object.keys(filterValue).length > 0) postBody.filter = filterValue;
                }
                if (constData.current.search) {
                    if (typeof constData.current.search === 'object') {
                        postBody = {...postBody, ...constData.current.search};
                    }
                }
                const obj: ReqProps = {url: constData.current.url!, ctx, method, data: postBody};
                // get 请求
                if (method === 'Get') {
                    if (paramsCallback) {
                        paramsCallback(obj, (handObj: ReqProps) => {
                            const handUrl: string = handGetReqParams(handObj);
                            requestData({...handObj, url: handUrl, ctx, method});
                        });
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
                        });
                    else requestData(obj);
                }
            }
            if (constData.current.data) {
                let dataT: any[] = handLocalData();
                dataT = filterSearchData(dataT); // 过滤数据
                if (pagination) {
                    if (constData.current.page === null || constData.current.size === null) return;
                    // 分页
                    const sliceData = dataT.slice(
                        (constData.current.page! - 1) * constData.current.size!,
                        (constData.current.page! - 1) * constData.current.size! + constData.current.size!
                    );
                    setNowPageData(sliceData);
                    setTotal(dataT.length);
                } else {
                    // 不分页
                    setNowPageData(dataT);
                }
                if (props.loading === undefined) setLoadState(false);
            }
        }, 50);
    }, [refreshCom]);

    // 单选赋值默认值
    useEffect(() => {
        if (radioDefaultValue !== undefined && radioDefaultValue !== radioValue) {
            setRadioValue(radioDefaultValue);
        }
    }, [radioDefaultValue]);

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
    }, [checkDefaultValue]);

    // 设置禁用对象
    useEffect(() => {
        if (disabledArr) {
            const json: Anyjson = {};
            for (let i = 0, l = disabledArr.length; i < l; i++) {
                const item = disabledArr[i] as string;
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
                        num++;
                    }
                }
            }
            if (num === 0) {
                // 全不选
                return setHeadSelectStatus('not');
            }
            if (num === numTotal) {
                // 全选
                return setHeadSelectStatus('all');
            }
            if (num < numTotal) {
                // 半选
                return setHeadSelectStatus('half');
            }
        }
    }, [checkJson, rowData, disabledJson]);

    // 计算表格虚拟滚动
    useEffect(() => {
        handleVirtualizedIndex()
    }, [virtual, rowData, expandable])

    // 表格更新计算是否有滚动条
    useEffect(() => {
        tableBoxScroll({target: containerRef.current});
    });

    // 可视化窗口显示条数 / 第一次显示条数
    const getVisibleWinNum = () => {
        if (!containerRef.current) return size;
        let height: number = containerRef.current.clientHeight - 48;
        if (props.loadMore) height -= lineHeight;
        let num: number = Math.floor(height / lineHeight);
        /*// 取余大于0.5，加一条
        const numRemainder = height % lineHeight / lineHeight;
        if (numRemainder > 0.5) num += 1;*/
        const columnsNUmber: number = num < 1 ? size : num;
        return columnsNUmber;
    }

    /** 设置size */
    const handSize = (num: number) => {
        constData.current.size = num;
        setSizeCom(num);
        setRefreshCom(Math.random());
    };

    /**
     * 处理page
     * */
    const handPage = (num: number) => {
        constData.current.page = num;
        setPageCom(num);
        setRefreshCom(Math.random());
    };

    /** 处理本地data */
    const handLocalData = () => {
        let dataT: any = [];
        if (constData.current.data instanceof Array) {
            dataT = constData.current.data;
        } else {
            dataT = constData.current.data?.list;
        }
        return dataT;
    };

    /** 本地数据过滤搜索数据 */
    const filterSearchData = (arr: any[]) => {
        const filterKeys = Object.keys(constData.current.selectFilterCom || {});
        const handArr: any[] = [];
        for (let i = 0, l = arr.length; i < l; i++) {
            const item = arr[i];
            let bol = true;
            if (constData.current.filterSearchCallback) {
                // 自定义过滤方法
                bol = constData.current.filterSearchCallback(item, {
                    search: constData.current.search,
                    filter: constData.current.selectFilterCom
                });
            } else {
                // 过滤条件
                for (let j = 0, k = filterKeys.length; j < k; j++) {
                    const name: any = filterKeys[j];
                    const filterVal = constData.current.selectFilterCom![name];
                    const val = item[name];
                    // 不满足当前过滤的数据,过滤掉
                    if (filterVal.length > 0 && filterVal.indexOf(val) === -1) {
                        bol = false;
                        continue;
                    }
                }
                // 搜索条件
                if (bol) {
                    bol = handLocalSearch(item);
                }
            }
            if (bol) handArr.push(item);
        }
        return handArr;
    };

    /** 处理本地搜索, 返回true满足搜索条件 */
    const handLocalSearch = (item: any) => {
        let searchKey: any;
        if (
            constData.current.search &&
            typeof constData.current.search !== 'string' &&
            constData.current.search.searchKey
        ) {
            searchKey = constData.current.search.searchKey;
        }
        if (searchKey !== undefined && constData.current.searchKeyName && constData.current.searchKeyName.length > 0) {
            for (let i = 0, l = constData.current.searchKeyName.length; i < l; i++) {
                const name = constData.current.searchKeyName[i];
                const nameVal = item[name];
                if (nameVal.indexOf(searchKey) !== -1) {
                    // 存在一项就满足
                    return true;
                }
            }
        } else {
            return true;
        }
        return false;
    };

    /** 本地显示列key */
    const getTableHeadKey = (): string => {
        // 自定义key
        if (props.tableKey) {
            return props.tableKey;
        }
        // 本地数据
        if (props.data) {
            return window.location.origin + window.location.pathname + window.location.hash;
        }
        // url
        if (props.url) {
            return `${props.url}_${props.method || 'Get'}`;
        }
        return '';
    };

    /** 获取储存的表头列 */
    const getLocalStorageHeadCom = () => {
        if (props.rememberColumns === false) return {} as HeadLocalStorageItem;
        const json: HeadLocalStorageItem = getLocalStorageSelectHead(getTableHeadKey(), dayNum);
        return json;
    };

    /**
     * 设置本地表格列
     *
     * */
    const setLocalStorageHeadCom = (obj: SetLocalStorageProps) => {
        if (props.rememberColumns === false) return;
        const localStorageData: HeadLocalStorageItem = getLocalStorageHeadCom();
        const json: HeadLocalStorageItem = {
            headName: localStorageData.headName || {},
            headDataConfig: localStorageData.headDataConfig || {},
            storageTime: new Date().getTime(),
            validity: dayNum * (60 * 60 * 24)
        };
        // 设置固定列
        if (obj.setFixed) {
            const selectHeadJson = ArrayToObject('name', obj.headArr || []);
            for (let i = 0, l = showHeadList.length; i < l; i++) {
                const item: HeadDataProps = showHeadList[i];
                const name: string = item.name || '';
                json.headName[name] = false;
                if (selectHeadJson[name]) {
                    json.headName[name] = true;
                }
            }
        }
        // 设置拖动列
        if (obj.setDrag) {
            json.headDataConfig = obj.headDataConfig || {};
        }
        setLocalStorageSelectHead(getTableHeadKey(), json);
    };

    /**
     * 处理表格列是否显示
     * @param item {HeadDataProps} 当前列
     * @param showHeadArr {HeadDataProps[]} 显示列与本地数据集合
     * @param localHead {HeadLocalStorageItem} 本地显示列数据
     * */
    const handHeadShow = (item: HeadDataProps, showHeadArr: HeadDataProps[], localHead: HeadLocalStorageItem) => {
        if (showColumns === false) {
            // 如果不显示选择列,全部显示
            showHeadArr.push(item);
            return;
        }
        if (props.rememberColumns === false) {
            // 不记住列
            if (item.selected) showHeadArr.push(item);
        } else {
            // 记住列
            const nameSelectJson: { [name: string]: boolean } = localHead.headName || {};
            const name: string = item.name || '';
            const nameSelect = nameSelectJson[name];
            if (nameSelect !== undefined) {
                // 存在本地选择列里面,选中添加到显示列
                if (nameSelect) showHeadArr.push(item);
            } else {
                // 不存在本地选择列里面,当前选中,则添加进去
                if (item.selected) showHeadArr.push(item);
            }
        }
    };

    /** 处理序号 */
    const handSerial = (arr: HeadDataProps[]) => {
        const defaultVal: HeadDataProps = {
            label: intl({id: 'serial'}), // 序号
            selected: true,
            width: props.radio || props.check || props.expandable ? 45 : 55,
            fixed: 'left',
            align: 'center',
            className: 'table-serial-number',
            name: 'table-serial-number',
            sort: false,
            filter: false,
            render: (row: any, item?: any, val?: any, index?: number, rowIndex?: number) => {
                return Number(rowIndex) + 1;
            }
        };
        if (props.serialNumber) {
            if (typeof props.serialNumber === 'boolean') {
                arr.unshift(defaultVal);
            } else {
                arr.unshift({...defaultVal, ...props.serialNumber});
            }
        }
    };

    const columnsInfoEventCom = (arr: HeadDataProps[]) => {
        if (!columnsInfoEvent) return;
        columnsInfoEvent(arr);
    }

    /**
     * 初始化设置表头
     * @param arr {(HeadDataProps | HeadDataReqProps)[]} 表头数据
     * @param bol {boolean} true请求表头
     * */
    const handInitHead = (arr: HeadDataProps[], bol: boolean) => {
        const headShowArr: HeadDataProps[] = []; // 表格显示列
        const headArr: HeadDataProps[] = []; // 显示列列表
        const json: { [name: string]: HeadDataProps } = {};
        const localHead: HeadLocalStorageItem = getLocalStorageHeadCom();
        constData.current.headDataConfig = localHead.headDataConfig || {};
        for (let i = 0, l = arr.length; i < l; i++) {
            const item: HeadDataProps = arr[i];
            const name: string = item.name || '';
            if (typeof item.width === 'number') item.width = `${item.width}px`;
            if (!bol) item.orderNum = i;
            handHeadShow(item, headShowArr, localHead);
            headArr.push(item);
            json[name] = item;
        }
        if (bol) {
            headShowArr.sort((a: HeadDataProps, b: HeadDataProps) => {
                return Number(a.orderNum) - Number(b.orderNum);
            });
            headArr.sort((a: HeadDataProps, b: HeadDataProps) => {
                return Number(a.orderNum) - Number(b.orderNum);
            });
        }
        handSerial(headShowArr); // 处理序号
        handHeadDataCom(headShowArr); // 处理显示列宽度
        setHeadDataCom(headShowArr); // 表格当前显示列 集合本地数据
        columnsInfoEventCom(headShowArr);
        setShowHeadList(headArr); // 显示列下拉值 所有头部的配置
        setHeadDataConfig({...constData.current.headDataConfig});
        constData.current.headDataJson = json;
    };

    // 计算左边的差量
    const handLeftWidth = (): number => {
        let leftNum: number = 0;
        // 复选
        if (props.check) {
            leftNum += 48;
        }
        // 单选
        if (props.radio) {
            if (props.check) {
                leftNum += 32;
            } else {
                leftNum += 48;
            }
        }
        // 嵌套
        if (props.expandable) {
            if (props.check || props.radio) {
                leftNum += 32;
            } else {
                leftNum += 48;
            }
        }
        return leftNum;
    };

    // 计算右边的差量
    const handRightWidth = (): number => {
        let rightNum: number = 0;
        // 显示列宽度 拖拽
        if (props.showColumns === 'inside' || props.showColumns === undefined || props.dragRow) {
            rightNum += 53;
        }
        // 操作列
        if (props.operate) {
            if (props.operate.width) {
                rightNum += getStringInNumber(props.operate.width);
            } else {
                if (props.operate.operateBtnRender) {
                    if (props.dragRow) {
                        rightNum += 145;
                    } else {
                        rightNum += (rightNum === 0 ? 158 : 105);
                    }
                } else {
                    rightNum += lineWidth; // 自定义操作, 补偿一个最小的宽度
                }
            }
        }
        return rightNum;
    };

    // 获取宽度
    const getWidth = (item: HeadDataProps): string | number => {
        let w: string | number = item.width || '';
        const name = item.name || '';
        const wDrag = constData.current.headDataConfig[name] && constData.current.headDataConfig[name].width;
        if (wDrag) w = wDrag;
        return w;
    };

    /**
     * 处理显示列宽度
     * */
    const handHeadDataCom = (arr: HeadDataProps[]) => {
        // 左侧定位数组
        const leftArr: HeadDataProps[] = [];
        // 右侧定位数组
        const rightArr: HeadDataProps[] = [];
        // 表格最小宽度
        let tableMinWidth: number = 0;
        // 左边差量
        const leftWidth: number = handLeftWidth();
        tableMinWidth += leftWidth;
        // 右边差量
        const rightWidth: number = handRightWidth();
        tableMinWidth += rightWidth;
        const posJson: PosFixedProps = {
            leftBol: false,
            rightBol: false
        };
        // 显示列
        for (let i = 0, l = arr.length; i < l; i++) {
            const item: HeadDataProps = arr[i];
            let itemWidth: number = 0;
            const handW: string | number = getWidth(item); // 获取宽度,有拖动过后宽度,就用拖动的
            if (handW) {
                itemWidth = getStringInNumber(handW);
                tableMinWidth += itemWidth;
            } else {
                tableMinWidth += lineWidth;
            }
            if (item.fixed === 'left' && item.width) {
                // 固定列必须具有宽度
                leftArr.push(item);
            }
            if (item.fixed === 'right' && item.width) {
                // 固定列必须具有宽度
                rightArr.push(item);
            }
        }
        if (leftArr.length > 0) {
            posJson.leftBol = true;
            // 左边定位位置
            let leftOps: number = leftWidth;
            for (let i = 0, l = leftArr.length; i < l; i++) {
                const item: HeadDataProps = leftArr[i];
                if (item.width) {
                    const handW: string | number = getWidth(item); // 获取宽度,有拖动过后宽度,就用拖动的
                    const itemWidth = getStringInNumber(handW);
                    item.paraui_left_width = leftOps;
                    leftOps += itemWidth;
                    // 最后一个
                    if (i === leftArr.length - 1) {
                        item.paraui_fixed_left_last = true;
                    } else {
                        item.paraui_fixed_left_last = false;
                    }
                }
            }
        }
        if (rightArr.length > 0) {
            posJson.rightBol = true;
            // 右边定位位置
            let rightOps: number = rightWidth;
            for (let i = rightArr.length - 1; i >= 0; i--) {
                const item: HeadDataProps = rightArr[i];
                if (item.width) {
                    const handW: string | number = getWidth(item); // 获取宽度,有拖动过后宽度,就用拖动的
                    const itemWidth = getStringInNumber(handW);
                    item.paraui_right_width = rightOps;
                    rightOps += itemWidth;
                    // 第一个
                    if (i === 0) {
                        item.paraui_fixed_right_first = true;
                    } else {
                        item.paraui_fixed_right_first = false;
                    }
                }
            }
        }
        setTableMinWidth(tableMinWidth); // 表格最小宽度
        setPosFixed(posJson); // 定位信息
    };

    /**
     * 处理过滤请求数据
     * */
    const handFilterReq = () => {
        const json: any = {};
        const arr = Object.keys(selectFilterCom);
        const headDataJson = constData.current.headDataJson || {};
        for (let i = 0, l = arr.length; i < l; i++) {
            const name: string = arr[i];
            const itemValue: any[] = selectFilterCom[name];
            if (itemValue.length === 0) continue; // 未选择的过滤项不参与请求
            const item = headDataJson[name];
            if (item && item.filterRadio) {
                json[name] = itemValue[0];
            } else {
                json[name] = itemValue;
            }
        }
        return json;
    };

    /**
     * 发送请求
     * @param obj {ReqProps} 请求信息
     */
    const requestData = async (obj: ReqProps) => {
        obj.uuid = reqId;
        if (props.loading === undefined) setLoadState(true);
        let {data, err}: any = await requestFunc(obj);
        if (constData.current.isDestroy) return;
        if (err) {
            if (props.loading === undefined) setLoadState(false);
            // cancel的接口 不清除上次展示的数据
            if (!err.__CANCEL__) {
                let onErrorFlag: boolean | void = false;
                if (constData.current.onError) {
                    onErrorFlag = await constData.current.onError(err);
                }
                if (!onErrorFlag) return;
                setRowData([]);
                setTotal(0);
                setRowDataJson({});
            }
            return false;
        }
        if (requestCallback) {
            requestCallback(data, (handData: any) => {
                if (handData) {
                    if (handData.data) handData = handData.data;
                    handReqData(handData);
                    if (props.loading === undefined) setLoadState(false);
                }
            });
        } else {
            if (data.data) data = data.data;
            handReqData(data);
            if (props.loading === undefined) setLoadState(false);
        }
    };

    /**
     * 设置请求数据
     * @param data {any} 请求信息
     */
    const handReqData = (data: any) => {
        if (data.columns && props.headData === undefined) {
            const str: any = JSON.stringify(data.columns);
            if (str !== JSON.stringify(originalHead)) {
                setOriginalHead(data.columns);
                const arr: string[] = Object.keys(data.columns);
                const headDataArr: HeadDataProps[] = []; // 表头数据
                for (let i = 0, l = arr.length; i < l; i++) {
                    const key: string = arr[i];
                    const item: HeadDataReqProps = data.columns[key];
                    item.name = key;
                    item.label = item.displayName;
                    item.filter = item.filterFlag;
                    item.filterRadio = item.filterRadioFlag;
                    item.sort = item.orderFlag;
                    item.selected = item.selectedFlag;
                    item.width = item.width;
                    headDataArr.push(item);
                }
                handInitHead(headDataArr, true);
            }
        }
        if (pagination) {
            // 分页 data是对象
            setNowPageData(data.list || []);
            setTotal(data.total);
            if (data.page !== undefined && data.page !== null) {
                constData.current.page = Number(data.page);
                setPageCom(Number(data.page));
            }
        } else {
            let handData1: any[] = [];
            if (data instanceof Array) {
                handData1 = data;
            } else {
                handData1 = data.list || [];
            }
            setNowPageData(handData1);
        }
    };

    /**
     * 设置当前页数据
     * @param nowPageData {any} 当前页数据
     */
    const setNowPageData = (nowPageData: any) => {
        // 加载更多请求放在里面
        if (constData.current.loadMoreUrl) {
            const historyData: any[] = constData.current.historyData || [];
            if (historyData.length > 0) {
                nowPageData = [...historyData, ...nowPageData];
            }
        }
        const handDataJson = ArrayToObject(rowKey, nowPageData);
        constData.current.historyData = nowPageData;
        setRowDataJson(handDataJson);
        setRowData(nowPageData);
        // 设置总数对象
        if (url) {
            setTotalDataJson({...totalDataJson, ...handDataJson});
        }
    };

    /**
     * 改变页数
     * @param num {number | undefined} 页数
     */
    const changePage = (num: number | undefined) => {
        if (num !== undefined) handPage(num);
        clearCheckValue();
    };

    /**
     * 改变每页条数
     * @param num {number | undefined} 条数
     */
    const changeRowsPerPage = (num: number | undefined) => {
        if (num !== undefined) handSize(num);
        handPage(1);
        clearCheckValue();
    };

    /**
     * 加载更多,点击改变分页
     */
    const changePageMore = (num?: number) => {
        const pageHnad: number = num ? num : Number(pageCom) + 1;
        handPage(pageHnad);
    };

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
        constData.current.orderFieldArr = orderFieldArrHand;
        constData.current.orderTypeArr = orderTypeArrHand;
        // 只试用与本地数据
        if (onSort) onSort({orderField: orderFieldArrHand, orderType: orderTypeArrHand});
        if (constData.current.loadMoreUrl) {
            constData.current.historyData = [];
            handPage(1);
        }
        setRefreshCom(Math.random());
    };

    /**
     * 处理复选框往外抛值
     * @param json 当前选中值
     */
    const handCheckValue = (json: any) => {
        if (props.checkDefaultValue === undefined) setCheckJson({...json});
        const arr = Object.keys(json);
        if (setCheck) {
            const selectData = [];
            for (let i = 0, l = arr.length; i < l; i++) {
                if (totalDataJson[arr[i]]) selectData.push(totalDataJson[arr[i]]);
            }
            setCheck(arr, selectData);
        }
    };

    /**
     * 复选框 - 全选 / 全不选
     * @param event 选择的元素
     * @param bol 全选 / 全不选
     */
    const setAllCheck = (event: React.ChangeEvent<HTMLInputElement>, bol: boolean) => {
        // 存在checkDefaultValue, {...checkJson}解决直接使用checkJson, 复选框会一闪
        // 不存在checkDefaultValue,内部直接记录状态
        const checkJsonDeep = props.checkDefaultValue !== undefined ? {...checkJson} : checkJson;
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
    };

    /**
     * 复选框 - 选择
     * @param event 选择的元素
     * @param bol  选 / 不选
     * @param key 当前行key
     */
    const selectCheck = (event: React.ChangeEvent<HTMLInputElement>, bol: boolean, key: any) => {
        // 存在checkDefaultValue, {...checkJson}解决直接使用checkJson, 复选框会一闪
        // 不存在checkDefaultValue,内部直接记录状态
        const checkJsonDeep = props.checkDefaultValue !== undefined ? {...checkJson} : checkJson;
        checkJsonDeep[key] = bol;
        if (checkJsonDeep[key] === false) delete checkJsonDeep[key]; // 确保json里面的数据都是选中的
        handCheckValue(checkJsonDeep);
    };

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
            setCheckJson({});
            handCheckValue({});
        }
    };

    /**
     * 改变选择列
     * @param arr {HeadDataProps[]} 当前显示列
     * @param item 当前点击项
     * @param isRest 是否重置
     * */
    const changeSelectHead = (arr: HeadDataProps[], item: any, isRest?: boolean) => {
        handHeadDataCom(arr);
        setHeadDataCom(arr);
        columnsInfoEventCom(arr);
        const obj: SetLocalStorageProps = {
            setFixed: true,
            headArr: arr
        };
        if (isRest) {
            obj.setDrag = true;
            obj.headDataConfig = {};
        }
        // 本地记住选择列
        setLocalStorageHeadCom(obj);
        onClickColumns && onClickColumns(arr, item);
    };

    /**
     * 改变显示列 bol true重置
     * @param headShowArr 当前显示列
     * @param bol  重置
     * @param item  当前点击项
     */
    const changeShowList = (headShowArr: any, bol?: boolean, item?: any) => {
        if (bol) {
            constData.current.headDataConfig = {};
            setHeadDataConfig({}); // 重置拖拽列
            const arr: any[] = [];
            const arrShow = [...showHeadList];
            handSerial(arrShow);
            for (let i = 0, l = arrShow.length; i < l; i++) {
                const item: any = arrShow[i];
                if (item && item.selected) {
                    // 当前显示字段
                    arr.push(item);
                }
            }
            changeSelectHead(arr, item, true);
            return;
        }
        headShowArr.sort((a: HeadDataProps, b: HeadDataProps) => {
            return Number(a.orderNum) - Number(b.orderNum);
        });
        const headShowArrHand: any[] = [...headShowArr];
        changeSelectHead(headShowArrHand, item);
    };

    /**
     * 改变过滤
     */
    const changeFilter = (val: any) => {
        constData.current.selectFilterCom = DeepClone(val);
        setSelectFilterCom(DeepClone(val));
        handPage(1);
    };

    /** 改变拖拽列width */
    const changeColumnWidth = (headCell: HeadDataProps, result: DragResultProps) => {
        const name = headCell.name || '';
        constData.current.headDataConfig[name] = {
            width: result.width
        };
        setHeadDataConfig({...constData.current.headDataConfig}); // 设置表格列配置,被拖动的width
        handHeadDataCom([...headDataCom]); // 重新计算表格的最小宽度
        // 本地记住拖动列宽度
        setLocalStorageHeadCom({
            headDataConfig: constData.current.headDataConfig,
            setDrag: true
        });
    };

    /** 数组交换位置 */
    const moveElementToNthPosition = (arr: SortBoxListItemProps[], indexA: number, indexB: number) => {
        // 使用splice方法移除索引a处的元素，并将其存储在变量element中
        const element = arr.splice(indexA, 1)[0];
        // 在索引n处插入被移除的元素
        arr.splice(indexB, 0, element);
        return arr;
    }

    /** 拖动行 */
    const onDragRowCom = async (evt: any) => {
        if (evt.oldIndex === evt.newIndex) return;
        const newList: SortBoxListItemProps[] = [...(rowData || [])];
        moveElementToNthPosition(newList, evt.oldIndex, evt.newIndex);
        const bol = await onDragRow?.(newList, evt);
        if (!bol) setRowData(newList);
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
                rowKey={rowKey}
                fixedTable={fixedTable}
                fixedColumn={fixedColumn}
                posFixed={posFixed}
                beyondText={beyondText}
                lineWidth={lineWidth}
                dragColumn={dragColumn}
                dragRow={dragRow}
                headDataConfig={headDataConfig}
                tipMaxWidth={tipMaxWidth}
                changeColumnWidth={changeColumnWidth}
                getPopupContainer={getPopupContainer}
            />
        );
    }, [
        totalDataJson,
        showColumns,
        rowKey,
        rowData,
        checkJson,
        disabledJson,
        orderTypeArr,
        orderFieldArr,
        sortTable,
        filter,
        expandable,
        check,
        headSelectStatus,
        radio,
        align,
        showHeadList,
        headDataCom,
        selectFilterCom,
        operate,
        onClickColumns,
        sortTableRadio,
        fixedTable,
        posFixed,
        beyondText,
        fixedColumn,
        lineWidth,
        dragColumn,
        dragRow,
        headDataConfig,
        getPopupContainer,
        onSort,
        tipMaxWidth
    ]);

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
                onRefresh={() => {
                    onRefreshCallback?.('empty');
                    setRefreshCom(Math.random());
                    clearCheckValue();
                }}
                posFixed={posFixed}
                beyondText={beyondText}
                fixedColumn={fixedColumn}
                fixedTable={fixedTable}
                onClickRow={onClickRow}
                rowClassMapping={rowClassMapping}
                tipMaxWidth={tipMaxWidth}
                lineHeight={lineHeight}
                dragRow={dragRow}
                onDragRow={onDragRowCom}
                virtualIndex={virtualIndex}
                virtual={virtualCom}
            />
        );
    }, [
        showColumns,
        formatter,
        rowKey,
        rowData,
        headDataCom,
        expandable,
        check,
        radio,
        checkJson,
        sortTable,
        orderTypeArr,
        orderFieldArr,
        radioValue,
        disabledJson,
        align,
        tableCell,
        operate,
        setRadio,
        setCheck,
        totalDataJson,
        loadMore,
        loadMoreRender,
        onClickMore,
        total,
        pageCom,
        sizeCom,
        loadMoreUrl,
        expandValue,
        expandMultiple,
        disabledExpand,
        onExpand,
        defaultExpandAllRows,
        loadState,
        emptyProps,
        url,
        disabledArrStatus,
        posFixed,
        beyondText,
        fixedTable,
        fixedColumn,
        onClickRow,
        rowClassMapping,
        tipMaxWidth,
        lineHeight,
        dragRow,
        onDragRow,
        virtualIndex,
        virtual,
        virtualCom,
        onRefreshCallback
    ]);

    // 表格分页memo
    const TablePaginationMemo = useMemo(() => {
        if (constData.current.page === null || constData.current.size === null || loadMore) return;
        return (
            pagination && (
                <TablePagination
                    paginationType={paginationType}
                    flippingArrow={flippingArrow}
                    autoPagination={autoPagination}
                    total={total}
                    page={pageCom!}
                    currentRowsPerPage={sizeCom!}
                    rowsPerPage={sizeArrCom}
                    changePage={changePage}
                    changeRowsPerPage={changeRowsPerPage}
                    refreshInside={refreshInside}
                    checkCount={checkCount}
                    onRefresh={() => {
                        onRefreshCallback?.('refresh');
                        setRefreshCom(Math.random());
                        clearCheckValue();
                    }}
                    selectStatus={headSelectStatus}
                    selectAll={setAllCheck}
                    checkNumber={Object.keys(checkJson).length}
                    currentPageTotal={rowData.length}
                    resizePaginationLine={resizePaginationLine}
                />
            )
        );
    }, [
        total,
        pageCom,
        sizeCom,
        sizeArrCom,
        pagination,
        loadMore,
        autoPagination,
        paginationType,
        flippingArrow,
        refreshInside,
        checkCount,
        headSelectStatus,
        rowData,
        checkJson,
        disabledJson,
        totalDataJson,
        resizePaginationLine,
        onRefreshCallback
    ]);

    // 表格内容左右滚动
    const tableBoxScroll = (e: any) => {
        const dom: any = tableRef.current;
        const scrollDom: any = e.target;
        if (!dom || !scrollDom) return;
        dom.classList.remove('table-scroll-left', 'table-scroll-right', 'table-scroll-middle');
        if (scrollDom.scrollWidth <= scrollDom.clientWidth) return;
        // 最左边
        if (scrollDom.scrollLeft === 0) {
            dom.classList.add('table-scroll-left');
            return;
        }
        // 最右边
        if (scrollDom.scrollLeft + scrollDom.clientWidth === scrollDom.scrollWidth) {
            dom.classList.add('table-scroll-right');
            return;
        }
        dom.classList.add('table-scroll-middle');
    };

    // 改变屏幕大小
    const changeResize = () => {
        handleVirtualizedIndex();
        tableBoxScroll({target: containerRef.current});
        setResizePaginationLine(UUID());
    };

    // 计算虚拟列表滚动索引
    const handleVirtualizedIndex = () => {
        // 可视窗口显示条数
        const visibleWinNum: number = getVisibleWinNum();
        // 索引差量 上下10条
        const indexDiff: number = 10;
        // 每页显示条数 > 可视窗口显示条数 + 2倍索引差量 + 开启条数 开启虚拟滚动
        if (constData.current.virtual && !constData.current.expandable && Number(constData.current.sizeCom) > visibleWinNum + 2 * indexDiff) {
            setVirtualCom(true);
            // 最大滚动距离 超出说明到底部，定制向下滚动
            const maxScroll: number = tableEleRef.current.clientHeight - containerRef.current.clientHeight;
            if (containerRef.current.scrollTop >= maxScroll) { // 滚动到底部
                containerRef.current.scrollTop = maxScroll;
                setScrollTop(maxScroll);
            }
            setScrollTop(containerRef.current.scrollTop);
            const scrollDom = containerRef.current;
            // 上索引
            const topIndex: number = Math.floor(scrollDom.scrollTop / lineHeight);
            // 下索引
            const bottomIndex: number = topIndex + visibleWinNum + indexDiff;
            setVirtualIndex([topIndex, bottomIndex]);
        } else {
            setVirtualIndex([0, 0]);
            setVirtualCom(false); // 不显示虚拟滚动条
        }
    }

    // 渲染虚拟滚动条
    const handleVirtualScroll = () => {
        if (!virtualCom) return null;
        return (
            <ScrollBar
                style={{position: 'absolute', top: 0, right: 0, zIndex: 100}}
                scrollTotalLength={tableEleRef.current.clientHeight - containerRef.current.clientHeight}
                scrollLength={scrollTop}
                onScroll={(scrollH: number) => {
                    containerRef.current.scrollTop = scrollH;
                }}
            />
        )
    }

    // 处理class
    const handClass = (): string => {
        let str: string = `${$prefixCls}-table`;
        if (showColumns === 'inside') str += ` ${$prefixCls}-table-columns-inside`;
        if (pagination) str += ` ${$prefixCls}-table-pagination`;
        if (loadMore) str += ` ${$prefixCls}-table-load-more`;
        if (fixedTable) str += ` ${$prefixCls}-table-fixed-table`;
        if (fixedColumn) str += ` ${$prefixCls}-table-fixed-cloumn`;
        if (dragColumn) str += ` ${$prefixCls}-table-drag-column`;
        if (dragRow) str += ` ${$prefixCls}-table-drag-row`;
        if (check) str += ` ${$prefixCls}-table-check`;
        if (radio) str += ` ${$prefixCls}-table-radio`;
        if (expandable) str += ` ${$prefixCls}-table-expandable`;
        if (rowData.length === 0) str += ` ${$prefixCls}-table-no-data`;
        if (loadState) str += ` ${$prefixCls}-table-load`;
        if (virtualCom) str += ` ${$prefixCls}-virtual`;
        if (className) str += ` ${className}`;
        return str;
    };

    return (
        <div
            className={handClass()}
            style={style}
            ref={tableRef}
        >
            {/* 表格内容 */}
            <TableContainer
                className="table-contain"
                cRef={containerRef}
                onScroll={(e: any) => {
                    handleVirtualizedIndex();
                    tableBoxScroll(e)
                }}
            >
                <TableElement
                    cRef={tableEleRef}
                    fixedColumn={fixedColumn}
                    style={{minWidth: `${tableMinWidth}px`}}
                >
                    {/* 表格头部 */}
                    {TableHeadMemo}
                    {/* 表格内容 */}
                    {TableBodyMemo}
                </TableElement>
            </TableContainer>
            {handleVirtualScroll()}
            {/* loading */}
            {loadState && <Loading />}
            {/* 表格分页 */}
            {TablePaginationMemo}
        </div>
    );
};

export default Table;

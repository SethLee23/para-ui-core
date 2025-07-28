/**
 * @author linhd
 * @date 2022/7/20 11:22 AM
 * @description 选择器
 */
import React, {FunctionComponent, useEffect, useState, useRef} from 'react';
import {
    SelectorFieldConfigProps,
    SelectorProps,
    SelectorAnyJson,
    SelectorConstData,
    BreadcrumbsListItem,
    SearchFuncProps,
    SearchReqDataProps
} from './interface';
import SelectorMain from './selectorMain';
import SelectorData from './selectorData';
import {reqFunc, ReqFuncProps} from './util';
import {ArrayToObject, Cancel} from '@paraview/lib';
import useGlobalProps from '../Hooks/useGlobalProps';
import useFormatMessage from '../GlobalContext/useFormatMessage';
import {$prefixCls} from '../GlobalContext/constant';
import localeJson from '../Selector/lang';
import HelperText from "../HelperText";
import './index.scss';

export const handFieldConfig = (fieldConfig?: SelectorFieldConfigProps, rowKey?: string) => {
    const json: SelectorFieldConfigProps = {
        mainTitle: 'label',
        children: 'children',
        parentId: 'parentId',
        key: rowKey,
        type: 'type',
        ...fieldConfig
    };
    return json;
};

const Selector: FunctionComponent<SelectorProps> = (props: SelectorProps) => {
    const {
        className,
        style,
        rowKey = 'key',
        layout = 'lr',
        nodeMode = 'branch',
        selectMode,
        refresh,
        ctx,
        url,
        method = 'Get',
        value,
        defaultValue,
        data,
        pagination = false,
        size = 10,
        isLazy = false,
        isAllCheck = true,
        disabled,
        disabledChild,
        detail,
        detailRender,
        backDataFieldConfig,
        search,
        searchPlaceholder,
        searchTrigger = 'onChange',
        breadcrumbs = true,
        breadcrumbsSeparator,
        breadcrumbsHead,
        showbreadcrumbsHead = true,
        groupType,
        groupRange = 'search',
        emptyProps,
        selectRenderItem,
        selectRender,
        onChange,
        onSelect,
        onSearch,
        onRefresh,
        error = false,
        hideErrorDom= true,
        helperText = '',
        mainHeader
    } = useGlobalProps<SelectorProps>(props, 'Selector');
    const intl = useFormatMessage('Selector', localeJson);
    const fieldConfigHand: SelectorFieldConfigProps = handFieldConfig(props.fieldConfig, rowKey); // 字段配置,对应数据字段
    const selectorFieldConfigHand: SelectorFieldConfigProps = {...fieldConfigHand, ...backDataFieldConfig}; // 选中值字段配置,对应数据字段
    const [currentData, setCurrentData] = useState<SelectorAnyJson[]>([]); // 当前展示的数据
    const [loadMore, setLoadMore] = useState<boolean>(false); // 加载更多
    const [valueCom, setValueCom] = useState<SelectorAnyJson[]>([]); // 绑定的值
    const [valueJsonCom, setValueJsonCom] = useState<Record<string, SelectorAnyJson>>({}); // 绑定的值,json
    const [breadcrumbsList, setBreadcrumbsList] = useState<BreadcrumbsListItem[]>([]); // 面包屑
    const [searchLoading, setSearchLoading] = useState<boolean>(false); // 搜索loading
    const [searchVal, setSearchVal] = useState<{ val: string }>({val: ''}); // 搜索值
    const [searchList, setSearchList] = useState<SelectorAnyJson[]>([]); // 搜索数据
    const [searchLoadMore, setSearchLoadMore] = useState<boolean>(false); // 是否显示搜索的加载更多按钮
    const [loadingCom, setLoadingCom] = useState<boolean>(true);
    const [refreshCom, setRefreshCom] = useState<number>();
    const constData: React.MutableRefObject<SelectorConstData> = useRef<SelectorConstData>({
        /** 对象集合 所有的 */
        jsonData: {},
        /** 浅拷贝对象 所有的 */
        jsonDataCopy: {},
        /** 第一层数据 */
        oneDataList: [],
        /** 当前页数据源 本地数据为当前页所有的数据,请求数据为当前展示的数据 */
        currentSourceData: [],
        /** 当前选中值的mapping */
        selectValueJson: {},
        /** 面包屑数据 带根/搜索 */
        breadcrumbsList: [],
        /** 接口id */
        reqId: Math.random().toString(),
        /** 请求数据 */
        reqParams: {
            size: size,
            pagination: false,
            isLazy: false
        },
        /** 不是懒加载, 是否请求过 */
        noLazyReq: false,
        /** 更改数据定时器 */
        reqTimer: null,
        /** 页数 */
        page: 1,
        /** 搜索值 */
        searchVal: '',
        /** 搜索点了下级,记录搜索前的面包屑,null说明没有储存过 */
        beforeSearchBreadcrumbs: null,
        /** 搜索配置 */
        searchConfig: {
            page: 1,
            size: size,
            reqId: Math.random().toString(),
            /** 当前页数据源 本地数据为当前页所有的数据,请求数据为当前展示的数据 */
            currentSourceData: []
        }
    }); // 常量

    constData.current.searchConfig.size = size;
    constData.current.reqParams.size = size;
    constData.current.reqParams.pagination = pagination;
    constData.current.reqParams.isLazy = isLazy;

    // 本地数据 有接口的全量数据 -> 走本地数据逻辑
    const isReqLocalData = props.data || (!constData.current.reqParams.isLazy && constData.current.noLazyReq);

    useEffect(() => {
        if (defaultValue !== undefined) handValue(defaultValue);
        return () => {
            clearTimeout(constData.current.reqTimer);
        };
    }, []);

    useEffect(() => {
        if (value !== undefined) handValue(value);
    }, [value]);

    // 处理源数据
    useEffect(() => {
        if (data) {
            const treeData = convertTree(data, false);
            constData.current.oneDataList = treeData;
            constData.current.currentSourceData = treeData;
            setBreadcrumbsList([]);
            handInitCurrent();
        }
    }, [data]);

    useEffect(() => {
        if (url) {
            setBreadcrumbsList([]);
            handInitCurrent();
        }
    }, [url]);

    // 请求数据
    useEffect(() => {
        clearTimeout(constData.current.reqTimer);
        if (props.url) Cancel(constData.current.reqId);
        constData.current.reqTimer = setTimeout(() => {
            // 本地数据 不是懒加载的全量接口数据
            if (isReqLocalData) {
                const currentSourceData = constData.current.currentSourceData;
                if (constData.current.reqParams.pagination) {
                    // 分页
                    const sliceData = currentSourceData.slice(
                        0,
                        constData.current.page * constData.current.reqParams.size
                    );
                    setCurrentData(sliceData);
                    // 没有加载更多
                    if (constData.current.page * constData.current.reqParams.size >= currentSourceData.length) {
                        setLoadMore(false);
                    } else {
                        setLoadMore(true);
                    }
                } else {
                    // 不分页
                    setCurrentData(currentSourceData);
                }
                setLoadingCom(false);
            }
            // 远程数据
            if (props.url) {
                const obj: ReqFuncProps = {
                    method,
                    url: props.url,
                    ctx,
                    uuid: constData.current.reqId,
                    data: {
                        parentId: handParentId(),
                        ...props.params
                    }
                };
                // 懒加载
                if (constData.current.reqParams.isLazy) {
                    // 分页
                    if (constData.current.reqParams.pagination) {
                        obj.data.size = constData.current.reqParams.size;
                        obj.data.page = constData.current.page;
                    }
                    handReq(props.paramsCallback ? props.paramsCallback(obj) : obj);
                } else {
                    // 不是懒加载 全量数据 只请求一次
                    if (!constData.current.noLazyReq) handReq(props.paramsCallback ? props.paramsCallback(obj) : obj);
                }
            }
        }, 50);
    }, [refreshCom]);

    useEffect(() => {
        if (refresh) refreshFunc();
    }, [refresh]);

    /** 刷新 */
    const refreshFunc = () => {
        if (!isReqLocalData) {
            constData.current.currentSourceData = [];
        }
        handInitCurrent();
    };

    /**
     * 处理节点数据
     * @param item 节点数据
     * @param bol 是否是搜索
     * */
    const handNodeData = (item: SelectorAnyJson, bol: boolean): SelectorAnyJson => {
        let itemData: SelectorAnyJson = {
            key: item[rowKey],
            parentId: item[fieldConfigHand.parentId!],
            type: item[fieldConfigHand.type!],
            img: item[fieldConfigHand.img!],
            mainTitle: item[fieldConfigHand.mainTitle!],
            subTitle: item[fieldConfigHand.subTitle!],
            tag: item[fieldConfigHand.tag!],
            children: [],
            disabled: false,
            disabledChild: false,
            choice: selectMode !== undefined,
            detail: detail,
            leaf: nodeMode === 'leaf',
            //child: false,
            data: item
        };
        // 如果外部存在节点回调
        if (props.handNodeInfo) itemData = props.handNodeInfo(itemData, bol);
        return itemData;
    };

    /**
     * 转换树结构 记录原始数据,跟处理过的数据
     * @param arr 数据源
     * @param notTree true不生成树
     * @param isSearch 是否搜索
     * */
    const convertTree = (arr: SelectorAnyJson[], notTree: boolean, isSearch?: boolean) => {
        const handArr: SelectorAnyJson[] = [];
        const json: Record<string, SelectorAnyJson> = {};
        // 生成mappingd对象
        const recurrence = (list: SelectorAnyJson[]) => {
            for (let i = 0, l = list.length; i < l; i++) {
                const item: SelectorAnyJson = list[i];
                const keyStr: string = item[rowKey];
                const itemData: SelectorAnyJson = handNodeData(item, !!isSearch);
                json[keyStr] = itemData;
                const childrenName: string = fieldConfigHand.children!;
                constData.current.jsonDataCopy[keyStr] = item; // 原始数据
                constData.current.jsonData[keyStr] = itemData; // 处理过的数据
                if (item[childrenName]) {
                    recurrence(item[childrenName]);
                }
            }
        };
        recurrence(arr);
        // 生成tree数据
        const arrKey: string[] = Object.keys(json);
        for (let i = 0, l = arrKey.length; i < l; i++) {
            const keyStr: string = arrKey[i];
            const item: SelectorAnyJson = json[keyStr];
            const parentId: string = item.parentId || '';
            if (notTree) {
                handArr.push(item);
                continue;
            }
            if (parentId && json[parentId]) {
                if (!json[parentId].children) json[parentId].children = [];
                json[parentId].children!.push(item);
            } else {
                handArr.push(item);
            }
        }
        return handArr;
    };

    /** 处理parentId */
    const handParentId = () => {
        let parentId: string | undefined;
        // 面包屑最后一项做parent
        if (constData.current.breadcrumbsList.length > 0) {
            // 包含了根,所以要多加1
            const item = constData.current.breadcrumbsList[constData.current.breadcrumbsList.length - 1];
            parentId = item.value;
        } else {
            if (props.breadcrumbsHead) parentId = props.breadcrumbsHead.value; // 根
        }
        // 显示首级, 面包屑只有一层, 拿首级
        if (showbreadcrumbsHead && constData.current.breadcrumbsList.length === 1) {
            parentId = undefined;
            if (props.breadcrumbsHead) parentId = props.breadcrumbsHead.value; // 根
        }
        return parentId;
    };

    /** 请求 */
    const handReq = async (obj: ReqFuncProps) => {
        setLoadingCom(true);
        const {data, err}: any = await reqFunc(obj);
        if (err) {
            setLoadingCom(false);
            if (constData.current.reqParams.isLazy) {
                // 懒加载
                if (constData.current.reqParams.pagination) {
                    // 分页 第一页不处理
                    if (constData.current.page !== 1) constData.current.page = constData.current.page - 1;
                } else {
                    // 不分页 必须返回平铺的数组
                }
            } else {
                // 不是懒加载 只请求一次
            }
            return;
        }
        if (props.requestCallback) {
            props.requestCallback(data, (handData: any) => {
                setLoadingCom(false);
                handReqData(handData);
            });
            return;
        }
        setLoadingCom(false);
        handReqData(data);
    };

    /** 接口回来处理数据 */
    const handReqData = (resultData: any) => {
        if (constData.current.reqParams.isLazy) {
            // 懒加载
            if (constData.current.reqParams.pagination) {
                // 分页
                const result = resultData.data || {};
                const arr = result.list || [];
                const total = result.total;
                const arrHand = convertTree(arr, true);
                const currentD = [...constData.current.currentSourceData, ...arrHand];
                constData.current.currentSourceData = currentD;
                setCurrentData(currentD);
                if (constData.current.page * constData.current.reqParams.size >= total) {
                    setLoadMore(false);
                } else {
                    setLoadMore(true);
                }
            } else {
                // 不分页 必须返回平铺的数组
                const arr = resultData.data || [];
                const treeData = convertTree(arr, true);
                constData.current.currentSourceData = treeData;
                setCurrentData(treeData);
            }
        } else {
            // 不是懒加载 只请求一次
            constData.current.noLazyReq = true;
            const arr = resultData.data || [];
            const treeData = convertTree(arr, false);
            constData.current.oneDataList = treeData; // 第一层数据
            constData.current.currentSourceData = treeData;
            handInitCurrent();
        }
    };

    /** 当前页初始更新 */
    const handInitCurrent = () => {
        constData.current.page = 1;
        setRefreshCom(Math.random());
    };

    /** 处理value */
    const handValue = (val: Record<string, any> | Record<string, any>[]) => {
        let handVal: Record<string, any>[] = !val ? [] : [val];
        if (val instanceof Array) {
            handVal = [...val];
        }
        const json = ArrayToObject(selectorFieldConfigHand.key!, handVal);
        constData.current.selectValueJson = json;
        setValueJsonCom(json);
        setValueCom([...handVal]);
    };

    /** 点击下级,添加面包屑 */
    const onLevelAddBreadcrumbs = (item: SelectorAnyJson, isSearch?: boolean) => {
        let arr: BreadcrumbsListItem[] = [...breadcrumbsList];
        if (isSearch) {
            arr = [];
            if (constData.current.beforeSearchBreadcrumbs === null) {
                // 记录搜索之前的面包屑
                constData.current.beforeSearchBreadcrumbs = [...breadcrumbsList];
            }
        }
        arr.push({
            label: item.mainTitle,
            value: item.key || ''
        });
        setBreadcrumbsList(arr);
    };

    /** 点击下级 */
    const onLevelCom = (item: SelectorAnyJson, isSearch?: boolean) => {
        onLevelAddBreadcrumbs(item, isSearch);
        if (isReqLocalData) {
            // 本地数据
            constData.current.currentSourceData = item.children || [];
            handInitCurrent();
        } else {
            // 请求数据
            if (constData.current.reqParams.isLazy) {
                // 懒加载
                if (constData.current.reqParams.pagination) {
                    // 分页
                    constData.current.currentSourceData = [];
                }
                handInitCurrent();
            }
        }
    };

    /** 处理抛出去的数据 */
    const handEmitValue = (item: SelectorAnyJson) => {
        const arr: (keyof SelectorFieldConfigProps)[] = ['key', 'img', 'mainTitle', 'subTitle', 'tag'];
        if (props.groupType && props.groupType.length > 0) {
            arr.push('type');
        }
        const json: any = {};
        for (let i = 0, l = arr.length; i < l; i++) {
            const arrItem: keyof SelectorFieldConfigProps = arr[i];
            const name: string | undefined = selectorFieldConfigHand[arrItem];
            if (name) json[name] = item[arrItem];
        }
        return json;
    };

    /**
     * 向外触发onchane事件
     * @param val 向外抛的值
     * @param valCom 设置组件的值
     * @param node 处理过的节点数据
     * @param rowData 原始数据节点
     * */
    const onChangeEmit = (
        val: Record<string, any> | Record<string, any>[] | null,
        valCom: Record<string, any>[],
        node: Record<string, any>,
        rowData: Record<string, any>
    ) => {
        onChange && onChange(val, node, rowData);
        if (value == undefined) {
            handValue(!val ? [] : val);
        }
    };

    /** 选择数据 */
    const onSelectCom = async (item: SelectorAnyJson) => {
        const keyStr: string = item.key || ''; // key
        // 单选且选中,点击不触发
        if (selectMode === 'radio' && valueJsonCom[keyStr]) return;
        const selectVal: SelectorAnyJson = constData.current.selectValueJson[keyStr]; // 存在选中值当中 -> 选中变不选中
        if (onSelect) {
            // 有外部选择事件, 且返回true,不触发onChange事件
            const bol = await onSelect(item, selectMode === 'radio' ? true : !selectVal, false);
            if (bol) return;
        }
        // 单选
        if (selectMode === 'radio') {
            const json = handEmitValue(item);
            onChangeEmit(json, [json], constData.current.jsonData[keyStr], constData.current.jsonDataCopy[keyStr]);
        }
        // 多选
        if (selectMode === 'check') {
            const arr = [];
            const node: Record<string, any> = {}; // 处理过得数据
            const rowData: Record<string, any> = {}; // 原始数据
            // 把即将不选中的值,从valueCom里面拿掉
            for (let i = 0, l = valueCom.length; i < l; i++) {
                const valueComItem = valueCom[i];
                // 选中valueCom都保留
                // 不选中 保留valueCom里面的key不等于当前的key
                if (!selectVal || item.key !== valueComItem[selectorFieldConfigHand.key!]) {
                    const valueComItemId: string = valueComItem[selectorFieldConfigHand.key!];
                    node[valueComItemId] = constData.current.jsonData[valueComItemId];
                    rowData[valueComItemId] = constData.current.jsonDataCopy[valueComItemId];
                    arr.push(valueComItem);
                }
            }
            // 不选中 -> 选中
            if (!selectVal) {
                const json = handEmitValue(item);
                node[keyStr] = constData.current.jsonData[keyStr];
                rowData[keyStr] = constData.current.jsonDataCopy[keyStr];
                arr.push(json);
            }
            onChangeEmit(arr, arr, node, rowData);
        }
    };

    /** 处理禁用状态 */
    const handDisabled = (item: SelectorAnyJson) => {
        if (disabled) {
            if (disabled === true) return true;
            if (disabled instanceof Array) {
                if (item.key && disabled.indexOf(item.key) !== -1) {
                    return true;
                }
            }
        }
        if (item.disabled) return true;
        return false;
    };

    /**
     * 点击全选
     * @param bol true全选
     * */
    const onAllCheckCom = async (bol?: boolean) => {
        const arrList: SelectorAnyJson[] = [...currentData]; // 当前列的数据
        const arrVal: SelectorAnyJson[] = [...valueCom]; // 全选 绑定的值
        const arrval1: SelectorAnyJson[] = []; // 全不选 绑定的值
        const node: Record<string, any> = {}; // 处理过得数据
        const rowData: Record<string, any> = {}; // 原始数据
        const selectArr: string[] = []; // 全不选 - 当前列选中值
        const selectEmitData: SelectorAnyJson[] = []; // 选择事件抛出去的值
        // 循环当前列数据
        for (let i = 0, l = arrList.length; i < l; i++) {
            const item: SelectorAnyJson = arrList[i];
            const keyStr: string = item.key || '';
            const disabledItem = handDisabled(item);
            if (disabledItem) continue;
            if (bol) {
                // 全选
                if (!constData.current.selectValueJson[keyStr]) {
                    // 不存在选中值中
                    arrVal.push(handEmitValue(item));
                    selectEmitData.push(item);
                }
            } else {
                // 全不选
                if (constData.current.selectValueJson[keyStr]) {
                    // 存在选中值中,拿掉
                    selectArr.push(keyStr);
                    selectEmitData.push(item);
                }
            }
        }
        for (let i = 0, l = arrVal.length; i < l; i++) {
            const item: SelectorAnyJson = arrVal[i];
            const keyStr: string = item[selectorFieldConfigHand.key!];
            if (bol) {
                // 全选
                node[keyStr] = constData.current.jsonData[keyStr];
                rowData[keyStr] = constData.current.jsonDataCopy[keyStr];
            } else {
                // 全不选
                if (selectArr.indexOf(keyStr) === -1) {
                    // 不存在 全不选 - 当前列选中值
                    node[keyStr] = constData.current.jsonData[keyStr];
                    rowData[keyStr] = constData.current.jsonDataCopy[keyStr];
                    arrval1.push(item);
                }
            }
        }
        const emitArr: SelectorAnyJson[] = bol ? arrVal : arrval1;
        if (onSelect) {
            // 有外部选择事件, 且返回true,不触发onChange事件
            const flag = await onSelect(selectEmitData, !!bol, false);
            if (flag) return;
        }
        onChangeEmit(emitArr, emitArr, node, rowData);
    };

    /** 点击查看更多 */
    const onLoadCom = (isSearch?: boolean) => {
        if (isSearch) {
            // 搜索
            constData.current.searchConfig.page = constData.current.searchConfig.page + 1;
            reqSearch();
            return;
        }
        constData.current.page = constData.current.page + 1;
        setRefreshCom(Math.random());
    };

    /** 处理面包屑数组 */
    const handBreadcrumbsList = () => {
        const arr: BreadcrumbsListItem[] = [...breadcrumbsList];
        // 根路径
        const oneItem = breadcrumbsHead || {
            label: intl({id: 'root'}), // 根
            value: '_paraui_first_floor'
        };
        // 具有搜索结果的上下级
        if (constData.current.searchVal) {
            arr.unshift({
                label: props.searchBreadcrumbs ? props.searchBreadcrumbs : intl({id: 'searchResult'}), // 搜索结果
                value: '_paraui_search'
            });
        }
        if (showbreadcrumbsHead) arr.unshift(oneItem);
        constData.current.breadcrumbsList = arr;
        return arr;
    };

    /** 截取面包屑数据 */
    const spliceBreadcrumbs = (item: BreadcrumbsListItem) => {
        const arr: BreadcrumbsListItem[] = [];
        for (let i = 0, l = breadcrumbsList.length; i < l; i++) {
            const itemB: BreadcrumbsListItem = breadcrumbsList[i];
            arr.push(itemB);
            if (itemB.value === item.value) {
                break;
            }
        }
        return arr;
    };

    /** 点击面包屑 */
    const onClickBreadcrumbsCom = (item: BreadcrumbsListItem) => {
        const list: BreadcrumbsListItem[] = constData.current.breadcrumbsList;
        // 点击最后一层,不触发数据变更
        if (list.length === 0 || item.value === list[list.length - 1].value) {
            return;
        }
        const keyStr: string = item.value || '';
        const oneValue = breadcrumbsHead ? breadcrumbsHead.value : '_paraui_first_floor';
        // 点击搜索结果,显示上一次的搜索
        if (item.value === '_paraui_search') {
            setSearchVal({val: constData.current.searchVal});
            setBreadcrumbsList([...(constData.current.beforeSearchBreadcrumbs || [])]);
            return;
        }
        // 点击根路径且具有搜索面包屑
        if (constData.current.beforeSearchBreadcrumbs && item.value === oneValue) {
            // 清空搜索态
            constData.current.searchVal = '';
            constData.current.beforeSearchBreadcrumbs = null;
            setSearchVal({val: ''});
            handBreadcrumbsList();
        }
        // 设置面包屑
        if (keyStr === oneValue) {
            // 第一层
            setBreadcrumbsList([]);
        } else {
            // 除了第一级,最后一级
            setBreadcrumbsList(spliceBreadcrumbs(item));
        }
        if (isReqLocalData) {
            if (keyStr === oneValue) {
                // 第一层
                constData.current.currentSourceData = [...constData.current.oneDataList];
            } else {
                // 除了第一级,最后一级
                const itemData = constData.current.jsonData[keyStr];
                constData.current.currentSourceData = itemData[fieldConfigHand.children!];
            }
        } else {
            // 请求数据
            if (constData.current.reqParams.isLazy) {
                // 懒加载
                if (constData.current.reqParams.pagination) {
                    // 分页
                    constData.current.currentSourceData = [];
                }
            }
        }
        handInitCurrent();
    };

    /** 处理搜索的请求 */
    const handSearchData = (resultData: any) => {
        const isTree = resultData.isTree;
        if (constData.current.reqParams.pagination) {
            // 分页
            const result = resultData.data || {};
            const arr = result.list || [];
            const total = result.total;
            const arrHand = convertTree(arr, !isTree, true); // 搜索默认不生成树
            const currentD = [...constData.current.searchConfig.currentSourceData, ...arrHand];
            constData.current.searchConfig.currentSourceData = currentD;
            setSearchList(currentD);
            if (constData.current.searchConfig.page * constData.current.searchConfig.size >= total) {
                setSearchLoadMore(false);
            } else {
                setSearchLoadMore(true);
            }
        } else {
            // 不分页 必须返回平铺的数组
            const arr = resultData.data || [];
            const treeData = convertTree(arr, !isTree, true); // 搜索默认不生成树
            constData.current.searchConfig.currentSourceData = treeData;
            setSearchList(treeData);
        }
    };

    /** 处理搜索接口 */
    const handReqSearchResult = (result: SearchReqDataProps) => {
        const {data, err} = result;
        if (err) {
            setSearchLoading(false);
            if (constData.current.reqParams.pagination) {
                // 分页 第一页不处理
                if (constData.current.searchConfig.page !== 1)
                    constData.current.searchConfig.page = constData.current.searchConfig.page - 1;
            }
            return;
        }
        if (props.requestCallback) {
            props.requestCallback(
                data,
                (handData: any) => {
                    setSearchLoading(false);
                    handSearchData(handData);
                },
                true
            );
            return;
        }
        setSearchLoading(false);
        handSearchData(data);
    };

    /** 搜索请求 */
    const reqSearch = async () => {
        if (onSearch) {
            const reqParams: SearchFuncProps = {};
            if (constData.current.reqParams.pagination) {
                reqParams.size = constData.current.searchConfig.size;
                reqParams.page = constData.current.searchConfig.page;
            }
            const result = await onSearch(constData.current.searchVal, reqParams);
            handReqSearchResult(result);
            return;
        }
        let obj: ReqFuncProps = {
            method,
            url: props.url || '',
            ctx,
            uuid: constData.current.reqId,
            data: {
                searchKey: constData.current.searchVal?.trim(),
                ...props.params
            }
        };
        if (constData.current.reqParams.pagination) {
            obj.data.size = constData.current.searchConfig.size;
            obj.data.page = constData.current.searchConfig.page;
        }
        obj = props.paramsCallback ? props.paramsCallback(obj, true) : obj;
        const result = await reqFunc(obj);
        handReqSearchResult(result as SearchReqDataProps);
    };

    /**
     * 递归寻找子级
     * */
    const convertChild = (id: string, arr: SelectorAnyJson[]) => {
        let arrHnad: SelectorAnyJson[] = arr;
        const recurrence = (arrItem: SelectorAnyJson[]) => {
            for (let i = 0, l = arrItem.length; i < l; i++) {
                const item = arrItem[i];
                const rowId = item[rowKey];
                const arrChild = item.children || [];
                if (rowId === id) {
                    arrHnad = arrChild;
                    return;
                }
                recurrence(arrChild);
            }
        };
        recurrence(arr);
        return arrHnad;
    };

    /** 搜索回调
     * @param bol 搜索框为空的情况下,触发搜索
     * */
    const onSearchCom = async (val: string, bol: boolean) => {
        setSearchLoading(true);
        constData.current.searchVal = val;
        if (val === '') {
            setSearchList([]);
            setSearchLoading(false);
            if (constData.current.beforeSearchBreadcrumbs) {
                // 从搜索恢复到正常列表
                constData.current.breadcrumbsList = [...constData.current.beforeSearchBreadcrumbs];
                setBreadcrumbsList([...constData.current.beforeSearchBreadcrumbs]);
                constData.current.beforeSearchBreadcrumbs = null;
                if (isReqLocalData) {
                    // 本地全量数据
                    // 搜索点过下级,修改了当前显示的数据
                    // 从搜索恢复到正常列表, 需要从原始数据,取出当前层级对应的数据
                    const parentId = handParentId();
                    const arr = convertChild(parentId!, constData.current.oneDataList);
                    constData.current.currentSourceData = arr;
                }
                refreshFunc();
            }
            if (bol) {
                // 当前页刷新
                refreshFunc();
                onRefresh && onRefresh();
            }
            return;
        }
        constData.current.searchConfig.page = 1;
        constData.current.searchConfig.currentSourceData = [];
        reqSearch();
    };

    /** 删除数据 */
    const onCloseCom = (item: SelectorAnyJson, index: number) => {
        if (selectMode === 'radio') {
            onChangeEmit(null, [], {}, {});
        }
        if (selectMode === 'check') {
            const arr = [...valueCom];
            arr.splice(index, 1);
            const node: Record<string, any> = {}; // 处理过得数据
            const rowData: Record<string, any> = {}; // 原始数据
            for (let i = 0, l = arr.length; i < l; i++) {
                const item = arr[i];
                const keyStr: string = item[selectorFieldConfigHand.key!];
                node[keyStr] = constData.current.jsonData[keyStr];
                rowData[keyStr] = constData.current.jsonDataCopy[keyStr];
            }
            onChangeEmit(arr, arr, node, rowData);
        }
    };

    /** 处理返回数据dom配置 */
    const handSelectorData = () => {
        return (
            <SelectorData
                layout={layout === 'tb' ? 'tag' : 'node'}
                backDataFieldConfig={selectorFieldConfigHand}
                groupType={groupType}
                handSelectorNodeInfo={props.handSelectorNodeInfo}
                list={valueCom}
                nodeMode={nodeMode}
                detail={detail}
                detailRender={detailRender}
                emptyProps={emptyProps}
                onClose={onCloseCom}
                selectDataTitleRender={props.selectDataTitleRender}
                selectRenderItem={selectRenderItem}
                selectRender={selectRender}
                disabled={disabled}
            />
        );
    };

    // 处理className
    const handClass = () => {
        let str: string = `${$prefixCls}-selector`;
        if (className) str += ` ${className}`;
        if (layout) str += ` ${$prefixCls}-selector-${layout}`;
        if (selectMode) str += ` ${$prefixCls}-selector-${selectMode}`;
        if (disabled === true) str += ` ${$prefixCls}-selector-disabled`;
        if (error) str += ` ${$prefixCls}-selector-error`;
        return str;
    };

    return (
        <div
            className={handClass()}
            style={style}
        >
            <div className={'selector-content'}>
                {layout === 'tb' && handSelectorData()}
                <SelectorMain
                    url={url}
                    rowKey={rowKey}
                    value={valueJsonCom}
                    loadMore={loadMore}
                    isAllCheck={isAllCheck}
                    list={currentData}
                    groupType={groupType}
                    groupRange={groupRange}
                    fieldConfig={fieldConfigHand}
                    nodeMode={nodeMode}
                    selectMode={selectMode}
                    isLazy={isLazy}
                    detail={detail}
                    detailRender={detailRender}
                    search={search}
                    searchTrigger={searchTrigger}
                    searchPlaceholder={searchPlaceholder}
                    searchLoading={searchLoading}
                    searchVal={searchVal}
                    disabled={disabled}
                    disabledChild={disabledChild}
                    loading={loadingCom}
                    searchLoadMore={searchLoadMore}
                    searchList={searchList}
                    breadcrumbs={breadcrumbs}
                    breadcrumbsSeparator={breadcrumbsSeparator}
                    breadcrumbsList={handBreadcrumbsList()}
                    emptyProps={emptyProps}
                    mainHeader={mainHeader}
                    onLevel={onLevelCom}
                    onSelect={onSelectCom}
                    onLoad={onLoadCom}
                    onAllCheck={onAllCheckCom}
                    onClickBreadcrumbs={onClickBreadcrumbsCom}
                    onSearch={onSearchCom}
                    onRefresh={onRefresh}
                />
                {layout === 'lr' && handSelectorData()}
            </div>
            {/* 错误提示 */}
            <HelperText
                error={error}
                helperText={helperText}
                hideErrorDom={hideErrorDom}
            />
        </div>
    );
};

export default Selector;

/**
 * @author linhd
 * @date 2022/7/22 3:32 PM
 * @description 选择器主体
 */
import React, { FunctionComponent, ReactNode, useRef, useState, useEffect, Fragment } from 'react';
import SelectorNode from '../selectorNode';
import Search from '../../Search';
import Breadcrumbs from '../../Breadcrumbs';
import Loading from '../../Loading';
import Empty from '../../Empty';
import SearchIcon from '@para-ui/icons/Search';
import Refresh from '@para-ui/icons/Refresh';
import {
    SelectorAnyJson,
    SelectorNodeProps,
    SelectorMainProps,
    BreadcrumbsListItem,
    SelectorListTypeItem,
    SelectorFieldConfigProps
} from '../interface';
import { ArrayToObject } from '@paraview/lib';
import useFormatMessage from '../../GlobalContext/useFormatMessage';
import localeJson from '../lang';
import { $prefixCls } from '../../GlobalContext/constant';
import './index.scss';

interface SelectorMainContentConstDataProps {
    /** 分组信息 */
    listTypeJson: Record<string, SelectorListTypeItem>;
    /** 字段配置 */
    fieldConfig: SelectorFieldConfigProps;
    /** 改变屏幕定时器 */
    resizeTimer: any;
}

interface SelectorMainConstDataProps {
    searchTimer: any;
    searchStr: string;
}

const SelectorMainContent: FunctionComponent<SelectorMainProps> = (props: SelectorMainProps) => {
    const {
        className,
        value,
        rowKey = 'key',
        nodeMode = 'branch',
        selectMode,
        loadMore = false,
        isAllCheck = false,
        detail,
        detailRender,
        isLazy,
        list,
        groupType,
        breadcrumbs,
        breadcrumbsSeparator = '-',
        breadcrumbsList = [],
        fieldConfig,
        disabled,
        disabledChild,
        emptyProps,
        loading,
        onClickBreadcrumbs,
        onLevel,
        onSelect,
        onLoad,
        onAllCheck
    } = props;
    const intl = useFormatMessage('Selector', localeJson);
    const [listCom, setListCom] = useState<Record<string, SelectorAnyJson[]>>({});
    const constData = useRef<SelectorMainContentConstDataProps>({
        listTypeJson: {},
        fieldConfig: {},
        resizeTimer: null
    });
    const scrolltRef = useRef(null);
    const contentRef = useRef(null);
    constData.current.listTypeJson = ArrayToObject('value', groupType);
    constData.current.fieldConfig = fieldConfig || {};

    useEffect(() => {
        changeResize();
        return () => {
            clearTimeout(constData.current.resizeTimer);
        };
    }, []);

    useEffect(() => {
        if (list && groupType && groupType.length > 0) {
            const json: Record<string, SelectorAnyJson[]> = {};
            for (let i = 0, l = list.length; i < l; i++) {
                const item = list[i];
                const type: string = item.type!;
                if (!json[type]) json[type] = [];
                json[type].push(item);
            }
            setListCom(json);
        }
    }, [list]);

    /** 屏幕发生改变 */
    const changeResize = () => {
        clearTimeout(constData.current.resizeTimer);
        constData.current.resizeTimer = setTimeout(() => {
            onScroll();
        }, 100);
    };

    /** 滚动 */
    const onScroll = () => {
        if (!contentRef.current || !scrolltRef.current) return;
        const scrollBox: HTMLDivElement = scrolltRef.current;
        const contentBox: HTMLDivElement = contentRef.current;
        contentBox.classList.remove(
            'selector-main-list-scroll-top',
            'selector-main-list-scroll-bottom',
            'selector-main-list-scroll-middle'
        );
        if (scrollBox.scrollHeight <= scrollBox.clientHeight) return;
        // 滚动条初始化
        if (scrollBox.scrollTop === 0) {
            contentBox.classList.add('selector-main-list-scroll-top');
            return;
        }
        // 滚动到底部
        if (scrollBox.clientHeight + scrollBox.scrollTop === scrollBox.scrollHeight) {
            contentBox.classList.add('selector-main-list-scroll-bottom');
            return;
        }
        // 滚动条在中间
        contentBox.classList.add('selector-main-list-scroll-middle');
    };

    /** 判断是否全选,半选 */
    const handAllCheckFunc = () => {
        const json = {
            checked: false,
            indeterminate: false
        };
        // 不存在value, 没有数据, 全选没转态
        if (!value || !list || list.length === 0) return json;
        for (let i = 0, l = list.length; i < l; i++) {
            const item: any = list[i];
            const key: string = item.key;
            const disabledItem = handDisabled(item);
            if (disabledItem) {
                if (value[key]) json.checked = true;
                continue;
            }
            if (value[key]) {
                json.checked = true;
            } else {
                json.indeterminate = true;
            }
        }
        // 半选
        if (json.checked && json.indeterminate) {
            json.checked = false;
            return json;
        }
        // 全不选
        if (!json.checked && json.indeterminate) {
            json.indeterminate = false;
            return json;
        }
        return json;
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

    /** 处理禁用下级状态 */
    const handDisabledChild = (item: SelectorAnyJson) => {
        if (disabledChild) {
            if (disabledChild === true) return true;
            if (disabledChild instanceof Array) {
                if (item.key && disabledChild.indexOf(item.key) !== -1) {
                    return true;
                }
            }
        }
        if (item.disabledChild) return true;
        return false;
    };

    /** 全选 */
    const handAllCheck = () => {
        // 只存在复选框模式
        if (!isAllCheck || selectMode !== 'check') return null;
        const checkJson = handAllCheckFunc();
        const onAllCheckCom = () => {
            let bol: boolean = true;
            if (checkJson.checked) bol = false;
            onAllCheck && onAllCheck(bol);
        };
        return (
            <SelectorNode
                disabled={disabled === true}
                nodeMode={'branch'}
                mainTitle={intl({ id: 'selectAll' })} // 全选
                selectMode={'check'}
                {...checkJson}
                onSelect={onAllCheckCom}
                className={'selector-all-check'}
            />
        );
    };

    /** 点击查看更多 */
    const clickLoad = () => {
        onLoad && onLoad();
    };

    /** 查看更多 */
    const handLoadMore = () => {
        if (!loadMore) return null;
        return (
            <div
                className="selector-main-list-more"
                onClick={clickLoad}
            >
                {/* 查看更多 */}
                <span className="more-btn">{intl({ id: 'seeMore' })}</span>
            </div>
        );
    };

    /** 判断是否选中 */
    const handCheck = (item: SelectorAnyJson): boolean => {
        let bol: boolean = false;
        if (value && value[item.key!]) bol = true;
        return bol;
    };

    /** 处理每个节点的配置 */
    const handNodeConfig = (item: SelectorAnyJson): SelectorNodeProps => {
        const json: SelectorNodeProps = {
            useCase: 'view',
            detail,
            nodeMode,
            disabled: handDisabled(item),
            disabledChild: handDisabledChild(item),
            onLevel: () => onLevel && onLevel(item),
            onSelect: () => onSelect && onSelect(item),
            checked: handCheck(item)
        };
        /** 节点类型 */
        if (item.leaf !== undefined) json.nodeMode = item.leaf ? 'leaf' : 'branch';
        /** 渲染字段 */
        const arr: (keyof SelectorNodeProps)[] = ['img', 'mainTitle', 'subTitle', 'tag', 'tagStyle'];
        for (let i = 0, l = arr.length; i < l; i++) {
            const key: keyof SelectorNodeProps = arr[i];
            json[key] = item[key];
        }
        /** 判断是否具有选择 */
        if (item.choice !== false) {
            // 当前节点可选择
            if (selectMode) json.selectMode = selectMode;
        }
        /** 判断是否具有下级 */
        if (isLazy) {
            // 懒加载
            json.child = item.child;
        } else {
            // 全量数据
            const children: any[] = item.children || [];
            if (children && children.length > 0) {
                json.child = true;
            }
            // 强制设置下级
            if (item.child !== undefined) json.child = item.child;
        }
        /** 详情render */
        if (detailRender) {
            json.detailRender = async () => {
                const Dom: ReactNode = await detailRender(item, true);
                return Dom;
            };
        }
        if (item.detail !== undefined) json.detail = item.detail;
        return json;
    };

    /** 渲染list节点 */
    const handListNode = (arr: SelectorAnyJson[]) => {
        return arr?.map((item: SelectorAnyJson, index: number) => {
            return (
                <SelectorNode
                    key={index}
                    {...handNodeConfig(item)}
                />
            );
        });
    };

    /** 处理节点dom */
    const handNode = () => {
        // 分组渲染
        if (groupType && groupType.length > 0) {
            return (
                <>
                    {groupType.map((item: SelectorListTypeItem, index: number) => {
                        const type = item.value;
                        const listData = listCom[type] || [];
                        let str: string = 'selector-group-title';
                        if (index === 0) str += ' selector-group-title-first';
                        return (
                            <Fragment key={index}>
                                {listData.length > 0 && <div className={str}>{item.label || type}</div>}
                                {handListNode(listData)}
                            </Fragment>
                        );
                    })}
                </>
            );
        }
        return handListNode(list || []);
    };

    /** 点击面包屑 */
    const onClickBreadcrums = (item: Partial<BreadcrumbsListItem>) => {
        onClickBreadcrumbs && onClickBreadcrumbs(item as BreadcrumbsListItem);
    };

    /** 面包屑dom */
    const handBreadcrumbs = () => {
        if (!breadcrumbs || breadcrumbsList.length === 0) return null;
        return (
            <div className="nav-box">
                <Breadcrumbs
                    minNum={1}
                    list={breadcrumbsList}
                    separator={breadcrumbsSeparator}
                    onClickItem={onClickBreadcrums}
                />
            </div>
        );
    };

    /** 处理内容 */
    const handContent = () => {
        if (list?.length === 0 && !loading) {
            // 空状态
            return (
                <div className="selector-main-list-no-data">
                    <Empty
                        {...emptyProps}
                        size={emptyProps?.size || 'small'}
                    />
                </div>
            );
        }
        return (
            <div className="selector-main-list">
                {/* 全选 */}
                {handAllCheck()}
                {/* 处理节点 */}
                <div
                    className="selector-main-list-content"
                    ref={contentRef}
                >
                    <div
                        className="selector-main-list-content-box"
                        ref={scrolltRef}
                        onScroll={onScroll}
                    >
                        {handNode()}
                    </div>
                </div>
                {/* 查看更多 */}
                {handLoadMore()}
            </div>
        );
    };

    const handClass = () => {
        let str: string = 'selector-main-content';
        if (className) str += ` ${className}`;
        if (disabled) str += ' selector-main-content-disabled';
        if (isAllCheck && selectMode === 'check') str += ' selector-main-content-all-check';
        if (loadMore) str += ' selector-main-content-load-more';
        return str;
    };

    changeResize();

    return (
        <div className={handClass()}>
            {/* 面包屑 */}
            {handBreadcrumbs()}
            {/* 内容 */}
            {handContent()}
        </div>
    );
};

const SelectorMain: FunctionComponent<SelectorMainProps> = (props: SelectorMainProps) => {
    const {
        className,
        style,
        url,
        value,
        rowKey = 'key',
        nodeMode = 'branch',
        selectMode,
        loadMore = false,
        searchLoadMore = false,
        isAllCheck = false,
        disabled,
        disabledChild,
        detail,
        detailRender,
        isLazy,
        list,
        groupType,
        groupRange,
        search,
        searchVal = '',
        searchPlaceholder,
        searchTrigger,
        searchLoading,
        searchList,
        loading,
        mainHeader,
        breadcrumbs,
        breadcrumbsSeparator = '-',
        breadcrumbsList = [],
        fieldConfig,
        onClickBreadcrumbs,
        onLevel,
        onSelect,
        onLoad,
        onAllCheck,
        onSearch,
        onRefresh
    } = props;
    const intl = useFormatMessage('Selector', localeJson);
    const [showSearch, setShowSearch] = useState<boolean>(false); // 显示搜索/
    const [searchStr, setSearchStr] = useState<string>('');
    const constData = useRef<SelectorMainConstDataProps>({
        searchTimer: null,
        searchStr: ''
    });

    useEffect(() => {
        if (!searchVal) return;
        constData.current.searchStr = searchVal.val;
        setSearchStr(searchVal.val);
        if (searchVal.val !== '') setShowSearch(true);
    }, [searchVal]);

    /** 改变搜索框 */
    const changeSearch = (val: string) => {
        setSearchStr(val);
        constData.current.searchStr = val;
        if (searchTrigger !== 'onEnter') onSearchCom();
    };

    /** 搜索框回车事件 */
    const onEnterSearch = () => {
        onSearchCom(true);
    };

    /** 点击搜索按钮 */
    const onClickRightIcon = () => {
        onSearchCom(true);
    };

    /** 点击清除按钮 */
    const onClear = () => {
        onSearchCom();
    };

    /** 向外抛出搜索事件 */
    const onSearchCom = (bol?: boolean) => {
        clearTimeout(constData.current.searchTimer);
        constData.current.searchTimer = setTimeout(() => {
            setShowSearch(!!constData.current.searchStr);
            onSearch && onSearch(constData.current.searchStr, !!bol);
        }, 300);
    };

    /** 搜索dom */
    const handSearchDom = () => {
        const handSearchIcon = () => {
            if (!searchStr) {
                // 本地数据且没有自定义刷新事件
                if (!url && !onRefresh) {
                    return null;
                }
                return <Refresh />;
            }
            return <SearchIcon />;
        };
        return (
            <>
                {search && (
                    <Search
                        className={'selectot-main-search'}
                        value={searchStr}
                        rightIconExist={true}
                        showBtn={false}
                        rightIcon={handSearchIcon()}
                        btnType="inside"
                        onChange={changeSearch}
                        onEnter={onEnterSearch}
                        onClear={onClear}
                        placeholder={searchPlaceholder || intl({ id: 'pleaseEnter' })}
                        onClickBtn={onClickRightIcon}
                    />
                )}
            </>
        );
    };

    /** 点击下级
     * @param isSearch {boolean}
     * */
    const onLevelCom = (isSearch: boolean) => (item: SelectorAnyJson) => {
        if (isSearch) {
            constData.current.searchStr = '';
            setSearchStr('');
            setShowSearch(false);
        }
        onLevel && onLevel(item, isSearch);
    };

    /**
     * 加载更多
     * @param isSearch {boolean} 是否搜索
     * */
    const onLoadCom = (isSearch: boolean) => () => {
        onLoad && onLoad(isSearch);
    };

    /** 渲染列表 */
    const handListDom = () => {
        return (
            <SelectorMainContent
                key="list"
                className="selector-main-list-box"
                value={value}
                rowKey={rowKey}
                nodeMode={nodeMode}
                selectMode={selectMode}
                loadMore={loadMore}
                isAllCheck={isAllCheck}
                disabled={disabled}
                disabledChild={disabledChild}
                detail={detail}
                detailRender={detailRender}
                isLazy={isLazy}
                list={list}
                loading={loading}
                groupType={groupRange === 'list' || groupRange === 'searchList' ? groupType : undefined}
                breadcrumbs={breadcrumbs}
                breadcrumbsSeparator={breadcrumbsSeparator}
                breadcrumbsList={breadcrumbsList}
                fieldConfig={fieldConfig}
                onClickBreadcrumbs={onClickBreadcrumbs}
                onLevel={onLevelCom(false)}
                onSelect={onSelect}
                onLoad={onLoadCom(false)}
                onAllCheck={onAllCheck}
            />
        );
    };

    /** 渲染搜索列表 */
    const handSearchList = () => {
        if (!showSearch) return;
        return (
            <SelectorMainContent
                className={'selector-main-search-content'}
                key="search"
                value={value}
                rowKey={rowKey}
                nodeMode={nodeMode}
                selectMode={selectMode}
                loadMore={searchLoadMore}
                isAllCheck={false}
                disabled={disabled}
                disabledChild={disabledChild}
                detail={detail}
                detailRender={detailRender}
                isLazy={isLazy}
                list={searchList}
                groupType={groupRange === 'search' || groupRange === 'searchList' ? groupType : undefined}
                fieldConfig={fieldConfig}
                loading={searchLoading}
                onSelect={onSelect}
                onLevel={onLevelCom(true)}
                onLoad={onLoadCom(true)}
            />
        );
    };

    /** 处理loading */
    const handLoading = () => {
        if (searchLoading || loading) {
            return <Loading />;
        }
    };

    // 处理class
    const handClass = () => {
        let str: string = `${$prefixCls}-selector-main`;
        if (className) str += ` ${className}`;
        if (selectMode === 'check') str += ` ${$prefixCls}-selector-main-select`;
        if (showSearch) str += ` ${$prefixCls}-selector-main-show-search`;
        if (search) str += ` ${$prefixCls}-selector-main-search`;
        if (disabled === true) str += ` ${$prefixCls}-selector-main-disabled`;
        return str;
    };

    return (
        <div
            className={handClass()}
            style={style}
        >
            {/* 搜索 */}
            {handSearchDom()}
            {mainHeader && <div className="selector-main-header">{mainHeader}</div>}
            <div className="selector-main-box">
                {/* 正常渲染列表 */}
                {handListDom()}
                {/* 搜索 */}
                {handSearchList()}
                {/* loading */}
                {handLoading()}
            </div>
        </div>
    );
};

export default SelectorMain;

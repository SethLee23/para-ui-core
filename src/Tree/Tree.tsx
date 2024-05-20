import React, { FunctionComponent, ReactNode, useEffect, useMemo, useRef, useState } from 'react';
import RcTree from 'rc-tree';
import clsx from 'clsx';
import { DataNode, Key } from 'rc-tree/lib/interface';
import { flatten, convert, deepCopy, convertByFilter, getCheckedKeys, getHalfCheckedKeys } from './utils/tools';
import renderSwitcherIcon, { collapseMotion, renderTreeNodeIcon } from './utils/treeUtil';
import OperateBar from './OperateBar';
import { Request, ParaRequestConfig as RequestConfig } from '@paraview/lib';
import MoreOutlinedIcon from '@para-ui/icons/MoreCircle';
import { TreeProps, TreeNodeProps, PageInfo, ICheckedKeys } from './interface';
import Empty from '../Empty';
import Loading from '../Loading';
import AutoTips from '../AutoTips';
import useFormatMessage from '../GlobalContext/useFormatMessage';
import localeJson from './lang';
import { $prefixCls } from '../GlobalContext/constant';

//默认分页信息
const defaultPageSize = { page: 1, size: 10 };

//tree 组件
const Tree: FunctionComponent<TreeProps> = React.forwardRef<RcTree, TreeProps>((props, ref) => {
    const {
        url,
        ctx,
        params = null,
        method = 'GET',
        headers,
        requestCallback,
        refresh,
        replaceFields = {
            key: 'key',
            parentId: 'parentId',
            children: 'children',
            title: 'title',
            loadKey: 'key'
        },
        treeData: originTreeData,
        className,
        showIcon,
        icon,
        showLine,
        switcherIcon,
        blockNode,
        checkable,
        selectable,
        radioable = false,
        showRadio = true,
        checkStrictly = false,
        actionsCallback,
        showActions,
        checkedKeys,
        defaultCheckedKeys,
        expandedKeys,
        defaultExpandedKeys,
        loadedKeys,
        onCheck,
        onExpand,
        asyncLoad = false,
        pagination = false,
        pageSize = defaultPageSize,
        loadData,
        localFilter = false,
        localParams,
        onFilter,
        loadMoreNode = null,
        paramsCallback,
        titleRender,
        emptyProps,
        emptyClassName,
        notFoundContent,
        wrapperClassName,
        wrapperStyle,
        showLoading = true,
        loadingNode,
        onLoadedKey,
        tipMaxWidth = 500
    } = props;

    const [treeData, setTreeData] = useState<DataNode[]>([]); //树数据
    const [inCheckedKeys, setInCheckedKeys] = useState<Key[]>([]); //选中keys
    const [inExpandedKeysKeys, setInExpandedKeys] = useState<Key[]>([]); //展开keys
    const opRef = useRef<any>({}); //操作栏
    const mouseInSectorRef = useRef<boolean>(false); //是否鼠标进入扇形
    const timeSectorRef = useRef<any>(-1); //定时显示扇形
    const nodesRef = useRef<any>([]); //保存节点状态
    const prefixCls = `${$prefixCls}-tree`; //tree容器前缀
    const treeMapRef = useRef<any>({}); //tree map
    const treeOriDataRef = useRef<any>([]); //tree origin data
    const nPageSize = { ...defaultPageSize, ...pageSize };
    const halfCheckedKeys = useRef<Key[]>([]); //半选keys
    const intl = useFormatMessage('Tree', localeJson);
    const [loading, setLoading] = useState<boolean>(false);
    const firstRender = useRef<boolean>(true); //是否第一次渲染
    const [inLoadedKeys, setInLoadKeys] = useState<Key[]>([]);

    //新属性
    const newProps = {
        ...props,
        showLine: Boolean(showLine),
        checkStrictly: radioable || checkStrictly,
        showIcon: radioable || showIcon
    };
    //生成class
    const makeCls = () => {
        return clsx(
            {
                [`${prefixCls}-icon-hide`]: !showIcon,
                [`${prefixCls}-block-node`]: blockNode,
                [`${prefixCls}-unselectable`]: !selectable,
                [`${prefixCls}-radioable`]: radioable,
                [`${prefixCls}-radioable-showradio`]: radioable && showRadio
            },
            className
        );
    };

    //格式化treeData 替换显示字段
    const formatTreeData = (treeData: DataNode[]) => {
        function recursive(dataList: DataNode[]) {
            const { key, title, children, parentId } = replaceFields || {};
            dataList.forEach((item: any) => {
                if (key) item.key = item[key];
                if (title) item.title = item[title];
                if (children) item.children = item[children];
                if (parentId) item.parentId = item[parentId];
                if (item.children?.length) recursive(item.children);
            });
        }

        if (replaceFields) recursive(treeData);
        return treeData;
    };

    //内部 tree title render
    const internalTitleRender = (nodeData: DataNode) => {
        if ((nodeData as any).moreFlag) {
            //加载更多节点
            return (
                <span
                    className={`${$prefixCls}-tree-title-wrapper`}
                    title={''}
                >
                    <AutoTips
                        placement="top-start"
                        tipMaxWidth={tipMaxWidth}
                    >
                        {nodeData.title}
                    </AutoTips>
                </span>
            );
        }
        return (
            <span
                className={`${$prefixCls}-tree-title-wrapper`}
                onMouseEnter={handleTreeNodeMEnter}
                onMouseLeave={handleTreeNodeMLeave}
                onClick={handleTreeNodeClick}
                title={blockNode ? '' : undefined}
            >
                <AutoTips
                    tipMaxWidth={tipMaxWidth}
                    placement="top-start"
                >
                    {typeof titleRender === 'function' ? titleRender(nodeData) : nodeData.title}
                </AutoTips>
                {!!showActions && (
                    <div
                        className="sector-anchor"
                        onMouseEnter={(evt: React.MouseEvent) => handleSectorMEnter(nodeData, evt)}
                        onMouseLeave={handleSectorMLeave}
                    >
                        <MoreOutlinedIcon size="medium" />
                    </div>
                )}
            </span>
        );
    };


    //tree node mouse enter
    const handleTreeNodeMEnter = (evt: React.MouseEvent<HTMLDivElement>) => {
        const spanClass = `${$prefixCls}-tree-title-wrapper`
        if((evt.target as HTMLElement)?.className.indexOf(spanClass) > -1) {
            evt.stopPropagation();
        }
        clearNodesState();
        const _currTarget = evt.currentTarget;
        if (_currTarget) {
            const pClsx = `.${$prefixCls}-tree-node-content-wrapper`;
            const cParentEl: HTMLElement = _currTarget.closest(pClsx)!;
            nodesRef.current.push(cParentEl);
            showMoreActionIcon(cParentEl, true);
        }
    };
    //tree node mouse leave
    const handleTreeNodeMLeave = (evt: React.MouseEvent<HTMLDivElement>) => {
        evt.stopPropagation();
        clearNodesState();
        const _currTarget = evt.currentTarget;
        if (_currTarget) {
            const pClsx = `.${$prefixCls}-tree-node-content-wrapper`;
            const cParentEl: HTMLElement = _currTarget.closest(pClsx)!;
            showMoreActionIcon(cParentEl, false);
        }
    };

    // Tree node Click
    const handleTreeNodeClick = () => {
        if (!showActions) return;
        // 点击tree node 的时候 rc 内部会把node节点的样式重写，导致之前逻辑添加的样式不存在，需要点击的时候加上样式
        if (nodesRef.current?.length > 0) {
            // 需要滞后到下次事件循环
            setTimeout(() => {
                nodesRef.current.forEach((el: HTMLElement) => {
                    showMoreActionIcon(el, true);
                });
            });
        }
    };

    //节点显示更多图标
    const showMoreActionIcon = (cParentEl: HTMLElement, isShow: boolean) => {
        if (!cParentEl) return;
        if (isShow) {
            cParentEl?.classList.add(`${$prefixCls}-tree-node-content-wrapper--active`);
        } else {
            cParentEl?.classList.remove(`${$prefixCls}-tree-node-content-wrapper--active`);
        }
    };

    //mouse enter sector
    const handleSectorMEnter = (nodeData: DataNode, evt: React.MouseEvent) => {
        evt.stopPropagation();
        const _currTarget = evt.currentTarget as HTMLElement;
        opRef.current.anchorEl = _currTarget;
        timeSectorRef.current = setTimeout(() => {
            clearTimeout(timeSectorRef.current);
            showSector(_currTarget, nodeData);
        }, 300);
    };

    //mouse sector leave
    const handleSectorMLeave = (evt: React.MouseEvent<HTMLDivElement>) => {
        evt.stopPropagation();
        clearTimeout(timeSectorRef.current);
        const _anchor: HTMLElement = evt.currentTarget;
        const timer = setTimeout(() => {
            clearTimeout(timer);
            if (!mouseInSectorRef.current) {
                removeSector(_anchor);
            }
        }, 300);
    };
    //显示扇形
    const showSector = (anchorEl: HTMLElement, nodeData: DataNode) => {
        const portalRoot: HTMLElement | null = document.getElementById(opRef.current.uid);
        anchorEl.classList.add('sector-anchor--active');
        if (portalRoot) {
            const container: HTMLElement | null = portalRoot.querySelector('.sector-container');
            if (container) {
                opRef.current?.onShowSector?.(nodeData, true);
            }
        }
    };
    //移除扇形
    const removeSector = (anchorEl: HTMLElement) => {
        if (anchorEl) {
            anchorEl.classList.remove('sector-anchor--active');
            opRef.current?.onShowSector?.({}, false);
        }
    };
    //离开扇形回调
    const handleOnRemove = (anchorEl: HTMLElement) => {
        if (anchorEl) {
            const pCls = `.${$prefixCls}-tree-node-content-wrapper`;
            const cParentEl: HTMLElement = anchorEl.closest(pCls)!;
            showMoreActionIcon(cParentEl, false);
            removeSector(anchorEl);
        }
    };
    //清除节点状态
    const clearNodesState = () => {
        if (nodesRef.current?.length) {
            nodesRef.current.forEach((el: any) => {
                el?.classList?.remove(`${$prefixCls}-tree-node-content-wrapper--active`);
            });
            nodesRef.current.length = 0;
        }
    };
    //内部check
    const internalCheck = (checkedKeys: any, e: any) => {
        let temp: any = [];
        let halfChecked: any = [];
        if (radioable) {
            //单选
            const node: any = e.node;
            const key: any = replaceFields.key ?? 'key';
            if (e.checked) temp = [node[key]];
        } else if (checkStrictly) {
            //严格模式
            temp = checkedKeys.checked;
            halfChecked = checkedKeys.halfChecked;
            halfCheckedKeys.current = halfChecked;
        } else {
            temp = checkedKeys;
            halfChecked = e.halfCheckedKeys;
        }
        if (!('checkedKeys' in props)) {
            setInCheckedKeys(temp);
        }
        onCheck?.(temp, e, halfChecked);
    };
    //展开节点
    const internalExpand = (expandedKeys: any, e: any) => {
        if (!('expandedKeys' in props)) {
            setInExpandedKeys([...expandedKeys]);
        }
        onExpand?.(expandedKeys, e);
    };

    //请求树数据
    const requestTreeData = async (params: any = {}) => {
        if (!url) return [];
        showLoading && setLoading(true);
        const tParams = paramsCallback?.(params) || params;
        const m = method?.toUpperCase() as any;
        const opts: RequestConfig = {
            url,
            ctx,
            method: m,
            [m === 'GET' ? 'params' : 'data']: tParams || {}
        };
        if (headers) opts.headers = headers;
        const { data, err } = await Request(opts); //分页数据格式 {list,page,size,total}，否则 []
        showLoading && setLoading(false);
        if (err) return pagination ? {} : [];
        return pagination ? data.data || {} : data.data || [];
    };

    //加载更多节点数据
    const getLoadMoreData = () => {
        return {
            key: String(((Math.random() * 1000000) | 0) + Date.now()),
            title: intl({ id: 'loadMore' }),
            checkable: false,
            disableCheckbox: true,
            isLeaf: true,
            selectable: false,
            icon: null,
            moreFlag: true
        };
    };

    //渲染加载更多节点
    const renderLoadMoreNode = (dataNode: any): ReactNode => {
        return (
            <span
                className={`${$prefixCls}-tree-treenode-more-wrapper`}
                onClick={(e: any) => {
                    e.stopPropagation();
                    onLoadData(dataNode);
                }}
            >
                {loadMoreNode || dataNode.title}
            </span>
        );
    };

    //更新tree数据
    const updateTreeData = (list: DataNode[], key: React.Key, children: DataNode[], moreFlag: boolean): DataNode[] => {
        //root节点
        if (key === 'ROOT_KEY') {
            list.pop(); //删除加载更多节点
            return list.concat(children);
        }
        return list.map(node => {
            if (node.key === key) {
                if (moreFlag) {
                    //加载更多
                    const child = node.children || [];
                    child.pop();
                    return {
                        ...node,
                        children: child.concat(children)
                    };
                }
                return {
                    ...node,
                    children
                };
            }
            if (node.children) {
                return {
                    ...node,
                    children: updateTreeData(node.children, key, children, moreFlag)
                };
            }
            return node;
        });
    };

    //异步数据加载 [moreFlag]:加载更多标识
    const onLoadData = (dataNode: any) => {
        const { key, children, parentId, moreFlag } = dataNode;
        setInLoadKeys([...inLoadedKeys, key]);
        onLoadedKey?.(key, dataNode);

        return new Promise<void>(async resolve => {
            if (children) {
                resolve();
                return;
            }
            //当前节点key
            let tKey = key;
            //参数动态字段
            const loadKey: string = replaceFields.loadKey ?? 'key';
            //加载节点时参数
            const loadParams: any = { [loadKey]: tKey, ...params };
            //是否分页
            if (pagination) {
                if (moreFlag) {
                    //是否加载更多
                    tKey = parentId;
                    treeMapRef.current[tKey].page += 1;
                    loadParams[loadKey] = tKey;
                    if (tKey === 'ROOT_KEY') {
                        //根节点加载更多，不需要key
                        delete loadParams[loadKey];
                    }
                }
                //分页参数
                loadParams.page = treeMapRef.current[tKey].page;
                loadParams.size = treeMapRef.current[tKey].size;
            }
            let treeData = await requestTreeData(loadParams);
            //透传数据
            const handledData = await requestCallback?.(treeData);
            if (handledData) treeData = handledData;
            let pageInfo: any = {}; //分页信息
            if (pagination) {
                //分页数据格式 {list,page,size,total}
                if (!Object.keys(treeData).length) {
                    resolve();
                    return;
                }
                const { list = [], page, size, total } = treeData;
                treeData = list;
                pageInfo = { page, size, total };
            }
            if (treeData?.length) {
                treeData = formatTreeData(treeData);
                if (pagination) {
                    //是否分页
                    treeData = transformTreeData(treeData, pageInfo, tKey);
                }
            }
            if (Array.isArray(treeData)) setTreeData(origin => updateTreeData(origin, tKey, treeData, moreFlag));

            resolve();
        });
    };
    //转化tree数据
    const transformTreeData = (treeData: DataNode[], pageInfo: PageInfo, parentId?: string) => {
        const newTreeData: DataNode[] = convert(treeData); //tree结构
        const { page, size, total } = pageInfo;
        //计算分页，是否显示加载更多
        if (page * size < total) {
            const loadMoreData: any = getLoadMoreData();
            loadMoreData.parentId = parentId || 'ROOT_KEY';
            loadMoreData.title = renderLoadMoreNode(loadMoreData);
            newTreeData.push(loadMoreData);
        }
        treeMapRef.current = _toObject(newTreeData);

        function _toObject(data: DataNode[]) {
            const obj = treeMapRef.current;
            if (!data?.length) return obj;
            data.forEach((item: any) => {
                const tKey = item.moreFlag ? item.parentId : item.key;
                if (!obj[tKey]) {
                    obj[tKey] = { ...item, ...nPageSize };
                }
            });
            return obj;
        }

        return newTreeData;
    };

    //初始化树
    const initTree = async () => {
        const tParams: any = { ...params };
        if (pagination) {
            //分页参数
            tParams.page = nPageSize.page;
            tParams.size = nPageSize.size;
        }
        let treeData = await requestTreeData(tParams);
        let pageInfo: any = {}; //分页信息
        //透传数据
        const handledData = await requestCallback?.(treeData);
        if (handledData) treeData = handledData;
        if (pagination) {
            //分页数据格式 {list,page,size,total}
            if (!Object.keys(treeData).length) return setTreeData([]);
            const { list = [], page, size, total } = treeData;
            treeData = list;
            pageInfo = { page, size, total };
            //clean treeMapRef
            treeMapRef.current = {};
        }
        if (!treeData?.length) return setTreeData([]);
        treeData = formatTreeData(treeData);
        if (localFilter)
            //本地过滤
            treeOriDataRef.current = deepCopy(treeData);
        if (pagination)
            //是否分页
            treeData = transformTreeData(treeData, pageInfo);
        setTreeData([...treeData]);
    };
    //额外的属性
    const getAdditionProps = () => {
        const additionProps: any = {};
        if (asyncLoad)
            //异步加载
            additionProps.loadData = onLoadData;
        if (loadData) additionProps.loadData = loadData;
        additionProps.titleRender = internalTitleRender;
        return additionProps;
    };
    useEffect(() => {
        if (defaultCheckedKeys) {
            //默认值checked
            setInCheckedKeys([...defaultCheckedKeys]);
        }
        if (defaultExpandedKeys) {
            //默认值expanded
            setInExpandedKeys([...defaultExpandedKeys]);
        }
    }, [defaultCheckedKeys, defaultExpandedKeys]);

    useEffect(() => {
        if (checkedKeys) {
            //选中keys
            setInCheckedKeys([...getCheckedKeys(checkedKeys)]);
            halfCheckedKeys.current = getHalfCheckedKeys(checkedKeys);
        }
        if (expandedKeys) {
            //展开keys
            setInExpandedKeys([...expandedKeys]);
        }
    }, [checkedKeys, expandedKeys]);

    useEffect(() => {
        if (loadedKeys) {
            //loadedKeys
            if (loadedKeys.length === 0) {
                setInLoadKeys([]);
                setInExpandedKeys([]);
            } else {
                setInLoadKeys([...loadedKeys]);
            }
        }
    }, [loadedKeys]);

    useEffect(() => {
        //默认展开所有
        function _expandAllNode(newTreeData: DataNode[]) {
            const keys: string[] = [];

            function recursive(dataList: DataNode[]) {
                dataList.forEach((item: any) => {
                    if (item.children?.length) {
                        keys.push(item.key);
                        recursive(item.children);
                    }
                });
            }

            if (!expandedKeys && !defaultExpandedKeys) {
                recursive(newTreeData);
                if (keys.length) setInExpandedKeys(keys);
            }
        }

        //tree 初始化
        if (Array.isArray(originTreeData)) {
            const newTreeData = formatTreeData(originTreeData);
            //本地过滤
            if (localFilter) treeOriDataRef.current = deepCopy(newTreeData);
            if (newProps.defaultExpandAll) {
                //默认展开所有
                _expandAllNode(newTreeData);
            }
            setTreeData([...newTreeData]);
        } else {
            initTree();
        }
    }, [url, ctx, params, method, refresh, originTreeData]);

    useEffect(() => {
        //过滤数据
        function _filterData({ searchKey, searchValue }: any) {
            if (!searchKey) return;
            if (searchValue === '') {
                setTreeData(treeOriDataRef.current);
                const tKeys = expandedKeys || defaultExpandedKeys;
                setInExpandedKeys([...(tKeys || [])]);
                return;
            }
            const flatData = flatten(treeOriDataRef.current);
            //匹配数据
            const filterTreeData = flatData.reduce((acc: any, curr: any) => {
                const title: string = String(curr[searchKey]).toLowerCase();
                const isMatch: boolean = title.includes(searchValue?.toLowerCase());
                return isMatch ? acc.concat(curr) : acc;
            }, []);
            const newTreeData = convertByFilter(deepCopy(flatData), filterTreeData);
            setTreeData(newTreeData);
            setInExpandedKeys(_handleExpendKey(newTreeData));
        }

        //处理展开key
        function _handleExpendKey(list: any) {
            return list.reduce(
                (acc: any, curr: any) => acc.concat(curr.key, _handleExpendKey(curr.children || [])),
                []
            );
        }

        if (localFilter) {
            //开启本地过滤
            if (onFilter) {
                const fData = onFilter(treeOriDataRef.current);
                if (!fData) return;
                setTreeData(fData);
                return;
            }
            if (localParams) _filterData(localParams);
        }
    }, [localFilter, localParams]);

    //渲染空状态
    const renderEmpty = (
        <div
            className={clsx(`${$prefixCls}-tree ${$prefixCls}-tree-empty`, className, emptyClassName)}
            style={props.style}
        >
            {notFoundContent ?? (
                <Empty
                    size={'small'}
                    {...emptyProps}
                />
            )}
        </div>
    );

    //tree memo
    const treeMemo = useMemo(() => {
        if (!treeData?.length && firstRender.current) {
            firstRender.current = false;
            return null;
        } else if (!treeData?.length) {
            return !loading ? renderEmpty : null;
        }

        let tCheckedKeys: ICheckedKeys = inCheckedKeys;
        if (checkStrictly) {
            tCheckedKeys = {
                checked: inCheckedKeys,
                halfChecked: halfCheckedKeys.current
            };
        }

        return (
            <RcTree
                itemHeight={20}
                ref={ref}
                {...newProps}
                prefixCls={prefixCls}
                className={makeCls()}
                checkable={radioable || checkable ? <span className={`${prefixCls}-checkbox-inner`} /> : checkable}
                selectable={radioable ? false : selectable}
                switcherIcon={(nodeProps: TreeNodeProps) =>
                    renderSwitcherIcon(prefixCls, switcherIcon, showLine, nodeProps)
                }
                {...getAdditionProps()}
                treeData={treeData}
                checkedKeys={tCheckedKeys}
                expandedKeys={inExpandedKeysKeys}
                loadedKeys={inLoadedKeys}
                onCheck={internalCheck}
                onExpand={internalExpand}
                icon={(nodeProps: TreeNodeProps) => {
                    if (icon) {
                        return typeof icon === 'function' ? icon(nodeProps) : icon;
                    }
                    if (nodeProps.checkable === false) return null;
                    if (!radioable) {
                        return null;
                    } else if (!showRadio) return null;
                    return renderTreeNodeIcon(nodeProps, radioable, inCheckedKeys[0], replaceFields);
                }}
            />
        );
    }, [treeData, inCheckedKeys, inExpandedKeysKeys, newProps.selectedKeys, inLoadedKeys]);

    //OperateBar render
    const renderOperateBar = () => {
        return !!showActions ? (
            <OperateBar
                opRef={opRef}
                mouseInRef={mouseInSectorRef}
                actionsCallback={actionsCallback}
                onRemove={handleOnRemove}
                showActions={showActions}
            />
        ) : null;
    };

    return (
        <>
            <div
                className={clsx(`${$prefixCls}-tree-wrapper`, wrapperClassName)}
                style={wrapperStyle}
            >
                {treeMemo}
                {loading && (loadingNode || <Loading />)}
            </div>
            {renderOperateBar()}
        </>
    );
});

Tree.defaultProps = {
    checkable: false,
    selectable: true,
    showIcon: false,
    motion: {
        ...collapseMotion,
        motionAppear: false
    },
    blockNode: false
};

export default Tree;

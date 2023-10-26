import React, { FunctionComponent, useState, useEffect, useRef, useMemo, useImperativeHandle } from 'react';
import Down from '@para-ui/icons/Down';
import SearchIcon from '@para-ui/icons/Search';
import CloseIcon from '@para-ui/icons/Close';
import CloseCircle from '@para-ui/icons/CloseCircleF';
import Table from '../Table';
import Tree, { DataNode } from '../Tree';
import Button from '../Button';
import Dropdown from '../Dropdown';
import Popover from '../Popover';
import AutoTips from '../AutoTips';
import Tooltip from '../Tooltip';
import { ComboSelectProps, SelectedOptions, TreeNodeProps, SelectOpt } from './interface';
import clsx from 'clsx';
import { getReplaceField, toArray, isRemoteLoad, getOverlaySize, debounce } from './utils';
import { DeepClone, ArrayToObject } from '@paraview/lib';
import GlobalContext from '@para-ui/core/GlobalContext';
import useGlobalProps from '../Hooks/useGlobalProps';
import useFormatMessage from '../GlobalContext/useFormatMessage';
import localeJson from './lang';
import Label from '../Label';
import HelperText from '../HelperText';
import { $prefixCls } from '../GlobalContext/constant';
import './index.scss';

//组合选择器
export const ComboSelect: FunctionComponent<ComboSelectProps> = props => {
    const {
        mode = 'table',
        placeholder,
        searchPlaceholder,
        maxCount,
        disabled = false,
        allowClear = false,
        className,
        style,
        maxHeight,
        height,
        placement = 'bottomLeft',
        popoverClassName,
        size = 'large',
        popoverActions = null,
        showPopoverActions = false,
        defaultOpen = false,
        defaultValue,
        replaceFields = { key: 'key', title: 'title', children: 'children' },
        outputFields = { outputKey: 'key', outputTitle: 'label' },
        value,
        onClear,
        onCancel,
        onOk,
        onClose,
        onChange,
        onSearch,
        refresh,
        TableProps,
        TreeProps,
        checkable = true,
        url,
        ctx,
        params,
        method = 'Get',
        showSearch = false,
        realTimeSearch = false,
        error = false,
        hideErrorDom,
        helperText,
        paramsCallback,
        fullPathKey,
        fullPathRender,
        disablePopup = false,
        tagRender,
        onTagRemove,
        action,
        label = '',
        labelTooltip,
        required = false,
        emptyProps,
        toggleSelectedOnSingle = false,
        optionRender,
        getOptionLabel,
        dropdownMatchSelectWidth = true,
        getPopupContainer,
        maxTagTextLength,
        renderInputContent
    } = useGlobalProps<ComboSelectProps>(props, 'ComboSelect');

    const { language, locale } = React.useContext(GlobalContext);
    const selectRef = useRef<HTMLElement>();
    const [open, setOpen] = useState<boolean>(false); //打开popover
    const [checkKeys, setCheckKeys] = useState<any>([]); //选中key
    const checkValuesRef = useRef<Map<string, any>>(new Map()); //选中value
    const [checkList, setCheckList] = useState<SelectedOptions>([]); //tag显示选中项
    const [inputValue, setInputValue] = useState<string>(''); //input value
    const searchKeyRef = useRef<string | undefined>(undefined); //搜索参数
    const [fullPath, setFullPath] = useState<TreeNodeProps | null>(null); //路径
    const [hasAllClear, setHasAllClear] = useState<boolean>(false); //显示清除按钮
    const [inRefresh, setInRefresh] = useState<number>(0); //内部刷新组件
    const [openMore, setOpenMore] = useState<boolean>(false); //显示更过选中
    const [moreTagList, setMoreTagList] = useState<SelectedOptions>([]); //更多tag列表
    const originValueRef = useRef<SelectedOptions>([]); // 保存value
    const hasPopup = useRef<boolean>(false); //显示弹框标识
    const popUpNodeRef = useRef<HTMLDivElement>(); //popup dom
    const emptyParamsRef = useRef<any>({}); //空参数常量
    const searchInputRef = useRef<any>(); //search input
    const mergedReplaceF = getReplaceField(mode, replaceFields, TableProps, TreeProps); //替换字段
    const { key: fieldKey = '', title: fieldTitle = '' } = mergedReplaceF;
    const { outputKey = 'key', outputTitle = 'label' } = outputFields || {};
    const intl = useFormatMessage('ComboSelect', localeJson);
    const isRemoteLoadRef = useRef<boolean>(isRemoteLoad(mode, mode === 'table' ? TableProps : TreeProps)); //是否远程加载数据
    const [loadedKeys, setLoadKeys] = useState<string[]>(); //加载过的key

    //选择框点击
    const handleSelectorClick = (event: React.ChangeEvent<{}>) => {
        if (disablePopup) return;
        if (disabled) return;
        if (hasPopup.current) {
            handlePopoverClose(null);
            return;
        }
        hasPopup.current = true;
        setOpen(true);
    };

    //关闭popover
    const handlePopoverClose = (event: React.ChangeEvent<{}> | null, reason?: 'ok' | 'cancel') => {
        hasPopup.current = false;
        searchKeyRef.current = undefined;
        emptyParamsRef.current = {};
        setOpen(false);
        setFullPath(null);
        setInputValue('');
        onClose?.();
        if (reason === 'cancel') {
            clearSelectorData();
        }
    };

    //清空选择器数据
    const clearSelectorData = () => {
        setCheckKeys([]);
        setCheckList([]);
        setMoreTagList([]);
    };

    //处理选中
    const handleChecked = (keys: any, values: any) => {
        setCheckKeys(keys);
        formatSelectedData(values, keys);
    };

    //内部状态变化
    const internalChange = (currItem: SelectOpt) => {
        setCheckKeys((prev: any) => {
            const idx: number = prev.findIndex((k: string) => k === currItem[outputKey]);
            if (idx > -1) prev.splice(idx, 1);
            return [...prev];
        });
    };

    //删除当前选中项
    const handleRemoveTagClick = (evt: React.MouseEvent, currItem: SelectOpt) => {
        evt.stopPropagation();
        if (currItem.closable === false) return; //tag 不可关闭
        if (onTagRemove?.(currItem) === false) return; //返回false不删除
        const newCheckList: SelectedOptions = [...checkList];
        const idx: number = newCheckList.findIndex((_: SelectOpt) => _[outputKey] === currItem[outputKey]);
        if (idx > -1) newCheckList.splice(idx, 1);
        setCheckList(newCheckList);
        internalChange(currItem);
        onChange?.(newCheckList);
    };

    /**
     * @desc 搜索 - 防抖
     */
    const onRealTimeSearch = useMemo(
        () =>
            debounce(async (val: string) => {
                searchFn(val);
            }, 400),
        []
    );

    //输入框
    const handleInputChange = (evt: React.ChangeEvent<HTMLInputElement>) => {
        setInputValue(evt.target.value);
        realTimeSearch && onRealTimeSearch(evt.target.value);
    };

    //清空搜索值，重置搜索
    const handleClearSearchValue = () => {
        setInputValue('');
        if (onSearch) return onSearch('');
        searchKeyRef.current = '';
        setInRefresh(Math.random());
    };

    const searchFn = (value?: string) => {
        const input = value ?? inputValue;
        if (!onSearch) {
            searchKeyRef.current = input?.trim();
            setInRefresh(Math.random());
        } else {
            onSearch(input);
        }
        if (isRemoteLoadRef.current) setLoadKeys([]);
    };

    //输入框回车搜索
    const handleEnterSearch = (evt: React.KeyboardEvent<HTMLInputElement> | null, type?: 'enter' | 'click') => {
        if (type === 'click') {
            searchFn();
        } else if (evt) {
            const keyCode = evt.which || evt.keyCode;
            if (keyCode === 13) searchFn();
        }
    };

    //popover 完成
    const handlePopoverDone = (evt: React.MouseEvent, flag: boolean) => {
        if (flag) {
            onOk?.(checkList);
            handlePopoverClose(null, 'ok');
        } else {
            onCancel?.();
            handlePopoverClose(null, 'cancel');
        }
    };

    //设置容器宽高
    const setPopoverWH = (): React.CSSProperties => {
        let w = 'auto';
        if (selectRef.current) w = `${selectRef.current.offsetWidth}px`;
        const overlayStyle = getOverlaySize(mode, isRemoteLoadRef.current, maxHeight, height);
        const wObj: React.CSSProperties = { minWidth: w, maxWidth: 960 };
        if (typeof dropdownMatchSelectWidth === 'number') {
            wObj.width = dropdownMatchSelectWidth;
        } else if (dropdownMatchSelectWidth) {
            wObj.width = w;
        }
        return {
            overflow: 'auto',
            ...wObj,
            ...overlayStyle
        };
    };

    //select className
    const makeSelectCls = () => {
        const isMedium: boolean = size !== 'medium';
        return clsx(
            `${$prefixCls}-comboselect`,
            className,
            {
                [`${$prefixCls}-comboselect-focused`]: open && !disablePopup,
                [`${$prefixCls}-comboselect-disabled`]: disabled,
                [`${$prefixCls}-comboselect-radioable`]: !checkable,
                [`${$prefixCls}-comboselect-error`]: error,
                [`${$prefixCls}-comboselect-clear`]: hasAllClear,
                [`${$prefixCls}-comboselect-non-popup`]: disablePopup
            },
            isMedium && `${$prefixCls}-comboselect-${size}`
        );
    };

    //格式化选中数据
    const formatSelectedData = (values: any[], keys: any[]) => {
        let opts: SelectedOptions = [];
        if (values?.length) {
            opts = values.map((item: any) => {
                const temp: any = {};
                temp[outputKey] = item[fieldKey] || '';
                if (getOptionLabel) temp[outputTitle] = getOptionLabel(item) || '';
                else temp[outputTitle] = item[fieldTitle] || '';
                const oValue = originValueRef.current?.find((v: SelectOpt) => v[outputKey] === temp[outputKey]);
                if (oValue) {
                    if (oValue.disabled !== undefined) {
                        temp.disabled = oValue.disabled;
                    }
                    if (oValue.closable !== undefined) {
                        temp.closable = oValue.closable;
                    }
                }
                return temp;
            });
        }
        if (keys?.length && values) {
            const fKeys = keys.filter((k: string) => values.findIndex((v: any) => v[fieldKey] === k) === -1);
            const diffValue: any = originValueRef.current?.filter((v: SelectOpt) => fKeys?.includes(v[outputKey]));
            if (diffValue) opts.push(...diffValue);
        }
        setCheckList(opts);
        const vals = DeepClone(values || []);
        if (!checkable)
            //单选
            onChange?.(opts[0], vals[0]);
        else onChange?.(opts, vals);
    };

    //外部数据转换为内部状态
    const transformToState = (options: SelectedOptions) => {
        const keys = options.map((_: SelectOpt) => _[outputKey]);
        setCheckList(options);
        setCheckKeys(keys);
        originValueRef.current = options;
    };

    //tree select
    const handleSelect = (selectedKeys: any[], info: any) => {
        setFullPath(info.node);
    };

    //渲染搜索
    const renderSearch = () => {
        let styObj: React.CSSProperties = {};
        if (!disablePopup) {
            const { width, minWidth, maxWidth } = setPopoverWH();
            styObj = { width, minWidth, maxWidth };
        }
        return (
            <div
                className={'comboselect-search'}
                style={styObj}
            >
                <span
                    className={'comboselect-search-icon'}
                    onClick={() => handleEnterSearch(null, 'click')}
                >
                    <SearchIcon />
                </span>
                <input
                    placeholder={searchPlaceholder ?? intl({ id: 'searchPlaceholder' })}
                    className={'comboselect-search-input'}
                    ref={searchInputRef}
                    onChange={handleInputChange}
                    value={inputValue}
                    onKeyUp={(evt: React.KeyboardEvent<HTMLInputElement>) => handleEnterSearch(evt, 'enter')}
                />
                {inputValue && (
                    <span
                        className={'comboselect-clear-icon'}
                        onClick={handleClearSearchValue}
                    >
                        <CloseCircle />
                    </span>
                )}
            </div>
        );
    };

    //render popover action
    const renderActions = () => {
        if (popoverActions) return <div className={'comboselect-actions'}>{popoverActions}</div>;
        return (
            <div className={'comboselect-actions'}>
                <Button
                    onClick={(evt: React.MouseEvent) => handlePopoverDone(evt, false)}
                    variant="outlined"
                    size={'small'}
                >
                    {intl({ id: 'cancel' })}
                </Button>
                <Button
                    variant="outlined"
                    onClick={(evt: React.MouseEvent) => handlePopoverDone(evt, true)}
                    size={'small'}
                >
                    {intl({ id: 'ok' })}
                </Button>
            </div>
        );
    };

    //渲染完整路径
    const renderFullPath = () => {
        if (mode !== 'tree' || !fullPath) return null;
        if (fullPathRender) {
            return <div className={'comboselect-fullPath'}>{fullPathRender(fullPath ?? {})}</div>;
        }
        return (
            <div className={'comboselect-fullPath'}>
                <span>{intl({ id: 'fullPath' })}</span>
                {fullPath?.[fullPathKey as string] ?? ''}
            </div>
        );
    };

    //全部清空
    const handleAllClear = (evt: React.MouseEvent) => {
        evt.stopPropagation();
        clearSelectorData();
        handlePopoverClose(null);
        setOpenMore(false);
        onClear?.();
        onChange?.(checkable ? [] : {});
    };

    //显示更多
    const handleOpenMore = (e: React.MouseEvent) => {
        e.stopPropagation();
        setOpenMore(true);
        handlePopoverClose(null);
    };

    //暴露给外部的行为
    useImperativeHandle(action, () => ({
        closePopup: () => handlePopoverClose(null)
    }));

    useEffect(() => {
        if (!disablePopup && defaultOpen) {
            //默认打开
            hasPopup.current = true;
            setOpen(defaultOpen);
        }
    }, [defaultOpen]);

    useEffect(() => {
        if (defaultValue) {
            //默认值
            transformToState(toArray(defaultValue));
        }
    }, []);

    useEffect(() => {
        if (value) {
            //受控values
            transformToState(toArray(value));
        }
    }, [value]);

    //是否显示清除图标
    useEffect(() => {
        if (allowClear) setHasAllClear(!!checkList?.length);
    }, [checkList]);

    useEffect(() => {
        const ownerDocument = (node: HTMLElement) => {
            return (node && node.ownerDocument) || document;
        };
        const handleMouseDown = (evt: any) => {
            const doc = ownerDocument(selectRef.current!);
            const target = evt.target as HTMLElement;
            const insideDOM: boolean =
                !doc.documentElement.contains(target) ||
                popUpNodeRef.current?.contains(target) ||
                selectRef.current?.contains(target) ||
                false;
            if (mode === 'table') {
                //表格模式时，显示点击popover时阻止 关闭弹框
                //表格分页popover
                const tablePageSelectCls = `.${$prefixCls}-select-popover .select-popover-content`;
                //表格显示列popover
                const tableColumCls = `.${$prefixCls}-table-show-colums-popover`;
                //表格过滤popover
                const tableFilterCls = `.${$prefixCls}-filter-popover`;

                const tablePageSelectDom = document.querySelector(tablePageSelectCls);
                const tableColumn = document.querySelector(tableColumCls);
                const tableFilter = document.querySelector(tableFilterCls);
                if (tablePageSelectDom && tablePageSelectDom.contains(target)) return;
                if (tableColumn && tableColumn.contains(target)) return;
                if (tableFilter && tableFilter.contains(target)) return;
            }
            if (hasPopup.current && !insideDOM) {
                handlePopoverClose(null);
            }
        };

        if (open) {
            setTimeout(() => {
                searchInputRef.current?.focus();
            }, 200);
        }
        if (!disablePopup && open) {
            const doc = ownerDocument(selectRef.current!);
            doc.addEventListener('mousedown', handleMouseDown);

            return () => {
                doc.removeEventListener('mousedown', handleMouseDown);
            };
        }
    }, [open]);

    //tag memo
    const tagMemo = useMemo(() => {
        if (!checkList?.length) return null;
        // 自定义渲染输入框内容
        if (renderInputContent) {
            if (!checkable)
                //单选
                return renderInputContent(checkList[0]);
            else return renderInputContent(checkList);
        }
        if (!checkable) {
            //单选
            return (
                <span className={'comboselect-single-content'}>
                    <AutoTips>{checkList[0]?.[outputTitle]}</AutoTips>
                </span>
            );
        }
        let realShowList: SelectedOptions = [...checkList]; //实际显示
        let overList: SelectedOptions = [];
        if (maxCount) {
            if (checkList.length > maxCount) {
                overList = checkList.slice(maxCount); //超出
                realShowList = checkList.slice(0, maxCount);
                setMoreTagList(overList);
            } else {
                setMoreTagList([]);
                setOpenMore(false);
            }
        }
        //超出tag渲染
        const renderOverTag = () => {
            return overList?.length ? (
                <div className={'comboselect-overflow-item'}>
                    <span
                        className={'comboselect-item'}
                        onClick={handleOpenMore}
                    >
                        <span className={'comboselect-item-content'}>{`+${overList?.length}`}</span>
                    </span>
                </div>
            ) : null;
        };
        //渲染tag item
        const renderTagItem = (item: SelectOpt) => {
            if (tagRender) return tagRender(item);
            const { disabled, closable = true } = item ?? {};
            let displayLabel = item[outputTitle];
            let isOverflow = false;
            //限制tag文本长度
            if (typeof maxTagTextLength === 'number') {
                if (typeof displayLabel === 'string' || typeof displayLabel === 'number') {
                    const strLabel = String(displayLabel);
                    if (strLabel.length > maxTagTextLength) {
                        displayLabel = `${strLabel.slice(0, maxTagTextLength)}...`;
                        isOverflow = true;
                    }
                }
            }
            return (
                <span
                    className={clsx('comboselect-item', {
                        'comboselect-item--disabled': disabled,
                        'comboselect-item--unclosable': !closable
                    })}
                >
                    {isOverflow ? (
                        <Tooltip
                            title={
                                <div onClick={(e: React.MouseEvent) => e.stopPropagation()}>{item[outputTitle]}</div>
                            }
                            arrow={false}
                            placement={'bottomLeft'}
                        >
                            <span className={'comboselect-item-content'}>{displayLabel}</span>
                        </Tooltip>
                    ) : (
                        <span className={'comboselect-item-content'}>
                            <AutoTips>{displayLabel}</AutoTips>
                        </span>
                    )}
                    {closable === true && (
                        <span
                            className={'comboselect-item-remove'}
                            onClick={(evt: React.MouseEvent) => handleRemoveTagClick(evt, item)}
                            onMouseDown={(e: React.MouseEvent) => e.stopPropagation()}
                        >
                            <CloseIcon />
                        </span>
                    )}
                </span>
            );
        };

        return (
            <>
                {realShowList.map((item: SelectOpt, idx: number) => {
                    return (
                        <div
                            className={'comboselect-overflow-item'}
                            key={idx}
                        >
                            {renderTagItem(item)}
                        </div>
                    );
                })}
                {renderOverTag()}
            </>
        );
    }, [checkList, onChange, checkable]);

    //处理参数
    const getParams = useMemo(() => {
        let P: any = params || emptyParamsRef.current;
        if (showSearch && !onSearch && searchKeyRef.current !== undefined) {
            P = { ...P, searchKey: searchKeyRef.current };
        }
        return paramsCallback?.(P) || P;
    }, [params, inRefresh, refresh, open]);

    //表格组件
    const tableMemo = useMemo(() => {
        if ((!disablePopup && !open) || mode !== 'table') return null;
        const reqOpts = {
            url,
            ctx,
            search: getParams,
            method
        };
        //处理table radio
        const handleTableRadio = (keys: any, values: any) => {
            if (!checkable) {
                //单选时关闭下拉框，点击自己不取消
                handlePopoverClose(null);
                if (checkKeys.includes(keys)) return;
            }
            handleChecked([keys], [values]);
        };

        return (
            <div className={'comboselect-table'}>
                <Table
                    {...reqOpts}
                    {...TableProps}
                    emptyProps={emptyProps}
                    check={checkable}
                    radio={!checkable}
                    rowKey={fieldKey}
                    setCheck={handleChecked}
                    setRadio={handleTableRadio}
                    checkDefaultValue={checkKeys}
                    radioDefaultValue={checkKeys[0]}
                    refresh={refresh ?? inRefresh}
                    autoSize={false}
                    refreshInside={false}
                    checkCount={false}
                />
            </div>
        );
    }, [checkKeys, refresh, params, inRefresh, open]);

    //树组件
    const treeMemo = useMemo(() => {
        if ((!disablePopup && !open) || !['tree', 'list'].includes(mode)) return null;
        const reqOpts = {
            url,
            ctx,
            params: getParams,
            method
        };
        //处理tree nodes
        const handleTreeCheck = (checkedKeys: any, info: any) => {
            if (!info.checked) {
                const temp: Record<string, any> = {};
                temp[outputKey] = info.node[fieldKey] || '';
                temp[outputTitle] = info.node[fieldTitle] || '';
                if (onTagRemove?.(temp) === false) {
                    //返回false不删除
                    return;
                }
            }
            if (!checkable) {
                //单选时
                handlePopoverClose(null);
                if (!toggleSelectedOnSingle) {
                    if (checkKeys.includes(info.node?.key)) return;
                }
            }
            let nodes: any = info.checkedNodes;
            if (!checkable) {
                //单选
                if (checkedKeys?.length) nodes = [info.node];
            }
            //多选
            if (checkable) {
                const nodesObj = ArrayToObject('key', nodes);
                const ckeys = Array.from(checkValuesRef.current.keys());
                ckeys.forEach((k: string) => {
                    if (!checkedKeys.includes(k)) {
                        checkValuesRef.current.delete(k);
                    }
                });
                checkedKeys.forEach((k: string) => {
                    if (nodesObj[k]) {
                        checkValuesRef.current.set(k, nodesObj[k]);
                    }
                });
                nodes = Array.from(checkValuesRef.current.values());
            }
            handleChecked(checkedKeys, nodes);
        };
        const _titleRender = (dataNode: DataNode) => {
            if (TreeProps?.titleRender) {
                return TreeProps.titleRender(dataNode);
            }
            if (optionRender) {
                return optionRender(dataNode);
            }
            return dataNode.title;
        };
        const treeCls = clsx('comboselect-tree', {
            'comboselect-list': mode === 'list',
            'comboselect-list-single': mode === 'list' && !checkable
        });

        return (
            <div className={treeCls}>
                <Tree
                    blockNode={true}
                    {...reqOpts}
                    {...TreeProps}
                    wrapperStyle={{ position: 'static' }}
                    emptyProps={{ size: 'small', ...emptyProps }}
                    replaceFields={mergedReplaceF}
                    checkable={checkable}
                    radioable={!checkable}
                    showRadio={false}
                    selectable={mode !== 'list'}
                    loadedKeys={loadedKeys}
                    checkedKeys={checkKeys}
                    onCheck={handleTreeCheck}
                    onSelect={handleSelect}
                    titleRender={_titleRender}
                    refresh={refresh ?? inRefresh}
                />
            </div>
        );
    }, [checkKeys, refresh, params, inRefresh, open, loadedKeys]);

    //组合选择器输入框
    const comboSelectorInput = (
        <div
            className={'comboselect-wrapper'}
            ref={selectRef as any}
            onClick={handleSelectorClick}
        >
            <div className={clsx('comboselect-overflow', !checkable && 'comboselect-overflow-single')}>{tagMemo}</div>
            {!disablePopup && (
                <span className={'comboselect-arrow'}>
                    <Down />
                </span>
            )}
            {hasAllClear && (
                <span
                    className={'comboselect-clear'}
                    onClick={handleAllClear}
                >
                    <CloseCircle />
                </span>
            )}
            {!checkList?.length && (
                <span className={'comboselect-placeholder'}>{placeholder ?? intl({ id: 'pleaseSelect' })}</span>
            )}
        </div>
    );

    //渲染label
    const renderLabel = () => {
        if (label || required) {
            return (
                <Label
                    label={label}
                    required={required}
                    {...labelTooltip}
                />
            );
        }
        return null;
    };

    //非popover 模式
    const nonPopoverMemo = useMemo(() => {
        return (
            <>
                {comboSelectorInput}
                <div className={'comboselect-non-popup-content'}>
                    {showSearch && renderSearch()}
                    {mode === 'table' ? tableMemo : treeMemo}
                    {renderFullPath()}
                    {showPopoverActions && renderActions()}
                </div>
            </>
        );
    }, [
        checkKeys,
        inputValue,
        refresh,
        params,
        fullPath,
        hasAllClear,
        helperText,
        language,
        locale,
        onChange,
        onClear
    ]);

    //popover 浮层
    const renderOverlay = () => {
        return (
            <div
                ref={popUpNodeRef as any}
                className={'comboselect-dropdown-wrapper'}
            >
                <div
                    style={setPopoverWH()}
                    className={`${$prefixCls}-scrollbar-small dropdown-content`}
                >
                    {showSearch && renderSearch()}
                    {mode === 'table' ? tableMemo : treeMemo}
                    {open && renderFullPath()}
                    {showPopoverActions && renderActions()}
                </div>
            </div>
        );
    };
    //popover 渲染更多节点
    const renderPopoverMore = () => {
        const generateMoreTag = () => {
            if (!moreTagList?.length) return null;
            return moreTagList.map((item: SelectOpt, idx: number) => {
                return (
                    <div
                        className="comboselect-more-item"
                        key={idx}
                    >
                        <span className="comboselect-more-item-text">
                            <AutoTips>{item[outputTitle]}</AutoTips>
                        </span>
                        <span
                            className={'comboselect-more-item-remove'}
                            onClick={(e: React.MouseEvent) => handleRemoveTagClick(e, item)}
                        >
                            <CloseIcon />
                        </span>
                    </div>
                );
            });
        };

        return (
            <div className="comboselect-more-wrapper">
                <span className="comboselect-more-title">
                    <span>
                        {intl({ id: 'selected' })}
                        {` ( ${moreTagList.length} )`}
                    </span>
                </span>
                <div className={'comboselect-more-content'}>{generateMoreTag()}</div>
            </div>
        );
    };

    //popover 模式
    const popoverMemo = useMemo(() => {
        return (
            <Dropdown
                overlay={renderOverlay()}
                visible={open}
                placement={placement}
                trigger={['click']}
                overlayClassName={clsx(`${$prefixCls}-comboselect-dropdown`, popoverClassName)}
                getPopupContainer={getPopupContainer}
            >
                <Popover
                    visible={openMore}
                    destroyTooltipOnHide={true}
                    placement="rightTop"
                    content={renderPopoverMore()}
                    onVisibleChange={() => setOpenMore(false)}
                    overlayClassName={`${$prefixCls}-comboselect-more-popover`}
                >
                    {comboSelectorInput}
                </Popover>
            </Dropdown>
        );
    }, [
        open,
        checkKeys,
        inputValue,
        refresh,
        params,
        fullPath,
        inRefresh,
        hasAllClear,
        helperText,
        language,
        locale,
        openMore,
        moreTagList,
        loadedKeys,
        onChange,
        onClear
    ]);

    return (
        <div
            className={makeSelectCls()}
            style={style}
        >
            {renderLabel()}
            {disablePopup ? nonPopoverMemo : popoverMemo}
            {!disablePopup ? (
                <HelperText
                    error={error}
                    helperText={helperText}
                    hideErrorDom={hideErrorDom}
                />
            ) : null}
        </div>
    );
};

export type { ComboSelectProps };

export default ComboSelect;

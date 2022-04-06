import React, {FunctionComponent, useState, useEffect, useRef, useMemo, useImperativeHandle} from 'react';
import Down from '@para-ui/icons/Down';
import SearchIcon from '@para-ui/icons/Search';
import CloseIcon from '@para-ui/icons/Close';
import CloseCircleF from "@para-ui/icons/CloseCircleF";
import Table from '../Table';
import Tree from '../Tree';
import Button from "../Button";
import Tooltip from "../Tooltip";
import Empty from "../Empty";
import Querying from "../Querying";
import {ComboSelectProps, SelectedOptions, TreeNodeProps, SelectOpt} from './interface';
import clsx from "clsx";
import TabsComboSelect, {TabsComboSelectProps} from "./WithTabsCombo";
import {getReplaceField, toArray, isRemoteLoad} from './utils';
import {DeepClone} from '@paraview/lib';
import GlobalContext from "@para-ui/core/GlobalContext";
import useFormatMessage from '../GlobalContext/useFormatMessage';
import localeJson from './lang';
import Label from "../Label";
import HelperText from "../HelperText";
import {Delay} from '@paraview/lib';
import './index.scss';


//组合选择器
const InternalComboSelect: FunctionComponent<ComboSelectProps> = (props: ComboSelectProps) => {
    const {
        mode = 'table',
        placeholder,
        searchPlaceholder,
        maxCount,
        disabled = false,
        allowClear = false,
        className,
        style,
        maxHeight = 400,
        popoverClassName,
        size = 'medium',
        popoverActions = null,
        showPopoverActions = false,
        defaultOpen = false,
        defaultValue,
        replaceFields = {key: 'key', title: 'title', children: 'children'},
        outputFields = {outputKey: 'key', outputTitle: 'label'},
        value,
        onCancel,
        onOk,
        onClose,
        onChange,
        onSearch,
        refresh,
        placement = 'bottom-start',
        TableProps,
        TreeProps,
        checkable = true,
        url,
        ctx,
        params,
        method = 'Get',
        showSearch = false,
        error = false,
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
        queryingProps
    } = props;

    const {
        language,
        locale
    } = React.useContext(GlobalContext);
    const selectRef = useRef<HTMLElement>();
    const [open, setOpen] = useState<boolean>(false); //打开popover
    const [checkKeys, setCheckKeys] = useState<any>([]); //选中key
    const [checkList, setCheckList] = useState<SelectedOptions>([]); //tag显示选中项
    const [inputValue, setInputValue] = useState<string>(''); //input value
    const [searchKey, setSearchKey] = useState<string | undefined>(''); //搜索参数
    const [fullPath, setFullPath] = useState<TreeNodeProps>({}); //路径
    const [hasAllClear, setHasAllClear] = useState<boolean>(false); //显示清除按钮
    const [inRefresh, setInRefresh] = useState<number>(0); //内部刷新组件
    const originValueRef = useRef<SelectedOptions>([]); // 保存value
    const hasPopup = useRef<boolean>(false); //显示弹框
    const popUpNodeRef = useRef<HTMLDivElement>(); //popup dom
    const popperRef = useRef<any>(); //popper instance
    // const popperTimer = useRef<any>(); //popper 定时器
    const isEmptyRef = useRef<boolean>(false); //是否空数据
    const [refreshToolTip, setRefreshToolTip] = useState(0); //仅刷新tooltip
    const queryingRef = useRef<boolean>(true); //显示查询中插画
    const mergedReplaceF = getReplaceField(mode, replaceFields, TableProps, TreeProps); //替换字段
    const {key: fieldKey = '', title: fieldTitle = ''} = mergedReplaceF;
    const {outputKey = 'key', outputTitle = 'label'} = outputFields || {};
    const intl = useFormatMessage('ComboSelect', localeJson);
    const isRemoteLoadRef = useRef<boolean>(isRemoteLoad(mode, mode === 'table' ? TableProps : TreeProps)); //是否远程加载数据

    //选择框点击
    const handleSelectorClick = (event: React.ChangeEvent<{}>) => {
        event.stopPropagation();
        if (disablePopup) return;
        if (disabled) return;
        if (hasPopup.current) {
            hasPopup.current = false;
            setOpen(false);
            return;
        }
        hasPopup.current = true;
        setOpen(true);
    };

    //关闭popover
    const handlePopoverClose = (event: React.ChangeEvent<{}> | null, reason?: 'ok' | 'cancel') => {
        hasPopup.current = false;
        setOpen(false);
        setFullPath({});
        setInputValue('');
        setSearchKey(undefined);
        onClose?.();
        if (reason === 'cancel') {
            clearSelectorData();
        }
    };

    //click away close
    const handleClickAway = () => {
        handlePopoverClose(null);
    };

    //清空选择器数据
    const clearSelectorData = () => {
        setCheckKeys([]);
        setCheckList([]);
    };

    //处理选中
    const handleChecked = (keys: any, values: any) => {
        setCheckKeys(keys);
        formatSelectedData(values, keys);
    };

    //内部状态变化
    const internalChange = (currItem: SelectOpt) => {
        setCheckKeys((prev: any) => {
            let idx: number = prev.findIndex((k: string) => k === currItem[outputKey]);
            if (idx > -1) prev.splice(idx, 1);
            return [...prev];
        });
    };

    //删除当前选中项
    const handleRemoveTagClick = (evt: React.MouseEvent, currItem: SelectOpt) => {
        evt.stopPropagation();
        if (currItem.closable === false) return; //tag 不可关闭
        let newCheckList: SelectedOptions = [...checkList];
        let idx: number = newCheckList.findIndex((_: SelectOpt) => _[outputKey] === currItem[outputKey]);
        if (idx > -1) newCheckList.splice(idx, 1);
        setCheckList(newCheckList);
        internalChange(currItem);
        onTagRemove?.(currItem);
        onChange?.(newCheckList, DeepClone(checkList));
    };

    //输入框
    const handleInputChange = (evt: React.ChangeEvent<HTMLInputElement>) => {
        setInputValue(evt.target.value);
    };

    //输入框回车搜索
    const handleEnterSearch = (evt: React.KeyboardEvent<HTMLInputElement> | null, type?: 'enter' | 'click') => {
        if (type === 'click') {
            if (!onSearch) {
                setSearchKey(inputValue);
                setInRefresh(Math.random());
            }
            onSearch?.(inputValue);
        } else if (evt) {
            let keyCode = evt.which || evt.keyCode;
            if (keyCode === 13) {
                if (!onSearch) {
                    setSearchKey(inputValue);
                    setInRefresh(Math.random());
                }
                onSearch?.(inputValue);
            }
        }
    };

    //popover 完成
    const handlePopoverDone = (evt: React.MouseEvent, flag: boolean) => {
        evt.stopPropagation();
        if (flag) {
            onOk?.(checkList);
            handlePopoverClose(null, 'ok');
        } else {
            onCancel?.();
            handlePopoverClose(null, 'cancel');
        }
    };

    //设置容器宽高
    const setPopoverWH = () => {
        let w = 'auto', h = 400;
        if (selectRef.current) w = selectRef.current.offsetWidth + 'px';
        if (maxHeight) h = maxHeight;
        let helpTextNode: any = selectRef.current?.nextSibling;
        let helpTextStyle: React.CSSProperties = {};
        if (helpTextNode) {
            helpTextStyle.marginTop = -helpTextNode.offsetHeight + 'px';
        }
        let tmp = {};
        if (isRemoteLoadRef.current && mode !== 'table') {//远程加载时设置弹框最小高度
            tmp = {minHeight: showSearch ? '236px' : '196px'};
        }
        return {
            width: w,
            [mode === 'table' ? 'height' : 'maxHeight']: `${h}px`,
            overflow: 'auto',
            ...helpTextStyle,
            ...tmp
        };
    };

    //select className
    const makeSelectCls = () => {
        let isMedium: boolean = size !== 'medium';
        return clsx('paraui-comboselect',
            className,
            {
                'paraui-comboselect-focused': open && !disablePopup,
                'paraui-comboselect-disabled': disabled,
                'paraui-comboselect-radioable': !checkable,
                'paraui-comboselect-error': error,
                'paraui-comboselect-clear': hasAllClear,
                'paraui-comboselect-disable-popup': disablePopup
            },
            isMedium && `paraui-comboselect-${size}`
        );
    };

    //格式化选中数据
    const formatSelectedData = (values: any[], keys: any[]) => {
        let opts: SelectedOptions = [];
        if (values?.length) {
            opts = values.map((item: any) => {
                let temp: any = {};
                temp[outputKey] = item[fieldKey] || '';
                temp[outputTitle] = item[fieldTitle] || '';
                let oValue = originValueRef.current?.find((v: SelectOpt) => v[outputKey] === temp[outputKey]);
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
            let fKeys = keys.filter((k: string) => values.findIndex((v: any) => v[fieldKey] === k) === -1);
            let diffValue: any = originValueRef.current?.filter((v: SelectOpt) => fKeys?.includes(v[outputKey]));
            if (diffValue) opts.push(...diffValue);
        }
        setCheckList(opts);
        let cloneList = DeepClone(checkList);
        if (checkable === false)  //单选
            onChange?.(opts[0], cloneList[0]);
        else
            onChange?.(opts, cloneList);
    };

    //外部数据转换为内部状态
    const transformToState = (options: SelectedOptions) => {
        let keys = options.map((_: SelectOpt) => _[outputKey]);
        setCheckList(options);
        setCheckKeys(keys);
        originValueRef.current = options;
    };

    //tree select
    const handleSelect = (selectedKeys: any[], info: any) => {
        setFullPath(info.node);
    };

    //渲染placeholder
    const renderPlaceholder = () => {
        return (!checkList?.length &&
            <span className={'paraui-comboselect-placeholder'}>{placeholder ?? intl({id: 'pleaseSelect'})}</span>);
    };

    //渲染搜索
    const renderSearch = () => {
        return (
            <div className={'paraui-comboselect-search'}>
                <span className={'paraui-comboselect-search-icon'} onClick={() => handleEnterSearch(null, 'click')}>
                    <SearchIcon/>
                </span>
                <input placeholder={searchPlaceholder ?? intl({id: 'searchPlaceholder'})}
                       className={'paraui-comboselect-search-input'}
                       onChange={handleInputChange}
                       value={inputValue}
                       onKeyUp={(evt: React.KeyboardEvent<HTMLInputElement>) => handleEnterSearch(evt, 'enter')}/>
            </div>
        );
    };

    //render popover action
    const renderActions = () => {
        if (popoverActions)
            return (
                <div className={'paraui-comboselect-actions'}>
                    {popoverActions}
                </div>
            );
        return (
            <div className={'paraui-comboselect-actions'}>
                <Button onClick={(evt: React.MouseEvent) => handlePopoverDone(evt, false)}
                        variant="outlined"
                        size={'small'}

                >{intl({id: 'cancel'})}</Button>
                <Button variant="outlined"
                        onClick={(evt: React.MouseEvent) => handlePopoverDone(evt, true)}
                        size={'small'}
                >{intl({id: 'ok'})}</Button>
            </div>
        );
    };

    //渲染完整路径
    const renderFullPath = () => {
        if (mode !== 'tree' || !Object.keys(fullPath).length) return null;
        if (fullPathRender) {
            return <div className={'paraui-comboselect-fullPath'}>
                {fullPathRender(fullPath)}
            </div>
        }
        return (
            <div className={'paraui-comboselect-fullPath'}>
                <span>{intl({id: 'fullPath'})}</span>
                {fullPath[fullPathKey as string]}
            </div>
        );
    };

    //全部清空
    const handleAllClear = (evt: React.MouseEvent) => {
        evt.stopPropagation();
        setCheckList([]);
        setCheckKeys([]);
        handlePopoverClose(null);
        onChange?.(checkable ? [] : {});
    };

    //暴露给外部的行为
    useImperativeHandle(action, () => ({
        closePopup: () => handlePopoverClose(null)
    }));

    useEffect(() => {
        if (!disablePopup && defaultOpen) { //默认打开
            hasPopup.current = true;
            setOpen(defaultOpen);
        }
    }, [defaultOpen]);

    useEffect(() => {
        if (defaultValue) {//默认值
            transformToState(toArray(defaultValue));
        }
    }, []);

    useEffect(() => {
        if (value) { //受控values
            transformToState(toArray(value));
        }
    }, [value]);

    //是否显示清除图标
    useEffect(() => {
        if (allowClear)
            setHasAllClear(!!checkList?.length);
    }, [checkList]);

    useEffect(() => {
        const ownerDocument = (node: HTMLElement) => {
            return (node && node.ownerDocument) || document;
        };
        const handleMouseDown = (evt: any) => {
            const doc = ownerDocument(selectRef.current!);
            const target = evt.target as HTMLElement;
            let insideDOM: boolean = !doc.documentElement.contains(target)
                || (popUpNodeRef.current?.contains(target) || selectRef.current?.contains(target) || false);
            if (hasPopup.current && !insideDOM) {
                handleClickAway();
            }
        };

        if (!disablePopup) {
            const doc = ownerDocument(selectRef.current!);
            doc.addEventListener('mousedown', handleMouseDown);

            return () => {
                doc.removeEventListener('mousedown', handleMouseDown);
            };
        }
    }, []);

    //tag memo
    const tagMemo = useMemo(() => {
        if (!checkList?.length) return null;
        if (!checkable) { //单选
            return <span className={'paraui-comboselect-single-content'}>{checkList[0]?.[outputTitle]}</span>;
        }
        let realShowList: SelectedOptions = [...checkList]; //实际显示
        let overList: SelectedOptions = [];
        if (maxCount) {
            if (checkList.length > maxCount) {
                overList = checkList.slice(maxCount); //超出
                realShowList = checkList.slice(0, maxCount);
            }
        }
        //超出tag渲染
        const renderOverTag = () => {
            return (
                overList?.length ? <div className={'paraui-comboselect-overflow-item'} key={Math.random()}>
                        <span className={'paraui-comboselect-item'}>
                            <span className={'paraui-comboselect-item-content'}>
                                {`+${overList?.length}`}
                            </span>
                        </span>
                </div> : null
            );
        };
        //渲染tag item
        const renderTagItem = (item: SelectOpt) => {
            if (tagRender) return tagRender(item);
            const {disabled, closable = true} = item ?? {};
            return (
                <span
                    className={clsx('paraui-comboselect-item',
                        {
                            'paraui-comboselect-item--disabled': disabled,
                            'paraui-comboselect-item--unclosable': !closable
                        }
                    )}>
                        <span className={'paraui-comboselect-item-content'}>
                            {item[outputTitle]}
                        </span>
                    {
                        closable === true && (
                            <span className={'paraui-comboselect-item-remove'}
                                  onClick={(evt: React.MouseEvent) => handleRemoveTagClick(evt, item)}
                                  onMouseDown={(e: React.MouseEvent) => e.stopPropagation()}
                            >
                                <CloseIcon/>
                            </span>
                        )
                    }
                </span>
            );
        };

        return (
            <>
                {
                    realShowList.map((item: SelectOpt, idx: number) => {
                        return (
                            <div className={'paraui-comboselect-overflow-item'} key={idx}>
                                {renderTagItem(item)}
                            </div>
                        );
                    })
                }
                {renderOverTag()}
            </>
        );
    }, [checkList]);

    //处理参数
    const getParams = () => {
        const P: any = params || {};
        if (showSearch && !onSearch && searchKey !== undefined)
            P.searchKey = searchKey;
        return paramsCallback?.(P) || P;
    };

    //table request callback 暂时保留
    const tableRequestCallback = (data: any, callback: Function) => {
        let tData = data;
        let {requestCallback, pagination} = TableProps ?? {};
        if (requestCallback) {
            requestCallback(tData, (t: any) => {
                tData = t;
            });
        }
        if (pagination) {
            isEmptyRef.current = !tData?.data?.list?.length;
        } else {
            isEmptyRef.current = !tData?.data?.length;
        }
        if (isEmptyRef.current) setInRefresh(Math.random());
        callback(tData);
    };

    //tree request callback
    const treeRequestCallback = async (data: any) => {
        let tData = data;
        let {requestCallback, pagination} = TreeProps ?? {};
        if (requestCallback) {
            tData = await requestCallback(tData);
        }
        await Delay(1000);
        if (pagination) {
            isEmptyRef.current = !tData?.list?.length;
        } else {
            isEmptyRef.current = !tData?.length;
        }
        if (isEmptyRef.current) {
            queryingRef.current = false;
            setRefreshToolTip(Math.random());
        }
        return tData || [];
    };

    //表格组件
    const tableMemo = useMemo(() => {
        if (mode !== 'table') return null;
        let reqOpts = {
            url,
            ctx,
            search: getParams(),
            method
        };
        //处理table radio
        const handleTableRadio = (keys: any, values: any) => {
            handleChecked([keys], [values]);
        };

        return (
            <div className={clsx('paraui-comboselect-table', showSearch && 'paraui-comboselect-table--search')}>
                <Table
                    {...reqOpts}
                    {...TableProps}
                    // requestCallback={tableRequestCallback}
                    check={checkable}
                    radio={!checkable}
                    rowKey={fieldKey}
                    paginationType={'simple'}
                    setCheck={handleChecked}
                    setRadio={handleTableRadio}
                    checkDefaultValue={checkKeys}
                    radioDefaultValue={checkKeys[0]}
                    refresh={refresh ?? inRefresh}
                    autoSize={false}
                />
            </div>
        );
    }, [checkKeys, refresh, params, searchKey, inRefresh]);

    //树组件
    const treeMemo = useMemo(() => {
        if (!['tree', 'list'].includes(mode)) return null;
        let reqOpts = {
            url,
            ctx,
            params: getParams(),
            method
        };
        //处理tree nodes
        const handleTreeCheck = (checkedKeys: any, info: any) => {
            if (mode === 'list' && !checkable) { //list模式单选时关闭先下拉框
                handlePopoverClose(null);
            }
            let nodes: any = info.checkedNodes;
            if (!checkable) { //单选
                if (checkedKeys?.length)
                    nodes = [info.node];
            }
            handleChecked(checkedKeys, nodes);
        };
        const treeCls = clsx('paraui-comboselect-tree',
            {
                'paraui-comboselect-list': mode === 'list',
                'paraui-comboselect-list-single': mode === 'list' && !checkable
            }
        );

        return (
            <div className={treeCls}>
                <Tree
                    {...reqOpts}
                    {...TreeProps}
                    requestCallback={treeRequestCallback}
                    replaceFields={mergedReplaceF}
                    checkable={checkable}
                    radioable={!checkable}
                    showRadio={mode !== 'list'}
                    selectable={mode !== 'list'}
                    checkedKeys={checkKeys}
                    onCheck={handleTreeCheck}
                    onSelect={handleSelect}
                    refresh={refresh ?? inRefresh}
                    onMounted={() => {
                        if (isRemoteLoadRef.current) {
                            queryingRef.current = false;
                            setRefreshToolTip(Math.random());
                        }
                    }}
                />
            </div>
        );
    }, [checkKeys, refresh, params, searchKey, inRefresh]);

    //组合选择器输入框
    const comboSelectorInput = (
        <>
            <div className={'paraui-comboselect-wrapper'} ref={selectRef as any}
                 onClick={handleSelectorClick}>
                <div
                    className={clsx('paraui-comboselect-overflow', !checkable && 'paraui-comboselect-overflow-single')}>
                    {tagMemo}
                </div>
                {
                    !disablePopup && <span className={'paraui-comboselect-arrow'}><Down/></span>
                }
                {
                    hasAllClear &&
                    <span className={'paraui-comboselect-clear'} onClick={handleAllClear}>
                                <CloseCircleF/>
                                </span>
                }
                {renderPlaceholder()}
            </div>
            <HelperText error={error} helperText={helperText}/>
        </>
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
                <div className={'paraui-comboselect-disable-popover'}>
                    {showSearch && renderSearch()}
                    {mode === 'table' ? tableMemo : treeMemo}
                    {renderFullPath()}
                    {showPopoverActions && renderActions()}
                </div>
            </>
        );
    }, [checkKeys, inputValue, searchKey, refresh, params, fullPath, hasAllClear, helperText, language, locale]);

    //popover 浮层
    const renderOverlay = () => {
        //重置查询和空状态
        if (isRemoteLoadRef && !open) {
            queryingRef.current = true;
            isEmptyRef.current = false;
        }
        //渲染数据查询中
        const renderQuerying = () => {
            if (!isRemoteLoadRef.current || mode === 'table') return null;
            let node = queryingRef.current ?
                <div className={'paraui-comboselect-querying-empty'}>
                    <Querying size={'small'} {...queryingProps}/>
                </div> : null;
            queryingRef.current = true;
            return node;
        };
        //渲染空状态
        const renderEmpty = () => {
            if (mode === 'table') return null;
            if (isEmptyRef.current || (TreeProps && Array.isArray(TreeProps.treeData) && !TreeProps.treeData.length)) {
                isEmptyRef.current = false;
                return (
                    <div className={'paraui-comboselect-querying-empty'}>
                        <Empty size={'small'} {...emptyProps}/>
                    </div>
                );
            }
        };

        return (
            <div style={setPopoverWH()} ref={popUpNodeRef as any} className={'paraui-scrollbar-small'}>
                {showSearch && renderSearch()}
                {mode === 'table' ? tableMemo : treeMemo}
                {open && renderQuerying()}
                {open && renderEmpty()}
                {open && renderFullPath()}
                {showPopoverActions && renderActions()}
            </div>
        );
    };

    //popover 模式
    const popoverMemo = useMemo(() => {
        return (
            <Tooltip
                open={open}
                placement={placement}
                interactive={true}
                arrow={false}
                disableFocusListener={true}
                disableHoverListener={true}
                disableTouchListener={true}
                title={renderOverlay()}
                PopperProps={{popperRef}}
                classes={{
                    popper: clsx('paraui-comboselect-popover', popoverClassName),
                    tooltip: 'paraui-comboselect-popover-wrapper'
                }}
            >
                <div>
                    {comboSelectorInput}
                </div>
            </Tooltip>
        );
    }, [open, checkKeys, inputValue, searchKey, refresh, params, fullPath, inRefresh, hasAllClear, helperText, language, locale, refreshToolTip]);

    return (
        <div className={makeSelectCls()} style={style}>
            {renderLabel()}
            {
                disablePopup ? nonPopoverMemo :
                    <div className={'paraui-comboselect-container'}>
                        {popoverMemo}
                    </div>
            }
        </div>
    );
};

type MergedType = typeof InternalComboSelect & {
    TabsComboSelect: typeof TabsComboSelect;
};

const ComboSelect = InternalComboSelect as MergedType;
ComboSelect.TabsComboSelect = TabsComboSelect;

export type {ComboSelectProps, TabsComboSelectProps};
export default ComboSelect;

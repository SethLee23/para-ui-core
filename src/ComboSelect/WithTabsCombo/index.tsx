/**
 * @author Hanz
 * @date 2021/8/30 下午2:32
 * @description WithTabsCombo
 */
import React, {FunctionComponent, useState, useEffect, useRef, useMemo, ReactNode} from 'react';
import Down from '@para-ui/icons/Down';
import SearchIcon from '@para-ui/icons/Search';
import CloseIcon from '@para-ui/icons/Close';
import CloseCircleF from "@para-ui/icons/CloseCircleF";
import Table from '../../Table';
import Tree from '../../Tree';
import Popover from '../../Popover';
import Tabs from "../../Tabs1";
import Button from "../../Button";
import {
    TabsComboSelectProps,
    SelectedOption,
    KeysMap,
    TabsList,
    TreeNodeProps,
    TabsPanel
} from './interface';
import clsx from "clsx";
import {anchorOriginMap} from '../utils';
import '../index.scss';

//tabs组合选择器
const TabsComboSelect: FunctionComponent<TabsComboSelectProps> = (props: TabsComboSelectProps) => {
    const {
        placeholder,
        searchPlaceholder,
        maxCount,
        disabled = false,
        allowClear = false,
        className,
        popoverClassName,
        size = 'medium',
        popoverActions = null,
        showPopoverActions = false,
        defaultOpen = false,
        defaultValue,
        value,
        onCancel,
        onOk,
        onClose,
        onChange,
        onSearch,
        anchorOrigin = 'lb',
        checkable = true,
        showSearch = false,
        error = false,
        helperText = '',
        paramsCallback,
        fullPathKey,
        fullPathRender,
        fullPathNode,
        onTabsChange,
        autoWidth = true,
        tabsList,
        tabsPanel,
        tagFields = {},
        searchParams,
        tagRender,
        onTagClick
    } = props;

    const selectRef = useRef<HTMLElement>();
    const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null); //popover anchor
    const [open, setOpen] = useState<boolean>(false); //打开popover
    const [checkKeysMap, setCheckKeysMap] = useState<KeysMap>({}); //选中key
    const [checkList, setCheckList] = useState<SelectedOption[]>([]); //tag显示选中项
    const [inputValue, setInputValue] = useState<string>(''); //input value
    const [searchKey, setSearchKey] = useState<string | null>(null); //搜索参数
    //tabs value
    const [tabsValue, setTabsValue] = useState<string>(() => {
        return tabsList?.find((_: TabsList) => _.selected)?.value || '';
    });
    const [fullPath, setFullPath] = useState<TreeNodeProps>({}); //路径
    const [hasAllClear, setHasAllClear] = useState<boolean>(false); //显示清除按钮
    const tabsActions = useRef<any>(); //tabs actions
    const hasClose = useRef<boolean>(true);
    const checkValuesMapRef = useRef<any>({}); //选中数据
    const inOriginValuesMapRef = useRef<any>({}); //内部原始选中数据

    //选择框点击
    const handleSelectorClick = (event: React.MouseEvent<HTMLElement>) => {
        event.stopPropagation();
        if (disabled) return;
        hasClose.current = false;
        setAnchorEl(event.currentTarget);
        setOpen(true);
    };

    //关闭popover
    const handlePopoverClose = (event: React.MouseEvent | {}, reason: 'backdropClick' | 'ok' | 'cancel' | string) => {
        hasClose.current = true;
        setAnchorEl(null);
        setOpen(false);
        setFullPath({});
        setInputValue('');
        setSearchKey(null);
        onClose?.();
        if (reason === 'cancel') {
            clearSelectorData();
        }
    };

    //清空选择器数据
    const clearSelectorData = () => {
        setCheckList([]);
        setCheckKeysMap({});
        checkValuesMapRef.current = {};
        inOriginValuesMapRef.current = {};
    };

    //处理选中
    const handleChecked = (keys: any, values: any) => {
        checkKeysMap[tabsValue] = [...keys];
        checkValuesMapRef.current[tabsValue] = [...values];
        inOriginValuesMapRef.current[tabsValue] = [...values];
        const newList = _formatData(checkValuesMapRef.current);
        setCheckList(newList);
        setCheckKeysMap({...checkKeysMap});
        onChange?.(newList, checkValuesMapRef.current);

        //格式化选中数据
        function _formatData(valuesObj: any) {
            let opts: SelectedOption[] = [];
            Object.keys(valuesObj).forEach((k: string) => {
                const vArr = valuesObj[k];
                if (!vArr) return;
                const {key, title} = tagFields?.[k] || {};
                vArr.forEach((item: any) => {
                    let temp: SelectedOption = {key: '', label: '', tabKey: ''};
                    temp.tabKey = k;
                    temp.key = item[key];
                    temp.label = item[title];
                    opts.push(temp);
                });
            });
            return opts;
        }
    };

    //删除当前选中项
    const handleRemoveTagClick = (evt: React.MouseEvent, tag: SelectedOption) => {
        evt.stopPropagation();
        let {key: tagKey, tabKey} = tag;
        let fieldKey = tagFields?.[tabKey]?.key;
        //更新选中的数据
        const values = checkValuesMapRef.current[tabKey] || [];
        let vIdx: number = values.findIndex((v: any) => String(v[fieldKey]) === String(tagKey));
        if (vIdx > -1) values.splice(vIdx, 1);
        //内部原始选中数据
        const inValues = inOriginValuesMapRef.current[tabKey] || [];
        let inVIdx: number = inValues.findIndex((v: any) => String(v[fieldKey]) === String(tagKey));
        if (inVIdx > -1) inValues.splice(inVIdx, 1);

        //更新选中tag
        setCheckList((prev: SelectedOption[]) => {
            let idx: number = prev.findIndex((_: any) => String(_.key) === String(tagKey));
            if (idx > -1) prev.splice(idx, 1);
            onChange?.([...prev], checkValuesMapRef.current);
            return [...prev];
        });
        //更新选中keys
        setCheckKeysMap((prev: KeysMap) => {
            const keys = prev[tabKey] || [];
            let idx: number = keys.findIndex((k: string) => String(k) === String(tagKey));
            if (idx > -1) keys.splice(idx, 1);
            return {...prev};
        });
    };

    //点击tag
    const handleTagClick = (tag: SelectedOption) => (evt: React.MouseEvent) => {
        if (!open || typeof onTagClick !== 'function') return;
        evt.stopPropagation();
        let tabKey = tag.tabKey;
        let fieldKey = tagFields?.[tabKey]?.key;
        const values = checkValuesMapRef.current[tabKey] || [];
        const oValue = values.find((_: any) => tag.key === _[fieldKey]);
        onTagClick?.(tag, oValue);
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
            }
            onSearch?.({tabKey: tabsValue, searchKey: inputValue});
        } else if (evt) {
            let keyCode = evt.which || evt.keyCode;
            if (keyCode === 13) {
                if (!onSearch) {
                    setSearchKey(inputValue);
                }
                onSearch?.({tabKey: tabsValue, searchKey: inputValue});
            }
        }
    };

    //popover 完成
    const handlePopoverDone = (evt: React.MouseEvent, flag: boolean) => {
        evt.stopPropagation();
        if (flag) {
            onOk?.(checkList);
            handlePopoverClose({}, 'ok');
        } else {
            onCancel?.();
            handlePopoverClose({}, 'cancel');
        }
    };

    //设置popover宽度
    const setPopoverWidth = () => {
        if (!autoWidth) return;
        const selectDom: HTMLElement = selectRef.current!;
        if (selectDom) {
            let popPaper: HTMLElement | null = document.querySelector('.paraui-comboselect-popover');
            if (popPaper)
                popPaper.style.width = `${selectDom.offsetWidth}px`;
        }
    };

    //select className
    const makeSelectCls = () => {
        let isMedium: boolean = size !== 'medium';
        return clsx('paraui-comboselect',
            className,
            {
                'paraui-comboselect-focused': open,
                'paraui-comboselect-disabled': disabled,
                'paraui-comboselect-radioable': !checkable,
                'paraui-comboselect-error': error,
                'paraui-comboselect-clear': hasAllClear,
                'paraui-comboselect-zIndex': open
            },
            isMedium && `paraui-comboselect-${size}`
        );
    };

    //外部数据转换为内部状态
    const transformToState = (options: SelectedOption[]) => {
        const keysMap: KeysMap = {};
        const valuesMap: any = {};
        options.forEach((opt: SelectedOption) => {
            let tabKey = opt.tabKey;
            if (!keysMap[tabKey]) keysMap[tabKey] = [];
            const {key, title} = tagFields?.[tabKey] || {};
            keysMap[tabKey].push(opt.key);
            let obj: any = {};
            //获得原始数据
            const inOriData = inOriginValuesMapRef.current[tabKey];
            if (inOriData?.length) {
                inOriData.forEach((oItem: any) => {
                    if (oItem[key] === opt.key) {
                        obj = {...oItem};
                    }
                });
            }
            obj[key] = opt.key;
            obj[title] = opt.label;
            valuesMap[tabKey] = valuesMap[tabKey] || [];
            valuesMap[tabKey].push(obj);
        });
        setCheckList(options);
        setCheckKeysMap(keysMap);
        checkValuesMapRef.current = valuesMap;
    };

    //tabs切换
    const handleTabsChange = (value: string, selectedTab?: any, event?: React.ChangeEvent) => {
        setTabsValue(selectedTab.value);
        setInputValue('');
        setSearchKey(null);
        onTabsChange?.(value, selectedTab, event);
    };

    //tree select
    const handleSelect = (selectedKeys: any[], info: any) => {
        setFullPath(info.node);
    };

    //渲染placeholder
    const renderPlace = () => {
        return (!checkList?.length && <span className={'paraui-comboselect-placeholder'}>{placeholder || '请选择'}</span>);
    };

    //渲染搜索
    const renderSearch = () => {
        return (
            <div className={'paraui-comboselect-search'}>
                <input placeholder={searchPlaceholder || '请输入'} className={'paraui-comboselect-search-input'}
                       onChange={handleInputChange}
                       value={inputValue}
                       onKeyUp={(evt: React.KeyboardEvent<HTMLInputElement>) => handleEnterSearch(evt, 'enter')}/>
                <span className={'paraui-comboselect-search-icon'} onClick={() => handleEnterSearch(null, 'click')}>
                        <SearchIcon/>
                </span>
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

                >取消</Button>
                <Button variant="outlined"
                        onClick={(evt: React.MouseEvent) => handlePopoverDone(evt, true)}
                        size={'small'}
                >确定</Button>
            </div>
        );
    };

    //渲染tabs
    const renderTabs = () => {
        return (
            <Tabs
                data={tabsList}
                value={tabsValue}
                action={tabsActions}
                onChange={handleTabsChange}
                className={'paraui-comboselect-tabs'}
            />
        );
    };

    //渲染完整路径
    const renderFullPath = () => {
        if (fullPathNode) {
            return <div className={'paraui-comboselect-fullPath'}>
                {fullPathNode}
            </div>
        }
        if (!fullPath || !Object.keys(fullPath).length) return null;
        if (fullPathRender) {
            return <div className={'paraui-comboselect-fullPath'}>
                {fullPathRender(fullPath)}
            </div>
        }
        return (
            <div className={'paraui-comboselect-fullPath'}>
                <span>完整路径</span>
                {fullPath[fullPathKey as string]}
            </div>
        );
    };

    //全部清空
    const handleAllClear = (evt: React.MouseEvent) => {
        evt.stopPropagation();
        clearSelectorData();
        onChange?.([], []);
    };

    useEffect(() => {
        if (defaultOpen) { //默认打开
            setOpen(defaultOpen);
            setAnchorEl(selectRef.current!);
        }
    }, [defaultOpen]);

    useEffect(() => {
        if (defaultValue) {//默认值
            transformToState(defaultValue);
        }
    }, []);

    useEffect(() => {
        if (value) { //受控values
            transformToState(value);
        }
    }, [value]);

    useEffect(() => {
        //搜索时
        if (searchParams) {
            setSearchKey(searchParams.searchKey);
        }
    }, [searchParams]);

    //计算是否显示清除图标
    useEffect(() => {
        if (allowClear)
            setHasAllClear(!!checkList?.length);
    }, [checkList]);

    //tag memo
    const tagMemo = useMemo(() => {
        if (!checkList?.length) return null;
        if (!checkable) { //单选
            return <span className={'paraui-comboselect-single-content'}>{checkList[0]?.label}</span>;
        }
        let realShowList: SelectedOption[] = [...checkList]; //实际显示
        let overList = [];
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
        //渲染tag 内容
        const renderTagContent = (item: SelectedOption) => {
            if (tagRender) return tagRender(item);
            let tabLabel = tabsList.find((_: TabsList) => _.value === item.tabKey)?.label;
            return item.label + (tabLabel ? ` (${tabLabel})` : '');
        };
        return (
            <>
                {
                    realShowList.map((item: SelectedOption, idx: number) => {
                        return (
                            <div className={'paraui-comboselect-overflow-item'} key={idx}>
                                <span className={'paraui-comboselect-item'} onClick={handleTagClick(item)}>
                                    <span className={'paraui-comboselect-item-content'}>
                                        {renderTagContent(item)}
                                    </span>
                                    <span className={'paraui-comboselect-item-remove'}
                                          onClick={(evt: React.MouseEvent) => handleRemoveTagClick(evt, item)}>
                                        <CloseIcon/>
                                    </span>
                                </span>
                            </div>
                        );
                    })
                }
                {renderOverTag()}
            </>
        );
    }, [checkList, open]);

    //渲染tabs面板
    const renderTabsPanel = () => {
        //存储组件
        const mapComp: Map<string, ReactNode> = new Map();

        //处理tree 单选/多选
        function _handleTreeCheck(checkedKeys: any, info: any) {
            let nodes: any = info.checkedNodes;
            if (!checkable) { //单选
                if (checkedKeys?.length) nodes = [info.node];
            }
            handleChecked(checkedKeys, nodes);
        }

        //处理table 单选/多选
        function _handleTableCheck(keys: any, values: any) {
            if (!checkable) //单选
                handleChecked([keys], [values]);
            else
                handleChecked(keys, values);
        }

        //处理参数
        function _handleParams(P: any) {
            if (showSearch && searchKey !== null) {
                P.searchKey = searchKey;
            }
            return P;
        }

        //选中的keys
        const checkedKeys = checkKeysMap[tabsValue] || [];

        tabsPanel.forEach((item: TabsPanel) => {
            const {value, mode, treeProps, tableProps, customizeComponent, customizeRender} = item;
            let C: ReactNode = null;
            if (mode === 'tree') {
                const P = _handleParams(treeProps?.params ?? {});
                C = (
                    <div className={'paraui-comboselect-tree'}>
                        <Tree
                            {...treeProps}
                            paramsCallback={(params: any) => {
                                let P = paramsCallback?.({...params, tabKey: tabsValue}) || params;
                                if (P) delete P.tabKey;
                                return P;
                            }}
                            params={P}
                            checkable={checkable}
                            radioable={!checkable}
                            selectable={true}
                            checkedKeys={checkedKeys}
                            onCheck={_handleTreeCheck}
                            onSelect={handleSelect}
                        />
                    </div>
                );
            } else if (mode === 'table') {
                //替换key
                const rowKey: string = tableProps?.replaceFields?.key ?? '';
                const P = _handleParams(tableProps?.search ?? {});
                C = (
                    <div className={'paraui-comboselect-table'}>
                        <Table
                            autoSize={false}
                            {...tableProps}
                            paramsCallback={(params: any, cb: Function) => {
                                let P = paramsCallback?.({...params, tabKey: tabsValue}) || params;
                                if (P) delete P.tabKey;
                                cb(P);
                            }}
                            search={P}
                            rowKey={rowKey}
                            check={checkable}
                            radio={!checkable}
                            setCheck={_handleTableCheck}
                            setRadio={_handleTableCheck}
                            checkDefaultValue={checkedKeys}
                            radioDefaultValue={checkedKeys[0]}
                        />
                    </div>
                );
            } else if (mode === 'customize') {
                if (customizeRender)
                    C = customizeRender(checkList);
                else
                    C = customizeComponent;
            }
            mapComp.set(value as string, C);
        });
        return mapComp.get(tabsValue as string);
    };

    //tabs面板缓存
    const tabsPanelMemo = useMemo(() => {
        if (!tabsPanel?.length) return null;
        return renderTabsPanel();
    }, [tabsPanel, tabsValue, checkKeysMap, searchKey]);

    //render popover
    const renderPopover = () => {
        if (hasClose.current) return null;
        //计算tabs indicator 位置
        const computedTabsIndicator = () => {
            const tabDomArr: any = document.querySelectorAll('.paraui-comboselect-tabs .paraui-tabs-tab');
            let idx: number = tabsList?.findIndex((_: TabsList) => _.value === tabsValue) ?? -1;
            if (idx === -1) return;
            const indicator: HTMLElement = document.querySelector('.paraui-comboselect-tabs .paraui-tabs-indicator')!;
            if (indicator) {
                let w = indicator.offsetWidth;
                if (tabDomArr[idx]?.offsetWidth) w = tabDomArr[idx].offsetWidth;
                indicator.style.left = (tabDomArr[idx]?.offsetLeft ?? 0) + 'px';
                indicator.style.width = w + 'px';
            }
        };

        return (
            <Popover
                open={open}
                anchorEl={anchorEl}
                onClose={handlePopoverClose}
                onEnter={setPopoverWidth}
                onEntering={() => computedTabsIndicator()}
                onEntered={() => {
                    tabsActions.current?.updateIndicator();
                }}
                anchorOrigin={anchorOriginMap[anchorOrigin]}
                transformOrigin={{
                    vertical: 'top',
                    horizontal: 'left'
                }}
                classes={{paper: 'paraui-comboselect-popover'}}
                className={popoverClassName}
            >
                {renderTabs()}
                {showSearch && renderSearch()}
                {tabsPanelMemo}
                {renderFullPath()}
                {showPopoverActions && renderActions()}
            </Popover>
        );
    };

    return (
        <div className={makeSelectCls()}>
            <div className={'paraui-comboselect-wrapper'} ref={selectRef as any} onClick={handleSelectorClick}>
                <div className={'paraui-comboselect-overflow'}>
                    {tagMemo}
                </div>
                <span className={'paraui-comboselect-arrow'}>
                    <Down/>
                </span>
                {
                    hasAllClear && <span className={'paraui-comboselect-clear'} onClick={handleAllClear}>
                        <CloseCircleF/>
                    </span>
                }
                {renderPlace()}
            </div>
            {!!helperText ? <p className={'paraui-comboselect-helpText'}>{helperText}</p> : null}
            {renderPopover()}
        </div>
    );
};

export type {TabsComboSelectProps};
export default TabsComboSelect;

/**
 * @author luohq
 * @date 2022/11/7 10:32 AM
 * @description 多值框组件
 */
import React, {ReactNode, FunctionComponent, useEffect, useMemo, useRef, useState} from 'react';
import {IConfig, IErrors, IMultiValueProps, IValueList, IOperationButton} from './interface';
import Popover from '../Popover';
import Label from '../Label';
import CheckboxGroup, {CheckboxGroupProps} from '../CheckboxGroup';
import Panel from '@para-ui/icons/Panel';
import PlusCircleF from '@para-ui/icons/PlusCircleF';
import Delete from '@para-ui/icons/Delete';
import Drag from '@para-ui/icons/Drag';
import RowForm from './rowForm';
import {UUID} from '@paraview/lib';
import {ReactSortable} from 'react-sortablejs';
import {$prefixCls} from '../GlobalContext/constant';
import useFormatMessage from '../GlobalContext/useFormatMessage';
import localeJson from './lang';
import './index.scss';
import Tooltip from "../Tooltip";

interface ConstDataProps {
    timerScroll?: NodeJS.Timeout;
}

const DynamicMultiBox: FunctionComponent<IMultiValueProps> = (props: IMultiValueProps) => {
    const {
        rowKey = 'id',
        valueList = [],
        config = [],
        errors = [],
        isSort = false,
        isFilter = false,
        className,
        disabledAdd = false,
        disabledAddTooltip,
        titleMode = 'all',
        checkedValue,
        icon,
        deleteDisable = [],
        singleTitle,
        initValue,
        popoverClassName,
        operationButtons = [],
        onChange,
        onAdd,
        onFilter,
        onDelete,
        deleteRender,
        onSort,
        keepLastItem = true
    } = props;

    const intl = useFormatMessage('DynamicMultiBox', localeJson);
    const [checked, setChecked] = useState<string[]>([]);
    const domRef = useRef<HTMLDivElement>(null);
    const panelRef = useRef<any>(null);
    const [fixedConfig, setFixedConfig] = useState<IConfig[]>([]);
    const [selectedConfig, setSelectedConfig] = useState<IConfig[]>([]);
    const constData = useRef<ConstDataProps>({});

    useEffect(() => {
        window.addEventListener('resize', monitorScroll);
        return () => {
            window.removeEventListener('resize', monitorScroll);
            clearTimeout(constData.current.timerScroll);
        };
    }, []);

    useEffect(() => {
        if (checkedValue) setChecked(checkedValue);
    }, [checkedValue]);

    useEffect(() => {
        if (!config?.length) return;
        // 筛选出固定字段
        const fixedArr: IConfig[] = config?.filter(item => item.isFixed) || [];
        setFixedConfig(fixedArr);
    }, [config]);

    useEffect(() => {
        if (!config?.length) return;
        // 通过透传的checkedValue映射出对应的配置
        const selectedArr: IConfig[] =
            config?.filter(item => !item.isFixed && checked?.includes(item.name as string)) || [];
        setSelectedConfig(selectedArr);
    }, [config, checked]);

    /**
     * @desc 筛选回调
     * */
    const onCheckChange = (val: string[]) => {
        // 1、更新selectedConfig配置 2、更新valueList 3、更新error
        // 区分正选反选
        const bool: boolean = val?.length > checked?.length;
        // 当前选中数据和上一次选择数据取差值
        const currentVal: string = getArrDiffSet(val, checked);
        let valueArr: IValueList[] = [...valueList];
        let errorArr: IErrors[] = [...errors];
        if (bool) {
            valueArr = handleCheckedConfig(valueArr, currentVal);
            errorArr = handleCheckedConfig(errorArr, currentVal);
        } else {
            handleUncheckedConfig(valueArr, currentVal);
            handleUncheckedConfig(errorArr, currentVal);
        }
        setChecked(val);
        onFilter &&
        onFilter({
            name: currentVal,
            checkedVal: val,
            valueList: valueArr,
            errors: errorArr
        });
        monitorScroll();
    };

    /** 监听内容是否产生横向滚动*/
    const monitorScroll = () => {
        const domRefEle = domRef?.current;
        if (!domRefEle) return;
        const contentDomEle: HTMLDivElement | null = domRefEle.querySelector('.multi-value-content');
        if (!contentDomEle) return;
        const btnDomEle: HTMLDivElement | null = domRefEle.querySelector('.add-button');
        if (!btnDomEle) return;
        clearTimeout(constData.current.timerScroll);
        constData.current.timerScroll = setTimeout(() => {
            if (contentDomEle.offsetWidth < contentDomEle.scrollWidth) {
                btnDomEle.classList.add('add-button-scroll');
            } else {
                btnDomEle.classList.remove('add-button-scroll');
            }
        }, 50);
    };

    /**
     * @desc 筛选恢复默认,
     * */
    const onRestoreDefault = () => {
        if (!checked?.length) return;
        const valueArr: IValueList[] = [...valueList];
        const errorArr: IErrors[] = [...errors];
        restoreData(valueArr, checked);
        restoreData(errorArr, checked);
        setChecked([]);
        setSelectedConfig([]);
        onFilter &&
        onFilter({
            valueList: valueArr,
            errors: errorArr
        });
        monitorScroll();
    };

    /**
     * @desc 数据重置
     * */
    const restoreData = (data: IValueList[] | IErrors[], checked: string[]) => {
        data.forEach(item => {
            for (const key in item) {
                if (checked.includes(key)) delete item[key];
            }
        });
    };

    /**
     * @desc 反选时更新错误集合errors和valueList集合
     * @param dataArr 错误集合errors或者valueList集合
     * @param currentVal 反选值
     * */
    const handleUncheckedConfig = (dataArr: any[] = [], currentVal: string) => {
        dataArr.forEach(item => {
            for (const itemKey in item) {
                if (itemKey === currentVal) delete item[itemKey];
            }
        });
    };
    /**
     * @desc 正选时更新错误集合errors和valueList集合
     * @param dataArr 错误集合errors或者valueList集合
     * @param currentVal 正选值
     * */
    const handleCheckedConfig = (dataArr: any[], currentVal: string) => {
        return dataArr.map(item => ({
            ...item,
            [currentVal]: ''
        }));
    };
    /**
     * 弹窗筛选器内容
     * */
    const renderPopoverContent = () => {
        const filterConfig = config.filter(item => !item.isFixed);
        return (
            <>
                {filterConfig && filterConfig?.length > 0 ? (
                    <div className="filter-config">
                        <div className="check-list">
                            <div className="title">{intl({id: 'titleForm'})}</div>
                            <CheckboxGroup
                                list={filterConfig as CheckboxGroupProps[]}
                                row={false}
                                value={checked}
                                onChange={onCheckChange}
                            />
                        </div>
                        <div
                            className="restore-default"
                            onClick={onRestoreDefault}
                        >
                            {intl({id: 'default'})}
                        </div>
                    </div>
                ) : (
                    <div className="no-other-property">{intl({id: 'noData'})}</div>
                )}
            </>
        );
    };

    const popoverHandClass = () => {
        let str: string = `${$prefixCls}-dynamic-multi-box-popover`;
        if (popoverClassName) str += ` ${popoverClassName}`;
        return str;
    };

    /**
     * 判断是否全部隐藏删除
     * 默认全部隐藏
     * */
    const isAllHideDelete = () => {
        let bol = true;
        if (valueList.length > deleteDisable.length) {
            return false;
        }
        for (let i = 0, l = valueList?.length; i < l; i++) {
            const id = valueList[i]?.[rowKey];
            if (id && deleteDisable.indexOf(id) === -1) {
                bol = false;
                break;
            }
        }
        return bol;
    };
    
    /**
     * 创建操作按钮
     */
    const createOperationButton = (button: IOperationButton, rowIndex: number, item: IValueList) => {
        const { key, icon, text, disabled, onClick, render, className, tooltip } = button;
        
        // 如果有自定义渲染方法，使用自定义渲染
        if (render) {
            return (
                <div 
                    key={key} 
                    className={`operator-column-icon operation-button ${className || ''}`}
                >
                    {render(rowIndex, item, valueList)}
                </div>
            );
        }
        
        // 判断是否禁用
        const isDisabled = typeof disabled === 'function' 
            ? disabled(rowIndex, item, valueList) 
            : disabled;
        
        // 创建按钮内容
        const buttonContent = (
            <div
                className={`operator-column-icon operation-button ${className || ''} ${isDisabled ? 'disabled-operation' : ''}`}
                onClick={() => !isDisabled && onClick(rowIndex, item, valueList)}
            >
                {icon}
                {text && <span className="operation-text">{text}</span>}
            </div>
        );
        
        // 如果有tooltip，添加tooltip
        if (tooltip) {
            return (
                <Tooltip
                    key={key}
                    disabled={isDisabled}
                    placement={tooltip.placement || 'top'}
                    {...tooltip}
                >
                    {buttonContent}
                </Tooltip>
            );
        }
        
        return buttonContent;
    };
    
    /**
     * 渲染行操作按钮区域，按照顺序混排
     */
    const renderRowOperations = (rowIndex: number, item: IValueList, showDeleteIcon: boolean, isAllHideDelBol: boolean) => {
        // 收集所有可见的按钮元素
        const allButtons: ReactNode[] = [];
        
        // 按order排序操作按钮
        const sortedButtons = [...operationButtons].sort((a, b) => {
            return (a.order || 3) - (b.order || 3);
        });
        
        // 准备三个位置的按钮
        const beforeDeleteButtons: ReactNode[] = [];
        const betweenDeleteAndSortButtons: ReactNode[] = [];
        const afterSortButtons: ReactNode[] = [];
        const defaultButtons: ReactNode[] = [];
        
        // 分配按钮到不同位置
        sortedButtons.forEach(button => {
            const buttonNode = createOperationButton(button, rowIndex, item);
            const order = button.order !== undefined ? button.order : 3;
            
            switch (order) {
                case 0:
                    beforeDeleteButtons.push(buttonNode);
                    break;
                case 1:
                    betweenDeleteAndSortButtons.push(buttonNode);
                    break;
                case 2:
                    afterSortButtons.push(buttonNode);
                    break;
                default:
                    defaultButtons.push(buttonNode);
                    break;
            }
        });
        
        // 1. 添加删除按钮前的操作按钮
        beforeDeleteButtons.forEach(button => {
            allButtons.push(button);
        });
        
        // 2. 添加删除按钮
        const deleteButton = (
            <div
                key="delete-button"
                className={`operator-column-icon delete-icon ${
                    !showDeleteIcon || deleteDisable.includes(item?.[rowKey] || '' as string) ? 'hidden-icon' : ''
                }`}
                onClick={() => onDeleteEvent(rowIndex)}
            >
                {deleteRender ? deleteRender(rowIndex, item, valueList) : <Delete />}
            </div>
        );
        
        // 只有当删除按钮可见时才添加
        if (showDeleteIcon && !deleteDisable.includes(item[rowKey] as string)) {
            allButtons.push(deleteButton);
        }
        
        // 3. 添加删除按钮和排序按钮之间的操作按钮
        betweenDeleteAndSortButtons.forEach(button => {
            allButtons.push(button);
        });
        
        // 4. 添加排序按钮（如果启用）
        if (isSort && showDeleteIcon) {
            const sortButton = (
                <div
                    key="sort-handler"
                    className={`sort-handler operator-column-icon ${
                        !showDeleteIcon ? 'hidden-icon' : ''
                    }`}
                >
                    <Drag />
                </div>
            );
            allButtons.push(sortButton);
        }
        
        // 5. 添加排序按钮后的操作按钮
        afterSortButtons.forEach(button => {
            allButtons.push(button);
        });
        
        // 6. 添加默认位置的操作按钮
        defaultButtons.forEach(button => {
            allButtons.push(button);
        });
        
        // 渲染所有按钮和分隔线
        // 简化逻辑：除了最后一个元素外，每个元素后面都添加分隔线
        const elements: ReactNode[] = [];
        
        allButtons.forEach((button, index) => {
            elements.push(button);
            
            // 如果不是最后一个按钮，添加分隔线
            if (index < allButtons.length - 1) {
                elements.push(
                    <div key={`divider-${index}`} className="center-line">
                        <div className={'line'} />
                    </div>
                );
            }
        });
        
        return <>{elements}</>;
    };

    /**
     * 计算操作列宽度类名
     */
    const getOperatorColumnClass = (showDeleteIcon: boolean, isAllHideDelBol: boolean, rowIndex: number, item: IValueList, isHeader: boolean = false) => {
        // 是否只有一行且是第一行
        const isSingleRow = valueList.length === 1 && rowIndex === 0;
        
        if (isHeader || !isSingleRow) {
            // 头部或多行情况下，按照最大可能按钮数量计算
            let buttonCount = 0;
            
            // 只要启用了删除功能（无论是否当前行可见），都计入按钮数量
            if (keepLastItem ? valueList.length > 1 : true) {
                buttonCount++; // 删除按钮
            }
            
            // 如果启用了排序，计入排序按钮
            if (isSort) {
                buttonCount++; // 排序按钮
            }
            
            // 计算自定义操作按钮数量 - 始终计算所有可能的按钮
            if (operationButtons && operationButtons.length > 0) {
                buttonCount += operationButtons.length;
            }
            
            // 根据按钮数量返回对应的类名
            switch (buttonCount) {
                case 0:
                case 1:
                    return 'operator-column-40';
                case 2:
                    return 'operator-column-80';
                case 3:
                    return 'operator-column-120';
                case 4:
                    return 'operator-column-160';
                default:
                    return 'operator-column-200';
            }
        } else {
            // 只有一行时，计算实际可见的按钮数量
            let buttonCount = 0;
            
            // 删除按钮是否可见
            if (showDeleteIcon && !deleteDisable.includes(item?.[rowKey] || '' as string)) {
                buttonCount++; // 删除按钮
            }
            
            // 排序按钮是否可见
            if (isSort && showDeleteIcon) {
                buttonCount++; // 排序按钮
            }
            
            // 计算实际可见的自定义操作按钮数量
            if (operationButtons && operationButtons.length > 0) {
                operationButtons.forEach(button => {
                    // 非禁用的按钮才计数（禁用的仍然显示，所以也计数）
                    buttonCount++;
                });
            }
            
            // 根据按钮数量返回对应的类名
            switch (buttonCount) {
                case 0:
                case 1:
                    return 'operator-column-40';
                case 2:
                    return 'operator-column-80';
                case 3:
                    return 'operator-column-120';
                case 4:
                    return 'operator-column-160';
                default:
                    return 'operator-column-200';
            }
        }
    };

    /**
     * 渲染表头
     * */
    const renderTitle = useMemo(() => {
        const config = [...fixedConfig, ...selectedConfig];
        if (!config?.length) return null;
        const showDeleteIcon = keepLastItem ? valueList.length > 1 : true;
        const isAllHideDelBol = isAllHideDelete();

        // 只有一行时，表头宽度class与内容区保持一致，均用实际按钮数计算
        let headerClass = 'operator-column-40';
        if (valueList.length === 1) {
            headerClass = getOperatorColumnClass(showDeleteIcon, isAllHideDelBol, 0, valueList[0], false);
        } else {
            headerClass = getOperatorColumnClass(showDeleteIcon, isAllHideDelBol, 0, valueList[0], true);
        }
        
        return (
            <div className={'title-config'}>
                {titleMode === 'all' ? (
                    <div className={'title-config-row'}>
                        {config?.map((item, index) => {
                            const {label, required, className, inputType, style, labelProps} = item;
                            let str = 'title-config-row-item';
                            if (inputType === 'Switch') str += ' row-form-switch';
                            if (className) str += ` ${className}`;
                            const styleCom = {...style};
                            if (!style?.width && !style?.flex) (styleCom as any).flex = 1;
                            return (
                                <div
                                    key={index}
                                    className={str}
                                    style={styleCom}
                                >
                                    <Label
                                        required={required}
                                        label={label}
                                        {...labelProps}
                                    />
                                </div>
                            );
                        })}
                    </div>
                ) : titleMode === 'single' ? (
                    <Label
                        required={singleTitle?.required}
                        label={singleTitle?.label}
                    />
                ) : null}
                <div className={headerClass}>
                    {isSort && <div className={'blank-block'} />}
                    {isFilter && (
                        <Popover
                            placement={'bottom-end'}
                            content={renderPopoverContent()}
                            getPopupContainer={() => panelRef.current}
                            overlayClassName={popoverHandClass()}
                        >
                            <div
                                className={'operator-column-icon-panel'}
                                ref={panelRef}
                            >
                                <div className={'svg-box'}>
                                    <Panel />
                                </div>
                            </div>
                        </Popover>
                    )}
                </div>
            </div>
        );
    }, [titleMode, fixedConfig, selectedConfig, isSort, isFilter, checked, onCheckChange, onRestoreDefault, rowKey, keepLastItem, valueList, deleteDisable, operationButtons]);

    /**
     *@desc 渲染内容
     * */
    const renderContent = useMemo((): ReactNode => {
        if (valueList && valueList?.length > 0) {
            const showDeleteIcon = keepLastItem ? valueList.length > 1 : true;
            const config = [...fixedConfig, ...selectedConfig];
            const isAllHideDelBol = isAllHideDelete();
            return (
                <>
                    {valueList.map((item, rowIndex) => {
                        const id = item[rowKey];
                        const rowError = errors?.filter(item => item[rowKey] === id)?.[0];
                        // 计算每一行的操作列类名（考虑按钮禁用情况）
                        const operatorColumnClass = getOperatorColumnClass(showDeleteIcon, isAllHideDelBol, rowIndex, item);
                        return (
                            <div
                                key={id}
                                className={'content-row-form'}
                            >
                                <RowForm
                                    rowIndex={rowIndex}
                                    valueList={valueList}
                                    errors={errors}
                                    rowError={rowError}
                                    onFormItemChange={(name, id, value) => onFormItemChange(name, id, value, rowIndex)}
                                    icon={icon}
                                    config={config}
                                />
                                <div className={operatorColumnClass}>
                                    {renderRowOperations(rowIndex, item, showDeleteIcon, isAllHideDelBol)}
                                </div>
                            </div>
                        );
                    })}
                </>
            );
        }
    }, [valueList, isSort, isFilter, errors, fixedConfig, selectedConfig, keepLastItem, deleteRender, rowKey, deleteDisable, operationButtons]);

    /**
     * @desc 删除事件
     * */
    const onDeleteEvent = (rowIndex: number) => {
        const valueArr: IValueList[] = [...valueList];
        const errorArr: IErrors[] = [...errors];
        valueArr.splice(rowIndex, 1);
        errorArr.splice(rowIndex, 1);
        onDelete && onDelete(valueArr, errorArr);
    };

    /**
     * @desc 表单回调
     * @param value 表单回调值
     * @param name
     * @param rowIndex 表单所处行下标
     * @param id 表单所处行中的id
     * */
    const onFormItemChange = (name: string, id: string, value: any, rowIndex: number) => {
        const valueArr: IValueList[] = [...valueList];
        Object.keys(valueArr[rowIndex]).forEach(key => {
            if (name === key) valueArr[rowIndex][key] = value;
        });
        onChange && onChange(valueArr, {name, id, value, rowIndex});
    };

    /**
     * @desc 新增事件
     * */
    const onAddEvent = () => {
        if (disabledAdd) return;
        // 根据配置进行valueList更新
        const valueArr: IValueList[] = [...(valueList || [])];
        const errorArr: IErrors[] = [...errors];
        const id = UUID();
        // 取出已经筛选的配置数据
        const configArr: IConfig[] = [...fixedConfig, ...selectedConfig];
        valueArr.push({...getNewItem(configArr, 'value'), [rowKey]: id});
        errorArr.push({...getNewItem(configArr, 'error'), [rowKey]: id});
        onAdd && onAdd(valueArr, errorArr);
    };

    /**
     * @desc  新增时，获取valueList和errors的新增项
     * @param configArr 配置表
     * @param type 区分值和错误
     * */
    const getNewItem = (configArr: IConfig[], type: 'value' | 'error') => {
        return configArr.reduce(
            (acc, cur) => ({
                ...acc,
                [cur.name as string]: type === 'value' ? initValue?.[cur.name as string] : ''
            }),
            {}
        ) as IValueList | IErrors;
    };

    /**
     * @desc 排序
     * @param newValueList 排序后的数组
     * */
    const onDragSort = (newValueList: IValueList[]): void => {
        // 获取排序后 id映射下标集合
        const idMapIndex: Record<string, number> = newValueList.reduce(
            (acc, cur, index) => ({
                ...acc,
                [cur[rowKey]]: index
            }),
            {}
        );
        // 需要交换的下标集合
        const swapIds: number[] = [];
        valueList.forEach((item, idx) => {
            if (idx !== idMapIndex[item[rowKey]]) swapIds.push(idx);
        });
        onSort && onSort(newValueList, swapIds);
    };

    /**
     * @description: 获取两个数组的差值
     * @param {string} currentVal
     * @param {string} preVal
     */
    const getArrDiffSet = (currentVal: string[], preVal: string[]): string => {
        return currentVal.concat(preVal).filter(v => !currentVal.includes(v) || !preVal.includes(v))[0];
    };

    /**
     * 处理添加按钮
     * */
    const handleAddBtn = () => {
        return (
            <div
                className={`add-button ${disabledAdd ? 'disabled-add' : 'normal-button'}`}
                onClick={onAddEvent}
            >
                <PlusCircleF />
                <span className="text">{intl({id: 'add'})}</span>
            </div>
        )
    }

    /**
     * 处理添加按钮是否带提示
     * */
    const handleAddBtnTooltip = () => {
        if (disabledAddTooltip) {
            return (
                <Tooltip
                    disabled={true}
                    placement={disabledAddTooltip.placement || 'top'}
                    {...disabledAddTooltip}
                >
                    {handleAddBtn()}
                </Tooltip>
            );
        }
        return handleAddBtn();
    }

    /**
     * @desc 处理className
     * */
    const handClass = () => {
        let str: string = `${$prefixCls}-dynamic-multi-box`;
        if (className) str += ` ${className}`;
        return str;
    };

    return (
        <div
            className={handClass()}
            ref={domRef}
        >
            <div className="multi-value-content">
                {/* 表头 */}
                {renderTitle}
                {/* 内容 */}
                {isSort && Array.isArray(valueList) && valueList.length > 0 ? (
                    <ReactSortable
                        id={rowKey}
                        list={valueList as any}
                        handle={'.sort-handler'}
                        animation={150}
                        setList={onDragSort}
                    >
                        {renderContent}
                    </ReactSortable>
                ) : (
                    renderContent
                )}
            </div>
            {handleAddBtnTooltip()}
        </div>
    );
};

export default DynamicMultiBox;

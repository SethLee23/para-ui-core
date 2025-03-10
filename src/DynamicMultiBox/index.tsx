/**
 * @author luohq
 * @date 2022/11/7 10:32 AM
 * @description 多值框组件
 */
import React, {ReactNode, FunctionComponent, useEffect, useMemo, useRef, useState} from 'react';
import {IConfig, IErrors, IMultiValueProps, IValueList} from './interface';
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
     * 渲染表头
     * */
    const renderTitle = useMemo(() => {
        const config = [...fixedConfig, ...selectedConfig];
        if (!config?.length) return null;
        const showDeleteIcon = keepLastItem ? valueList.length > 1 : true;
        const isAllHideDelBol = isAllHideDelete();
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
                <div className={`operator-column-40 ${isSort && showDeleteIcon && !isAllHideDelBol ? 'operator-column-80' : ''}`}>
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
    }, [titleMode, fixedConfig, selectedConfig, isSort, isFilter, checked, onCheckChange, onRestoreDefault, rowKey, keepLastItem, valueList, deleteDisable]);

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
                                <div
                                    className={`operator-column-40 ${
                                        isSort && showDeleteIcon && !isAllHideDelBol ? 'operator-column-80' : ''
                                    }`}
                                >
                                    <div
                                        className={`operator-column-icon delete-icon ${
                                            !showDeleteIcon || deleteDisable.includes(id as string) ? 'hidden-icon' : ''
                                        }`}
                                        onClick={() => onDeleteEvent(rowIndex)}
                                    >
                                        {deleteRender ? deleteRender(rowIndex, item, valueList) : <Delete />}
                                    </div>
                                    {isSort && (
                                        <div
                                            className={
                                                !showDeleteIcon || deleteDisable.includes(id as string)
                                                    ? 'hidden-icon'
                                                    : 'center-line'
                                            }
                                        >
                                            <div className={'line'} />
                                        </div>
                                    )}
                                    {isSort && (
                                        <div
                                            className={`sort-handler operator-column-icon ${
                                                !showDeleteIcon ? 'hidden-icon' : ''
                                            }`}
                                        >
                                            <Drag />
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </>
            );
        }
    }, [valueList, isSort, isFilter, errors, fixedConfig, selectedConfig, keepLastItem, deleteRender, rowKey, deleteDisable]);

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

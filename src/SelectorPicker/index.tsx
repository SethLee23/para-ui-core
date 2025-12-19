/**
 * @author linhd
 * @date 2022/8/3 3:50 PM
 * @description 选择器选择
 */
import React, { useState, useRef, ReactNode, useEffect } from 'react';
import clsx from 'clsx';
import HelperText, { HelperTextDetailProps } from '../HelperText';
import Label, { LabelTooltipProps } from '../Label';
import Dropdown from '../Dropdown';
import Selector, { handFieldConfig } from '../Selector';
import AutoTips from '../AutoTips';
import Popover from '../Popover';
import { SelectorFieldConfigProps, SelectorProps } from '../Selector/interface';
import CloseCircleF from '@para-ui/icons/CloseCircleF';
import Down from '@para-ui/icons/Down';
import CloseIcon from '@para-ui/icons/Close';
import { $prefixCls } from '../GlobalContext/constant';
import useFormatMessage from '../GlobalContext/useFormatMessage';
import localeJson from './lang';
import Tooltip, { TooltipProps } from '../Tooltip';
import './index.scss';
import clxs from 'clsx';

//下拉选择器属性
export interface SelectorPickerProps extends HelperTextDetailProps {
    /** className */
    className?: string;
    /** label */
    label?: React.ReactNode;
    /** label 提示信息 */
    labelTooltip?: LabelTooltipProps;
    /** 是否必填 */
    required?: boolean;
    /** 尺寸 */
    size?: 'large' | 'medium' | 'small';
    /** 是否禁用 */
    disabled?: boolean;
    /**
     * 禁用提示
     */
    disabledTooltip?: TooltipProps;
    /** style */
    style?: React.CSSProperties;
    /** placeholder */
    placeholder?: string;
    /** 是否多选 */
    multiple?: boolean;
    /** 超出换行 */
    overLine?: boolean;
    /** 支持清除 */
    allowClear?: boolean;
    /** 值 */
    value?: Record<string, any>[] | Record<string, any>;
    /** 默认值 不受控 */
    defaultValue?: Record<string, any>[] | Record<string, any>;
    /** 自定义tag内容 */
    tagRender?: (item: any) => ReactNode;
    /** 清除回调 */
    onClear?: () => void;
    /** 改变事件 val绑定值, node处理过的数据 rowData原始数据 */
    onChange?: (
        val: Record<string, any>[] | Record<string, any> | null,
        node: Record<string, any>,
        rowData: Record<string, any>
    ) => void;
    /** 选择器属性 */
    selectorProps?: Omit<
        SelectorProps,
        'layout' | 'disabled' | 'value' | 'defaultValue' | 'disabled' | 'onChange' | 'selectMode'
    >;
    /** 浮层渲染容器 */
    getPopupContainer?: (triggerNode: HTMLElement) => HTMLElement;
    /** 更多className */
    morePopoverClassName?: string;
    /** 下拉框className */
    overlayClassName?: string;

    [name: string]: any;
}

interface ConstDataProps {
    /** 计算多选超出不换行定时器 */
    resizeTimer?: any;
    list: Record<string, any>[];
    value?: Record<string, any>[] | Record<string, any>;
    valueCom?: Record<string, any>[] | Record<string, any>;
    openMore?: boolean;
}

//下拉选择器
const SelectorPicker: React.FC<SelectorPickerProps> = props => {
    const intl = useFormatMessage('SelectorPicker', localeJson);
    const {
        className,
        label,
        value,
        defaultValue,
        required = false,
        labelTooltip,
        error = false,
        hideErrorDom,
        helperText,
        size = 'large',
        disabled = false,
        disabledTooltip,
        style,
        placeholder = intl('select'),
        multiple = false,
        allowClear = false,
        overLine = false,
        selectorProps,
        onChange,
        onClear,
        tagRender,
        morePopoverClassName,
        getPopupContainer,
        overlayClassName
    } = props;
    const fieldConfigHand: SelectorFieldConfigProps = handFieldConfig(
        props.selectorProps?.fieldConfig,
        props.selectorProps?.rowKey || 'key'
    ); // 字段配置,对应数据字段
    const selectorFieldConfigHand: SelectorFieldConfigProps = {
        ...fieldConfigHand,
        ...props.selectorProps?.backDataFieldConfig
    }; // 选中值字段配置,对应数据字段
    const [valueCom, setValueCom] = useState<Record<string, any>[] | Record<string, any>>(
        !defaultValue ? [] : defaultValue
    );
    const [open, setOpen] = useState<boolean>(false); // 显示下拉
    const [openMore, setOpenMore] = useState<boolean>(false); // 显示更多
    const [morePos, setMorePos] = useState<number | null>(null); // 超出在原始位置
    const refDom = useRef<HTMLDivElement>(null); // 容器
    const constData = useRef<ConstDataProps>({ list: [] });
    const prefixCls = `${$prefixCls}-selector-picker`;

    constData.current.value = value;
    constData.current.valueCom = valueCom;
    constData.current.openMore = openMore;

    /** 处理value,defaultValue */
    const handValue = () => {
        if (constData.current.value !== undefined) return constData.current.value;
        return constData.current.valueCom;
    };
    /** 处理组件绑定的值 */
    const handComVal = () => {
        const val = handValue();
        let handVal: Record<string, any>[] = !val ? [] : [val];
        if (val instanceof Array) {
            handVal = [...val];
        }
        return handVal;
    };

    constData.current.list = handComVal();

    useEffect(() => {
        if (!overLine && multiple) {
            window.addEventListener('resize', changeSize);
        } else {
            window.removeEventListener('resize', changeSize);
        }
        return () => {
            window.removeEventListener('resize', changeSize);
        };
    }, [overLine, multiple]);

    useEffect(() => {
        changeSize();
        return () => {
            clearTimeout(constData.current.resizeTimer);
        };
    }, [valueCom, value]);

    /**
     * 多选 不换行 计算
     * @param index 数组下标
     */
    const handMultiline = (index?: number) => {
        if (index === null || index === 0) return;
        if (index === undefined) index = constData.current.list.length;
        const refEle = refDom.current;
        if (!refEle) return;
        const boxDom: any = refEle.querySelector('.selector-picker-wrapper-content-check');
        if (!boxDom) return;
        if (boxDom.scrollHeight > boxDom.clientHeight) {
            const num: number = Number(index) - 1;
            // 超出
            setMorePos(num);
            handMultiline(num);
        } else {
            // 一行
            if (constData.current.list.length <= index!) handleCloseMore();
        }
    };

    /** 改变屏幕大小 */
    const changeSize = () => {
        if (constData.current.list.length === 0) return setMorePos(null);
        clearTimeout(constData.current.resizeTimer);
        constData.current.resizeTimer = setTimeout(() => {
            setMorePos(constData.current.list.length);
            handMultiline();
        }, 50);
    };

    //删除当前选中项
    const handleTagRemove = (opt: Record<string, any>, index: number, e: React.MouseEvent) => {
        e.stopPropagation();
        constData.current.list.splice(index, 1);
        onChangeCom([...constData.current.list], {}, {});
    };

    /** 改变事件 val绑定值, node处理过的数据 rowData原始数据 */
    const onChangeCom = (
        val: Record<string, any>[] | Record<string, any> | null,
        node: Record<string, any>,
        rowData: Record<string, any>
    ) => {
        onChange && onChange(val, node, rowData);
        if (!multiple) setOpen(false);
        if (value === undefined) {
            setValueCom(!val ? [] : val);
        }
    };

    /** 处理标题 */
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
    };

    /** 下拉浮层 */
    const renderOverlay = () => {
        const handSelectorProps = (): SelectorProps => {
            const obj: SelectorProps = {
                layout: 'list',
                disabled,
                selectMode: multiple ? 'check' : 'radio',
                value: handValue(),
                defaultValue,
                onChange: onChangeCom,
                ...selectorProps
            };
            return obj;
        };

        return (
            <div
                className={`selector-picker-dropdown-content ${$prefixCls}-scrollbar-small`}
                style={{ width: `${refDom && refDom.current ? refDom.current.offsetWidth : 0}px` }}
            >
                <Selector {...handSelectorProps()} />
            </div>
        );
    };

    /**
     * 点击显示更多
     * @param e 点击元素
     */
    const clickMore = (e: React.MouseEvent) => {
        e.stopPropagation();
        setOpenMore(true);
        setOpen(false);
    };

    // 关闭显示更多
    const handleCloseMore = () => {
        if (constData.current.openMore) setOpenMore(false);
    };

    //全部清空
    const handleAllClear = (e: React.MouseEvent) => {
        e.stopPropagation();
        setOpen(false);
        onClear?.();
        onChangeCom(null, {}, {});
    };

    /** 显示下拉 */
    const onVisibleChange = (bol: boolean) => {
        if (disabled) return;
        setOpen(bol);
    };

    /** 处理单/多选内容 */
    const handDetail = () => {
        if (multiple) {
            // 多选
            return (
                <div className={'selector-picker-wrapper-content-check'}>
                    {constData.current.list.map((item: Record<string, any>, index: number) => {
                        if (morePos !== null && morePos <= index) return null;
                        const labelStr: string = selectorFieldConfigHand.mainTitle || '';
                        const valKey: string = selectorFieldConfigHand.key || '';
                        const val = item[labelStr] || item[valKey];
                        const renderVal = tagRender && tagRender(item);
                        let isClose: boolean = true;
                        if (disabled === true) {
                            isClose = false; // 禁用不显示×
                        }
                        return (
                            <div
                                className={
                                    isClose
                                        ? 'check-select-content-item'
                                        : 'check-select-content-item check-select-content-item-noclose'
                                }
                                key={index}
                            >
                                <span>
                                    <AutoTips placement={'top-start'}>{renderVal || val}</AutoTips>
                                </span>
                                {isClose && (
                                    <CloseIcon onClick={(e: React.MouseEvent) => handleTagRemove?.(item, index, e)} />
                                )}
                            </div>
                        );
                    })}
                    {(() => {
                        if (morePos !== null && constData.current.list.length > morePos) {
                            return (
                                <div
                                    className="check-select-content-item check-select-content-item-more"
                                    onClick={clickMore}
                                >
                                    <span>+{constData.current.list.length - morePos}</span>
                                </div>
                            );
                        }
                    })()}
                </div>
            );
        }
        // 单选
        const labelStr: string = selectorFieldConfigHand.mainTitle || '';
        const valKey: string = selectorFieldConfigHand.key || '';
        const val = constData.current.list[0]?.[labelStr] || constData.current.list[0]?.[valKey];
        const renderVal = tagRender && tagRender(constData.current.list[0]);
        const resultVal = renderVal || val;
        return (
            <div className={'selector-picker-wrapper-content-radio'}>
                {overLine ? resultVal : <AutoTips placement={'top-start'}>{resultVal}</AutoTips>}
            </div>
        );
    };

    /** 处理内容 */
    const renderTagContent = () => {
        if (!constData.current.list.length) return null;
        return <div className={'selector-picker-wrapper-content'}>{handDetail()}</div>;
    };

    /** dropdown 主体 */
    const renderAnchor = () => {
        return (
            <div className="selector-picker-wrapper">
                {/* 内容 */}
                {renderTagContent()}
                {/* placeholder */}
                {!constData.current.list.length && <span className={'selector-picker-placeholder'}>{placeholder}</span>}
                {/* 下拉图标 */}
                <span className={'selector-picker-arrow'}>
                    <Down />
                </span>
                {/* 清除图标 */}
                {allowClear && constData.current.list.length && !disabled ? (
                    <span
                        className={`selector-picker-clear`}
                        onClick={handleAllClear}
                    >
                        <CloseCircleF />
                    </span>
                ) : null}
            </div>
        );
    };

    /** 多选更多弹窗内容 */
    const morePopoverContent = () => {
        return (
            <div className="select-more">
                <div className="select-more-title">
                    {/* 已选中 */}
                    <span>{intl({ id: 'more' })}</span>
                    {/*<span>({constData.current.list.length - Number(morePos)})</span>*/}
                </div>
                <div className="select-more-content">
                    {constData.current.list.map((item: Record<string, any>, index: number) => {
                        if (morePos !== null && morePos > index) return null;
                        const labelStr: string = selectorFieldConfigHand.mainTitle || '';
                        const valKey: string = selectorFieldConfigHand.key || '';
                        const val = item[labelStr] || item[valKey];
                        const renderVal = tagRender && tagRender(item);
                        let isClose: boolean = true;
                        if (disabled === true) {
                            isClose = false; // 禁用不显示×
                        }
                        return (
                            <div
                                className="select-more-content-item"
                                key={index}
                            >
                                <span>
                                    <AutoTips placement={'top-start'}>{renderVal || val}</AutoTips>
                                </span>
                                {isClose && (
                                    <CloseIcon onClick={(e: React.MouseEvent) => handleTagRemove?.(item, index, e)} />
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        );
    };

    // 处理下拉框更多class
    const handleClassMorePopover = (): string => {
        let str: string = `${$prefixCls}-selector-more-popover ${$prefixCls}-scrollbar-small`;
        if (size) str += ` ${$prefixCls}-selector-more-popover-${size}`;
        if (morePopoverClassName) str += ` ${morePopoverClassName}`;
        return str;
    };

    /** 多选超出popover */
    const morePopover = () => {
        return (
            <Popover
                placement="rightTop"
                visible={openMore}
                content={morePopoverContent()}
                onVisibleChange={handleCloseMore}
                overlayClassName={handleClassMorePopover()}
            >
                {renderAnchor()}
            </Popover>
        );
    };

    /** 处理内容 */
    const renderContent = () => {
        return (
            <Dropdown
                visible={open}
                destroyPopupOnHide={true}
                overlay={renderOverlay()}
                placement={'bottomLeft'}
                trigger={['click']}
                onVisibleChange={onVisibleChange}
                overlayClassName={clxs(`${$prefixCls}-selector-picker-dropdown`, overlayClassName, { [`${$prefixCls}-selector-picker-dropdown-search`]: selectorProps?.search })}
                getPopupContainer={getPopupContainer}
            >
                {disabledTooltip ? (
                    <Tooltip
                        disabled={true}
                        {...disabledTooltip}
                    >
                        {morePopover()}
                    </Tooltip>
                ) : (
                    morePopover()
                )}
            </Dropdown>
        );
    };

    /** 生成cls */
    const makeCls = () => {
        return clsx(prefixCls, className, {
            [`${prefixCls}-focused`]: open,
            [`${prefixCls}-disabled`]: disabled,
            [`${prefixCls}-error`]: error,
            [`${prefixCls}-clear`]: allowClear && constData.current.list.length,
            [`${prefixCls}-${size}`]: size,
            [`${prefixCls}-wrap`]: overLine,
            [`${prefixCls}-nowrap`]: !overLine
        });
    };

    return (
        <div
            className={makeCls()}
            style={style}
            ref={refDom}
        >
            {renderLabel()}
            {renderContent()}
            <HelperText
                error={error}
                helperText={helperText}
                hideErrorDom={hideErrorDom}
            />
        </div>
    );
};

export default SelectorPicker;

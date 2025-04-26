/**
 * @author linhd
 * @date 2021/8/11 13:53
 * @description 数字输入框
 */
import React, {FunctionComponent, useState, useEffect, useRef, ReactNode, useMemo} from 'react';
import RcInputNumber from 'rc-input-number';
import ExpandLess from '@para-ui/icons/Up';
import Down from '@para-ui/icons/Down';
import Label, {LabelTooltipProps} from '../Label';
import HelperText, {HelperTextDetailProps} from '../HelperText';
import Tooltip, {TooltipProps} from '../Tooltip';
import {$prefixCls, $rcPrefixCls} from '../GlobalContext/constant';
import './index.scss';

export interface InputNumberProps extends HelperTextDetailProps {
    /** 样式class */
    className?: string;
    /** style */
    style?: React.CSSProperties;
    /** 大小 */
    size?: 'small' | 'medium' | 'large';
    /** 间隔 */
    step?: number;
    /** 最大值 */
    max?: number;
    /** 最小值 */
    min?: number;
    /** 标题 */
    label?: ReactNode;
    /** 标题在外,还是在内 */
    labelMode?: 'outside' | 'inside';
    /** 标题提示 */
    labelSign?: ReactNode;
    /** 帮组提示信息 */
    labelTooltip?: LabelTooltipProps;
    /** 提示语 */
    placeholder?: ReactNode;
    /** 按钮模式 左右/上下/无 */
    btnMode?: 'lr' | 'tb' | 'none';
    /** 是否禁用 */
    disabled?: boolean;
    /**
     * 禁用提示
     */
    disabledTooltip?: TooltipProps;
    disabledTooltipAdd?: TooltipProps;
    disabledTooltipReduce?: TooltipProps;
    /** 禁用加 */
    disabledAdd?: boolean;
    /** 禁用减 */
    disabledReduce?: boolean;
    /** 是否必填 */
    required?: boolean;
    /** 是否启用键盘快捷行为 */
    keyboard?: boolean;
    /** 是否自动获取焦点 */
    autoFocus?: boolean;
    /** 只读 */
    readOnly?: boolean;
    /** 指定输入框展示值的格式 */
    formatter?: (
        value: number | string,
        info: {
            userTyping: boolean;
            input: string;
        }
    ) => string;
    /** 指定从 formatter 里转换回数字的方式，和 formatter 搭配使用 */
    parser?: (displayValue: string) => number;
    /** 默认值 不受控 */
    defaultValue?: number | null;
    /** 默认值 受控 */
    value?: number | null;
    /** 前缀 */
    addonBefore?: ReactNode;
    /** 后缀 */
    addonAfter?: ReactNode;
    /** 改变事件 number / null */
    onChange?: (value: any) => void;
    /** 回车事件 */
    onEnter?: (event: React.KeyboardEvent<HTMLInputElement>) => void;
    /** 失去焦点 */
    onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
    /** 得到焦点 */
    onFocus?: (event: React.FocusEvent<HTMLInputElement>) => void;

    [name: string]: any;
}

export const InputNumber: FunctionComponent<InputNumberProps> = (props: InputNumberProps) => {
    const {
        className,
        style,
        step = 1,
        min,
        max,
        size = 'large',
        placeholder = '',
        label,
        labelTooltip,
        labelMode = 'outside',
        labelSign,
        btnMode = 'tb',
        disabled = false,
        disabledTooltip,
        disabledTooltipAdd,
        disabledTooltipReduce,
        readOnly = false,
        disabledAdd = false,
        disabledReduce = false,
        required = false,
        error = false,
        hideErrorDom,
        helperText = '',
        keyboard = true,
        autoFocus = false,
        formatter,
        parser,
        value,
        onChange,
        onEnter,
        onBlur,
        onFocus,
        addonBefore,
        addonAfter,
        ...otherProps
    } = props;
    const [focus, setFocus] = useState<boolean>(false); // 是否获取焦点
    const [valueCom, setValueCom] = useState<number | null>();
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (props.defaultValue !== undefined) setValueCom(props.defaultValue);
    }, []);

    // 监听value
    useEffect(() => {
        if (value !== undefined) {
            setValueCom(value);
        }
    }, [value]);

    const handValue = () => {
        if (props.value === undefined) return valueCom;
        return value;
    };

    const clickPlaceholder = () => {
        if (disabled || readOnly) return;
        const dom: any = inputRef && inputRef.current;
        dom.focus();
    };

    /** 得到焦点 */
    const onFocusCom = (event: React.FocusEvent<HTMLInputElement>) => {
        setFocus(true);
        onFocus && onFocus(event);
    };

    /** 失去焦点 */
    const onBlurCom = (event: React.FocusEvent<HTMLInputElement>) => {
        setFocus(false);
        onBlur && onBlur(event);
    };

    /*
    * 进度计算
    * */
    const preciseOperation = (operation: any, ...args: any) => {
        const precision = Math.pow(10, 12); // 12位精度
        const scaled = args.map((n: number) => Math.round(n * precision));
        const result = scaled.reduce(operation) / precision;
        return parseFloat(result.toFixed(12));
    }

    /* 点击加减按钮 */
    const onClickBtn = (type: 'add' | 'reduce') => () => {
        if (type === 'add' && (disabled || disabledAdd || readOnly)) return;
        if (type === 'reduce' && (disabled || disabledReduce || readOnly)) return;
        const val = valueCom === undefined ? 0 : Number(valueCom);
        let valH: number;
        if (type === 'add') {
            valH = preciseOperation((a: number, b: number) => a + b, val, step)
        } else {
            valH = preciseOperation((a: number, b: number) => a - b, val, step)
        }
        onChangeCom(valH);
    }

    /** 改变事件 */
    const onChangeCom = (val: any) => {
        if (props.value === undefined) {
            setValueCom(val);
        }
        onChange && onChange(val);
    };

    /** 外标题 */
    const outSideMemo = useMemo(() => {
        const showTag: boolean = Boolean(required || labelSign || label);
        if (labelMode === 'outside' && showTag) {
            const handLabelClass = () => {
                let str = 'input-number-label';
                if (labelTooltip && labelTooltip.className) {
                    str += ` ${labelTooltip.className}`;
                }
                return str;
            };
            return (
                <Label
                    label={label}
                    required={required}
                    labelSign={labelSign}
                    {...labelTooltip}
                    className={handLabelClass()}
                />
            );
        }
    }, [labelMode, label, labelSign, required]);

    /** 处理placeholder, 内标题 */
    const handPlaceholderLabel = () => {
        const val = handValue();
        if (focus || (val !== undefined && val !== null)) return undefined; // 得到焦点不显示 或者 (存在val值)
        const handPlaceholderCom = () => {
            if (labelMode === 'outside') return placeholder; // 外标题只返回placeholder
            return (
                <>
                    {label || placeholder}
                    {required && <span className="input-number-required">*</span>}
                    {labelSign && <span>{labelSign}</span>}
                </>
            );
        };
        return (
            <span
                className="input-number-label-placeholder"
                onClick={clickPlaceholder}
            >
                {handPlaceholderCom()}
            </span>
        );
    };

    /*
    * 后缀
    * */
    const addonAfterDom = () => {
        if (addonAfter) {
            return (
                <div className="input-number-content-after">{addonAfter}</div>
            )
        }
    };

    /*
   * 前缀
   * */
    const addonBeforeDom = () => {
        if (addonBefore) {
            return (
                <div className="input-number-content-before">{addonBefore}</div>
            )
        }
    };

    /* 处理加减按钮 */
    const handleInputNumberBtn = () => {
        if (btnMode === 'none') return null;
        return (
            <div className={'input-number-btn'}>
                <Tooltip
                    disabled={true}
                    placement={'top-end'}
                    {...disabledTooltipAdd}
                >
                    <span className="tb-btn-top" onClick={onClickBtn('add')}><ExpandLess/></span>
                </Tooltip>
                <Tooltip
                    disabled={true}
                    placement={'bottom-end'}
                    {...disabledTooltipReduce}
                >
                    <span className="tb-btn-bottom" onClick={onClickBtn('reduce')}><Down/></span>
                </Tooltip>
            </div>
        )
    }

    /** 内容渲染 */
    const contentRender = () => {
        return (
            <div className="input-number-content">
                {addonBeforeDom()}
                <div className="input-number-content-within">
                    <RcInputNumber
                        ref={inputRef}
                        step={step}
                        min={min}
                        max={max}
                        keyboard={keyboard}
                        disabled={disabled}
                        value={handValue() as any}
                        autoFocus={autoFocus}
                        readOnly={readOnly}
                        formatter={formatter as any}
                        parser={parser as any}
                        prefixCls={$rcPrefixCls}
                        //upHandler={addonBeforeDom(true)}
                        //downHandler={addonAfterDom(true)}
                        onChange={onChangeCom}
                        onFocus={onFocusCom}
                        onBlur={onBlurCom}
                        onPressEnter={onEnter}
                        {...otherProps}
                    />
                    {handPlaceholderLabel()}
                </div>
                {addonAfterDom()}
                {handleInputNumberBtn()}
            </div>
        );
    };

    /** 处理内容 */
    const handleContent = () => {
        if (disabledTooltip) {
            return (
                <Tooltip
                    disabled={true}
                    {...disabledTooltip}
                >
                    {contentRender()}
                </Tooltip>
            );
        }
        return contentRender();
    };

    /** 处理class */
    const handClass = () => {
        let str: string = `${$prefixCls}-input-number `;
        if (className) str += ` ${className}`;
        if (size) str += ` ${$prefixCls}-input-number-${size}`;
        if (btnMode) {
            str += ` ${$prefixCls}-input-number-${btnMode === 'none' ? 'none' : 'tb'}`;
        }
        if (focus) str += ` ${$prefixCls}-input-number-focus`;
        if (disabled) str += ` ${$prefixCls}-input-number-disabled`;
        if (disabledAdd) str += ` ${$prefixCls}-input-number-disabled-add`;
        if (disabledReduce) str += ` ${$prefixCls}-input-number-disabled-reduce`;
        if (error) str += ` ${$prefixCls}-input-number-error`;
        if (addonAfter) str += ` ${$prefixCls}-input-number-after`;
        if (addonBefore) str += ` ${$prefixCls}-input-number-before`;
        return str;
    };

    return (
        <div
            className={handClass()}
            style={style}
        >
            {outSideMemo}
            {handleContent()}
            {/* 错误提示 */}
            <HelperText
                className="input-number-error-text"
                error={error}
                helperText={helperText}
                hideErrorDom={hideErrorDom}
            />
        </div>
    );
};

export default InputNumber;

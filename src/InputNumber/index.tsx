/**
 * @author linhd
 * @date 2021/8/11 13:53
 * @description 数字输入框
 */
import React, {FunctionComponent, useState, useEffect, useRef} from 'react';
import ExpandLess from "@para-ui/icons/Up";
import Down from "@para-ui/icons/Down";
import Minus from "@para-ui/icons/Minus";
import Plus from "@para-ui/icons/Plus";
import TextField, {TextFieldProps} from "../TextField";
import './index.scss'

export interface InputNumberProps extends Omit<TextFieldProps, 'onChange' | 'defaultValue' | 'value'> {
    /** 间隔 */
    step?: number;
    /** 最大值 */
    max?: number;
    /** 最小值 */
    min?: number;
    /** 按钮模式 左右/上下/无 */
    btnMode?: 'lr' | 'tb' | 'none',
    /** 输入框值 不受控 */
    defaultValue?: number | null;
    /** 输入框值 受控 */
    value?: number | null;
    /** 禁止输入字符 默认[e] */
    disabledStr?: (string | number)[];
    /** 禁用加 */
    disabledAdd?: boolean;
    /** 禁用减 */
    disabledReduce?: boolean;
    /** 改变值 */
    onChange?: (val: any, event: any) => void;
}

// 加
function accAdd(arg1: number, arg2: number) {
    if (isNaN(arg1)) {
        arg1 = 0;
    }
    if (isNaN(arg2)) {
        arg2 = 0;
    }
    arg1 = Number(arg1);
    arg2 = Number(arg2);
    var r1, r2, m, c;
    try {
        r1 = arg1.toString().split(".")[1].length;
    } catch (e) {
        r1 = 0;
    }
    try {
        r2 = arg2.toString().split(".")[1].length;
    } catch (e) {
        r2 = 0;
    }
    c = Math.abs(r1 - r2);
    m = Math.pow(10, Math.max(r1, r2));
    if (c > 0) {
        var cm = Math.pow(10, c);
        if (r1 > r2) {
            arg1 = Number(arg1.toString().replace(".", ""));
            arg2 = Number(arg2.toString().replace(".", "")) * cm;
        } else {
            arg1 = Number(arg1.toString().replace(".", "")) * cm;
            arg2 = Number(arg2.toString().replace(".", ""));
        }
    } else {
        arg1 = Number(arg1.toString().replace(".", ""));
        arg2 = Number(arg2.toString().replace(".", ""));
    }
    return (arg1 + arg2) / m;
}

// 减
function accSub(arg1: number, arg2: number) {
    if (isNaN(arg1)) {
        arg1 = 0;
    }
    if (isNaN(arg2)) {
        arg2 = 0;
    }
    arg1 = Number(arg1);
    arg2 = Number(arg2);

    var r1, r2, m, n;
    try {
        r1 = arg1.toString().split(".")[1].length;
    } catch (e) {
        r1 = 0;
    }
    try {
        r2 = arg2.toString().split(".")[1].length;
    } catch (e) {
        r2 = 0;
    }
    m = Math.pow(10, Math.max(r1, r2)); //last modify by deeka //动态控制精度长度
    n = (r1 >= r2) ? r1 : r2;
    return ((arg1 * m - arg2 * m) / m).toFixed(n);
}

export const InputNumber: FunctionComponent<InputNumberProps> = (props: InputNumberProps) => {
    const {
        className,
        style,
        max,
        min,
        defaultValue,
        value,
        size = 'large',
        btnMode = 'tb',
        disabled = false,
        disabledStr = ['e'],
        disabledAdd = false,
        disabledReduce = false,
        onChange,
        step = 1,
        onKeydown,
        onEnter,
        onBlur,
        ...otherProps
    } = props;
    const [valueCom, setValueCom] = useState<number | null>();

    useEffect(() => {
        if (props.defaultValue !== undefined) {
            setValueCom(props.defaultValue);
        }
    }, [])

    useEffect(() => {
        if (value !== undefined) {
            setValueCom(value);
        }
    }, [value])

    const limitHand = (val: number) => {
        // 存在最小值,切当前值小于最小值,那么最小值赋值给val
        if (min !== undefined && Number(val) < min) {
            val = min;
        }
        // 存在最大值,切当前值大于最大值,那么最大值赋值给val
        if (max !== undefined && Number(val) > max) {
            val = max;
        }
        return val;
    }

    /**
     * 加
     * @param event 元素
     */
    const add = (event: any) => {
        if (disabled || disabledAdd || (valueCom && max !== undefined && valueCom >= max)) return;
        let val = accAdd(Number(valueCom || ''), step);
        val = limitHand(val);
        // 处理后的值跟上一次的值一样,不返回
        if (val === valueCom) {
            return;
        }
        if (props.value === undefined) setValueCom(val);
        onChange && onChange(val, event);
    }

    /**
     * 减
     * @param event 元素
     */
    const reduce = (event: any) => {
        if (disabled || disabledReduce || (valueCom && min !== undefined && valueCom <= min)) return;
        let val = Number(accSub(Number(valueCom || ''), step));
        val = limitHand(val);
        // 处理后的值跟上一次的值一样,不返回
        if (val === valueCom) {
            return;
        }
        if (props.value === undefined) setValueCom(val);
        onChange && onChange(val, event);
    }

    // 后
    const addonAfterDom = () => {
        if (disabled) return undefined;
        // 上下
        if (btnMode === 'tb') {
            return (
                <div className="tb-btn">
                    <span className="tb-btn-top" onClick={add}><ExpandLess /></span>
                    <span className="tb-btn-bottom" onClick={reduce}><Down /></span>
                </div>
            )
        }
        // 左右
        if (btnMode === 'lr') {
            return <span className="reduce-btn" onClick={reduce}><Minus /></span>;
        }
        return undefined;
    }

    // 前
    const addonBeforeDom = () => {
        if (disabled) return undefined;
        // 上下
        if (btnMode === 'tb') {
            return undefined;
        }
        // 左右
        if (btnMode === 'lr') {
            return <span className="add-btn" onClick={add}><Plus /></span>;
        }
        return undefined;
    }

    /**
     * 键盘按下
     * @param event {React.KeyboardEvent<HTMLInputElement>} 元素
     */
    const onKeyDownCom = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (disabledStr) {
            for (let i = 0, l = disabledStr.length; i < l; i++) {
                const item: string | number = disabledStr[i];
                if (event.key === item) {
                    event.preventDefault();
                }
            }
        }
        if (event.keyCode === 13) onEnter && onEnter(event);
        onKeydown && onKeydown(event);
    }

    /**
     * 改变输入框
     * @param event {React.ChangeEvent<HTMLInputElement>} 元素
     */
    const onChangeCom = (event: React.ChangeEvent<HTMLInputElement>) => {
        let val: any = event.target.value;
        if (val === '') val = null;
        if (val) val = Number(val);
        val = limitHand(val);
        if (val === valueCom) {
            return;
        }
        if (props.value === undefined) setValueCom(val);
        onChange && onChange(val, event);
    }

    /**
     * 失去焦点
     * @param e
     */
    const onBlurCom = (e: React.FocusEvent<HTMLInputElement>) => {
        if (valueCom !== undefined) {
            const val = limitHand(Number(valueCom));
            if (valueCom !== val) {
                if (props.value === undefined) setValueCom(val);
                onChange && onChange(val, e);
            }
        }
        onBlur && onBlur(e);
    }

    /**
     * 处理class
     * @return {string}
     */
    const handClass = (): string => {
        let str: string = 'paraui-input-number';
        if (className) str += ' ' + className;
        if (size) str += ' input-number-' + size;
        if (disabled) str += ' input-number-disabled';
        if (disabledAdd || ((valueCom !== undefined && valueCom !== null) && max !== undefined && valueCom >= max))
            str += ' input-number-disabled-add';
        if (disabledReduce || ((valueCom !== undefined && valueCom !== null) && min !== undefined && valueCom <= min))
            str += ' input-number-disabled-reduce';
        if (btnMode) str += ' input-number-' + btnMode;
        if ((valueCom !== undefined && valueCom !== null) && ((max !== undefined && valueCom > max) || (min !== undefined && valueCom < min))) {
            str += ' input-number-limit';
        }
        return str;
    }

    return (
        <div className={handClass()} style={style}>
            <TextField
                {...otherProps}
                step={step}
                value={(valueCom === undefined || valueCom === null) ? '' : valueCom}
                type={"number"}
                size={size}
                disabled={disabled}
                addonAfter={addonAfterDom()}
                addonBefore={addonBeforeDom()}
                onChange={onChangeCom}
                onKeyDown={onKeyDownCom}
                onBlur={onBlurCom}
                min={min}
                max={max}
            />
        </div>
    );
}

export default InputNumber;

/**
 * @author linhd
 * @date 2024/7/29 10:21
 * @description 范围输入框
 */
import React, {FunctionComponent, useEffect, useState, ReactNode, useRef} from 'react';
import {$prefixCls} from '../GlobalContext/constant';
import Label, {LabelTooltipProps} from '../Label';
import InputNumber, {InputNumberProps} from '../InputNumber';
import HelperText, {HelperTextDetailProps} from '../HelperText';
import clsx from "clsx"
import Tooltip, {TooltipProps} from '../Tooltip';
import {DeepClone} from "@paraview/lib";
import './index.scss';

export interface RangeInputProps extends HelperTextDetailProps {
    /** 样式class */
    className?: string;
    /** style */
    style?: React.CSSProperties;
    /** 标题 */
    label?: ReactNode;
    /** 帮组提示信息 */
    labelTooltip?: LabelTooltipProps;
    /** 尺寸 */
    size?: 'small' | 'medium' | 'large';
    /** 是否必填 */
    required?: boolean;
    /** 是否禁用 */
    disabled?: boolean | [boolean, boolean];
    /**
     * 禁用提示
     */
    disabledTooltip?: TooltipProps | [TooltipProps, TooltipProps];
    /** 默认值 不受控 */
    defaultValue?: [number | null, number | null];
    /** 默认值 */
    value?: [number | null, number | null];
    /** 中间符号 */
    separator?: ReactNode;
    /** 单位 */
    unit?: ReactNode;
    /** 提示语 */
    placeholder?: ReactNode | [ReactNode, ReactNode];
    /** 警告提示语 */
    warningMessage?: ReactNode;
    /** 警告提示语消失时间 */
    warnTime?: number;
    /** 输入框其他参数 */
    otherProps?: [InputNumberProps, InputNumberProps];
    /**
     * 改变值
     * */
    onChange?: (val: [number | null, number | null], index: number) => void;
    /** 失去焦点 */
    onBlur?: (event: React.FocusEvent<HTMLInputElement>, index: number) => void;
    /** 得到焦点 */
    onFocus?: (event: React.FocusEvent<HTMLInputElement>, index: number) => void;
    /** 回车事件 */
    onEnter?: (event: React.KeyboardEventHandler<HTMLInputElement>, index: number) => void;
}

interface ConstDataProps {
    timer: any
}

export const RangeInput: FunctionComponent<RangeInputProps> = (props: RangeInputProps) => {
    const {
        className,
        style,
        label,
        labelTooltip,
        size = 'large',
        required = false,
        disabled = false,
        disabledTooltip,
        warningMessage,
        warnTime = 2000,
        defaultValue,
        value,
        error = false,
        hideErrorDom,
        helperText = '',
        separator = '~',
        unit,
        placeholder,
        onFocus,
        onBlur,
        onEnter,
        onChange,
        otherProps
    } = props;
    const [valueCom, setValueCom] = useState<[number | null, number | null]>([null, null]);
    const [focus, setFocus] = useState<boolean>(false); // 是否获取焦点
    const [showWarning, setShowWarning] = useState<boolean>(false);
    const constData = useRef<ConstDataProps>({
        timer: null
    })

    useEffect(() => {
        if (props.defaultValue !== undefined) setValueCom(props.defaultValue);
    }, []);

    // 监听value
    useEffect(() => {
        if (value !== undefined) {
            setValueCom(value);
        }
    }, [value]);

    /** 处理placeholder */
    const handlePlaceholder = (index: number) => {
        if (placeholder && placeholder instanceof Array) {
            return placeholder[index];
        }
        return placeholder;
    }

    /** 处理disabled */
    const handleDisabled = (index: number) => {
        if (disabled && disabled instanceof Array) {
            return disabled[index];
        }
        return disabled;
    }

    /** 得到焦点 */
    const onFocusCom = (index: number) => (event: React.FocusEvent<HTMLInputElement>) => {
        setFocus(true);
        onFocus && onFocus(event, index);
    }

    /** 失去焦点 */
    const onBlurCom = (index: number) => (event: React.FocusEvent<HTMLInputElement>) => {
        setFocus(false);
        onBlur && onBlur(event, index);
        if (valueCom[0] !== null && valueCom[1] !== null) {
            if (valueCom[0] > valueCom[1]) {
                onChangeCom(index)(null);
                if (warningMessage) handleWarn()
            }
        }
    }

    const handleWarn = () => {
        clearTimeout(constData.current.timer);
        setShowWarning(true);
        constData.current.timer = setTimeout(() => {
            setShowWarning(false);
        }, warnTime)
    }

    /** 回车事件 */
    const onEnterCom = (index: number) => (event: React.KeyboardEventHandler<HTMLInputElement>) => {
        onEnter && onEnter(event, index);
    }

    /** change事件 */
    const onChangeCom = (index: number) => (val: number | null) => {
        const valHandle = valueCom ? DeepClone(valueCom) : [];
        valHandle[index] = val;
        if (props.value === undefined) {
            setValueCom(valHandle);
        }
        onChange && onChange(valHandle, index);
    }

    const contentRender = () => {
        return (
            <div className={'range-input-content'}>
                <InputNumber
                    {...(otherProps && otherProps[0])}
                    btnMode={"none"}
                    hideErrorDom={true}
                    placeholder={handlePlaceholder(0)}
                    disabled={handleDisabled(0)}
                    disabledTooltip={disabledTooltip?.[0]}
                    value={valueCom[0]}
                    onFocus={onFocusCom(0)}
                    onBlur={onBlurCom(0)}
                    onPressEnter={onEnterCom(0)}
                    onChange={onChangeCom(0)}
                />
                <span className={'separator'}>{separator}</span>
                <InputNumber
                    {...(otherProps && otherProps[1])}
                    btnMode={"none"}
                    hideErrorDom={true}
                    placeholder={handlePlaceholder(1)}
                    disabled={handleDisabled(1)}
                    disabledTooltip={disabledTooltip?.[1]}
                    value={valueCom[1]}
                    onFocus={onFocusCom(1)}
                    onBlur={onBlurCom(1)}
                    onPressEnter={onEnterCom(1)}
                    onChange={onChangeCom(1)}
                />
                {
                    unit && <span className={'unit'}>{unit}</span>
                }
            </div>
        )
    }


    /** 处理内容 */
    const handleContent = () => {
        if (disabledTooltip && !(disabledTooltip instanceof Array)) {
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

    const handleError = () => {
        if (showWarning) {
            return (
                <HelperText
                    className="range-input-warning-text"
                    helperText={warningMessage}
                    hideErrorDom={hideErrorDom}
                />
            )
        }
        return (
            <HelperText
                className="range-input-error-text"
                error={error}
                helperText={helperText}
                hideErrorDom={hideErrorDom}
            />
        )
    }

    return (
        <div
            className={clsx(
                className,
                `${$prefixCls}-range-input`,
                `${$prefixCls}-range-input-${size}`,
                {
                    [`${$prefixCls}-range-input-focus`]: focus,
                    [`${$prefixCls}-range-input-disabled`]: disabled === true || (handleDisabled(0) && handleDisabled(1)),
                    [`${$prefixCls}-range-input-error`]: error,
                }
            )}
            style={style}
        >
            <Label
                label={label}
                required={required}
                {...labelTooltip}
            />
            {handleContent()}
            {handleError()}
        </div>
    );
};

export default RangeInput;

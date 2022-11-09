/**
 * @author linhd
 * @date 2021/8/4 14:18
 * @description 单选框组
 */
import React, {FunctionComponent, ReactNode, useEffect, useState} from 'react';
import Radio, {RadioProps} from '../Radio';
import Label, {LabelTooltipProps} from "../Label";
import HelperText, {HelperTextDetailProps} from "../HelperText";
import {$prefixCls} from '../GlobalContext/constant';
import './index.scss';

export interface RadioListProps extends RadioProps {
    [name: string]: any;
}

export interface RadioGroupProps extends HelperTextDetailProps {
    /** 样式class */
    className?: string;
    /** style */
    style?: React.CSSProperties;
    /** 间距 只有在横向布局的时候生效 */
    spacing?: string;
    /** 标题 */
    label?: ReactNode;
    /** 帮组提示信息 */
    labelTooltip?: LabelTooltipProps;
    /** 尺寸 */
    size?: 'small' | 'medium' | 'large';
    /** 是否必填 */
    required?: boolean;
    /** 布局方式 横向/竖向 */
    row?: boolean;
    /** 是否禁用 */
    disabled?: boolean;
    /** 默认值 不受控 */
    defaultValue?: any;
    /** 默认值 */
    value?: any;
    /** 选中选值 */
    id?: string;
    /** 选项数据 */
    list: RadioListProps[];
    /** 改变值 */
    onChange?: (val: any, item?: RadioListProps) => void;

    [name: string]: any;
}

export const RadioGroup: FunctionComponent<RadioGroupProps> = (props: RadioGroupProps) => {
    const {
        className = '',
        style,
        label = '',
        labelTooltip,
        spacing = '28px',
        size = 'large',
        row = true,
        disabled = false,
        required = false,
        error = false,
        hideErrorDom,
        helperText = '',
        id = 'name',
        value,
        list,
        onChange
    } = props;
    const [valueCom, setValueCom] = useState<any>();

    useEffect(() => {
        if (props.defaultValue !== undefined) setValueCom(props.defaultValue);
    }, [])

    useEffect(() => {
        if (value !== undefined) setValueCom(value);
    }, [value])

    /**
     * 改变值
     * @param item 点击当前项数据
     */
    const onchangeCom = (item: RadioListProps) => () => {
        const name: any = item[id]; // 值
        if (value === name) return;
        if (props.value === undefined) setValueCom(name);
        onChange && onChange(name, item);
    }

    const handLabel = () => {
        if (label || required) {
            const handLabelClass = () => {
                let str = 'radio-group-label';
                if (labelTooltip && labelTooltip.className) {
                    str += ' ' + labelTooltip.className
                }
                return str;
            }
            return (
                <Label
                    label={label}
                    required={required}
                    {...labelTooltip}
                    className={handLabelClass()}
                />
            )
        }
        return null;
    }

    /**
     * @description 处理单选框每一项样式
     * */
    const handStyleItem = (item: RadioListProps, index: number) => {
        const obj: React.CSSProperties = {
            ...item.style
        };
        if (spacing && row && list.length !== index + 1) {
            obj.marginRight = spacing;
        }
        return obj;
    }

    // 处理class
    const handClass = (): string => {
        let str: string = $prefixCls + '-radio-group';
        if (className) str += ' ' + className;
        if (size) str += ` ${$prefixCls}-radio-group-size`;
        if (error) str += ` ${$prefixCls}-radio-group-error`;
        if (disabled) str += ` ${$prefixCls}-radio-group-disabled`;
        if (row) str += ` ${$prefixCls}-radio-group-row`;
        else str += ` ${$prefixCls}-radio-group-column`;
        return str;
    }

    return (
        <div className={handClass()} style={style}>
            {handLabel()}
            <div className="radio-group-content">
                {
                    list.map((item: RadioListProps, index: number) => {
                        return (
                            <Radio
                                {...item}
                                style={handStyleItem(item, index)}
                                checked={valueCom === item[id]}
                                size={size}
                                disabled={Boolean(disabled || item.disabled)}
                                key={index}
                                onChange={onchangeCom(item)}
                            />
                        )
                    })
                }
            </div>
            {/* 错误提示 */}
            <HelperText className="radio-group-error-text" error={error} helperText={helperText}
                hideErrorDom={hideErrorDom} />
        </div>
    );
}

export default RadioGroup;

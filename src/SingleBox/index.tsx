/**
 * @author linhd
 * @date 2021/8/23 14:20
 * @description 单值框
 */
import React, {FunctionComponent, useState, useEffect, ReactNode} from 'react';
import TextField from '../TextField';
import Label, {LabelTooltipProps} from "../Label";
import HelperText, {HelperTextDetailProps} from "../HelperText";
import Plus from "@para-ui/icons/Plus";
import Delete from "@para-ui/icons/Delete";
import {$prefixCls} from '../GlobalContext/constant';
import './index.scss';

export interface SingleBoxProps extends HelperTextDetailProps {
    /** 样式class */
    className?: string;
    /** style */
    style?: React.CSSProperties;
    /** 大小 */
    size?: 'small' | 'medium' | 'large';
    /** 标题 */
    label?: ReactNode;
    /** 帮组提示信息 */
    labelTooltip?: LabelTooltipProps;
    /** 标题提示 */
    labelSign?: ReactNode;
    /** 提示语 */
    placeholder?: ReactNode;
    /** 是否禁用 */
    disabled?: boolean;
    /** 是否必填 */
    required?: boolean;
    /** 默认值 不受控 */
    defaultValue?: string[];
    /** 默认值 多选时为数组 单选单值 受控 */
    value?: string[];
    /** 改变值 */
    onChange?: (val: string[]) => void;
    /** 匹配 */
    fetchSuggestions?: (val: string, cb: (data: any[]) => void) => void;
}

export const SingleBox: FunctionComponent<SingleBoxProps> = (props: SingleBoxProps) => {
    const {
        className,
        style,
        size = 'large',
        placeholder = '',
        label = '',
        labelTooltip,
        labelSign,
        disabled = false,
        required = false,
        error = false,
        hideErrorDom,
        helperText = '',
        value,
        onChange,
        fetchSuggestions
    } = props;
    const [valueCom, setValueCom] = useState<string[]>([]);

    useEffect(() => {
        if (props.defaultValue !== undefined) setValueCom([...props.defaultValue]);
    }, [])

    useEffect(() => {
        if (value !== undefined) setValueCom([...value]);
    }, [value])

    /** 增加 */
    const add = () => {
        if (disabled) return;
        valueCom.push('');
        if (props.value === undefined) setValueCom([...valueCom]);
        onChange && onChange(valueCom);
    }

    /** 删除 */
    const del = (index: number) => () => {
        if (disabled) return;
        valueCom.splice(index, 1);
        if (props.value === undefined) setValueCom([...valueCom]);
        onChange && onChange(valueCom);
    }

    /**
     * 改变输入框
     * @param index
     */
    const changeInput = (index: number) => (event: React.ChangeEvent<HTMLInputElement>) => {
        valueCom[index] = event.target.value;
        if (props.value === undefined) setValueCom([...valueCom]);
        onChange && onChange(valueCom);
    }

    /** 选择值*/
    const selectValue = (index: number) => (item: any) => {
        valueCom[index] = item;
        if (typeof item === 'object' && item !== null) {
            valueCom[index] = item.value;
        }
        if (props.value === undefined) setValueCom([...valueCom]);
        onChange && onChange(valueCom);
    }

    /**
     * 处理label
     * */
    const handLabel = (): ReactNode => {
        if (!label && !labelSign) return null;
        const handLabelClass = () => {
            let str = 'single-box-label';
            if (labelTooltip && labelTooltip.className) {
                str += ' ' + labelTooltip.className
            }
            return str;
        }
        return (
            <Label
                label={label}
                required={required}
                labelSign={labelSign}
                {...labelTooltip}
                className={handLabelClass()}
            />
        )
    }

    /** 处理class */
    const handClass = (): string => {
        let str: string = $prefixCls + '-single-box';
        if (className) str += ' ' + className;
        if (size) str += ` ${$prefixCls}-single-box-${size}`;
        if (error) str += ` ${$prefixCls}-single-box-error`;
        if (disabled) str += ` ${$prefixCls}-single-box-disabled`;
        return str;
    }

    return (
        <div className={handClass()} style={style}>
            {/* label */}
            {handLabel()}
            {/* 内容 */}
            <div className="single-box-content">
                {
                    valueCom.map((item: string, index: number) => {
                        return (
                            <div className="single-box-content-item" key={index}>
                                <TextField
                                    className={'single-box-text-field'}
                                    disabled={disabled}
                                    value={item}
                                    placeholder={placeholder}
                                    size={size}
                                    hideErrorDom={true}
                                    onChange={changeInput(index)}
                                    fetchSuggestions={fetchSuggestions}
                                    onSelect={selectValue(index)}
                                />
                                <span className="single-box-content-item-svg">
                                    <Delete onClick={del(index)} />
                                </span>
                            </div>
                        )
                    })
                }
            </div>
            {/* 加 */}
            <div className="single-box-add" onClick={add}>
                <Plus />
            </div>
            {/* 错误提示 */}
            <HelperText className="single-box-error" error={error} helperText={helperText}
                hideErrorDom={hideErrorDom} />
        </div>
    )
}

export default SingleBox;

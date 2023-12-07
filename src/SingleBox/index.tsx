/**
 * @author linhd
 * @date 2021/8/23 14:20
 * @description 单值框
 */
import React, {FunctionComponent, useState, useEffect, ReactNode} from 'react';
import TextField, {TextFieldProps} from '../TextField';
import Label, {LabelTooltipProps} from '../Label';
import HelperText, {HelperTextDetailProps} from '../HelperText';
import PlusCircleF from '@para-ui/icons/PlusCircleF';
import Delete from '@para-ui/icons/Delete';
import {$prefixCls} from '../GlobalContext/constant';
import useFormatMessage from '../GlobalContext/useFormatMessage';
import localeJson from './lang';
import Tooltip, {TooltipProps} from "../Tooltip";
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
    /**
     * 禁用提示
     */
    disabledTooltip?: TooltipProps;
    /** 是否必填 */
    required?: boolean;
    /** 默认值 不受控 */
    defaultValue?: string[];
    /** 默认值 多选时为数组 单选单值 受控 */
    value?: string[];
    /** 没有错误的时候,不渲染 */
    hideErrorDom?: boolean;
    /** 错误提示 */
    helperText?: ReactNode | ReactNode[];
    /** 改变值 */
    onChange?: (val: string[]) => void;
    /** 匹配 */
    fetchSuggestions?: (val: string, cb: (data: any[]) => void) => void;
    /** 输入框其他参数 */
    otherProps?: (index: number, val: string) => TextFieldProps;

    [name: string]: any;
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
        disabledTooltip,
        required = false,
        hideErrorDom,
        helperText = '',
        value,
        onChange,
        fetchSuggestions,
        otherProps
    } = props;
    const isError: boolean = helperText && typeof helperText === 'string' ? true : false;
    const isErrorArr: boolean = helperText instanceof Array;
    const intl = useFormatMessage('SingleBox', localeJson);
    const [valueCom, setValueCom] = useState<string[]>([]);

    useEffect(() => {
        if (props.defaultValue !== undefined) setValueCom([...props.defaultValue]);
    }, []);

    useEffect(() => {
        if (value !== undefined) setValueCom([...value]);
    }, [value]);

    /** 处理错误 */
    const handError = (index: number) => {
        let obj: { error: boolean; helperText: ReactNode } = {error: false, helperText: ''};
        if (isErrorArr) {
            const errorItem: ReactNode = (helperText as any)[index];
            if (errorItem) {
                obj = {
                    error: true,
                    helperText: errorItem
                };
            }
        }
        return obj;
    };

    /** 增加 */
    const add = () => {
        if (disabled) return;
        valueCom.push('');
        if (props.value === undefined) setValueCom([...valueCom]);
        onChange && onChange(valueCom);
    };

    /** 删除 */
    const del = (index: number) => () => {
        if (disabled) return;
        valueCom.splice(index, 1);
        if (props.value === undefined) setValueCom([...valueCom]);
        onChange && onChange(valueCom);
    };

    /**
     * 改变输入框
     * @param index
     */
    const changeInput = (index: number) => (event: React.ChangeEvent<HTMLInputElement>) => {
        valueCom[index] = event.target.value;
        if (props.value === undefined) setValueCom([...valueCom]);
        onChange && onChange(valueCom);
    };

    /** 选择值*/
    const selectValue = (index: number) => (item: any) => {
        valueCom[index] = item;
        if (typeof item === 'object' && item !== null) {
            valueCom[index] = item.value;
        }
        if (props.value === undefined) setValueCom([...valueCom]);
        onChange && onChange(valueCom);
    };

    /**
     * 处理label
     * */
    const handLabel = (): ReactNode => {
        if (!label && !labelSign) return null;
        const handLabelClass = () => {
            let str = 'single-box-label';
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
    };

    /** 处理class */
    const handClass = (): string => {
        let str: string = `${$prefixCls}-single-box`;
        if (className) str += ` ${className}`;
        if (size) str += ` ${$prefixCls}-single-box-${size}`;
        if (disabled) str += ` ${$prefixCls}-single-box-disabled`;
        return str;
    };

    /**
     * 处理添加按钮
     * */
    const handleAddBtn = () => {
        return (
            <div
                className="single-box-add"
                onClick={add}
            >
                <PlusCircleF />
                <span>{intl({id: 'add'})}</span>
            </div>
        )
    }

    /**
     * 处理添加按钮是否带提示
     * */
    const handleAddBtnTooltip = () => {
        if (disabledTooltip) {
            return (
                <Tooltip
                    disabled={true}
                    placement={disabledTooltip.placement || 'top'}
                    {...disabledTooltip}
                >
                    {handleAddBtn()}
                </Tooltip>
            );
        }
        return handleAddBtn();
    }

    return (
        <div
            className={handClass()}
            style={style}
        >
            {/* label */}
            {handLabel()}
            {/* 内容 */}
            <div className="single-box-content">
                {valueCom.map((item: string, index: number) => {
                    return (
                        <div
                            className="single-box-content-item"
                            key={index}
                        >
                            <div className="content-box">
                                <TextField
                                    className={'single-box-text-field'}
                                    disabled={disabled}
                                    value={item || ''}
                                    placeholder={placeholder}
                                    size={size}
                                    {...handError(index)}
                                    onChange={changeInput(index)}
                                    fetchSuggestions={fetchSuggestions}
                                    onSelect={selectValue(index)}
                                    {...(otherProps && otherProps(index, item))}
                                />
                            </div>
                            {/* 操作栏 */}
                            {!disabled && (
                                <div className="opera-box">
                                    {/* 删除 */}
                                    <span
                                        className="del-box"
                                        onClick={del(index)}
                                    >
                                        <Delete />
                                    </span>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
            {/* 加 */}
            {handleAddBtnTooltip()}
            {/* 错误提示 */}
            <HelperText
                className="single-box-error"
                error={isError}
                helperText={isError ? helperText : undefined}
                hideErrorDom={hideErrorDom}
            />
        </div>
    );
};

export default SingleBox;

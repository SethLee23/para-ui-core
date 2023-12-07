/**
 * @author linhd
 * @date 2021/8/23 14:20
 * @description 多值框
 */
import React, {FunctionComponent, useState, useEffect, ReactNode} from 'react';
import TextField, {TextFieldProps} from '../TextField';
import Label, {LabelTooltipProps} from '../Label';
import HelperText, {HelperTextDetailProps} from '../HelperText';
import Delete from '@para-ui/icons/Delete';
import PlusCircleF from '@para-ui/icons/PlusCircleF';
import {$prefixCls} from '../GlobalContext/constant';
import useFormatMessage from '../GlobalContext/useFormatMessage';
import localeJson from './lang';
import Tooltip, {TooltipProps} from "../Tooltip";
import './index.scss';

interface ReplaceFieldsProps {
    /** key索引 */
    key?: string;
    /** value索引 */
    value?: string;
}

export interface MultiBoxProps extends HelperTextDetailProps {
    /** 样式class */
    className?: string;
    /** style */
    style?: React.CSSProperties;
    /** 大小 */
    size?: 'small' | 'medium' | 'large';
    /** 中间符号 */
    separator?: ReactNode;
    /** 标题 */
    label?: ReactNode;
    /** 帮组提示信息 */
    labelTooltip?: LabelTooltipProps;
    /** 标题提示 */
    labelSign?: ReactNode;
    /** 提示语key */
    placeholderKey?: ReactNode;
    /** 提示语value */
    placeholderValue?: ReactNode;
    /** 是否禁用 */
    disabled?: boolean | { [name: string]: boolean }[];
    /**
     * 禁用提示
     */
    disabledTooltip?: TooltipProps;
    /** 是否必填 */
    required?: boolean;
    /** 默认值 不受控 */
    defaultValue?: any[];
    /** 选中值 多选时为数组 单选单值 */
    value?: any[];
    /** 替换字段 */
    replaceFields?: ReplaceFieldsProps;
    /** 没有错误的时候,不渲染 */
    hideErrorDom?: boolean;
    /** 错误提示 */
    helperText?: ReactNode | Record<string, ReactNode>[];
    /** 改变值 */
    onChange?: (val: any[]) => void;
    /** 键值索引匹配 */
    fetchSuggestionsKey?: (val: string, cb: (data: any[]) => void) => void;
    /** 值索引匹配 */
    fetchSuggestionsValue?: (val: string, cb: (data: any[]) => void) => void;
    /** 自定义键值Props */
    keyOtherProps?: (index: number, val: string) => TextFieldProps;
    /** 自定义值Props */
    valueOtherProps?: (index: number, val: string) => TextFieldProps;

    [name: string]: any;
}

export const MultiBox: FunctionComponent<MultiBoxProps> = (props: MultiBoxProps) => {
    const {
        className,
        style,
        size = 'large',
        placeholderKey = '',
        placeholderValue = '',
        label = '',
        labelTooltip,
        labelSign,
        disabled = false,
        disabledTooltip,
        required = false,
        error = false,
        hideErrorDom,
        separator = ':',
        helperText = '',
        value,
        replaceFields,
        onChange,
        fetchSuggestionsKey,
        fetchSuggestionsValue,
        keyOtherProps,
        valueOtherProps
    } = props;
    const isError: boolean = helperText && typeof helperText === 'string' ? true : false;
    const isErrorArr: boolean = helperText instanceof Array;
    const intl = useFormatMessage('MultiBox', localeJson);
    const [valueCom, setValueCom] = useState<any[]>([]);
    const [replaceFieldsCom, setReplaceFieldsCom] = useState<ReplaceFieldsProps>({key: 'label', value: 'value'});

    useEffect(() => {
        if (props.defaultValue !== undefined) setValueCom([...props.defaultValue]);
    }, []);

    useEffect(() => {
        if (value !== undefined) setValueCom([...value]);
    }, [value]);

    useEffect(() => {
        if (replaceFields) {
            const json: ReplaceFieldsProps = {...replaceFieldsCom, ...replaceFields};
            setReplaceFieldsCom(json);
        }
    }, [replaceFields]);

    /** 处理错误 */
    const handError = (index: number, name: string) => {
        let obj: { error: boolean; helperText: ReactNode } = {error: false, helperText: ''};
        if (isErrorArr) {
            const errorItem: Record<string, ReactNode> = (helperText as any)[index];
            if (errorItem && errorItem[name]) {
                obj = {
                    error: true,
                    helperText: errorItem[name]
                };
            }
        }
        return obj;
    };

    /** 增加 */
    const add = () => {
        if (disabled === true) return;
        valueCom.push({});
        if (props.value === undefined) setValueCom([...valueCom]);
        onChange && onChange(valueCom);
    };

    /** 删除 */
    const del = (index: number) => () => {
        if (disabled === true) return;
        valueCom.splice(index, 1);
        if (props.value === undefined) setValueCom([...valueCom]);
        onChange && onChange(valueCom);
    };

    /** 改变值 */
    const changeValue = (key: string, index: number) => (event: React.ChangeEvent<HTMLInputElement>) => {
        valueCom[index][key] = event.target.value;
        if (props.value === undefined) setValueCom([...valueCom]);
        onChange && onChange(valueCom);
    };

    /**
     * 处理label
     * */
    const handLabel = (): ReactNode => {
        if (!label && !labelSign) return null;
        const handLabelClass = () => {
            let str = 'multi-box-label';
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

    /** 处理内容每一项 */
    const handContentItem = (item: any, index: number) => {
        const keyValue: string = item[replaceFieldsCom.key || ''] || '';
        const valValue: string = item[replaceFieldsCom.value || ''] || '';
        const disabledKey: boolean = disabled instanceof Array ? disabled[index]?.[keyValue] : disabled;
        const disabledVal: boolean = disabled instanceof Array ? disabled[index]?.[valValue] : disabled;
        const errorKeyObj = handError(index, replaceFieldsCom.key || '');
        const errorValueObj = handError(index, replaceFieldsCom.value || '');
        let str: string = 'multi-box-content-item-input';
        if (errorKeyObj.error || errorValueObj.error) str += ' multi-box-content-item-input-error';

        return (
            <div className={str}>
                <TextField
                    className={'multi-box-text-field'}
                    size={size}
                    disabled={disabledKey}
                    placeholder={placeholderKey}
                    value={keyValue}
                    {...errorKeyObj}
                    onChange={changeValue(replaceFieldsCom.key || '', index)}
                    fetchSuggestions={fetchSuggestionsKey ? fetchSuggestions('key') : undefined}
                    onSelect={selectValue(replaceFieldsCom.key || '', index)}
                    {...(keyOtherProps && keyOtherProps(index, keyValue))}
                />
                {separator && <span className={'multi-box-separator'}>{separator}</span>}
                <TextField
                    className={'multi-box-text-field'}
                    size={size}
                    disabled={disabledVal}
                    placeholder={placeholderValue}
                    value={valValue}
                    {...errorValueObj}
                    onChange={changeValue(replaceFieldsCom.value || '', index)}
                    fetchSuggestions={fetchSuggestionsValue ? fetchSuggestions('value') : undefined}
                    onSelect={selectValue(replaceFieldsCom.value || '', index)}
                    {...(valueOtherProps && valueOtherProps(index, valValue))}
                />
            </div>
        );
    };

    /** 处理内容 */
    const handContent = () => {
        return (
            <div className="multi-box-content">
                {valueCom.map((item: any, index: number) => {
                    return (
                        <div
                            className="multi-box-content-item"
                            key={index}
                        >
                            {/* 内容 */}
                            {handContentItem(item, index)}
                            {/* 操作栏 */}
                            {disabled !== true && (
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
        );
    };

    /** 模糊匹配 */
    const fetchSuggestions = (key: 'key' | 'value') => (val: string, cb: (data: any[]) => void) => {
        if (key === 'key') fetchSuggestionsKey && fetchSuggestionsKey(val, cb);
        else fetchSuggestionsValue && fetchSuggestionsValue(val, cb);
    };

    /** 选择值 */
    const selectValue = (key: string, index: number) => (item: any) => {
        valueCom[index][key] = item;
        if (typeof item === 'object' && item !== null) {
            valueCom[index][key] = item.value;
        }
        if (props.value === undefined) setValueCom([...valueCom]);
        onChange && onChange(valueCom);
    };

    /** 处理class */
    const handClass = (): string => {
        let str: string = `${$prefixCls}-multi-box multi-box`;
        if (className) str += ` ${className}`;
        if (size) str += ` ${$prefixCls}-multi-box-${size}`;
        if (error) str += ` ${$prefixCls}-multi-box-error`;
        if (disabled === true) str += ` ${$prefixCls}-multi-box-disabled`;
        if (separator) str += ` ${$prefixCls}-multi-box-separator`;
        return str;
    };

    /**
     * 处理添加按钮
     * */
    const handleAddBtn = () => {
        return (
            <div
                className="multi-box-add"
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
            {handContent()}
            {/* 加 */}
            {handleAddBtnTooltip()}
            {/* 错误提示 */}
            <HelperText
                className="multi-box-error-text"
                error={isError}
                helperText={isError ? helperText : undefined}
                hideErrorDom={hideErrorDom}
            />
        </div>
    );
};

export default MultiBox;

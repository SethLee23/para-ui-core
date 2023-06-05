/**
 * @author linhd
 * @date 2021/8/4 16:23
 * @description 复选框组
 */
import React, {FunctionComponent, ReactNode, useEffect, useState} from 'react';
import Checkbox, {CheckboxProps} from '../Checkbox';
import Label, {LabelTooltipProps} from "../Label";
import HelperText, {HelperTextDetailProps} from "../HelperText";
import {DeepClone} from '@paraview/lib';
import {$prefixCls} from '../GlobalContext/constant';
import './index.scss'
import {RadioListProps} from "../RadioGroup";
import Radio from "../Radio";

export interface CheckboxListProps extends CheckboxProps {
    [name: string]: any;
}

export interface CheckboxGroupProps extends HelperTextDetailProps {
    /** 样式class */
    className?: string;
    /** style */
    style?: React.CSSProperties;
    /** 每一项的宽度 */
    itemWidth?: string;
    /** 间距 只有在横向布局的时候生效 */
    spacing?: string;
    /** 标题 */
    label?: ReactNode;
    /** 帮组提示信息 */
    labelTooltip?: LabelTooltipProps;
    /** 大小 */
    size?: 'small' | 'medium' | 'large';
    /** 是否必填 */
    required?: boolean;
    /** 布局方式 横向/竖向 */
    row?: boolean;
    /** 是否禁用 */
    disabled?: boolean;
    /** 默认值 不受控 */
    defaultValue?: any;
    /** 值 */
    value?: any[];
    /** 选中选值 */
    id?: string;
    /** 选项数据 */
    list: CheckboxListProps[] | CheckboxListProps[][];
    /** 改变值 */
    onChange?: (val: any) => void;
}

export const CheckboxGroup: FunctionComponent<CheckboxGroupProps> = (props: CheckboxGroupProps) => {
    const {
        label = '',
        labelTooltip,
        spacing = '40px',
        itemWidth,
        size = 'large',
        row = true,
        disabled = false,
        required = false,
        error = false,
        hideErrorDom,
        helperText = '',
        id = 'name',
        list,
        className = '',
        onChange,
        style
    } = props;
    const [valueCom, setValueCom] = useState<any>([]);

    useEffect(() => {
        if (props.defaultValue !== undefined) setValueCom(props.defaultValue);
    }, [])

    useEffect(() => {
        if (props.value !== undefined) setValueCom(props.value);
    }, [props.value])

    /**
     *
     * @param item 点击当前项数据
     * @event 点击元素
     * @checked 当前值
     */
    const onchangeCom = (item: CheckboxListProps) => (event: React.ChangeEvent<HTMLInputElement>, checked: boolean) => {
        const name: any = item[id]; // 值
        const arr: any[] = DeepClone(valueCom);
        if (checked) {
            arr.push(name);
        } else {
            const index: number = arr.indexOf(name);
            arr.splice(index, 1)
        }
        if (props.value === undefined) setValueCom(arr);
        onChange && onChange(arr);
    }

    const handLabel = () => {
        if (label || required) {
            const handLabelClass = () => {
                let str = 'checkbox-group-label';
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
    const handStyleItem = (item: CheckboxListProps, index: number, arr: CheckboxListProps[]) => {
        const obj: React.CSSProperties = {
            display: 'inline-block',
            ...item.style
        };
        if (spacing && row && arr.length !== index + 1) {
            obj.marginRight = spacing;
        }
        if (itemWidth) {
            obj.width = itemWidth;
        }
        return obj;
    }

    // 处理class
    const handClass = (): string => {
        let str: string = $prefixCls + '-checkbox-group';
        if (className) str += ' ' + className;
        if (size) str += ` ${$prefixCls}-checkbox-group-${size}`;
        if (error) str += ` ${$prefixCls}-checkbox-group-error`;
        if (disabled) str += ` ${$prefixCls}-checkbox-group-disabled`;
        if (row) str += ` ${$prefixCls}-checkbox-group-row`;
        else str += ` ${$prefixCls}-checkbox-group-column`;
        return str;
    }

    return (
        <div className={handClass()} style={style}>
            {handLabel()}
            <div className="checkbox-group-content">
                {
                    list.map((item: CheckboxListProps, index: number) => {
                        if (Array.isArray(item)) {
                            return (
                                <div className="checkbox-group-content-item" key={index}>
                                    {
                                        item.map((itemChild: RadioListProps, inx: number) => {
                                            return (
                                                <span
                                                    style={handStyleItem(itemChild, inx, item)}
                                                    key={inx}
                                                >
                                                     <Checkbox
                                                         {...itemChild}
                                                         style={{}}
                                                         checked={valueCom.indexOf(itemChild[id]) !== -1}
                                                         size={size}
                                                         disabled={Boolean(disabled || itemChild.disabled)}
                                                         key={index}
                                                         onChange={onchangeCom(itemChild)}
                                                     />
                                                </span>
                                            )
                                        })
                                    }
                                </div>
                            )
                        }
                        return (
                            <span
                                style={handStyleItem(item, index, list)}
                                key={index}
                            >
                                 <Checkbox
                                     {...item}
                                     style={{}}
                                     checked={valueCom.indexOf(item[id]) !== -1}
                                     size={size}
                                     disabled={Boolean(disabled || item.disabled)}
                                     key={index}
                                     onChange={onchangeCom(item)}
                                 />
                            </span>
                        )
                    })
                }
            </div>
            {/* 错误提示 */}
            <HelperText className="checkbox-group-error-text" error={error} helperText={helperText}
                hideErrorDom={hideErrorDom} />
        </div>
    );
}

export default CheckboxGroup;

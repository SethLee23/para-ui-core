/**
 * @author linhd
 * @date 2021/8/4 16:23
 * @description 复选框组
 */
import React, {FunctionComponent, ReactNode, useEffect, useState} from 'react';
import Checkbox, {CheckboxProps} from '../Checkbox';
import Label, {LabelTooltipProps} from "../Label";
import HelperText from "../HelperText";
import {DeepClone} from '@paraview/lib';
import './index.scss'

export interface CheckboxListProps extends CheckboxProps {
    [name: string]: any;
}

export interface CheckboxGroupProps {
    /** 样式class */
    className?: string;
    /** style */
    style?: React.CSSProperties;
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
    /** 是否显示错误 */
    error?: boolean;
    /** 错误提示 */
    helperText?: ReactNode;
    /** 默认值 不受控 */
    defaultValue?: any;
    /** 值 */
    value?: any[];
    /** 选中选值 */
    id?: string;
    /** 选项数据 */
    list: CheckboxListProps[];
    /** 改变值 */
    onChange?: (val: any) => void;
}

export const CheckboxGroup: FunctionComponent<CheckboxGroupProps> = (props: CheckboxGroupProps) => {
    const {
        label = '',
        labelTooltip,
        size = 'large',
        row = true,
        disabled = false,
        required = false,
        error = false,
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
                let str = 'check-box-group-label';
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

    // 处理class
    const handClass = (): string => {
        let str: string = 'paraui-check-box-group';
        if (className) str += ' ' + className;
        if (size) str += ' check-box-group-' + size;
        if (error) str += ' check-box-group-error';
        if (disabled) str += ' check-box-group-disabled';
        if (row) str += ' check-box-group-row';
        else str += ' check-box-group-column';
        return str;
    }

    return (
        <div className={handClass()} style={style}>
            {handLabel()}
            <div className="check-box-group-content">
                {
                    list.map((item: CheckboxListProps, index: number) => {
                        return (
                            <Checkbox
                                {...item}
                                checked={valueCom.indexOf(item[id]) !== -1}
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
            <HelperText className="check-box-group-error-text" error={error} helperText={helperText} />
        </div>
    );
}

export default CheckboxGroup;

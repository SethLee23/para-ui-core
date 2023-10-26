/**
 * @author linhd
 * @date 2021/8/4 15:54
 * @description 复选框
 */
import React, { FunctionComponent, useState, useEffect, ReactNode } from 'react';
import Label, { LabelTooltipProps } from '../Label';
import { $prefixCls } from '../GlobalContext/constant';
import Tooltip, { TooltipProps } from '../Tooltip';
import './index.scss';

export interface CheckboxProps {
    /** 样式class */
    className?: string;
    /** style */
    style?: React.CSSProperties;
    /** 宽度 */
    width?: string;
    /** 标题 */
    label?: ReactNode;
    /** 帮组提示信息 */
    labelTooltip?: LabelTooltipProps;
    /** 大小 */
    size?: 'small' | 'medium' | 'large';
    /** 默认值  有值不受控组件 初始化第一次 */
    defaultChecked?: boolean;
    /** 默认值 有值受控组件*/
    checked?: boolean;
    /** 禁用 */
    disabled?: boolean;
    /**
     * 禁用提示
     */
    disabledTooltip?: TooltipProps;
    /** 半选 */
    indeterminate?: boolean;
    /** inputProps */
    inputProps?: {
        type?: string;
        value?: any;
        checked?: any;
        [name: string]: any;
    };
    /** 改变时间 */
    onChange?: (e: any, checked: boolean) => void;

    [name: string]: any;
}

export const Checkbox: FunctionComponent<CheckboxProps> = (props: CheckboxProps) => {
    const {
        className = '',
        label,
        labelTooltip,
        size = 'large',
        disabled = false,
        disabledTooltip,
        indeterminate = false,
        width,
        onChange,
        style
    } = props;
    const [checkedCom, setCheckedCom] = useState<boolean>(false); // 复选框状态

    useEffect(() => {
        if (props.defaultChecked !== undefined) setCheckedCom(props.defaultChecked);
    }, []);

    useEffect(() => {
        if (props.checked !== undefined) setCheckedCom(props.checked);
    }, [props.checked]);

    // 点击选择
    const clickCheck = (e: any) => {
        e.preventDefault();
        if (disabled) return;
        if (indeterminate) {
            // 不可受控组件
            if (props.checked === undefined) setCheckedCom(true);
            onChange && onChange(e, true);
            return;
        }
        // 不可受控组件
        if (props.checked === undefined) setCheckedCom(!checkedCom);
        e.target.checked = !checkedCom;
        e.target.value = !checkedCom;
        onChange && onChange(e, !checkedCom);
    };

    // 处理class
    const handClass = (): string => {
        let str: string = `${$prefixCls}-checkbox`;
        if (className) str += ` ${className}`;
        if (size) str += ` ${$prefixCls}-checkbox-${size}`;
        if (disabled) str += ` ${$prefixCls}-checkbox-disabled`;
        if (indeterminate) str += ` ${$prefixCls}-checkbox-indeterminate`;
        else if (checkedCom) str += ` ${$prefixCls}-checkbox-checked`;
        if (labelTooltip && labelTooltip.tooltipType) {
            str += ` ${$prefixCls}-checkbox-${labelTooltip.tooltipType}`;
        }
        return str;
    };

    const handLabelClass = () => {
        let str = 'checkbox-label';
        if (labelTooltip && labelTooltip.className) {
            str += ` ${labelTooltip.className}`;
        }
        return str;
    };

    /** 处理帮组classNaem */
    const handHelpClassName = () => {
        let str: string = ' checkbox-help';
        if (labelTooltip && labelTooltip.helpClassName) {
            str += ` ${labelTooltip.helpClassName}`;
        }
        return str;
    };

    /** 处理样式 */
    const handStyle = () => {
        const obj: React.CSSProperties = { ...style };
        if (width) obj.width = width;
        return obj;
    };

    const contentRender = () => {
        return (
            <label
                className={handClass()}
                onClick={clickCheck}
                style={handStyle()}
            >
                <span className="checkbox-box">
                    <input
                        type="checkbox"
                        value={checkedCom}
                        {...props.inputProps}
                    />
                    <span className="checkbox-box-inner"></span>
                </span>
                {label !== undefined && label !== '' && label !== null ? (
                    <Label
                        label={label}
                        {...labelTooltip}
                        helpClassName={handHelpClassName()}
                        className={handLabelClass()}
                    />
                ) : null}
            </label>
        );
    };

    const handleContentRender = () => {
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

    return handleContentRender();
};

export default Checkbox;

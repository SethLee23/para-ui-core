/**
 * @author linhd
 * @date 2021/8/4 10:20
 * @description 单选框
 */
import React, { FunctionComponent, useState, useEffect, ReactNode } from 'react';
import Label, { LabelTooltipProps } from '../Label';
import { $prefixCls } from '../GlobalContext/constant';
import Tooltip, { TooltipProps } from '../Tooltip';
import './index.scss';

export interface RadioProps {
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
    /** inputProps */
    inputProps?: {
        type?: string;
        value?: any;
        checked?: any;
        [name: string]: any;
    };
    /** 改变事件 */
    onChange?: (e: any, checked: boolean) => void;

    [name: string]: any;
}

export const Radio: FunctionComponent<RadioProps> = (props: RadioProps) => {
    const {
        className = '',
        labelTooltip,
        label = '',
        size = 'large',
        disabled = false,
        disabledTooltip,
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
        // 不可受控组件
        if (props.checked === undefined) setCheckedCom(!checkedCom);
        e.target.checked = !checkedCom;
        onChange && onChange(e, !checkedCom);
    };

    // 处理className
    const handClass = (): string => {
        let str: string = `${$prefixCls}-radio`;
        if (className) str += ` ${className}`;
        if (size) str += ` ${$prefixCls}-radio-${size}`;
        if (disabled) str += ` ${$prefixCls}-radio-disabled`;
        if (checkedCom) str += ` ${$prefixCls}-radio-checked`;
        return str;
    };

    const handLabelClass = () => {
        let str = 'radio-label';
        if (labelTooltip && labelTooltip.className) {
            str += ` ${labelTooltip.className}`;
        }
        return str;
    };

    /** 处理帮组classNaem */
    const handHelpClassName = () => {
        let str: string = ' radio-help';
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
                style={handStyle()}
                onClick={clickCheck}
            >
                <span className="radio-box">
                    <input
                        type="radio"
                        value={checkedCom}
                        {...props.inputProps}
                    />
                    <span className="radio-box-inner"></span>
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

export default Radio;

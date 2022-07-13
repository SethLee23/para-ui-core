/**
 * @author linhd
 * @date 2021/8/4 15:54
 * @description 复选框
 */
import React, {FunctionComponent, useState, useEffect, ReactNode} from 'react';
import Label, {LabelTooltipProps} from '../Label';
import './index.scss';

export interface CheckboxProps {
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
    /** 默认值  有值不受控组件 初始化第一次 */
    defaultChecked?: boolean;
    /** 默认值 有值受控组件*/
    checked?: boolean;
    /** 禁用 */
    disabled?: boolean;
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
        label = '',
        labelTooltip,
        size = 'large',
        disabled = false,
        indeterminate = false,
        onChange,
        style
    } = props;
    const [checkedCom, setCheckedCom] = useState<boolean>(false); // 复选框状态

    useEffect(() => {
        if (props.defaultChecked !== undefined) setCheckedCom(props.defaultChecked);
    }, [])

    useEffect(() => {
        if (props.checked !== undefined) setCheckedCom(props.checked);
    }, [props.checked])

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
    }

    // 处理class
    const handClass = (): string => {
        let str: string = 'paraui-check-box';
        if (className) str += ' ' + className;
        if (size) str += ' check-box-' + size;
        if (disabled) str += ' check-box-disabled';
        if (indeterminate) str += ' check-box-indeterminate';
        else if (checkedCom) str += ' check-box-checked';
        return str;
    }

    const handLabelClass = () => {
        let str = 'paraui-check-box-label';
        if (labelTooltip && labelTooltip.className) {
            str += ' ' + labelTooltip.className
        }
        return str;
    }

    return (
        <label
            className={handClass()}
            onClick={clickCheck}
            style={style}
        >
            <span className="paraui-checkbox-box">
                <input type="checkbox" value={checkedCom} {...props.inputProps} />
                <span className="paraui-checkbox-box-inner"></span>
            </span>
            {
                label !== undefined && label !== '' && label !== null ? (
                    <Label
                        label={label}
                        {...labelTooltip}
                        className={handLabelClass()}
                    />
                ) : null
            }
        </label>
    );
}

export default Checkbox;

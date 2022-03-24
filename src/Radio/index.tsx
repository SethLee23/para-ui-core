/**
 * @author linhd
 * @date 2021/8/4 10:20
 * @description 单选框
 */
import React, {FunctionComponent, useState, useEffect, ReactNode} from 'react';
import Label, {LabelTooltipProps} from '../Label';
import './index.scss';

export interface RadioProps {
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
        // 不可受控组件
        if (props.checked === undefined) setCheckedCom(!checkedCom);
        e.target.checked = !checkedCom;
        onChange && onChange(e, !checkedCom);
    }

    // 处理className
    const handClass = (): string => {
        let str: string = 'paraui-radio';
        if (className) str += ' ' + className;
        if (size) str += ' radio-' + size;
        if (disabled) str += ' radio-disabled';
        if (checkedCom) str += ' radio-checked';
        return str;
    }

    const handLabelClass = () => {
        let str = 'paraui-radio-label';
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
            <span className="paraui-radio-box">
                <input type="radio" value={checkedCom} {...props.inputProps} />
                <span className="paraui-radio-box-inner"></span>
            </span>
            {
                label && (
                    <Label
                        label={label}
                        {...labelTooltip}
                        className={handLabelClass()}
                    />
                )
            }
            {/*{label && <span className='paraui-radio-label'>{label}</span>}*/}
        </label>
    );
}

export default Radio;

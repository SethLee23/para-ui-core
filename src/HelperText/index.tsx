/**
 * @author linhd
 * @date 2022/3/22 3:23 PM
 * @description 表单报错提示
 */
import React, {FunctionComponent, ReactNode} from 'react';
import {$prefixCls} from '../GlobalContext/constant';
import './index.scss';

export interface HelperTextProps {
    /** 样式class */
    className?: string;
    /** style */
    style?: React.CSSProperties;
    /** 是否显示错误 */
    error?: boolean;
    /** 错误提示 */
    helperText?: ReactNode;
}

const HelperText: FunctionComponent<HelperTextProps> = (props: HelperTextProps) => {
    const {
        className,
        style,
        error = false,
        helperText,
    } = props;

    // 处理class
    const handClass = (): string => {
        let str: string = `${$prefixCls}-helper-text`;
        if (className) str += ' ' + className;
        if (error) str += ` ${$prefixCls}-helper-text-error`;
        return str;
    }

    return (
        <p className={handClass()} style={style}>{helperText}</p>
    )
}

export default HelperText;

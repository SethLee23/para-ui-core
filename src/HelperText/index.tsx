/**
 * @author linhd
 * @date 2022/3/22 3:23 PM
 * @description 表单报错提示
 */
import React, { FunctionComponent, ReactNode } from 'react';
import { $prefixCls } from '../GlobalContext/constant';
import './index.scss';

export interface HelperTextDetailProps {
    /**
     * true 没有错误的时候,不渲染
     * false 都渲染
     * null 不渲染,直接返回null
     * */
    hideErrorDom?: boolean | null;
    /** 是否显示错误 */
    error?: boolean;
    /** 错误提示 */
    helperText?: ReactNode;
}

export interface HelperTextProps extends HelperTextDetailProps {
    /** 样式class */
    className?: string;
    /** style */
    style?: React.CSSProperties;
}

const HelperText: FunctionComponent<HelperTextProps> = (props: HelperTextProps) => {
    const { className, style, error = false, hideErrorDom = false, helperText } = props;

    if (hideErrorDom === null) return null;

    // 不存在错误,且没有错误隐藏错误dom
    if (!error && hideErrorDom) return null;

    // 处理class
    const handClass = (): string => {
        let str: string = `${$prefixCls}-helper-text`;
        if (className) str += ` ${className}`;
        if (error) str += ` ${$prefixCls}-helper-text-error`;
        return str;
    };

    return (
        <p
            className={handClass()}
            style={style}
        >
            {helperText}
        </p>
    );
};

export default HelperText;

/**
 * @author linhd
 * @date 2022/3/22 3:23 PM
 * @description 表单报错提示
 */
import React, {FunctionComponent, useRef, useState, useEffect, ReactNode} from 'react';
import './index.scss';

export interface HelperTextProps {
    /** 样式class */
    className?: string;
}

const HelperText: FunctionComponent<HelperTextProps> = (props: HelperTextProps) => {
    const {
        className
    } = props;

    // 处理class
    const handClass = (): string => {
        let str: string = 'paraui-helper-text';
        if (className) str += ' ' + className;
        return str;
    }

    return (
        <p>

        </p>
    )
}

export default HelperText;

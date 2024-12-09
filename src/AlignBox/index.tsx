/**
 * @author linhd
 * @date 2024/12/9 11:01
 * @description 对齐容器
 */
import React, {FunctionComponent, ReactNode} from 'react';
import clsx from 'clsx';
import {$prefixCls} from '../GlobalContext/constant';
import './index.scss';

interface AlignBoxProps {
    /** 样式class */
    className?: string;
    /** style */
    style?: React.CSSProperties;
    /** 对齐方式 默认vertical */
    alignType?: 'vertical' | 'flex';
    children?: ReactNode;
}

const AlignBox: FunctionComponent<AlignBoxProps> = (props: AlignBoxProps) => {
    const {
        className,
        style,
        children,
        alignType = 'vertical',
        ...othersProps
    } = props;

    return (
        <div
            className={clsx(`${$prefixCls}-align-box ${$prefixCls}-align-box-${alignType}`, className)}
            style={style}
            {...othersProps}
        >
            {children}
        </div>
    )
}

export default AlignBox;

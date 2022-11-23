/**
 * @author Hanz
 * @date 2022/11/8 5:53 PM
 * @description 状态组件
 */
import React, {FC, ReactNode} from 'react';
import clsx from 'clsx';
import {$prefixCls} from "../GlobalContext/constant";
import './index.scss';

//状态属性
export interface StatusProps {
    /** 文本 **/
    text: ReactNode;
    /** 状态 */
    status?: 'info' | 'success' | 'warning' | 'error' | 'completed';
    /** 自定义状态图标 **/
    icon?: ReactNode;
    /** cls */
    className?: string;
    /** style */
    style?: React.CSSProperties;
}

//状态
export const Status: FC<StatusProps> = (props) => {
    const {text, status = 'info', icon, className, style} = props;

    //cls
    const makeCls = clsx(
        `${$prefixCls}-status`,
        className,
        status && !icon && `${$prefixCls}-status-${status}`
    );

    return (
        <span className={makeCls} style={style}>
            {icon ? <span className={`status-icon`}>{icon}</span> :
                <span className={`status-ink`}/>}
            <span className={`status-text`}>{text}</span>
        </span>
    );
};

export default Status;

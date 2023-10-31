/**
 * @author linhd
 * @date 2021/12/7 13:27
 * @description loading
 */
import React, { FunctionComponent, useEffect, useRef } from 'react';
import LoadingF from '@para-ui/icons/LoadingF';
import { $prefixCls } from '../GlobalContext/constant';
import './index.scss';

export interface LoadingProps {
    /** 样式class */
    className?: string;
    /** style */
    style?: React.CSSProperties;
    /** 背景透明度 */
    opacity?: number;
}

export const Loading: FunctionComponent<LoadingProps> = (props: LoadingProps) => {
    const { className, style, opacity = 0.7 } = props;
    const dom: any = useRef<any>(null);

    useEffect(() => {
        if (dom && dom.current && dom.current.parentNode) {
            if (!dom.current.parentNode.style.position) {
                dom.current.parentNode.style.position = 'relative';
            }
        }
    }, []);

    // 处理class
    const handClass = () => {
        let str: string = `${$prefixCls}-loading`;
        if (className) str += ` ${className}`;
        return str;
    };

    return (
        <div
            className={handClass()}
            style={style}
            ref={dom}
        >
            <div className="loading-box">
                <LoadingF />
            </div>
            <div
                className="loading-mask"
                style={{ opacity: opacity }}
            ></div>
        </div>
    );
};

export default Loading;

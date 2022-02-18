/**
 * @author linhd
 * @date 2021/12/7 13:27
 * @description loading
 */
import React, {FunctionComponent, useEffect, useRef} from 'react';
import LoadingF from "@para-ui/icons/LoadingF";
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
    const {
        className,
        style,
        opacity = 0.7
    } = props;
    const dom: any = useRef<any>(null);

    useEffect(() => {
        if (dom && dom.current && dom.current.parentNode) {
            const style = getComputedStyle(dom.current.parentNode) || {};
            if (!style.position) {
                dom.current.parentNode.style.position = 'relative';
            }
        }
    }, [])

    // 处理class
    const handClass = () => {
        let str: string = 'paraui-loading';
        if (className) str += ' ' + className;
        return str;
    }

    return (
        <div className={handClass()} style={style} ref={dom}>
            <div className='paraui-loading-box'>
                <LoadingF/>
            </div>
            <div className='paraui-loading-mask' style={{opacity: opacity}}></div>
        </div>
    )
}

export default Loading;

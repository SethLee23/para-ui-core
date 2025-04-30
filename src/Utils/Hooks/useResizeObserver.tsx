/**
 * @author linhd
 * @date 2024/12/23 10:45
 * @description 监听元素发生变化
 */
import React, {useEffect, useRef} from 'react';

interface Props {
    /** 监听元素 */
    dom: Element
    /** 回调 */
    cb: () => void
    /* 不传都监听 */
    resizeType?: 'width' | 'height';
    timer?: number;
}

interface ConstDataProps {
    /** 宽 */
    width?: number;
    /** 高 */
    height?: number;
    /** 表格容器宽高发生变化定时器 */
    resizeTimer?: any;
    /** 限流定时 */
    resizeLimit?: any;
}

const useResizeObserver = (props: Props) => {
    const constData = useRef<ConstDataProps>({})

    useEffect(() => {
        resizeObserverDom();
        return () => {
            clearInterval(constData.current.resizeTimer);
            clearTimeout(constData.current.resizeLimit);
        }
    }, [props.dom])

    // 判断宽高发生变化
    const isChangeSize = (rect: { width: number, height: number }) => {
        const width = rect.width;
        const height = rect.height;
        if (width === constData.current.width && height === constData.current.height) {
            return;
        }
        let bol: boolean = true;
        if (props.resizeType) {
            if (props.resizeType === 'width' && width === constData.current.width) {
                bol = false;
            }
            if (props.resizeType === 'height' && height === constData.current.height) {
                bol = false;
            }
        }
        if (!bol) return;
        constData.current.width = width;
        constData.current.height = height;
        if(props.timer === 0) {
            props.cb();
            return;
        }
        clearTimeout(constData.current.resizeLimit);
        const timer = props.timer !== undefined ? props.timer : 100;
        constData.current.resizeLimit = setTimeout(() => {
            props.cb()
        }, timer)
    }

    // 监听表格容器宽高发生变化
    const resizeObserverDom = () => {
        const dom = props.dom;
        if (!dom) return;
        if (window.ResizeObserver === undefined) {
            clearInterval(constData.current.resizeTimer);
            constData.current.resizeTimer = setInterval(() => {
                const tableRefEleRect = dom.getBoundingClientRect();
                isChangeSize(tableRefEleRect);
            })
        } else {
            // 创建一个ResizeObserver实例并传入回调函数
            const resizeObserver = new ResizeObserver(entries => {
                const contentRect = entries[0]?.contentRect;
                isChangeSize(contentRect);
            });
            // 开始观察元素
            resizeObserver.observe(dom);
        }
    }
}

export default useResizeObserver;

/**
 * @author linhd
 * @date 2022/8/10 10:32 AM
 * @description 全局弹窗-自定义用的
 */
import React, {FunctionComponent, useEffect, useState, ReactNode, useRef} from 'react';
import {createPortal} from 'react-dom';
import {UUID} from "@paraview/lib";
import {$prefixCls} from '../GlobalContext/constant';

export interface ProtalBoxProps {
    className?: string;
    /** 定位元素 */
    anchorEl?: any;
    /** 关闭事件 */
    onClose?: () => void;
    children?: ReactNode;

    [name: string]: any;
}

export const Protal: FunctionComponent<ProtalBoxProps> = (props: ProtalBoxProps) => {
    const {
        children,
        className,
        anchorEl,
        onClose
    } = props;
    const [styleCom, setStyleCom] = useState<any>({});
    const constData = useRef({
        uuid: $prefixCls + '-protal-box-content-' + UUID()
    })
    const domRef = useRef<any>();
    const contentRef = useRef<any>();

    useEffect(() => {
        handStyle();
        window.addEventListener('click', clickFunc);
        return () => {
            domRef && domRef.current && domRef.current.remove();
            window.removeEventListener('click', clickFunc);
        }
    }, [])

    /**
     * 查找元素
     * @param el 当前元素
     * @param selector 查找元素class
     */
    const closest = (el: any, selector: any) => {
        const matchesSelector = el.matches || el.webkitMatchesSelector || el.mozMatchesSelector || el.msMatchesSelector;
        while (el) {
            if (matchesSelector.call(el, selector)) {
                break;
            }
            el = el.parentElement;
        }
        return el;
    }

    /** 全局监听点击事件 */
    const clickFunc = (e: any) => {
        if (!constData.current) return;
        const bol: any = closest(e.target, '.' + constData.current.uuid); // 是否存在下拉当中
        if (!bol) onClose && onClose();
    }

    /** 处理内容的定位样式 */
    const handStyle = () => {
        if (!anchorEl || !contentRef.current) return;
        const posDomRect: any = anchorEl.getBoundingClientRect();
        const contentDomRect: any = contentRef.current.getBoundingClientRect();
        const json = {
            opacity: 1,
            left: posDomRect.left,
            top: posDomRect.top + posDomRect.height
        }
        const winHeight = window.innerHeight;
        const winWidth = window.innerWidth;
        if (json.left + contentDomRect.width > winWidth) {
            json.left = winWidth - contentDomRect.width - 8;
            if (json.left < 0) json.left = 0;
        }
        if (json.top + contentDomRect.height > winHeight) {
            json.top = winHeight - contentDomRect.height - 8;
            if (json.top < 0) json.top = 0;
        }
        setStyleCom(json);
    }

    /** 处理className */
    const handClass = () => {
        let str: string = $prefixCls + '-protal-box';
        if (className) str += ' ' + className;
        return str;
    }

    const handContent = () => {
        return (
            <div className={handClass()} ref={domRef}>
                {/* 遮罩 */}
                <div className="protal-mask"></div>
                {/* 内容 */}
                <div
                    className={'protal-content ' + constData.current.uuid}
                    style={styleCom}
                    ref={contentRef}
                >
                    {children}
                </div>
            </div>
        )
    }

    return (
        <>
            {createPortal(handContent(), document.getElementsByTagName('body')[0])}
        </>
    )
}

export default Protal;

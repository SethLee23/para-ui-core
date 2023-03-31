/**
 * @author linhd
 * @date 2023/3/29 14:18
 * @description 超出多行显示
 */
import React, {FunctionComponent, useRef, useState, useEffect} from 'react';
import {AutoTipsProps} from "./index";
import {$prefixCls} from "../GlobalContext/constant";
import Tooltip from "../Tooltip";
import {isIE} from "@paraview/lib";

const AutoTipsMultiline: FunctionComponent<AutoTipsProps> = (props: AutoTipsProps) => {
    const {
        children,
        arrow = false,
        placement = "bottom-start",
        tips = '',
        className = '',
        beyondText = true,
        interactive = true,
        tipMaxWidth,
        line = 2,
        style
    } = props;
    const tipsElm: any = useRef<any>();
    const textElm: any = useRef<any>();
    const [tTips, setTTips] = useState<React.ReactNode>('');

    // 鼠标移入事件
    const mouseHover = () => {
        /*let val: any = '';
        const tipsEle = tipsElm.current;
        const tipsEleRect = tipsEle.getBoundingClientRect();
        const textEleRect = textElm.current.getBoundingClientRect();
        if (tipsElm.current) {
            if (isIE()) {
                if (tipsEleRect.width > textEleRect.width) {
                    if (tips) {
                        val = tips;
                    } else {
                        val = beyondText ? tipsEle.innerText : children;
                    }
                }
            } else {
                // mac：safari,firefox,chrome
                // windows: firefox,chrome
                if (textEleRect.width > tipsEleRect.width) {
                    if (tips) {
                        val = tips;
                    } else {
                        val = beyondText ? tipsEle.innerText : children;
                    }
                }
            }
        }
        setTTips(val);*/
    }

    // 判断浏览器是否是safari
    const isSafari = () => {
        const userAgent = navigator.userAgent;
        if (userAgent.indexOf("Safari") > -1) {
            return true;
        }
    }

    // 处理最大宽度
    const handMaxWidth = () => {
        if (tipMaxWidth) return tipMaxWidth;
        return tipsElm && tipsElm.current ? tipsElm.current.offsetWidth : 0;
    }

    // 处理class
    const handClass = (): string => {
        let str: string = $prefixCls + '-auto-tips-multiline';
        if (isSafari()) str += ' ' + $prefixCls + '-auto-tips-multiline-safari';
        if (className) str += ' ' + className;
        return str;
    }

    return (
        <div
            ref={tipsElm}
            className={handClass()}
            onMouseOver={mouseHover}
            style={style}
        >
            <Tooltip
                arrow={arrow}
                title={tTips!}
                placement={placement}
                interactive={interactive}
                boundariesElement={'viewport'}
                overlayClassName={$prefixCls + '-auto-tips-multiline-tooltip'}
                maxWidth={handMaxWidth()}
            >
                <div className="auto-tips-multiline-content" ref={textElm}>
                    {children}
                </div>
            </Tooltip>
        </div>
    );
};

export default AutoTipsMultiline;

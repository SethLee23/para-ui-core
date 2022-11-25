/**
 * @author linhd
 * @date 2021/8/9 15:15
 * @description 超出...
 */
import React, {FunctionComponent, useRef, useState, useEffect} from 'react';
import Tooltip from '../Tooltip';
import {$prefixCls} from '../GlobalContext/constant';
import './index.scss';

export interface AutoTipsProps {
    /** 样式class */
    className?: string;
    /** style */
    style?: React.CSSProperties;
    /** 超出显示的内容 */
    tips?: React.ReactNode;
    /** 文字下拉提示箭头 */
    arrow?: boolean;
    /** 显示文字还是元素 */
    beyondText?: boolean;
    /** 定位方向 */
    placement?: "top-start" | "bottom-end" | "bottom-start" | "bottom" | "left-end" | "left-start" | "left" | "right-end" | "right-start" | "right" | "top-end" | "top" | undefined;
    /** 提示最大宽度 */
    tipMaxWidth?: number | string;
    /** interactive */
    interactive?: boolean;
    children?: any;

    [name: string]: any;
}

const AutoTips: FunctionComponent<AutoTipsProps> = (props: AutoTipsProps) => {
    const {
        children,
        arrow = false,
        placement = "bottom-start",
        tips = '',
        className = '',
        beyondText = true,
        interactive = true,
        tipMaxWidth,
        style
    } = props;
    const tipsElm: any = useRef<any>();
    const textElm: any = useRef<any>();
    const [tTips, setTTips] = useState<React.ReactNode>('');

    useEffect(() => {
        setTTips(tips)
    }, [tips])

    // 鼠标移入事件
    const mouseHover = () => {
        let val: any = '';
        const outBox = tipsElm.current.getBoundingClientRect();
        const innerBox = textElm.current.getBoundingClientRect();
        if (tipsElm.current && innerBox.width > outBox.width) {
            if (tips) {
                val = tips;
            } else {
                val = beyondText ? tipsElm.current.innerText : children;
            }
        }
        setTTips(val);
    }

    // 处理最大宽度
    const handMaxWidth = () => {
        if (tipMaxWidth) return tipMaxWidth;
        return tipsElm && tipsElm.current ? tipsElm.current.offsetWidth : 0;
    }

    // 处理class
    const handClass = (): string => {
        let str: string = $prefixCls + '-auto-tips';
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
                overlayClassName={$prefixCls + '-auto-tips-tooltip'}
                maxWidth={handMaxWidth()}
            >
                <div className="auto-tips-content" ref={textElm}>
                    {children}
                </div>
            </Tooltip>
        </div>
    )
}

export default AutoTips;

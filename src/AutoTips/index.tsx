/**
 * @author linhd
 * @date 2021/8/9 15:15
 * @description 超出...
 */
import React, {FunctionComponent, useRef, useState, useEffect} from 'react';
import Tooltip from '../Tooltip';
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
    /** 定位方向 */
    placement?: "top-start" | "bottom-end" | "bottom-start" | "bottom" | "left-end" | "left-start" | "left" | "right-end" | "right-start" | "right" | "top-end" | "top" | undefined;
    children?: any;
}

const AutoTips: FunctionComponent<AutoTipsProps> = (props: AutoTipsProps) => {
    const {
        children,
        arrow = false,
        placement = "bottom-start",
        tips = '',
        className = '',
        style
    } = props;
    const tipsElm: any = useRef<any>();
    const [tTips, setTTips] = useState<React.ReactNode>('');

    useEffect(() => {
        setTTips(tips)
    }, [tips])

    // 鼠标移入事件
    const mouseHover = (e: any) => {
        if (tipsElm.current && tipsElm.current.scrollWidth > tipsElm.current.offsetWidth) {
            setTTips(tips || children);
        } else {
            setTTips('');
        }
    }

    // 处理class
    const handClass = (): string => {
        let str: string = 'paraui-auto-tips';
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
            >
                <div className="auto-tips-content">
                    {children}
                </div>
            </Tooltip>
        </div>
    )
}

export default AutoTips;

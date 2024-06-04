/**
 * @author linhd
 * @date 2023/3/29 14:18
 * @description 超出多行显示
 */
import React, { FunctionComponent, useRef, useState, useMemo, useEffect } from 'react';
import { AutoTipsProps } from '../index';
import { $prefixCls } from '../../GlobalContext/constant';
import Tooltip from '../../Tooltip';
import './index.scss';

export interface AutoTipsMultilineProps extends Omit<AutoTipsProps, 'children'> {
    /** 内容 */
    children: string;
    /** 行数 */
    line?: number;
    /** 刷新 */
    refresh?: any;
}

interface LineClamp {
    /** 内容数组 */
    lineArr: string[];
    /** 是否showTooltip */
    showTooltip: boolean;
}

interface ConstDataProps {
    line: number;
    tips: React.ReactNode;
}

const AutoTipsMultiline: FunctionComponent<AutoTipsMultilineProps> = (props: AutoTipsMultilineProps) => {
    const {
        children,
        arrow = false,
        placement = 'bottom-start',
        tips = '',
        className = '',
        interactive = true,
        tipMaxWidth,
        line = 2,
        refresh,
        style
    } = props;
    const boxRef = useRef<HTMLDivElement>(null);
    const singleWordRefs = useRef<HTMLSpanElement[]>([]);
    const [lineClamp, setLineClamp] = useState<LineClamp>();
    const constData = useRef<ConstDataProps>({ line, tips });
    constData.current.line = line;
    constData.current.tips = tips;

    const [tTips, setTTips] = useState<React.ReactNode>('');

    useEffect(() => {
        window.addEventListener('resize', calcLine);
        return () => {
            window.removeEventListener('resize', calcLine);
        };
    }, []);

    useEffect(() => {
        calcLine();
    }, [children, refresh]);

    // 计算行数
    const calcLine = () => {
        if (!children) return;
        const lineArr: string[] = [];
        let showTooltip: boolean = false;
        const boxRefWidth: number = boxRef?.current?.clientWidth || 0;
        let addWidth: number = 0;
        let linePos: number = 0;
        for (let i = 0; i < singleWordRefs.current.length; i++) {
            const dom = singleWordRefs.current[i];
            const offsetWidth = dom.offsetWidth;
            addWidth += offsetWidth;
            // 累计宽度超出了一行宽度
            if (addWidth > boxRefWidth) {
                if (lineArr.length < constData.current.line - 1) {
                    lineArr.push(children.slice(linePos, i));
                    linePos = i;
                    addWidth = offsetWidth; // 重置宽度

                    // 最后一个字
                    if (i === singleWordRefs.current.length - 1) {
                        if (lineArr.length < constData.current.line - 1) {
                            // 没超出行数
                            lineArr.push(children.slice(linePos, children.length));
                        } else {
                            showTooltip = true;
                            setTTips(constData.current.tips || children);
                            lineArr.push(children.slice(linePos, children.length));
                        }
                    }

                } else {
                    // 超出
                    showTooltip = true;
                    setTTips(constData.current.tips || children);
                    lineArr.push(children.slice(linePos, children.length));
                    break;
                }
            } else {
                // 未超过且是最后一个字符
                if (i === singleWordRefs.current.length - 1) {
                    lineArr.push(children.slice(linePos, children.length));
                }
            }
        }
        setLineClamp({ lineArr, showTooltip });
    };

    /**
     * 描述文字span包裹
     */
    const descriptionRender = useMemo(() => {
        singleWordRefs.current = [];
        return (
            <div className={'hidden'}>
                {children?.split('').map((word: string, wIdx: number) => (
                    <span
                        ref={(dom: HTMLSpanElement) => dom && singleWordRefs.current.push(dom)}
                        key={wIdx}
                    >
                        {word}
                    </span>
                ))}
            </div>
        );
    }, [children]);

    // 判断浏览器是否是safari
    const isSafari = () => {
        const userAgent = navigator.userAgent;
        if (userAgent.indexOf('Safari') > -1) {
            return true;
        }
    };

    // 处理最大宽度
    const handMaxWidth = () => {
        if (tipMaxWidth) return tipMaxWidth;
        return boxRef && boxRef.current ? boxRef.current.offsetWidth : 0;
    };

    // 处理class
    const handClass = (): string => {
        let str: string = `${$prefixCls}-auto-tips-multiline`;
        if (isSafari()) str += ` ${$prefixCls}-auto-tips-multiline-safari`;
        if (className) str += ` ${className}`;
        return str;
    };

    return (
        <div
            ref={boxRef}
            className={handClass()}
            style={style}
        >
            <Tooltip
                arrow={arrow}
                title={tTips!}
                placement={placement}
                interactive={interactive}
                boundariesElement={'viewport'}
                overlayClassName={`${$prefixCls}-auto-tips-multiline-tooltip`}
                //maxWidth={handMaxWidth()}
            >
                <div className="auto-tips-multiline-content-box">
                    <div className={'auto-tips-multiline-content'}>
                        {lineClamp?.lineArr.map((line: string, lIdx: number) => {
                            let str: string = 'line-text';
                            if (lIdx === lineClamp.lineArr.length - 1) str += ' last-line';
                            return (
                                <div
                                    className={str}
                                    key={lIdx}
                                >
                                    {line}
                                </div>
                            );
                        })}
                    </div>
                    {/** 隐藏内容，用来切割字符串 */}
                    {descriptionRender}
                </div>
            </Tooltip>
        </div>
    );
};

export default AutoTipsMultiline;

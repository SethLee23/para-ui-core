/**
 * @author linhd
 * @date 2024/8/6 10:02
 * @description 卡片
 */
import React, {FunctionComponent, ReactNode, useEffect, useRef, useState} from 'react';
import {$prefixCls} from '../GlobalContext/constant';
import clsx from "clsx";
import useFormatMessage from "../GlobalContext/useFormatMessage";
import localeJson from "./lang";
import useResizeObserver from "../Utils/Hooks/useResizeObserver";

import './index.scss';

export interface CardItemProps {
    render?: ReactNode;
    style?: React.CSSProperties;

    [name: string]: any;
}

export interface CardLineNumProps {
    /** 容器宽度 */
    width: number;
    /** 展示个数 */
    size: number
}

export interface CardProps {
    /** 样式class */
    className?: string;
    /** style */
    style?: React.CSSProperties;
    /** 数据源 */
    list?: CardItemProps[];
    /** box-shadow, 是否带投影 */
    boxShadow?: boolean | string;
    /** border, 是否边框 */
    border?: boolean | string;
    /** 背景图片 */
    backgroundImage?: string;
    /** 宽度与每行个数互斥 默认300px */
    width?: string;
    /** 高度 默认140ox */
    height?: string;
    /** 每行个数与宽度互斥 */
    lineNum?: number | CardLineNumProps[];
    /** 右间距 默认20px */
    marginRight?: string;
    /** 下间距 默认20px */
    marginBottom?: string;
    /** 是否显示加载更多 */
    showMore?: boolean;
    /** 加载更多内容 */
    moreRender?: ReactNode;
    /** loading */
    loadingMoreRender?: ReactNode;
    /** 加载更多事件 */
    onMore?: () => Promise<void> | void;

    [name: string]: any;
}

interface ConstDataProps {
    lineNumCom?: number;
    itemWidth?: any;
    loadingMore?: any;
    /** 加载更多事件 */
    onMore?: () => Promise<void> | void;
    pos?: {
        clientHeight?: number;
        scrollTop?: number;
        scrollHeight?: number;
    }
}

export const Card: FunctionComponent<CardProps> = (props: CardProps) => {
    const {
        className,
        style,
        list,
        boxShadow,
        border,
        backgroundImage,
        width = '300px',
        height = '140px',
        lineNum,
        marginRight = '20px',
        marginBottom = '20px',
        showMore = false,
        moreRender,
        loadingMoreRender,
        onMore
    } = props;
    const intl = useFormatMessage('Card', localeJson);
    const [lineNumCom, setLineNumCom] = useState<number>();
    const [loadingMore, setLoadingMore] = useState<boolean>(false);
    const constData = useRef<ConstDataProps>({});
    const refBox = useRef<HTMLDivElement>(null);
    constData.current.onMore = onMore

    useResizeObserver({
        dom: refBox.current!,
        cb: () => resize(),
        timer: 0
    });

    useEffect(() => {
        refBox.current?.addEventListener('scroll', scroll);
        return () => {
            refBox.current?.removeEventListener('scroll', scroll);
        }
    }, [])

    useEffect(() => {
        resize();
    }, [list, lineNum])

    const resize = () => {
        if (!refBox.current) return;
        const refBoxRect = refBox.current.getBoundingClientRect();
        const card: HTMLDivElement = refBox.current.querySelector('.card-list')!;
        const cardItem: HTMLDivElement = refBox.current.querySelector('.card-list > .card-item')!;
        const cardItemRect = cardItem.getBoundingClientRect();
        const cardItemMarginRight = parseFloat(cardItem.style.marginRight);
        const scrollBol = refBox.current.scrollHeight > refBox.current.clientHeight;
        let n = Math.floor((card.clientWidth + cardItemMarginRight) / (cardItemRect.width + cardItemMarginRight));
        if (props.width === undefined && props.lineNum) {
            if (typeof lineNum === "number") {
                n = lineNum;
            } else {
                const arr = (props.lineNum as CardLineNumProps[]).sort((a: CardLineNumProps, b: CardLineNumProps) => a.width - b.width);
                for (let i = 0, l = arr.length; i < l; i++) {
                    const item: CardLineNumProps = arr[i];
                    if (item.width > refBoxRect.width) {
                        n = item.size;
                        break;
                    } else {
                        if (i === arr.length - 1) {
                            n = item.size;
                        }
                    }
                }
            }
            let rightTotal = (n - 1) * cardItemMarginRight;
            if (scrollBol) { // 出现滚动条，加4
                rightTotal = rightTotal + 4;
            }
            const right = rightTotal / n + 'px';
            constData.current.itemWidth = `calc(${1 / n * 100}% - ${right})`;
            const cardArr = refBox.current.querySelectorAll('.card-list > .card-item')!;
            cardArr.forEach((item: any) => {
                item.style.width = constData.current.itemWidth
            })
        }
        if (n !== constData.current.lineNumCom) {
            constData.current.lineNumCom = n;
            setLineNumCom(n);
        }
    }

    const scroll = () => {
        if (!showMore || !refBox.current || !constData.current.onMore || constData.current.loadingMore) return;
        if (refBox.current.scrollHeight - (refBox.current.clientHeight + refBox.current.scrollTop) < 1) {
            if (constData.current.pos?.clientHeight === refBox.current.clientHeight
                && constData.current.pos?.scrollTop === refBox.current.scrollTop
                && constData.current.pos?.scrollHeight === refBox.current.scrollHeight
            ) {
                constData.current.pos = {};
                return;
            }
            constData.current.pos = {
                clientHeight: refBox.current.clientHeight,
                scrollTop: refBox.current.scrollTop,
                scrollHeight: refBox.current.scrollHeight,
            }
            // 滚动到底部
            moreFunc();
        }
    }

    const moreFunc = async () => {
        if (constData.current.loadingMore) return;
        constData.current.loadingMore = true;
        setLoadingMore(true);
        await constData.current.onMore!();
        setLoadingMore(false);
        constData.current.loadingMore = false;
    }

    const handleStyleItem = (item: CardItemProps, index: number) => {
        const styleCard: React.CSSProperties = {
            height,
            marginBottom,
            marginRight
        };
        if (boxShadow) {
            if (boxShadow === true) {
                styleCard.boxShadow = '1px 1px 10px 2px rgba(212,218,227,0.40)'
            } else {
                styleCard.boxShadow = boxShadow;
            }
        }
        if (border) {
            if (border === true) {
                styleCard.border = '1px solid rgba(212, 218, 227, 0.4)';
            } else {
                styleCard.border = border;
            }
        }
        if (backgroundImage) {
            styleCard.backgroundImage = backgroundImage;
            styleCard.backgroundSize = '100% 100%';
            styleCard.backgroundRepeat = 'no-repeat';
        }
        // 默认宽度
        if (lineNum === undefined) {
            styleCard.width = width;
        }
        if (props.width) {
            if (refBox.current) {
                const card: HTMLDivElement = refBox.current!.querySelector('.card-list')!;
                const cardWidth = card.clientWidth;
                const cardItemMarginRight = parseFloat(marginRight);
                const widthItem = parseFloat(props.width);
                const widthTotal = constData.current.lineNumCom! * (widthItem + cardItemMarginRight) - cardItemMarginRight;
                if (cardWidth - widthTotal <= widthItem) {
                    if (constData.current.lineNumCom && ((index + 1) % constData.current.lineNumCom) === 0) {
                        styleCard.marginRight = 0;
                    }
                }
            }
        } else {
            if (constData.current.lineNumCom && ((index + 1) % constData.current.lineNumCom) === 0) {
                styleCard.marginRight = 0;
            }
        }
        return {...styleCard, ...item.style};
    }

    const handleMore = () => {
        if (loadingMore) {
            return loadingMoreRender ? loadingMoreRender : intl({id: 'loadingMore'});
        }
        return moreRender ? moreRender : intl({id: 'more'});
    }

    return (
        <div
            className={clsx(
                className,
                `${$prefixCls}-card`,
                {
                    [`${$prefixCls}-card-more`]: showMore && !loadingMore
                }
            )}
            style={style}
            ref={refBox}
        >
            <div className={'card-list'}>
                {
                    list?.map((item: CardItemProps, index: number) => {
                        return (
                            <div className={'card-item'} style={handleStyleItem(item, index)} key={index}>
                                {item.render}
                            </div>
                        )
                    })
                }
            </div>
            {
                showMore && (
                    <div className={'more'}>
                        <div className={'more-content'} onClick={moreFunc}>{handleMore()}</div>
                    </div>
                )
            }
        </div>
    );
};

export default Card;

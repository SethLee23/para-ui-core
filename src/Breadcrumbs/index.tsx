/**
 * @author linhd
 * @date 2021/8/3 10:59
 * @description 面包屑
 */
import React, {FunctionComponent, useState, useEffect, useRef, ReactNode, Fragment} from 'react';
import Popover from '../Popover';
import ArrowLeft from "@para-ui/icons/ArrowLeft";
import AutoTips from '../AutoTips';
import More from '@para-ui/icons/More';
import {UUID} from '@paraview/lib';
import {$prefixCls} from '../GlobalContext/constant';
import './index.scss';
import AdvancedSet from "@para-ui/icons/AdvancedSet";

export interface listOptions {
    /** 每一项显示名 */
    label: ReactNode;
    /** 每一项最大宽度 */
    maxWidth?: string;
    /** 是否可点击 */
    disabled?: boolean;

    [name: string]: any
}

export interface BreadcrumbsProps {
    /** 样式class */
    className?: string;
    /** style */
    style?: React.CSSProperties;
    /** 每一项最大宽度 */
    maxWidth?: string;
    /** 初始化数据 */
    list: listOptions[];
    /** 中间符号 */
    separator?: string;
    /** 弹出框样式class */
    popoverClassName?: string;
    /** 是否收缩 */
    isShrink?: boolean;
    /** 是否显示back */
    isBack?: boolean;
    /**
     * 点击菜单
     * @param ops 当前点击菜单数据
     */
    onClickItem?: (ops: listOptions) => void;
    /**
     * 点击返回
     * */
    onBack?: () => void;
}

interface ConstDataProps {
    /** 是否收缩 */
    isShrink: boolean;
    /** 是否显示back */
    isBack: boolean;
    /** 计算定时器 */
    timer: any;
    /** 是否超出 */
    showMore: boolean;
    /** 隐藏面包屑 */
    hideArr: boolean[];
    /** 隐藏下标 */
    hidePos: number;
}

export const Breadcrumbs: FunctionComponent<BreadcrumbsProps> = (props: BreadcrumbsProps) => {
    const {
        maxWidth = '160px',
        className,
        list,
        separator = '/',
        popoverClassName,
        isShrink = true,
        isBack = false,
        onClickItem,
        style
    } = props;
    const [showMore, setShowMore] = useState<boolean>(false); // 是否显示更多按钮
    const [hideArr, setHideArr] = useState<boolean[]>([]); // 是否隐藏面包屑
    const boxRef = useRef<any>();
    const constData = useRef<ConstDataProps>({
        isBack,
        isShrink,
        timer: null,
        showMore: false,
        hideArr: [],
        hidePos: 1
    })
    constData.current.isBack = isBack;
    constData.current.showMore = showMore;
    constData.current.isShrink = isShrink;

    useEffect(() => {
        window.addEventListener("resize", winResize);
        return () => {
            window.removeEventListener("resize", winResize);
        }
    }, [])

    useEffect(() => {
        changeSize();
        setHideArr([]);
    }, [list])

    /** 改变屏幕 */
    const winResize = () => {
        changeSize();
    }

    const changeSize = (bol?: boolean) => {
        clearTimeout(constData.current.timer);
        if (!bol) {
            constData.current.hidePos = 1;
            constData.current.showMore = false;
            constData.current.hideArr = [];
            setHideArr([]);
            setShowMore(false);
        }
        boxRef.current.classList.add($prefixCls + '-breadcrumbs-calculation');
        constData.current.timer = setTimeout(() => {
            const boxWidth = boxRef.current.clientWidth;
            const listWidth = boxRef.current.querySelector('.breadcrumbs-list').clientWidth;
            const backWidth = constData.current.isBack ? boxRef.current.querySelector('.breadcrumbs-back').clientWidth : 0;
            if (boxWidth > listWidth + backWidth) {
                // 没有超出
                boxRef.current.classList.remove($prefixCls + '-breadcrumbs-calculation');
            } else {
                // 超出
                if (constData.current.showMore) {
                    // 超出情况下,在超出,继续减一个面包屑
                    constData.current.hidePos += 1;
                    constData.current.hideArr[constData.current.hidePos] = true;
                    setHideArr([...constData.current.hideArr]);
                    changeSize(true);
                } else {
                    // 没有超出-> 变超出
                    setShowMore(true);
                    constData.current.hideArr[constData.current.hidePos] = true; // 隐藏第二项
                    setHideArr([...constData.current.hideArr]);
                    changeSize(true);
                }
            }
        }, 50)
    }

    // 处理className
    const handClass = (): string => {
        let str: string = $prefixCls + '-breadcrumbs';
        if (isShrink) str += ` ${$prefixCls}-breadcrumbs-shrink`;
        if (className) str += ' ' + className;
        return str;
    }

    return (
        <div className={handClass()} style={style} ref={boxRef}>
            <ul className="breadcrumbs-list">
                {
                    list.map((item: listOptions, index: number) => {
                        if (hideArr[index]) return;
                        return (
                            <Fragment key={index}>
                                <li className={'breadcrumbs-item'} style={{maxWidth: maxWidth}}>
                                    <AutoTips>
                                        <span className={'breadcrumbs-item-content'}>
                                            {item.label}
                                        </span>
                                    </AutoTips>
                                </li>
                                {/* 最后一项不显示分隔符 */}
                                {index !== list.length - 1 && <li className={'separator'}>{separator}</li>}
                                {/* 显示更多 且 在第一个后面显示 */}
                                {showMore && index === 0 && (
                                    <>
                                        <li className={'breadcrumbs-item-more'}>
                                            <More />
                                        </li>
                                        {/* 最后一项隐藏,不显示分隔符 */}
                                        {!hideArr[list.length - 1] && <li className={'separator'}>{separator}</li>}
                                    </>
                                )}
                            </Fragment>
                        )
                    })
                }
            </ul>
            {/* 返回 */}
            {
                isBack && (
                    <div className={'breadcrumbs-back'}>
                        <span className={'line'}></span>
                        <div className={'breadcrumbs-back-content'}>
                            <ArrowLeft />
                            <span>返回</span>
                        </div>
                    </div>
                )
            }
        </div>
    )
}

export default Breadcrumbs;

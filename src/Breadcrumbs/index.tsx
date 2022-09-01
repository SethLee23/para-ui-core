/**
 * @author linhd
 * @date 2021/8/3 10:59
 * @description 面包屑
 */
import React, {FunctionComponent, useState, useEffect, useRef, ReactNode, Fragment} from 'react';
import Popover from '../Popover';
import AutoTips from '../AutoTips';
import More from '@para-ui/icons/More';
import Return from "@para-ui/icons/Return";
import {$prefixCls} from '../GlobalContext/constant';
import useFormatMessage from "../GlobalContext/useFormatMessage";
import localeJson from "./lang";
import './index.scss';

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
    /** 最后最少显示数 */
    minNum?: number;
    /** 弹窗方式 */
    trigger?: 'hover' | 'click';
    /** 自定义返回内容 */
    backRender?: ReactNode;
    /** 弹窗方向 */
    placement?: | 'top'
        | 'left'
        | 'right'
        | 'bottom'
        | 'topLeft'
        | 'topRight'
        | 'bottomLeft'
        | 'bottomRight'
        | 'leftTop'
        | 'leftBottom'
        | 'rightTop'
        | 'rightBottom';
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
    /** 最后最少显示数 */
    minNum: number;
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
        minNum = 2,
        trigger = 'hover',
        placement = 'bottomLeft',
        backRender,
        onClickItem,
        onBack,
        style
    } = props;
    const intl = useFormatMessage('Breadcrumbs', localeJson);
    const [showMore, setShowMore] = useState<boolean>(false); // 是否显示更多按钮
    const [hideArr, setHideArr] = useState<boolean[]>([]); // 是否隐藏面包屑
    const boxRef = useRef<any>();
    const constData = useRef<ConstDataProps>({
        minNum,
        isBack,
        isShrink,
        timer: null,
        showMore: false,
        hideArr: [],
        hidePos: 0
    })
    constData.current.isBack = isBack;
    constData.current.showMore = showMore;
    constData.current.isShrink = isShrink;
    constData.current.minNum = minNum;

    useEffect(() => {
        window.addEventListener("resize", winResize);
        return () => {
            clearTimeout(constData.current.timer);
            window.removeEventListener("resize", winResize);
        }
    }, [])

    useEffect(() => {
        const arr: boolean[] = new Array(props.list.length).fill(false);
        constData.current.hideArr = arr;
        setHideArr(arr);
        changeSize();
    }, [list])

    /** 点击面包屑 */
    const clickItem = (item: listOptions, index: number) => () => {
        if (props.list.length - 1 === index || item.disabled) return;
        onClickItem && onClickItem(item);
    }

    /** 点击返回, 又返回执行返回事件,否则默认返回上级 */
    const clickBack = () => {
        if (onBack) return onBack();
        if (props.list.length < 2) return;
        const item: listOptions = props.list[props.list.length - 2];
        clickItem(item, props.list.length - 2)();
    }

    /** 改变屏幕 */
    const winResize = () => {
        changeSize();
    }

    /** 去除遮罩 */
    const hideMask = () => {
        boxRef.current.classList.remove($prefixCls + '-breadcrumbs-calculation');
    }

    const changeSize = (bol?: boolean) => {
        if (!constData.current.isShrink) return hideMask();
        // 不自动计算
        clearTimeout(constData.current.timer);
        // 恢复初始状态
        if (!bol) {
            constData.current.hidePos = 0;
            constData.current.showMore = false;
            const arr: boolean[] = new Array(props.list.length).fill(false);
            constData.current.hideArr = arr;
            setHideArr(arr);
            setShowMore(false);
        }
        console.log(props.list, props.list.length)
        if (props.list.length <= constData.current.minNum + 1) return hideMask();
        // 面包屑数组长度必须大于最少显示数
        if (constData.current.hidePos === props.list.length - constData.current.minNum - 1) return hideMask();
        // 隐藏到最小显示数,停止
        boxRef.current.classList.add($prefixCls + '-breadcrumbs-calculation');
        constData.current.timer = setTimeout(() => {
            const boxWidth = boxRef.current.clientWidth;
            const listWidth = boxRef.current.querySelector('.breadcrumbs-list').clientWidth;
            const backWidth = constData.current.isBack ? boxRef.current.querySelector('.breadcrumbs-back').clientWidth : 0;
            if (boxWidth > listWidth + backWidth) {
                // 没有超出
                hideMask();
            } else {
                constData.current.hidePos += 1;
                constData.current.hideArr[constData.current.hidePos] = true;
                setHideArr([...constData.current.hideArr]);
                setShowMore(true);
                changeSize(true);
                /*// 超出
                if (constData.current.showMore) {
                    // 超出情况下,在超出,继续减一个面包屑
                } else {
                    // 没有超出-> 变超出
                }*/
            }
        }, 50)
    }

    /** 处理弹窗内容 */
    const handContent = () => {
        return (
            <div className="breadcrumbs-popover-content">
                {
                    list.map((item: listOptions, index: number) => {
                        if (!hideArr[index]) return null;
                        let str: string = 'breadcrumbs-popover-content-item';
                        if (index !== list.length - 1 && !item.disabled) str += ' breadcrumbs-popover-content-item-click';
                        if (index === list.length - 1) str += ' breadcrumbs-popover-content-item-current';
                        if (item.disabled) str += ' breadcrumbs-popover-content-item-disabled';
                        return (
                            <div
                                key={index}
                                className={str}
                                onClick={clickItem(item, index)}
                            >
                                {item.label}
                            </div>
                        )
                    })
                }
            </div>
        )
    }

    // 处理弹出框className
    const popoverHandClass = (): string => {
        let str: string = $prefixCls + '-breadcrumbs-popover';
        if (popoverClassName) str += ' ' + popoverClassName;
        return str;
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
                        let str: string = 'breadcrumbs-item';
                        if (index === list.length - 1) str += ' breadcrumbs-item-current';
                        if (index !== list.length - 1 && !item.disabled) str += ' breadcrumbs-item-click';
                        if (item.disabled) str += ' breadcrumbs-item-disabled';
                        return (
                            <Fragment key={index}>
                                <li
                                    className={str}
                                    style={{maxWidth: item.maxWidth || maxWidth}}
                                    onClick={clickItem(item, index)}
                                >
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
                                        <Popover
                                            content={handContent()}
                                            overlayClassName={popoverHandClass()}
                                            trigger={trigger}
                                            placement={placement}
                                            destroyTooltipOnHide={true}
                                        >
                                            <li className={'breadcrumbs-item-more'}>
                                                <More />
                                            </li>
                                        </Popover>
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
                        <div className={'breadcrumbs-back-content'} onClick={clickBack}>
                            {
                                backRender ? backRender : <>
                                    <Return />
                                    <span>{intl({id: 'back'})}</span>
                                </>
                            }
                        </div>
                    </div>
                )
            }
        </div>
    )
}

export default Breadcrumbs;

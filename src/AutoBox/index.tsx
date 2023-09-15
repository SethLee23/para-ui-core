/**
 * @author linhd
 * @date 2021/8/9 16:16
 * @description 超出自适应盒子
 */
import React, {FunctionComponent, useEffect, useState, Fragment, ReactNode, useRef} from 'react';
import Popover from '../Popover';
import Protal from "./protal";
import More from "@para-ui/icons/More";
import {$prefixCls} from '../GlobalContext/constant';
import {TooltipPlacement} from "../Tooltip/interface";
import './index.scss';

export interface AutoBoxProps {
    /** 样式class */
    className?: string;
    /** style */
    style?: React.CSSProperties;
    /** list选项 */
    list?: any[];
    /** 指定渲染几项,存在这个参数,则不自适应 */
    showNum?: number;
    /** 下拉框样式 */
    popoverClassName?: string;
    /** 自定义更多内容 */
    moreCustomize?: ReactNode;
    /** 隐藏更多按钮 */
    hideMore?: boolean;
    /** 打开下拉框 */
    openMore?: boolean;
    /** 定位元素 */
    anchorEl?: any;
    /** 关闭弹窗 */
    onCloseMore?: () => void;
    /** 显示更多 */
    onShowMore?: (bol: boolean) => void;
    /** 更多触发方式 */
    trigger?: 'click' | 'hover';
    /** 位置 */
    placement?: TooltipPlacement;

    [name: string]: any;
}

export const AutoBox: FunctionComponent<AutoBoxProps> = (props: AutoBoxProps) => {
    const {
        className,
        list = [],
        popoverClassName,
        moreCustomize,
        anchorEl,
        hideMore = false,
        showNum,
        onCloseMore,
        onShowMore,
        style,
        trigger = 'click',
        placement = 'bottomLeft'
    } = props;
    const comRef = useRef<HTMLDivElement>(null);
    const [morePos, setMorePos] = useState<number | null>(null); // 超出在原始位置
    const [openMoreCom, setOpenMoreCom] = useState<boolean>(false); // 显示更多
    const [timer] = useState<any>({});
    const posDom = useRef<any>();

    // 监听打开更多
    useEffect(() => {
        if (props.openMore !== undefined) {
            setOpenMoreCom(props.openMore);
        }
    }, [props.openMore])

    useEffect(() => {
        if (props.showNum !== undefined) return;
        changeSize();
        window.addEventListener("resize", changeSize);
        return () => {
            window.removeEventListener("resize", changeSize);
            clearTimeout(timer.timer);
        }
    }, [list])

    useEffect(() => {
        if (showNum !== undefined) {
            setMorePos(showNum);
            window.removeEventListener("resize", changeSize);
        }
    }, [showNum])

    useEffect(() => {
        if (morePos !== null && list.length > morePos) {
            onShowMore && onShowMore(true);
        } else {
            onShowMore && onShowMore(false);
        }
    }, [list, morePos, onShowMore])

    const onVisibleChange = (bol: boolean) => {
        if (bol) return setOpenMoreCom(true);
        closeMore();
    }

    // 关闭显示更多
    const closeMore = () => {
        setOpenMoreCom(false);
        onCloseMore && onCloseMore();
    }

    // 关闭显示更多
    const handleCloseMore = () => {
        closeMore()
    }

    // 不换行 计算
    const handMultiline = (index?: any) => {
        if (index === null || index === 0) return;
        if (index === undefined) index = list.length;
        const boxDom: HTMLDivElement | null = comRef.current;
        if (!boxDom) return;
        if (boxDom.scrollWidth > boxDom.clientWidth) {
            const num: number = Number(index) - 1;
            // 超出
            setMorePos(num);
            handMultiline(num);
        } else {
            // 一个
            if (list.length <= index) handleCloseMore();
        }
    }

    // 多选 不换行
    const changeSize = () => {
        clearTimeout(timer.timer);
        closeMore();
        timer.timer = setTimeout(() => {
            setMorePos(list.length);
            handMultiline();
        }, 100)
    }

    // 处理class
    const handClass = () => {
        let str: string = $prefixCls + '-auto-box';
        if (className) str += ' ' + className;
        return str;
    }

    // 处理handClassPopover
    const handClassPopover = () => {
        let str: string = $prefixCls + '-auto-box-popover';
        if (popoverClassName) str += ' ' + popoverClassName;
        return str;
    }

    // 处理更多内容
    const handMoreDom = () => {
        return (
            <div className="auto-box-popover-content">
                {
                    list && list.map((item: any, index: number) => {
                        if (morePos !== null && morePos > index) return null;
                        return <Fragment key={index}>
                            {item}
                        </Fragment>
                    })
                }
            </div>
        )
    }

    /** 处理更多按钮 */
    const handMoreBtn = () => {
        if (morePos !== null && list.length > morePos && !hideMore) {
            const handContent = () => {
                if (moreCustomize) {
                    if (typeof moreCustomize === 'function') {
                        return moreCustomize(morePos)
                    }
                    return moreCustomize;
                }
                return <More />;
            }
            return (
                <Popover
                    open={openMoreCom}
                    content={handMoreDom()}
                    overlayClassName={handClassPopover()}
                    placement={placement}
                    trigger={trigger}
                    onVisibleChange={onVisibleChange}
                >
                    <div className="auto-box-more"
                        ref={posDom}>
                        {handContent()}
                    </div>
                </Popover>
            )
        }
    }

    /** 自定义更多按钮 */
    const handCustomDialog = () => {
        if (anchorEl && openMoreCom) {
            return (
                <Protal
                    className={handClassPopover()}
                    anchorEl={anchorEl}
                    onClose={closeMore}
                >
                    {handMoreDom()}
                </Protal>
            )
        }
    }

    return (
        <div className={handClass()} style={style} ref={comRef}>
            {
                list.map((item: any, index: number) => {
                    if (morePos !== null && morePos <= index) return null;
                    return <Fragment key={index}>
                        {item}
                    </Fragment>
                })
            }
            {/* 更多按钮 */}
            {handMoreBtn()}
            {/* 自定义更多按钮弹窗 */}
            {handCustomDialog()}
        </div>
    )
}

export default AutoBox;

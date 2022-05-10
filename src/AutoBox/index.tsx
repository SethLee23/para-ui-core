/**
 * @author linhd
 * @date 2021/8/9 16:16
 * @description 超出自适应盒子
 */
import React, {FunctionComponent, useEffect, useState, useMemo, Fragment, ReactNode, useRef} from 'react';
import Popover from '../Popover';
import More from "@para-ui/icons/More";
import {UUID} from '@paraview/lib';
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
        style
    } = props;
    const [classOne] = useState<string>('auto-box-' + UUID()); // 唯一class
    const [morePos, setMorePos] = useState<number | null>(null); // 超出在原始位置
    const [openMoreCom, setOpenMoreCom] = useState<boolean>(false); // 显示更多
    const [anchorElCom, setAnchorElCom] = useState<any>(null); // 更多定位元素
    const [timer] = useState<any>({});
    const posDom = useRef<any>();

    // 监听打开更多
    useEffect(() => {
        if (props.openMore !== undefined) {
            setOpenMoreCom(props.openMore);
        }
    }, [props.openMore])

    // 监听更多定位元素
    useEffect(() => {
        if (anchorEl) setAnchorElCom(anchorEl);
    }, [anchorEl])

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

    // 关闭显示更多
    const closeMore = () => {
        setOpenMoreCom(false);
        onCloseMore && onCloseMore();
    }

    // 点击显示更多
    const clickMore = (e: any) => {
        setOpenMoreCom(true);
        setAnchorElCom(posDom.current);
    }

    // 关闭显示更多
    const handleCloseMore = () => {
        closeMore()
    }

    // 不换行 计算
    const handMultiline = (index?: any) => {
        if (index === null || index === 0) return;
        if (index === undefined) index = list.length;
        const boxDom: any = document.querySelector('.' + classOne);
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
        let str: string = 'auto-box paraui-auto-box';
        if (classOne) str += ' ' + classOne;
        if (className) str += ' ' + className;
        return str;
    }

    // 处理handClassPopover
    const handClassPopover = () => {
        let str: string = 'auto-box-popover paraui-auto-box-popover';
        if (popoverClassName) str += ' ' + popoverClassName;
        return str;
    }

    /* 更多下拉 */
    const MoreMemo = useMemo(() => {
        return (
            openMoreCom && (
                <Popover
                    open={openMoreCom}
                    anchorEl={anchorElCom}
                    onClose={closeMore}
                    anchorOrigin={{
                        vertical: 'bottom',
                        horizontal: 'left',
                    }}
                    transformOrigin={{
                        vertical: 'top',
                        horizontal: 'left',
                    }}
                    className={handClassPopover()}
                >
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
                </Popover>
            )
        )
    }, [openMoreCom, anchorElCom, list, morePos, popoverClassName])

    return (
        <div className={handClass()} style={style}>
            {
                list.map((item: any, index: number) => {
                    if (morePos !== null && morePos <= index) return null;
                    return <Fragment key={index}>
                        {item}
                    </Fragment>
                })
            }
            {/* 更多按钮 */}
            {
                (() => {
                    if (morePos !== null && list.length > morePos && !hideMore) {
                        return (
                            <div className="auto-box-more"
                                ref={posDom}
                                onClick={clickMore}>
                                {
                                    moreCustomize ? moreCustomize : <More />
                                }
                            </div>
                        )
                    }
                })()
            }
            {/* 更多 */}
            {MoreMemo}
        </div>
    )
}

export default AutoBox;

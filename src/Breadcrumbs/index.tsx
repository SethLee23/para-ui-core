/**
 * @author linhd
 * @date 2021/8/3 10:59
 * @description 面包屑
 */
import React, {FunctionComponent, useState, useEffect, useRef, useMemo, ReactNode, Fragment} from 'react';
import Popover from '../Popover';
import AutoTips from '../AutoTips';
import More from '@para-ui/icons/More';
import {UUID} from '@paraview/lib';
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
    /**
     * 点击菜单
     * @param ops 当前点击菜单数据
     */
    onClickItem?: (ops: listOptions) => void;
}

interface ConstDataProps {
    scroll?: boolean;
}

export const Breadcrumbs: FunctionComponent<BreadcrumbsProps> = (props: BreadcrumbsProps) => {
    const {
        maxWidth = '',
        className,
        list,
        separator = '/',
        popoverClassName,
        isShrink = true,
        onClickItem,
        style
    } = props;
    const [classStr] = useState<string>('breadcrumbs-' + UUID());
    const [listCom, setListCom] = useState<any[]>([]);
    const [oneNum, setOneNum] = useState<number>(0);
    const [open, setOpen] = useState<boolean>(false);
    const [constData] = useState<ConstDataProps>({});
    const ref: any = useRef();

    useEffect(() => {
        setTimeout(() => {
            const dom: any = document.querySelector('.' + classStr);
            if (dom) setOneNum(dom.offsetWidth);
        })
        setListCom([...list]);
    }, [list])

    useEffect(() => {
        if (isShrink) {
            setTimeout(() => {
                changeSize();
            })
            window.addEventListener("resize", changeSize);
        } else window.removeEventListener("resize", changeSize);
        return () => {
            window.removeEventListener("resize", changeSize);
        }
    }, [listCom, oneNum, isShrink]);

    const changeSize = () => {
        if (list.length <= 2 || oneNum === 0) return;
        const refDom: any = document.querySelector('.' + classStr);
        if (refDom && oneNum) {
            if (refDom.parentNode && refDom.parentNode.offsetWidth >= oneNum) {
                if (!constData.scroll) return;
                constData.scroll = false;
                setListCom([...list]);
                setOpen(false);
            } else {
                if (constData.scroll) return;
                constData.scroll = true;
                // 滚动
                const arr: any = [];
                arr.push(list[0]);
                arr.push({
                    more: 'more-breadcrumbs'
                });
                arr.push(list[list.length - 1]);
                setListCom([...arr]);
            }
        }
    }

    // 点击菜单
    const handleClick = (item: listOptions) => () => {
        if (item.disabled) return;
        if (item.more === 'more-breadcrumbs') {
            setOpen(true);
        } else {
            if (onClickItem) onClickItem(item);
        }
    }

    // 处理弹出框className
    const popoverHandClass = (): string => {
        let str: string = 'paraui-breadcrumbs-popover';
        if (popoverClassName) str += ' ' + popoverClassName;
        return str;
    }

    // 关闭弹出菜单
    const handleClose = (bol: boolean) => {
        if(!bol) setOpen(false);
    }

    // 处理className
    const handClass = (): string => {
        let str: string = 'paraui-breadcrumbs ' + classStr;
        if (isShrink) str += ' paraui-breadcrumbs-shrink';
        if (className) str += ' ' + className;
        return str;
    }

    const handClassItem = (item: listOptions, index: number, arr: listOptions[]) => {
        let str = ' breadcrumbs-item';
        if (index === (arr.length - 1)) str += ' current-breadcrumbs';
        if (!item.disabled) str += ' breadcrumbs-item-click';
        else str += ' breadcrumbs-item-disabled';
        return str;
    }

    const popoverContent = () => {
        return (
            <div
                className={handClass()}
            >
                {
                    list.map((item: any, index: number) => {
                        const showSeparator: boolean = list.length - 1 !== index;
                        return (
                            <Fragment key={index}>
                                <div
                                    onClick={handleClick(item)}
                                    className={handClassItem(item, index, list)}
                                >
                                    {item.label}
                                </div>
                                {showSeparator && <div className="breadcrumbs-separator">{separator}</div>}
                            </Fragment>
                        )
                    })
                }
            </div>
        )
    }

    const handStyle = (item: listOptions) => {
        const obj: any = {};
        if (maxWidth) obj.maxWidth = maxWidth;
        if (item.maxWidth) obj.maxWidth = item.maxWidth;
        return obj;
    }

    const handContent = () => {
        return (
            <div
                className={handClass()}
                style={style}
                ref={ref}
            >
                {
                    listCom.map((item: any, index: number) => {
                        const showSeparator: boolean = listCom.length - 1 !== index;
                        if (item.more === 'more-breadcrumbs') {
                            // 更多
                            return (
                                <Fragment key={index}>
                                    <div
                                        onClick={handleClick(item)}
                                        className="more-breadcrumbs"
                                    >
                                        <More />
                                    </div>
                                    {showSeparator && <div className="breadcrumbs-separator">{separator}</div>}
                                </Fragment>
                            )
                        }
                        return (
                            <Fragment key={index}>
                                <div
                                    style={handStyle(item)}
                                    onClick={handleClick(item)}
                                    className={handClassItem(item, index, listCom)}
                                >
                                    <AutoTips>{item.label}</AutoTips>
                                </div>
                                {showSeparator && <div className="breadcrumbs-separator">{separator}</div>}
                            </Fragment>
                        )
                    })
                }
            </div>
        )
    }

    return (
        <>
            {
                isShrink ? (
                    <Popover
                        placement={'bottom-start'}
                        visible={open}
                        content={popoverContent()}
                        onVisibleChange={handleClose}
                        overlayClassName={popoverHandClass()}
                        //todo
                        getPopupContainer={() => document.querySelector('.para-container-right') as any}
                    >
                        {handContent()}
                    </Popover>
                ) : handContent()
            }
        </>
    )
}

export default Breadcrumbs;

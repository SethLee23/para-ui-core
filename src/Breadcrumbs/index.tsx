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
    classStr: string;
}

export const Breadcrumbs: FunctionComponent<BreadcrumbsProps> = (props: BreadcrumbsProps) => {
    const {
        maxWidth = '',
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

    const constData = useRef<ConstDataProps>({
        classStr: $prefixCls + '-breadcrumbs-' + UUID()
    })

    // 处理className
    const handClass = (): string => {
        let str: string = $prefixCls + '-breadcrumbs ' + constData.current.classStr;
        if (isShrink) str += ` ${$prefixCls}-breadcrumbs-shrink`;
        if (className) str += ' ' + className;
        return str;
    }

    return (
        <div className={handClass()} style={style}>
            <ul className="breadcrumbs-list">
                <li className={'breadcrumbs-item'} style={{width: '100px'}}>
                    <AutoTips>
                        <span className={'breadcrumbs-item-content'}>
                            <AdvancedSet />
                            <span>首级菜单首级菜单首级菜单首级菜单首级菜单</span>
                        </span>
                    </AutoTips>
                </li>
                <li className={'separator'}>{separator}</li>
                <li className={'breadcrumbs-item-more'}>
                    <More />
                </li>
                <li className={'separator'}>{separator}</li>
                <li className={'breadcrumbs-item'}>
                    <AutoTips>
                        <span className={'breadcrumbs-item-content'}>
                            <AdvancedSet />
                            <span>首级菜单</span>
                        </span>
                    </AutoTips>
                </li>
                <li className={'separator'}>{separator}</li>
                <li className={'breadcrumbs-item'} style={{width: '100px'}}>
                    <AutoTips>
                        <span className={'breadcrumbs-item-content'}>
                            首级菜单首级菜单首级菜单首级菜单首级菜单
                        </span>
                    </AutoTips>
                </li>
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

import React, {FC, useState, useEffect, useRef} from 'react';
import DoubleLeft from "@para-ui/icons/DoubleLeft";
import DoubleRight from "@para-ui/icons/DoubleRight";
import {$prefixCls} from "../GlobalContext/constant";
import clsx from "clsx";
import {getAutoHeightDuration} from "../CollapseBox/util";

import './index.scss';

type TypeDirection = 'marginLeft' | 'marginRight' | 'marginTop' | 'marginBottom';

export interface CollapseLayoutProps {
    className?: string;
    style?: React.CSSProperties;
    /**
     * 收起出现的位置
     * 默认 left
     */
    type?: 'left' | 'right' | 'top' | 'bottom';
    /**
     * 普通展示数据
     */
    defaultContent?: React.ReactNode;
    /**
     * 显示隐藏的数据
     */
    displayContent?: React.ReactNode;
    /**
     * 展开还是收起
     */
    open?: boolean;
    /**
     * 允许缩放的长度
     * */
    zoomLength?: number;
    /**
     * 单位
     * 默认px
     */
    unit?: string;
    /**
     * 展开按钮显示文字
     */
    showLabel?: string;
    /**
     * 收起按钮展示文字
     */
    hideLabel?: string;
    /**
     * 间距
     * 默认20
     */
    spacing?: number;
    /** 点击回调 bol 显示/展开 */
    onClickBtn?: (bol?: boolean) => void;
}

/**
 * @author zhanzl
 * @date 2022/08/09
 */
const CollapseLayout: FC<CollapseLayoutProps> = (props: CollapseLayoutProps) => {
    const {
        type = 'left',
        showLabel,
        open = false,
        hideLabel,
        spacing = 20,
        zoomLength = 0,
        unit = 'px',
        style,
        className = '',
        onClickBtn
    } = props;

    const displayRef = useRef<HTMLDivElement>(null);

    /**
     * 处理动画时间
     * */
    const handTime = () => {
        const dom: HTMLDivElement | null = displayRef.current;
        if (!dom) return 0;
        const rect = dom.getBoundingClientRect();
        const durationHand = getAutoHeightDuration(rect.width);
        return durationHand;
    }

    const duration = handTime(); // 动画时间

    /**
     * 当前为收起还是展开
     */
    const [showBox, setShowBox] = useState<boolean>();

    // 渲染配置
    const typeConfig = {
        layout: {
            left: ['display', 'default'],
            right: ['default', 'display'],
            top: ['display', 'default'],
            bottom: ['default', 'display'],
        }
    };

    // 首字母大写
    const formatterType = (str: string) => {
        let newStr = str.slice(0, 1).toUpperCase() + str.slice(1);
        return newStr;
    }

    // 计算方位
    const hangWH = () => {
        let wH: 'width' | 'height' = 'width';
        if (type === "top" || type === "bottom") {
            wH = 'height';
        }
        return wH;
    }

    // 收缩容器的样式
    const handDisplayStyle = () => {
        const json: React.CSSProperties = {};
        const collapseL = (showBox ? zoomLength : 0) + unit; // 收缩长度
        let wH: 'width' | 'height' = hangWH();
        json[wH] = collapseL;
        json['transitionDuration'] = duration + 'ms';
        return json;
    }

    // 收缩容器的样式,里面的样式
    const handDisplayShowStyle = () => {
        const json: React.CSSProperties = {};
        const direction: TypeDirection = `margin${formatterType(type)}` as TypeDirection;
        let wH: 'width' | 'height' = hangWH();
        json[wH] = zoomLength + unit;
        json[direction] = (showBox ? 0 : zoomLength) + unit;
        json['transitionDuration'] = duration + 'ms';
        return json;
    }

    // 自适应容器的样式
    const handDefaultStyle = () => {
        const json: React.CSSProperties = {};
        let wH: 'width' | 'height' = hangWH();
        const collapseL = showBox ? zoomLength : 0; // 收缩长度
        json[wH] = `calc(100% - ${collapseL + spacing}${unit}`;
        const direction: TypeDirection = `margin${formatterType(type)}` as TypeDirection;
        json[direction] = spacing + unit;
        json['transitionDuration'] = duration + 'ms';
        return json;
    }

    // 布局
    const Layout = () => {
        return (
            typeConfig.layout[type].map((key: string, idx: number) => {
                switch (key) {
                    case "display": // 可收缩的
                        return (
                            <div
                                key={idx}
                                className={`collapse-layout-display`}
                                style={handDisplayStyle()}
                            >
                                <div
                                    className={`collapse-layout-display-shadow`}
                                    style={handDisplayShowStyle()}
                                    ref={displayRef}
                                >
                                    {props.displayContent}
                                </div>
                            </div>
                        )
                    default:
                        return (
                            <div
                                key={idx}
                                className={`collapse-layout-default`}
                                style={handDefaultStyle()}
                            >
                                {props.defaultContent}
                            </div>
                        )
                }
            })
        )
    }

    /** 点击切换按钮 */
    const clickBtn = () => {
        setShowBox(!showBox);
        onClickBtn && onClickBtn(!showBox);
    }

    /**
     * 展开收起按钮
     * */
    const handBtn = () => {
        /**
         * 计算后的展示文字
         */
        const computeLabel = showBox ? showLabel : hideLabel;

        return (
            <div
                className={`collapse-layout-click collapse-layout-click-label-${!!computeLabel}`}
                style={{
                    [type]: `${showBox ? zoomLength : 0}${unit}`,
                    transitionDuration: duration + 'ms'
                }}
                onClick={clickBtn}
            >
                {computeLabel &&
                    <span>
                  {computeLabel}
               </span>
                }
                {showBox ?
                    <DoubleLeft className={`collapse-layout-icon-transform-${type}`} />
                    :
                    <DoubleRight className={`collapse-layout-icon-transform-${type}`} />
                }
            </div>
        )
    }

    useEffect(() => {
        setShowBox(open);
    }, [open]);

    return (
        <div
            className={clsx(
                `${$prefixCls}-collapse-layout`,
                `${$prefixCls}-collapse-layout-${showBox}`,
                `${$prefixCls}-collapse-layout-${type}`,
                `${$prefixCls}-collapse-layout-${type}-${showBox}`,
                className
            )}
            style={style}
        >
            {/* 按钮 */}
            {handBtn()}
            {/* 布局 */}
            {Layout()}
        </div>
    )
}

export default CollapseLayout

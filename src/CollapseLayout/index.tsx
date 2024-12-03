import React, {FC, useState, useEffect, useRef} from 'react';
import LeftTriangleF from "@para-ui/icons/LeftTriangleF";
import RightTriangleF from "@para-ui/icons/RightTriangleF";
import {$prefixCls} from '../GlobalContext/constant';
import clsx from 'clsx';
import {getAutoHeightDuration} from '../CollapseBox/util';

import './index.scss';

type TypeDirection = 'marginLeft' | 'marginRight' | 'marginTop' | 'marginBottom';

const SvgDrag = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="80" viewBox="0 0 20 80">
        <path id="bg" d="M14.472,72.764,0,80V0L14.472,7.236A10,10,0,0,1,20,16.18V63.82a10,10,0,0,1-5.528,8.944" />
    </svg>
)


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
    /**
     * 最小拖拽值
     * 单位是px
     * */
    minDragLength?: number;
    /** 点击回调 bol 显示/展开 */
    onClickBtn?: (bol?: boolean, duration?: number) => void;
    /** 拖拽结束事件 */
    onDragEnd?: () => void;
}

interface ConstDataProps {
    /**
     * 允许缩放的长度
     * */
    zoomLength?: number;
    /** 按下的距离 */
    downPos: {
        pageX?: number;
        pageY?: number;
    };
    /** 初始按下的值 */
    displayRefOutsideDomRect?: DOMRect;
    displayRefDomRect?: DOMRect;
    btnRefDomRect?: DOMRect;
    comRefDomRect?: DOMRect;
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
        minDragLength = 100,
        unit = 'px',
        style,
        className = '',
        onClickBtn,
        onDragEnd
    } = props;
    const constData = useRef<ConstDataProps>({
        zoomLength: zoomLength || 0,
        downPos: {}
    });
    const comRef = useRef<HTMLDivElement>(null);
    const displayRefOutside = useRef<HTMLDivElement>(null);
    const displayRef = useRef<HTMLDivElement>(null);
    const defaultRef = useRef<HTMLDivElement>(null);
    const btnRef = useRef<HTMLDivElement>(null);

    /**
     * 处理动画时间
     * */
    const handTime = () => {
        const displayRefDom: HTMLDivElement | null = displayRef.current;
        const defaultRefDom: HTMLDivElement | null = defaultRef.current;
        if (!displayRefDom || !defaultRefDom) return 0;
        let dom: HTMLDivElement | null = null;
        let direction = '';
        switch (type) {
            case 'left':
                dom = displayRefDom;
                direction = 'lr';
                break;
            case 'right':
                dom = defaultRefDom;
                direction = 'lr';
                break;
            case 'top':
                dom = defaultRefDom;
                direction = 'tb';
                break;
            case 'bottom':
                dom = displayRefDom;
                direction = 'tb';
                break;
        }
        const rect = dom!.getBoundingClientRect();
        const durationHand = getAutoHeightDuration(direction === 'lr' ? rect.width : rect.height);
        return durationHand;
    };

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
            bottom: ['default', 'display']
        }
    };

    // 首字母大写
    const formatterType = (str: string) => {
        const newStr = str.slice(0, 1).toUpperCase() + str.slice(1);
        return newStr;
    };

    // 计算方位
    const hangWH = () => {
        let wH: 'width' | 'height' = 'width';
        if (type === 'top' || type === 'bottom') {
            wH = 'height';
        }
        return wH;
    };

    // 收缩容器的样式
    const handDisplayStyle = () => {
        const json: React.CSSProperties = {};
        const collapseL = (showBox ? constData.current.zoomLength : 0) + unit; // 收缩长度
        const wH: 'width' | 'height' = hangWH();
        json[wH] = collapseL;
        json['transitionDuration'] = `${duration}ms`;
        return json;
    };

    // 收缩容器的样式,里面的样式
    const handDisplayShowStyle = () => {
        const json: React.CSSProperties = {};
        const direction: TypeDirection = `margin${formatterType(type)}` as TypeDirection;
        const wH: 'width' | 'height' = hangWH();
        json[wH] = constData.current.zoomLength + unit;
        json[direction] = (showBox ? 0 : constData.current.zoomLength) + unit;
        json['transitionDuration'] = `${duration}ms`;
        return json;
    };

    // 自适应容器的样式
    const handDefaultStyle = () => {
        const json: React.CSSProperties = {};
        const wH: 'width' | 'height' = hangWH();
        const collapseL = showBox ? constData.current.zoomLength! : 0; // 收缩长度
        json[wH] = `calc(100% - ${collapseL + spacing}${unit}`;
        const direction: TypeDirection = `margin${formatterType(type)}` as TypeDirection;
        json[direction] = spacing + unit;
        json['transitionDuration'] = `${duration}ms`;
        return json;
    };

    // 布局
    const Layout = () => {
        return typeConfig.layout[type].map((key: string, idx: number) => {
            switch (key) {
                case 'display': // 可收缩的
                    return (
                        <div
                            key={idx}
                            className={`collapse-layout-display`}
                            style={handDisplayStyle()}
                            ref={displayRefOutside}
                        >
                            <div
                                className={`collapse-layout-display-shadow`}
                                style={handDisplayShowStyle()}
                                ref={displayRef}
                            >
                                {props.displayContent}
                            </div>
                        </div>
                    );
                default:
                    return (
                        <div
                            key={idx}
                            className={`collapse-layout-default`}
                            style={handDefaultStyle()}
                            ref={defaultRef}
                        >
                            {props.defaultContent}
                        </div>
                    );
            }
        });
    };

    /** 点击切换按钮 */
    const clickBtn = () => {
        setShowBox(!showBox);
        onClickBtn && onClickBtn(!showBox, duration);
    };

    /** 鼠标按下事件 */
    const onmousedown = (e: React.MouseEvent) => {
        constData.current.downPos.pageX = e.pageX;
        constData.current.downPos.pageY = e.pageY;
        const displayRefOutsideDom: HTMLDivElement | null = displayRefOutside.current;
        const displayRefDom: HTMLDivElement | null = displayRef.current;
        const btnRefDom: HTMLDivElement | null = btnRef.current;
        const comRefDom: HTMLDivElement | null = comRef.current;
        if (!displayRefDom || !displayRefOutsideDom || !btnRefDom || !comRefDom) return;
        const displayRefOutsideDomRect = displayRefOutsideDom.getBoundingClientRect();
        const displayRefDomRect = displayRefDom.getBoundingClientRect();
        const btnRefDomRect = btnRefDom.getBoundingClientRect();
        const comRefDomRect = comRefDom.getBoundingClientRect();
        constData.current.displayRefOutsideDomRect = displayRefOutsideDomRect;
        constData.current.displayRefDomRect = displayRefDomRect;
        constData.current.btnRefDomRect = btnRefDomRect;
        constData.current.comRefDomRect = comRefDomRect;
        comRefDom.classList.add(`${$prefixCls}-collapse-layout-move`);
        window.addEventListener('mousemove', onmousemove);
        window.addEventListener('mouseup', onmouseup);
    };

    /** 鼠标移动 */
    const onmousemove = (e: MouseEvent) => {
        const displayRefOutsideDom: HTMLDivElement | null = displayRefOutside.current;
        const displayRefDom: HTMLDivElement | null = displayRef.current;
        const defaultRefDom: HTMLDivElement | null = defaultRef.current;
        const btnRefDom: HTMLDivElement | null = btnRef.current;
        if (!displayRefDom || !displayRefOutsideDom || !btnRefDom || !defaultRefDom) return;
        const displayRefOutsideDomRect = constData.current.displayRefOutsideDomRect!;
        const comRefDomRect = constData.current.comRefDomRect!;
        switch (type) {
            case 'left':
                const moveX = e.pageX - constData.current.downPos.pageX!;
                const widthHand = displayRefOutsideDomRect.width + moveX;
                if (comRefDomRect.width! - widthHand < minDragLength || widthHand < minDragLength) return;
                displayRefOutsideDom.style.width = `${widthHand}px`;
                displayRefDom.style.width = `${widthHand}px`;
                defaultRefDom.style.width = `calc(100% - ${widthHand}px)`;
                btnRefDom.style.left = `${widthHand}px`;
                constData.current.zoomLength = widthHand;
                break;
            case 'right':
                const moveXR = e.pageX - constData.current.downPos.pageX!;
                const widthHandR = displayRefOutsideDomRect.width - moveXR;
                if (comRefDomRect.width! - widthHandR < minDragLength || widthHandR < minDragLength) return;
                displayRefOutsideDom.style.width = `${widthHandR}px`;
                displayRefDom.style.width = `${widthHandR}px`;
                defaultRefDom.style.width = `calc(100% - ${widthHandR}px)`;
                btnRefDom.style.right = `${widthHandR}px`;
                constData.current.zoomLength = widthHandR;
                break;
            case 'top':
                const moveY = e.pageY - constData.current.downPos.pageY!;
                const heightHand = displayRefOutsideDomRect.height + moveY;
                if (comRefDomRect.height! - heightHand < minDragLength || heightHand < minDragLength) return;
                displayRefOutsideDom.style.height = `${heightHand}px`;
                displayRefDom.style.height = `${heightHand}px`;
                defaultRefDom.style.height = `calc(100% - ${heightHand}px)`;
                btnRefDom.style.top = `${heightHand}px`;
                constData.current.zoomLength = heightHand;
                break;
            case 'bottom':
                const moveYB = e.pageY - constData.current.downPos.pageY!;
                const heightHandB = displayRefOutsideDomRect.height - moveYB;
                if (comRefDomRect.height! - heightHandB < minDragLength || heightHandB < minDragLength) return;
                displayRefOutsideDom.style.height = `${heightHandB}px`;
                displayRefDom.style.height = `${heightHandB}px`;
                defaultRefDom.style.height = `calc(100% - ${heightHandB}px)`;
                btnRefDom.style.bottom = `${heightHandB}px`;
                constData.current.zoomLength = heightHandB;
                break;
        }
    };

    /** 鼠标抬起 */
    const onmouseup = () => {
        const comRefDom: HTMLDivElement | null = comRef.current!;
        comRefDom.classList.remove(`${$prefixCls}-collapse-layout-move`);
        onDragEnd && onDragEnd();
        window.removeEventListener('mousemove', onmousemove);
        window.removeEventListener('mouseup', onmouseup);
    };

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
                    [type]: `${showBox ? constData.current.zoomLength : 0}${unit}`,
                    transitionDuration: `${duration}ms`
                }}
                ref={btnRef}
            >
                <div
                    className={'switch-btn'}
                    onClick={clickBtn}
                >
                    {computeLabel && <span>{computeLabel}</span>}
                    {showBox ? (
                        <LeftTriangleF className={`collapse-layout-icon-transform-${type}`} />
                    ) : (
                        <RightTriangleF className={`collapse-layout-icon-transform-${type}`} />
                    )}
                    <span className={'bg-svg'}><SvgDrag /></span>
                </div>
                <div
                    className={'drag-line'}
                    onMouseDown={onmousedown}
                ></div>
            </div>
        );
    };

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
            ref={comRef}
            style={style}
        >
            {/* 按钮 */}
            {handBtn()}
            {/* 布局 */}
            {Layout()}
        </div>
    );
};

export default CollapseLayout;

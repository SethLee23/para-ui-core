/**
 * @author Hanz
 * @date 2022/2/28 上午11:02
 * @description Carousel
 */
import React from "react";
import SlickCarousel, { Settings } from "react-slick";
import clsx from "clsx";
import { $prefixCls } from "../GlobalContext/constant";
import Button from "@para-ui/core/Button";
import RightCircleF from "@para-ui/icons/RightCircleF";
import LeftCircleF from "@para-ui/icons/LeftCircleF";

import "./index.scss";

//动画效果
export type CarouselEffect = "scrollx" | "fade";
//面板指示点位置
export type DotPosition = "top" | "bottom" | "left" | "right";

//Carousel props
export interface CarouselProps extends Omit<Settings, "dots" | "dotsClass"> {
    /** 动画效果函数 */
    effect?: CarouselEffect;
    /** style */
    style?: React.CSSProperties;
    /** 面板指示点位置 */
    dotPosition?: DotPosition;
    /** 内容节点 */
    children?: React.ReactNode;
    /** 是否显示面板指示点 */
    dots?: boolean | { className?: string };
}

export interface CarouselRef {
    /** 切换到指定面板，dontAnimate = true 时，不使用动画 */
    goTo: (slide: number, dontAnimate?: boolean) => void;
    /** 切换到下一面板 */
    next: () => void;
    /** 切换到上一面板 */
    prev: () => void;
    /** 播放动画 */
    play: () => void;
    /** 暂停动画 */
    pause: () => void;
}

//Carousel
export const Carousel = React.forwardRef<CarouselRef, CarouselProps>(
    (props, ref) => {
        const {
            dots = true,
            arrows = false,
            draggable = false,
            dotPosition = "bottom",
            className,
            ...restProps
        } = props;

        const slickRef = React.useRef<any>();
        //切换到指定面板
        const goTo = (slide: number, dontAnimate: boolean = false) => {
            slickRef.current.slickGoTo(slide, dontAnimate);
        };
        //ref 绑定实例方法
        React.useImperativeHandle(
            ref,
            () => ({
                goTo,
                prev: slickRef.current.slickPrev,
                next: slickRef.current.slickNext,
                play: slickRef.current.slickPlay,
                pause: slickRef.current.slickPause,
            }),
            [slickRef.current]
        );
        //节点数量
        const prevCount = React.useRef(React.Children.count(props.children));

        React.useEffect(() => {
            if (prevCount.current !== React.Children.count(props.children)) {
                goTo(props.initialSlide || 0, false);
                prevCount.current = React.Children.count(props.children);
            }
        }, [props.children]);

        const newProps = {
            ...restProps,
        };
        //动画效果
        if (newProps.effect === "fade") {
            newProps.fade = true;
        }

        const prefixCls = `${$prefixCls}-carousel`;
        const dotsClass = "slick-dots";
        newProps.vertical = dotPosition === "left" || dotPosition === "right";
        //启用dots
        const enableDots = !!dots;
        //dots cls
        const dsClass = clsx(
            dotsClass,
            `${dotsClass}-${dotPosition}`,
            typeof dots === "boolean" ? false : dots?.className
        );
        //组件cls
        const cls = clsx(prefixCls, className, {
            [`${prefixCls}-vertical`]: newProps.vertical,
        });

        return (
            <div className={cls}>
                <SlickCarousel
                    ref={slickRef}
                    {...newProps}
                    dots={enableDots}
                    dotsClass={dsClass}
                    arrows={arrows}
                    nextArrow={
                        <div className="btn-slick-next">
                            <RightCircleF />
                        </div>
                    }
                    prevArrow={
                        <div className="btn-slick-next">
                            <LeftCircleF />
                        </div>
                    }
                    draggable={draggable}
                />
            </div>
        );
    }
);

export default Carousel;

/**
 * @author Hanz
 * @date 2022/2/28 上午11:02
 * @description Carousel
 */
import React from 'react';
import SlickCarousel, {Settings} from "react-slick";
import clsx from "clsx";
import './index.scss';

export type CarouselEffect = 'scrollx' | 'fade';
export type DotPosition = 'top' | 'bottom' | 'left' | 'right';

//Carousel props
export interface CarouselProps extends Omit<Settings, 'dots' | 'dotsClass'> {
    effect?: CarouselEffect;
    style?: React.CSSProperties;
    prefixCls?: string;
    slickGoTo?: number;
    dotPosition?: DotPosition;
    children?: React.ReactNode;
    dots?: boolean | { className?: string; };
}

export interface CarouselRef {
    goTo: (slide: number, dontAnimate?: boolean) => void;
    next: () => void;
    prev: () => void;
    play: () => void;
    pause: () => void;
    // autoPlay: (playType?: 'update' | 'leave' | 'blur') => void;
    // innerSlider: any;
}

//Carousel
export const Carousel = React.forwardRef<CarouselRef, CarouselProps>(
    ({
         dots = true,
         arrows = false,
         draggable = false,
         dotPosition = 'bottom',
         ...props
     }, ref) => {
        const slickRef = React.useRef<any>();

        const goTo = (slide: number, dontAnimate: boolean = false) => {
            slickRef.current.slickGoTo(slide, dontAnimate);
        };

        React.useImperativeHandle(ref, () => ({
            goTo,
            // autoPlay: slickRef.current.innerSlider.autoPlay,
            // innerSlider: slickRef.current.innerSlider,
            prev: slickRef.current.slickPrev,
            next: slickRef.current.slickNext,
            play: slickRef.current.slickPlay,
            pause: slickRef.current.slickPause
        }), [slickRef.current]);

        const prevCount = React.useRef(React.Children.count(props.children));

        React.useEffect(() => {
            if (prevCount.current !== React.Children.count(props.children)) {
                goTo(props.initialSlide || 0, false);
                prevCount.current = React.Children.count(props.children);
            }
        }, [props.children]);

        const newProps = {
            ...props
        };

        if (newProps.effect === 'fade') {
            newProps.fade = true;
        }

        const prefixCls = 'paraui-carousel';
        const dotsClass = 'slick-dots';
        newProps.vertical = dotPosition === 'left' || dotPosition === 'right';

        const enableDots = !!dots;
        const dsClass = clsx(
            dotsClass,
            `${dotsClass}-${dotPosition}`,
            typeof dots === 'boolean' ? false : dots?.className
        );

        const className = clsx(prefixCls, {
            [`${prefixCls}-vertical`]: newProps.vertical
        });

        return (
            <div className={className}>
                <SlickCarousel
                    ref={slickRef}
                    {...newProps}
                    dots={enableDots}
                    dotsClass={dsClass}
                    arrows={arrows}
                    draggable={draggable}
                />
            </div>
        );
    }
);

export default Carousel;

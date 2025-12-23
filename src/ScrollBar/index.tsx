/**
 * @author linhd
 * @date 2024/12/13 11:15
 * @description 自定义滚动条
 */
import React, {FunctionComponent, useEffect, useRef} from 'react';
import clsx from 'clsx';
import {$prefixCls} from '../GlobalContext/constant';
import './index.scss';

interface Props {
    /** 样式class */
    className?: string;
    /** style */
    style?: React.CSSProperties;
    /** 模式 横 竖 */
    type?: 'horizontal' | 'vertical';
    /** 滚动总长 */
    scrollTotalLength?: number;
    /** 大小 */
    size?: 'small' | 'medium' | 'large';
    /** 颜色 */
    color?: 'deep' | 'light';
    /** 外部滚动距离 */
    scrollLength?: number;
    /** 滚动事件 */
    onScroll?: (val: number) => void;
}

interface TypeMapProps {
    /* 宽 高 */
    length: string;
    /* 移动方向 */
    movePage: string;
    /* 设置位置 */
    pos: string;
    /* 设置开始位置 */
    startPos: string;
}

interface ConstDataProps {
    typeMap: {
        vertical: TypeMapProps
        horizontal: TypeMapProps
    }
    /** 移动最大距离 */
    moveMaxLength: number
    /** 开始位置距离 */
    startLength: number
    /** 可视窗口长度 */
    visualWindowLength: number
    /* 总长 */
    scrollTotalLength: number
    /* 滑块长度 */
    sliderLength: number
    scrollLength: number
}

const ScrollBar: FunctionComponent<Props> = (props: Props) => {
    const {
        className,
        style,
        type = 'vertical',
        size = 'large',
        color = 'light',
        scrollTotalLength,
        scrollLength,
        onScroll
    } = props;
    const boxRef = useRef<HTMLDivElement>(null);
    const sliderRef = useRef<HTMLDivElement>(null);
    const constData = useRef<ConstDataProps>({
        typeMap: {
            vertical: {
                length: 'height',
                movePage: 'pageY',
                pos: 'top',
                startPos: 'offsetTop'
            },
            horizontal: {
                length: 'width',
                movePage: 'pageX',
                pos: 'left',
                startPos: 'offsetLeft'
            }
        },
        moveMaxLength: 0,
        startLength: 0,
        visualWindowLength: 0,
        scrollTotalLength: 0,
        sliderLength: 0,
        scrollLength: 0
    });
    constData.current.scrollTotalLength = scrollTotalLength!;
    constData.current.scrollLength = scrollLength!;

    useEffect(() => {
        intl();
        window.addEventListener('resize', resize);
        return () => {
            window.removeEventListener("resize", resize);
        }
    }, [])

    useEffect(() => {
        handleSliderLength();
        handleTop();
    }, [scrollLength, scrollTotalLength])

    const resize = () => {
        handleSliderLength();
        handleTop();
    }

    // 计算滑块的 宽 高
    const handleSliderLength = () => {
        const boxRefEle = boxRef.current;
        const sliderRefEle = sliderRef.current;
        if (!scrollTotalLength || !boxRefEle || !sliderRefEle) return;
        const boxRefEleRect: any = boxRefEle.getBoundingClientRect();
        const lengthName: any = constData.current.typeMap[type].length;
        const visualWindowLengthCom = boxRefEleRect[lengthName] as number;
        // 内容总长度 = 可滚动距离 + 可视窗口长度
        const contentTotalLength = scrollTotalLength + visualWindowLengthCom;
        // 滑块长度 = 可视窗口长度 / 内容总长度 * 可视窗口长度
        let sliderLength = visualWindowLengthCom / contentTotalLength * visualWindowLengthCom;
        if (sliderLength < 16) sliderLength = 16;
        sliderRefEle.style[lengthName] = sliderLength / visualWindowLengthCom * 100 + '%';
        constData.current.moveMaxLength = visualWindowLengthCom - sliderLength;
        constData.current.visualWindowLength = visualWindowLengthCom;
        constData.current.sliderLength = sliderLength;
    }

    // 初始化
    const intl = () => {
        const boxRefEle = boxRef.current;
        const sliderRefEle = sliderRef.current;
        if (!boxRefEle || !sliderRefEle) return;
        const pos: any = constData.current.typeMap[type].pos;
        const startPos: any = constData.current.typeMap[type].startPos;
        const movePage = constData.current.typeMap[type].movePage;

        // 移动
        const moveFunc = (event: any, e: any) => {
            let moveLength = event[movePage] - e[movePage]; // 鼠标移动的距离
            moveLength = constData.current.startLength + moveLength;
            if (moveLength < 0) moveLength = 0;
            if (moveLength > constData.current.moveMaxLength) moveLength = constData.current.moveMaxLength;
            sliderRefEle.style[pos] = moveLength / constData.current.visualWindowLength * 100 + '%';
            onScroll && onScroll(moveLength / constData.current.moveMaxLength * constData.current.scrollTotalLength);
        }

        // 抬起
        const endFunc = () => {
            boxRefEle.classList.remove(`${$prefixCls}-scroll-bar-move`);
        }

        boxRefEle.onmousedown = (e: MouseEvent) => {
            boxRefEle.classList.add(`${$prefixCls}-scroll-bar-move`);
            constData.current.startLength = sliderRefEle[startPos as ('offsetTop' | 'offsetLeft')];
            document.onmousemove = (event: MouseEvent) => {
                moveFunc(event, e)
            }
            document.onmouseup = () => {
                document.onmousemove = null;
                document.onmouseup = null;
                endFunc();
            }
        }

        boxRefEle.ontouchstart = (touchE: TouchEvent) => {
            touchE.preventDefault();
            const e = touchE.touches[0];
            constData.current.startLength = sliderRefEle[startPos as ('offsetTop' | 'offsetLeft')];
            document.ontouchmove = (touchEvent: TouchEvent) => {
                touchEvent.preventDefault();
                const event = touchEvent.touches[0];
                moveFunc(event, e);
                return false;
            }
            // 鼠标抬起
            document.ontouchend = () => {
                document.ontouchmove = null;
                document.ontouchend = null;
                endFunc();
            }
            return false;
        }
    }

    // 处理鼠标滚轮滚动top定位
    const handleTop = () => {
        const sliderRefEle = sliderRef.current;
        if (!sliderRefEle) return;
        const pos: any = constData.current.typeMap[type].pos;
        // 当前组件滚动总长与总长比
        const a: number = constData.current.moveMaxLength / constData.current.visualWindowLength;
        // 真实滚动总长与总长比
        let b: number = Number(constData.current.scrollLength) / constData.current.scrollTotalLength;
        sliderRefEle.style[pos] = a * b * 100 + '%';
    }

    return (
        <div
            className={clsx(`${$prefixCls}-scroll-bar ${$prefixCls}-scroll-bar-${type} ${$prefixCls}-scroll-bar-${size} ${$prefixCls}-scroll-bar-${color}`, className)}
            style={style}
            ref={boxRef}
        >
            <div
                ref={sliderRef}
                className={'slider'}
            ></div>
        </div>
    )
}

export default ScrollBar;

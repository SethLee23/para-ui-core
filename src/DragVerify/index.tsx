/**
 * @author linhd
 * @date 2023/2/14 10:24
 * @description 滑块验证
 */
import React, {FunctionComponent, Touch, useEffect, useRef, useState} from 'react';
import clsx from 'clsx';
import DoubleRight from '@para-ui/icons/DoubleRight';
import Close from '@para-ui/icons/Close';
import Check from '@para-ui/icons/Check';
import Refresh from '@para-ui/icons/Refresh';
import {$prefixCls} from '../GlobalContext/constant';
import useFormatMessage from '../GlobalContext/useFormatMessage';
import localeJson from './lang';
import Loading from '../Loading';
import './index.scss';

export interface DragVerifyImgProps {
    /** 背景图 */
    sourceImage?: string;
    /** 移动图 */
    newImage?: string;
    /** Y轴位置 */
    y?: number;

    [name: string]: any;
}

export interface DragVerifyProps {
    /** 类名 */
    className?: string;
    /** 样式 */
    style?: React.CSSProperties;
    /* 图片宽 */
    width?: number | string;
    /** 图片高 */
    height?: number | string;
    /** 刷新 */
    refresh?: any;
    /** 获取图片接口 */
    getImgInfo: () => Promise<DragVerifyImgProps> | DragVerifyImgProps;
    /** 提交校验接口 xPos: x轴坐标，imgInfo：图片信息
     *  true 通过
     *  false 不通过
     * */
    verify: (xPos: number, imgInfo: DragVerifyImgProps) => Promise<boolean> | boolean;
}

interface ConstDataProps {
    /** 是否处于操作中 */
    padding?: boolean;
    /** 图标缩放比 */
    imgScale?: number;
    /** 图片信息 */
    imgInfo?: DragVerifyImgProps;
    /** 获取图片接口 */
    getImgInfo: () => Promise<DragVerifyImgProps> | DragVerifyImgProps;
    /** 提交校验接口 xPos: x轴坐标，imgInfo：图片信息
     *  true 通过
     *  false 不通过
     * */
    verify: (xPos: number, imgInfo: DragVerifyImgProps) => Promise<boolean> | boolean;
    /** 移动图片元素 */
    imgMove?: HTMLDivElement;
    /** 定时器 */
    timerSuccess?: any;
    timerError?: any;
}

export const DragVerify: FunctionComponent<DragVerifyProps> = (props: DragVerifyProps) => {
    const {className, style, refresh, getImgInfo, verify, width, height} = props;
    const intl = useFormatMessage('DragVerify', localeJson);
    const [refreshCom, setRefreshCom] = useState<number>();
    const [loading, setLoading] = useState<boolean>(false);
    const refDom = useRef<HTMLDivElement>(null);
    const constData = useRef<ConstDataProps>({getImgInfo, verify});
    const prefixCls = `${$prefixCls}-drag-verify`;
    constData.current.getImgInfo = getImgInfo;
    constData.current.verify = verify;

    useEffect(() => {
        reset();
        getImgInfoReq();
        return () => {
            clearTimeout(constData.current.timerError);
            clearTimeout(constData.current.timerSuccess);
        };
    }, [refresh, refreshCom]);

    /** 获取图片信息 */
    const getImgInfoReq = async () => {
        constData.current.padding = true;
        setLoading(true);
        const result: DragVerifyImgProps = await constData.current.getImgInfo();
        constData.current.imgInfo = result;
        initImg();
    };

    /** 校验滑块 */
    const sliderPosiCheck = async (x: number, callback: Function) => {
        const result: boolean = await constData.current.verify(x, constData.current.verify);
        callback(result);
    };

    /** 初始化图片 */
    const initImg = () => {
        if (!refDom.current) return;
        // 背景图
        const imgBg = document.createElement('img');
        imgBg.setAttribute('src', constData.current.imgInfo?.sourceImage!);
        imgBg.style.display = 'none';
        // 滑动的图片
        const imgMove = document.createElement('img');
        constData.current.imgMove = imgMove;
        imgMove.className = 'slider-img-move';
        imgMove.style.display = 'none';
        const sliderImgEle: HTMLDivElement | null = refDom.current.querySelector('.slider-img');
        const refreshEle: HTMLDivElement | null = refDom.current.querySelector('.refresh');
        if (!sliderImgEle || !refreshEle) return;
        refreshEle.style.display = 'none';
        sliderImgEle.innerHTML = '';
        sliderImgEle.append(imgBg);
        imgBg.onload = () => {
            imgBg.style.display = 'inline-block'; // 必须先显示图片,要不然ie10获取不到图片
            imgMove.setAttribute('src', constData.current.imgInfo?.newImage!);
            const a = imgBg.width;
            imgBg.className = 'slider-img-bg';
            imgBg.style.display = 'inline-block';
            if (!refDom.current) return;
            const sliderImgEle: HTMLDivElement | null = refDom.current.querySelector('.slider-img');
            //const sliderImgEleRect = sliderImgEle?.getBoundingClientRect();
            const b = sliderImgEle?.clientWidth!;
            constData.current.imgScale = a / b;
            sliderImgEle?.append(imgMove);
            imgMove.onload = () => {
                constData.current.padding = false;
                imgMove.style.display = 'inline-block'; // 必须先显示图片,要不然ie10获取不到图片
                refreshEle.style.display = 'inline-block';
                imgMove.width = imgMove.width / constData.current.imgScale!;
                imgMove.style.top = `${constData.current.imgInfo?.y! / constData.current.imgScale!}px`;
                setLoading(false);
            };
        };
        registerEvents(imgBg, imgMove);
    };

    /** 注册事件 */
    const registerEvents = (imgBg: HTMLImageElement, imgMove: HTMLImageElement) => {
        const sliderBox: HTMLDivElement | null = refDom.current;
        if (!sliderBox) return;
        const moveDom: HTMLDivElement = sliderBox.querySelector('.slider-move-box')!; // 滑块
        const moveProgress: HTMLDivElement = sliderBox.querySelector('.slider-move-mask')!; // 滑动距离元素
        const moveSliderEle: HTMLDivElement = sliderBox.querySelector('.slider-move')!; // 进度条的宽
        const sliderText: HTMLDivElement = sliderBox.querySelector('.slider-move-text')!; // 互动轨道显示的文字
        const moveSliderRect = moveSliderEle.getBoundingClientRect();
        const moveDomRect = moveDom.getBoundingClientRect();
        const moveDomWidth = moveDomRect.width; // 移动箭头的框
        const moveSliderWidth = moveSliderRect.width; // 进度条的宽

        // 移动
        const moveFunc = (event: any, e: any) => {
            let moveW = event.pageX - e.pageX; // 鼠标移动的距离
            if (moveW < 0) moveW = 0;
            if (moveW + moveDomWidth > imgBg.width) moveW = imgBg.width - moveDomWidth;
            moveDom.style.left = `${moveW - 1}px`;
            // 加一防止滑块与进度条之间有间隙
            moveProgress.style.width = `${moveW < 2 ? 2 : moveW}px`;
            // 进度条走过的比例
            const ratio = moveW / (moveSliderWidth - moveDomWidth);
            const imgMoveWidth = (imgBg.width - imgMove.width) * ratio;
            imgMove.style.left = `${imgMoveWidth}px`;
            sliderText.innerHTML = '';
        }
        // 抬起
        const endFunc = () => {
            sliderBox.classList.remove(`${prefixCls}-move`);
            constData.current.padding = true;
            const X = parseFloat(imgMove.style.left);
            const handX = X * constData.current.imgScale!;
            sliderPosiCheck(handX, (result: boolean) => {
                if (!result) {
                    // 错误
                    sliderBox.classList.add(`${prefixCls}-error`);
                    constData.current.timerError = setTimeout(() => {
                        constData.current.padding = false;
                        reset();
                        sliderText.innerHTML = intl({id: 'tryAgain'}); // 再试一次
                        getImgInfoReq();
                    }, 1000);
                    return;
                }
                sliderBox.classList.add(`${prefixCls}-success`);
                /*constData.current.timerSuccess = setTimeout(() => {
                    //constData.current.padding = false;
                    //sliderBox.classList.remove(prefixCls + '-success');
                }, 1000);*/
            });
        }

        moveDom.onmousedown = (e: MouseEvent) => {
            if (constData.current.padding) return;
            sliderBox.classList.add(`${prefixCls}-move`);
            document.onmousemove = (event: MouseEvent) => {
                moveFunc(event, e)
            };
            // 鼠标抬起
            document.onmouseup = () => {
                document.onmousemove = null;
                document.onmouseup = null;
                endFunc();
            };
        };

        moveDom.ontouchstart = (touchE: TouchEvent) => {
            touchE.preventDefault();
            if (constData.current.padding) return false;
            const e = touchE.touches[0];
            sliderBox.classList.add(`${prefixCls}-move`);
            // 鼠标移动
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
    };

    /** 复位 */
    const reset = () => {
        const sliderBox: HTMLDivElement | null = refDom.current;
        if (!sliderBox) return;
        sliderBox.classList.remove(`${prefixCls}-success`);
        sliderBox.classList.remove(`${prefixCls}-error`);
        const moveDom: HTMLDivElement = sliderBox.querySelector('.slider-move-box')!; // 滑块
        const moveProgress: HTMLDivElement = sliderBox.querySelector('.slider-move-mask')!; // 滑动距离元素
        const sliderText: HTMLDivElement = sliderBox.querySelector('.slider-move-text')!; // 互动轨道显示的文字
        sliderText.innerHTML = intl({id: 'swipe'}); // 再试一次
        moveDom.style.left = '-1px';
        moveProgress.style.width = '0px';
        if (constData.current.imgMove) constData.current.imgMove.style.left = '0px';
    };

    /* 刷新 */
    const clickRefresh = () => {
        setRefreshCom(Math.random());
    };

    /* 处理标签内容 */
    const handStyle = () => {
        const obj: React.CSSProperties = {};
        if (width) {
            let widthHand = width;
            if (typeof width === 'number') widthHand = `${width}px`;
            obj.width = widthHand;
        }
        if (height) {
            let heightHand = height;
            if (typeof height === 'number') heightHand = `${height}px`;
            obj.height = heightHand;
        }
        return obj;
    };

    const makeCls = () => {
        return clsx(prefixCls, className);
    };

    return (
        <div
            className={makeCls()}
            style={style}
            ref={refDom}
        >
            <Refresh
                onClick={clickRefresh}
                className={'refresh'}
            />
            {/* 滑块图片 */}
            <div
                className="slider-img"
                style={handStyle()}
            ></div>
            {/* 滑块 */}
            <div className="slider-move">
                <div className="slider-move-bg"></div>
                <div className="slider-move-mask">
                    <div className="slider-move-box" draggable={false}>
                        <DoubleRight className={'svg-right'} />
                        <Close className={'svg-close'} />
                        <Check className={'svg-check'} />
                    </div>
                </div>
                {/* 向右滑动填充拼图 / 再试一次 */}
                <span className="slider-move-text">{intl({id: 'swipe'})}</span>
            </div>
            {loading && <Loading />}
        </div>
    );
};

export default DragVerify;

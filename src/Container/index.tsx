import React from 'react';
import { $prefixCls } from '../GlobalContext/constant';

import './index.scss';

interface Props {
    /**
     * 容器自定义className
     */
    className?: string;
    /**
     * 布局类型
     ltrb                                        tlrb
     ┌───────┬──────────────────────────────┐    ┌───────────────────────────────────┐
     │       │             top              │    │               top                 │
     │       ├──────────────────────────────┤    ├──────┬────────────────────────────┤
     │       │                              │    │      │                            │
     │       │                              │    │      │                            │
     │       │                              │    │      │                            │
     │       │                              │    │      │                            │
     │ left  │            right             │    │ left │        right               │
     │       │                              │    │      │                            │
     │       │                              │    │      │                            │
     │       │                              │    │      │                            │
     │       │                              │    │      │                            │
     │       ├──────────────────────────────┤    ├──────┴────────────────────────────┤
     │       │           bottom             │    │              bottom               │
     └───────┴──────────────────────────────┘    └───────────────────────────────────┘
     ltr                                         trb
     ┌──────────────────────────────────────┐    ┌───────────────────────────────────┐
     │                    top               │    │               top                 │
     ├───────┬──────────────────────────────┤    ├───────────────────────────────────┤
     │       │                              │    │                                   │
     │       │                              │    │                                   │
     │       │                              │    │                                   │
     │       │                              │    │                                   │
     │ left  │           right              │    │               right               │
     │       │                              │    │                                   │
     │       │                              │    │                                   │
     │       │                              │    │                                   │
     │       │                              │    ├───────────────────────────────────┤
     │       │                              │    │              bottom               │
     └───────┴──────────────────────────────┘    └───────────────────────────────────┘
     */
    type?: 'tlrb' | 'ltrb' | 'trb' | 'tlr';
    /**
     * 顶部容器
     */
    top?: JSX.Element;
    /**
     * 顶部容器样式
     */
    topStyle?: React.CSSProperties;
    /**
     * 左侧容器
     */
    left?: JSX.Element;
    /**
     * 左侧容器样式
     */
    leftStyle?: React.CSSProperties;
    /**
     * 右侧容器
     */
    right?: JSX.Element;
    /**
     * 右侧容器样式
     */
    rightStyle?: React.CSSProperties;
    /**
     * 底部容器
     */
    bottom?: JSX.Element;
    /**
     * 底部容器样式
     */
    bottomStyle?: React.CSSProperties;
}

// 通用布局容器
export const Container = (props: Props = {}) => {
    const {
        className = '',
        top,
        topStyle = {},
        left,
        leftStyle = {},
        right,
        rightStyle = {},
        bottom,
        bottomStyle = {},
        type = 'tlr'
    } = props;
    let topSty, leftSty, rightSty, bottomSty, bodySty;

    const position = React.useMemo(() => {
        switch (type) {
            case 'tlr': // 上 左右
                topSty = {
                    height: top ? '50px' : '0',
                    width: '100%',
                    ...topStyle
                };
                leftSty = {
                    height: '100%',
                    width: 'auto',
                    ...leftStyle
                };
                bottomSty = {
                    height: bottom ? '20px' : '0',
                    width: '100%',
                    ...bottomStyle
                };
                rightSty = {
                    height: `calc(100% - ${bottomSty.height})`,
                    width: 'auto',
                    ...rightStyle
                };
                bodySty = {
                    width: '100%',
                    height: `calc(100% - ${topSty.height})`
                };

                return (
                    <div className={`${$prefixCls}-container ${$prefixCls}-tlr ${className}`}>
                        <div
                            className={'container-top'}
                            style={topSty}
                        >
                            {top}
                        </div>
                        <div
                            className={'container-body'}
                            style={bodySty}
                        >
                            <div
                                className={'container-left'}
                                style={leftSty}
                            >
                                {left}
                            </div>
                            <div
                                className={'container-body-right'}
                                style={{ width: 'auto', height: '100%' }}
                            >
                                <div
                                    className={'container-right'}
                                    style={rightSty}
                                >
                                    {right}
                                </div>
                            </div>
                        </div>
                    </div>
                );
            case 'tlrb': // 上 左右 下
                topSty = {
                    height: top ? '50px' : '0',
                    width: '100%',
                    ...topStyle
                };
                leftSty = {
                    height: '100%',
                    width: 'auto',
                    ...leftStyle
                };
                rightSty = {
                    height: '100%',
                    width: 'auto',
                    ...rightStyle
                };
                bottomSty = {
                    height: bottom ? '20px' : '0px',
                    width: '100%',
                    ...bottomStyle
                };
                bodySty = {
                    width: '100%',
                    height: `calc(100% - ${topSty.height}  - ${bottomSty.height})`
                };

                return (
                    <div className={`${$prefixCls}-container ${$prefixCls}-tlrb ${className}`}>
                        <div
                            className={'container-top'}
                            style={topSty}
                        >
                            {top}
                        </div>
                        <div
                            className={'container-body'}
                            style={bodySty}
                        >
                            <div
                                className={'container-left'}
                                style={leftSty}
                            >
                                {left}
                            </div>
                            <div
                                className={'container-right'}
                                style={rightSty}
                            >
                                {right}
                            </div>
                        </div>
                        <div
                            className={'container-bottom'}
                            style={bottomSty}
                        >
                            {bottom}
                        </div>
                    </div>
                );
            case 'ltrb': // 左 上右下
                leftSty = {
                    height: '100%',
                    width: 'auto',
                    ...leftStyle
                };
                topSty = {
                    height: top ? '50px' : '0',
                    width: '100%',
                    ...topStyle
                };
                bottomSty = {
                    height: bottom ? '30px' : '0px',
                    width: '100%',
                    ...bottomStyle
                };
                rightSty = {
                    height: `calc(100% - ${topSty.height}px  - ${bottomSty.height})`,
                    width: '100%',
                    ...rightStyle
                };
                bodySty = {
                    width: 'auto',
                    height: `100%`
                };
                return (
                    <div className={`${$prefixCls}-container ${$prefixCls}-ltrb ${className}`}>
                        <div
                            className={'container-left'}
                            style={leftSty}
                        >
                            {left}
                        </div>

                        <div
                            className={'container-body'}
                            style={bodySty}
                        >
                            <div
                                className={'container-top'}
                                style={topSty}
                            >
                                {top}
                            </div>
                            <div
                                className={'container-right'}
                                style={rightSty}
                            >
                                {right}
                            </div>
                            <div
                                className={'container-bottom'}
                                style={bottomSty}
                            >
                                {bottom}
                            </div>
                        </div>
                    </div>
                );
            case 'trb': // 上 中 下
                topSty = {
                    height: top ? '50px' : '0',
                    width: '100%',
                    ...topStyle
                };
                bottomSty = {
                    height: bottom ? '30px' : '0px',
                    width: '100%',
                    ...bottomStyle
                };
                rightSty = {
                    height: `calc(100% - ${topSty.height}px  - ${bottomSty.height})`,
                    width: '100%',
                    ...rightStyle
                };
                return (
                    <div className={`${$prefixCls}-container ${$prefixCls}-trb ${className}`}>
                        <div
                            className={'container-top'}
                            style={topSty}
                        >
                            {top}
                        </div>
                        <div
                            className={'container-right'}
                            style={rightSty}
                        >
                            {right}
                        </div>
                        <div
                            className={'container-bottom'}
                            style={bottomSty}
                        >
                            {bottom}
                        </div>
                    </div>
                );
        }
        return <div>Error Position</div>;
    }, [type, className, top, topStyle, left, leftStyle, right, rightStyle, bottom, bottomStyle]);

    return position;
};
export default Container;

/**
 * @author linhd
 * @date 2022/5/23 2:19 PM
 * @description 折叠容器
 */
import React, {FunctionComponent, useRef, useEffect, useState} from 'react';
import {Transition} from 'react-transition-group';
import {getTransitionProps, getAutoHeightDuration} from './util';
import {$prefixCls} from '../GlobalContext/constant';
import './index.scss';

export interface CollapseBoxProps {
    /** className */
    className?: string;
    /** css样式 */
    style?: React.CSSProperties;
    /** 收起状态最小高度 */
    collapsedHeight?: string | number;
    /** 收起时是否不渲染子节点 */
    unmountOnExit?: boolean;
    /** 动画时间 */
    timeout?: 'auto' | number | { appear?: number | undefined; enter?: number | undefined; exit?: number | undefined };
    children?: any;

    [name: string]: any;
}


const CollapseBox: FunctionComponent<CollapseBoxProps> = (props: CollapseBoxProps) => {
    const {
        className,
        style,
        in: open,
        collapsedHeight: collapsedHeightProp = '0px',
        timeout = 'auto',
        unmountOnExit,
        children
    } = props;
    // timer
    const timer: any = useRef(null);
    // 动画节点
    const nodeRef: any = useRef(null);
    // 内置容器
    const wrapperRef: any = useRef(null);
    // 存储动画时间变量
    const autoTransitionDuration: any = useRef(null);
    // 下拉收起的高度
    const collapsedHeight =
        typeof collapsedHeightProp === 'number' ? `${collapsedHeightProp}px` : collapsedHeightProp;
    const [inProp, setInProp] = useState<boolean>(false);

    useEffect(() => {
        return () => {
            clearTimeout(timer.current);
        }
    }, [])

    useEffect(() => {
        setInProp(open)
    }, [open])

    // 处理节点
    const normalizedTransitionCallback = (callback: any) => (nodeOrAppearing: any) => {
        if (callback) {
            callback(nodeOrAppearing);
        }
    }

    // 下拉
    const handleEnter = normalizedTransitionCallback((node: any) => {
        node.style.height = collapsedHeight;
    });

    const handleEntering = normalizedTransitionCallback((node: any) => {
        const wrapperHeight = wrapperRef.current ? wrapperRef.current.clientHeight : 0;

        const {duration: transitionDuration} = getTransitionProps(
            {style, timeout},
            {
                mode: 'enter',
            },
        );

        if (timeout === 'auto') {
            const duration2 = getAutoHeightDuration(wrapperHeight);
            node.style.transitionDuration = `${duration2}ms`;
            autoTransitionDuration.current = duration2;
        } else {
            node.style.transitionDuration =
                typeof transitionDuration === 'string' ? transitionDuration : `${transitionDuration}ms`;
        }
        node.style.height = `${wrapperHeight}px`;
    });

    const handleEntered = normalizedTransitionCallback((node: any) => {
        node.style.height = 'auto';
    });

    // 收起
    const handleExit = normalizedTransitionCallback((node: any) => {
        const wrapperHeight = wrapperRef.current ? wrapperRef.current.clientHeight : 0;
        node.style.height = `${wrapperHeight}px`;
    });

    const handleExiting = normalizedTransitionCallback((node: any) => {
        const wrapperHeight = wrapperRef.current ? wrapperRef.current.clientHeight : 0;

        const {duration: transitionDuration} = getTransitionProps(
            {style, timeout},
            {
                mode: 'exit',
            },
        );

        if (timeout === 'auto') {
            const duration2 = getAutoHeightDuration(wrapperHeight);
            node.style.transitionDuration = `${duration2}ms`;
            autoTransitionDuration.current = duration2;
        } else {
            node.style.transitionDuration =
                typeof transitionDuration === 'string' ? transitionDuration : `${transitionDuration}ms`;
        }
        node.style.height = collapsedHeight;
    });

    // 完成下拉/收起回调
    const addEndListener = (nodeOrNext: any, maybeNext: any) => {
        timer.current = setTimeout(maybeNext, autoTransitionDuration.current || 0);
    }

    // 处理className
    const handClass = (state: any) => {
        let str: string = $prefixCls + '-collapse-box';
        if (className) str += ' ' + className;
        if (state === 'entered') str += ` ${$prefixCls}-collapse-box-entered`;
        if (state === 'exited' && !inProp && collapsedHeight === '0px') str += ` ${$prefixCls}-collapse-box-hidden`;
        return str;
    }

    return (
        <Transition
            in={inProp}
            unmountOnExit={unmountOnExit}
            onEnter={handleEnter}
            onEntered={handleEntered}
            onEntering={handleEntering}
            onExit={handleExit}
            onExiting={handleExiting}
            //nodeRef={nodeRef}
            timeout={timeout === 'auto' ? undefined : timeout}
            addEndListener={addEndListener}
        >
            {(state: any, childProps: any) => (
                <div
                    className={handClass(state)}
                    style={{
                        minHeight: collapsedHeight,
                        ...style,
                    }}
                    ref={nodeRef}
                    {...childProps}
                >
                    <div className={'collapse-box-wrapper'} ref={wrapperRef}>
                        <div className={'collapse-box-wrapper-inner'}>{children}</div>
                    </div>
                </div>
            )}
        </Transition>
    )
}

export default CollapseBox;

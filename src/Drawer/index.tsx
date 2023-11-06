/**
 * @author Hanz
 * @date 2021/8/9 下午3:46
 * @description drawer
 */
import React, { useState, useRef, useEffect, FC } from 'react';
import clsx from 'clsx';
import RcDrawer from 'rc-drawer';
import type { DrawerProps as RcDrawerProps } from 'rc-drawer';
import type { CSSMotionProps } from 'rc-motion';
import { DrawerProps, IOffsetStyle } from './interface';
import Button from '../Button';
import useFormatMessage from '../GlobalContext/useFormatMessage';
import localeJson from './lang';
import { $prefixCls } from '../GlobalContext/constant';
import AutoTips from '../AutoTips';
import { isIE } from '@paraview/lib';
import { closest } from './util';
import './index.scss';

//drawer 抽屉
export const Drawer: FC<DrawerProps> = props => {
    const {
        className,
        resizable,
        onClose,
        destroyOnClose = false,
        style,
        title,
        extra,
        showExtra = true,
        footer,
        children,
        size = 'large',
        onOk,
        onCancel,
        afterVisibleChange,
        okButtonProps,
        cancelButtonProps,
        push = { distance: 100 },
        ...restProps
    } = props;

    const intl = useFormatMessage('Drawer', localeJson);
    const [, setRefresh] = useState<number>(0);
    const [offsetStyle, setOffsetStyle] = useState<IOffsetStyle>({});
    const [isResizing, setIsResizing] = useState(false);
    const destroyCloseRef = useRef<boolean>(false); //销毁标识
    const timerRef = useRef<NodeJS.Timeout | null>();
    const isHorizontal = ['left', 'right'].includes(props.placement ?? 'right');
    const startRef = useRef(0);
    const rootEleSize = useRef<number>(0);
    const initialContentEleSize = useRef<number>();
    const contentEleSize = useRef<number>(0);

    useEffect(() => {
        return () => {
            // 销毁时销毁timer
            if (!timerRef.current) return;
            clearTimeout(timerRef.current);
            timerRef.current = null;
            window.removeEventListener('mouseup', onHandlerMouseUp);
            window.removeEventListener('mousemove', onHandlerMouseMove);
            initialContentEleSize.current = undefined;
        };
    }, []);

    useEffect(() => {
        setOffsetStyle(getOffsetStyle);
        if (!props.open) {
            initialContentEleSize.current = undefined;
        }
    }, [props.open, props.placement, props.width, props.height, size]);

    //设置drawer width、height
    const getOffsetStyle = () => {
        if (!props.open) {
            return {};
        }
        const sizeMap: Record<string, string> = {
            large: '1000px',
            medium: '630px',
            small: '400px'
        };
        const offsetStyle: IOffsetStyle = {};
        if (props.placement === 'left' || props.placement === 'right') {
            const defaultWidth = sizeMap[size];
            if (size !== 'auto') {
                offsetStyle.width = props.width === undefined ? defaultWidth : props.width;
            }
        } else {
            const defaultHeight = size === 'large' ? 736 : 378;
            if (size !== 'auto') {
                offsetStyle.height = props.height === undefined ? defaultHeight : props.height;
            }
        }
        return offsetStyle;
    };

    //关闭回调
    const handleClose = (e: React.MouseEvent | React.KeyboardEvent) => {
        onClose?.(e);
    };
    //确定回调
    const handleOk = () => {
        onOk?.();
    };
    //取消回调
    const handleCancel = () => {
        onCancel?.();
    };

    const onHandlerMouseDown = (e: React.MouseEvent) => {
        setIsResizing(true);
        startRef.current = isHorizontal ? e.clientX : e.clientY;
        const rootEle: HTMLDivElement = closest(e.target, `.${$prefixCls}-drawer-open`) ?? document.body;
        const contentCls = `.${$prefixCls}-drawer-content-wrapper`;
        const contentEle: HTMLDivElement = closest(e.target, contentCls) ?? rootEle.querySelector(contentCls);
        rootEleSize.current = isHorizontal ? rootEle.offsetWidth : rootEle.offsetHeight;
        contentEleSize.current = isHorizontal ? contentEle.offsetWidth : contentEle.offsetHeight;
        initialContentEleSize.current = initialContentEleSize.current ?? contentEleSize.current;
        document.addEventListener('mousemove', onHandlerMouseMove);
        document.addEventListener('mouseup', onHandlerMouseUp);
    };

    const onHandlerMouseUp = () => {
        setIsResizing(false);
        document.removeEventListener('mousemove', onHandlerMouseMove);
        document.removeEventListener('mouseup', onHandlerMouseUp);
    };

    const onHandlerMouseMove = (e: MouseEvent) => {
        const resizeMinimum = initialContentEleSize.current ?? 400;
        switch (props.placement) {
            case 'left': {
                const newWidth = contentEleSize.current + (e.clientX - startRef.current);
                if (newWidth + 100 >= rootEleSize.current || newWidth < resizeMinimum) return;
                setOffsetStyle({ width: newWidth });
                break;
            }
            case 'right': {
                const newWidth = contentEleSize.current - (e.clientX - startRef.current);
                if (newWidth + 100 >= rootEleSize.current || newWidth < resizeMinimum) return;
                setOffsetStyle({ width: newWidth });
                break;
            }
            case 'top': {
                const newHeight = contentEleSize.current + (e.clientY - startRef.current);
                if (newHeight + 100 >= rootEleSize.current || newHeight < resizeMinimum) return;
                setOffsetStyle({ height: newHeight });
                break;
            }
            case 'bottom': {
                const newHeight = contentEleSize.current - (e.clientY - startRef.current);
                if (newHeight + 100 >= rootEleSize.current || newHeight < resizeMinimum) return;
                setOffsetStyle({ height: newHeight });
                break;
            }
            default:
                break;
        }
    };

    const handleTitle = (title: string | React.ReactNode) => {
        if (typeof title === 'string') {
            return (
                <div className={'drawer-header-title drawer-header-title-ellipsis'}>
                    <AutoTips>{title}</AutoTips>
                </div>
            );
        }
        return <div className={'drawer-header-title'}>{title}</div>;
    };

    //标题节点
    const titleNode = (
        <div className={'drawer-body-header'}>
            <>{handleTitle(title)}</>
            {showExtra && (
                <>
                    <div className={'drawer-header-extra'}>
                        {extra || (
                            <>
                                <Button
                                    variant="outlined"
                                    size="medium"
                                    onClick={handleCancel}
                                    {...cancelButtonProps}
                                >
                                    {cancelButtonProps?.children || intl({ id: 'cancel' })}
                                </Button>
                                <Button
                                    variant="contained"
                                    size="medium"
                                    onClick={handleOk}
                                    {...okButtonProps}
                                >
                                    {okButtonProps?.children || intl({ id: 'ok' })}
                                </Button>
                            </>
                        )}
                    </div>
                </>
            )}
        </div>
    );

    //渲染内容
    const renderContent = () => {
        if (!title && !footer) return children;
        return (
            <div className={'drawer-content-body'}>
                {title && titleNode}
                <div className={'drawer-body-content'}>{children}</div>
                {footer && <div className={'drawer-body-footer'}>{footer}</div>}
            </div>
        );
    };
    if (destroyCloseRef.current) {
        destroyCloseRef.current = false;
        return null;
    }
    const maskMotion: CSSMotionProps = {
        motionName: `${$prefixCls}-drawer-mask-motion`,
        motionAppear: true,
        motionEnter: true,
        motionLeave: true,
        motionDeadline: isIE() ? 0 : 100
    };
    const panelMotion: RcDrawerProps['motion'] = motionPlacement => ({
        motionName: `${$prefixCls}-drawer-panel-motion-${motionPlacement}`,
        motionAppear: true,
        motionEnter: true,
        motionLeave: true,
        motionDeadline: isIE() ? 0 : 100
    });

    return (
        <RcDrawer
            {...restProps}
            {...offsetStyle}
            style={style}
            maskMotion={maskMotion}
            motion={panelMotion}
            push={push}
            prefixCls={`${$prefixCls}-drawer`}
            rootClassName={clsx(className, isResizing && `${$prefixCls}-drawer-resizing`)}
            onClose={handleClose}
            afterOpenChange={(open: boolean) => {
                if (open) {
                    destroyCloseRef.current = false;
                } else if (destroyOnClose) {
                    destroyCloseRef.current = true;
                    timerRef.current = setTimeout(() => {
                        setRefresh(Math.random());
                    }, 300);
                }
                afterVisibleChange?.(open);
            }}
        >
            {resizable && (
                <div
                    className="drawer-handle"
                    onMouseDown={onHandlerMouseDown}
                >
                    <div className="drawer-handle-icon"></div>
                </div>
            )}
            {renderContent()}
        </RcDrawer>
    );
};

Drawer.defaultProps = {
    level: null,
    handler: false,
    showMask: true,
    placement: 'right'
};
export type { DrawerProps };
export default Drawer;

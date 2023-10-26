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
        resizeMinimum = 400,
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
    const drawerRootEle = useRef<HTMLElement>(document.body);

    useEffect(() => {
        return () => {
            // 销毁时销毁timer
            if (!timerRef.current) return;
            clearTimeout(timerRef.current);
            timerRef.current = null;
            window.removeEventListener('mouseup', onHandlerMouseUp);
            window.removeEventListener('mousemove', onHandlerMouseMove);
        };
    }, []);

    useEffect(() => {
        setOffsetStyle(getOffsetStyle);
    }, [props.open, props.placement, props.width, props.height, size]);

    //设置drawer width、height
    const getOffsetStyle = () => {
        if (!props.open) {
            return {};
        }
        const sizeMap: Record<string, number> = {
            large: 1000,
            medium: 630,
            small: 400
        };
        const offsetStyle: IOffsetStyle = {};
        if (props.placement === 'left' || props.placement === 'right') {
            const defaultWidth = sizeMap[size];
            if (size !== 'auto') {
                if (props.width) {
                    offsetStyle.width = typeof props.width === 'string' ? parseInt(props.width) : props.width;
                } else {
                    offsetStyle.width = defaultWidth;
                }
            }
        } else {
            const defaultHeight = size === 'large' ? 736 : 378;
            if (size !== 'auto') {
                if (props.height !== undefined) {
                    offsetStyle.height = typeof props.height === 'string' ? parseInt(props.height) : props.height;
                } else {
                    offsetStyle.height = defaultHeight;
                }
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
        drawerRootEle.current = closest(e.target, `.${$prefixCls}-drawer-open`) ?? document.body;
        startRef.current = isHorizontal ? e.clientX : e.clientY;
        document.addEventListener('mousemove', onHandlerMouseMove);
        document.addEventListener('mouseup', onHandlerMouseUp);
    };

    const onHandlerMouseUp = () => {
        setIsResizing(false);
        document.removeEventListener('mousemove', onHandlerMouseMove);
        document.removeEventListener('mouseup', onHandlerMouseUp);
    };

    const onHandlerMouseMove = (e: any) => {
        const maximum = isHorizontal ? drawerRootEle.current.offsetWidth : drawerRootEle.current.offsetHeight;
        switch (props.placement) {
            case 'left': {
                const newWidth = Number(offsetStyle.width) + (e.clientX - startRef.current);
                if (newWidth + 100 >= maximum || newWidth < resizeMinimum) return;
                setOffsetStyle({ width: newWidth });
                break;
            }
            case 'right': {
                const newWidth = Number(offsetStyle.width) - (e.clientX - startRef.current);
                if (newWidth + 100 >= maximum || newWidth < resizeMinimum) return;
                setOffsetStyle({ width: newWidth });
                break;
            }
            case 'top': {
                const newHeight = Number(offsetStyle.height) + (e.clientY - startRef.current);
                if (newHeight + 100 >= maximum || newHeight < resizeMinimum) return;
                setOffsetStyle({ height: newHeight });
                break;
            }
            case 'bottom': {
                const newHeight = Number(offsetStyle.height) - (e.clientY - startRef.current);
                if (newHeight + 100 >= maximum || newHeight < resizeMinimum) return;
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

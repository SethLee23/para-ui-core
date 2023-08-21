/**
 * @author Hanz
 * @date 2021/8/9 下午3:46
 * @description drawer
 */
import React, {FunctionComponent} from 'react';
import RcDrawer from 'rc-drawer';
import type {DrawerProps as RcDrawerProps} from 'rc-drawer';
import type {CSSMotionProps} from 'rc-motion';
import {DrawerProps} from './interface';
import Button from "../Button";
import useFormatMessage from '../GlobalContext/useFormatMessage';
import localeJson from './lang';
import {$prefixCls} from "../GlobalContext/constant";
import AutoTips from "../AutoTips";
import {isIE} from "@paraview/lib";
import './index.scss';

//drawer 抽屉
export const Drawer: FunctionComponent<DrawerProps> = (props: DrawerProps) => {
    const {
        className,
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
        push = {distance: 100},
        ...restProps
    } = props;

    const intl = useFormatMessage('Drawer', localeJson);
    const [, setRefresh] = React.useState<number>(0);
    const destroyCloseRef = React.useRef<boolean>(false); //销毁标识
    const timerRef = React.useRef<NodeJS.Timeout | null>()

    React.useEffect(() => {
        return () => {
            // 销毁时销毁timer
            if (!timerRef.current) return
            clearTimeout(timerRef.current)
            timerRef.current = null
        }
    }, [])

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
        const offsetStyle: any = {};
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

    const handleTitle = (title: string | React.ReactNode) => {
        if (typeof title === 'string') {
            return (
                <div className={'drawer-header-title drawer-header-title-ellipsis'}>
                    <AutoTips>{title}</AutoTips>
                </div>
            )
        }
        return <div className={'drawer-header-title'}>{title}</div>
    }

    //标题节点
    const titleNode = (
        <div className={'drawer-body-header'}>
            <>{handleTitle(title)}</>
            {
                showExtra && <>
                    <div className={'drawer-header-extra'}>
                        {
                            extra || <>
                                <Button variant="outlined"
                                        size="medium"
                                        onClick={handleCancel}
                                        {...cancelButtonProps}
                                >
                                    {cancelButtonProps?.children || intl({id: 'cancel'})}
                                </Button>
                                <Button variant="contained"
                                        size="medium"
                                        onClick={handleOk}
                                        {...okButtonProps}
                                >
                                    {okButtonProps?.children || intl({id: 'ok'})}
                                </Button>
                            </>
                        }
                    </div>
                </>
            }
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
        motionName: $prefixCls + '-drawer-mask-motion',
        motionAppear: true,
        motionEnter: true,
        motionLeave: true,
        motionDeadline: isIE() ? 0 : 100,
    };
    const panelMotion: RcDrawerProps['motion'] = (motionPlacement) => ({
        motionName: $prefixCls + `-drawer-panel-motion-${motionPlacement}`,
        motionAppear: true,
        motionEnter: true,
        motionLeave: true,
        motionDeadline: isIE() ? 0 : 100,
    });

    return (
        <RcDrawer
            {...restProps}
            {...getOffsetStyle()}
            style={style}
            maskMotion={maskMotion}
            motion={panelMotion}
            push={push}
            prefixCls={`${$prefixCls}-drawer`}
            rootClassName={props.className}
            onClose={handleClose}
            afterOpenChange={(open: boolean) => {
                if (open) {
                    destroyCloseRef.current = false;
                } else if (destroyOnClose) {
                    destroyCloseRef.current = true;
                    timerRef.current = setTimeout(() => {
                        setRefresh(Math.random());
                    }, 300)
                }
                afterVisibleChange?.(open);
            }}
        >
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
export type {DrawerProps};
export default Drawer;

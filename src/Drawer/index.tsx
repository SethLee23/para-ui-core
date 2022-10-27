/**
 * @author Hanz
 * @date 2021/8/9 下午3:46
 * @description drawer
 */
import React, {FunctionComponent} from 'react';
import RcDrawer from 'rc-drawer';
import {DrawerProps} from './interface';
import clsx from "clsx";
import Button from "../Button";
import useFormatMessage from '../GlobalContext/useFormatMessage';
import localeJson from './lang';
import {$prefixCls, $rcPrefixCls} from "../GlobalContext/constant";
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
        ...restProps
    } = props;

    const intl = useFormatMessage('Drawer', localeJson);
    const [, setRefresh] = React.useState<number>(0);
    const destroyCloseRef = React.useRef<boolean>(false); //销毁标识

    //设置drawer width、height
    const getOffsetStyle = () => {
        if (!props.open) {
            return {};
        }
        const sizeMap: Record<string, string> = {
            large: '1008px',
            medium: '608px',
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

    //标题节点
    const titleNode = (
        <div className={'drawer-body-header'}>
            <div className={'drawer-header-title'}>{title}</div>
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
                                    {intl({id: 'cancel'})}
                                </Button>
                                <Button variant="contained"
                                        size="medium"
                                        onClick={handleOk}
                                        {...okButtonProps}
                                >
                                    {intl({id: 'ok'})}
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

    return (
        <RcDrawer
            {...restProps}
            {...getOffsetStyle()}
            style={style}
            prefixCls={`${$rcPrefixCls}-drawer`}
            className={clsx(`${$prefixCls}-drawer`, props.className)}
            onClose={handleClose}
            afterVisibleChange={(open: boolean) => {
                if (open) {
                    destroyCloseRef.current = false;
                } else if (destroyOnClose) {
                    destroyCloseRef.current = true;
                    setRefresh(Math.random());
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

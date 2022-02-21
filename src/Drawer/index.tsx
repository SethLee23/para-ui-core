/**
 * @author Hanz
 * @date 2021/8/9 下午3:46
 * @description drawer
 */
import React, {FunctionComponent} from 'react';
import RcDrawer from 'rc-drawer';
import {DrawerProps} from './interface';
import clsx from "clsx";
import {UUID} from "@paraview/lib";
import './index.scss';

//drawer 抽屉
export const Drawer: FunctionComponent<DrawerProps> = (props: DrawerProps) => {
    const {className, onClose, destroyOnClose = false, style, ...restProps} = props;
    const [DKey, setDKey] = React.useState(UUID());

    //设置drawer width、height
    const getOffsetStyle = () => {
        if (!props.open) {
            return {};
        }
        const offsetStyle: any = {};
        if (props.placement === 'left' || props.placement === 'right') {
            const defaultWidth = props.size === 'large' ? 736 : 378;
            if (props.size !== 'auto') {
                offsetStyle.width = props.width === undefined ? defaultWidth : props.width;
            }
        } else {
            const defaultHeight = props.size === 'large' ? 736 : 378;
            if (props.size !== 'auto') {
                offsetStyle.height = props.height === undefined ? defaultHeight : props.height;
            }
        }
        return offsetStyle;
    };

    //关闭回调
    const handleClose = (e: React.MouseEvent | React.KeyboardEvent) => {
        onClose?.(e);
        if (destroyOnClose) {
            setTimeout(() => {
                setDKey(UUID());
            }, 500);
        }
    };

    return (
        <RcDrawer
            key={DKey}
            {...restProps}
            {...getOffsetStyle()}
            style={style}
            prefixCls={'paraui-drawer'}
            className={clsx('paraui-drawer', props.className)}
            onClose={handleClose}
        />
    );
};

Drawer.defaultProps = {
    level: null,
    handler: false,
    size: 'default',
    showMask: true,
    placement: 'right'
};
export type {DrawerProps};
export default Drawer;

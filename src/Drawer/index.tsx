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
    const {className, onClose, destroyOnClose = false, ...restProps} = props;
    const [DKey, setDKey] = React.useState(UUID());

    //关闭回调
    const handleClose = (e: React.MouseEvent | React.KeyboardEvent) => {
        onClose?.(e);
        if (destroyOnClose)
            setDKey(UUID());
    };

    return (
        <RcDrawer
            key={DKey}
            {...restProps}
            prefixCls={'paraui-drawer'}
            className={clsx('paraui-drawer', props.className)}
            onClose={handleClose}
        />
    );
};

Drawer.defaultProps = {
    level: null,
    handler: false
};
export type {DrawerProps};
export default Drawer;

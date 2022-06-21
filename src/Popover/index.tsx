/**
 * @author linhd
 * @date 2021/8/12 18:25
 * @description 弹出框
 */
import React, {FunctionComponent} from 'react';
import {
    Popover as MuiPopover,
    PopoverProps as MuiPopoverProps
} from '@material-ui/core';
import './index.scss';

export interface PopoverProps extends MuiPopoverProps {
    /** 样式class */
    className?: string;
}

export const Popover: FunctionComponent<PopoverProps> = (props: PopoverProps) => {
    const {
        className,
        children,
        classes,
        style,
        ...otherProps
    } = props;

    /**
     * 处理class
     * @return {string}
     */
    const handClass = (): string => {
        let str: string = 'paraui-popover';
        if (className) str += ' ' + className;
        return str;
    }

    return (
        <MuiPopover
            style={{zIndex: 1500, ...style}}
            className={handClass()}
            classes={{paper: classes ? `paraui-popover-paper ${classes}` : 'paraui-popover-paper'}}
            {...otherProps}
        >
            {children}
        </MuiPopover>
    );
}

export default Popover;

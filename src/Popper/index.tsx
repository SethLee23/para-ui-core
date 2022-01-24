/**
 * @author linhd
 * @date 2021/8/12 18:25
 * @description 弹出框
 */
import React, {FunctionComponent} from 'react';
import {
    Popper as MuiPopper,
    PopperProps as MuiPopperProps
} from '@material-ui/core';

export interface PopperProps extends MuiPopperProps {
    /** 样式class */
    className?: string;
}

export const Popper: FunctionComponent<PopperProps> = (props: PopperProps) => {
    const {
        className,
        children,
        ...otherProps
    } = props;

    /**
     * 处理class
     * @return {string}
     */
    const handClass = (): string => {
        let str: string = 'paraui-popper';
        if (className) str += ' ' + className;
        return str;
    }

    return (
        <MuiPopper
            className={handClass()}
            {...otherProps}
        >
            {children}
        </MuiPopper>
    );
}

export default Popper;

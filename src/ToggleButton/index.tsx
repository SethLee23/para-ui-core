/**
 * @author Hanz
 * @date 2021/11/23 上午9:44
 * @description toggleButton
 */
import React, { FunctionComponent, useLayoutEffect, useRef, useState } from "react";
import Button from "../Button";
import ToggleButtonGroup, { ToggleButtonGroupProps } from './ToggleButtonGroup';
import Tooltip from '../Tooltip';
import { UUID } from '@paraview/lib';
import clsx from "clsx";
import { $prefixCls, $rcPrefixCls } from '../GlobalContext/constant';
import AutoTips from "../AutoTips";

import './index.scss';

//切换按钮属性
export interface ToggleButtonProps {
    /**
     * 类名
     */
    className?: string;
    /**
     * 样式
     */
    style?: React.CSSProperties;
    /**
     * 子节点
     */
    children?: string;
    /**
     * 禁用
     */
    disabled?: boolean;
    /**
     * 是否选中
     */
    selected?: boolean;
    /**
     * value
     */
    value?: any;
    /**
     * width
     */
    width?: number | string;
    /**
     * 点击回调
     * @param event
     * @param value
     */
    onClick?: (event: React.MouseEvent, value: any) => void;

    [name: string]: any;
}

//切换按钮
export const ToggleButton: FunctionComponent<ToggleButtonProps> = (props) => {
    const {
        className,
        style,
        children,
        disabled = false,
        selected = false,
        value,
        autoToolTipOverflow = true,
        width = 120,
        onClick,
        ...restProps
    } = props;
    // const [hasTip, setHasTip] = useState<boolean>(false);
    const id = useRef<string>(UUID()).current;
    const prefixCls = `${$prefixCls}-toggle-button`;

    //className
    const makeCls = clsx(prefixCls, className, {
        [`${prefixCls}-selected`]: selected,
        [`${prefixCls}-disabled`]: disabled
    });

    //点击事件
    const handleClick = (evt: React.MouseEvent) => {
        if (onClick) onClick(evt, value);
    };

    // useLayoutEffect(() => {
    //     if (!autoToolTipOverflow) return;
    //     let btn: HTMLButtonElement | null = document.querySelector(`[data-id="${id}"]`);
    //     if (!btn) return;
    //     let span: any = document.createElement('span');
    //     span.textContent = children;
    //     document.body.appendChild(span);
    //     if (span.offsetWidth > (btn.offsetWidth - 16 * 2)) {
    //         setHasTip(true);
    //     }
    //     span?.remove();

    // }, []);

    //渲染
    // const renderToggleButton = () => {
    //     let btn = (
    //         <Button
    //             data-id={id}
    //             variant={'outlined'}
    //             size={'medium'}
    //             {...restProps}
    //             style={{ width, ...style }}
    //             className={makeCls}
    //             disabled={disabled}
    //             value={value}
    //             onClick={handleClick}>
    //             <span className={'toggle-button-text'}>
    //                 {children}
    //             </span>
    //         </Button>
    //     );
    //     if (hasTip) {
    //         return (
    //             <Tooltip title={children as string}>
    //                 <span className={`${prefixCls}-wrap`}>
    //                     {btn}
    //                 </span>
    //             </Tooltip>
    //         );
    //     }
    //     return btn;
    // };

    return (
        <Button
            data-id={id}
            variant={'outlined'}
            size={'medium'}
            {...restProps}
            style={{ width, ...style }}
            className={makeCls}
            disabled={disabled}
            value={value}
            onClick={handleClick}>
            <span className={'toggle-button-text'}>
                <AutoTips>{children}</AutoTips>
            </span>
        </Button>
    );
};

export type { ToggleButtonGroupProps };

export { ToggleButtonGroup };
export default ToggleButton;

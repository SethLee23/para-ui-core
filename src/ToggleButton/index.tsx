/**
 * @author Hanz
 * @date 2021/11/23 上午9:44
 * @description toggleButton
 */
import React, { FunctionComponent, useRef } from 'react';
import Button from '../Button';
import ToggleButtonGroup, { ToggleButtonGroupProps, ToggleButtonItemProps } from './ToggleButtonGroup';
import { UUID } from '@paraview/lib';
import clsx from 'clsx';
import { $prefixCls } from '../GlobalContext/constant';
import AutoTips from '../AutoTips';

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
    type?: 'text' | 'outlined' | 'icon';
    /**
     * 子节点
     */
    children?: React.ReactNode;
    /**
     * 禁用
     */
    disabled?: boolean;
    /**
     * 提示文字
     */
    toolTipTitle?: React.ReactNode;
    /**
     * 是否选中
     */
    selected?: boolean;
    /**
     * 是否单选
     */
    exclusive?: boolean;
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
export const ToggleButton: FunctionComponent<ToggleButtonProps> = props => {
    const {
        className,
        style,
        type = 'outlined',
        children,
        disabled = false,
        toolTipTitle,
        selected = false,
        exclusive = false,
        value,
        width,
        onClick,
        ...restProps
    } = props;
    // const [hasTip, setHasTip] = useState<boolean>(false);
    const id = useRef<string>(UUID()).current;
    const prefixCls = `${$prefixCls}-toggle-button`;

    //className
    const makeCls = clsx(prefixCls, className, `toggle-button-${type}`, {
        [`${prefixCls}-${exclusive ? 'radio' : 'check'}`]: type === 'outlined',
        [`${prefixCls}-selected`]: selected,
        [`${prefixCls}-disabled`]: disabled
    });

    const toggleButtonProps ={

    }

    //点击事件
    const handleClick = (evt: React.MouseEvent) => {
        if (onClick) onClick(evt, value);
    };

    if (type === 'icon') {
        return (
            <Button.IconButton
                data-id={id}
                {...restProps}
                variant='outlined'
                style={{ width, ...style }}
                className={makeCls}
                disabled={disabled}
                toolTipTitle={toolTipTitle}
                value={value}
                onClick={handleClick}
            >
                {children}
            </Button.IconButton>
        );
    }

    return (
        <Button
            data-id={id}
            {...restProps}
            variant={type === 'text' ? 'text' : 'outlined'}
            style={{ width, ...style }}
            className={makeCls}
            disabled={disabled}
            toolTipTitle={toolTipTitle}
            value={value}
            onClick={handleClick}
        >
            <span className={'toggle-button-text'}>
                <AutoTips>{children}</AutoTips>
            </span>
        </Button>
    );
};

export type { ToggleButtonGroupProps, ToggleButtonItemProps };

export { ToggleButtonGroup };
export default ToggleButton;

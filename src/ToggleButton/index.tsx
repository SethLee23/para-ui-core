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
    /**
     * 子节点
     */
    children?: string;
    /**
     * 禁用
     */
    disabled?: boolean;
    /**
     * 禁用时提示文字 disabled 为true有效
     */
    toolTipTitle?: NonNullable<React.ReactNode>;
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
        children,
        disabled = false,
        toolTipTitle,
        selected = false,
        exclusive = false,
        value,
        autoToolTipOverflow = true,
        width,
        onClick,
        ...restProps
    } = props;
    // const [hasTip, setHasTip] = useState<boolean>(false);
    const id = useRef<string>(UUID()).current;
    const prefixCls = `${$prefixCls}-toggle-button`;

    //className
    const makeCls = clsx(prefixCls, className, {
        [`${prefixCls}-${exclusive ? 'radio' : 'check'}`]: restProps?.variant !== 'text',
        [`${prefixCls}-selected`]: selected,
        [`${prefixCls}-disabled`]: disabled
    });

    //点击事件
    const handleClick = (evt: React.MouseEvent) => {
        if (onClick) onClick(evt, value);
    };

    return (
        <Button
            data-id={id}
            variant={'outlined'}
            {...restProps}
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
            {/* <div className="toggle-button-badge">
                <div></div>
                <Check />
            </div> */}
        </Button>
    );
};

export type { ToggleButtonGroupProps, ToggleButtonItemProps };

export { ToggleButtonGroup };
export default ToggleButton;

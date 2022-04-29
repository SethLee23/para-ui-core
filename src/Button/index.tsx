/**
 * @author Hanz
 * @date 2021/8/4 上午10:21
 * @description 按钮
 */
import React, {FunctionComponent, useEffect, useState} from 'react';
import {
    Button as MuiButton,
    ButtonProps as MuiButtonProps,
    IconButton as MuiIconButton,
    IconButtonProps as MuiIconButtonProps,
} from "@material-ui/core";
import clsx from "clsx";
import LoadingOutlined from '@para-ui/icons/LoadingF';
import Forbid from "@para-ui/icons/Forbid";
import Tooltip, {TooltipProps} from '../Tooltip';
import SplitButton from "./SplitButton";
import './index.scss';

//button props
export interface ButtonProps extends Omit<MuiButtonProps, 'variant'> {
    variant?: 'contained' | 'outlined' | 'text';
    /** 设置按钮载入状态 */
    loading?: boolean | { delay: number };
    /**
     * 禁用时提示文字 disabled 为true有效
     */
    toolTipTitle?: NonNullable<React.ReactNode>;
    /**
     * tooltip props
     */
    TooltipProps?: Omit<TooltipProps, 'title' | 'children'>;
    /**
     * 设置危险按钮
     */
    danger?: boolean;
}

//icon button props
export interface IconButtonProps extends Omit<MuiIconButtonProps, 'size'> {
    /** 按钮形状 */
    variant?: 'contained' | 'outlined' | 'text';
    size?: 'small' | 'medium' | 'large';
    /** tooltip title */
    toolTipTitle?: NonNullable<React.ReactNode>;
    /** 设置按钮载入状态 */
    loading?: boolean | { delay: number };
    /**
     * tooltip props
     */
    TooltipProps?: Omit<TooltipProps, 'title' | 'children'>;
    /**
     * 设置危险按钮
     */
    danger?: boolean;
}

//按钮
const InternalButton: FunctionComponent<ButtonProps> = (props: ButtonProps) => {
    const {
        variant = 'contained',
        size = 'large',
        className,
        disabled = false,
        children,
        startIcon,
        endIcon,
        loading = false,
        toolTipTitle = '',
        TooltipProps,
        danger = false,
        ...restProps
    } = props;
    const [hasLoading, setHasLoading] = useState<boolean>(false);

    //cls
    const makeCls = () => {
        return clsx('paraui-button',
            className,
            `paraui-button-${variant}`,
            `paraui-button-${size}`,
            hasLoading && 'paraui-button-loading',
            (danger && !disabled) && 'paraui-button-dangerous'
        );
    };
    //渲染按钮图标
    const renderBtnIcon = (pos: string) => {
        if (!hasLoading) {
            if (pos === 'start' && startIcon)
                return <span className={clsx('btn-icon', 'start-icon')}>{startIcon}</span>;
            if (pos === 'end' && endIcon)
                return <span className={clsx('btn-icon', 'end-icon')}>{endIcon}</span>;
            return null;
        }
        if (typeof loading === 'object') {
            let delay: number = loading.delay || 0;
            setTimeout(() => setHasLoading(false), delay);
        }
        if (pos === 'start')
            return <span className={'btn-icon loading-icon'}><LoadingOutlined/></span>;
        return null;
    };
    //tooltip title
    const generateTooltipTitle = () => {
        if (disabled && toolTipTitle) {
            let svgObj = {marginRight: '4px', fontSize: '11px', color: 'inherit'};
            return <span><Forbid style={svgObj}/>{toolTipTitle}</span>
        }
        return toolTipTitle;
    };

    //按钮
    const renderButton = (
        <MuiButton
            {...restProps}
            color={'default'}
            variant={'contained'}
            disabled={disabled}
            disableRipple
            disableElevation
            className={makeCls()}
            classes={{label: 'paraui-button-label'}}
            startIcon={renderBtnIcon('start')}
            endIcon={renderBtnIcon('end')}
        >
            {children}
        </MuiButton>
    );

    useEffect(() => {
        setHasLoading(!!loading);

    }, [loading]);

    return (
        (disabled && toolTipTitle) ?
            <Tooltip placement={'bottom-end'} {...TooltipProps} title={generateTooltipTitle()}>
                <span className={'paraui-button--disabled'}>{renderButton}</span>
            </Tooltip>
            : renderButton
    );
};

//icon button
const IconButton: FunctionComponent<IconButtonProps> = (props: IconButtonProps) => {
    const {
        variant = 'contained',
        size = 'large',
        toolTipTitle = '',
        children,
        className,
        disabled = false,
        loading = false,
        TooltipProps,
        danger = false,
        ...restProps
    } = props;
    const [hasLoading, setHasLoading] = useState<boolean>(false);

    //tooltip title
    const generateTooltipTitle = () => {
        if (disabled && toolTipTitle) {
            let svgObj = {marginRight: '4px', fontSize: '11px', color: 'inherit'};
            return <span><Forbid style={svgObj}/>{toolTipTitle}</span>
        }
        return toolTipTitle;
    };

    //渲染图标
    const renderIcon = () => {
        if (!hasLoading) return children;
        if (typeof loading === 'object') {
            let delay: number = loading.delay || 0;
            setTimeout(() => setHasLoading(false), delay);
        }
        return <span className={'loading-icon'}><LoadingOutlined/></span>;
    };

    //icon button
    const renderIconButton = (
        <MuiIconButton
            {...restProps}
            disabled={disabled}
            disableRipple
            className={clsx(
                'paraui-icon-button',
                className,
                `paraui-icon-button-${variant}`,
                `paraui-icon-button-${size}`,
                hasLoading && 'paraui-icon-button-loading',
                (danger && !disabled) && 'paraui-icon-button-dangerous'
            )}
        >
            {renderIcon()}
        </MuiIconButton>
    );

    useEffect(() => {
        setHasLoading(!!loading);
    }, [loading]);

    return (
        !!toolTipTitle ?
            <Tooltip
                key={+hasLoading}
                placement={'bottom-end'}
                {...TooltipProps}
                title={generateTooltipTitle()}>
                {disabled ? <span className={'paraui-button--disabled'}>{renderIconButton}</span> : renderIconButton}
            </Tooltip>
            : renderIconButton
    );
};

type mergedButtonType = typeof InternalButton & {
    IconButton: typeof IconButton;
    SplitButton: typeof SplitButton;
}
export const Button = InternalButton as mergedButtonType;
Button.IconButton = IconButton;
Button.SplitButton = SplitButton;

export default Button;

/**
 * @author Hanz
 * @date 2021/8/4 上午10:21
 * @description 按钮
 */
import React, { FunctionComponent, useEffect, useState } from 'react';
import clsx from 'clsx';
import LoadingOutlined from '@para-ui/icons/LoadingF';
import Forbid from '@para-ui/icons/Forbid';
import Tooltip, { TooltipProps } from '../Tooltip';
import SplitButton from './SplitButton';
import { $prefixCls } from '../GlobalContext/constant';
import './index.scss';

//button props
export interface ButtonProps extends React.ButtonHTMLAttributes<any> {
    variant?: 'contained' | 'outlined' | 'text';
    /** 设置按钮载入状态 */
    loading?: boolean | { delay: number };
    /**
     * 禁用时提示文字 disabled 为true有效
     */
    toolTipTitle?: React.ReactNode;
    /**
     * tooltip props
     */
    TooltipProps?: Omit<TooltipProps, 'title' | 'children'>;
    /**
     * 设置危险按钮
     */
    danger?: boolean;
    /** content */
    children?: React.ReactNode;
    /** 禁用 */
    disabled?: boolean;
    /** 大小 */
    size?: 'small' | 'medium' | 'large';
    /** 后置图标 */
    endIcon?: React.ReactNode;
    /** 前置图标 */
    startIcon?: React.ReactNode;
    /** 点击跳转的地址，指定此属性 button 的行为和 a 链接一致 */
    href?: string;
    /** target */
    target?: string;
    /** 禁用提示 */
    disabledTooltip?: TooltipProps;

    [name: string]: any;
}

//icon button props
export interface IconButtonProps extends React.ButtonHTMLAttributes<any> {
    /** 按钮形状 */
    variant?: 'contained' | 'outlined' | 'text' | 'activate';
    size?: 'small' | 'medium' | 'large';
    /** tooltip title */
    toolTipTitle?: React.ReactNode;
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
    /** 禁用 */
    disabled?: boolean;
    /** content */
    children?: React.ReactNode;
    /** 点击跳转的地址，指定此属性 button 的行为和 a 链接一致 */
    href?: string;
    /** target */
    target?: string;
    /** 禁用提示 */
    disabledTooltip?: TooltipProps;

    [name: string]: any;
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
        href,
        target,
        disabledTooltip,
        ...restProps
    } = props;

    const [hasLoading, setHasLoading] = useState<boolean>(false);
    const isLinkBtn: boolean = 'href' in props;

    //cls
    const makeCls = () => {
        return clsx(
            `${$prefixCls}-button`,
            className,
            `${$prefixCls}-button-${variant}`,
            `${$prefixCls}-button-${size}`,
            hasLoading && `${$prefixCls}-button-loading`,
            danger && !disabled && `${$prefixCls}-button-dangerous`,
            isLinkBtn && `${$prefixCls}-button-link`,
            isLinkBtn && disabled && `${$prefixCls}-button-link-disabled`
        );
    };

    //渲染按钮图标
    const renderBtnIcon = (pos: string) => {
        if (!hasLoading) {
            if (pos === 'start' && startIcon) return <span className={'button-icon'}>{startIcon}</span>;
            if (pos === 'end' && endIcon) return <span className={'button-icon button-icon-end'}>{endIcon}</span>;
            return null;
        }
        if (typeof loading === 'object') {
            const delay: number = loading.delay || 0;
            setTimeout(() => setHasLoading(false), delay);
        }
        if (pos === 'start')
            return (
                <span className={'button-icon button-icon-loading'}>
                    <LoadingOutlined />
                </span>
            );
        return null;
    };

    //按钮
    const renderButton = () => {
        if (isLinkBtn) {
            return (
                <a
                    {...restProps}
                    href={href}
                    target={target}
                    className={makeCls()}
                >
                    {renderBtnIcon('start')}
                    {children && <span className={'button-label'}>{children}</span>}
                    {renderBtnIcon('end')}
                </a>
            );
        }
        return (
            <button
                disabled={disabled}
                type="button"
                className={makeCls()}
                {...restProps}
            >
                {renderBtnIcon('start')}
                {children && <span className={'button-label'}>{children}</span>}
                {renderBtnIcon('end')}
            </button>
        );
    };

    useEffect(() => {
        setHasLoading(!!loading);
    }, [loading]);

    if (disabled && disabledTooltip) {
        return (
            <Tooltip
                disabled={true}
                {...disabledTooltip}
            >
                <span className={`${$prefixCls}-button--disabled`}>{renderButton()}</span>
            </Tooltip>
        );
    }

    if (!!toolTipTitle) {
        return (
            <Tooltip
                arrow={false}
                placement={'bottomLeft'}
                {...TooltipProps}
                disabled={disabled}
                title={toolTipTitle}
            >
                {disabled ? <span className={`${$prefixCls}-button--disabled`}>{renderButton()}</span> : renderButton()}
            </Tooltip>
        );
    }

    return renderButton();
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
        href,
        target,
        disabledTooltip,
        ...restProps
    } = props;

    const [hasLoading, setHasLoading] = useState<boolean>(false);
    const isLinkBtn: boolean = 'href' in props;

    //cls
    const makeCls = () => {
        return clsx(
            `${$prefixCls}-button ${$prefixCls}-icon-button`,
            className,
            `${$prefixCls}-icon-button-${variant}`,
            `${$prefixCls}-icon-button-${size}`,
            hasLoading && `${$prefixCls}-icon-button-loading`,
            danger && !disabled && `${$prefixCls}-icon-button-dangerous`,
            isLinkBtn && `${$prefixCls}-button-link`,
            isLinkBtn && disabled && `${$prefixCls}-button-link-disabled`
        );
    };

    //渲染图标
    const renderIcon = () => {
        if (!hasLoading) return children;
        if (typeof loading === 'object') {
            const delay: number = loading.delay || 0;
            setTimeout(() => setHasLoading(false), delay);
        }
        return (
            <span className={'button-loading-icon'}>
                <LoadingOutlined />
            </span>
        );
    };

    //icon button
    const renderIconButton = () => {
        if (isLinkBtn) {
            return (
                <a
                    {...restProps}
                    href={href}
                    target={target}
                    className={makeCls()}
                >
                    {renderIcon()}
                </a>
            );
        }
        return (
            <button
                {...restProps}
                disabled={disabled}
                type="button"
                className={makeCls()}
            >
                {renderIcon()}
            </button>
        );
    };

    useEffect(() => {
        setHasLoading(!!loading);
    }, [loading]);

    if (disabled && disabledTooltip) {
        return (
            <Tooltip
                disabled={true}
                {...disabledTooltip}
            >
                <span className={`${$prefixCls}-button--disabled`}>{renderIconButton()}</span>
            </Tooltip>
        );
    }

    if (!!toolTipTitle) {
        return (
            <Tooltip
                key={+hasLoading}
                arrow={false}
                placement={'bottomLeft'}
                {...TooltipProps}
                disabled={disabled}
                title={toolTipTitle}
            >
                {disabled ? (
                    <span className={`${$prefixCls}-button--disabled`}>{renderIconButton()}</span>
                ) : (
                    renderIconButton()
                )}
            </Tooltip>
        );
    }

    return renderIconButton();
};

type mergedButtonType = typeof InternalButton & {
    IconButton: typeof IconButton;
    SplitButton: typeof SplitButton;
};
export const Button = InternalButton as mergedButtonType;
Button.IconButton = IconButton;
Button.SplitButton = SplitButton;

export default Button;

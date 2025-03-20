/**
 * @author Hanz
 * @date 2021/8/4 上午10:22
 * @description 分体式按钮组
 */
import React, { useState, useRef } from 'react';
import DownIcon from '@para-ui/icons/Down';
import Button, { ButtonProps } from '../Button';
import Dropdown, { Placement } from '../Dropdown';
import clsx from 'clsx';
import useFormatMessage from '../GlobalContext/useFormatMessage';
import localeJson from './lang';
import { $prefixCls } from '../GlobalContext/constant';
import AutoTips, { AutoTipsProps } from '../AutoTips';
import Tooltip, { TooltipProps } from '../Tooltip';
import PopConfirm, { PopConfirmProps } from '../PopConfirm';

import './index.scss';

//选项属性
interface Option {
    /**
     * 按钮文字
     */
    label: string;
    /**
     * 按钮value
     */
    value?: any;
    /**
     * 禁用按钮
     */
    disabled?: boolean;
    /**
     * 禁用提示
     */
    disabledTooltip?: TooltipProps;
    /** 气泡确认框参数 */
    popConfirmProps?: PopConfirmProps;

    [name: string]: any;
}

//分组选项
type GroupOption = Array<Option>;

//分体式按钮属性
export interface SplitButtonProps {
    // 形态
    variant?: 'contained' | 'outlined' | 'text';
    /** 隐藏前置图标 */
    hideStartIcon?: boolean;
    /** 选项最大宽度 */
    optionMaxWidth?: string | number;
    /** 选项提示的方向 */
    optionTipsPlacement?: AutoTipsProps['placement'];
    /**
     * 分体式按钮文本
     */
    buttonText?: React.ReactNode;
    /** 按钮选项数组 */
    options?: Option[] | GroupOption[];
    /** cls */
    className?: string;
    /** style */
    style?: React.CSSProperties;
    /** popperClassName */
    popperClassName?: string;
    /** popperStyle */
    popperStyle?: React.CSSProperties;
    /** 禁用按钮组 */
    disabled?: boolean;
    /** 浮层位置 */
    placement?: Placement;
    /** button props */
    buttonProps?: ButtonProps;
    /** 前置图标 */
    startIcon?: React.ReactNode;
    /**
     * click callback
     * @param option
     * @param evt
     */
    onClick?: (option: Option, evt?: React.MouseEvent<HTMLElement>) => void;
    /**
     * 自定义选项渲染
     * @param option
     */
    optionRender?: (option: Option) => React.ReactNode;
    /** 图标按钮 */
    iconButton?: boolean;
    /** 浮层渲染容器，默认body */
    getPopupContainer?: (triggerNode: HTMLElement) => HTMLElement;
}

//分体式按钮
export default function SplitButton(props: SplitButtonProps) {
    const {
        buttonText,
        options = [],
        className,
        style,
        disabled = false,
        onClick,
        optionRender,
        placement = 'bottomLeft',
        buttonProps,
        iconButton = false,
        popperStyle,
        popperClassName = '',
        getPopupContainer,
        variant,
        hideStartIcon,
        optionMaxWidth = '500px',
        optionTipsPlacement = 'top-start',
        startIcon = <DownIcon />
    } = props;

    const intl = useFormatMessage('Button', localeJson);
    const btnRef = useRef<HTMLElement>();
    // const [selectedIndex, setSelectedIndex] = useState<number | string>();

    // button click
    const handleButtonClick = (
        opt: Option,
        index: number | string,
        event: React.MouseEvent<HTMLElement, MouseEvent>
    ) => {
        if (opt.disabled) {
            event.stopPropagation();
            return;
        }
        // setSelectedIndex(index);
        btnRef.current?.classList.remove(`${$prefixCls}-button-split--active`);
        onClick?.(opt, event);
    };

    /** 处理PopConfirm内容 */
    const handlePopConfirm = (option: Option, children: React.ReactNode) => {
        if (option.popConfirmProps && !option.disabled) {
            return (
                <PopConfirm
                    key={option?.idx}
                    {...option.popConfirmProps}
                >
                    {children}
                </PopConfirm>
            );
        }
        return children;
    };

    //渲染按钮列表
    const renderButtonList = () => {
        // 渲染item
        const renderItem = (item: Option) => {
            const com = optionRender?.(item) || <AutoTips placement={optionTipsPlacement}>{item.label}</AutoTips>;
            const { disabled, disabledTooltip } = item;
            if (disabled && disabledTooltip) {
                return (
                    <Tooltip
                        disabled={true}
                        {...disabledTooltip}
                    >
                        {optionRender?.(item) || item.label}
                    </Tooltip>
                );
            }
            return com;
        };

        //分组列表
        const generateLiGroup = (opt: GroupOption, index: number) => {
            return (
                <li
                    className={'split-li-group'}
                    key={index}
                >
                    {opt.map((gItem: Option, gIndex: number) => {
                        const idx: string = `${index}-${gIndex}`;
                        gItem.idx = idx;
                        return handlePopConfirm(
                            gItem,
                            <div
                                key={idx}
                                className={clsx(
                                    'split-li',
                                    //  idx === selectedIndex && 'split-li--active',
                                    gItem.disabled ? 'split-li--disabled' : 'split-li--hover'
                                )}
                                style={{ maxWidth: optionMaxWidth }}
                                onClick={(evt: React.MouseEvent<HTMLElement>) => handleButtonClick(gItem, idx, evt)}
                            >
                                {renderItem(gItem)}
                            </div>
                        );
                    })}
                </li>
            );
        };

        return (
            <div className={`${$prefixCls}-button-split-list`}>
                <ul>
                    {options.map((opt: Option | GroupOption, index: number) => {
                        if (Array.isArray(opt)) {
                            //分组
                            return generateLiGroup(opt, index);
                        }
                        opt.idx = index;
                        return handlePopConfirm(
                            opt,
                            <li
                                key={index}
                                className={clsx(
                                    'split-li',
                                    // index === selectedIndex && 'split-li--active',
                                    opt.disabled ? 'split-li--disabled' : 'split-li--hover'
                                )}
                                style={{ maxWidth: optionMaxWidth }}
                                onClick={(evt: React.MouseEvent<HTMLElement>) => handleButtonClick(opt, index, evt)}
                            >
                                {renderItem(opt)}
                            </li>
                        );
                    })}
                </ul>
            </div>
        );
    };
    //渲染button
    const renderButton = () => {
        if (iconButton) {
            if (variant) {
                return (
                    <Button.IconButton
                        variant={variant}
                        size={'small'}
                        disabled={disabled}
                        {...buttonProps}
                    >
                        {buttonText ?? intl({ id: 'moreActions' })}
                    </Button.IconButton>
                );
            }
            return (
                <Button.IconButton
                    variant={'text'}
                    size={'small'}
                    disabled={disabled}
                    {...buttonProps}
                >
                    {buttonText ?? intl({ id: 'moreActions' })}
                </Button.IconButton>
            );
        }
        return (
            <Button
                variant={variant || 'outlined'}
                size={'large'}
                startIcon={hideStartIcon ? null : startIcon}
                disabled={disabled}
                {...buttonProps}
            >
                {buttonText ?? intl({ id: 'moreActions' })}
            </Button>
        );
    };

    return (
        <div
            className={clsx(`${$prefixCls}-button-split`, className)}
            style={style}
        >
            <Dropdown
                overlay={renderButtonList()}
                placement={placement}
                overlayStyle={popperStyle}
                overlayClassName={popperClassName}
                getPopupContainer={getPopupContainer}
            >
                {renderButton()}
            </Dropdown>
        </div>
    );
}

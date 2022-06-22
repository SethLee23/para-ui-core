/**
 * @author Hanz
 * @date 2021/8/4 上午10:22
 * @description 分体式按钮组
 */
import React, {useState, useRef} from 'react';
import {ClickAwayListener, Grow, Popper, PopperPlacementType} from '@material-ui/core';
import DownIcon from "@para-ui/icons/Down";
import Button, {ButtonProps} from '../Button';
import clsx from "clsx";
import useFormatMessage from '../GlobalContext/useFormatMessage';
import localeJson from './lang';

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

    [name: string]: any;
}

//分组选项
type GroupOption = Array<Option>;

//分体式按钮属性
export interface SplitButtonProps {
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
    placement?: PopperPlacementType;
    /** button props */
    buttonProps?: ButtonProps;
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
}

//分体式按钮
export default function SplitButton(props: SplitButtonProps) {
    const {
        buttonText,
        options = [],
        className,
        popperClassName,
        style,
        popperStyle,
        disabled = false,
        onClick,
        optionRender,
        placement = 'bottom-end',
        buttonProps,
        iconButton = false
    } = props;

    const intl = useFormatMessage('Button', localeJson);
    const [open, setOpen] = useState<boolean>(false);
    const anchorRef = useRef<HTMLDivElement>(null);
    const btnRef = useRef<HTMLElement>();
    const delayTimerRef = useRef<number | null>();
    const [selectedIndex, setSelectedIndex] = useState<number | string>();

    // button click
    const handleButtonClick = (opt: Option, index: number | string, event: React.MouseEvent<HTMLElement, MouseEvent>) => {
        if (opt.disabled) {
            event.stopPropagation();
            return;
        }
        setSelectedIndex(index);
        setOpen(false);
        btnRef.current?.classList.remove('paraui-button-split--active');
        onClick?.(opt, event);
    };
    //鼠标移入
    const handleMouseEnter = (ev: React.MouseEvent<HTMLElement>) => {
        ev.stopPropagation();
        clearDelayTimer();
        let el = ev.currentTarget as HTMLElement;
        delayTimerRef.current = window.setTimeout(() => {
            btnRef.current = el;
            el.classList.add('paraui-button-split--active');
            setOpen(true);
            clearDelayTimer();
        }, 150);
    };
    //鼠标移出
    const handleMouseLeave = (ev: React.MouseEvent<HTMLElement>) => {
        ev.stopPropagation();
        clearDelayTimer();
        let el = ev.currentTarget as HTMLElement;
        delayTimerRef.current = window.setTimeout(() => {
            el.firstElementChild?.classList.remove('paraui-button-split--active');
            setOpen(false);
            clearDelayTimer();
        }, 100);
    };

    const clearDelayTimer = () => {
        if (delayTimerRef.current) {
            clearTimeout(delayTimerRef.current);
            delayTimerRef.current = null;
        }
    };

    //clickAway close
    const handleClose = (event: React.MouseEvent<Document, MouseEvent>) => {
        if (anchorRef.current?.contains(event.target as HTMLElement)) return;
        setOpen(false);
        btnRef.current?.classList.remove('paraui-button-split--active');
    };

    //渲染按钮列表
    const renderButtonList = () => {
        //分组列表
        const generateLiGroup = (opt: GroupOption, index: number) => {
            return (
                <li className={'split-li-group'} key={index}>
                    {
                        opt.map((gItem: Option, gIndex: number) => {
                            let idx: string = `${index}-${gIndex}`;
                            return (
                                <div key={idx}
                                     className={clsx(
                                         'split-li',
                                         idx === selectedIndex && 'split-li--active',
                                         gItem.disabled && 'split-li--disabled'
                                     )}
                                     onClick={(evt: React.MouseEvent<HTMLElement>) =>
                                         handleButtonClick(gItem, idx, evt)}>
                                    {optionRender?.(gItem) || gItem.label}
                                </div>
                            );
                        })
                    }
                </li>
            );
        };

        return (
            <div className={'paraui-button-split-list'}>
                <ul>
                    {
                        options.map((opt: Option | GroupOption, index: number) => {
                                if (Array.isArray(opt)) { //分组
                                    return generateLiGroup(opt, index);
                                }
                                return (
                                    <li key={index}
                                        className={clsx('split-li',
                                            index === selectedIndex && 'split-li--active',
                                            opt.disabled && 'split-li--disabled'
                                        )}
                                        onClick={(evt: React.MouseEvent<HTMLElement>) =>
                                            handleButtonClick(opt, index, evt)}>
                                        {optionRender?.(opt) || opt.label}
                                    </li>
                                );
                            }
                        )
                    }
                </ul>
            </div>
        );
    };
    //渲染button
    const renderButton = () => {
        if (iconButton) {
            return (
                <Button.IconButton
                    variant={'text'}
                    size={"small"}
                    disabled={disabled}
                    {...buttonProps}
                    onMouseEnter={handleMouseEnter}
                >
                    {buttonText ?? intl({id: 'moreActions'})}
                </Button.IconButton>
            );
        }
        return (
            <Button
                variant={'outlined'}
                size={'large'}
                startIcon={<DownIcon/>}
                disabled={disabled}
                {...buttonProps}
                onMouseEnter={handleMouseEnter}
            >
                {buttonText ?? intl({id: 'moreActions'})}
            </Button>
        );
    };

    return (
        <div className={clsx('paraui-button-split', className)}
             ref={anchorRef}
             style={style}
             onMouseLeave={handleMouseLeave}>
            {renderButton()}
            <Popper open={open}
                    anchorEl={anchorRef.current}
                    transition
                    placement={placement}
                    style={{zIndex: 1500, ...popperStyle}}
                    className={clsx('paraui-button-split-popper', popperClassName)}
            >
                {
                    ({TransitionProps, placement}) => (
                        <Grow {...TransitionProps}>
                            <>
                                <ClickAwayListener onClickAway={handleClose}>
                                    {renderButtonList()}
                                </ClickAwayListener>
                            </>
                        </Grow>
                    )
                }
            </Popper>
        </div>
    );
};

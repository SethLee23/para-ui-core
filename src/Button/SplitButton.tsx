/**
 * @author Hanz
 * @date 2021/8/4 上午10:22
 * @description 分体式按钮组
 */
import React, {useState, useRef} from 'react';
import {ClickAwayListener, Grow, Popper} from '@material-ui/core';
import DownIcon from "@para-ui/icons/Down";
import Button from '../Button';
import clsx from "clsx";

//选项属性
interface Option {
    /**
     * 按钮label
     */
    label: string;
    /**
     * 按钮value
     */
    value: string;
}

//分组选项
type GroupOption = Array<Option>;

//分体式按钮属性
export interface SplitButtonProps {
    /**
     * 分体式按钮文本
     */
    buttonText?: string;
    /** 按钮选项数组 */
    options?: Option[] | GroupOption[];
    /** cls */
    className?: string;
    /** 禁用按钮组 */
    disabled?: boolean;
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
}

//分体式按钮
export default function SplitButton(props: SplitButtonProps) {
    const {buttonText, options = [], className, disabled = false, onClick, optionRender} = props;
    const [open, setOpen] = useState<boolean>(false);
    const anchorRef = useRef<HTMLDivElement>(null);
    const btnRef = useRef<HTMLElement>();
    const [selectedIndex, setSelectedIndex] = useState<number | string>(0);

    // button click
    const handleButtonClick = (opt: Option, index: number | string, event: React.MouseEvent<HTMLElement, MouseEvent>) => {
        setSelectedIndex(index);
        setOpen(false);
        btnRef.current?.classList.remove('paraui-button-split--active');
        onClick?.(opt, event);
    };
    //鼠标移入
    const handleMouseEnter = (ev: React.MouseEvent<HTMLElement>) => {
        ev.stopPropagation();
        let el = ev.currentTarget as HTMLElement;
        btnRef.current = el;
        el.classList.add('paraui-button-split--active');
        setOpen(true);
    };
    //鼠标移出
    const handleMouseLeave = (ev: React.MouseEvent<HTMLElement>) => {
        ev.stopPropagation();
        let el = ev.currentTarget as HTMLElement;
        el.firstElementChild?.classList.remove('paraui-button-split--active');
        setOpen(false);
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
                                        className={clsx(
                                            'split-li',
                                            index === selectedIndex && 'split-li--active')}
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

    return (
        <div className={clsx('paraui-button-split', className)}
             ref={anchorRef}
             onMouseLeave={handleMouseLeave}>
            <Button
                variant={'outlined'}
                onMouseEnter={handleMouseEnter}
                startIcon={<DownIcon/>}
                disabled={disabled}
            >
                {buttonText ?? '更多操作'}
            </Button>
            <Popper open={open}
                    anchorEl={anchorRef.current}
                    transition
                    placement={'bottom-end'}>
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

/**
 * @author linhd
 * @date 2024/8/12 17:16
 * @description 超出自适应按钮
 */
import React, {FunctionComponent, useEffect, useState, Fragment, ReactNode, useRef} from 'react';
import Button, {ButtonProps, IconButtonProps} from '../Button';
import AutoTips from '../AutoTips';
import PopConfirm, {PopConfirmProps} from '../PopConfirm';
import {SplitButtonProps} from "../Button/SplitButton";
import MoreVert from "@para-ui/icons/MoreVert";
import {$prefixCls} from '../GlobalContext/constant';
import Dropdown, {Placement} from '../Dropdown';
import Tooltip from '../Tooltip';
import clsx from "clsx";
import useFormatMessage from "../GlobalContext/useFormatMessage";
import localeJson from "./lang";
import useResizeObserver from "../Utils/Hooks/useResizeObserver";

import './index.scss';

type TypeAutoButtonItemProps = ButtonProps | IconButtonProps | SplitButtonProps;

interface AutoButtonItemOtherProps {
    /** 不传就是正常的按钮 */
    buttonType?: 'icon' | 'split';
    /** 气泡确认框参数 */
    popConfirmProps?: PopConfirmProps
}

export type AutoButtonItemProps = TypeAutoButtonItemProps & AutoButtonItemOtherProps;

export interface AutoButtonProps {
    /** 样式class */
    className?: string;
    /** style */
    style?: React.CSSProperties;
    /** 数据 */
    list: AutoButtonItemProps[];
    /** 右间距 默认16px */
    marginRight?: string;
    /** 更多按钮 */
    moreProps?: {
        buttonType?: 'icon';
        icon?: ReactNode;
        children?: ReactNode;
    };
    /** 位置 */
    morePlacement?: Placement;
    /** 浮层最大宽 默认500px */
    moreMaxWidth?: string;
    /** 触发下拉的行为 */
    trigger?: ('click' | 'hover' | 'contextMenu')[];

    [name: string]: any;
}

interface ConstDataProps {
    timer: any;
}

export const AutoButton: FunctionComponent<AutoButtonProps> = (props: AutoButtonProps) => {
    const {
        className,
        style,
        list,
        marginRight = '16px',
        moreProps,
        morePlacement = 'bottomLeft',
        moreMaxWidth = '500px',
        trigger = ['hover']
    } = props;
    const intl = useFormatMessage('AutoButton', localeJson);
    const [morePos, setMorePos] = useState<number | null>(null); // 超出在原始位置
    //const [openMoreCom, setOpenMoreCom] = useState<boolean>(false); // 显示更多
    const comRef: any = useRef<HTMLDivElement>(null);
    const constData = useRef<ConstDataProps>({
        timer: null
    })

    useResizeObserver({
        dom: comRef.current,
        cb: () => changeSize()
    });

    useEffect(() => {
        changeSize();
    }, [list]);

    const changeSize = () => {
        clearTimeout(constData.current.timer);
        //closeMore();
        constData.current.timer = setTimeout(() => {
            setMorePos(list.length);
            if (list.length > 1) handMultiline();
        }, 100);
    }

    const handMultiline = (index?: any) => {
        if (index === null || index === 0) return;
        if (index === undefined) index = list.length;
        const boxDom: HTMLDivElement | null = comRef.current;
        if (!boxDom) return;
        if (boxDom.scrollWidth > boxDom.clientWidth) {
            const num: number = Number(index) - 1;
            // 超出
            setMorePos(num);
            handMultiline(num);
        } else {
            // 一行
            //if (list.length <= index) handleCloseMore();
        }
    };

    /** 更多每一项点击事件 */
    const clickBtn = (item: any, event: any, parentItem?: any) => {
        if (parentItem) {
            parentItem.onClick && parentItem.onClick(item, event);
            return;
        }
        item.onClick && item.onClick(event);
    }

    /** 更多每一项内容 */
    const renderMoreContentItem = (item: any, label: string, parentItem?: any) => {
        return (
            <Button
                variant={"text"}
                disabled={item.disabled}
                loading={item.loading}
                className={clsx('item-btn', {
                    'item-btn-disabled': item.disabled
                })}
                onClick={(event: any) => {
                    if (item.disabled) return;
                    clickBtn(item, event, parentItem);
                }}
            >
                <AutoTips placement={"top-start"}>
                    {item[label]}
                </AutoTips>
            </Button>
        )
    }

    /** 更多每一项 */
    const renderMoreItem = (item: any, label: string, parentItem?: any) => {
        if (item.disabled && item.disabledTooltip) {
            return (
                <Tooltip
                    disabled={true}
                    {...item.disabledTooltip}
                >
                    {renderMoreContentItem(item, label, parentItem)}
                </Tooltip>
            )
        }
        return renderMoreContentItem(item, label, parentItem);
    }

    /** 更多按钮浮层内容 */
    const handleMoreOverlay = () => {
        return (
            <div className={'auto-button-dropdown-content'} style={{maxWidth: moreMaxWidth}}>
                {list && list.map((item: AutoButtonItemProps, index: number) => {
                    if (morePos !== null && morePos > index) return null;
                    if (item.buttonType !== 'split') {
                        return (
                            <Fragment key={index}>
                                {handlePopConfirm(item, renderMoreItem(item, 'children'))}
                            </Fragment>
                        );
                    }
                    return (
                        <Fragment key={index}>
                            {
                                item.options?.map((itemChild: any, inx: number) => {
                                    return (
                                        <Fragment key={index + '-' + inx}>
                                            {handlePopConfirm(itemChild, renderMoreItem(itemChild, 'label', item))}
                                        </Fragment>
                                    )
                                })
                            }
                        </Fragment>
                    )
                })}
            </div>
        )
    }

    /** 更多按钮 */
    const handleMoreBtn = () => {
        if (!(morePos !== null && list.length > morePos)) return null;
        const {
            buttonType,
            icon = <MoreVert />,
            children = intl({id: 'more'})
        } = (moreProps || {})
        let Dom = <Button variant={"outlined"} startIcon={icon} className="auto-button-more">{children}</Button>;
        if (buttonType === 'icon') {
            Dom = <Button.IconButton
                variant={"outlined"}
                className="auto-button-more"
            >
                {icon}
            </Button.IconButton>
        }
        return (
            <Dropdown
                overlayClassName={`${$prefixCls}-auto-button-dropdown`}
                overlay={handleMoreOverlay()}
                placement={morePlacement}
                trigger={trigger}
            >
                {Dom}
            </Dropdown>
        )
    }

    /** 处理PopConfirm内容 */
    const handlePopConfirm = (item: AutoButtonItemProps, children: ReactNode) => {
        if (item.popConfirmProps) {
            return (
                <PopConfirm
                    {...item.popConfirmProps}
                >{children}</PopConfirm>
            )
        }
        return children;
    }

    return (
        <div
            className={clsx(
                className,
                `${$prefixCls}-auto-button`,
            )}
            style={style}
            ref={comRef}
        >
            {
                list.map((item: AutoButtonItemProps, index: number) => {
                    if (morePos !== null && morePos <= index) return null;
                    const {
                        buttonType,
                        popConfirmProps,
                        ...otherItemProps
                    } = item;
                    let Dom: any = Button;
                    const styleItem = {
                        marginRight: morePos === index + 1 ? 0 : marginRight
                    }
                    // 存在更多按钮
                    if (morePos !== null && list.length > morePos) styleItem.marginRight = marginRight;
                    if (buttonType === 'icon') {
                        Dom = Button.IconButton
                    }
                    if (buttonType === 'split') {
                        Dom = Button.SplitButton
                    }
                    return (
                        <Fragment key={index}>
                            {handlePopConfirm(item, <Dom{...otherItemProps} style={styleItem} />)}
                        </Fragment>
                    )
                })
            }
            {/* 更多按钮 */}
            {handleMoreBtn()}
        </div>
    );
};

export default AutoButton;

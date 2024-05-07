/**
 * @author linhd
 * @date 2022/4/13 10:49 AM
 * @description 表格操作按钮
 */
import React, {FunctionComponent, useState, Fragment, ReactNode} from 'react';
import More from '@para-ui/icons/More';
import Button from '../Button';
import Tooltip from '../Tooltip';
import Popover from '../Popover';
import PopConfirm, {PopConfirmProps} from '../PopConfirm';
import AutoTips from '../AutoTips';
import {$prefixCls} from '../GlobalContext/constant';
import useFormatMessage from '../GlobalContext/useFormatMessage';
import localeJson from './lang';
import clsx from 'clsx';
import './index.scss';

/** 按钮配置 */
export interface OperateBtnListProps {
    /** 样式class */
    className?: string;
    /** style */
    style?: React.CSSProperties;
    /** key 表示唯一值 */
    key?: string;
    /** 显示名 */
    label?: React.ReactNode;
    /** 鼠标移上去显示的内容 */
    toolTipTitle?: React.ReactNode;
    /** 图标 */
    icon?: React.ReactNode;
    /** 定位方向 */
    placement?:
        | 'top-start'
        | 'bottom-end'
        | 'bottom-start'
        | 'bottom'
        | 'left-end'
        | 'left-start'
        | 'left'
        | 'right-end'
        | 'right-start'
        | 'right'
        | 'top-end'
        | 'top';
    /** 是否禁用 */
    disabled?: boolean;
    /** 设置危险按钮 */
    danger?: boolean;
    /** 点击事件 */
    onClick?: (item: OperateBtnListProps, e: any) => void | Promise<boolean | any>;
    /** 气泡确认框参数 */
    popConfirmProps?: PopConfirmProps

    [name: string]: any;
}

export interface OperateBtnProps {
    /** 样式class */
    className?: string;
    /** style */
    style?: React.CSSProperties;
    /** listItem索引下标 */
    key?: string;
    /** 大小 */
    size?: 'small' | 'medium' | 'large';
    /** 按钮列表配置 */
    list?: OperateBtnListProps[];
    /** 加载对象映射 */
    loadingMapping?: {
        [name: string]: true | false;
    };
    /** 显示几个, 多余的放到更多里面 */
    showNum?: number;
    /** 下拉框样式 */
    popoverClassName?: string;
    /** 定位方向 */
    placement?:
        | 'top-start'
        | 'bottom-end'
        | 'bottom-start'
        | 'bottom'
        | 'left-end'
        | 'left-start'
        | 'left'
        | 'right-end'
        | 'right-start'
        | 'right'
        | 'top-end'
        | 'top';
    /** 点击是否关闭更多 */
    clickCloseMore?: boolean;
    /** 点击事件, 如果listItem里面存在onClick事件,则不触发改事件 */
    onClick?: (item: OperateBtnListProps, e: any) => void | Promise<boolean | any>;
}

const OperateBtn: FunctionComponent<OperateBtnProps> = (props: OperateBtnProps) => {
    const {
        className = '',
        style,
        size = 'small',
        list,
        showNum = 3,
        popoverClassName,
        placement = 'bottom-end',
        clickCloseMore = true,
        onClick,
        loadingMapping,
        key = 'key'
    } = props;
    const intl = useFormatMessage('OperateBtn', localeJson);
    const [openMoreCom, setOpenMoreCom] = useState<boolean>(false); // 显示更多
    const [loadingInside, setLoadingInside] = useState<{ [name: string | number]: boolean }>({}); // 内部loading

    // 点击选项
    const clickItem = (item: OperateBtnListProps, index: number) => async (e: any) => {
        e.stopPropagation();
        if (item.disabled || handLoadStatus(item, index)) return;
        if (clickCloseMore) closeMore();
        const handKey = item[key];
        const loading = loadingMapping && loadingMapping[handKey];
        // 不存在外部loading
        if (loading === undefined) {
            loadingInside[index] = true;
            setLoadingInside({...loadingInside});
        }
        let result;
        if (item.onClick) {
            result = await item.onClick(item, e);
        } else {
            if (onClick) {
                result = await onClick(item, e);
            }
        }
        // 不存在外部loading
        if (loading === undefined) {
            loadingInside[index] = result as any;
            setLoadingInside({...loadingInside});
        }
    };

    // 点击更多
    const clickMore = () => {
        setOpenMoreCom(true);
    };

    // 关闭显示更多
    const closeMore = (bol?: boolean) => {
        //if (bol) return;
        setOpenMoreCom(Boolean(bol));
    };

    // 处理loading
    const handLoadStatus = (item: OperateBtnListProps, index: number) => {
        let loading;
        const handKey = item[key];
        loading = loadingMapping && loadingMapping[handKey];
        // 外部没有传laoding
        if (loading === undefined) {
            loading = loadingInside[index];
        }
        return loading;
    };

    // 处理handClassPopover
    const handClassPopover = () => {
        let str: string = `${$prefixCls}-operate-btn-popover`;
        if (popoverClassName) str += ` ${popoverClassName}`;
        return str;
    };

    // 处理PopConfirm内容
    const handlePopConfirm = (item: OperateBtnListProps, children: ReactNode) => {
        if (item.popConfirmProps) {
            return (
                <PopConfirm
                    {...item.popConfirmProps}
                >{children}</PopConfirm>
            )
        }
        return children;
    }

    const morePopoverContent = () => {
        const arr: OperateBtnListProps[] = list?.slice(showNum, list?.length) || [];

        const handPopoverClass = (item: OperateBtnListProps) => {
            return clsx('operate-btn-list-item', item.className, {
                'operate-btn-list-item-disabled': item.disabled,
                'operate-btn-list-item-danger': item.danger
            });
        };

        const handleBox = (item: OperateBtnListProps, children: ReactNode, index: number) => {
            return (
                <div
                    className={handPopoverClass(item)}
                    onClick={clickItem(item, index + showNum)}
                    style={style}
                >
                    {children}
                </div>
            );
        };

        return (
            <div className="operate-btn-list">
                {arr.map((item: OperateBtnListProps, index: number) => {
                    if (item.disabled) {
                        return (
                            <Tooltip
                                key={index}
                                disabled={true}
                                title={item.toolTipTitle}
                            >
                                {handleBox(item, item.label || item.toolTipTitle, index)}
                            </Tooltip>
                        );
                    }
                    return (
                        <Fragment key={index}>
                            {handlePopConfirm(item, handleBox(
                                item,
                                <AutoTips
                                    tipMaxWidth={'none'}
                                >
                                    {item.label || item.toolTipTitle}
                                </AutoTips>,
                                index
                            ))}
                        </Fragment>
                    )
                })}
            </div>
        );
    };

    // 更多按钮
    const moreRender = () => {
        return (
            <>
                {list && list.length > showNum + 1 && (
                    <Popover
                        placement="bottom-end"
                        visible={openMoreCom}
                        content={morePopoverContent()}
                        onVisibleChange={closeMore}
                        overlayClassName={handClassPopover()}
                        trigger={'hover'}
                    >
                        <Button.IconButton
                            variant={'text'}
                            /*toolTipTitle={!openMoreCom && intl('more')}
                            TooltipProps={{
                                placement,
                                arrow: false
                            }}*/
                            //onClick={clickMore}
                            className={'operate-btn-more'}
                            onClick={(e: any) => {
                                e.stopPropagation();
                            }}
                        >
                            <More />
                        </Button.IconButton>
                    </Popover>
                )}
            </>
        );
    };

    return (
        <div
            className={clsx(`${$prefixCls}-operate-btn`, className, `${$prefixCls}-operate-btn-${size}`)}
            style={style}
        >
            {list?.map((item: OperateBtnListProps, index: number) => {
                let bol: boolean = true;
                // 满足这个条件,有更多按钮
                if (list.length > showNum + 1) {
                    // 超出显示个数不显示
                    if (showNum < index + 1) {
                        return null;
                    }
                } else {
                    // 显示在外面
                    // 最后一个
                    if (list.length === index + 1) {
                        bol = false;
                    }
                }
                return (
                    <Fragment key={index}>
                        <Button.IconButton
                            className={item.className}
                            style={item.style}
                            variant={'text'}
                            toolTipTitle={item.toolTipTitle || item.label || ''}
                            TooltipProps={{
                                placement: item.placement || placement,
                                arrow: false
                            }}
                            loading={handLoadStatus(item, index)}
                            disabled={item.disabled}
                            danger={item.danger}
                            onClick={clickItem(item, index)}
                        >
                            {
                                handlePopConfirm(item, item.icon)
                            }
                        </Button.IconButton>
                        {bol && <span className={'operate-btn-line'}></span>}
                    </Fragment>
                );
            })}
            {/* 更多 */}
            {moreRender()}
        </div>
    );
};

export default OperateBtn;

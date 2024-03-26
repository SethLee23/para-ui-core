/**
 * @author Hanz
 * @date 2022/1/13 上午10:30
 * @description 通知提醒框
 */
import React from 'react';
import Notification from 'rc-notification';
import { NotificationInstance as RCNotificationInstance } from 'rc-notification/lib/Notification';
import InfoIcon from '@para-ui/icons/WarningCircleF';
import CompleteIcon from '@para-ui/icons/CheckCircleF';
import CloseIcon from '@para-ui/icons/Close';
import CloseCircleFilled from '@para-ui/icons/CloseCircleF';
import WarningCircleF from '@para-ui/icons/WarningCircleF';
import clsx from 'clsx';
import { $prefixCls } from '../GlobalContext/constant';
import './index.scss';

//通知框位置
export type NotificationPlacement = 'topLeft' | 'topRight' | 'bottomLeft' | 'bottomRight';
//通知框图标类型
export type IconType = 'success' | 'info' | 'error' | 'warning';

//通知框实例存储
const notificationInstance: { [key: string]: Promise<RCNotificationInstance> } = {};
// 默认值
let defaultDuration: number = 5; //默认 5 秒后自动关闭，配置为 null 则不自动关闭
let defaultTop: number = 20;
let defaultBottom: number = 20;
let defaultLeft: number = 20;
let defaultRight: number = 20;
let defaultPlacement: NotificationPlacement = 'topRight';
let defaultGetContainer: () => HTMLElement;
const prefixCls = `${$prefixCls}-notification`;
let defaultCloseIcon: React.ReactNode = <CloseIcon className={`${prefixCls}-close-icon`} />;
const rtl: boolean = false;
let maxCount: number;

//全局配置选项
export interface ConfigProps {
    /** 消息从顶部弹出时，距离顶部的位置，单位像素 */
    top?: number;
    /** 消息从底部弹出时，距离底部的位置，单位像素 */
    bottom?: number;
    /** 距离左侧的位置，单位像素 */
    left?: number;
    /** 距离右侧的位置，单位像素 */
    right?: number;
    /** 默认自动关闭延时，单位秒 */
    duration?: number;
    /** 弹出位置 */
    placement?: NotificationPlacement;
    /** 配置渲染输出位置 */
    getContainer?: () => HTMLElement;
    /** 自定义关闭图标 */
    closeIcon?: React.ReactNode;
    /** 最大显示数 */
    maxCount?: number;
}

//设置全局配置
function setNotificationConfig(options: ConfigProps) {
    const { duration, placement, bottom, top, left, right, getContainer, closeIcon } = options;
    if (duration !== undefined) {
        defaultDuration = duration;
    }
    if (placement !== undefined) {
        defaultPlacement = placement;
    }
    if (bottom !== undefined) {
        defaultBottom = bottom;
    }
    if (top !== undefined) {
        defaultTop = top;
    }
    if (left !== undefined) {
        defaultLeft = left;
    }
    if (right !== undefined) {
        defaultRight = right;
    }
    if (getContainer !== undefined) {
        defaultGetContainer = getContainer;
    }
    if (closeIcon !== undefined) {
        defaultCloseIcon = closeIcon;
    }
    if (options.maxCount !== undefined) {
        maxCount = options.maxCount;
    }
}

//获得位置样式
function getPlacementStyle(
    placement: NotificationPlacement,
    top: number = defaultTop,
    bottom: number = defaultBottom,
    left: number = defaultLeft,
    right: number = defaultRight
) {
    let style: React.CSSProperties;
    switch (placement) {
        case 'topLeft':
            style = {
                left,
                top,
                bottom: 'auto'
            };
            break;
        case 'topRight':
            style = {
                right,
                top,
                bottom: 'auto'
            };
            break;
        case 'bottomLeft':
            style = {
                left,
                top: 'auto',
                bottom
            };
            break;
        default:
            style = {
                right,
                top: 'auto',
                bottom
            };
            break;
    }
    return style;
}

//创建通知框实例
function getNotificationInstance(
    args: ArgsProps,
    callback: (info: { prefixCls: string; instance: RCNotificationInstance }) => void
) {
    const {
        placement = defaultPlacement,
        top,
        bottom,
        left,
        right,
        getContainer = defaultGetContainer,
        closeIcon = defaultCloseIcon
    } = args;

    const prefixCls = `${$prefixCls}-notification`;
    const cacheKey = `${prefixCls}-${placement}`;
    const cacheInstance = notificationInstance[cacheKey];
    if (cacheInstance) {
        Promise.resolve(cacheInstance).then(instance => {
            callback({ prefixCls: `${prefixCls}-notice`, instance });
        });
        return;
    }
    //close icon
    const closeIconToRender = (
        <span className={`${prefixCls}-close-x`}>
            {closeIcon || <CloseIcon className={`${prefixCls}-close-icon`} />}
        </span>
    );
    //通知框cls
    const notificationCls = clsx(`${prefixCls}-${placement}`, {
        [`${prefixCls}-rtl`]: rtl === true
    });

    notificationInstance[cacheKey] = new Promise(resolve => {
        Notification.newInstance(
            {
                prefixCls,
                className: notificationCls,
                style: getPlacementStyle(placement, top, bottom, left, right),
                getContainer,
                closeIcon: closeIconToRender,
                maxCount
            },
            notification => {
                resolve(notification);
                callback({
                    prefixCls: `${prefixCls}-notice`,
                    instance: notification
                });
            }
        );
    });
}

//通知框类型图标
const typeToIcon: Record<string, any> = {
    success: CompleteIcon,
    info: InfoIcon,
    error: CloseCircleFilled,
    warning: WarningCircleF
};

//通知框参数
export interface ArgsProps {
    /** 通知提醒标题 */
    message: React.ReactNode;
    /** 通知提醒内容 */
    description?: React.ReactNode;
    /** 自定义关闭按钮 */
    btn?: React.ReactNode;
    /** 当前通知唯一标志 */
    key?: string;
    /** 关闭时触发 */
    onClose?: () => void;
    /** 默认 5 秒后自动关闭，配置为 null 则不自动关闭 */
    duration?: number | null;
    /** 自定义图标 */
    icon?: React.ReactNode;
    /** 弹出位置 */
    placement?: NotificationPlacement;
    /** style */
    style?: React.CSSProperties;
    /** cls */
    className?: string;
    /**  图标类型 内部使用*/
    readonly type?: IconType;
    /** 点击通知时触发 */
    onClick?: () => void;
    /** 消息从顶部弹出时，距离顶部的位置，单位像素 */
    top?: number;
    /** 消息从底部弹出时，距离底部的位置，单位像素 */
    bottom?: number;
    /** 距离左侧的位置，单位像素 */
    left?: number;
    /** 距离右侧的位置，单位像素 */
    right?: number;
    /** 渲染容器 */
    getContainer?: () => HTMLElement;
    /** 自定义关闭图标 */
    closeIcon?: React.ReactNode;
}

//创建通知框内容配置
function getNoticeProps(args: ArgsProps, prefixCls: string) {
    const {
        duration: durationArg,
        icon,
        type,
        description,
        message,
        btn,
        onClose,
        onClick,
        key,
        style,
        className,
        closeIcon = defaultCloseIcon
    } = args;

    const duration = durationArg === undefined ? defaultDuration : durationArg;

    let iconNode: React.ReactNode = null;
    if (icon) {
        iconNode = <span className={`${prefixCls}-icon`}>{icon}</span>;
    } else if (type) {
        iconNode = React.createElement(typeToIcon[type] || null, {
            className: `${prefixCls}-icon ${prefixCls}-icon-${type}`
        });
    }

    const autoMarginTag =
        !description && iconNode ? <span className={`${prefixCls}-message-single-line-auto-margin`} /> : null;

    return {
        content: (
            <div
                className={`${iconNode ? `${prefixCls}-with-icon` : ''} ${
                    description ? '' : `${prefixCls}-without-description`
                }`}
            >
                {iconNode}
                <div className={`${prefixCls}-message ${!message ? 'msg-none' : ''}`}>
                    {autoMarginTag}
                    {message}
                </div>
                {description && (
                    <div className={`${prefixCls}-description ${!message ? 'msg-none' : ''}`}>{description}</div>
                )}
                {btn ? <span className={`${prefixCls}-btn`}>{btn}</span> : null}
            </div>
        ),
        duration,
        closable: true,
        onClose,
        onClick,
        key,
        style: style || {},
        className: clsx(className, {
            [`${prefixCls}-${type}`]: !!type
        }),
        closeIcon
    };
}

//通知框调用方法
function notice(args: ArgsProps) {
    getNotificationInstance(args, ({ prefixCls, instance }) => {
        instance.notice(getNoticeProps(args, prefixCls));
    });
}

//通知框api method
const api: any = {
    open: notice,
    close(key: string) {
        Object.keys(notificationInstance).forEach((cacheKey: string) =>
            Promise.resolve(notificationInstance[cacheKey]).then(instance => {
                instance.removeNotice(key);
            })
        );
    },
    config: setNotificationConfig,
    destroy() {
        Object.keys(notificationInstance).forEach((cacheKey: string) => {
            Promise.resolve(notificationInstance[cacheKey]).then(instance => {
                instance.destroy();
            });
            delete notificationInstance[cacheKey];
        });
    }
};

//通知框预设类型 'success', 'info', 'warning', 'error'
['success', 'info', 'warning', 'error'].forEach((type: string) => {
    api[type] = (args: ArgsProps) => api.open({ ...args, type });
});
//兼容warn、warning
api.warn = api.warning;

//通知框方法接口
export interface NotificationInstance {
    success(args: ArgsProps): void;

    error(args: ArgsProps): void;

    info(args: ArgsProps): void;

    warning(args: ArgsProps): void;

    open(args: ArgsProps): void;
}

//通知框api 接口
export interface NotificationApi extends NotificationInstance {
    warn(args: ArgsProps): void;

    close(key: string): void;

    config(options: ConfigProps): void;

    destroy(): void;
}

export default api as NotificationApi;

/**
 * @author Hanz
 * @date 2021/8/5 下午8:04
 * @description message 全局提示
 */
import React, { useEffect } from 'react';
import ReactDOM from 'react-dom';
import InfoIcon from '@para-ui/icons/WarningCircleF';
import CompleteIcon from '@para-ui/icons/CheckCircleF';
import CloseIcon from '@para-ui/icons/Close';
import CloseCircleFilled from '@para-ui/icons/CloseCircleF';
import WarningCircleF from '@para-ui/icons/WarningCircleF';
import { $prefixCls } from '../GlobalContext/constant';
import './index.scss';

//消息类型
type MsgType = 'info' | 'warn' | 'error' | 'success';
//图标map
const iconMapping = {
    info: <InfoIcon />,
    warn: <WarningCircleF />,
    error: <CloseCircleFilled />,
    success: <CompleteIcon />
};

//内部消息配置
interface InternalMsgConfig {
    /** 消息id */
    id?: string;
    /** 是否启用html渲染内容 */
    html?: boolean;
    /** 是否强制显示关闭按钮，默认自动当延迟关闭事件为0或null时自动显示 */
    close?: boolean;
    /** 消息文本 */
    text: string;
    /** 图标 */
    icon?: any;
    /** 内部消息类型 */
    type: MsgType;
    /** 最大显示数 */
    maxCount?: number;
    /** 描述 */
    desc?: string;
    /** 是否隐藏图标 */
    hideIcon?: boolean;
    /** 样式类名 */
    className?: string;
    /** 样式 */
    style?: React.CSSProperties;
}

interface MsgGlobalConfig {
    /**
     * 最大显示数
     */
    maxCount?: number;
    /**
     * 时长
     */
    duration?: number;
}

//获取window
const getMsgWindow = () => {
    return window === window.top ? window : window.top;
};

//消息内容模板
const template: Function = ({ icon, text, id, type, html, close, desc, hideIcon }: InternalMsgConfig): HTMLElement => {
    let item: HTMLElement | null = document.createElement('div');
    item.className = `msg-item`;
    item.id = id || '';
    item.innerHTML = `<div class="msg-wrapper message-fadeInDown ${close ? 'message-close' : 'message-no-close'} msg-${type}">
                ${icon ? `<div class="msg-icon"></div>` : ''}
                <div class="msg-text"></div>
                ${close ? `<div class="msg-close"></div>` : ''}
                </div>
    `;
    const msgWrapper: HTMLElement | null = item.querySelector('.msg-wrapper');
    const msgBox: HTMLElement | null = item.querySelector('.msg-text');
    if (!msgBox || !msgWrapper) return item;
    if (html) msgBox.innerHTML = text;
    else msgBox.textContent = text;

    //描述
    if (desc) {
        const span: HTMLElement = document.createElement('span');
        span.className = 'msg-desc';
        span.textContent = desc || '';
        msgBox.classList.add('msg-text--title');
        msgWrapper.classList.add('msg-wrapper-title');
        msgBox.appendChild(span);
    }
    if (hideIcon) {
        msgBox.classList.add('msg-text--noicon');
    }

    const msgClose: HTMLElement | null = item.querySelector('.msg-close');
    if (msgClose)
        msgClose.addEventListener('click', () => {
            const hasNode = document.querySelector(`#${id}`);
            if (hasNode) {
                item?.parentNode?.removeChild(item);
                item = null;
            }
        });
    return item;
};
export const MessageBar: React.FC<InternalMsgConfig> = props => {
    const { className, style, type } = props;
    const pId = createParentId();
    const mId: string = getMsgId();
    let cls = getParentClassName(props.className || '');
    if (className) cls += ` ${className}`;
    useEffect(() => {
        const parent: HTMLElement | null = document.getElementById(pId);
        renderContent(parent, { ...props, id: mId, icon: iconMapping[type] }, 0, false, true);
        return () => {
            const hasNode = document.querySelector(`#${mId}`);
            if (hasNode) {
                parent?.removeChild(hasNode);
            }
        };
    }, [...Object.values(props)]);
    return (
        <div
            id={pId}
            className={cls}
            style={style}
        ></div>
    );
};

const createParentId = () => `msgbox_${String((Math.random() * 100000) | (0 + new Date().getTime()))}`;

//消息box id
const parentId: string = createParentId();

//message mountNode
export default () => {
    return (
        <div
            className={`${$prefixCls}-message-box`}
            id={parentId}
        ></div>
    );
};
//内部消息配置
type MsgConfig = Partial<Omit<InternalMsgConfig, 'id' | 'type'>>;

//渲染msg 内容
const renderContent = (
    box: any,
    { icon, text, id, type, html, close, desc, hideIcon }: InternalMsgConfig,
    removeTime: number,
    autoClose: boolean,
    fill?: boolean
) => {
    const item: HTMLElement = template({ id, text, icon, type, html, close, desc, hideIcon });
    if (fill && item) item.classList.add('msg-item-fill');
    box?.appendChild(item);
    const iconDom = document.querySelector(`#${id} .msg-icon`);
    if (iconDom && icon && !hideIcon) ReactDOM.render(icon, iconDom);
    const closeDom = document.querySelector(`#${id} .msg-close`);
    if (closeDom) ReactDOM.render(<CloseIcon />, closeDom);
    if (!autoClose) return;
    setTimeout(() => {
        const hasNode = document.querySelector(`#${item.id}`);
        if (hasNode) box?.removeChild(item);
    }, removeTime);
};
//message 构造方法
const Msg = (config: string | MsgConfig, removeTime: number, type: MsgType, parentId: string) => {
    const getMsgConf = (): MsgGlobalConfig => {
        const _win: any = getMsgWindow();
        return _win['__msg_conf__'] || {};
    };
    let icon: any = iconMapping[type],
        text: string = '',
        desc: string = '',
        html: boolean = false,
        close: boolean,
        hideIcon: boolean = false,
        maxCount: number = getMsgConf().maxCount ?? Infinity,
        duration: number = getMsgConf().duration ?? removeTime,
        className: string = '',
        style: React.CSSProperties | undefined = undefined;
    const autoClose: boolean = !isNaN(duration) && duration > 0;
    if (typeof config === 'string') text = config;
    else if (typeof config === 'object') {
        text = config.text || '';
        desc = config.desc!;
        icon = config.icon || iconMapping[type];
        html = config.html || false;
        hideIcon = config.hideIcon || false;
        if ((config.maxCount as number) > 0) maxCount = config.maxCount || Infinity;
    }
    if (typeof config === 'object' && typeof config.close === 'boolean') close = config.close;
    else close = !autoClose;
    let parent: HTMLElement | null = document.getElementById(parentId);
    if (!parent) {
        parent = document.createElement('div');
        parent.id = parentId;
        document.body.appendChild(parent);
    }
    if (style) {
        const arr: string[] = [];
        Object.keys(style).forEach((k: string) => {
            const v = (style as Record<string, any>)[k];
            arr.push(`${k}:${v}`);
        });
        if (arr.length) parent.setAttribute('style', arr.join(';'));
    }
    parent.className = getParentClassName(className);
    parent.className += ' ' + `${$prefixCls}-message-box--message-float`;
    const id: string = getMsgId();
    renderContent(parent, { id, text, icon, type, html, close, desc, hideIcon }, duration, autoClose);
    dropEleWhenExceedLimit(parent, maxCount);
};
const getParentClassName = (className: string): string =>
    `${$prefixCls}-message-box${className ? ` ${className}` : ''}`;
const getMsgId = () => `msgitem_${String((Math.random() * 100000) | (0 + new Date().getTime()))}`;

//超出maxCount 删除之前元素
const dropEleWhenExceedLimit = (parent: any, maxCount: number) => {
    if (!parent || !parent.children?.length) return;
    const child = parent.children;
    const len = child.length;
    if (len > maxCount) {
        for (let i = 0; i < len; i++) {
            if (i < maxCount && child[i]) {
                child[i].parentNode?.removeChild(child[i]);
            }
        }
    }
};
//清除所有msg
const clearFunc = (parentId: string) => {
    const parent: HTMLElement | null = document.getElementById(parentId);
    if (!parent) return;
    parent.innerHTML = '';
};

//msg 全局配置
const msgConfig = (conf: MsgGlobalConfig = {}) => {
    const _win: any = getMsgWindow();
    _win.__msg_conf__ = conf;
};

//message 接口
export type MsgTypeProps = {
    /**
     * 消息文本
     */
    text?: string;
    /**
     * 图标
     */
    icon?: any;
    /**
     * 最大显示数
     */
    maxCount?: number;
    /**
     * 描述
     */
    desc?: string;
    /**
     * 隐藏默认图标
     */
    hideIcon?: boolean;
    /**
     * cls
     */
    className?: string;
    /**
     * style
     */
    style?: React.CSSProperties;
    /**是否启用html渲染内容*/
    html?: boolean;
    /**是否强制显示关闭按钮，默认自动当延迟关闭事件为0或null时自动显示*/
    close?: boolean;
};

//message 函数接口
interface MsgPorps {
    (config: string | MsgTypeProps, duration?: number): void;
}

//message 支持的方式
export interface MessageObject {
    /**信息*/
    info: MsgPorps;
    /**警告*/
    warn: MsgPorps;
    /**错误*/
    error: MsgPorps;
    /**成功*/
    success: MsgPorps;
    /** 清除所有 */
    clear?: () => void;
    /** 销毁所有，兼容写法 */
    destroyAll?: () => void;
    /** 全局配置 */
    config?: (config: MsgGlobalConfig) => void;
}

//message
export const Message: MessageObject = {
    info: (config: string | MsgTypeProps, duration: number = 5000) => Msg(config, duration, 'info', parentId),
    warn: (config: string | MsgTypeProps, duration: number = 5000) => Msg(config, duration, 'warn', parentId),
    error: (config: string | MsgTypeProps, duration: number = 5000) => Msg(config, duration, 'error', parentId),
    success: (config: string | MsgTypeProps, duration: number = 5000) => Msg(config, duration, 'success', parentId),
    clear: () => clearFunc(parentId),
    destroyAll: () => clearFunc(parentId),
    config: (config: MsgGlobalConfig) => msgConfig(config)
};

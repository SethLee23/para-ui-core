import React, { useEffect, useState, useMemo, ReactNode } from 'react';
import clsx from 'clsx';
import { $prefixCls } from '../GlobalContext/constant';
import WarningCircleF from '@para-ui/icons/WarningCircleF';
import CloseCircleF from '@para-ui/icons/CloseCircleF';
import CheckCircleF from '@para-ui/icons/CheckCircleF';
import Close from '@para-ui/icons/Close';

import './index.scss';

const iconMap = {
    info: <WarningCircleF className={'icon-info'} />,
    error: <CloseCircleF className={'icon-error'} />,
    success: <CheckCircleF className={'icon-success'} />,
    warn: <WarningCircleF className={'icon-warn'} />
};

export interface PromptProps {
    /** 自定义样式名 **/
    className?: string;
    /** 样式 */
    style?: React.CSSProperties;
    /** 信息类型 */
    type?: 'error' | 'success' | 'warn' | 'info';
    /** 状态 固定 或 反馈 */
    status?: 'fixed' | 'feedback';
    /** 标题 */
    title?: string;
    /** 内容 可以为string也可以是array，也可以自定义 */
    content?: string | string[];
    /** 自定义内容 */
    customContent?: ReactNode;
    /** 是否展示 */
    show?: boolean;
    /** 是否展示关闭按钮 */
    closeIcon?: boolean;
    /** icon 自定义图标 */
    icon?: ReactNode;
    /** 关闭回调 */
    onClose?: Function;
    /** 是否显示边框 */
    outline?: boolean;
    /** 是否隐藏图标 */
    hideIcon?: boolean;
}

export const Prompt = (props: PromptProps) => {
    const {
        className,
        style,
        status = 'fixed',
        type = 'info',
        icon,
        show,
        title = '',
        content,
        customContent,
        closeIcon,
        onClose,
        outline,
        hideIcon
    } = props;

    const [isShow, setIsShow] = useState(true);

    useEffect(() => {
        if (show === undefined || show === null) return;
        setIsShow(show);
    }, [show]);

    const closePanel = () => {
        onClose && onClose();
        setIsShow(false);
    };

    const contentMemo = useMemo(() => {
        if (customContent) return customContent;
        if (content instanceof Array) {
            return (
                <div className={'prompt-content-list'}>
                    {content.map((str, index) => (
                        <div
                            key={index}
                            className={'prompt-content-item'}
                        >
                            {str}
                        </div>
                    ))}
                </div>
            );
        }
        if (typeof content === 'string') return <div className={'prompt-content-item'}>{content}</div>;
    }, [content, customContent]);

    if (!isShow) return null;

    return (
        <div
            className={clsx(`${$prefixCls}-prompt`, className, `prompt-type-${type}`, {
                'prompt-outline': outline,
                'prompt-status-feedback': status === 'feedback',
                'prompt-status-feedback-close': closeIcon,
                'prompt-hide-icon': hideIcon
            })}
            style={style}
        >
            {!hideIcon && <div className="prompt-icon">{icon || iconMap[type]}</div>}
            {closeIcon && (
                <div
                    className={'prompt-btn-close'}
                    onClick={closePanel}
                >
                    <Close />
                </div>
            )}
            {title && <div className="prompt-title">{title}</div>}
            {contentMemo}
        </div>
    );
};

export default Prompt;

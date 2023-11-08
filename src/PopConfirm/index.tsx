/**
 * @author Hanz
 * @date 2021/8/9 下午3:45
 * @description popConfirm
 */
import React, { useEffect, useMemo, useRef, useState, FC, ReactNode } from 'react';
import SuccessOutlined from '@para-ui/icons/CheckCircleF';
import InfoOutlined from '@para-ui/icons/WarningCircle';
import ErrorOutlined from '@para-ui/icons/CloseCircleF';
import WarningCircleF from '@para-ui/icons/WarningCircleF';
import Button, { ButtonProps } from '../Button';
import Tooltip, { TooltipProps } from '../Tooltip';
import clsx from 'clsx';
import useFormatMessage from '../GlobalContext/useFormatMessage';
import localeJson from './lang';
import { $prefixCls } from '../GlobalContext/constant';
import usePopupContainer from '../GlobalContext/usePopupContainer';
import './index.scss';

//confirm type
type ConfirmType = 'success' | 'info' | 'error' | 'warning';

//popConfirm props
export interface PopConfirmProps {
    /**触发方式*/
    trigger?: 'click' | 'hover';
    /** 是否显示弹框，controllable为true时可用 */
    open?: boolean;
    /** 是否可控组件 */
    controllable?: boolean;
    /**图标类型*/
    type?: ConfirmType;
    /**标题*/
    title?: ReactNode;
    /**内容*/
    content?: ReactNode;
    /** 辅助说明 */
    description?: ReactNode;
    /**自定义图标*/
    icon?: ReactNode;
    /**ok 文本*/
    okText?: string;
    /**cancel 文本*/
    cancelText?: string;
    /** 确定回调*/
    onOk?: Function;
    /** 取消回调*/
    onCancel?: Function;
    /** 确定按钮属性*/
    okButtonProps?: ButtonProps;
    /** 取消按钮属性*/
    cancelButtonProps?: ButtonProps;
    /** 确认按钮展示高危样式，不再接受okButtonProps控制样式 */
    okButtonDanger?: boolean;
    /** 确认按钮倒计时状态，倒计时进行时按钮为禁用，倒计时完成后解除禁用 */
    countdown?: boolean;
    /** 倒计时时长（单位是s），countdown启用后生效，默认5s */
    countdownTime?: number;
    /** 位置*/
    placement?: TooltipProps['placement'];
    /** cls*/
    className?: string;
    /** overlayClassName */
    overlayClassName?: string;
    /** 自定义样式*/
    style?: React.CSSProperties;
    /** 子节点*/
    children?: ReactNode;
    /**显示取消按钮*/
    showCancel?: boolean;
    /** 支持冒泡*/
    bubble?: boolean;
    /**底部按钮*/
    actions?: ReactNode;
    /** 关闭回调*/
    onClose?: () => void;
    /** 倒计时完成回调 */
    onCountdownFinish?: () => void;
    /** 浮层渲染容器，默认body */
    getPopupContainer?: (triggerNode: HTMLElement) => HTMLElement;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    [name: string]: any;
}

//图标
const iconMapping: Record<ConfirmType, ReactNode> = {
    success: <SuccessOutlined />,
    warning: <WarningCircleF />,
    error: <ErrorOutlined />,
    info: <InfoOutlined />
};

//popConfirm
export const PopConfirm: FC<PopConfirmProps> = (props: PopConfirmProps) => {
    const {
        trigger = 'click',
        type = 'warning',
        title,
        content,
        description,
        icon,
        okText,
        cancelText,
        onOk,
        onCancel,
        okButtonProps,
        cancelButtonProps,
        placement = 'top-start',
        className,
        overlayClassName,
        style,
        children,
        open = false,
        controllable = false,
        showCancel = true,
        bubble = true,
        okButtonDanger,
        countdown,
        countdownTime = 5,
        actions,
        onClose,
        onCountdownFinish,
        getPopupContainer: customizeContainer,
        ...restProps
    } = props;

    const intl = useFormatMessage('PopConfirm', localeJson);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const wrapRef = useRef<any>();
    const getPopupContainer = usePopupContainer(wrapRef, customizeContainer);

    //打开
    const [inOpen, setInOpen] = useState(false);

    const countdownTimer = useRef<NodeJS.Timeout>();
    const [inCountdownTime, setInCountdownTime] = useState(countdownTime);
    const isCountting = useMemo(() => countdown && inCountdownTime >= 1, [countdown, inCountdownTime]);
    useEffect(() => {
        if (countdown) {
            if (inOpen) {
                setInCountdownTime(countdownTime);
                countdownTimer.current = setInterval(() => {
                    setInCountdownTime(pre => {
                        if (pre <= 1) {
                            onCountdownFinish?.();
                            clearInterval(countdownTimer.current);
                            return 0;
                        }
                        return pre - 1;
                    });
                }, 1000);
            } else {
                clearInterval(countdownTimer.current);
            }
        }
        return () => {
            clearInterval(countdownTimer.current);
        };
    }, [inOpen, countdown]);

    //取消
    const handleCancel = () => {
        onCancel?.();
        handleClose();
    };
    //确认
    const handleOk = () => {
        onOk?.();
        handleClose();
    };
    //关闭
    const handleClose = () => {
        if (!controllable) {
            setInOpen(false);
            onClose?.();
        }
    };
    //tooltip vis
    const onVisibleChange = (vis: boolean) => {
        if (!controllable) {
            setInOpen(vis);
            if (!vis) onClose?.();
        } else {
            if (open) onClose?.();
        }
    };

    useEffect(() => {
        controllable && setInOpen(open);
    }, [open]);

    //渲染内容
    const renderOverlay = () => {
        const btns = (
            <>
                {showCancel && (
                    <Button
                        className={`${$prefixCls}-popconfirm-btn`}
                        onClick={handleCancel}
                        variant={'outlined'}
                        size={'small'}
                        {...cancelButtonProps}
                    >
                        {cancelText ?? intl({ id: 'cancel' })}
                    </Button>
                )}
                <Button
                    className={`${$prefixCls}-popconfirm-btn`}
                    onClick={handleOk}
                    variant={'contained'}
                    size={'small'}
                    {...okButtonProps}
                    danger={okButtonDanger ?? okButtonProps?.danger}
                    disabled={isCountting ? true : okButtonProps?.disabled}
                >
                    {isCountting ? `${inCountdownTime}s` : okText ?? intl({ id: 'ok' })}
                </Button>
            </>
        );

        return (
            <div
                className={clsx('popconfirm-wrapper')}
                style={style}
                onClick={(evt: React.MouseEvent) => {
                    if (!bubble) evt.stopPropagation();
                }}
            >
                <div className={'popconfirm-message'}>
                    <span className={'popconfirm-message-icon'}>{icon || iconMapping[type]}</span>
                    <div className={'popconfirm-message-body'}>
                        {title && <div className="popconfirm-message-title">{title}</div>}
                        {content && (
                            <div className={clsx('popconfirm-message-content', title ? '' : 'without-title')}>
                                {content}
                            </div>
                        )}
                        {description && (
                            <div
                                className={clsx(
                                    'popconfirm-message-description',
                                    title || content ? '' : 'without-title-or-content'
                                )}
                            >
                                {description}
                            </div>
                        )}
                    </div>
                </div>
                <div className={'popconfirm-btns'}>{actions ?? btns}</div>
            </div>
        );
    };

    return (
        <Tooltip
            {...restProps}
            ref={wrapRef}
            trigger={trigger}
            open={inOpen}
            arrow={false}
            placement={placement}
            title={renderOverlay()}
            onVisibleChange={onVisibleChange}
            overlayClassName={clsx(`${$prefixCls}-popconfirm`, overlayClassName, className)}
            getPopupContainer={getPopupContainer}
        >
            {children}
        </Tooltip>
    );
};

export default PopConfirm;

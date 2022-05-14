/**
 * @author Hanz
 * @date 2021/8/9 下午3:45
 * @description popConfirm
 */
import React, {FunctionComponent, ReactNode, useEffect, useState} from 'react';
import {ClickAwayListener} from "@material-ui/core";
import SuccessOutlined from "@para-ui/icons/CheckCircleF";
import InfoOutlined from "@para-ui/icons/WarningCircle";
import ErrorOutlined from "@para-ui/icons/CloseCircleF";
import WarningCircleF from "@para-ui/icons/WarningCircleF";
import Button, {ButtonProps} from "../Button";
import Tooltip, {TooltipProps} from "../Tooltip";
import clsx from "clsx";
import useFormatMessage from '../GlobalContext/useFormatMessage';
import localeJson from './lang';
import './index.scss';

//confirm type
type ConfirmType = "success" | "info" | "error" | "warning";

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
    cancelButtonProps?: ButtonProps
    /** 位置*/
    placement?: TooltipProps['placement'];
    /** cls*/
    className?: string;
    /** 自定义样式*/
    style?: React.CSSProperties;
    /** 子节点*/
    children?: ReactNode;
    /**显示取消按钮*/
    showCancel?: boolean;
}

//图标
const iconMapping: Record<ConfirmType, ReactNode> = {
    "success": <SuccessOutlined/>,
    "warning": <WarningCircleF/>,
    "error": <ErrorOutlined/>,
    "info": <InfoOutlined/>
};

//popConfirm
export const PopConfirm: FunctionComponent<PopConfirmProps> = (props: PopConfirmProps) => {
    const {
        trigger = 'click',
        type = 'warning',
        title,
        content,
        icon,
        okText,
        cancelText,
        onOk,
        onCancel,
        okButtonProps,
        cancelButtonProps,
        placement = 'bottom',
        className,
        style,
        children,
        open = false,
        controllable = false,
        showCancel = true
    } = props;

    const intl = useFormatMessage('PopConfirm', localeJson);
    const wrapRef = React.useRef<HTMLElement>();

    //复写属性
    const overrideProps: Record<string, boolean> = {interactive: true, arrow: false};
    const isClick: boolean = trigger === 'click';
    if (isClick || controllable) {
        overrideProps.disableFocusListener = true;
        overrideProps.disableHoverListener = true;
        overrideProps.disableTouchListener = true;
    } else {
        overrideProps.disableFocusListener = true;
    }

    //打开
    const [inOpen, setInOpen] = useState(false);
    //关闭
    const handleClose = () => {
        if (!controllable)
            setInOpen(false);
    };
    //打开
    const handleOpen = () => {
        setInOpen(true);
    };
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
    //click away
    const handleClickAway = (e: React.MouseEvent<Document>) => {
        if (wrapRef.current && wrapRef.current.contains(e.target as HTMLElement)) return;
        handleClose();
    };

    useEffect(() => {
        if (controllable)
            setInOpen(open);
    }, [open]);

    //渲染内容
    const renderOverlay = (
        <div className={clsx('popconfirm-wrapper')} ref={wrapRef as any} style={style}>
            <div className={'popconfirm-message'}>
                <span className={'popconfirm-message-icon'}>
                    {icon || iconMapping[type]}
                </span>
                <div className={'popconfirm-message-body'}>
                    {title && <div className={'popconfirm-message-title'}>{title}</div>}
                    <div className={'popconfirm-message-content'}>{content}</div>
                </div>
            </div>
            <div className={'popconfirm-btns'}>
                {
                    showCancel && <Button onClick={handleCancel}
                                          variant={'outlined'}
                                          size={'small'}
                                          {...cancelButtonProps}
                    >
                        {cancelText ?? intl({id: 'cancel'})}
                    </Button>
                }
                <Button
                    onClick={handleOk}
                    variant={'contained'}
                    size={'small'}
                    {...okButtonProps}
                >
                    {okText ?? intl({id: 'ok'})}
                </Button>
            </div>
        </div>
    );

    //渲染popConfirm
    const renderPopConfirm = () => {
        let child: ReactNode = <span className={'paraui-popconfirm-anchor'}>{children}</span>;
        if (!controllable && isClick) {
            child = (
                <ClickAwayListener onClickAway={handleClickAway}>
                    <span className={'paraui-popconfirm-anchor'} onClick={handleOpen}>
                        {children}
                    </span>
                </ClickAwayListener>
            );
        }

        return (
            <Tooltip
                open={inOpen}
                placement={placement}
                {...overrideProps}
                title={renderOverlay}
                onClose={handleClose}
                onOpen={handleOpen}
                classes={{
                    popper: clsx('paraui-popconfirm', className),
                    tooltip: 'paraui-popconfirm-tooltip',
                    arrow: 'paraui-popconfirm-arrow'
                }}
                PopperProps={{
                    popperOptions: {
                        modifiers: {
                            preventOverflow: {
                                boundariesElement: 'scrollParent'
                            }
                        }
                    }
                }}
            >
                <span className={'paraui-popconfirm-anchor-wrapper'}>{child}</span>
            </Tooltip>
        );
    };

    return (
        <>
            {renderPopConfirm()}
        </>
    );
};

export default PopConfirm;

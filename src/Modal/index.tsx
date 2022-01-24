import React, {FunctionComponent, ReactNode, useEffect, useState} from "react";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions
} from "@material-ui/core";
import Button, {ButtonProps} from "../Button";
import CloseIcon from "@para-ui/icons/Close";
import clsx from "clsx";
import {Confirm, ConfirmObject} from "./Confirm";
import './index.scss';

//modal size
type ModalSize = 'sm' | 'md' | 'lg' | 'auto' | 'fullScreen';

//modal属性
export interface ModalProps {
    /**打开*/
    open?: boolean; //显示modal
    /**标题*/
    title?: ReactNode; //modal标题
    /**子节点*/
    children?: ReactNode; //modal内容
    /**底部操作栏*/
    actions?: ReactNode; //modal actions 底部操作
    /**是否显示actions*/
    showActions?: boolean; //显示actions
    /**确定回调*/
    onOk?: Function; //确定回调
    /**取消回调*/
    onCancel?: Function; //取消回调
    /**OK文本*/
    okText?: string; //ok 文本
    /**取消文本*/
    cancelText?: string; //cancel 文本
    /**确定按钮属性*/
    okButtonProps?: ButtonProps; //确定按钮属性
    /**取消按钮属性*/
    cancelButtonProps?: ButtonProps; //取消按钮属性
    /**显示取消按钮*/
    showCancel?: boolean; //显示取消按钮
    /**cls*/
    className?: string; //cls
    /**大小*/
    size?: ModalSize; //modal大小
    /**禁用backdrop点击*/
    disableBackdropClick?: boolean; //禁用backdrop点击
    /**禁用esc键*/
    disableEscapeKeyDown?: boolean; //禁用esc键
    /**禁用强制焦点*/
    disableEnforceFocus?: boolean; //禁用强制焦点
    /**是否全屏*/
    fullScreen?: boolean; //全屏
    /**自定义大小*/
    customizeSize?: React.CSSProperties; //自定义大小
}

//Modal 对话框
export const Modal: FunctionComponent<ModalProps> = (props: ModalProps) => {
    const {
        open = false,
        title = '',
        children = null,
        actions = null,
        showActions = true,
        onOk,
        onCancel,
        okText,
        cancelText,
        okButtonProps,
        cancelButtonProps,
        showCancel = true,
        className,
        size = 'md',
        disableBackdropClick = true,
        disableEscapeKeyDown = true,
        disableEnforceFocus = true,
        fullScreen = false,
        customizeSize,
        ...restProps
    } = props;

    const [openIn, setOpenIn] = useState<boolean>(false); //open modal
    const isFullScreen: boolean = fullScreen || size === 'fullScreen'; //是否全屏

    //处理cancel
    const handleCancel = () => {
        setOpenIn(false);
        onCancel?.();
    };
    //处理ok
    const handleOk = () => {
        onOk?.();
    };
    //onClose callback
    const handleOnClose = (event?: object, reason?: string) => {
        if (!disableBackdropClick) handleCancel();
    };
    //modal size cls
    const getPaperCls = () => {
        const sizeMap: Record<ModalSize, string> = {
            sm: 'paraui-modal-paper-sm',
            md: 'paraui-modal-paper-md',
            lg: 'paraui-modal-paper-lg',
            auto: 'paraui-modal-paper-auto',
            fullScreen: 'paraui-modal-paper-fullscreen',
        };
        if (customizeSize)
            return {paper: 'paraui-modal-paper-customizesize'};
        return {paper: sizeMap[size]};
    };
    //自定义大小 React.CSSProperties
    const getCStyle = () => {
        if (customizeSize) return customizeSize;
    };

    useEffect(() => {
        setOpenIn(open);
    }, [open]);

    //render dialog action
    const renderActions = () => {
        if (!showActions) return null;
        if (actions) return (
            <DialogActions className={'paraui-modal-actions'}>
                {actions}
            </DialogActions>
        );
        return (
            <DialogActions className={'paraui-modal-actions'}>
                {
                    showCancel && <Button onClick={handleCancel}
                                          variant="outlined"
                                          size="small"
                                          {...cancelButtonProps}>
                        {cancelText || '取消'}
                    </Button>
                }
                <Button variant="contained"
                        onClick={handleOk}
                        {...okButtonProps}
                        size="small"
                >
                    {okText || '确定'}
                </Button>
            </DialogActions>
        );
    };

    return (
        <Dialog className={clsx('paraui-modal', className)}
                scroll={'paper'}
                onClose={handleOnClose}
                open={openIn}
                maxWidth={false}
                disableEscapeKeyDown={disableEscapeKeyDown}
                disableEnforceFocus={disableEnforceFocus}
                fullScreen={isFullScreen}
                {...restProps}
                PaperProps={{style: getCStyle()}}
                classes={getPaperCls()}
        >
            <DialogTitle classes={{root: 'paraui-modal-title'}} disableTypography>
                <h3>{title}</h3>
                <Button.IconButton onClick={handleCancel}
                                   className={'paraui-modal-title-close'}
                                   variant={'outlined'}
                                   size={'small'}>
                    <CloseIcon/>
                </Button.IconButton>
            </DialogTitle>
            <DialogContent className={'paraui-modal-content'}>
                {children}
            </DialogContent>
            {renderActions()}
        </Dialog>
    );
};

export {Confirm};
export type {ConfirmObject};
export default Modal;

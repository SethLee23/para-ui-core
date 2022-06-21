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
import useFormatMessage from '../GlobalContext/useFormatMessage';
import localeJson from './lang';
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
    /**对话框头部*/
    header?: ReactNode;
    /**隐藏对话框头部*/
    hideHeader?: boolean;
    /**底部操作栏*/
    actions?: ((buttons: ReactNode[]) => ReactNode[]) | ReactNode; //modal actions 底部操作
    /**是否显示actions*/
    showActions?: boolean; //显actions
    /**确定回调*/
    onOk?: Function; //确定回调
    /**取消回调 return false 不关闭*/
    onCancel?: () => boolean | void; //取消回调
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
    /**自定义大小 兼容customizeSize*/
    style?: React.CSSProperties;
    /**内容宽度*/
    contentWidth?: number | string;
    /**内容高度*/
    contentHeight?: number | string;
    /**内容样式*/
    contentStyle?: React.CSSProperties;
}

//Modal 对话框
export const Modal: FunctionComponent<ModalProps> = (props: ModalProps) => {
    const {
        open = false,
        title = '',
        children = null,
        actions = null,
        showActions = true,
        header = null,
        hideHeader = false,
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
        style,
        contentWidth,
        contentHeight,
        contentStyle,
        ...restProps
    } = props;

    const [openIn, setOpenIn] = useState<boolean>(false); //open modal
    const isFullScreen: boolean = fullScreen || size === 'fullScreen'; //是否全屏
    const intl = useFormatMessage('Modal', localeJson);

    //处理cancel
    const handleCancel = () => {
        let isClose = onCancel?.();
        if (isClose === false) return;
        setOpenIn(false);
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
            fullScreen: 'paraui-modal-paper-fullscreen'
        };
        if (contentWidth || contentHeight || contentStyle)
            return {paper: 'paraui-modal-paper-auto paraui-modal-paper'};
        if (customizeSize || style)
            return {paper: 'paraui-modal-paper-customizesize'};
        if (isFullScreen)
            return {paper: sizeMap['fullScreen']};
        return {paper: sizeMap[size] + ' paraui-modal-paper'};
    };
    //自定义样式
    const getCStyle = () => {
        return {...customizeSize, ...style};
    };
    //自定义内容样式
    const getContentStyle = () => {
        return {width: contentWidth, height: contentHeight, ...contentStyle};
    };

    useEffect(() => {
        setOpenIn(open);
    }, [open]);

    //dialog header
    const renderHeader = () => {
        if (hideHeader) return null;
        if (header) return (
            <DialogTitle classes={{root: 'paraui-modal-title'}} disableTypography>
                {header}
            </DialogTitle>
        );
        return (
            <DialogTitle classes={{root: 'paraui-modal-title'}} disableTypography>
                <h3>{title}</h3>
                <Button.IconButton onClick={handleCancel}
                                   className={'paraui-modal-title-close'}
                                   variant={'outlined'}
                                   size={'small'}>
                    <CloseIcon/>
                </Button.IconButton>
            </DialogTitle>
        );
    };

    //dialog action
    const renderActions = () => {
        if (!showActions) return null;
        const okBtn = (
            <Button variant="contained"
                    size="medium"
                    onClick={handleOk}
                    {...okButtonProps}
            >
                {okText ?? intl({id: 'ok'})}
            </Button>
        );
        const cancelBtn = (
            showCancel && <Button variant="outlined"
                                  size="medium"
                                  onClick={handleCancel}
                                  {...cancelButtonProps}>
                {cancelText ?? intl({id: 'cancel'})}
            </Button>
        );

        const buttons: ReactNode[] = [cancelBtn, okBtn];
        if (typeof actions === 'function') {
            let btns = actions(buttons);
            return (
                <DialogActions className={'paraui-modal-actions'}>
                    {
                        Array.isArray(btns) ?
                            btns.map((btn: ReactNode, idx: number) =>
                                <React.Fragment key={idx}>{btn}</React.Fragment>)
                            : btns
                    }
                </DialogActions>
            );
        } else if (actions) {
            return (
                <DialogActions className={'paraui-modal-actions'}>
                    {actions}
                </DialogActions>
            );
        }
        return (
            <DialogActions className={'paraui-modal-actions'}>
                {buttons.map((btn: ReactNode, idx: number) => <React.Fragment key={idx}>{btn}</React.Fragment>)}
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
                PaperProps={{style: getCStyle(), elevation: 0}}
                classes={getPaperCls()}
        >
            {renderHeader()}
            <DialogContent className={'paraui-modal-content paraui-scrollbar-small'} style={getContentStyle()}>
                {children}
            </DialogContent>
            {renderActions()}
        </Dialog>
    );
};

export {Confirm};
export type {ConfirmObject};
export default Modal;

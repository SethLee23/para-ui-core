import React, {ReactNode} from 'react';
import Dialog from 'rc-dialog';
import Button, {ButtonProps} from '../Button';
import CloseIcon from "@para-ui/icons/Close";
import useFormatMessage from "../GlobalContext/useFormatMessage";
import localeJson from "../Modal/lang";
import {Confirm, ConfirmObject} from "./Confirm";
import clsx from 'clsx';
import './index.scss';

let mousePosition: { x: number; y: number } | null;

const getClickPosition = (e: MouseEvent) => {
    mousePosition = {
        x: e.pageX,
        y: e.pageY,
    };
    setTimeout(() => {
        mousePosition = null;
    }, 100);
};

// 只有点击事件支持从鼠标位置动画展开
if (window.document.documentElement) {
    document.documentElement.addEventListener('click', getClickPosition, true);
}

type ModalSize = 'sm' | 'md' | 'lg' | 'auto' | 'fullScreen';

export interface ModalProps {
    /** 对话框是否可见 */
    visible?: boolean;
    /** 打开 */
    open?: boolean;
    /** 确定按钮 loading */
    confirmLoading?: boolean;
    /** 标题 */
    title?: ReactNode;
    /** 内容 */
    children?: ReactNode;
    /** 对话框头部 */
    header?: ReactNode;
    /** 隐藏对话框头部 */
    hideHeader?: boolean;
    /** 底部操作栏 */
    actions?: ((buttons: ReactNode[]) => ReactNode[]) | ReactNode;
    /** 底部内容 */
    footer?: ((buttons: ReactNode[]) => ReactNode[]) | ReactNode;
    /** 是否显示actions */
    showActions?: boolean;
    /** 显示取消按钮 */
    showCancel?: boolean; //显示取消按钮
    /** 是否显示右上角的关闭按钮 */
    closable?: boolean;
    /** 点击确定回调 */
    onOk?: (e?: React.MouseEvent<HTMLElement>) => void;
    /** 点击模态框右上角叉、取消按钮,return false 不关闭 */
    onCancel?: (e?: React.MouseEvent<HTMLElement>) => boolean | void;
    afterClose?: () => void;
    /** 大小 */
    size?: ModalSize;
    /** 垂直居中 */
    centered?: boolean;
    /** 宽度 */
    width?: string | number;
    /** 确认按钮文字 */
    okText?: ReactNode;
    /** 确认按钮类型 */
    okType?: string;
    /** 取消按钮文字 */
    cancelText?: ReactNode;
    /** 点击蒙层是否允许关闭 */
    maskClosable?: boolean;
    disableBackdropClick?: boolean;
    /** 强制渲染 Modal */
    forceRender?: boolean;
    /** 确定按钮属性 */
    okButtonProps?: ButtonProps;
    /** 取消按钮属性 */
    cancelButtonProps?: ButtonProps;
    destroyOnClose?: boolean;
    style?: React.CSSProperties;
    wrapClassName?: string;
    maskTransitionName?: string;
    transitionName?: string;
    className?: string;
    getContainer?: string | HTMLElement | (() => HTMLElement) | false;
    zIndex?: number;
    bodyStyle?: React.CSSProperties;
    maskStyle?: React.CSSProperties;
    mask?: boolean;
    /** 是否支持键盘esc关闭 */
    keyboard?: boolean;
    disableEscapeKeyDown?: boolean;
    wrapProps?: any;
    closeIcon?: ReactNode;
    modalRender?: (node: ReactNode) => ReactNode;
    focusTriggerAfterClose?: boolean;
    /** 是否全屏 */
    fullScreen?: boolean;
    /** 自定义大小 */
    customizeSize?: React.CSSProperties;
    /** 内容宽度 */
    contentWidth?: number | string;
    /** 内容高度 */
    contentHeight?: number | string;
    /** 内容样式 */
    contentStyle?: React.CSSProperties;

    [name: string]: any;
}

//Modal
export const Modal: React.FC<ModalProps> = (props) => {
    const {
        open,
        visible = false,
        closeIcon,
        centered = true,
        focusTriggerAfterClose = true,
        title,
        footer,
        showActions = true,
        actions,
        header,
        hideHeader = false,
        showCancel = true,
        maskClosable = false,
        disableBackdropClick = true,
        keyboard = false,
        disableEscapeKeyDown = true,
        fullScreen,
        customizeSize,
        style,
        bodyStyle,
        contentWidth,
        contentHeight,
        contentStyle,
        size = 'md',
        children,
        closable = true,
        ...restProps
    } = props;

    const isFullScreen: boolean = fullScreen || size === 'fullScreen'; //是否全屏
    const intl = useFormatMessage('Modal', localeJson);

    const handleCancel = (e: React.SyntheticEvent) => {
        props.onCancel?.(e as any);
    };

    const handleOk = (e: React.MouseEvent<HTMLElement>) => {
        props.onOk?.(e);
    };
    //modal size class
    const makeSizeCls = () => {
        const sizeMap: Record<ModalSize, string> = {
            sm: 'paraui-modal-sm',
            md: 'paraui-modal-md',
            lg: 'paraui-modal-lg',
            auto: 'paraui-modal-auto',
            fullScreen: 'paraui-modal-fullscreen'
        };
        if (contentWidth || contentHeight || contentStyle) return;
        if (isFullScreen) return sizeMap['fullScreen'];
        return sizeMap[size];
    };

    //自定义样式
    const getCStyle = () => {
        return {...customizeSize, ...style};
    };
    //自定义内容样式
    const getContentStyle = () => {
        return {...bodyStyle, width: contentWidth, height: contentHeight, ...contentStyle};
    };
    //header
    const renderHeader = () => {
        if (hideHeader) return null;
        if (header) return header;
        //
        const closeNode = closable && (
            <Button.IconButton onClick={handleCancel}
                               className={'paraui-modal-close'}
                               variant={'outlined'}
                               size={'small'}>
                {closeIcon || <CloseIcon/>}
            </Button.IconButton>
        );
        return (
            <>
                {title}
                {closeNode}
            </>
        );
    };
    //footer
    const renderFooter = () => {
        if (!showActions) return null;
        const {okText, cancelText, okButtonProps, cancelButtonProps, confirmLoading = false} = props;
        const okBtn = (
            <Button variant="contained"
                    size="medium"
                    loading={confirmLoading}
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
        let tActions = actions ?? footer;
        if (typeof tActions === 'function') {
            let btns = tActions(buttons);
            return (
                <>
                    {
                        Array.isArray(btns) ?
                            btns.map((btn: ReactNode, idx: number) =>
                                <React.Fragment key={idx}>{btn}</React.Fragment>)
                            : btns
                    }
                </>
            );
        } else if (tActions) {
            return tActions;
        }
        return (
            <>
                {buttons.map((btn: ReactNode, idx: number) => <React.Fragment key={idx}>{btn}</React.Fragment>)}
            </>
        );
    };

    const prefixCls = 'paraui-modal';

    const makeWrapClassName = clsx(props.wrapClassName, {
        [`${prefixCls}-centered`]: centered
    });
    const makeModalClassName = clsx(props.className, 'paraui-scrollbar-small', makeSizeCls())

    return (
        <Dialog
            {...restProps}
            visible={open ?? visible}
            title={renderHeader()}
            footer={renderFooter()}
            style={getCStyle()}
            bodyStyle={getContentStyle()}
            prefixCls={prefixCls}
            className={makeModalClassName}
            wrapClassName={makeWrapClassName}
            mousePosition={mousePosition}
            onClose={handleCancel}
            closable={false}
            closeIcon={null}
            maskClosable={!disableBackdropClick || maskClosable}
            keyboard={!disableEscapeKeyDown || keyboard}
            focusTriggerAfterClose={focusTriggerAfterClose}
            transitionName={'paraui-modal-zoom'}
            maskTransitionName={'paraui-modal-fade'}
        >
            {children}
        </Dialog>
    );
};

export {Confirm};
export type {ConfirmObject};
export default Modal;

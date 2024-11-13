import React, { ReactNode } from 'react';
import Dialog from 'rc-dialog';
import Button, { ButtonProps } from '../Button';
import CloseIcon from '@para-ui/icons/Close';
import useFormatMessage from '../GlobalContext/useFormatMessage';
import localeJson from '../Modal/lang';
import { Confirm, ConfirmObject } from './Confirm';
import clsx from 'clsx';
import { $prefixCls } from '../GlobalContext/constant';
import AutoTips from '../AutoTips';
import './index.scss';

//鼠标位置内部使用
let mousePosition: { x: number; y: number } | null;
const getClickPosition = (e: MouseEvent) => {
    mousePosition = {
        x: e.pageX,
        y: e.pageY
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
    /** 关闭时是否销毁 */
    destroyOnClose?: boolean;
    /** style */
    style?: React.CSSProperties;
    /** 包裹classname */
    wrapClassName?: string;
    /** cls */
    className?: string;
    /** 渲染容器 */
    getContainer?: string | HTMLElement | (() => HTMLElement) | false;
    /** 设置z-index */
    zIndex?: number;
    /** body样式 */
    bodyStyle?: React.CSSProperties;
    /** mask样式 */
    maskStyle?: React.CSSProperties;
    /** 是否显示遮罩 */
    mask?: boolean;
    /** 是否支持键盘esc关闭 */
    keyboard?: boolean;
    disableEscapeKeyDown?: boolean;
    /** 右上角关闭图标 */
    closeIcon?: ReactNode;
    /** 自定义渲染对话框 */
    modalRender?: (node: ReactNode) => ReactNode;
    /** 对话框关闭后是否需要聚焦触发元素 */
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
export const Modal: React.FC<ModalProps> = props => {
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
        mask = true,
        ...restProps
    } = props;

    const isFullScreen: boolean = fullScreen || size === 'fullScreen'; //是否全屏
    const intl = useFormatMessage('Modal', localeJson);
    const prefixCls = `${$prefixCls}-modal`;

    //关闭回调
    const handleCancel = (e: React.SyntheticEvent) => {
        props.onCancel?.(e as any);
    };
    //确定回调
    const handleOk = (e: React.MouseEvent<HTMLElement>) => {
        props.onOk?.(e);
    };
    //modal size class
    const makeSizeCls = () => {
        const sizeMap: Record<ModalSize, string> = {
            sm: `${prefixCls}-sm`,
            md: `${prefixCls}-md`,
            lg: `${prefixCls}-lg`,
            auto: `${prefixCls}-auto`,
            fullScreen: `${prefixCls}-fullscreen`
        };
        if (contentStyle) return;
        if (isFullScreen) return sizeMap['fullScreen'];
        return sizeMap[size];
    };

    const makeSizeStyle = () => {
        if(!size) return
        if(size === 'fullScreen' || size === 'auto') return
        const sizeMap: Record<'sm' | 'md' | 'lg', React.CSSProperties> = {
            sm: {
                width: 430,
                maxHeight: 118
            },
            md: {
                width: 486,
                maxHeight: 478
            },
            lg: {
                width: 948,
                maxHeight: 478
            },
        };

        return sizeMap[size]
    }

    const getModalCls = () => {
        if (mask) return `${prefixCls}-with-mask`;
        return `${prefixCls}-without-mask`;
    };

    //自定义样式
    const getCStyle = () => {
        return { ...customizeSize, ...style };
    };

    //自定义内容样式
    const getContentStyle = () => {
        const {maxHeight, width} = makeSizeStyle() || {}

        return {
            // contentWidth 和 contentHeight 优先级总是最高
            maxHeight: contentHeight || maxHeight || 'calc(100vh - 142px)',
            width: contentWidth || width,
            height: contentHeight,
            // minHeight: contentHeight || 118,
            ...bodyStyle,
            ...contentStyle
        };
    };


    //header
    const renderHeader = () => {
        if (hideHeader) return null;
        if (header) return header;
        //
        const closeNode = closable && (
            <Button.IconButton
                onClick={handleCancel}
                className={`${prefixCls}-close`}
                variant={'outlined'}
                size={'small'}
            >
                {closeIcon || <CloseIcon className={`${prefixCls}-close-icon`} />}
            </Button.IconButton>
        );
        return (
            <>
                <AutoTips className={`${prefixCls}-title-text`}>{title}</AutoTips>
                {closeNode}
            </>
        );
    };
    //footer
    const renderFooter = () => {
        if (!showActions) return null;
        const { okText, cancelText, okButtonProps, cancelButtonProps, confirmLoading = false } = props;
        const okBtn = (
            <Button
                variant="contained"
                size="large"
                loading={confirmLoading}
                onClick={handleOk}
                {...okButtonProps}
            >
                {okText ?? intl({ id: 'ok' })}
            </Button>
        );
        const cancelBtn = showCancel && (
            <Button
                variant="outlined"
                size="large"
                onClick={handleCancel}
                {...cancelButtonProps}
            >
                {cancelText ?? intl({ id: 'cancel' })}
            </Button>
        );

        const buttons: ReactNode[] = [cancelBtn, okBtn];
        const tActions = actions ?? footer;
        if (typeof tActions === 'function') {
            const btns = tActions(buttons);
            return (
                <>
                    {Array.isArray(btns)
                        ? btns.map((btn: ReactNode, idx: number) => <React.Fragment key={idx}>{btn}</React.Fragment>)
                        : btns}
                </>
            );
        } else if (tActions) {
            return tActions;
        }
        return (
            <>
                {buttons.map((btn: ReactNode, idx: number) => (
                    <React.Fragment key={idx}>{btn}</React.Fragment>
                ))}
            </>
        );
    };

    //wrap cls
    const makeWrapClassName = clsx(props.wrapClassName, {
        [`${prefixCls}-centered`]: centered
    });
    //modal cls
    const makeModalClassName = clsx(props.className, `${$prefixCls}-scrollbar-small`, makeSizeCls(), getModalCls());

    return (
        <Dialog
            {...restProps}
            mask={mask}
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
            transitionName={`${prefixCls}-zoom`}
            maskTransitionName={`${prefixCls}-fade`}
        >
            {children}
        </Dialog>
    );
};

export { Confirm };
export type { ConfirmObject };
export default Modal;

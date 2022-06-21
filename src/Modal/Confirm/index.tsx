import React, {FunctionComponent, ReactNode} from "react";
import ReactDOM from 'react-dom';
import {Modal, Fade} from "@material-ui/core";
import CloseIcon from '@para-ui/icons/Close';
import SuccessOutlined from '@para-ui/icons/CheckCircleF';
import ErrorOutlined from '@para-ui/icons/CloseCircleF';
import InfoOutlined from '@para-ui/icons/WarningCircle';
import WarningCircleF from "@para-ui/icons/WarningCircleF";
import clsx from "clsx";
import Button, {ButtonProps} from "../../Button";
import {UUID} from '@paraview/lib';
import {getConfirmLocale} from '@para-ui/core/GlobalContext';
import './index.scss';

//confirm type
type ConfirmType = "success" | "info" | "error" | "warn" | "warning";

//confirm 内部属性
interface InternalConfirmProps {
    /**图标类型*/
    type?: ConfirmType; //图标类型
    /**打开*/
    open?: boolean; //打开confirm
    /**标题*/
    title?: ReactNode; //标题
    /**内容*/
    content?: ReactNode; //内容
    /**自定义图标*/
    icon?: ReactNode;//图标
    /**ok文本*/
    okText?: string; //ok 文本
    /**cancel文本*/
    cancelText?: string; //cancel 文本
    /**底部操作栏*/
    actions?: ReactNode;
    /**是否显示actions*/
    showActions?: boolean; //显actions
    /**确定回调*/
    onOk?: Function; //确定回调
    /**取消回调*/
    onCancel?: Function;//取消回调
    /**cls*/
    className?: string;//cls
    /**confirm 宽度*/
    width?: string | number; // 宽度
    /**显示取消按钮*/
    showCancel?: boolean; //显示取消按钮
    /**显示关闭按钮*/
    closable?: boolean; //显示右上角的关闭按钮
    /**禁用backdrop点击*/
    disableBackdropClick?: boolean;//禁用backdrop点击
    /**禁用esc键*/
    disableEscapeKeyDown?: boolean; //禁用esc键
    /**确定按钮属性*/
    okButtonProps?: ButtonProps; //确定按钮属性
    /**取消按钮属性*/
    cancelButtonProps?: ButtonProps; //取消按钮属性
    /**promise resolve*/
    resolveFn?: Function; //promise
    /**确定时回调*/
    callback?: Function; //确定时回调
    /**销毁方法*/
    destroy?: Function; //销毁
}

//图标
const iconMapping: Record<ConfirmType, ReactNode> = {
    "success": <SuccessOutlined/>,
    "warn": <WarningCircleF/>,
    "warning": <WarningCircleF/>,
    "error": <ErrorOutlined/>,
    "info": <InfoOutlined/>
};

//Confirm
export const InternalConfirm: FunctionComponent<InternalConfirmProps> = (props: InternalConfirmProps) => {
    const {
        type = 'warning',
        open = false,
        title,
        content,
        icon = null,
        okText,
        cancelText,
        onOk,
        onCancel,
        className,
        showCancel = true,
        closable = false,
        disableBackdropClick = true,
        disableEscapeKeyDown = true,
        okButtonProps,
        cancelButtonProps,
        resolveFn,
        callback,
        destroy,
        actions = null,
        showActions = true
    } = props;

    //取消
    const handleCancel = () => {
        onCancel?.();
        resolveFn?.(false);
        destroy?.();
    };
    //确认
    const handleOk = () => {
        onOk?.();
        resolveFn?.(true);
        callback?.();
        destroy?.();
    };
    //onClose callback
    const handleOnClose = (event?: object, reason?: string) => {
        if (!disableBackdropClick) handleCancel();
    };

    //render actions
    const renderActions = () => {
        if (!showActions) return null;
        if (actions) {
            return (
                <div className={'paraui-confirm-content-actions'}>
                    {actions}
                </div>
            );
        }
        return (
            <div className={'paraui-confirm-content-actions'}>
                {
                    showCancel && <Button
                        variant={'outlined'}
                        size={'small'}
                        onClick={handleCancel}
                        {...cancelButtonProps}>
                        {cancelText}
                    </Button>
                }
                <Button variant={'contained'}
                        size={'small'}
                        onClick={handleOk}
                        {...okButtonProps}>
                    {okText}
                </Button>
            </div>
        );
    };

    return (
        <Modal open={open}
               onClose={handleOnClose}
               closeAfterTransition
               BackdropProps={{timeout: 500}}
               disableEscapeKeyDown={disableEscapeKeyDown}
               disableAutoFocus={true}
               className={clsx('paraui-confirm', className)}
        >
            <Fade in={open}>
                <div className={'paraui-confirm-wrapper'}>
                    <div className={'paraui-confirm-content'}>
                        {
                            closable && <Button.IconButton
                                variant={'outlined'}
                                size={'small'}
                                className={'paraui-confirm-content-close'}
                                onClick={handleCancel}>
                                <CloseIcon/>
                            </Button.IconButton>
                        }
                        <span className={clsx('paraui-confirm-content-icon', `paraui-confirm-content-icon--${type}`)}>
                            {icon || iconMapping[type]}
                        </span>
                        <div className={'paraui-confirm-content-body'}>
                            {title && <span className={'paraui-confirm-body-title'}>{title}</span>}
                            <div className={'paraui-confirm-body-desc'}>{content}</div>
                        </div>
                        {renderActions()}
                    </div>
                </div>
            </Fade>
        </Modal>
    );
};

//confirm 属性
type ConfirmProps = Omit<InternalConfirmProps, 'open' | 'resolveFn' | 'destroy' | 'callback'> & { uuid?: string };

interface ConfirmFn {
    (config: ConfirmProps | string, callback?: Function): void | Promise<any>;
}

//confirm 对象方法
export interface ConfirmObject {
    info: ConfirmFn;
    warn: ConfirmFn;
    error: ConfirmFn;
    success: ConfirmFn;
    destroyAll?: (uuid?: string) => void;
}

//销毁方法map
const $destroyFnsMap = new Map<string, () => void>();

//confirm
const confirm = (props: ConfirmProps, resolveFn?: Function, callback?: Function) => {
    const box: HTMLElement = document.createElement('div');
    const uuid = props.uuid || UUID();
    if (props.uuid)
        box.setAttribute('data-confirm-cid', props.uuid);
    document.body.appendChild(box);
    //销毁组件
    const destroy = () => {
        const unmountResult = ReactDOM.unmountComponentAtNode(box);
        if (unmountResult && box.parentNode) {
            box.parentNode.removeChild(box);
        }
        $destroyFnsMap.delete(uuid);
    };
    $destroyFnsMap.set(uuid, destroy);

    //渲染组件
    setTimeout(() => {
        const runtimeLocale = getConfirmLocale();

        ReactDOM.render(
            <InternalConfirm {...props}
                             okText={props.okText ?? runtimeLocale.ok}
                             cancelText={props.cancelText ?? runtimeLocale.cancel}
                             open={true}
                             resolveFn={resolveFn}
                             callback={callback}
                             destroy={destroy}/>,
            box
        );
    });

};

//promise factory
const promiseFactory = (config: ConfirmProps | string, type: ConfirmType, callback?: Function): Promise<any> => {
    let opts: ConfirmProps = {type};
    if (typeof config === 'string')
        opts.content = config;
    else
        opts = {...config, type};
    return new Promise((resolve) => {
        confirm(opts, resolve, callback);
    });
};

//销毁弹框
const destroyAllConfirm = (uuid?: string) => {
    if (uuid) {
        let close = $destroyFnsMap.get(uuid);
        if (close) close();
        $destroyFnsMap.delete(uuid);
        return;
    }
    $destroyFnsMap.forEach((close: Function) => {
        if (close) close();
    });
    $destroyFnsMap.clear();
};

export const Confirm: ConfirmObject = {
    info: (config: ConfirmProps | string, callback?: Function) => promiseFactory(config, 'info', callback),
    warn: (config: ConfirmProps | string, callback?: Function) => promiseFactory(config, 'warn', callback),
    error: (config: ConfirmProps | string, callback?: Function) => promiseFactory(config, 'error', callback),
    success: (config: ConfirmProps | string, callback?: Function) => promiseFactory(config, 'success', callback),
    destroyAll: destroyAllConfirm
};

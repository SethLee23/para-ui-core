import React, { ReactElement } from "react";
import ParaModal, { ModalProps } from '../Modal';
import { JsxElement } from "typescript";
import clsx from "clsx";

import './index.scss';

/**
* 弹窗配置
*/
export interface modalOptions extends ModalProps {
    /**
    * 非正常关闭仍然返回true
    */
    disCatchOnCancel?: boolean;
    /**
    * 模态框大小
    */
    size?: 'sm' | 'md' | 'lg' | 'auto' | 'fullScreen';
    /**
    * 模态框标题
    */
    title?: string;
    context?: ReactElement | JsxElement;
    /**
    * 内容
    */
    content?: ReactElement | JsxElement;
    /**
    * 检查方法，根据返回值判断是否关闭模态框
    */
    checkFunction?: () => boolean | Promise<boolean> ;
    /**
    * 获得关闭模态框方法
    */
    getClose?: (close: Function) => void;
    /**
    * 模态框其他配置
    */
    ModalProps?: ModalProps
}


interface DialogProps extends modalOptions {
    /**
    * 模态框状态
    */
    open: boolean;
    /**
    * 提交方法
    */
    onSubmit: (idx: number) => void;
    /**
    * 关闭方法
    */
    onClose: (idx: number) => void;
    /**
    * 模态框组下标
    */
    listIndex: number;
}

export const FDialog: React.FC<DialogProps> = (props) => {
    const {
        open,
        title,
        size,
        context,
        content,
        onSubmit,
        onClose,
        getClose,
        listIndex,
        ModalProps
    } = props;
    /**
    * 外部想要单独关闭弹窗传出
    */
    React.useEffect(() => {
        getClose && getClose(() => onClose(listIndex));
    }, [getClose, listIndex, onClose]);
    return (
        <ParaModal
            {...ModalProps}
            className={clsx('function-modal', !size && 'function-modal-default')}
            open={open}
            title={title}
            onCancel={() => onClose(listIndex)}
            onOk={() => onSubmit(listIndex)}
            size={size || 'md'}
            children={content || context}
            okButtonProps={{
                onClick: () => onSubmit(listIndex)
            }}
            cancelButtonProps={{
                onClick: () => onClose(listIndex)
            }}
        />
    );
};

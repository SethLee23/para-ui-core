/**
 * @author zhanzl
 * @date 2021/08/13
 * @description 函数式弹窗组件
 */
import React from 'react';
import { FDialog, modalOptions } from './dialog';
/**
 * 创建模态框的上下文
 */
const FunctionModalContext = React.createContext<(options: modalOptions) => Promise<boolean>>(Promise.reject);

/**
 * promise 对象接口
 */
type PromiseProps = {
    resolve: (value: boolean | PromiseLike<boolean>) => void;
    reject: (reason?: any) => void;
};

/**
 * 弹出框组件
 * @param context 主体内容
 * @param title 弹出框标题
 * @param hideClose 隐藏右上角关闭图标 boolean 默认 false
 * @param checkFunction 检查方法，返回 boolean 值，true则关闭弹窗，false反之
 **/
export const useModal = () => React.useContext(FunctionModalContext);
let setState: Function;
/**
 * 函数弹窗组件Provider
 */
export const FunctionModalProvider = ({ children }: any) => {
    // 模态框组 配置
    const [confirmationState, setConfirmationState] = React.useState<Array<modalOptions>>([]);
    // 传出设置模态框数组hook，用于关闭所有弹窗
    setState = () => {
        setConfirmationState([]);
        awaitingPromiseRef.current = [];
    };
    // 存储每个模态框的 promise 方法
    const awaitingPromiseRef = React.useRef<Array<PromiseProps>>([]);
    /**
     * 模态框初始化方法
     * @param options 模态框配置
     * @return 返回一个promise 用于外部判断弹窗状态
     */
    const openConfirmation = (options: modalOptions): Promise<boolean> => {
        setConfirmationState(pre => {
            pre.push(options);
            return [...pre];
        });
        return new Promise<boolean>((resolve, reject) => {
            awaitingPromiseRef.current.push({ resolve, reject });
        });
    };
    /**
     * 模态框关闭方法
     * @param idx 模态框在模态框数组里的下标，用于拿到对应的配置 和 promise
     * @description 关闭后会清空相关配置
     */
    const handleClose = (idx: number) => {
        // 是否有禁用取消停止功能的配置
        if (confirmationState[idx] && !confirmationState[idx].disCatchOnCancel && awaitingPromiseRef.current[idx]) {
            awaitingPromiseRef.current[idx].resolve(false);
        } else if (awaitingPromiseRef.current[idx]) {
            awaitingPromiseRef.current[idx].resolve(true);
        }
        hideDialog(idx);
        deleteOption(idx);
    };
    /**
     * 模态框确定触发的方法
     * @param idx 模态框在模态框数组里的下标，用于拿到对应的配置 和 promise
     */
    const handleSubmit = async (idx: number) => {
        const checkFuc = confirmationState && confirmationState[idx] && confirmationState[idx].checkFunction;
        let jude = true;
        // 判断是否有检查方法，如果有则先执行检查方法
        if (checkFuc) jude = await checkFuc();
        //根据是否有检查方法 或 检查方法的返回值判断是否关闭弹窗
        if (!jude) return;
        hideDialog(idx);
        const pRef = awaitingPromiseRef.current[idx];
        deleteOption(idx, pRef);
    };
    /**
     * 删除模态框配置，promise 执行成功操作
     * @param pRef 模态框的promise
     * @param idx 模态框在模态框组里的下标
     */
    const deleteOption = (idx: number, pRef?: PromiseProps) => {
        setTimeout(() => {
            pRef && pRef.resolve(true);
            setConfirmationState(pre => {
                pre.splice(idx, 1);
                awaitingPromiseRef.current.splice(idx, 1);
                return [...pre];
            });
        }, 200);
    };
    /**
     * 隐藏模态框对应的dom
     * @param idx 模态框在模态框数组里的下标
     * @desc 解决异步导致的闪烁问题
     */
    const hideDialog = (idx: number) => {
        const dialogEl = document.querySelectorAll('.function-modal .MuiDialog-container')[idx] as HTMLElement;
        if (dialogEl) dialogEl.style.opacity = '0';
    };
    return (
        <>
            <FunctionModalContext.Provider
                value={openConfirmation}
                children={children}
            />
            {confirmationState &&
                confirmationState.map((option, idx) => {
                    return (
                        <FDialog
                            key={`modal-item-${idx}`}
                            listIndex={idx}
                            open={Boolean(option)}
                            onSubmit={handleSubmit}
                            onClose={handleClose}
                            {...option}
                        />
                    );
                })}
        </>
    );
};
export const useClose = () => {
    return setState;
};

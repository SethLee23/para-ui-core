/**
 * @author yaoxue
 * @date 2024/08/22
 * @description 状态管理
 */
import React, { ReactNode, useMemo, useContext } from 'react';
import Loading from '@para-ui/icons/Loading';
import CheckCircleF from '@para-ui/icons/CheckCircleF';
import CloseCircleF from '@para-ui/icons/CloseCircleF';
import WarningCircleF from '@para-ui/icons/WarningCircleF';
import classNames from 'classnames';
import type { Meta } from 'rc-field-form/lib/interface';
import type { ValidateStatus } from './index';
import { FormItemInputContext } from '../context';
import type { FormItemStatusContextProps } from '../context';
import { getStatus } from '../util';

const iconMap = {
    success: CheckCircleF, // 成功
    warning: WarningCircleF, // 警告
    error: CloseCircleF, // 错误
    validating: Loading // 验证中
};

interface StatusProviderProps {
    children?: ReactNode; // 子组件
    validateStatus?: ValidateStatus; // 验证状态
    prefixCls?: string; // 前缀
    meta: Meta; // 表单数据
    errors: ReactNode[]; // 错误信息
    warnings: ReactNode[]; // 警告信息
    hasFeedback?: boolean; // 是否显示反馈图标
    noStyle?: boolean; // 是否不使用样式
}

function StatusProvider({
    children,
    errors,
    warnings,
    hasFeedback,
    validateStatus,
    prefixCls,
    meta,
    noStyle
}: StatusProviderProps) {
    // 合并验证状态
    const mergedValidateStatus = getStatus(errors, warnings, meta, null, !!hasFeedback, validateStatus);
    const {
        isFormItemInput: parentIsFormItemInput, // 是否是FormItemInput
        status: parentStatus, // 状态
        hasFeedback: parentHasFeedback, // 是否有反馈
        feedbackIcon: parentFeedbackIcon // 反馈图标
    } = useContext(FormItemInputContext);

    /**
     * 表单项状态上下文
     */
    const formItemStatusContext = useMemo<FormItemStatusContextProps>(() => {
        let feedbackIcon: ReactNode; // 反馈图标

        if (hasFeedback) {
            // 根据验证状态获取图标
            const IconNode = mergedValidateStatus && iconMap[mergedValidateStatus];

            feedbackIcon = IconNode ? (
                <span
                    className={classNames(
                        `${prefixCls}-feedback-icon`,
                        `${prefixCls}-feedback-icon-${mergedValidateStatus}`
                    )}
                >
                    <IconNode />
                </span>
            ) : null;
        }

        // 表单项状态上下文
        const context: FormItemStatusContextProps = {
            status: mergedValidateStatus || '',
            errors,
            warnings,
            hasFeedback: !!hasFeedback,
            feedbackIcon,
            isFormItemInput: true
        };

        // noStyle使用父级状态
        if (noStyle) {
            context.status = (mergedValidateStatus ?? parentStatus) || '';
            context.isFormItemInput = parentIsFormItemInput;
            context.hasFeedback = !!(hasFeedback ?? parentHasFeedback);
            context.feedbackIcon = hasFeedback !== undefined ? context.feedbackIcon : parentFeedbackIcon;
        }

        return context;
    }, [mergedValidateStatus, hasFeedback, noStyle, parentIsFormItemInput, parentStatus]);

    return <FormItemInputContext.Provider value={formItemStatusContext}>{children}</FormItemInputContext.Provider>;
}

export default StatusProvider;

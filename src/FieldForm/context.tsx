import React, { FC, ReactElement, createContext, Key, ReactNode } from 'react';
import { FormProvider as RcFormProvider } from 'rc-field-form';
import type { FormProviderProps as RcFormProviderProps } from 'rc-field-form/lib/FormContext';
import type { Meta, ValidateMessages } from 'rc-field-form/lib/interface';
import omit from 'rc-util/lib/omit';
import type { FormLabelAlign } from './interface';
import type { FormInstance, FormLayout } from './Form';
import type { ValidateStatus } from './FieldFormItem';

// 表单上下文
export const FormProvider: FC<RcFormProviderProps> = props => {
    const providerProps = omit(props, ['prefixCls' as any]);

    return <RcFormProvider {...providerProps} />;
};

// 表单上下文-设置顶部表单样式并传递给表单项使用
export interface FormContextProps {
    name?: string; // 表单名称
    labelAlign?: FormLabelAlign; // 标签对齐方式
    labelWrap?: boolean; // 标签换行
    labelWidth?: number | string; // 标签宽度
    labelMaxWidth?: number | string; // 标签最大宽度
    layout: FormLayout; // 表单布局
    colon?: boolean; // 是否显示冒号
    itemRef: (name: (string | number)[]) => (node: ReactElement) => void; // 表单项引用
    form?: FormInstance; // 表单实例
    prefixCls?: string; // 表单样式前缀
    disabled?: boolean; // 是否禁用
}
export const FormContext = createContext<FormContextProps>({
    labelAlign: 'left',
    layout: 'vertical',
    itemRef: (() => {}) as any
});

// noStyle 表单项上下文。用于错误收集
export type ReportMetaChange = (meta: Meta, uniqueKeys: Key[]) => void;
export const NoStyleItemContext = createContext<ReportMetaChange | null>(null);

// 表单项输入框状态上下文
export interface FormItemStatusContextProps {
    isFormItemInput?: boolean; // 是否是表单项输入框
    status?: ValidateStatus; // 验证状态
    errors?: ReactNode[]; // 错误消息
    warnings?: ReactNode[]; // 警告消息
    hasFeedback?: boolean; // 是否显示反馈图标
    feedbackIcon?: ReactNode; // 反馈图标
}
export const FormItemInputContext = createContext<FormItemStatusContextProps>({});

// 验证消息上下文
export const ValidateMessagesContext = createContext<ValidateMessages | undefined>(undefined);

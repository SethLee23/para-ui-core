import React, { FC, ReactElement, createContext, Key } from 'react';
import { FormProvider as RcFormProvider } from 'rc-field-form';
import type { FormProviderProps as RcFormProviderProps } from 'rc-field-form/lib/FormContext';
import type { Meta } from 'rc-field-form/lib/interface';
import type { FormLabelAlign } from './interface';
import type { FormInstance, FormLayout } from './Form';

export const FormProvider: FC<RcFormProviderProps> = props => {
    return <RcFormProvider {...props} />;
};

// 表单上下文-设置顶部表单样式并传递给表单项使用
export interface FormContextProps {
    layout: FormLayout;
    name?: string;
    colon?: boolean;
    labelAlign?: FormLabelAlign;
    labelWrap?: boolean;
    itemRef: (name: (string | number)[]) => (node: ReactElement) => void;
    form?: FormInstance;
    prefixCls?: string;
}

export const FormContext = createContext<FormContextProps>({
    labelAlign: 'left',
    layout: 'vertical',
    itemRef: (() => {}) as any
});

// noStyle 表单项上下文。用于错误收集
export type ReportMetaChange = (meta: Meta, uniqueKeys: Key[]) => void;
export const NoStyleItemContext = createContext<ReportMetaChange | null>(null);

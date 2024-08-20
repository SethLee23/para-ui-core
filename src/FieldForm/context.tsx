import React, { FC, createContext } from 'react';
import { FormProvider as RcFormProvider } from 'rc-field-form';
import type { FormProviderProps as RcFormProviderProps } from 'rc-field-form/lib/FormContext';
import type { FormLabelAlign } from './interface';
import type { FormInstance } from './Form';

export const FormProvider: FC<RcFormProviderProps> = props => {
    return <RcFormProvider {...props} />;
};

// 表单上下文-设置顶部表单样式并传递给表单项使用
export interface FormContextProps {
    vertical: boolean;
    name?: string;
    colon?: boolean;
    labelAlign?: FormLabelAlign;
    labelWrap?: boolean;
    itemRef: (name: (string | number)[]) => (node: React.ReactElement) => void;
    form?: FormInstance;
}

export const FormContext = createContext<FormContextProps>({
    labelAlign: 'left',
    vertical: true,
    itemRef: (() => {}) as any
});

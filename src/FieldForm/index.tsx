/**
 * @author yaoxue
 * @date 2024/08/19
 * @description 表单
 */
import React from 'react';
import { FormProvider } from './context';
import InternalForm, { useForm, useWatch } from './Form';
import type { FormInstance, FormProps } from './Form';
import ErrorList from './ErrorList';
import type { ErrorListProps } from './ErrorList';
import Item from './FieldFormItem';
import type { FormItemProps } from './FieldFormItem';
import useFormInstance from './hooks/useFormInstance';

import './index.scss';

type InternalFormType = typeof InternalForm;

type CompoundedComponent = InternalFormType & {
    useForm: typeof useForm;
    useFormInstance: typeof useFormInstance;
    useWatch: typeof useWatch;
    Item: typeof Item;
    // List: typeof List;
    ErrorList: typeof ErrorList;
    Provider: typeof FormProvider;
};

const FieldForm = InternalForm as CompoundedComponent;

FieldForm.Item = Item;
FieldForm.ErrorList = ErrorList;
FieldForm.useForm = useForm;
FieldForm.useFormInstance = useFormInstance;
FieldForm.useWatch = useWatch;

export type { ErrorListProps, FormInstance, FormItemProps, FormProps };

export default FieldForm;

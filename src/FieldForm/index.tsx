/**
 * @author yaoxue
 * @date 2024/08/19
 * @description 表单
 */
import React from 'react';
import InternalForm, { useForm } from './Form';
import { FormProvider } from './context';
import Item from './FieldFormItem';

import './index.scss';

type InternalFormType = typeof InternalForm;

type CompoundedComponent = InternalFormType & {
    useForm: typeof useForm;
    // useFormInstance: typeof useFormInstance;
    // useWatch: typeof useWatch;
    Item: typeof Item;
    // List: typeof List;
    // ErrorList: typeof ErrorList;
    Provider: typeof FormProvider;
};

const FieldForm = InternalForm as CompoundedComponent;

FieldForm.Item = Item;
FieldForm.useForm = useForm;

export default FieldForm;

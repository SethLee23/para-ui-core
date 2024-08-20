/**
 * @author yaoxue
 * @date 2024/08/19
 * @description 表单
 */
import React from 'react';
import InternalForm, { useForm } from './Form';
import { FormProvider } from './context';
import Item from './FieldFormItem';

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

const Form = InternalForm as CompoundedComponent;

Form.Item = Item;
Form.useForm = useForm;

export default Form;

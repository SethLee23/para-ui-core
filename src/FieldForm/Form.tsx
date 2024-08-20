/**
 * @author yaoxue
 * @date 2024/08/19
 * @description 表单
 */
import React, {
    forwardRef,
    ForwardRefRenderFunction,
    PropsWithChildren,
    RefAttributes,
    ReactElement,
    FC,
    useMemo,
    useRef
} from 'react';
import classNames from 'classnames';
import RcFieldForm, { Field } from 'rc-field-form';
import type { FormProps as RcFormProps } from 'rc-field-form/lib/Form';
import type { FormRef, InternalNamePath, ValidateErrorEntity } from 'rc-field-form/lib/interface';
import { $prefixCls } from '../GlobalContext/constant';
import type { FormLabelAlign } from './interface';
import type { FormInstance } from './hooks/useForm';
import useForm from './hooks/useForm';
import type { FormContextProps } from './context';
import { FormProvider, FormContext } from './context';

export type FormLayout = 'horizontal' | 'inline' | 'vertical';
export type FormItemLayout = 'horizontal' | 'vertical';

export interface FormProps<Values = any> extends Omit<RcFormProps<Values>, 'form'> {
    colon?: boolean;
    name?: string;
    layout?: FormLayout;
    labelAlign?: FormLabelAlign;
    labelWrap?: boolean;
    form?: FormInstance<Values>;
    disabled?: boolean;
}
export interface FieldFormProps {}

const InternalForm: ForwardRefRenderFunction<FormRef, FormProps> = (props, ref) => {
    const {
        className,
        disabled,
        form,
        colon,
        labelAlign,
        labelWrap,
        layout = 'vertical',
        onFinishFailed,
        name,
        style,
        ...restFormProps
    } = props;
    const [wrapForm] = useForm(form);
    const { __INTERNAL__ } = wrapForm as any; // todo

    __INTERNAL__.name = name;

    const formContextValue = useMemo<FormContextProps>(
        () => ({
            name,
            labelAlign,
            labelWrap,
            vertical: layout === 'vertical',
            colon,
            itemRef: __INTERNAL__.itemRef,
            form: wrapForm
        }),
        [name, labelAlign, layout, wrapForm]
    );
    const nativeElementRef = useRef<FormRef>(null);

    React.useImperativeHandle(ref, () => ({
        ...wrapForm,
        nativeElement: nativeElementRef.current?.nativeElement
    }));

    /**
     * 表单提交失败
     */
    const onInternalFinishFailed = (errorInfo: ValidateErrorEntity) => {
        onFinishFailed?.(errorInfo);
        // TODO: 滚动到第一个错误的位置
    };

    return (
        <FormProvider>
            <FormContext.Provider value={formContextValue}>
                <RcFieldForm
                    id={name}
                    {...restFormProps}
                    name={name}
                    onFinishFailed={onInternalFinishFailed}
                    form={wrapForm}
                    ref={nativeElementRef}
                    className={classNames(className, `${$prefixCls}-field-form`)}
                />
            </FormContext.Provider>
        </FormProvider>
    );
};

const FieldForm = forwardRef<FormRef, FormProps>(InternalForm) as (<Values = any>(
    props: PropsWithChildren<FormProps<Values>> & RefAttributes<FormRef<Values>>
) => ReactElement) &
    Pick<FC, 'displayName'>;

export { useForm, type FormInstance };

export default FieldForm;

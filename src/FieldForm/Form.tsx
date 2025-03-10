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
    useRef,
    useEffect,
    useState,
    useContext,
    ReactNode,
    useImperativeHandle
} from 'react';
import classNames from 'classnames';
import RcFieldForm, { useWatch } from 'rc-field-form';
import type { FormProps as RcFormProps } from 'rc-field-form/lib/Form';
import type { FormRef, ValidateErrorEntity } from 'rc-field-form/lib/interface';
import { $prefixCls } from '../GlobalContext/constant';
import type { FormLabelAlign } from './interface';
import type { FormInstance } from './hooks/useForm';
import useForm from './hooks/useForm';
import type { FormContextProps } from './context';
import { FormProvider, FormContext } from './context';
import type { FeedbackIcons } from './FieldFormItem';

import { defaultValidateMessages } from './lang';
import GlobalContext from '../GlobalContext';

export type RequiredMark = boolean | 'optional' | ((labelNode: ReactNode, info: { required: boolean }) => ReactNode);
export type FormLayout = 'horizontal' | 'vertical'; // 表单布局
export type FormItemLayout = 'horizontal' | 'vertical'; // 表单项布局
export interface FormProps<Values = any> extends Omit<RcFormProps<Values>, 'form'> {
    colon?: boolean; // 是否显示label后面的冒号
    name?: string; // 表单名称，会作为表单字段 id 前缀使用
    layout?: FormLayout; // 表单布局
    labelAlign?: FormLabelAlign; // label文本对齐方式
    labelWrap?: boolean; // label换行
    labelWidth?: number | string; // label宽度
    form?: FormInstance<Values>; // 表单实例
    feedbackIcons?: FeedbackIcons;
    disabled?: boolean; // 表单是否禁用
    requiredMark?: RequiredMark;
    size?: 'small' | 'medium' | 'large'; // 表单大小
}

const prefixCls = `${$prefixCls}-field-form`; // 表单样式前缀
const InternalForm: ForwardRefRenderFunction<FormRef, FormProps> = (props, ref) => {
    const {
        className,
        disabled,
        form,
        colon,
        labelAlign,
        labelWidth,
        labelWrap,
        layout = 'vertical',
        onFinishFailed,
        name,
        style,
        size,
        ...restFormProps
    } = props;
    const [labelMaxWidth, setLabelMaxWidth] = useState<number>(0); // 表单项中label最大的宽度

    const { language } = useContext(GlobalContext); // 语言
    const validateMessages = useMemo(
        () => defaultValidateMessages[(language as keyof typeof defaultValidateMessages) || 'zh'],
        [language]
    ); // 校验信息

    const [wrapForm] = useForm(form);
    const { __INTERNAL__ } = wrapForm as any; // TODO
    __INTERNAL__.name = name;

    const nativeElementRef = useRef<FormRef>(null); // 表单ref
    useImperativeHandle(ref, () => ({
        ...wrapForm,
        nativeElement: nativeElementRef.current?.nativeElement
    }));

    /**
     * 表单提交失败 TODO: 滚动到第一个错误的位置
     */
    const onInternalFinishFailed = (errorInfo: ValidateErrorEntity) => {
        onFinishFailed?.(errorInfo);
    };

    /**
     * 获取表单项中label最大的宽度
     * @param $form 表单ref
     */
    const getLabelWidth = ($form: HTMLElement | undefined) => {
        if (!$form) return;

        const $formItemList = $form.querySelectorAll(`.${prefixCls}-item`);
        let curLabelMaxWidth: number = 0;

        $formItemList?.forEach(div => {
            const $label = div.querySelector('label');

            if ($label) {
                const curLabelWidth = $label.offsetWidth;

                curLabelMaxWidth = Math.max(curLabelMaxWidth, curLabelWidth);
            }
        });

        setLabelMaxWidth(curLabelMaxWidth);
    };

    useEffect(() => {
        const timer = setTimeout(() => {
            getLabelWidth(nativeElementRef.current?.nativeElement);
        }, 0);

        return () => clearTimeout(timer);
    }, []);

    // 表单上下文
    const formContextValue = useMemo<FormContextProps>(
        () => ({
            name,
            labelAlign,
            labelWrap: labelWidth ? labelWrap : false,
            labelWidth: labelWidth || labelMaxWidth,
            labelMaxWidth: labelMaxWidth,
            layout,
            colon,
            itemRef: __INTERNAL__.itemRef,
            form: wrapForm,
            prefixCls,
            disabled,
            size
        }),
        [name, labelAlign, layout, colon, wrapForm, disabled, labelMaxWidth, labelWidth, size]
    );

    return (
        <FormProvider validateMessages={validateMessages}>
            <FormContext.Provider value={formContextValue}>
                <RcFieldForm
                    id={name}
                    {...restFormProps}
                    name={name}
                    onFinishFailed={onInternalFinishFailed}
                    form={wrapForm}
                    ref={nativeElementRef}
                    className={classNames(className, prefixCls)}
                    style={{ ...style }}
                />
            </FormContext.Provider>
        </FormProvider>
    );
};

const FieldForm = forwardRef<FormRef, FormProps>(InternalForm) as (<Values = any>(
    props: PropsWithChildren<FormProps<Values>> & RefAttributes<FormRef<Values>>
) => ReactElement) &
    Pick<FC, 'displayName'>;

export { useForm, useWatch, type FormInstance };

export default FieldForm;

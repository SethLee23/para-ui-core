/**
 * @author yaoxue
 * @date 2024/08/21
 * @description 表单项输入框
 */
import React, { ReactNode, useContext, useMemo } from 'react';
import type { ValidateStatus } from './FieldFormItem';
import ErrorList from './ErrorList';
import { FormContext } from './context';

interface FormItemInputMiscProps {
    children: ReactNode;
    errors: ReactNode[];
    warnings: ReactNode[];
    marginBottom?: number | null;
}

export interface FormItemInputProps {
    extra?: ReactNode;
    status?: ValidateStatus;
    help?: ReactNode;
    fieldId?: string;
}

const FormItemInput: React.FC<FormItemInputProps & FormItemInputMiscProps> = props => {
    const { children, errors, warnings, status, help } = props;
    const formContext = useContext(FormContext); // 获取父级 FormItem 信息
    // 子 FormItem 信息
    const subFormContext = useMemo(() => ({ ...formContext }), [formContext]);

    return (
        <FormContext.Provider value={subFormContext}>
            <div className={`${subFormContext.prefixCls}-content`}>
                <div className={`${subFormContext.prefixCls}-control-input`}>
                    <div className={`${subFormContext.prefixCls}-control-input-content`}>{children}</div>
                </div>
                {errors.length || warnings.length ? (
                    <ErrorList
                        className={`${subFormContext.prefixCls}-errors`}
                        errors={errors}
                        warnings={warnings}
                        help={help}
                        helpStatus={status}
                    />
                ) : null}
                {/* {extraDom} */}
            </div>
        </FormContext.Provider>
    );
};

export default FormItemInput;

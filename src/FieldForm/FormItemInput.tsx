/**
 * @author yaoxue
 * @date 2024/08/21
 * @description 表单项输入框
 */
import React, { FC, ReactNode, useContext, useMemo } from 'react';
import classNames from 'classnames';
import type { ValidateStatus } from './FieldFormItem';
import ErrorList from './ErrorList';
import { FormContext } from './context';

interface FormItemInputMiscProps {
    children: ReactNode; // 子元素
    errors: ReactNode[]; // 错误信息
    warnings: ReactNode[]; // 警告信息
}

export interface FormItemInputProps {
    status?: ValidateStatus; // 校验状态
    help?: ReactNode; // 帮助信息
    fieldId?: string; // 字段ID
}

const FormItemInput: FC<FormItemInputProps & FormItemInputMiscProps> = props => {
    const { fieldId, children, errors, warnings, status, help } = props;
    const formContext = useContext(FormContext); // 获取父级 FormItem 信息
    // 子 FormItem 信息
    const subFormContext = useMemo(() => ({ ...formContext }), [formContext]);

    return (
        <FormContext.Provider value={subFormContext}>
            <div
                className={classNames(
                    `${subFormContext.prefixCls}-content`,
                    `${subFormContext.prefixCls}-content__${fieldId}`
                )}
            >
                <div className={`${subFormContext.prefixCls}-control-input`}>
                    <div className={`${subFormContext.prefixCls}-control-input-content`}>{children}</div>
                </div>
                <ErrorList
                    className={`${subFormContext.prefixCls}-errors`}
                    errors={errors}
                    warnings={warnings}
                    help={help}
                    helpStatus={status}
                />
            </div>
        </FormContext.Provider>
    );
};

export default FormItemInput;

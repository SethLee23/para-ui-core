/**
 * @author yaoxue
 * @date 2024/08/21
 * @description 表单项输入框
 */
import React, { FC, ReactNode, useContext } from 'react';
import classNames from 'classnames';
import type { ValidateStatus } from './FieldFormItem';
import ErrorList from './ErrorList';
import { FormContext } from './context';

interface FormItemInputMiscProps {
    children: ReactNode; // 子元素
    errors: ReactNode[]; // 错误信息
    warnings: ReactNode[]; // 警告信息
    marginBottom?: number | null;
    onErrorVisibleChanged?: (visible: boolean) => void;
    hideError?: boolean;
    noSpacing?: boolean;
}

export interface FormItemInputProps {
    status?: ValidateStatus; // 校验状态
    helperText?: ReactNode; // 提示文案
    fieldId?: string; // 字段ID
}

const FormItemInput: FC<FormItemInputProps & FormItemInputMiscProps> = props => {
    const {
        fieldId,
        children,
        errors,
        warnings,
        status,
        helperText,
        marginBottom,
        onErrorVisibleChanged,
        hideError,
        noSpacing = false
    } = props;
    const { prefixCls } = useContext(FormContext); // 获取 Form context

    return (
        <div
            className={classNames(`${prefixCls}-content`, {
                [`${prefixCls}-content__${fieldId}`]: fieldId,
                ['has-spacing']: !noSpacing,
                ['has-helper-text']:
                    !hideError &&
                    !!(errors.length || warnings.length || (helperText && (status === 'error' || status === 'warning')))
            })}
        >
            <div className={`${prefixCls}-control-input`}>
                <div className={`${prefixCls}-control-input-content`}>{children}</div>
            </div>
            <div className={`${prefixCls}-helper-text`}>
                {!hideError &&
                (marginBottom !== null ||
                    errors.length ||
                    warnings.length ||
                    (helperText && (status === 'error' || status === 'warning'))) ? (
                    <>
                        <ErrorList
                            errors={errors}
                            warnings={warnings}
                            helperText={helperText}
                            helpStatus={status}
                            onVisibleChanged={onErrorVisibleChanged}
                        />
                        {!!marginBottom && <div style={{ width: 0, height: marginBottom }} />}
                    </>
                ) : null}
            </div>
        </div>
    );
};

export default FormItemInput;

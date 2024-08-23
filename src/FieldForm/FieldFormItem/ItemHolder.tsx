/**
 * @author yaoxue
 * @date 2024/08/20
 * @description 表单项容器
 */
import React, { ReactNode, useContext } from 'react';
import classNames from 'classnames';
import type { Meta } from 'rc-field-form/lib/interface';
import type { ReportMetaChange } from '../context';
import { FormContext } from '../context';
import type { FormItemProps } from './index';
import FormItemLabel from '../FormItemLabel';
import FormItemInput from '../FormItemInput';
import StatusProvider from './StatusProvider';
import useDebounce from '../hooks/useDebounce';
import { getStatus } from '../util';

import './index.scss';

export interface ItemHolderProps extends FormItemProps {
    fieldId?: string;
    errors: ReactNode[];
    warnings: ReactNode[];
    meta: Meta;
    onSubItemMetaChange: ReportMetaChange;
}

function ItemHolder(props: ItemHolderProps) {
    const {
        className,
        style,
        help,
        errors,
        warnings,
        validateStatus,
        meta,
        hasFeedback,
        hidden,
        children,
        fieldId,
        required,
        onSubItemMetaChange,
        layout,
        hideLabel,
        label,
        labelProps,
        labelAlign,
        colon,
        ...restProps
    } = props;
    const { prefixCls, layout: formLayout } = useContext(FormContext);
    const formItemLayout = layout ?? formLayout;
    const debounceErrors = useDebounce(errors); // 防抖-错误
    const debounceWarnings = useDebounce(warnings); // 防抖-警告

    /** 状态 */
    const getValidateState = (isDebounce = false) => {
        const _errors = isDebounce ? debounceErrors : meta.errors;
        const _warnings = isDebounce ? debounceWarnings : meta.warnings;

        return getStatus(_errors, _warnings, meta, '', !!hasFeedback, validateStatus);
    };
    const mergedValidateStatus = getValidateState();

    return (
        <div
            className={classNames(className, `${prefixCls}-item`, {
                [`${prefixCls}-item__${fieldId}`]: fieldId,

                // 状态
                'is-success': mergedValidateStatus === 'success',
                'is-warning': mergedValidateStatus === 'warning',
                'is-error': mergedValidateStatus === 'error',
                'is-validating': mergedValidateStatus === 'validating',
                'is-hidden': hidden,

                // 布局
                [`is-${formItemLayout}`]: formItemLayout
            })}
            style={style}
        >
            <FormItemLabel
                fieldId={fieldId}
                label={label}
                labelAlign={labelAlign}
                colon={colon}
                labelProps={{ ...labelProps, required }}
                hideLabel={hideLabel}
                layout={formItemLayout}
            />
            <FormItemInput
                {...props}
                {...meta}
                errors={debounceErrors}
                warnings={debounceWarnings}
                status={mergedValidateStatus}
                help={help}
            >
                <StatusProvider
                    prefixCls={prefixCls}
                    meta={meta}
                    errors={meta.errors}
                    warnings={meta.warnings}
                    hasFeedback={hasFeedback}
                    validateStatus={mergedValidateStatus}
                >
                    {children}
                </StatusProvider>
            </FormItemInput>
        </div>
    );
}

export default ItemHolder;

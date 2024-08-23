/**
 * @author yaoxue
 * @date 2024/08/20
 * @description 表单项容器
 */
import React, { ReactNode, useCallback, useContext, useMemo } from 'react';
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
        labelWidth,
        labelWrap,
        ...restProps
    } = props;
    const { prefixCls, layout: formLayout } = useContext(FormContext);
    const formItemLayout = useMemo(() => layout ?? formLayout, [layout, formLayout]);
    const debounceErrors = useDebounce(errors); // 防抖-错误
    const debounceWarnings = useDebounce(warnings); // 防抖-警告

    /** 状态 */
    const getValidateState = useCallback(
        (isDebounce = false) => {
            const _errors = isDebounce ? debounceErrors : meta.errors;
            const _warnings = isDebounce ? debounceWarnings : meta.warnings;

            return getStatus(_errors, _warnings, meta, '', !!hasFeedback, validateStatus);
        },
        [debounceErrors, debounceWarnings, meta, hasFeedback, validateStatus]
    );

    return (
        <div
            className={classNames(className, `${prefixCls}-item`, {
                [`${prefixCls}-item__${fieldId}`]: fieldId,

                // 状态
                'is-success': getValidateState() === 'success',
                'is-warning': getValidateState() === 'warning',
                'is-error': getValidateState() === 'error',
                'is-validating': getValidateState() === 'validating',
                'is-hidden': hidden,

                // 布局
                [`is-${formItemLayout}`]: formItemLayout
            })}
            style={style}
        >
            <FormItemLabel
                fieldId={fieldId}
                label={label}
                labelWidth={labelWidth}
                labelWrap={labelWrap}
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
                status={getValidateState()}
                help={help}
            >
                {children}
                {/* <StatusProvider
                    prefixCls={prefixCls}
                    meta={meta}
                    errors={meta.errors}
                    warnings={meta.warnings}
                    hasFeedback={hasFeedback}
                    validateStatus={mergedValidateStatus}
                >
                   {children}
                </StatusProvider> */}
            </FormItemInput>
        </div>
    );
}

export default ItemHolder;

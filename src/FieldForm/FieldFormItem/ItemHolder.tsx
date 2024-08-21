/**
 * @author yaoxue
 * @date 2024/08/20
 * @description 表单项容器
 */
import React, { useMemo, useContext } from 'react';
import classNames from 'classnames';
import type { Meta } from 'rc-field-form/lib/interface';
import omit from 'rc-util/lib/omit';
import type { ReportMetaChange } from '../context';
import { FormContext } from '../context';
import type { FormItemProps } from './index';
import Label from '../../Label';
import FormItemInput from '../FormItemInput';
import useDebounce from '../hooks/useDebounce';
import { getStatus } from '../util';

import './index.scss';

export interface ItemHolderProps extends FormItemProps {
    fieldId?: string;
    errors: React.ReactNode[];
    warnings: React.ReactNode[];
    meta: Meta;
    onSubItemMetaChange: ReportMetaChange;
}

function ItemHolder(props: ItemHolderProps) {
    const {
        className,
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
        ...restProps
    } = props;
    const { prefixCls, layout: formLayout } = useContext(FormContext);
    const formItemLayout = formLayout ?? layout;
    const debounceErrors = useDebounce(errors); // 防抖-错误
    const debounceWarnings = useDebounce(warnings); // 防抖-警告

    /** 状态 */
    const getValidateState = (isDebounce = false) => {
        const _errors = isDebounce ? debounceErrors : meta.errors;
        const _warnings = isDebounce ? debounceWarnings : meta.warnings;

        return getStatus(_errors, _warnings, meta, '', !!hasFeedback, validateStatus);
    };
    const mergedValidateStatus = getValidateState();
    console.log(omit(restProps, []));
    return (
        <div
            className={classNames(className, `${prefixCls}-item`, {
                // 状态
                [`is-success`]: mergedValidateStatus === 'success',
                [`is-warning`]: mergedValidateStatus === 'warning',
                [`is-error`]: mergedValidateStatus === 'error',
                [`is-validating`]: mergedValidateStatus === 'validating',
                [`is-hidden`]: hidden,

                // 布局
                [`is-${formItemLayout}`]: formItemLayout
            })}
        >
            {!hideLabel && (
                <div className={classNames(`${prefixCls}-label`, `${prefixCls}-label__${name}`)}>
                    <Label
                        className={`${prefixCls}-label-comp`}
                        {...labelProps}
                        label={label}
                        required={required}
                    />
                </div>
            )}
            <FormItemInput
                {...props}
                {...meta}
                errors={debounceErrors}
                warnings={debounceWarnings}
                status={mergedValidateStatus}
                help={help}
            >
                {children}
            </FormItemInput>
        </div>
    );
}

export default ItemHolder;

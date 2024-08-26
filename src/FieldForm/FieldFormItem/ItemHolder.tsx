/**
 * @author yaoxue
 * @date 2024/08/20
 * @description 表单项容器
 */
import React, { ReactNode, useContext, useMemo } from 'react';
import classNames from 'classnames';
import type { Meta } from 'rc-field-form/lib/interface';
import type { ReportMetaChange } from '../context';
import { FormContext, NoStyleItemContext } from '../context';
import type { FormItemProps } from './index';
import FormItemLabel from '../FormItemLabel';
import FormItemInput from '../FormItemInput';

export interface ItemHolderProps extends FormItemProps {
    fieldId?: string;
    errors: ReactNode[];
    warnings: ReactNode[];
    meta?: Meta;
    onSubItemMetaChange: ReportMetaChange;
}

function ItemHolder(props: ItemHolderProps) {
    const {
        className,
        style,
        helperText,
        errors,
        warnings,
        status,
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
        labelWrap
    } = props;
    const { prefixCls, layout: formLayout } = useContext(FormContext);
    const formItemLayout = useMemo(() => layout ?? formLayout, [layout, formLayout]);

    return (
        <div
            className={classNames(className, `${prefixCls}-item`, {
                [`${prefixCls}-item__${fieldId}`]: fieldId,

                // 状态
                'is-success': status === 'success',
                'is-warning': status === 'warning',
                'is-error': status === 'error',
                'is-validating': status === 'validating',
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
                fieldId={fieldId}
                errors={errors}
                warnings={warnings}
                status={status}
                helperText={helperText}
            >
                <NoStyleItemContext.Provider value={onSubItemMetaChange}>{children}</NoStyleItemContext.Provider>
            </FormItemInput>
        </div>
    );
}

export default ItemHolder;

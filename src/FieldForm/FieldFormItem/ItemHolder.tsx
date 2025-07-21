/**
 * @author yaoxue
 * @date 2024/08/20
 * @description 表单项容器
 */
import React, { ReactNode, useContext, useMemo, useRef, useState } from 'react';
import classNames from 'classnames';
import type { Meta } from 'rc-field-form/lib/interface';
import isVisible from 'rc-util/lib/Dom/isVisible';
import useLayoutEffect from 'rc-util/lib/hooks/useLayoutEffect';
import type { ReportMetaChange } from '../context';
import { FormContext, NoStyleItemContext } from '../context';
import type { FormItemProps } from './index';
import FormItemLabel from '../FormItemLabel';
import FormItemInput from '../FormItemInput';
import StatusProvider from './StatusProvider';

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
        hideError,
        noSpacing,
        label,
        labelProps,
        labelAlign,
        colon,
        labelWidth,
        labelWrap
    } = props;
    const { prefixCls, layout: formLayout } = useContext(FormContext);
    const formItemLayout = useMemo(() => layout ?? formLayout, [layout, formLayout]);

    const itemRef = useRef<HTMLDivElement>(null);
    const hasHelp = helperText !== undefined && helperText !== null;
    const hasError = !!(hasHelp || errors.length || warnings.length);
    const isOnScreen = !!itemRef.current && isVisible(itemRef.current);
    const [marginBottom, setMarginBottom] = useState<number | null>(null);

    useLayoutEffect(() => {
        if (hasError && itemRef.current) {
            const itemStyle = getComputedStyle(itemRef.current);
            setMarginBottom(parseInt(itemStyle.marginBottom, 10));
        }
    }, [hasError, isOnScreen]);

    const onErrorVisibleChanged = (nextVisible: boolean) => {
        if (!nextVisible) {
            setMarginBottom(null);
        }
    };

    return (
        <StatusProvider
            {...props}
            prefixCls={prefixCls}
        >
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
                    labelProps={{ required, ...labelProps }}
                    hideLabel={hideLabel}
                    layout={formItemLayout}
                />
                <FormItemInput
                    fieldId={fieldId}
                    errors={errors}
                    warnings={warnings}
                    status={status}
                    helperText={helperText}
                    marginBottom={marginBottom}
                    onErrorVisibleChanged={onErrorVisibleChanged}
                    hideError={hideError}
                    noSpacing={noSpacing}
                >
                    <NoStyleItemContext.Provider value={onSubItemMetaChange}>{children}</NoStyleItemContext.Provider>
                </FormItemInput>
            </div>
        </StatusProvider>
    );
}

export default ItemHolder;

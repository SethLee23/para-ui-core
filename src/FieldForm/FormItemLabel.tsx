/**
 * @author yaoxue
 * @date 2024/08/22
 * @description 表单项标签
 */
import React, { FC, ReactNode, useContext, useMemo } from 'react';
import classNames from 'classnames';
import GlobalContext from '../GlobalContext';
import useFormatMessage from '../GlobalContext/useFormatMessage';
import { FormLabelAlign } from './interface';
import { FormContext } from './context';
import type { LabelProps } from '../Label';
import Label from '../Label';
import localeJson from './lang';

export interface FormItemLabelProps {
    fieldId?: string; // 字段id
    labelAlign?: FormLabelAlign; // 标签对齐方式
    labelWrap?: boolean; // 标签是否换行
    labelWidth?: number | string; // 标签宽度
    label?: ReactNode; // 文字描述
    labelProps?: Omit<LabelProps, 'label'>; // label 属性
    hideLabel?: boolean; // 是否隐藏
    colon?: boolean; // 是否显示冒号
    layout?: 'horizontal' | 'vertical'; // 布局
}

const FormItemLabel: FC<FormItemLabelProps> = ({
    fieldId,
    label,
    labelProps,
    hideLabel,
    colon,
    layout,
    labelAlign,
    labelWidth,
    labelWrap
}) => {
    const {
        prefixCls,
        colon: formColon,
        labelWidth: formLabelWidth,
        labelAlign: formLabelAlign,
        labelWrap: formLabelWrap
    } = useContext(FormContext);
    const mergedLabelAlign: FormLabelAlign | undefined = labelAlign || formLabelAlign; // 标签对齐方式
    const mergedLabelWidth: number | string = labelWidth || formLabelWidth || 0; // 标签宽度
    const { language, locale } = useContext(GlobalContext); // 语言
    const intl = useFormatMessage('FieldForm', localeJson); // 多语言

    /**
     * 标签内容
     */
    const labelNode = useMemo(() => {
        let labelChildren: ReactNode = label; // 标签内容
        const computedColon = colon === true || (formColon !== false && colon !== false); // 冒号
        const haveColon = computedColon && layout === 'horizontal'; // 是否显示冒号

        // 去掉重复的冒号
        if (haveColon && typeof label === 'string' && label.trim()) {
            labelChildren = label.replace(/[:|：]\s*$/, '');
        }

        return (
            <>
                {labelChildren}
                {haveColon && <span>{intl({ id: 'colon' })}</span>}
            </>
        );
    }, [language, locale, label, colon, formColon, layout]);

    return hideLabel || !label ? null : (
        <div
            className={classNames(`${prefixCls}-label`, {
                [`${prefixCls}-label__${fieldId}`]: fieldId,
                'is-left': mergedLabelAlign === 'left' && layout === 'horizontal',
                'is-wrap': labelWrap ?? formLabelWrap ?? false
            })}
            style={{
                width:
                    mergedLabelWidth && layout === 'horizontal'
                        ? typeof mergedLabelWidth === 'number'
                            ? `${mergedLabelWidth}px`
                            : mergedLabelWidth
                        : 'auto'
            }}
        >
            <Label
                className={`${prefixCls}-label-comp`}
                label={labelNode}
                {...labelProps}
            />
        </div>
    );
};

export default FormItemLabel;

/**
 * @author yaoxue
 * @date 2024/08/22
 * @description 表单项标签
 */
import React, { FC, ReactNode, useContext, useMemo, useRef, useLayoutEffect } from 'react';
import classNames from 'classnames';
import GlobalContext from '../GlobalContext';
import { FormLabelAlign } from './interface';
import { FormContext } from './context';
import type { LabelProps } from '../Label';
import Label from '../Label';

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
    const { language, locale } = useContext(GlobalContext); // 语言
    const componentRef = useRef<HTMLDivElement>(null);

    const ensurePxSuffix = (value: string | number) => {
        if (typeof value === 'number') {
            return `${value}px`;
        } else if (typeof value === 'string') {
            return value.endsWith('px') ? value : `${value}px`;
        }
        return value;
    };

    const curWidth = useMemo(() => {
        const mergedLabelWidth: number | string = labelWidth || formLabelWidth || 0; // 标签宽度

        return mergedLabelWidth && layout === 'horizontal' ? ensurePxSuffix(mergedLabelWidth) : 'auto';
    }, [labelWidth, formLabelWidth, layout]);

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
                {/* 暂时没有冒号 */}
                {/* {haveColon && <span>{intl({ id: 'colon' })}</span>} */}
            </>
        );
    }, [language, locale, label, colon, formColon, layout]);

    useLayoutEffect(() => {
        if (componentRef.current) {
            const $label = componentRef.current.querySelector(`.${prefixCls}-label-comp`);
            const height = $label?.clientHeight;

            if (height && height > 32) {
                const marginTop = (height - 32) / 2;

                componentRef.current.style.marginTop = `-${marginTop}px`;
                componentRef.current.classList.add('is-multiline');
            }
        }
    }, []);

    return hideLabel || !label ? null : (
        <div
            ref={componentRef}
            className={classNames(`${prefixCls}-label`, {
                [`${prefixCls}-label__${fieldId}`]: fieldId,
                'is-left': mergedLabelAlign === 'left' && layout === 'horizontal',
                'is-wrap': labelWrap ?? formLabelWrap ?? false
            })}
            style={{ width: curWidth }}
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

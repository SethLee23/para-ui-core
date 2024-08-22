/**
 * @author yaoxue
 * @date 2024/08/22
 * @description 表单项标签
 */
import React, { FC, ReactNode, useContext } from 'react';
import classNames from 'classnames';
import { FormContext } from './context';
import type { LabelProps } from '../Label';
import Label from '../Label';

export interface FormItemLabelProps {
    label?: ReactNode; // 文字描述
    labelProps?: Omit<LabelProps, 'label'>; // label 属性
    hideLabel?: boolean; // 是否隐藏
}

const FormItemLabel: FC<FormItemLabelProps> = ({ label, labelProps, hideLabel }) => {
    const { prefixCls, labelWidth: formLabelWidth } = useContext(FormContext);

    return hideLabel || !label ? null : (
        <div
            className={classNames(`${prefixCls}-label`, `${prefixCls}-label__${name}`)}
            style={{
                width: formLabelWidth ? +formLabelWidth + 10 : 'auto'
            }}
        >
            <Label
                className={`${prefixCls}-label-comp`}
                label={label}
                {...labelProps}
            />
        </div>
    );
};

export default FormItemLabel;

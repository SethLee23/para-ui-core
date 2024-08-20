/**
 * @author yaoxue
 * @date 2024/08/19
 * @description 表单项
 */
import React, { useState, useContext, useEffect, useRef, ReactNode, cloneElement, ReactElement, Children } from 'react';
import { Field, FieldContext, ListContext } from 'rc-field-form';
import type { FieldProps } from 'rc-field-form/lib/Field';
import type { FormInstance, FormItemLayout } from '../Form';
import type { LabelProps } from '../../Label';
import { FormContext } from '../context';
import useChildren from '../hooks/useChildren';
import { getFieldId, toArray } from '../util';
import ItemHolder from './ItemHolder';

type RenderChildren<Values = any> = (form: FormInstance<Values>) => ReactNode;
type RcFieldProps<Values = any> = Omit<FieldProps<Values>, 'children'>;
type ChildrenType<Values = any> = RenderChildren<Values> | ReactNode;

export interface FormItemProps<Values = any> extends LabelProps, RcFieldProps<Values> {
    className?: string; // 自定义类名
    children?: ChildrenType<Values>; // 子元素
    id?: string; // 表单项id
    required?: boolean; // 是否必填
    // initialValue?: any;
    messageVariables?: Record<string, string>; // 自定义错误信息变量
    layout?: FormItemLayout;
}

function InternalFormItem<Values = any>(props: FormItemProps<Values>): ReactElement {
    const {
        messageVariables,
        trigger = 'onChange',
        validateTrigger,
        children,
        layout,
        required,
        rules,
        name,
        label
    } = props;
    const { validateTrigger: contextValidateTrigger } = useContext(FieldContext); // 校验时机
    const mergedValidateTrigger = validateTrigger !== undefined ? validateTrigger : contextValidateTrigger; // 合并校验时机
    const variables = useRef<Record<string, string>>({}); // 错误信息变量

    useEffect(() => {
        if (typeof label === 'string') {
            variables.current.label = label;
        } else if (name) {
            variables.current.label = String(name);
        }
        if (messageVariables) {
            variables.current = { ...variables.current, ...messageVariables };
        }
    }, [label, name, messageVariables]);

    return (
        <Field
            {...props}
            messageVariables={variables.current}
            trigger={trigger}
            validateTrigger={mergedValidateTrigger}
        >
            {(control, renderMeta, context) => {
                const isRequired =
                    required !== undefined
                        ? required
                        : !!rules?.some(rule => {
                              if (rule && typeof rule === 'object' && rule.required && !rule.warningOnly) {
                                  return true;
                              }
                              if (typeof rule === 'function') {
                                  const ruleEntity = rule(context);
                                  return ruleEntity?.required && !ruleEntity?.warningOnly;
                              }
                              return false;
                          });

                return (
                    <ItemHolder
                        {...props}
                        layout={layout}
                    >
                        {Children.map(children, child =>
                            cloneElement(child as ReactElement, {
                                ...control,
                                name,
                                label,
                                required: required ?? isRequired
                            })
                        )}
                    </ItemHolder>
                );
            }}
        </Field>
    );
}

type InternalFormItemType = typeof InternalFormItem;

const FieldFormItem = InternalFormItem as InternalFormItemType;

export default FieldFormItem;

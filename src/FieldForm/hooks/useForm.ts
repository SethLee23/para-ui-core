import React, { useMemo, useRef, ReactElement } from 'react';
import type { FormInstance as RcFormInstance } from 'rc-field-form';
import { useForm as useRcForm } from 'rc-field-form';
import type { InternalNamePath, NamePath } from '../interface';
import { toArray } from '../util';

export interface FormInstance<Values = any> extends RcFormInstance<Values> {
    getFieldInstance: (name: NamePath) => any;
}

/**
 * 将namePath转换为字符串
 * @param name namePath
 * @returns string
 */
function toNamePathStr(name: NamePath) {
    const namePath = toArray(name);

    return namePath.join('_');
}

export default function useForm<Values = any>(form?: FormInstance<Values>): [FormInstance<Values>] {
    const [rcForm] = useRcForm(); // rc-field-form的form实例
    const itemsRef = useRef<Record<string, ReactElement>>({}); // 表单项的ref

    const wrapForm: FormInstance<Values> = useMemo(
        () =>
            form ?? {
                ...rcForm,
                __INTERNAL__: {
                    itemRef: (name: InternalNamePath) => (node: React.ReactElement) => {
                        const namePathStr = toNamePathStr(name);

                        if (node) {
                            itemsRef.current[namePathStr] = node;
                        } else {
                            delete itemsRef.current[namePathStr];
                        }
                    }
                },
                getFieldInstance: (name: NamePath) => {
                    const namePathStr = toNamePathStr(name);

                    return itemsRef.current[namePathStr];
                }
            },
        []
    );

    return [wrapForm];
}

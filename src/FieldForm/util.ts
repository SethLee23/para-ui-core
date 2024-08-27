import React, { ReactNode, isValidElement } from 'react';
import type { Meta } from 'rc-field-form/lib/interface';
import type { InternalNamePath } from './interface';
import type { ValidateStatus } from './FieldFormItem';

const formItemNameBlackList = ['parentNode']; // formItemName黑名单
const defaultItemNamePrefixCls: string = 'field-form_item'; // 默认的formItemName前缀

/**
 * 转换为数组
 */
export function toArray<T>(candidate?: T | T[] | false): T[] {
    if (candidate === undefined || candidate === false) return [];

    return Array.isArray(candidate) ? candidate : [candidate];
}

/**
 * 获取字段id
 * @param namePath
 * @param formName
 * @returns string
 */
export function getFieldId(namePath: InternalNamePath, formName?: string): string | undefined {
    if (!namePath.length) {
        return undefined;
    }

    const mergedId = namePath.join('_');

    if (formName) {
        return `${formName}_${mergedId}`;
    }

    const isIllegalName = formItemNameBlackList.includes(mergedId);

    return isIllegalName ? `${defaultItemNamePrefixCls}_${mergedId}` : mergedId;
}

/**
 * 通过 meta 或传递的 validateStatus 获取合并后的状态
 */
export function getStatus<DefaultValue>(
    errors: ReactNode[],
    warnings: ReactNode[],
    meta: Meta,
    defaultValidateStatus: ValidateStatus | DefaultValue,
    hasFeedback?: boolean,
    validateStatus?: ValidateStatus
): ValidateStatus | DefaultValue {
    let status = defaultValidateStatus;

    if (validateStatus !== undefined) {
        status = validateStatus;
    } else if (meta.validating) {
        status = 'validating';
    } else if (errors.length) {
        status = 'error';
    } else if (warnings.length) {
        status = 'warning';
    } else if (meta.touched || (hasFeedback && meta.validated)) {
        // hasFeedback= true 且 当前值为有效值时，显示成功状态
        status = 'success';
    }
    return status;
}

// 判断是否为 React 组件
export function isReactComponent(element: React.ReactElement): boolean {
    return isValidElement(element) && (typeof element.type === 'function' || typeof element.type === 'object');
}

// 判断是否为 DOM 元素
export function isDOMElement(element: React.ReactElement): boolean {
    return isValidElement(element) && typeof element.type === 'string';
}

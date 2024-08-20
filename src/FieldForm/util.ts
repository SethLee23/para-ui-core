import type { InternalNamePath } from './interface';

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

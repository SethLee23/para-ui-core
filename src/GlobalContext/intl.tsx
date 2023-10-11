/**
 * @author linhd
 * @date 2022/3/14 4:55 PM
 * @description 国际化方法
 */
import React from 'react';

// 实现 get 方法
// 支持对象和数组/支持默认值/支持路径/支持字符串模版变量/支持jsx/支持.运算符和[]运算符
export const get = (obj: any, path: string, defaultValue?: any) => {
    const pathArr = path.replace(/\[(\d+)\]/g, '.$1').split('.');
    let result = obj;
    for (const p of pathArr)
    {
        result = Object(result)[p];
        if (result === undefined)
        {
            return defaultValue;
        }
    }
    return result;
}
/**
 * 替换字符串模版变量
 * @param str
 * @param vars
 */
export const replaceStrTemplateVars = (str: string, vars?: any) => {
    if (!vars) return str;
    str = str.replace(/\"/g, '\\"');

    // 模版字符串正则
    const strTemplateReg = /({[^{}]+})/g;
    const parts = str.split(strTemplateReg);
    return parts.map((part: string) => {
        if (part.match(strTemplateReg))
        {
            const key = part.replace(/({|})/g, '');
            const val = get(vars, key)
            return val === undefined ? key : val;
        }
        return part;
    })
}

export interface I18nData {
    /**
     * 语言
     */
    [lang: string]: {
        /**
         * 字段键值
         */
        [key: string]: string
    }
}

/**
 * 国际化获取方法
 * @param ops   国际化取值key参数
 * @param i18nData  国际化数据对象
 * @param params    国际化字符变量对象
 * @param lang      指定国际化语言
 * @param defI18nData   默认国际化数据对象
 */
export const i18nIntl = (props: {
    ops: string | { id: string },
    i18nData: I18nData,
    lang: string,
    params?: object,
    defI18nData?: I18nData
}) => {
    const {
        ops,
        i18nData,
        lang,
        params,
        defI18nData
    } = props;
    let text, key;
    if (typeof ops === 'string') {
        key = ops;
    } else if (typeof ops === 'object') {
        if (typeof ops.id !== 'string') return 'i18n intl object "id" is missing';
        key = ops.id;
    }
    if (key !== undefined) {
        text = i18nData[lang]?.[key];
        if (text === undefined && defI18nData) { // 尝试从默认国际化数据获取
            text = defI18nData[lang]?.[key];
        }
    }
    if (typeof text !== 'string')
        return `{${key}}`;
    return replaceStrTemplateVars(text, params);
}

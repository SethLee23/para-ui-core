/**
 * @author linhd
 * @date 2022/3/14 4:55 PM
 * @description 国际化方法
 */
import React from 'react';

/**
 * 替换字符串模版变量
 * @param str
 * @param params
 */
export const replaceStrTemplateVars = (str: string, vars?: any) => {
    if (!vars) return str;
    let jsx: boolean = false; // 当替换的vars变量内存在jsx对象，则返回也是jsx数据，否则返回字符串
    str = str.replace(/\"/g, '\\"');
    const strTemplate = str.replace(/\{(.*?)\}/ig, (s, v) => {
        if (typeof vars[v] === 'object') jsx = true;
        return `",vars.${v},"`;
    });
    if (jsx)
        return new Function('vars', `return ["${strTemplate}"];`)(vars)
            .map((item: any) => <React.Fragment key={Math.random()}>{item}</React.Fragment>);
    else
        return new Function('vars', `return ["${strTemplate}"].join('');`)(vars);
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

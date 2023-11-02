import React from 'react';
import { I18nData, i18nIntl } from './intl';
import { GetLanguage } from '@paraview/lib';
import { changeConfirmLocale, getConfirmLocale } from './confirmLocale';
import ComponentsProps from './componentsProps';

/** 国际化props */
export interface localeProps {
    /** 语言 */
    [name: string]: {
        /** 组件名 */
        [name: string]: {
            /** 键值 */
            [name: string]: any;
        };
    };
}

export interface GlobalContextProps {
    /** 当前语言 */
    language?: string;
    /** 所有语言配置 name为语言列表 */
    locale?: localeProps;
    /** intlFormat, 国际化语言 */
    intlFormat?: Function;
    /** 每个组件的默认props */
    componentsProps?: ComponentsProps;

    [name: string]: any;
}

const GlobalContext = React.createContext<GlobalContextProps>({
    language: GetLanguage(),
    // 防止不包provider,有国际化组件报错
    intlFormat: (comName: string, defI18nData: I18nData) => (ops: string | { id: string }, params?: object) => {
        const lang = GetLanguage();
        return i18nIntl({
            ops,
            i18nData: {}, // 外部传入的国际化
            lang,
            params,
            defI18nData
        });
    },
    // 每个组件的默认props
    componentsProps: {}
});

// confirm国际化,应为打包只打包index东西,所以放在这里面
export { changeConfirmLocale, getConfirmLocale };

export default GlobalContext;

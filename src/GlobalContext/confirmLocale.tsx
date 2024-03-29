import React from 'react';
import defaultModalLocale from '../Modal/lang';
import { GetLanguage } from '@paraview/lib';
import { I18nData } from './intl';

//confirm 默认中文
let confirmRuntimeLocale:Record<string, string> = {
    ...defaultModalLocale['zh']
};

export const changeConfirmLocale = (newLocale: { [name: string]: any }, lang?: string) => {
    const confirmLocale= newLocale['Confirm'];
    if (confirmLocale) {
        confirmRuntimeLocale = {
            ...confirmRuntimeLocale,
            ...confirmLocale
        };
    } else {
        if(!lang) lang = GetLanguage();
        const curLang:Record<string, string> = (defaultModalLocale as I18nData)?.[lang] || defaultModalLocale['zh'] || {}
        confirmRuntimeLocale = {
            ...curLang
        };
    }

};

export const getConfirmLocale = () => {
    return confirmRuntimeLocale
};

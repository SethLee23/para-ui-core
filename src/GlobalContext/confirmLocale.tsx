import React from 'react';
import defaultModalLocale from '../Modal/lang';
import { GetLanguage } from '@paraview/lib';
import { I18nData } from './intl';

//confirm 默认中文
let confirmRuntimeLocale = {
    ...defaultModalLocale['zh']
};

export const changeConfirmLocale = (newLocale: { [name: string]: any }) => {
    const confirmLocale = newLocale['Confirm'];
    if (confirmLocale) {
        confirmRuntimeLocale = {
            ...confirmRuntimeLocale,
            ...confirmLocale
        };
    } else {
        confirmRuntimeLocale = {
            ...defaultModalLocale['zh']
        };
    }
};

export const getConfirmLocale = () => {
    const lang = GetLanguage();
    return (defaultModalLocale as I18nData)?.[lang] || defaultModalLocale['zh'];
};

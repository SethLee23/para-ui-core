import React from 'react';
import defaultModalLocale from '../Modal/lang';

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
    return confirmRuntimeLocale;
};

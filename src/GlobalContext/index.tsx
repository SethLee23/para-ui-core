import React from "react";
import {GetLanguage} from '@paraview/lib';

/** 国际化props */
export interface localeProps {
    /** 语言 */
    [name: string]: {
        /** 组件名 */
        [name: string]: {
            /** 键值 */
            [name: string]: string
        }
    }
}

export interface GlobalContextProps {
    /** 当前语言 */
    language?: string;
    /** 所有语言配置 name为语言列表 */
    locale?: localeProps;
    /** intlFormat, 国际化语言 */
    intlFormat?: Function;

    [name: string]: any;
}

const GlobalContext = React.createContext<GlobalContextProps>({
    language: GetLanguage()
})

export default GlobalContext;

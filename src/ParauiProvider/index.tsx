import React, { ReactNode, version } from 'react';
import GlobalContext, { GlobalContextProps, changeConfirmLocale } from '@para-ui/core/GlobalContext';
import { GetLanguage } from '@paraview/lib';
import { I18nData, i18nIntl } from '../GlobalContext/intl';
import '../Styles/index.scss';

interface Props extends GlobalContextProps {
    children?: ReactNode;
}

export const ParauiProvider = (props: Props) => {
    /**
     * 国际化
     * @param defI18nData 默认组件语言
     * @param comName 组件名称
     * @param id 键值
     * */
    const intlFormat = (comName: string, defI18nData: I18nData) => (ops: string | { id: string }, params?: object) => {
        const lang = props.language || GetLanguage();
        const locale = props.locale || {};
        let i18nData = locale[lang] || {};
        i18nData = {
            [lang]: i18nData[comName] || {}
        };
        return i18nIntl({
            ops,
            i18nData,
            lang,
            params,
            defI18nData
        });
    };

    React.useEffect(() => {
        console.log('%c para-ui react version ===>', 'color:#ff4d4f', version);
        // Confirm 国际化
        const lang = props.language || GetLanguage();
        const locale = props.locale || {};
        const i18nData = locale[lang] || {};
        changeConfirmLocale?.(i18nData, lang);
    }, [props.language, props.locale]);

    return (
        <GlobalContext.Provider
            value={{
                ...props,
                language: props.language || GetLanguage(),
                intlFormat
            }}
        >
            {props.children}
        </GlobalContext.Provider>
    );
};
export default ParauiProvider;
